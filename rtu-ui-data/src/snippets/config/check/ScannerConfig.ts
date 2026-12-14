/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyCheckScannerConfig(config: UIConfig.CheckScannerScreenConfiguration) {
    // @Tag("Scanner configuration")
    // Only accept checks of the given standards. An empty list accepts all checks.
    config.scannerConfiguration.acceptedCheckStandards = ["USA", "CAN"];

    // Also detect the whole check document, and return a crop of it along with the check data.
    // Choose between "DISABLED", "DETECT_DOCUMENT" and "DETECT_AND_CROP_DOCUMENT".
    config.scannerConfiguration.documentDetectionMode = "DETECT_AND_CROP_DOCUMENT";

    // Optimize for scanning a single image ("SINGLE_SHOT"), a live video stream ("LIVE"),
    // or let the scanner decide ("AUTO").
    config.scannerConfiguration.processingMode = "AUTO";

    // Capture a high resolution image of the check.
    config.captureHighResolutionImage = true;

    // Configure how long the scanner waits, in milliseconds, before showing an alert dialog.
    // No check found within this time:
    config.noCheckFoundTimeout = 5000;
    // The scanning state (accumulating results over several frames) lasts longer than this time:
    config.accumulationTimeout = 3000;
    // @EndTag("Scanner configuration")
}
