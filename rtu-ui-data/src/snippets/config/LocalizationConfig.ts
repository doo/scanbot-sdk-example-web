/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { DataScannerScreenConfiguration } from "./_common/DataScannerScreenConfiguration.ts";

export function applyLocalizationConfig(config: DataScannerScreenConfiguration) {
    // @Tag("Localization")
    config.localization.topUserGuidance = "This will be displayed at the top of the screen";
    config.localization.cameraPermissionCloseButton = "The 'close' button title of the camera permission dialog.";
    // @EndTag("Localization")
}
