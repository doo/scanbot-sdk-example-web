/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: the documentation shows the code between each @Tag and @EndTag marker.
 * Whenever renaming a tag, update the documentation pages that use it.
 */

import ScanbotSDK from "scanbot-web-sdk/ui";
import { CameraFacingMode, IBarcodeScannerHandle } from "scanbot-web-sdk/@types";

// Mock the ScanbotSDK initialization for this snippet
const sdk = await ScanbotSDK.initialize({ licenseKey: "", enginePath: "" });

export async function scannerInLayout(): Promise<IBarcodeScannerHandle> {
    // @Tag("Place the scanner in your layout")
    const title = document.createElement("p");
    title.textContent = "Scan the code on the package";
    // The scanner fills its container, so the container needs a height.
    const container = document.createElement("div");
    container.style.height = "260px";
    const resultText = document.createElement("p");
    resultText.textContent = "Nothing scanned yet";
    document.body.append(title, container, resultText);

    const scanner = await sdk.createBarcodeScanner({
        // An element instead of an ID.
        container: container,
        onBarcodesDetected: (result) => {
            resultText.textContent = result.barcodes[0].text;
        },
    });
    // @EndTag("Place the scanner in your layout")
    return scanner;
}

export async function buttonsOverScanner(wrapper: HTMLElement): Promise<IBarcodeScannerHandle> {
    // @Tag("Add your own buttons over the scanner")
    // The wrapper holds the scanner container and the button.
    wrapper.style.position = "relative";
    wrapper.style.height = "100vh";

    // The scanner removes all children of its container, so the button goes next to it.
    const container = document.createElement("div");
    container.style.height = "100%";
    const closeButton = document.createElement("button");
    closeButton.textContent = "Close";
    // Places the button on top of the scanner, in the top right corner.
    closeButton.style.position = "absolute";
    closeButton.style.top = "16px";
    closeButton.style.right = "16px";
    closeButton.style.zIndex = "10";
    wrapper.append(container, closeButton);

    const scanner = await sdk.createBarcodeScanner({ container: container });
    closeButton.addEventListener("click", () => {
        scanner.dispose();
        closeButton.remove();
    });
    // @EndTag("Add your own buttons over the scanner")
    return scanner;
}

export async function pauseAfterScan(
    resultText: HTMLElement,
    nextButton: HTMLButtonElement,
): Promise<IBarcodeScannerHandle> {
    // @Tag("Pause scanning after each result")
    let scanner: IBarcodeScannerHandle | undefined;
    nextButton.hidden = true;
    scanner = await sdk.createBarcodeScanner({
        containerId: "<SCANNER-CONTAINER-ID>",
        onBarcodesDetected: (result) => {
            // An image that was already in analysis can still deliver a result after the pause.
            if (scanner?.isDetectionPaused()) {
                return;
            }
            // The camera preview keeps running. Only the recognition stops.
            scanner?.pauseDetection();
            resultText.textContent = result.barcodes[0].text;
            nextButton.hidden = false;
        },
    });
    nextButton.addEventListener("click", () => {
        nextButton.hidden = true;
        scanner?.resumeDetection();
    });
    // @EndTag("Pause scanning after each result")
    return scanner;
}

export function flashlightControl(scanner: IBarcodeScannerHandle, torchButton: HTMLButtonElement): void {
    // @Tag("Turn the flashlight on and off")
    // Whether the scanner can control the flashlight depends on the browser and the camera.
    torchButton.hidden = !scanner.getActiveCameraInfo()?.supportsTorchControl;
    // The scanner provides no method that reads the flashlight state, so the app keeps it.
    let torchOn = false;
    torchButton.addEventListener("click", async () => {
        torchOn = !torchOn;
        await scanner.setTorchState(torchOn);
        torchButton.textContent = torchOn ? "Flash off" : "Flash on";
    });
    // @EndTag("Turn the flashlight on and off")
}

export function zoomControl(scanner: IBarcodeScannerHandle, zoomButton: HTMLButtonElement): void {
    // @Tag("Zoom in and out")
    // The scanner provides no method that reads the zoom, so the app keeps it.
    let zoom = 1;
    zoomButton.addEventListener("click", () => {
        zoom = zoom === 1 ? 2 : 1;
        // Digital zoom: 2 doubles the size of the camera preview.
        scanner.setZoom(zoom);
        zoomButton.textContent = zoom === 1 ? "Zoom 2x" : "Zoom 1x";
    });
    // @EndTag("Zoom in and out")
}

export function cameraControl(scanner: IBarcodeScannerHandle, cameraButton: HTMLButtonElement): void {
    // @Tag("Switch between the back and the front camera")
    // "environment" is the back camera and the default, "user" the front camera.
    let facingMode: CameraFacingMode = "environment";
    cameraButton.addEventListener("click", async () => {
        facingMode = facingMode === "environment" ? "user" : "environment";
        await scanner.setFacingMode(facingMode);
    });
    // @EndTag("Switch between the back and the front camera")
}

export async function colorsBeforeFirstFrame(): Promise<IBarcodeScannerHandle> {
    // @Tag("Change the colors before the first camera image")
    const scanner = await sdk.createBarcodeScanner({
        containerId: "<SCANNER-CONTAINER-ID>",
        // Fills the scanner until the camera delivers its first image. The default is black.
        backgroundColor: "#3949AB",
        // Colors the loading indicator. The default is black.
        spinnerColor: "#FFFFFF",
    });
    // @EndTag("Change the colors before the first camera image")
    return scanner;
}

export async function deniedPermission(container: HTMLElement): Promise<IBarcodeScannerHandle | undefined> {
    // @Tag("Handle a denied camera permission")
    try {
        return await sdk.createBarcodeScanner({ container: container });
    } catch (error) {
        if (error instanceof Error && error.name === "MediaError_PermissionDenied") {
            // The scanner has removed itself, so the container can display a message.
            container.textContent = "Allow camera access in the browser settings to scan barcodes.";
            return undefined;
        }
        throw error;
    }
    // @EndTag("Handle a denied camera permission")
}
