/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyVinScannerConfig(config: UIConfig.VinScannerScreenConfiguration) {
    // @Tag("Scanner configuration")
    // Also extract the VIN from barcodes, in addition to the text recognition.
    // This requires a license that allows barcode scanning in addition to VIN scanning.
    config.scannerConfiguration.extractVINFromBarcode = false;

    // Ask the user to confirm the detected VIN before the scanner returns the result.
    config.confirmationAlertDialogEnabled = true;
    config.confirmationAlertDialog.title.text = "Is this your VIN?";
    config.confirmationAlertDialog.okButton.text = "Confirm";
    config.confirmationAlertDialog.cancelButton.text = "Retry";
    // @EndTag("Scanner configuration")
}
