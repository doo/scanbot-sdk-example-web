/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyCreditCardExampleOverlayConfig(config: UIConfig.CreditCardScannerScreenConfiguration) {
    // @Tag("Example overlay")
    // Show or hide the example credit card inside the finder overlay.
    config.exampleOverlayVisible = true;
    // @EndTag("Example overlay")
}
