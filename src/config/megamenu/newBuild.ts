import type { MegaMenuConfig } from "./megamenu.types";

export const newBuildMegaMenu: MegaMenuConfig = {
    theme: "light",
    columns: [
        {
            title: "Istraži",
            items: [
                {
                    label: "Svi projekti",
                    href: "/pretraga?vrsta_oglasa=novogradnja",
                },
                {
                    label: "Interaktivna mapa",
                    href: "/pretraga?vrsta_oglasa=novogradnja&prikaz=mapa",
                },
                {
                    label: "Lista investitora",
                    href: "/investitori",
                },
            ],
        },
        {
            title: "Po statusu",
            items: [
                {
                    label: "U izgradnji",
                    href: "/pretraga?vrsta_oglasa=novogradnja&status=construction",
                },
                {
                    label: "Useljivi",
                    href: "/pretraga?vrsta_oglasa=novogradnja&status=ready",
                },
                {
                    label: "Najava",
                    href: "/pretraga?vrsta_oglasa=novogradnja&status=announcement",
                },
            ],
        },
        {
            title: "Po gradu",
            items: [
                {
                    label: "Beograd",
                    href: "/pretraga?vrsta_oglasa=novogradnja&grad=beograd",
                },
                {
                    label: "Novi Sad",
                    href: "/pretraga?vrsta_oglasa=novogradnja&grad=novi-sad",
                },
                {
                    label: "Niš",
                    href: "/pretraga?vrsta_oglasa=novogradnja&grad=nis",
                },
            ],
        },
        {
            title: "Izdvojeno",
            items: [
                {
                    label: "⭐ Premium projekti",
                    href: "/pretraga?vrsta_oglasa=novogradnja&brza-pretraga=premium-projekti",
                },
                {
                    label: "🆕 Novo u ponudi",
                    href: "/pretraga?vrsta_oglasa=novogradnja&brza-pretraga=novo-u-ponudi",
                },
                {
                    label: "Do 2.000 €/m²",
                    href: "/pretraga?vrsta_oglasa=novogradnja&cena-po-m2-do=2000",
                },
                {
                    label: "Uskoro useljivi",
                    href: "/pretraga?vrsta_oglasa=novogradnja&brza-pretraga=uskoro-useljivi",
                },
            ],
        },
    ],

    footer: {
        text: "Žulja te keš?",
        highlightedText: "Nađi Gajbu.",

        action: {
            label: "Pretraga po datumu →",
            href: "/pretraga?vrsta_oglasa=novogradnja&sort=date",
        },

        button: {
            label: "Postavi oglas",
            href: "/dodaj-nekretninu",
        },
    },
};