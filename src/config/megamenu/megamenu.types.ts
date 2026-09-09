export interface MegaMenuItem {
    label: string;
    href: string;

    icon?: string;
    badge?: string;
}

export interface MegaMenuColumn {
    title: string;
    items: MegaMenuItem[];
}

export interface MegaMenuFooter {
    text: string;
    highlightedText?: string;

    action: {
        label: string;
        href: string;
    };

    button: {
        label: string;
        href: string;
    };
}

export interface MegaMenuConfig {
    theme?: MegaMenuTheme;

    columns: MegaMenuColumn[];

    footer?: MegaMenuFooter;
}


export type MegaMenuTheme = "light" | "dark";