<?php
declare(strict_types=1);
namespace OCA\TankFuchs\AppInfo;
use OCP\AppFramework\App;
final class Application extends App {
    public function __construct(array $params = []) { parent::__construct('tankfuchs', $params); }
}
