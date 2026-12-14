/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyDocumentDataAlertDialogsConfig(config: UIConfig.DocumentDataExtractorScreenConfiguration) {
    // @Tag("Alert dialogs")
    // The alert dialog shown when no document is detected within the timeout.
    const dialog = config.noDocumentDetectedAlertDialog;
    dialog.title.text = "No document found";
    dialog.subtitle.text = "Make sure the whole document is visible and try again.";
    dialog.sheetColor = "#FFFFFF";
    dialog.modalOverlayColor = "#A3000000";
    dialog.dividerColor = "#EFEFEF";
    dialog.okButton.text = "Retry";
    dialog.cancelButton.text = "Close";

    // The other dialogs are configured the same way:
    // config.cantProcessDocumentAlertDialog
    // config.unsupportedDocumentAlertDialog
    // config.scanningTooLongAlertDialog
    // @EndTag("Alert dialogs")
}
