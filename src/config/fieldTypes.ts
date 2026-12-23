// src/config/fieldTypes.ts

export const FIELD_TYPES: any = {
  // 🔴 osnovno
  listing_type: "select",
  category: "select",
  apartment_type: "select",

  price: "price",
  title: "input",
  area: "area",
  land_area_in_ares: "land_area_in_ares",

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
  structure: "room-type",
  total_number_of_rooms: "integer",
  bathroom_number: "integer",
  furnished: "select",
  floor: "integer",
  floor_level: "integer",
  rooms: "integer",
  heating_type: "select-multiple",
  terrain: "select",
  appartment_type: "select",
  // 🔴 ostalo
  additional_equipment: "select-multiple",
  technical_equipment: "select-multiple",
  additional_furnishing: "select-multiple",
  orientation: "select",

  sewage_system: "select",
  hot_water: "select",

  // 🔴 opis
  description: "textarea",
  client_type: "select",
};