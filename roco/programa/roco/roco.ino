/*
 * ROCO
 * Escucha, te responde en la pantalla y te saluda con el brazo.
 * Guía completa: https://proyectoja.cl/roco/
 *
 * ANTES: carga roco_prueba.ino y haz sus pruebas. La prueba 3 guarda hacia
 * qué lado gira tu servo. Sin ella, Roco no mueve el brazo.
 *
 * Bibliotecas: Adafruit SSD1306, Adafruit GFX y ESP32Servo
 *
 * CONEXIONES
 *   Servo:      naranjo GPIO13 | rojo 5 V (VIN) | café GND
 *   Pantalla:   SDA GPIO21 | SCL GPIO22 | VCC 3,3 V | GND
 *   Micrófono:  SCK GPIO32 | SD GPIO33 | WS GPIO25 | VDD 3,3 V | GND y L/R a GND
 *
 * El sonido se procesa dentro del ESP32: no se graba ni se envía.
 */

/* ================= ELIGE CÓMO LO LLAMAS =================
 * 0 = con dos aplausos. Funciona altiro, sin entrenar nada.
 * 1 = con la voz. Necesita tu modelo de Edge Impulse:
 *     1) En Edge Impulse: Deployment > Arduino library > Quantized (int8) > Build
 *     2) En Arduino: Programa > Incluir biblioteca > Añadir biblioteca .ZIP
 *     3) Cambia abajo el nombre del #include y la etiqueta
 *     4) Herramientas > Partition Scheme > Huge APP (3MB No OTA)
 */
#define CON_VOZ 0

#if CON_VOZ
#include <TU-PROYECTO_inferencing.h>    // el nombre de tu biblioteca
#define ETIQUETA "Hola Roco"            // igual que en Edge Impulse
#define UMBRAL 0.80f                    // qué tan seguro debe estar, de 0 a 1
#endif

#define FUERZA_APLAUSO 12000            // de 0 a 32767. Súbelo si se activa solo
#define PAUSA 3000                      // espera entre saludos, en milisegundos
/* ======================================================= */

#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <ESP32Servo.h>
#include <Preferences.h>

const int PIN_SERVO = 13;
const int PIN_SDA = 21, PIN_SCL = 22;
const int PIN_SCK = 32, PIN_SD = 33, PIN_WS = 25;

Adafruit_SSD1306 oled(128, 64, &Wire, -1);
Servo servo;
Preferences memoria;
bool hayPantalla = false;
int sentido = 0;

/* ---------- Micrófono ---------- */
#define GANANCIA 16                     // la misma con que grabaste tus audios
#if ESP_ARDUINO_VERSION_MAJOR >= 3
#include <ESP_I2S.h>
I2SClass i2s;
bool iniciarMicro() {
  i2s.setPins(PIN_SCK, PIN_WS, -1, PIN_SD);
  return i2s.begin(I2S_MODE_STD, 16000, I2S_DATA_BIT_WIDTH_32BIT, I2S_SLOT_MODE_MONO, I2S_STD_SLOT_LEFT);
}
int leerMicro(int16_t *salida, int cuantas) {
  static int32_t crudo[256];
  if (cuantas > 256) cuantas = 256;
  int n = i2s.readBytes((char *)crudo, cuantas * 4) / 4;
  for (int i = 0; i < n; i++) salida[i] = constrain((crudo[i] >> 16) * GANANCIA, -32768, 32767);
  return n;
}
#else
#error "Actualiza la placa: Herramientas > Placa > Gestor de placas > esp32 de Espressif, versión 3.3.12"
#endif

/* ---------- Brazo ----------
 * El ángulo se mide desde abajo: 0 = colgando, 90 = hacia adelante.
 * No subas ANGULO_MAX: más arriba puede apretar un dedo contra la oreja.
 */
const int ANGULO_MIN = 10, ANGULO_MAX = 130;
const int REPOSO = 15;
int anguloBrazo = REPOSO;

void ponerBrazo(int angulo) {
  anguloBrazo = constrain(angulo, ANGULO_MIN, ANGULO_MAX);
  servo.write(90 + sentido * (anguloBrazo - 90));
}
void llevarBrazo(int destino) {
  destino = constrain(destino, ANGULO_MIN, ANGULO_MAX);
  while (anguloBrazo != destino) {
    ponerBrazo(anguloBrazo + constrain(destino - anguloBrazo, -3, 3));
    delay(15);
  }
}
void conectarServo() {
  servo.setPeriodHertz(50);
  servo.attach(PIN_SERVO, 500, 2400);
}
void saludar() {
  if (sentido == 0) { delay(2000); return; }
  conectarServo();
  llevarBrazo(95);
  for (int i = 0; i < 3; i++) { llevarBrazo(125); llevarBrazo(95); }
  llevarBrazo(REPOSO);
  delay(200);
  servo.detach();                       // lo suelta para que no vibre
}

/* ---------- Pantalla ---------- */
void ojos(bool abiertos) {
  if (!hayPantalla) return;
  oled.clearDisplay();
  if (abiertos) {
    oled.fillRoundRect(25, 12, 24, 40, 11, SSD1306_WHITE);
    oled.fillRoundRect(79, 12, 24, 40, 11, SSD1306_WHITE);
  } else {
    oled.fillRoundRect(25, 30, 24, 5, 2, SSD1306_WHITE);
    oled.fillRoundRect(79, 30, 24, 5, 2, SSD1306_WHITE);
  }
  oled.display();
}
void texto(const char *a, const char *b) {
  Serial.print(a); Serial.print(' '); Serial.println(b);
  if (!hayPantalla) return;
  oled.clearDisplay();
  oled.setTextColor(SSD1306_WHITE);
  oled.setTextSize(3);
  oled.setCursor(64 - strlen(a) * 9, 6);
  oled.print(a);
  oled.setCursor(64 - strlen(b) * 9, 36);
  oled.print(b);
  oled.display();
}
void parpadear() {
  static unsigned long proximo = 3000;
  static bool cerrados = false;
  if (millis() < proximo) return;
  cerrados = !cerrados;
  ojos(!cerrados);
  proximo = millis() + (cerrados ? 140 : random(2500, 6000));
}

/* ---------- Escuchar ---------- */
#if CON_VOZ

#if EI_CLASSIFIER_FREQUENCY != 16000
#error "Tu modelo debe usar audio de 16000 Hz"
#endif
const int LARGO = EI_CLASSIFIER_RAW_SAMPLE_COUNT;
int16_t *anillo, *ventana;              // el último segundo, y su copia
volatile int posicion = 0;
SemaphoreHandle_t llave;

void grabar(void *) {                   // corre aparte, siempre escuchando
  int16_t m[256];
  while (true) {
    int n = leerMicro(m, 256);
    if (n <= 0) { delay(5); continue; }
    xSemaphoreTake(llave, portMAX_DELAY);
    for (int i = 0; i < n; i++) {
      anillo[posicion] = m[i];
      posicion = (posicion + 1) % LARGO;
    }
    xSemaphoreGive(llave);
  }
}
bool iniciarEscucha() {
  anillo = (int16_t *)calloc(LARGO, 2);
  ventana = (int16_t *)calloc(LARGO, 2);
  llave = xSemaphoreCreateMutex();
  if (!anillo || !ventana || !llave) return false;
  return xTaskCreate(grabar, "grabar", 4096, NULL, 10, NULL) == pdPASS;
}
void olvidar() {
  xSemaphoreTake(llave, portMAX_DELAY);
  memset(anillo, 0, LARGO * 2);
  xSemaphoreGive(llave);
}
int darAudio(size_t desde, size_t largo, float *salida) {
  numpy::int16_to_float(&ventana[desde], salida, largo);
  return 0;
}
bool meLlamaron() {
  xSemaphoreTake(llave, portMAX_DELAY);
  int p = posicion;
  memcpy(ventana, anillo + p, (LARGO - p) * 2);
  memcpy(ventana + LARGO - p, anillo, p * 2);
  xSemaphoreGive(llave);

  signal_t senal;
  senal.total_length = LARGO;
  senal.get_data = &darAudio;
  ei_impulse_result_t r = { 0 };
  if (run_classifier(&senal, &r, false) != EI_IMPULSE_OK) return false;
  for (size_t i = 0; i < EI_CLASSIFIER_LABEL_COUNT; i++) {
    if (strcmp(r.classification[i].label, ETIQUETA) == 0) {
      Serial.println(r.classification[i].value);
      return r.classification[i].value >= UMBRAL;
    }
  }
  Serial.println("La ETIQUETA no existe en tu modelo: revisa como se escribe.");
  delay(1000);
  return false;
}

#else   // dos aplausos

unsigned long primero = 0;              // cuándo sonó el primer aplauso
unsigned long ultimoGolpe = 0;
float fondo = 300;                      // ruido normal de la pieza

bool iniciarEscucha() { return true; }
void olvidar() {
  int16_t m[256];
  for (int i = 0; i < 12; i++) leerMicro(m, 256);
  primero = 0;
  ultimoGolpe = millis();
}
bool meLlamaron() {
  int16_t m[256];
  int n = leerMicro(m, 256);
  if (n <= 0) return false;
  long suma = 0;
  for (int i = 0; i < n; i++) suma += m[i];
  int centro = suma / n, pico = 0;
  for (int i = 0; i < n; i++) pico = max(pico, abs(m[i] - centro));

  unsigned long ahora = millis();
  bool fuerte = pico > FUERZA_APLAUSO && pico > fondo * 4;
  fondo = fondo * 0.97f + pico * 0.03f;
  if (primero && ahora - primero > 900) primero = 0;
  if (!fuerte) return false;

  unsigned long silencio = ahora - ultimoGolpe;
  ultimoGolpe = ahora;
  if (silencio < 120) return false;     // es el eco del mismo aplauso
  if (!primero) { primero = ahora; return false; }
  primero = 0;
  return true;
}

#endif

/* ---------- Programa ---------- */
void detener(const char *a, const char *b) {
  texto(a, b);
  while (true) delay(1000);
}

void setup() {
  Serial.begin(115200);
  delay(300);
  Wire.begin(PIN_SDA, PIN_SCL);
  for (uint8_t dir : {0x3C, 0x3D}) {
    Wire.beginTransmission(dir);
    if (!hayPantalla && Wire.endTransmission() == 0) hayPantalla = oled.begin(SSD1306_SWITCHCAPVCC, dir);
  }
  if (!hayPantalla) Serial.println("No encuentro la pantalla, sigo sin ella.");

  memoria.begin("roco", true);
  sentido = memoria.getInt("sentido", 0);
  memoria.end();
  if (sentido == 0) {
    texto("FALTA", "PROBAR");
    Serial.println("Carga roco_prueba.ino y haz la prueba 3. Por ahora no muevo el brazo.");
    delay(3000);
  } else {
    conectarServo();
    ponerBrazo(REPOSO);
    delay(700);
    servo.detach();
  }

  if (!iniciarMicro()) detener("ERROR", "MICRO");
  if (!iniciarEscucha()) detener("ERROR", "MEMORIA");
  olvidar();
  ojos(true);
  Serial.println(CON_VOZ ? "Di: Hola, Roco" : "Aplaude dos veces");
}

void loop() {
  static unsigned long ultimoSaludo = 0;
  parpadear();
  if (!meLlamaron() || millis() - ultimoSaludo < PAUSA) return;
  texto("HOLA", "ROCO!");
  saludar();
  ojos(true);
  olvidar();                            // no se escucha a sí mismo
  ultimoSaludo = millis();
}
