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