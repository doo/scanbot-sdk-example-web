import type { UIConfig } from "scanbot-web-sdk/@types";

// Union of all data scanner screen configurations, used by config snippets that only touch shared properties.
export type DataScannerScreenConfiguration =
    | UIConfig.MrzScannerScreenConfiguration
    | UIConfig.DocumentDataExtractorScreenConfiguration
    | UIConfig.VinScannerScreenConfiguration
    | UIConfig.CreditCardScannerScreenConfiguration
    | UIConfig.CheckScannerScreenConfiguration
    | UIConfig.TextPatternScannerScreenConfiguration;
