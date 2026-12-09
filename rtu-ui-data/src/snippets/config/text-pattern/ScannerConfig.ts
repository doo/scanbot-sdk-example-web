/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import ScanbotSDK from "scanbot-web-sdk/ui";
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyTextPatternScannerConfig(config: UIConfig.TextPatternScannerScreenConfiguration) {
    // @Tag("Scanner configuration")
    // Only accept text that matches a pattern.
    // With the "WILDCARD" grammar, '#' stands for any digit and '?' for any character.
    // With the "REGEX" grammar, the pattern is a regular expression.
    config.scannerConfiguration.validator = new ScanbotSDK.Config.PatternContentValidator({
        pattern: "###-???",
        patternGrammar: "WILDCARD",
        // Restrict the recognized characters. An empty string means no restriction.
        allowedCharacters: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-",
        // Match the pattern against the whole text, not just a part of it.
        matchSubstring: false,
    });

    // Optimize for scanning a single line or a single word.
    config.scannerConfiguration.optimizeSingleLine = true;

    // Configure how many frames are compared before a result is returned.
    config.scannerConfiguration.maximumNumberOfAccumulatedFrames = 3;
    config.scannerConfiguration.minimumNumberOfRequiredFramesWithEqualScanningResult = 2;

    // Ask the user to confirm the recognized text before the scanner returns the result.
    config.confirmationAlertDialogEnabled = true;
    config.confirmationAlertDialog.title.text = "Is this the correct text?";
    config.confirmationAlertDialog.okButton.text = "Confirm";
    config.confirmationAlertDialog.cancelButton.text = "Retry";
    // @EndTag("Scanner configuration")
}
