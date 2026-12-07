import ScanbotSDK from "scanbot-web-sdk/ui";
import type { GenericDocument } from "scanbot-web-sdk/@types";
import { applyPaletteConfig } from "./config/PaletteConfig.ts";
import { applyActionBarConfig } from "./config/ActionBarConfig.ts";
import { applyTopBarConfig } from "./config/TopBarConfig.ts";
import { applyBehaviorConfig } from "./config/BehaviorConfig.ts";
import { applyGuidanceConfig } from "./config/GuidanceConfig.ts";
import { applyLocalizationConfig } from "./config/LocalizationConfig.ts";
import { applyViewFinderConfig } from "./config/ViewFinderConfig.ts";
import { applyMrzExampleOverlayConfig } from "./config/mrz/ExampleOverlayConfig.ts";
import { applyMrzFinderGuidanceConfig } from "./config/mrz/FinderGuidanceConfig.ts";
import { applyMrzIntroConfig } from "./config/mrz/IntroConfig.ts";

const CANCELLED = "No result. Your user most likely pressed the cancel button";

function formatDocument(document: GenericDocument) {
    return document.fields.map(field => {
        return `${field.type.name}:  ${field.value?.text}`
    }).join("\n");
}

export class Launcher {

    static async runMrz() {

        const config = new ScanbotSDK.UI.Config.MrzScannerScreenConfiguration();
        applyPaletteConfig(config);
        applyActionBarConfig(config);
        applyTopBarConfig(config);
        applyBehaviorConfig(config);
        applyGuidanceConfig(config);
        applyLocalizationConfig(config);
        applyViewFinderConfig(config);

        // MRZ-specific configuration.
        applyMrzExampleOverlayConfig(config);
        applyMrzFinderGuidanceConfig(config);
        applyMrzIntroConfig(config);

        const result = await ScanbotSDK.UI.createMrzScanner(config);

        if (!result) {
            return CANCELLED;
        }

        if (!result?.mrzDocument) {
            return "No MRZ document found";
        }

        return formatDocument(result.mrzDocument);
    }

    static async runDocumentDataExtractor() {

        const config = new ScanbotSDK.UI.Config.DocumentDataExtractorScreenConfiguration();
        applyPaletteConfig(config);
        applyActionBarConfig(config);
        applyTopBarConfig(config);
        applyBehaviorConfig(config);
        applyGuidanceConfig(config);
        applyLocalizationConfig(config);
        applyViewFinderConfig(config);

        const result = await ScanbotSDK.UI.createDocumentDataExtractor(config);

        if (!result) {
            return CANCELLED;
        }

        if (!result.document) {
            return `No document found. Status: ${result.recognitionStatus}`;
        }

        return formatDocument(result.document);
    }

    static async runVin() {

        const config = new ScanbotSDK.UI.Config.VinScannerScreenConfiguration();
        applyPaletteConfig(config);
        applyActionBarConfig(config);
        applyTopBarConfig(config);
        applyBehaviorConfig(config);
        applyGuidanceConfig(config);
        applyLocalizationConfig(config);
        applyViewFinderConfig(config);

        const result = await ScanbotSDK.UI.createVinScanner(config);

        if (!result) {
            return CANCELLED;
        }

        return `VIN: ${result.textResult.rawText}\nConfidence: ${result.textResult.confidence}`;
    }

    static async runCreditCard() {

        const config = new ScanbotSDK.UI.Config.CreditCardScannerScreenConfiguration();
        applyPaletteConfig(config);
        applyActionBarConfig(config);
        applyTopBarConfig(config);
        applyBehaviorConfig(config);
        applyGuidanceConfig(config);
        applyLocalizationConfig(config);
        applyViewFinderConfig(config);

        const result = await ScanbotSDK.UI.createCreditCardScanner(config);

        if (!result) {
            return CANCELLED;
        }

        if (!result.creditCard) {
            return `No credit card found. Status: ${result.recognitionStatus}`;
        }

        return formatDocument(result.creditCard);
    }

    static async runCheck() {

        const config = new ScanbotSDK.UI.Config.CheckScannerScreenConfiguration();
        applyPaletteConfig(config);
        applyActionBarConfig(config);
        applyTopBarConfig(config);
        applyBehaviorConfig(config);
        applyGuidanceConfig(config);
        applyLocalizationConfig(config);
        applyViewFinderConfig(config);

        const result = await ScanbotSDK.UI.createCheckScanner(config);

        if (!result) {
            return CANCELLED;
        }

        if (!result.check) {
            return `No check found. Status: ${result.recognitionStatus}`;
        }

        return formatDocument(result.check);
    }

    static async runTextPattern() {

        const config = new ScanbotSDK.UI.Config.TextPatternScannerScreenConfiguration();
        applyPaletteConfig(config);
        applyActionBarConfig(config);
        applyTopBarConfig(config);
        applyBehaviorConfig(config);
        applyGuidanceConfig(config);
        applyLocalizationConfig(config);
        applyViewFinderConfig(config);

        const result = await ScanbotSDK.UI.createTextPatternScanner(config);

        if (!result) {
            return CANCELLED;
        }

        return `Text: ${result.rawText}\nConfidence: ${result.confidence}`;
    }
}
