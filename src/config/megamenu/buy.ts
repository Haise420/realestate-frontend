
import type { MegaMenuConfig } from "./megamenu.types";

const SALE = "vrsta_oglasa=prodaja";

const categoryUrl = (category: string) =>
    `/pretraga?${SALE}&kategorija=${category}`;

export const buyMegaMenu: MegaMenuConfig = {
    theme: "dark",
    columns: [
        {
            title: "Gde ćeš živeti",
            items: [
                { label: "Stanovi", href: categoryUrl("garsonjera") },
                { label: "Kuće", href: categoryUrl("porodicna_kuca") },
                { label: "Sobe", href: categoryUrl("sobe") },
                { label: "Ostali tipovi prostora", href: categoryUrl("garaze_i_parking_mesta") },
            ],
        },
        {
            title: "Zemljišta",
            items: [
                { label: "Građevinska zemljišta", href: categoryUrl("gradjevinska_zemljista") },
                { label: "Poljoprivredna zemljišta", href: categoryUrl("vocnjak") },
                { label: "Vikendice i brvnare", href: categoryUrl("pokretna_kuca_/_bungalov") },
            ],
        },
        {
            title: "Poslovni prostori",
            items: [
                { label: "Poslovni prostori", href: categoryUrl("kancelarije") },
                { label: "Ugostiteljski objekti", href: categoryUrl("restoran") },
                { label: "Sportski objekti", href: categoryUrl("spa_centar") },
                { label: "Proizvodni objekti", href: categoryUrl("poljoprivredni_objekti") },
            ],
        },
        {
            title: "Brzi linkovi",
            items: [
                { label: "🔥 Hitna ponuda", href: `/pretraga?${SALE}&brza-pretraga=hitno` },
                { label: "Pretraga po gradu", href: "/pretraga/cities" },
                { label: "Stanovi do 100.000 €", href: `/pretraga?${SALE}&kategorija=garsonjera&cena-do=100000` },
                { label: "Kuće sa dvorištem", href: `/pretraga?${SALE}&kategorija=porodicna_kuca&brza-pretraga=kuca-sa-dvoristem` },
            ],
        },
    ],
    footer: {
        text: "Počinješ novi život?",
        highlightedText: "Nađi Gajbu.",
        action: {
            label: "Vidi sve za prodaju →",
            href: `/pretraga?${SALE}`,
        },
        button: {
            label: "Postavi oglas",
            href: "/dodaj-nekretninu",
        },
    },
};
