/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: the documentation shows the code between each @Tag and @EndTag marker.
 * Whenever renaming a tag, update the documentation pages that use it.
 */

import ScanbotSDK from "scanbot-web-sdk/ui";
import { IBarcodeScannerHandle } from "scanbot-web-sdk/@types";

// Mock the ScanbotSDK initialization for this snippet
const sdk = await ScanbotSDK.initialize({ licenseKey: "", enginePath: "" });

export async function viewfinderSize(): Promise<IBarcodeScannerHandle> {
    // @Tag("Change the size and shape of the viewfinder")
    const scanner = await sdk.createBarcodeScanner({
        containerId: "<SCANNER-CONTAINER-ID>",
        finder: {
            _type: "ViewFinderConfiguration",
            // Width to height. The viewfinder takes the largest size with this ratio that fits.
            aspectRatio: { width: 3, height: 1 },
            // Optional upper limit in px. The aspect ratio stays the same.
            maxWidth: 600,
        },
    });
    // @EndTag("Change the size and shape of the viewfinder")
    return scanner;
}

export async function viewfinderPosition(): Promise<IBarcodeScannerHandle> {
    // @Tag("Move the viewfinder up")
    const scanner = await sdk.createBarcodeScanner({
        containerId: "<SCANNER-CONTAINER-ID>",
        finder: {
            _type: "ViewFinderConfiguration",
            maxWidth: 300,
            // Minimum distances to the edges of the scanner in px.
            // The large bottom inset moves the viewfinder up.
            minimumInsets: { top: 16, left: 16, right: 16, bottom: 200 },
        },
    });
    // @EndTag("Move the viewfinder up")
    return scanner;
}

export async function viewfinderForBarcodeType(typeButton: HTMLButtonElement): Promise<IBarcodeScannerHandle> {
    // @Tag("Change the viewfinder while the scanner runs")
    let oneD = true;
    const scanner = await sdk.createBarcodeScanner({
        containerId: "<SCANNER-CONTAINER-ID>",
        finder: {
            _type: "ViewFinderConfiguration",
            aspectRatio: { width: 3, height: 1 },
            maxWidth: 600,
        },
    });
    typeButton.addEventListener("click", () => {
        oneD = !oneD;
        // Only the given values change. maxWidth stays at 600.
        scanner.updateConfiguration({
            finder: {
                _type: "ViewFinderConfiguration",
                // Wide and flat for 1D barcodes, square for 2D codes.
                aspectRatio: oneD ? { width: 3, height: 1 } : { width: 1, height: 1 },
            },
        });
        typeButton.textContent = oneD ? "Scan 2D codes" : "Scan 1D codes";
    });
    // @EndTag("Change the viewfinder while the scanner runs")
    return scanner;
}

export async function viewfinderColors(): Promise<IBarcodeScannerHandle> {
    // @Tag("Change the overlay and the outline")
    const scanner = await sdk.createBarcodeScanner({
        containerId: "<SCANNER-CONTAINER-ID>",
        finder: {
            _type: "ViewFinderConfiguration",
            // Area around the viewfinder. The alpha value sets the transparency.
            overlayColor: "rgba(26, 35, 126, 0.6)",
            style: {
                // FinderStrokedStyle draws the whole outline, FinderCorneredStyle only the corners.
                _type: "FinderStrokedStyle",
                strokeColor: "#FFC107",
                strokeWidth: 6,
                cornerRadius: 4,
            },
        },
    });
    // @EndTag("Change the overlay and the outline")
    return scanner;
}

export async function userGuidance(): Promise<IBarcodeScannerHandle> {
    // @Tag("Change the hint below the viewfinder")
    const scanner = await sdk.createBarcodeScanner({
        containerId: "<SCANNER-CONTAINER-ID>",
        userGuidance: {
            title: {
                text: "Point the camera at the barcode on the package",
                color: "#FFFFFF",
            },
            background: {
                fillColor: "rgba(0, 0, 0, 0.6)",
            },
        },
    });
    // @EndTag("Change the hint below the viewfinder")
    return scanner;
}

export async function noViewfinder(): Promise<IBarcodeScannerHandle> {
    // @Tag("Hide the viewfinder")
    const scanner = await sdk.createBarcodeScanner({
        containerId: "<SCANNER-CONTAINER-ID>",
        finder: {
            _type: "ViewFinderConfiguration",
            // No viewfinder, no overlay, no hint: the scanner reads barcodes in the whole camera image.
            visible: false,
        },
    });
    // @EndTag("Hide the viewfinder")
    return scanner;
}
