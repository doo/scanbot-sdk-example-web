/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyCreditCardIncompleteDataConfig(config: UIConfig.CreditCardScannerScreenConfiguration) {
    // @Tag("Incomplete data")
    // If the scanner could not find all required fields within this time, in milliseconds,
    // it returns the incomplete result.
    config.scanIncompleteDataTimeout = 3000;

    // Configure the overlay that is shown when the incomplete result is returned.
    config.incompleteDataOverlay.message.text = "Scanned, but some data is missing";
    config.incompleteDataOverlay.message.color = "#FFFFFF";
    config.incompleteDataOverlay.iconColor = "#FFFFFF";
    // @EndTag("Incomplete data")
}
