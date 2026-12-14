/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import ScanbotSDK from "scanbot-web-sdk/ui";
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyTextPatternIntroConfig(config: UIConfig.TextPatternScannerScreenConfiguration) {
    // @Tag("Introduction screen")
    const intro = config.introScreen;

    // Show the introduction screen automatically when the screen appears.
    intro.showAutomatically = true;

    // Configure the background color of the screen.
    intro.backgroundColor = "#FFFFFF";

    // Configure the title for the intro screen.
    intro.title.text = "How to scan text";

    // Configure the image for the introduction screen.
    // If you want to have no image...
    intro.image = new ScanbotSDK.UI.Config.TextPatternIntroNoImage();
    // For a custom image...
    intro.image = new ScanbotSDK.UI.Config.TextPatternIntroCustomImage({ uri: "https://example.com/image.jpg" });
    // Or you can use one of our default images, e.g. a general text field...
    intro.image = new ScanbotSDK.UI.Config.TextPatternIntroGeneralField();
    // ...an alphabetic text field, an electricity meter or a shipping container.
    intro.image = new ScanbotSDK.UI.Config.TextPatternIntroAlphabeticField();
    intro.image = new ScanbotSDK.UI.Config.TextPatternIntroMeterDevice();
    intro.image = new ScanbotSDK.UI.Config.TextPatternIntroShippingContainer();

    // Configure the color of the divider.
    intro.dividerColor = "#EFEFEF";

    // Configure the text.
    intro.explanation.color = "#000000";
    intro.explanation.text = "To scan the text, hold your camera over it so that it fits inside the frame. " +
        "Once the text has been recognized, the result is returned automatically.\n\n" +
        "Press 'Start Scanning' to begin.";

    // Configure the done button.
    // e.g the text or the background color.
    intro.doneButton.text = "Start Scanning";
    intro.doneButton.background.fillColor = "#C8193C";
    // @EndTag("Introduction screen")
}
