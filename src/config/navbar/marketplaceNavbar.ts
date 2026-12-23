import { buyMegaMenu } from "../megamenu/buy";
import { rentMegaMenu } from "../megamenu/rent";
import { dailyMegaMenu } from "../megamenu/daily";
import { newBuildMegaMenu } from "../megamenu/newBuild";

export const marketplaceNavbar = {
    items: [
        {
            label: "Kupi",
            megaMenu: buyMegaMenu,
        },
        {
            label: "Iznajmi",
            megaMenu: rentMegaMenu,
        },
        {
            label: "Stan na dan",
            megaMenu: dailyMegaMenu,
        },
        {
            label: "Novogradnja",
            megaMenu: newBuildMegaMenu,
        },
        {
            label: "Agencije",
            href: "/agencije",
        }
    ],

    cta: {
        label: "Postavi oglas",
        href: "/dodaj-nekretninu"
    }
};