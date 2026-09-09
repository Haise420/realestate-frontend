import type { MegaMenuConfig } from "../megamenu/megamenu.types";


export interface NavbarItem {

    label: string;

    href?: string;

    megaMenu?: MegaMenuConfig;


}

export interface NavbarConfig {

    items: NavbarItem[];

    cta?: {
        label: string;
        href: string;
    };

}