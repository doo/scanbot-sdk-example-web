/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyTextPatternWordBoxesConfig(config: UIConfig.TextPatternScannerScreenConfiguration) {
    // @Tag("Word boxes")
    // Show boxes around the words recognized in the camera preview.
    config.shouldShowWordBoxes = true;

    // Configure the fill and border colors of the word boxes.
    // The fill color works best with an alpha below 0.5.
    config.wordBoxesFillColor = "#33CCE54C";
    config.wordBoxesLineColor = "#33CCE599";
    // @EndTag("Word boxes")
}
