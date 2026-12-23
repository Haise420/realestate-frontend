export const CATEGORY_TO_APARTMENT_TYPE: Record<string, string> = {
  garsonjera: "garsonjera",

  jednosoban_stan: "jednosoban",
  jednoiposoban_stan: "jednoiposoban",

  dvosoban_stan: "dvosoban",
  dvoiposoban_stan: "dvoiposoban",

  trosoban_stan: "trosoban",
  troiposoban_stan: "troiposoban",

  cetvorosoban_stan: "cetvorosoban",

  "petosoban+_stan": "petosoban+",
};

export const APARTMENT_TYPE_TO_CATEGORY: Record<string, string> = {
  garsonjera: "garsonjera",

  jednosoban: "jednosoban_stan",
  jednoiposoban: "jednoiposoban_stan",

  dvosoban: "dvosoban_stan",
  dvoiposoban: "dvoiposoban_stan",

  trosoban: "trosoban_stan",
  troiposoban: "troiposoban_stan",

  cetvorosoban: "cetvorosoban_stan",

  "petosoban+": "petosoban+_stan",
};


export const APARTMENT_STRUCTURE_CONFIG: Record<
  string,
  {
    options: string[];
    defaultValue: string;
  }
> = {
  garsonjera: {
    options: ["garsonjera", "jednosoban stan", "jednoiposoban stan"],
    defaultValue: "garsonjera",
  },

  jednosoban_stan: {
    options: ["garsonjera", "jednosoban stan", "jednoiposoban stan"],
    defaultValue: "jednosoban stan",
  },

  jednoiposoban_stan: {
    options: ["garsonjera", "jednosoban stan", "jednoiposoban stan"],
    defaultValue: "jednoiposoban stan",
  },

  dvosoban_stan: {
    options: ["jednoiposoban stan", "dvosoban stan", "dvoiposoban stan"],
    defaultValue: "dvosoban stan",
  },

  dvoiposoban_stan: {
    options: ["jednoiposoban stan", "dvosoban stan", "dvoiposoban stan"],
    defaultValue: "dvoiposoban stan",
  },

  trosoban_stan: {
    options: ["dvoiposoban stan", "trosoban stan", "troiposoban stan"],
    defaultValue: "trosoban stan",
  },

  troiposoban_stan: {
    options: ["dvoiposoban stan", "trosoban stan", "troiposoban stan"],
    defaultValue: "troiposoban stan",
  },

  cetvorosoban_stan: {
    options: ["troiposoban stan", "cetvrosoban stan", "petosoban+ stan"],
    defaultValue: "cetvrosoban stan",
  },

  "petosoban_stan": {
    options: ["troiposoban stan", "cetvrosoban stan", "petosoban+ stan"],
    defaultValue: "petosoban+ stan",
  },
};