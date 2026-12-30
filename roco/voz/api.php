<?php
declare(strict_types=1);
require __DIR__ . '/lib.php';
header('Content-Type: application/json; charset=utf-8');
function fin(int $c, array $x): never { http_response_code($c); echo json_encode($x, JSON_UNESCAPED_UNICODE); exit; }
try {
  limpiar();
  if ($_SERVER['REQUEST_METHOD'] === 'GET') fin(200, ['audios' => contar(), 'meta' => META]);
  if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !mismo_sitio()) fin(403, ['error' => 'Envía los audios desde la página.']);
  $que = $_POST['que'] ?? '';

  if ($que === 'borrar') {
    if (!limite('borrar', 20)) fin(429, ['error' => 'Demasiados intentos. Prueba de nuevo en una hora.']);
    $c = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', (string)($_POST['codigo'] ?? '')));
    if (strlen($c) !== 12 || !borrar(id_de($c), 'pedido')) fin(404, ['error' => 'No encontramos audios con ese código. Revisa que esté completo.']);
    fin(200, ['ok' => true, 'audios' => contar()]);
  }

  if ($que === 'enviar') {
    $quien = $_POST['quien'] ?? '';
    if (!in_array($quien, ['adulto', 'menor'], true) || ($_POST['acepto'] ?? '') !== VERSION_PERMISO) fin(400, ['error' => 'Falta tu permiso. Recarga la página y vuelve a marcarlo.']);
    if (!limite('enviar', 30)) fin(429, ['error' => 'Llegaron muchos audios desde tu conexión. Prueba de nuevo en una hora.']);
    $b = [];
    foreach (array_slice((array)($_FILES['audio']['tmp_name'] ?? []), 0, MAX_AUDIOS) as $i => $t) {
      if (!is_string($t) || !is_uploaded_file($t) || filesize($t) !== LARGO) fin(400, ['error' => 'Uno de los audios no se pudo leer. Grábalo de nuevo.']);
      $w = file_get_contents($t);
      if (!wav_ok($w)) fin(400, ['error' => 'Uno de los audios no se pudo leer. Grábalo de nuevo.']);
      $b[hash('sha256', $w)] = $w;
    }
    if (!$b) fin(400, ['error' => 'No llegó ningún audio.']);
    if (contar() + count($b) > TOPE) fin(507, ['error' => 'Ya juntamos todos los audios que caben. ¡Gracias!']);
    $L = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; $c = '';
    for ($i = 0; $i < 12; $i++) $c .= $L[random_int(0, strlen($L) - 1)];
    $id = id_de($c); $d = base() . "/voces/$id"; $tmp = base() . "/tmp-$id";
    if (!mkdir($tmp, 0700)) throw new RuntimeException('tmp');
    $ok = file_put_contents("$tmp/datos.json", json_encode(['fecha' => gmdate('c'), 'permiso' => VERSION_PERMISO, 'voz' => $quien, 'autoriza' => $quien === 'menor' ? 'madre, padre o representante legal' : 'la misma persona'])) !== false;
    $n = 0;
    foreach ($b as $w) { $n++; $ok = file_put_contents("$tmp/hola_roco." . substr($id, 0, 10) . "_$n.wav", $w) === LARGO && $ok; }
    if (!$ok || !rename($tmp, $d)) { array_map('unlink', glob("$tmp/*") ?: []); @rmdir($tmp); throw new RuntimeException('guardar'); }
    fin(200, ['ok' => true, 'codigo' => implode('-', str_split($c, 4)), 'guardados' => $n, 'audios' => contar(), 'meta' => META]);
  }
  fin(400, ['error' => 'Pedido desconocido.']);
} catch (Throwable $e) {
  error_log('roco/voz: ' . $e->getMessage());
  fin(500, ['error' => 'No pudimos guardar en este momento. Tus grabaciones siguen aquí: prueba de nuevo en un rato.']);
}
