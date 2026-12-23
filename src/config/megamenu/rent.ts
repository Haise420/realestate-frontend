
import type { MegaMenuConfig } from "./megamenu.types";

const RENT = "vrsta_oglasa=iznajmljivanje";

const categoryUrl = (category: string) =>
    `/pretraga?${RENT}&kategorija=${category}`;

export const rentMegaMenu: MegaMenuConfig = {
    theme: "light",
    columns: [
        {
            title: "Gde ćeš živeti",
            items: [
                {
                    label: "Stanovi",
                    href: categoryUrl("garsonjera"),
                },
                {
                    label: "Kuće",
                    href: categoryUrl("porodicna_kuca"),
                },
                {
                    label: "Sobe",
                    href: categoryUrl("sobe"),
                },
                {
                    label: "Ostali tipovi prostora",
                    href: categoryUrl("garaze_i_parking_mesta"),
                },
            ],
        },
        {
            title: "Zemljišta",
            items: [
                {
                    label: "Poljoprivredna zemljišta",
                    href: categoryUrl("vocnjak"),
                },
            ],
        },
        {
            title: "Poslovni prostori",
            items: [
                {
                    label: "Poslovni prostori",
                    href: categoryUrl("kancelarije"),
                },
                {
                    label: "Ugostiteljski objekti",
                    href: categoryUrl("restoran"),
                },
                {
                    label: "Sportski objekti",
                    href: categoryUrl("spa_centar"),
                },
                {
                    label: "Proizvodni objekti",
                    href: categoryUrl("poljoprivredni_objekti"),
                },
            ],
        },
        {
            title: "Brzi linkovi",
            items: [
                {
                    label: "🔥 Hitna ponuda",
                    href: `/pretraga?${RENT}&brza-pretraga=hitno`,
                },
                {
                    label: "Pretraga po gradu",
                    href: "/pretraga/cities",
                },
                {
                    label: "Stanovi do 400 €",
                    href: `/pretraga?${RENT}&kategorija=garsonjera&cena-do=400`,
                },
                {
                    label: "Kuće sa dvorištem",
                    href: `/pretraga?${RENT}&kategorija=porodicna_kuca&brza-pretraga=kuca-sa-dvoristem`,
                },
            ],
        },
    ],

    footer: {
        text: "Počinješ novi život?",
        highlightedText: "Nađi Gajbu.",

        action: {
            label: "Vidi sve za izdavanje →",
            href: `/pretraga?${RENT}`,
        },

        button: {
            label: "Postavi oglas",
            href: "/dodaj-nekretninu",
        },
    },
};
