/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyTextPatternFinderGuidanceConfig(config: UIConfig.TextPatternScannerScreenConfiguration) {
    // @Tag("Finder guidance")
    // Retrieve the instance of the finder overlay user guidance from the configuration object.
    const finder = config.finderViewUserGuidance;
    // Show the user guidance.
    finder.visible = true;
    // Configure the title.
    finder.title.text = "Scan the text";
    finder.title.color = "#FFFFFF";
    // Configure the background.
    finder.background.fillColor = "#7A000000";
    // @EndTag("Finder guidance")
}
