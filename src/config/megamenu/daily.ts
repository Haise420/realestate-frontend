import type { MegaMenuConfig } from "./megamenu.types";

export const dailyMegaMenu: MegaMenuConfig = {
    theme: "light",
    columns: [
        {
            title: "Gde ideš",
            items: [
                {
                    label: "Vikendice i brvnare",
                    href: "/search?category=apartments",
                },
                {
                    label: "Stan na dan",
                    href: "/search?category=houses",
                },
                {
                    label: "Apartmani",
                    href: "/search?category=land",
                },
            ],
        },
        {
            title: "Tip smeštaja",
            items: [
                {
                    label: "Ceo objekat",
                    href: "/search?listing=sale&new=true",
                },
                {
                    label: "Privatna soba",
                    href: "/search?listing=sale",
                },
                {
                    label: "Deljeni prostor",
                    href: "/search?listing=sale&luxury=true",
                },
            ],
        },
        {
            title: "Za koga",
            items: [
                {
                    label: "Porodično",
                    href: "/search?purpose=family",
                },
                {
                    label: "Romantično",
                    href: "/search?purpose=investment",
                },
                {
                    label: "Poslovno putovanje",
                    href: "/search?category=commercial",
                },
                {
                    label: "Grupno",
                    href: "/search?category=commercial",
                },
            ],
        },
        {
            title: "Destinacije",
            items: [
                {
                    label: "Beograd",
                    href: "/search?city=Beograd",
                },
                {
                    label: "Novi Sad",
                    href: "/search?city=Novi%20Sad",
                },
                {
                    label: "Zlatibor",
                    href: "/search?city=Zlatibor",
                },
                {
                    label: "Kopaonik",
                    href: "/search?city=Kopaonik",
                },
            ],
        },
    ],

    footer: {
        text: "Tražiš nešto na kratko?",
        highlightedText: "Nađi Gajbu.",

        action: {
            label: "Vidi sve nekretnine →",
            href: "/search?listing=sale",
        },

        button: {
            label: "Postavi oglas",
            href: "/add-property",
        },
    },
};