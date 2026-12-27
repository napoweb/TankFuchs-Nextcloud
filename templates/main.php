<?php
// The template reads the installed app's own manifest, not controller parameters.
$tfManifest = simplexml_load_file(__DIR__.'/../appinfo/info.xml', 'SimpleXMLElement', LIBXML_NONET);
$tfVersion = $tfManifest === false ? '' : trim((string)$tfManifest->version);
?>
<div id="tf9" data-version="<?php p($tfVersion); ?>" data-dav="<?php p($_['dav']); ?>" data-geocoder="<?php p($_['geocoder']); ?>" data-preview="<?php p($_['preview']); ?>" data-android-preview="<?php p($_['androidPreview']); ?>" data-fox-logo="<?php p($_['foxLogo']); ?>"></div>
