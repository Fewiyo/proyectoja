<?php
/* Puntos de «El más mono del año». Se guardan FUERA de public_html, en mono-ranking/datos.json.
   Cualquiera puede leer el ranking; para anotar hay que mandar una clave:
   la de cada mono (clave_ok) o la del grupo (CLAVE).
   Para cambiar la del grupo: php -r 'echo password_hash("nueva-clave", PASSWORD_BCRYPT);' y pegar el resultado en CLAVE. */
declare(strict_types=1);
const CLAVE = '$2y$10$cD5SCNJXyzo/3EU1uaPSkeFFMjtVcSMQuGCRcoX/JEeDhUNuy2Xy2';
const TOPES = ['monos' => 60, 'acts' => 200, 'plays' => 6000];
const PRIMEROS = ['Nico', 'Pipe', 'Mathi', 'Ja', 'Diego', 'Feño', 'Fran', 'Cata', 'Meli', 'Amandy', 'Gonza'];

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store, private');

function fin(int $c, array $x): never { http_response_code($c); echo json_encode($x, JSON_UNESCAPED_UNICODE); exit; }
function base(): string {
  $d = dirname(rtrim((string)$_SERVER['DOCUMENT_ROOT'], '/')) . '/mono-ranking';
  foreach ([$d, "$d/limite", "$d/respaldo"] as $x) if (!is_dir($x) && !@mkdir($x, 0700, true) && !is_dir($x)) throw new RuntimeException('carpeta');
  return $d;
}
function mismo_sitio(): bool {
  $o = $_SERVER['HTTP_ORIGIN'] ?? '';
  return $o !== '' && parse_url($o, PHP_URL_HOST) === explode(':', $_SERVER['HTTP_HOST'] ?? '')[0];
}
/* Claves malas por hora y conexión. La IP no se guarda: solo un resumen con una sal que cambia cada día. */
function archivo_limite(): string {
  foreach (glob(base() . '/limite/*') ?: [] as $f) if (filemtime($f) < time() - 172800) @unlink($f);
  $s = base() . '/limite/sal-' . gmdate('Ymd');
  if (!is_file($s)) file_put_contents($s, bin2hex(random_bytes(16)), LOCK_EX);
  return base() . '/limite/' . hash('sha256', gmdate('YmdH') . file_get_contents($s) . ($_SERVER['REMOTE_ADDR'] ?? ''));
}
function inicio(): array {
  $m = [];
  foreach (PRIMEROS as $i => $n) $m['inicio' . sprintf('%02d', $i)] = ['name' => $n, 'color' => $i % 10, 'acc' => ($i + 1) % 8, 't' => $i + 1];
  return ['v' => 0, 'monos' => $m, 'acts' => [], 'plays' => []];
}
function leer(): array {
  $f = base() . '/datos.json';
  if (!is_file($f)) return inicio();
  $d = json_decode((string)file_get_contents($f), true);
  if (!is_array($d) || !isset($d['monos'], $d['acts'], $d['plays'])) throw new RuntimeException('datos.json dañado');
  return $d;
}
function guardar(array $d): void {
  $f = base() . '/datos.json'; $r = base() . '/respaldo/' . gmdate('Y-m-d') . '.json';
  if (is_file($f) && !is_file($r)) { copy($f, $r); foreach (array_slice(array_reverse(glob(base() . '/respaldo/*.json') ?: []), 60) as $v) @unlink($v); }
  $s = json_encode($d, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
  if (file_put_contents("$f.tmp", $s) !== strlen($s) || !rename("$f.tmp", $f)) throw new RuntimeException('guardar');
}
function salida(array $d): array { foreach (['monos', 'acts', 'plays'] as $c) $d[$c] = (object)$d[$c]; return $d; }
function texto($x, int $max): string { return mb_substr(trim(is_string($x) ? $x : ''), 0, $max); }
function entero($x, int $min, int $max): int { return max($min, min($max, is_numeric($x) ? (int)round((float)$x) : $min)); }
/* Da lo mismo mayúsculas, tildes, ñ o espacios. */
function simple(string $s): string {
  $s = strtr(mb_strtolower($s), ['á' => 'a', 'é' => 'e', 'í' => 'i', 'ó' => 'o', 'ú' => 'u', 'ü' => 'u', 'ñ' => 'n']);
  return (string)preg_replace('/[\p{Mn}\s]+/u', '', $s);
}
function clave_ok(string $k): bool {
  $s = simple($k);
  if ($s === '') return false;
  foreach (leer()['monos'] as $m) if ($s === simple((string)$m['name']) . '1') return true;
  return password_verify(strtolower($k), CLAVE);
}
function jugada(array $x): array {
  $k = in_array($x['kind'] ?? '', ['s', 'r', 'x'], true) ? $x['kind'] : fin(400, ['error' => 'Falta el tipo.']);
  $o = ['name' => texto($x['name'] ?? '', 80), 'kind' => $k, 't' => entero($x['t'] ?? 0, 0, PHP_INT_MAX >> 10)];
  if ($o['name'] === '') fin(400, ['error' => 'Falta el nombre.']);
  if ($k === 'x') { $m = (float)($x['mult'] ?? 0); if (!in_array($m, [2.0, 3.0, 0.5], true)) fin(400, ['error' => 'Factor desconocido.']); return $o + ['mult' => $m, 'scope' => ($x['scope'] ?? '') === 'all' ? 'all' : 'next']; }
  return $o + ['pts' => entero($x['pts'] ?? 0, 1, 1000000)];
}
function limpio(string $c, array $x): array {
  if ($c === 'monos') { $n = texto($x['name'] ?? '', 24); if ($n === '') fin(400, ['error' => 'Falta el nombre.']); return ['name' => $n, 'color' => entero($x['color'] ?? 0, 0, 9), 'acc' => entero($x['acc'] ?? 0, 0, 7), 't' => entero($x['t'] ?? 0, 0, PHP_INT_MAX >> 10)]; }
  $o = jugada($x);
  if ($c === 'plays') {
    $w = array_values(array_unique(array_filter((array)($x['who'] ?? []), fn($i) => is_string($i) && preg_match('/^[a-z0-9]{5,40}$/', $i))));
    if (!$w || count($w) > 60) fin(400, ['error' => 'Falta elegir a un mono.']);
    $d = (string)($x['day'] ?? '');
    $o += ['who' => $w, 'day' => preg_match('/^20\d\d-[01]\d-[0-3]\d$/', $d) ? $d : gmdate('Y-m-d')];
  }
  return $o;
}
try {
  if ($_SERVER['REQUEST_METHOD'] === 'GET') fin(200, salida(leer()));
  if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !mismo_sitio()) fin(403, ['error' => 'Anota desde la página.']);
  $p = json_decode((string)file_get_contents('php://input', false, null, 0, 20000), true);
  if (!is_array($p)) fin(400, ['error' => 'Pedido desconocido.']);
  $lim = archivo_limite(); clearstatcache();
  if (is_file($lim) && filesize($lim) >= 30) fin(429, ['error' => 'Demasiados intentos. Prueba en una hora.']);
  if (!clave_ok(texto($p['clave'] ?? '', 60))) { file_put_contents($lim, '.', FILE_APPEND | LOCK_EX); fin(401, ['error' => 'Esa clave no es.']); }
  if (($p['que'] ?? '') === 'probar') fin(200, ['ok' => true]);
  $c = $p['c'] ?? ''; $id = $p['id'] ?? '';
  if (!is_string($c) || !isset(TOPES[$c]) || !is_string($id) || !preg_match('/^[a-z0-9]{5,40}$/', $id)) fin(400, ['error' => 'Pedido desconocido.']);
  $x = array_key_exists('data', $p) ? $p['data'] : fin(400, ['error' => 'Pedido desconocido.']);
  if ($x !== null) $x = is_array($x) ? limpio($c, $x) : fin(400, ['error' => 'Pedido desconocido.']);
  $l = fopen(base() . '/candado', 'c'); if (!$l || !flock($l, LOCK_EX)) throw new RuntimeException('candado');
  $d = leer();
  if ($x === null) unset($d[$c][$id]);
  elseif (!isset($d[$c][$id]) && count($d[$c]) >= TOPES[$c]) fin(507, ['error' => 'No cabe más. Borra algo antiguo.']);
  else $d[$c][$id] = $x;
  $d['v']++;
  guardar($d);
  fin(200, salida($d));
} catch (Throwable $e) {
  error_log('mono: ' . $e->getMessage());
  fin(500, ['error' => 'No se pudo guardar. Prueba de nuevo en un rato.']);
}
