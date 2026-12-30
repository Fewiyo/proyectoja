<?php
/* Panel privado de Ja. La clave se crea sola en roco-audios/clave.txt, fuera de public_html. */
declare(strict_types=1);
require __DIR__ . '/lib.php';
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; media-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
header('Referrer-Policy: same-origin');
$k = base() . '/clave.txt';
if (!is_file($k)) { file_put_contents($k, implode('-', str_split(bin2hex(random_bytes(12)), 6)) . "\n", LOCK_EX); chmod($k, 0600); }
$clave = trim((string)file_get_contents($k));
session_name('roco_panel');
session_start(['cookie_httponly' => true, 'cookie_samesite' => 'Strict', 'cookie_secure' => ($_SERVER['HTTPS'] ?? '') !== '' && $_SERVER['HTTPS'] !== 'off', 'cookie_path' => '/roco/voz/', 'use_strict_mode' => true]);
$h = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
$post = $_SERVER['REQUEST_METHOD'] === 'POST'; $error = '';
$firma = hash('sha256', $clave);
if ($post && isset($_POST['clave'])) {
  if (!mismo_sitio() || !limite('panel', 20)) $error = 'Demasiados intentos. Prueba en una hora.';
  elseif ($clave !== '' && hash_equals($clave, trim((string)$_POST['clave']))) { session_regenerate_id(true); $_SESSION = ['ok' => $firma, 't' => bin2hex(random_bytes(16))]; header('Location: panel.php', true, 303); exit; }
  else $error = 'Esa clave no es. Cópiala completa desde clave.txt.';
}
$dentro = $clave !== '' && hash_equals($firma, (string)($_SESSION['ok'] ?? ''));
if ($dentro) {
  if ($post && !isset($_POST['clave'])) {
    if (!mismo_sitio() || !hash_equals($_SESSION['t'], (string)($_POST['t'] ?? ''))) { http_response_code(403); exit('Recarga el panel.'); }
    if (isset($_POST['salir'])) { $_SESSION = []; session_destroy(); }
    elseif (isset($_POST['borrar'])) borrar((string)$_POST['borrar'], 'panel');
    header('Location: panel.php', true, 303); exit;
  }
  if (isset($_GET['oir'], $_GET['n'])) {
    $w = preg_match('/^[0-9a-f]{24}$/', (string)$_GET['oir']) ? wavs($_GET['oir']) : [];
    $f = $w[(int)$_GET['n']] ?? null; if (!$f) { http_response_code(404); exit; }
    header('Content-Type: audio/wav'); header('Content-Length: ' . filesize($f)); readfile($f); exit;
  }
  if (isset($_GET['zip'])) {
    session_write_close(); set_time_limit(300);
    $t = tempnam(sys_get_temp_dir(), 'roco'); $z = new ZipArchive(); $n = 0;
    if ($z->open($t, ZipArchive::OVERWRITE) !== true) { http_response_code(500); exit('No se pudo crear el ZIP.'); }
    foreach (voces() as $id) foreach (wavs($id) as $f) { $z->addFile($f, basename($f)); $n++; }
    if (!$n) { unlink($t); exit('Todavía no hay audios.'); }
    $z->close();
    header('Content-Type: application/zip'); header('Content-Disposition: attachment; filename="hola_roco_' . gmdate('Y-m-d') . '.zip"'); header('Content-Length: ' . filesize($t));
    readfile($t); unlink($t); exit;
  }
}
?><!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Panel de voces de Roco</title>
<style>
body{margin:0 auto;max-width:860px;padding:24px 16px 48px;background:#FFF4DD;color:#1E2A3A;font:17px/1.5 system-ui,sans-serif}
h1{font-size:32px;line-height:1.1;margin:0 0 8px}h2{font-size:22px;margin:32px 0 8px}
.box{background:#fffaf0;border:2.5px solid #1E2A3A;border-radius:14px;box-shadow:4px 4px 0 #1E2A3A;padding:16px;margin-top:16px}
.btn{display:inline-block;min-height:44px;padding:8px 18px;border:2.5px solid #1E2A3A;border-radius:12px;background:#FFB627;color:#1E2A3A;font:700 17px/1.4 system-ui,sans-serif;text-decoration:none;cursor:pointer}
.btn.b{background:#fffaf0}.fila{display:flex;flex-wrap:wrap;gap:12px;align-items:center}.fila .btn{box-sizing:border-box}audio{height:40px;width:220px;max-width:100%}
input{font:inherit;padding:9px 12px;border:2.5px solid #1E2A3A;border-radius:10px;width:min(360px,100%);box-sizing:border-box}code{overflow-wrap:anywhere}pre{white-space:pre-wrap;overflow-wrap:anywhere}
</style></head><body>
<h1>Voces de Roco</h1>
<?php if (!$dentro): ?>
<p>Este panel es privado. La clave está en el archivo <code>clave.txt</code>, dentro de la carpeta <code>domains/proyectoja.cl/roco-audios</code> del Administrador de archivos de Hostinger.</p>
<form method="post" class="box"><label for="c"><b>Clave</b></label><p><input id="c" name="clave" type="password" autocomplete="current-password" required></p><?= $error ? '<p role="alert"><b>' . $h($error) . '</b></p>' : '' ?><button class="btn">Entrar</button></form>
<?php else: $v = voces(); usort($v, fn($a, $b) => filemtime(base() . "/voces/$b/datos.json") <=> filemtime(base() . "/voces/$a/datos.json")); $n = contar(); $t = $h($_SESSION['t']); ?>
<p><b><?= $n ?></b> audios de <b><?= count($v) ?></b> envíos. La meta es <?= META ?>.</p>
<div class="fila"><?php if ($n): ?><a class="btn" href="panel.php?zip=1">Descargar todos en ZIP</a><?php endif ?><form method="post"><input type="hidden" name="t" value="<?= $t ?>"><button class="btn b" name="salir" value="1">Salir</button></form></div>
<div class="box">Escucha los audios antes de entrenar y borra los que no digan «Hola, Roco». En Edge Impulse usa un proyecto privado, sube los WAV y ponles la etiqueta <code>hola_roco</code>.</div>
<h2>Envíos</h2>
<?php foreach (array_slice($v, 0, 100) as $id): $w = wavs($id); ?>
<div class="box"><p style="margin-top:0"><b><?= gmdate('d-m-Y', filemtime(base() . "/voces/$id/datos.json")) ?></b> <code>hola_roco.<?= substr($id, 0, 10) ?></code><?= str_contains((string)@file_get_contents(base() . "/voces/$id/datos.json"), '"voz":"menor"') ? ', voz de menor de 18' : '' ?></p><div class="fila"><?php foreach ($w as $i => $_): ?><audio controls preload="none" src="panel.php?oir=<?= $id ?>&amp;n=<?= $i ?>"></audio><?php endforeach ?></div>
<form method="post" style="margin-top:12px"><input type="hidden" name="t" value="<?= $t ?>"><button class="btn b" name="borrar" value="<?= $id ?>">Borrar este envío</button></form></div>
<?php endforeach; if (!$v) echo '<p>Todavía no llega ninguno.</p>'; if (count($v) > 100) echo '<p>Se muestran los 100 más nuevos. El ZIP los trae todos.</p>';
$b = is_file(base() . '/borrados.txt') ? file_get_contents(base() . '/borrados.txt') : ''; if ($b): ?>
<h2>Borrados</h2><p>Si ya habías subido alguno a Edge Impulse o lo tienes en tu computador, bórralo también ahí.</p><pre class="box"><?= $h($b) ?></pre>
<?php endif; endif ?></body></html>
