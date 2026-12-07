/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */
import ScanbotSDK from "scanbot-web-sdk/ui";
import type { DataScannerScreenConfiguration } from "./_common/DataScannerScreenConfiguration.ts";

export function applyViewFinderConfig(config: DataScannerScreenConfiguration) {

    // Configure the view finder.
    // Set the style for the view finder.
    // Choose between cornered or stroked style.
    // For default stroked style.
    config.viewFinder.style = new ScanbotSDK.UI.Config.FinderStrokedStyle();
    // For default cornered style.
    config.viewFinder.style = new ScanbotSDK.UI.Config.FinderCorneredStyle();
    // You can also set each style's stroke width, stroke color or corner radius, e.g.
    config.viewFinder.style = new ScanbotSDK.UI.Config.FinderCorneredStyle({ strokeWidth: 3.0 });
}
