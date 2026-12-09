/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import type { DataScannerScreenConfiguration } from "./_common/DataScannerScreenConfiguration.ts";

export function applyBehaviorConfig(config: DataScannerScreenConfiguration) {
    // @Tag("Behavior")
    // Configure camera properties.
    // e.g
    config.cameraConfiguration.zoomSteps = [1.0, 2.0, 5.0];
    config.cameraConfiguration.flashEnabled = false;

    // Configure the UI elements like icons or buttons.
    // e.g. The top bar introduction button.
    config.topBarOpenIntroScreenButton.visible = true;
    config.topBarOpenIntroScreenButton.color = "#FFFFFF";

    // Configure the success overlay.
    config.successOverlay.iconColor = "#FFFFFF";
    config.successOverlay.message.text = "Scanned Successfully!";
    config.successOverlay.message.color = "#FFFFFF";

    // Configure the sound.
    config.sound.successBeepEnabled = true;
    config.sound.soundType = "MODERN_BEEP";

    // Configure the vibration.
    config.vibration.enabled = false;
    // @EndTag("Behavior")
}
