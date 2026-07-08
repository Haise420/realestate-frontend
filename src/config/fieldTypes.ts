// src/config/fieldTypes.ts

export const FIELD_TYPES: any = {
  // 🔴 osnovno
  listing_type: "select",
  category: "select",
  apartment_type: "select",

  price: "input",
  title: "input",
  area: "input",
  land_area_in_ares: "input",

  // 🔴 lokacija
  country: "select",
  city: "select",
  address: "input",
  located: "select",

  public_transport: "select-multiple",

  // 🔴 tip nekretnine
  registered: "checkbox",
  property_condition: "select",
  water_availability: "select",
  electricity_availability: "select",

  total_number_of_rooms: "input",
  bathroom_number: "input",

  floor: "input",
  floor_level: "input",

  heating_type: "select-multiple",
  terrain: "select",
  appartment_type: "select",
  // 🔴 ostalo
  additional_equipment: "select-multiple",
  technical_equipment: "select-multiple",
  additional_furnishing: "select-multiple",

  sewage_system: "select",
  hot_water: "select",

  // 🔴 opis
  description: "textarea",
  client_type: "select",
};