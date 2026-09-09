export type PropertyFormData = {
  type: string;
  listing_type: string;
  category: string;

  apartment_type: string;

  price: string;
  title: string;
  area: string;
  land_area_in_ares: string;

  country: string;
  city: string;
  address: string;
  located: string;
  public_transport: string[];

  registered: boolean;
  property_condition: string;

  total_number_of_rooms: string;
  bathroom_number: string;

  floor: string;
  floor_level: string;

  heating_type: string[];
  terrain: string;

  additional_equipment: string[];
  technical_equipment: string[];
  additional_furnishing: string[];

  sewage_system: string;
  hot_water: string;

  description: string;
};