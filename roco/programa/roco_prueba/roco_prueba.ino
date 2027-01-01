/*
 * PRUEBA DE ROCO
 * Revisa la pantalla, el micrófono y el servo, uno por uno.
 * Guía completa: https://proyectoja.cl/roco/
 *
 * Cómo se usa: carga este programa, abre el Monitor Serie a 115200
 * y escribe el número de la prueba que quieras.
 *
 *   1  Pantalla
 *   2  Micrófono
 *   3  Servo, SIN el brazo puesto
 *   4  Centrar el servo para poner el brazo
 *   5  Saludar, con el brazo ya puesto
 *
 * Bibliotecas: Adafruit SSD1306, Adafruit GFX y ESP32Servo
 *
 * CONEXIONES
 *   Servo:      naranjo GPIO13 | rojo 5 V (VIN) | café GND
 *   Pantalla:   SDA GPIO21 | SCL GPIO22 | VCC 3,3 V | GND
 *   Micrófono:  SCK GPIO32 | SD GPIO33 | WS GPIO25 | VDD 3,3 V | GND y L/R a GND
 */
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
Preferences memoria;      // recuerda para qué lado gira tu servo
bool hayPantalla = false;
bool hayMicro = false;
int sentido = 0;          // 0 = todavía no se prueba el servo

/* ---------- Micrófono ---------- */
#define GANANCIA 16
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

/* ---------- Pantalla ---------- */
void mensaje(const char *grande, const char *chico) {
  Serial.println(chico);
  if (!hayPantalla) return;
  oled.clearDisplay();
  oled.setTextColor(SSD1306_WHITE);
  oled.setTextSize(2);
  oled.setCursor(0, 8);
  oled.println(grande);
  oled.setTextSize(1);
  oled.setCursor(0, 40);
  oled.println(chico);
  oled.display();
}

bool iniciarPantalla() {
  for (uint8_t dir : {0x3C, 0x3D}) {
    Wire.beginTransmission(dir);
    if (Wire.endTransmission() == 0) return oled.begin(SSD1306_SWITCHCAPVCC, dir);
  }
  return false;
}

/* ---------- Brazo ----------
 * El ángulo se mide desde abajo: 0 = colgando, 90 = hacia adelante.
 * Nunca sube de ANGULO_MAX: más arriba puede apretar un dedo contra la oreja.
 */
const int ANGULO_MIN = 10, ANGULO_MAX = 130;
int anguloBrazo = 90;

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

/* ---------- Pruebas ---------- */
void pruebaPantalla() {
  hayPantalla = iniciarPantalla();
  if (!hayPantalla) {
    Serial.println("FALLA: no encuentro la pantalla. Revisa SDA en GPIO21, SCL en GPIO22, VCC en 3,3 V y GND.");
    return;
  }
  mensaje("ROCO", "Pantalla lista");
  Serial.println("BIEN: si lees ROCO en la pantalla, sigue con el 2.");
}

void pruebaMicro() {
  if (!hayMicro) hayMicro = iniciarMicro();
  if (!hayMicro) { Serial.println("FALLA: no pude iniciar el microfono."); return; }
  Serial.println("Habla o aplaude durante 10 segundos...");
  int16_t m[256];
  int maximo = 0, minimo = 100;
  unsigned long fin = millis() + 10000, muestra = 0;
  int alto = 0;
  for (int i = 0; i < 30; i++) leerMicro(m, 256);   // descarta el arranque
  while (millis() < fin) {
    int n = leerMicro(m, 256);
    if (n <= 0) continue;
    long suma = 0;
    for (int i = 0; i < n; i++) suma += m[i];
    int centro = suma / n, pico = 0;
    for (int i = 0; i < n; i++) pico = max(pico, abs(m[i] - centro));
    alto = max(alto, pico);
    if (millis() - muestra > 150) {
      muestra = millis();
      int nivel = min(100, alto / 320);
      maximo = max(maximo, nivel);
      minimo = min(minimo, nivel);
      alto = 0;
      Serial.print("Nivel: "); Serial.println(nivel);
      if (hayPantalla) {
        oled.clearDisplay();
        oled.setTextSize(1);
        oled.setCursor(0, 8);
        oled.print("Microfono: "); oled.print(nivel);
        oled.drawRect(0, 28, 128, 16, SSD1306_WHITE);
        oled.fillRect(2, 30, nivel * 124 / 100, 12, SSD1306_WHITE);
        oled.display();
      }
    }
  }
  if (maximo == 0) Serial.println("FALLA: no llega sonido. Revisa SCK en GPIO32, SD en GPIO33, WS en GPIO25, y L/R en GND.");
  else if (maximo - minimo < 10) Serial.println("DUDOSO: el nivel casi no cambio. Repite y aplaude cerca. Si sigue igual, revisa SD y L/R.");
  else mensaje("BIEN", "Microfono listo");
}

int preguntar() {                    // espera una respuesta: s o n
  while (Serial.available()) Serial.read();
  while (true) {
    if (Serial.available()) {
      char c = Serial.read();
      if (c == 's' || c == 'S') return 1;
      if (c == 'n' || c == 'N') return 0;
    }
    delay(10);
  }
}

void pruebaServo() {
  Serial.println("Saca el brazo si esta puesto: esta prueba es solo con la aleta. Esta afuera? (s/n)");
  if (!preguntar()) { Serial.println("Desenchufa, sacalo y vuelve a intentar."); return; }
  conectarServo();
  servo.write(90);
  mensaje("CENTRO", "Mira el eje de frente");
  delay(3000);
  Serial.println("Ahora mira hacia donde gira...");
  for (int a = 90; a >= 40; a--) { servo.write(a); delay(25); }
  delay(400);
  Serial.println("Giro como los punteros del reloj? (s/n)");
  // Visto desde afuera, el brazo derecho sube en el sentido del reloj.
  sentido = preguntar() ? -1 : 1;
  memoria.putInt("sentido", sentido);
  for (int a = 40; a <= 90; a++) { servo.write(a); delay(15); }
  delay(300);
  servo.detach();
  mensaje("BIEN", "Servo listo, en 90");
}

void centrar() {
  conectarServo();
  servo.write(90);
  anguloBrazo = 90;
  delay(900);
  servo.detach();
  mensaje("90", "Pon el brazo adelante");
  Serial.println("Desenchufa el USB y pon el brazo apuntando hacia adelante, casi horizontal.");
}

void saludar() {
  if (sentido == 0) { Serial.println("Primero haz la prueba 3, sin el brazo."); return; }
  Serial.println("Aleja las manos del brazo...");
  delay(1500);
  conectarServo();
  llevarBrazo(95);
  for (int i = 0; i < 3; i++) { llevarBrazo(125); llevarBrazo(95); }
  llevarBrazo(15);
  delay(200);
  servo.detach();
  Serial.println("Si subio, saludo y quedo abajo, Roco esta listo. Ahora carga el programa roco.ino.");
}

void menu() {
  Serial.println();
  Serial.println("1 Pantalla | 2 Microfono | 3 Servo sin brazo | 4 Centrar | 5 Saludar");
}

void setup() {
  Serial.begin(115200);
  delay(500);
  memoria.begin("roco", false);
  sentido = memoria.getInt("sentido", 0);
  Wire.begin(PIN_SDA, PIN_SCL);
  Serial.println("\nPRUEBA DE ROCO");
  pruebaPantalla();
  menu();
}

void loop() {
  if (!Serial.available()) { delay(20); return; }
  switch (Serial.read()) {
    case '1': pruebaPantalla(); break;
    case '2': pruebaMicro(); break;
    case '3': pruebaServo(); break;
    case '4': centrar(); break;
    case '5': saludar(); break;
    default: return;                 // ignora espacios y saltos de línea
  }
  menu();
}
