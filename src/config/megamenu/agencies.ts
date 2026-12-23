import type { MegaMenuConfig } from "./megamenu.types";

export const agenciesMegaMenu: MegaMenuConfig = {
    columns: [
        {
            title: "Pregled",
            items: [
                {
                    label: "Sve agencije",
                    href: "/agencies",
                },
                {
                    label: "Investitori",
                    href: "/investors",
                },
                {
                    label: "Kompanije",
                    href: "/companies",
                },
            ],
        },
        {
            title: "Za profesionalce",
            items: [
                {
                    label: "Cenovnik",
                    href: "/pricing",
                },
                {
                    label: "Postani partner",
                    href: "/partners",
                },
                {
                    label: "Profil korisnika",
                    href: "/moj-nalog",
                },
                {
                    label: "Kontaktiraj prodaju",
                    href: "/contact",
                },
            ],
        },
        {
            title: "Alati",
            items: [
                {
                    label: "Analitika tržišta",
                    href: "/analytics",
                },
                {
                    label: "AI za agencije",
                    href: "/ai",
                },
                {
                    label: "CRM integracije",
                    href: "/crm",
                },
            ],
        },
        {
            title: "",
            items: [],
        },
    ],

    footer: {
        text: "Želiš da pređeš preč?",
        highlightedText: "Nađi Gajbu.",

        action: {
            label: "Istraži sve opcije",
            href: "/agencies",
        },

        button: {
            label: "Postavi oglas",
            href: "/dodaj-nekretninu",
        },
    },
};