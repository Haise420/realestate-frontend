import type { MegaMenuConfig } from "./megamenu.types";

export const buyMegaMenu: MegaMenuConfig = {
    theme: "dark",
    columns: [
        {
            title: "Gde ćeš živeti",
            items: [
                {
                    label: "Stanovi",
                    href: "/search?listing=sale&category=apartments",
                },
                {
                    label: "Kuće",
                    href: "/search?listing=sale&category=houses",
                },
                {
                    label: "Sobe",
                    href: "/search?listing=sale&category=rooms",
                },
                {
                    label: "Ostali tipovi prostora",
                    href: "/search?listing=sale&category=other",
                },
            ],
        },
        {
            title: "Zemljišta",
            items: [
                {
                    label: "Građevinska zemljišta",
                    href: "/search?listing=sale&category=building-land",
                },
                {
                    label: "Poljoprivredna zemljišta",
                    href: "/search?listing=sale&category=agricultural-land",
                },
            ],
        },
        {
            title: "Poslovni prostori",
            items: [
                {
                    label: "Poslovni prostori",
                    href: "/search?listing=sale&category=office",
                },
                {
                    label: "Ugostiteljski objekti",
                    href: "/search?listing=sale&category=hospitality",
                },
                {
                    label: "Sportski objekti",
                    href: "/search?listing=sale&category=sports",
                },
                {
                    label: "Proizvodni objekti",
                    href: "/search?listing=sale&category=industrial",
                },
            ],
        },
        {
            title: "Brzi linkovi",
            items: [
                {
                    label: "🔥 Hitna ponuda",
                    href: "/urgent",
                },
                {
                    label: "Pretraga po gradu",
                    href: "/search/cities",
                },
                {
                    label: "Stanovi do 100.000 €",
                    href: "/search?max_price=100000",
                },
                {
                    label: "Kuće sa dvorištem",
                    href: "/search?feature=garden",
                },
            ],
        },
    ],

    footer: {
        text: "Počinješ novi život?",
        highlightedText: "Nađi Gajbu.",

        action: {
            label: "Vidi sve za prodaju →",
            href: "/search?listing=sale",
        },

        button: {
            label: "Postavi oglas",
            href: "/add-property",
        },
    },
};