<?php
/* Audios de «Hola, Roco». Se guardan FUERA de public_html, así nadie los abre con un enlace. */
declare(strict_types=1);
const META = 600;            // 600 audios de 1 s = 10 minutos, lo mínimo que pide Edge Impulse por palabra
const DIAS = 330;            // margen: la página promete borrarlos antes de un año
const MAX_AUDIOS = 5;
const TOPE = 6000;           // audios guardados en total
const VERSION_PERMISO = '2026-12-30';
const LARGO = 32044;         // WAV de 1 s, 16 kHz, mono, 16 bits

ini_set('display_errors', '0');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store, private');

function base(): string {
  $d = dirname(rtrim((string)$_SERVER['DOCUMENT_ROOT'], '/')) . '/roco-audios';
  foreach ([$d, "$d/voces", "$d/limite"] as $x) if (!is_dir($x) && !@mkdir($x, 0700, true) && !is_dir($x)) throw new RuntimeException('carpeta');
  return $d;
}
function id_de(string $codigo): string { return substr(hash('sha256', 'roco:' . $codigo), 0, 24); }
function voces(): array {
  $o = [];
  foreach (scandir(base() . '/voces') as $f) if (preg_match('/^[0-9a-f]{24}$/', $f)) $o[] = $f;
  return $o;
}
function wavs(string $id): array { $w = glob(base() . "/voces/$id/hola_roco.*.wav") ?: []; sort($w); return $w; }
function contar(): int { return count(glob(base() . '/voces/*/hola_roco.*.wav') ?: []); }
function borrar(string $id, string $por): bool {
  if (!preg_match('/^[0-9a-f]{24}$/', $id)) return false;
  $d = base() . "/voces/$id";
  if (!is_dir($d)) return false;
  $ok = true;
  foreach (array_diff(scandir($d), ['.', '..']) as $f) $ok = @unlink("$d/$f") && $ok;
  $ok = @rmdir($d) && $ok;
  // Sin datos de la persona: solo el nombre del archivo, para sacarlo también de Edge Impulse.
  file_put_contents(base() . '/borrados.txt', gmdate('Y-m-d') . " hola_roco." . substr($id, 0, 10) . " $por\n", FILE_APPEND | LOCK_EX);
  return $ok;
}
function limpiar(): void {
  $m = base() . '/limpieza.txt';
  if (is_file($m) && filemtime($m) > time() - 86400) return;
  touch($m);
  foreach (voces() as $id) if (filemtime(base() . "/voces/$id/datos.json") < time() - DIAS * 86400) borrar($id, 'vencido');
  foreach (glob(base() . '/limite/*') ?: [] as $f) if (filemtime($f) < time() - 86400) @unlink($f);
}
/* Límite por hora. La IP no se guarda: solo un resumen con una sal que cambia cada día. */
function limite(string $que, int $max): bool {
  $s = base() . '/limite/sal-' . gmdate('Ymd');
  if (!is_file($s)) file_put_contents($s, bin2hex(random_bytes(16)), LOCK_EX);
  $f = base() . '/limite/' . hash('sha256', $que . gmdate('YmdH') . file_get_contents($s) . ($_SERVER['REMOTE_ADDR'] ?? ''));
  file_put_contents($f, '.', FILE_APPEND | LOCK_EX);
  clearstatcache(true, $f);
  return filesize($f) <= $max;
}
function mismo_sitio(): bool {
  $o = $_SERVER['HTTP_ORIGIN'] ?? '';
  return $o !== '' && parse_url($o, PHP_URL_HOST) === explode(':', $_SERVER['HTTP_HOST'] ?? '')[0];
}
function wav_ok(string $b): bool {
  if (strlen($b) !== LARGO || substr($b, 0, 4) !== 'RIFF' || substr($b, 8, 8) !== 'WAVEfmt ' || substr($b, 36, 4) !== 'data') return false;
  $h = unpack('Vlargo/vformato/vcanales/Vhz/Vbps/vbloque/vbits', substr($b, 16, 20));
  return $h['largo'] === 16 && $h['formato'] === 1 && $h['canales'] === 1 && $h['hz'] === 16000 && $h['bits'] === 16;
}
