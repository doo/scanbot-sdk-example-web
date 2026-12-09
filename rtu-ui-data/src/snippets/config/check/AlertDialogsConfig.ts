/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyCheckAlertDialogsConfig(config: UIConfig.CheckScannerScreenConfiguration) {
    // @Tag("Alert dialogs")
    // The alert dialog shown when no check is detected within the timeout.
    const dialog = config.noCheckDetectedAlertDialog;
    dialog.title.text = "No check found";
    dialog.subtitle.text = "Make sure the whole check is visible and try again.";
    dialog.sheetColor = "#FFFFFF";
    dialog.modalOverlayColor = "#A3000000";
    dialog.dividerColor = "#EFEFEF";
    dialog.okButton.text = "Retry";
    dialog.cancelButton.text = "Close";

    // The dialog shown when the scanned image is not good enough is configured the same way:
    // config.imageNotGoodAlertDialog
    // @EndTag("Alert dialogs")
}
