/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import ScanbotSDK from "scanbot-web-sdk/ui";
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyCreditCardIntroConfig(config: UIConfig.CreditCardScannerScreenConfiguration) {
    // @Tag("Introduction screen")
    const intro = config.introScreen;

    // Show the introduction screen automatically when the screen appears.
    intro.showAutomatically = true;

    // Configure the background color of the screen.
    intro.backgroundColor = "#FFFFFF";

    // Configure the title for the intro screen.
    intro.title.text = "How to scan a credit card";

    // Configure the image for the introduction screen.
    // If you want to have no image...
    intro.image = new ScanbotSDK.UI.Config.CreditCardNoImage();
    // For a custom image...
    intro.image = new ScanbotSDK.UI.Config.CreditCardIntroCustomImage({ uri: "https://example.com/image.jpg" });
    // Or you can use one of our default images, showing one side of a credit card...
    intro.image = new ScanbotSDK.UI.Config.CreditCardIntroOneSideImage();
    // ...or both sides.
    intro.image = new ScanbotSDK.UI.Config.CreditCardIntroTwoSidesImage();

    // Configure the color of the divider.
    intro.dividerColor = "#EFEFEF";

    // Configure the text.
    intro.explanation.color = "#000000";
    intro.explanation.text = "To scan your credit card, hold your camera over it so that the whole card " +
        "is visible inside the frame. Once the card number, expiry date and cardholder name " +
        "have been recognized, the result is returned automatically.\n\n" +
        "Press 'Start Scanning' to begin.";

    // Configure the done button.
    // e.g the text or the background color.
    intro.doneButton.text = "Start Scanning";
    intro.doneButton.background.fillColor = "#C8193C";
    // @EndTag("Introduction screen")
}
