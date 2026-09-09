import type { MegaMenuConfig } from "./megamenu.types";

export const newBuildMegaMenu: MegaMenuConfig = {
    theme: "dark",
    columns: [
        {
            title: "Istraži",
            items: [
                {
                    label: "Svi projekti",
                    href: "/new-build",
                },
                {
                    label: "Interaktivna mapa",
                    href: "/new-build/map",
                },
                {
                    label: "Lista investitora",
                    href: "/investors",
                },
            ],
        },
        {
            title: "Po statusu",
            items: [
                {
                    label: "U izgradnji",
                    href: "/new-build?status=construction",
                },
                {
                    label: "Useljivi",
                    href: "/new-build?status=ready",
                },
                {
                    label: "Najava",
                    href: "/new-build?status=announcement",
                },
            ],
        },
        {
            title: "Po gradu",
            items: [
                {
                    label: "Beograd",
                    href: "/new-build?city=beograd",
                },
                {
                    label: "Novi Sad",
                    href: "/new-build?city=novi-sad",
                },
                {
                    label: "Niš",
                    href: "/new-build?city=nis",
                },
            ],
        },
        {
            title: "Izdvojeno",
            items: [
                {
                    label: "⭐ Premium projekti",
                    href: "/new-build/premium",
                },
                {
                    label: "🆕 Novo u ponudi",
                    href: "/new-build/new",
                },
                {
                    label: "Do 2.000 €/m²",
                    href: "/new-build?max_price_m2=2000",
                },
                {
                    label: "Uskoro useljivi",
                    href: "/new-build?status=soon",
                },
            ],
        },
    ],

    footer: {
        text: "Žulja te keš?",
        highlightedText: "Nađi Gajbu.",

        action: {
            label: "Pretraga po datumu →",
            href: "/new-build?sort=date",
        },

        button: {
            label: "Postavi oglas",
            href: "/add-property",
        },
    },
};