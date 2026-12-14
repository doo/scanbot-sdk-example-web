/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyDocumentDataStatusGuidanceConfig(config: UIConfig.DocumentDataExtractorScreenConfiguration) {
    // @Tag("Status guidance")
    // Retrieve the instance of the scan status user guidance from the configuration object.
    const status = config.scanStatusUserGuidance;
    // Show the user guidance.
    status.visibility = true;
    // Configure the text style.
    status.title.color = "#FFFFFF";
    // Configure the background.
    status.background.fillColor = "#7A000000";

    // Configure the captions for the different scanning states.
    status.statesTitles.noDocumentFound = "Point the camera at an ID document";
    status.statesTitles.scanningProgress = "Extracting data...";
    status.statesTitles.tooDark = "It is too dark, please add more light";
    status.statesTitles.tooSmall = "Move closer to the document";
    status.statesTitles.badPerspective = "Hold your device parallel to the document";
    // @EndTag("Status guidance")
}
