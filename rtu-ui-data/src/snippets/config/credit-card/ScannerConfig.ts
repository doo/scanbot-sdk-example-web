/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyCreditCardScannerConfig(config: UIConfig.CreditCardScannerScreenConfiguration) {
    // @Tag("Scanner configuration")
    // Choose which fields are required for a successful scan.
    config.scannerConfiguration.requireExpiryDate = true;
    config.scannerConfiguration.requireCardholderName = false;

    // Return an image of the credit card along with the extracted data.
    config.scannerConfiguration.returnCreditCardImage = true;

    // Optimize for scanning a single image ("SINGLE_SHOT"), a live video stream ("LIVE"),
    // or let the scanner decide ("AUTO").
    config.scannerConfiguration.processingMode = "AUTO";
    // @EndTag("Scanner configuration")
}
