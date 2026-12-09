/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import ScanbotSDK from "scanbot-web-sdk/ui";
import type { UIConfig } from "scanbot-web-sdk/@types";

export function applyVinIntroConfig(config: UIConfig.VinScannerScreenConfiguration) {
    // @Tag("Introduction screen")
    const intro = config.introScreen;

    // Show the introduction screen automatically when the screen appears.
    intro.showAutomatically = true;

    // Configure the background color of the screen.
    intro.backgroundColor = "#FFFFFF";

    // Configure the title for the intro screen.
    intro.title.text = "How to scan a VIN";

    // Configure the image for the introduction screen.
    // If you want to have no image...
    intro.image = new ScanbotSDK.UI.Config.VinIntroNoImage();
    // For a custom image...
    intro.image = new ScanbotSDK.UI.Config.VinIntroCustomImage({ uri: "https://example.com/image.jpg" });
    // Or you can also use our default image.
    intro.image = new ScanbotSDK.UI.Config.VinIntroDefaultImage();

    // Configure the color of the divider.
    intro.dividerColor = "#EFEFEF";

    // Configure the text.
    intro.explanation.color = "#000000";
    intro.explanation.text = "The Vehicle Identification Number (VIN) is a unique 17-character code " +
        "that identifies your vehicle. You can usually find it on the dashboard near the windshield, " +
        "on the driver's door frame or in the vehicle registration document.\n\n" +
        "To scan it, hold your camera over the VIN so that it fits inside the frame. " +
        "Once recognized, the result is returned automatically.\n\nPress 'Start Scanning' to begin.";

    // Configure the done button.
    // e.g the text or the background color.
    intro.doneButton.text = "Start Scanning";
    intro.doneButton.background.fillColor = "#C8193C";
    // @EndTag("Introduction screen")
}
