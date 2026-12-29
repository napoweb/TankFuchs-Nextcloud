<img src="img/tankfuchs-logo.png" alt="TankFuchs" width="84">

# TankFuchs for Nextcloud

Fuel log, vehicle management, receipt gallery and consumption statistics in your own Nextcloud. The web interface uses TankFuchs Sync-v1 and is designed for Nextcloud 34 and 35. German user interface.

[Android app – downloads](https://github.com/napoweb/TankFuchs-Releases/releases/latest) · [Issues](https://github.com/napoweb/TankFuchs-Nextcloud/issues)

## Einrichtung / Setup

1. Install TankFuchs in Nextcloud and the signed Android companion app from the link above.
2. On Android, configure Nextcloud in the app settings and run the first synchronization.
3. Open TankFuchs in Nextcloud. The default folder is `TankFuchs/Sicherungen/Sync-v1`; change it in the gear menu if necessary.
4. Refresh the web app. Use the read-only mode by default; enable editing deliberately when needed. Synchronize on Android again to receive web edits.

The Android app works locally; synchronization is optional. No separate TankFuchs account is needed.

## Datenschutz / Privacy

Fuel and vehicle records and images are stored in the user's own Nextcloud files. Browser startup cache and tab previews are configurable. The street map contacts OpenStreetMap tile servers when the map is enabled; IP address, referrer origin and map area can be disclosed. Optional address search sends public business addresses to the configured Nominatim-compatible endpoint after enabling the search. No fuel records or private addresses should be sent to that service. Disable the map or search if undesired. PayPal and GitHub are external links opened only after clicking. Contributions are optional and do not unlock features. Local reminder settings are stored in the browser. Deleting the app does not intentionally delete user-owned Sync-v1 files.

Software: AGPL-3.0-or-later. Leaflet: see LEAFLET-LICENSE.txt. Screenshot data is illustrative.

## Support

[napoweb.feedback@gmail.com](mailto:napoweb.feedback@gmail.com) · Einstellungen → Über TankFuchs → Feedback.
Browser und Betriebssystem werden nur auf Wunsch ergänzt. Bitte keine Zugangsdaten, Belege oder Tankdaten senden.

[Report an issue](https://github.com/napoweb/TankFuchs-Nextcloud/issues). Do not include private receipts, login information or real fuel records in public reports.

## 9.8.6

Einheitliche kompakte Fahrzeugauswahl in Tankbuch, Statistik, Belegen, Fahrzeugen, Tankstellen und Quad & Motorrad. Die Übersicht behält ihre großen Fahrzeugkarten. Die Auswahl wird beim Tabwechsel übernommen; Quad & Motorrad benötigt für Journal und Auswertung ein einzelnes Fahrzeug.
