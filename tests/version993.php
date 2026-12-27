<?php
declare(strict_types=1);
// Render the actual PHP template with the same escaping helper signature as Nextcloud.
function p($value): void {
    echo htmlspecialchars((string)$value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
$manifest = simplexml_load_file(__DIR__.'/../appinfo/info.xml', 'SimpleXMLElement', LIBXML_NONET);
if ($manifest === false || trim((string)$manifest->version) === '') {
    throw new RuntimeException('App-Version im Manifest fehlt');
}
$expected = trim((string)$manifest->version);
$_ = ['dav'=>'/remote.php/dav/files/test/', 'geocoder'=>'', 'preview'=>'', 'androidPreview'=>'', 'foxLogo'=>''];
ob_start();
require __DIR__.'/../templates/main.php';
$html = ob_get_clean();
if (!str_contains($html, 'data-version="'.htmlspecialchars($expected, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8').'"')) {
    throw new RuntimeException('Gerenderte Versionsanzeige fehlt oder stimmt nicht');
}
echo 'Gerenderte Versionsanzeige: '.$expected.PHP_EOL;
