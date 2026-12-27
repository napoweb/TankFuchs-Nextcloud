<?php
declare(strict_types=1);
namespace OCA\TankFuchs\Controller;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\AppFramework\Http\TemplateResponse;
use OCP\AppFramework\Http\ContentSecurityPolicy;
use OCP\IRequest;
use OCP\IConfig;
use OCP\IUserSession;
use OCP\IURLGenerator;
use OCP\Util;
final class PageController extends Controller {
    public function __construct(IRequest $request, private IUserSession $session, private IURLGenerator $urls, private IConfig $config) {
        parent::__construct('tankfuchs',$request);
    }
    #[NoAdminRequired]
    #[NoCSRFRequired]
    public function index(): TemplateResponse {
        $uid = $this->session->getUser()->getUID();
        Util::addStyle('tankfuchs','leaflet');
        Util::addStyle('tankfuchs','main901');
        Util::addScript('tankfuchs','leaflet');
        Util::addScript('tankfuchs','offroad987');
        Util::addScript('tankfuchs','main901');
        // Configurable Nominatim-compatible endpoint. Empty disables address lookup.
        $geocoder = $this->config->getAppValue('tankfuchs', 'geocoder_url', 'https://nominatim.openstreetmap.org/search');
        $parts = parse_url($geocoder);
        $origin = '';
        if (filter_var($geocoder, FILTER_VALIDATE_URL) !== false && is_array($parts)
            && ($parts['scheme'] ?? '') === 'https' && isset($parts['host'])
            && !isset($parts['user']) && !isset($parts['pass'])
            && !isset($parts['query']) && !isset($parts['fragment'])) {
            $origin = 'https://' . $parts['host'] . (isset($parts['port']) ? ':' . $parts['port'] : '');
        } else {
            $geocoder = '';
        }
        // Read the shipped manifest, rather than maintaining a second version string.
        $manifest = simplexml_load_file(__DIR__.'/../../appinfo/info.xml', 'SimpleXMLElement', LIBXML_NONET);
        $version = $manifest === false ? '' : (string)$manifest->version;
        $response = new TemplateResponse('tankfuchs','main',[
            'appVersion'=>$version,
            'dav'=>$this->urls->getAbsoluteURL('/remote.php/dav/files/').rawurlencode($uid).'/',
            'geocoder'=>$geocoder,
            'preview'=>$this->urls->linkTo('tankfuchs','img/screenshots/overview.jpg'),
            'androidPreview'=>$this->urls->linkTo('tankfuchs','img/screenshots/android-preview.png'),
            'foxLogo'=>$this->urls->linkTo('tankfuchs','img/tankfuchs-logo.png')
        ]);
        $csp = new ContentSecurityPolicy();
        $csp->addAllowedImageDomain('https://tile.openstreetmap.org');
        if ($origin !== '') {
            $csp->addAllowedConnectDomain($origin);
        }
        $response->setContentSecurityPolicy($csp);
        return $response;
    }
}
