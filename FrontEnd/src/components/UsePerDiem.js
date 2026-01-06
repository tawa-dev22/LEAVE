import countryRates from "./Country";

export const usePerDiem = (selectedCountry) => {
    if (selectedCountry && countryRates[selectedCountry]) {
        return countryRates[selectedCountry];
    }

    return "";
};
