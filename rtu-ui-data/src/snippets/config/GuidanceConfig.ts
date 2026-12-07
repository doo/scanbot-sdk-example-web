/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { DataScannerScreenConfiguration } from "./_common/DataScannerScreenConfiguration.ts";

export function applyGuidanceConfig(config: DataScannerScreenConfiguration) {
    // @Tag("User guidance")
    // Retrieve the instance of the top user guidance from the configuration object.
    const top = config.topUserGuidance;
    // Show the user guidance.
    top.visible = true;
    // Configure the title.
    top.title.text = "Align the item within the frame";
    top.title.color = "#FFFFFF";
    // Configure the background.
    top.background.fillColor = "#7A000000";
    // @EndTag("User guidance")
}
