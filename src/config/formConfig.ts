// src/config/formConfig.ts

export const CATEGORY_FIELDS: any = {
  // 🏠 KUĆE 
  kuce: [
    {
      section: "Osnovni podaci",
      fields: [
        "listing_type",
        "price",
        "title",
        "area",
        "land_area_in_ares",
      ],
    },
    {
      section: "Lokacija",
      fields: [
        "country",
        "city",
        "address",
        "located",
        "public_transport",
      ],
    },
    {
      section: "Tip nekretnine",
      fields: [
        "registered",
        "property_condition",
        "total_number_of_rooms",
        "bathroom_number",
        "floor_level",
        "heating_type",
        "terrain",
      ],
    },
    {
      section: "Ostali parametri",
      fields: [
        "additional_equipment",
        "technical_equipment",
        "additional_furnishing",
        "sewage_system",
      ],
    },
    {
      section: "Opis oglasa",
      fields: ["description"],
    },
  ],

  // 🏢 STANOVI
  stanovi: [
    {
      section: "Osnovni podaci",
      fields: [
        "listing_type",
        "apartment_type",
        "price",
        "title",
        "area",
      ],
    },
    {
      section: "Lokacija",
      fields: [
        "country",
        "city",
        "address",
        "located",
        "public_transport",
      ],
    },
    {
      section: "Tip nekretnine",
      fields: [
        "registered",
        "property_condition",
        "total_number_of_rooms",
        "bathroom_number",
        "floor",
        "floor_level",
        "heating_type",
      ],
    },
    {
      section: "Ostali parametri",
      fields: [
        "additional_equipment",
        "technical_equipment",
        "additional_furnishing",
        "hot_water",
      ],
    },
    {
      section: "Opis oglasa",
      fields: ["description"],
    },
  ],

  // 🏢 Sobe
  sobe: [
    {
      section: "Osnovni podaci",
      fields: [
        "listing_type",
        "price",
        "title",
        "area",

      ],
    },
    {
      section: "Lokacija",
      fields: [
        "country",
        "city",
        "address",
        "located",
        "public_transport",
      ],
    },
    {
      section: "Tip nekretnine",
      fields: [
        "registered",
        "property_condition",
        "total_number_of_rooms",
        "bathroom_number",
        "floor_level",
        "heating_type",
        "terrain",
      ],
    },
    {
      section: "Ostali parametri",
      fields: [
        "additional_equipment",
        "technical_equipment",
        "additional_furnishing",
        "sewage_system",
      ],
    },
    {
      section: "Opis oglasa",
      fields: ["description"],
    },
  ],

  // 🏢 Ostali tipovi prostora
  ostali_tipovi_prostora: [
    {
      section: "Osnovni podaci",
      fields: [
        "listing_type",
        "price",
        "title",
        "area",

      ],
    },
    {
      section: "Lokacija",
      fields: [
        "country",
        "city",
        "address",
        "located",
        "public_transport",
      ],
    },
    {
      section: "Tip nekretnine",
      fields: [
        "registered",
        "property_condition",
      ],
    },
    {
      section: "Ostali parametri",
      fields: [
        "additional_equipment",
        "technical_equipment",
        "additional_furnishing",
        "sewage_system",
      ],
    },
    {
      section: "Opis oglasa",
      fields: ["description"],
    },
  ],

  // 🏢 Gradjevinska zemljista
  gradjevinska_zemljista: [
    {
      section: "Osnovni podaci",
      fields: [
        "listing_type",
        "price",
        "title",
        "area",
        "land_area_in_ares",
      ],
    },
    {
      section: "Lokacija",
      fields: [
        "country",
        "city",
        "address",
        "located",
        "public_transport",
      ],
    },
    {
      section: "Tip nekretnine",
      fields: [
        "registered",
        "terrain",
      ],
    },
    {
      section: "Ostali parametri",
      fields: [
        "sewage_system",
        "water_availability",
        "electricity_availability",
      ],
    },
    {
      section: "Opis oglasa",
      fields: ["description"],
    },
  ],

  // 🏢 Poljoprivredna zemljista
  poljoprivredna_zemljista: [
    {
      section: "Osnovni podaci",
      fields: [
        "listing_type",
        "price",
        "title",
        "land_area_in_ares",
   
      ],
    },
    {
      section: "Lokacija",
      fields: [
        "country",
        "city",
        "address",
        "located",
        "public_transport",
      ],
    },
    {
      section: "Tip nekretnine",
      fields: [
        "registered",
        "terrain",
      ],
    },
    {
      section: "Ostali parametri",
      fields: [
        "sewage_system",
        "water_availability",
        "electricity_availability",
      ],
    },
    {
      section: "Opis oglasa",
      fields: ["description"],
    },
  ],

  // 🏢 Vikendice i brvnare
  vikendice_i_brvnare: [
    {
      section: "Osnovni podaci",
      fields: [
        "listing_type",
        "price",
        "title",
        "area",
   
      ],
    },
    {
      section: "Lokacija",
      fields: [
        "country",
        "city",
        "address",
        "located",
        "public_transport",
      ],
    },
    {
      section: "Tip nekretnine",
      fields: [
        "registered",
        "rooms",
        "bathroom_number",
        "floor_level",
        "heating_type",
        "total_number_of_rooms",
        "property_condition"
      ],
    },
    {
      section: "Ostali parametri",
      fields: [
        "sewage_system",
        "additional_equipment",
        "technical_equipment",
        "additional_furnishing",
      ],
    },
    {
      section: "Opis oglasa",
      fields: ["description"],
    },
  ],
  
  // 🏢 Stan na dan
  stan_na_dan: [
    {
      section: "Osnovni podaci",
      fields: [
        "listing_type",
        "price",
        "title",
        "area",
   
      ],
    },
    {
      section: "Lokacija",
      fields: [
        "country",
        "city",
        "address",
        "located",
        "public_transport",
      ],
    },
    {
      section: "Tip nekretnine",
      fields: [
        "registered",
        "rooms",
        "bathroom_number",
        "floor_level",
        "heating_type",
        "total_number_of_rooms",
        "property_condition"
      ],
    },
    {
      section: "Ostali parametri",
      fields: [
        "sewage_system",
        "additional_equipment",
        "technical_equipment",
        "additional_furnishing",
      ],
    },
    {
      section: "Opis oglasa",
      fields: ["description"],
    },
  ],

  poslovni_prostori: [
    {
      section: "Osnovni podaci",
      fields: [
        "listing_type",
        "price",
        "title",
        "area",
   
      ],
    },
    {
      section: "Lokacija",
      fields: [
        "country",
        "city",
        "address",
        "located",
        "public_transport",
      ],
    },
    {
      section: "Tip nekretnine",
      fields: [
        "registered",
        "rooms",
        "bathroom_number",
        "floor_level",
        "heating_type",
        "total_number_of_rooms",
        "property_condition"
      ],
    },
    {
      section: "Ostali parametri",
      fields: [
        "sewage_system",
        "additional_equipment",
        "technical_equipment",
        "additional_furnishing",
      ],
    },
    {
      section: "Opis oglasa",
      fields: ["description"],
    },
  ],




  // 🏢 Ugostiteljski objekti
  ugostiteljski_objekti: [
    {
      section: "Osnovni podaci",
      fields: [
        "listing_type",
        "price",
        "title",
        "area",
   
      ],
    },
    {
      section: "Lokacija",
      fields: [
        "country",
        "city",
        "address",
        "located",
        "public_transport",
      ],
    },
    {
      section: "Tip nekretnine",
      fields: [
        "registered",
        "rooms",
        "bathroom_number",
        "floor_level",
        "heating_type",
        "total_number_of_rooms",
        "property_condition"
      ],
    },
    {
      section: "Ostali parametri",
      fields: [
        "sewage_system",
        "additional_equipment",
        "technical_equipment",
        "additional_furnishing",
      ],
    },
    {
      section: "Opis oglasa",
      fields: ["description"],
    },
  ],

  // 🏢 Sportski objekti
  sportski_objekti: [
    {
      section: "Osnovni podaci",
      fields: [
        "listing_type",
        "price",
        "title",
        "area",
   
      ],
    },
    {
      section: "Lokacija",
      fields: [
        "country",
        "city",
        "address",
        "located",
        "public_transport",
      ],
    },
    {
      section: "Tip nekretnine",
      fields: [
        "registered",
        "rooms",
        "bathroom_number",
        "floor_level",
        "heating_type",
        "total_number_of_rooms",
        "property_condition"
      ],
    },
    {
      section: "Ostali parametri",
      fields: [
        "sewage_system",
        "additional_equipment",
        "technical_equipment",
        "additional_furnishing",
      ],
    },
    {
      section: "Opis oglasa",
      fields: ["description"],
    },
  ],

  // 🏢 Proizvodni objekti
  proizvodni_objekti: [
    {
      section: "Osnovni podaci",
      fields: [
        "listing_type",
        "price",
        "title",
        "area",
   
      ],
    },
    {
      section: "Lokacija",
      fields: [
        "country",
        "city",
        "address",
        "located",
        "public_transport",
      ],
    },
    {
      section: "Tip nekretnine",
      fields: [
        "registered",
        "rooms",
        "bathroom_number",
        "floor_level",
        "heating_type",
        "total_number_of_rooms",
        "property_condition"
      ],
    },
    {
      section: "Ostali parametri",
      fields: [
        "sewage_system",
        "additional_equipment",
        "technical_equipment",
        "additional_furnishing",
      ],
    },
    {
      section: "Opis oglasa",
      fields: ["description"],
    },
  ],

};