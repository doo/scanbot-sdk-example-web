/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyDocumentDataProgressConfig(config: UIConfig.DocumentDataExtractorScreenConfiguration) {
    // @Tag("Extraction progress")
    // Show an animation while the data is being extracted.
    config.extractionProgress.enabled = true;

    // Configure the color of the progress animation.
    config.extractionProgress.progressColor = "#C8193C";

    // Configure the duration of a single animation cycle in milliseconds.
    config.extractionProgress.animationDuration = 1000;
    // @EndTag("Extraction progress")
}
