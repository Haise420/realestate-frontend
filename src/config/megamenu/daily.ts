
import type { MegaMenuConfig } from "./megamenu.types";

const DAILY_SEARCH =
    "vrsta_oglasa=stan_na_dan";

export const dailyMegaMenu: MegaMenuConfig = {
    theme: "light",

    columns: [
        {
            title: "Gde ideš",
            items: [
                {
                    label: "Brvnare",
                    href: `/pretraga?${DAILY_SEARCH}&kategorija=brvnara`,
                },
                {
                    label: "Vikendice",
                    href: `/pretraga?${DAILY_SEARCH}&kategorija=vikendica_kuca_za_odmor`,
                },
                {
                    label: "Bungalovi",
                    href: `/pretraga?${DAILY_SEARCH}&kategorija=pokretna_kuca_bungalov`,
                },
            ],
        },
        {
            title: "Tip smeštaja",
            items: [
                {
                    label: "Apartmani u hotelu",
                    href: `/pretraga?${DAILY_SEARCH}&kategorija=apartmani_u_hotelu`,
                },
                {
                    label: "Apartmani u kući",
                    href: `/pretraga?${DAILY_SEARCH}&kategorija=apartmani_u_kuci`,
                },
                {
                    label: "Apartmani u stambenoj zgradi",
                    href: `/pretraga?${DAILY_SEARCH}&kategorija=apartmani_u_stambenoj_zgradi`,
                },
            ],
        },
        {
            title: "Za koga",
            items: [
                {
                    label: "Porodično",
                    href: `/pretraga?${DAILY_SEARCH}&brza-pretraga=porodicno`,
                },
                {
                    label: "Romantično",
                    href: `/pretraga?${DAILY_SEARCH}&brza-pretraga=romanticno`,
                },
                {
                    label: "Poslovno putovanje",
                    href: `/pretraga?${DAILY_SEARCH}&brza-pretraga=poslovno-putovanje`,
                },
                {
                    label: "Grupno",
                    href: `/pretraga?${DAILY_SEARCH}&brza-pretraga=grupno`,
                },
            ],
        },
        {
            title: "Destinacije",
            items: [
                {
                    label: "Beograd",
                    href: `/pretraga?${DAILY_SEARCH}&grad=beograd`,
                },
                {
                    label: "Novi Sad",
                    href: `/pretraga?${DAILY_SEARCH}&grad=novi-sad`,
                },
                {
                    label: "Zlatibor",
                    href: `/pretraga?${DAILY_SEARCH}&grad=zlatibor`,
                },
                {
                    label: "Kopaonik",
                    href: `/pretraga?${DAILY_SEARCH}&grad=kopaonik`,
                },
            ],
        },
    ],

    footer: {
        text: "Tražiš nešto na kratko?",
        highlightedText: "Nađi Gajbu.",

        action: {
            label: "Vidi sve smeštaje →",
            href: `/pretraga?${DAILY_SEARCH}`,
        },

        button: {
            label: "Postavi oglas",
            href: "/dodaj-nekretninu",
        },
    },
};
