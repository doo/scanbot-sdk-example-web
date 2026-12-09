/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import ScanbotSDK from "scanbot-web-sdk/ui";
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyDocumentDataScannerConfig(config: UIConfig.DocumentDataExtractorScreenConfiguration) {
    // @Tag("Scanner configuration")
    // Configure which document types the scanner accepts.
    config.scannerConfiguration.configurations = [
        new ScanbotSDK.Config.DocumentDataExtractorCommonConfiguration({
            acceptedDocumentTypes: ["DeIdCardFront", "DeIdCardBack", "DePassport"]
        })
    ];

    // Exclude fields from the result by their normalized names.
    config.scannerConfiguration.fieldExcludeList = ["DocumentNumber"];

    // Return a cropped image of the detected document along with the extracted data.
    config.scannerConfiguration.returnCrops = true;

    // Configure how long the scanner waits, in milliseconds, before showing an alert dialog.
    // No document found within this time:
    config.noDocumentFoundTimeout = 5000;
    // The scanning state (accumulating results over several frames) lasts longer than this time:
    config.accumulationTimeout = 3000;
    // @EndTag("Scanner configuration")
}
