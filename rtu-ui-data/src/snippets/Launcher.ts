import ScanbotSDK from "scanbot-web-sdk/ui";
import type { GenericDocument } from "scanbot-web-sdk/@types";

const CANCELLED = "No result. Your user most likely pressed the cancel button";

function formatDocument(document: GenericDocument) {
    return document.fields.map(field => {
        return `${field.type.name}:  ${field.value?.text}`
    }).join("\n");
}

export class Launcher {

    static async runMrz() {

        // @Tag("Launching the MRZ scanner")
        // Create the default configuration object.
        const config = new ScanbotSDK.UI.Config.MrzScannerScreenConfiguration();
        // Launch the scanner. The SDK must be initialized beforehand.
        const result = await ScanbotSDK.UI.createMrzScanner(config);
        // @EndTag("Launching the MRZ scanner")

        if (!result) {
            return CANCELLED;
        }

        if (!result?.mrzDocument) {
            return "No MRZ document found";
        }

        return formatDocument(result.mrzDocument);
    }

    static async runDocumentDataExtractor() {

        // @Tag("Launching the document data extractor")
        // Create the default configuration object.
        const config = new ScanbotSDK.UI.Config.DocumentDataExtractorScreenConfiguration();
        // Launch the scanner. The SDK must be initialized beforehand.
        const result = await ScanbotSDK.UI.createDocumentDataExtractor(config);
        // @EndTag("Launching the document data extractor")

        if (!result) {
            return CANCELLED;
        }

        if (!result.document) {
            return `No document found. Status: ${result.recognitionStatus}`;
        }

        return formatDocument(result.document);
    }

    static async runVin() {
        // @Tag("Launching the VIN scanner")
        // Create the default configuration object.
        const config = new ScanbotSDK.UI.Config.VinScannerScreenConfiguration();
        // Launch the scanner. The SDK must be initialized beforehand.
        const result = await ScanbotSDK.UI.createVinScanner(config);
        // @EndTag("Launching the VIN scanner")

        if (!result) {
            return CANCELLED;
        }

        let text = `VIN: ${result.textResult.rawText}\nConfidence: ${result.textResult.confidence}`;
        if (result.barcodeResult.status === "SUCCESS") {
            text += `\nVIN from barcode: ${result.barcodeResult.extractedVIN}`;
        }
        return text;
    }

    static async runCreditCard() {

        // @Tag("Launching the credit card scanner")
        // Create the default configuration object.
        const config = new ScanbotSDK.UI.Config.CreditCardScannerScreenConfiguration();
        // Launch the scanner. The SDK must be initialized beforehand.
        const result = await ScanbotSDK.UI.createCreditCardScanner(config);
        // @EndTag("Launching the credit card scanner")

        if (!result) {
            return CANCELLED;
        }

        if (!result.creditCard) {
            return `No credit card found. Status: ${result.recognitionStatus}`;
        }

        return formatDocument(result.creditCard);
    }

    static async runCheck() {

        // @Tag("Launching the check scanner")
        // Create the default configuration object.
        const config = new ScanbotSDK.UI.Config.CheckScannerScreenConfiguration();
        // Launch the scanner. The SDK must be initialized beforehand.
        const result = await ScanbotSDK.UI.createCheckScanner(config);
        // @EndTag("Launching the check scanner")

        if (!result) {
            return CANCELLED;
        }

        if (!result.check) {
            return `No check found. Status: ${result.recognitionStatus}`;
        }

        return formatDocument(result.check);
    }

    static async runTextPattern() {

        // @Tag("Launching the text pattern scanner")
        // Create the default configuration object.
        const config = new ScanbotSDK.UI.Config.TextPatternScannerScreenConfiguration();
        // Launch the scanner. The SDK must be initialized beforehand.
        const result = await ScanbotSDK.UI.createTextPatternScanner(config);
        // @EndTag("Launching the text pattern scanner")

        if (!result) {
            return CANCELLED;
        }

        return `Text: ${result.rawText}\nConfidence: ${result.confidence}`;
    }
}
