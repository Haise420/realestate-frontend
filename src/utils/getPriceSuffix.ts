export function getPriceSuffix(listingType: string) {
    switch (listingType) {
        case "iznajmljivanje":
            return "/ mesečno";

        case "stan_na_dan":
            return "/ dan";

        default:
            return "";
    }
}