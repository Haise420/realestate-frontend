// src/config/formConfig.ts

export const CATEGORY_FIELDS: any = {
  // 🏠 KUĆE 
  kuce: [
  {
    section: "Osnovni podaci",
    groups: [
      {
        fields: [
          "price",
          "area",
          "land_area_in_ares",
        ],
        columns: 3,
      },
    ],
  },

  {
    section: "Lokacija",
    groups: [
      {
        fields: ["city", "address"],
        columns: 2,
      },
      {
        fields: ["located", "public_transport"],
        columns: 2,
      },

    ],
  },

  {
    section: "Nekretnina",
    groups: [
      {
        fields: [
          "property_condition",
          "total_number_of_rooms",
          "bathroom_number",
        ],
        columns: 3,
      },
      {
        fields: [
          "floor_level",
          "heating_type",
          "terrain",
        ],
        columns: 3,
      },
    ],
  },

  {
    section: "Dokumentacija",
    groups: [
      {
        fields: ["registered"],
        columns: 1,
      },
    ],
  },

  {
    section: "Ostali parametri",
    groups: [
      {
        fields: [
          "additional_equipment",
          "technical_equipment",
          "additional_furnishing",
        ],
        columns: 3,
      },
      {
        fields: ["sewage_system"],
        columns: 1,
      },
    ],
  },

  {
    section: "Opis oglasa",
    groups: [
      {
        fields: ["description"],
        columns: 1,
      },
    ],
  },
],

  // 🏢 STANOVI
stanovi: [
  {
    section: "Osnovni podaci",
    groups: [
      {
        fields: ["structure"],
        columns: 1,
      },
      {
        fields: ["price", "area"],
        columns: 2,
      },
    ],
  },

  {
    section: "Lokacija",
    groups: [
      {
        fields: ["city", "located"],
        columns: 2,
      },
      {
        fields: ["address", "public_transport"],
        columns: 2,
      },

    ],
  },

  {
    section: "Zgrada",
    groups: [
      {
        fields: ["floor", "floor_level", "total_number_of_rooms", "property_condition"],
        columns: 4,
      },

    ],
  },

  {
    section: "Nekretnina",
    groups: [
      {
        fields: [
          "apartment_type",
          "bathroom_number",
          "orientation"

        ],
        columns: 3,
      },
      {
        fields: [
          "heating_type",
          "furnished",
        ],
        columns: 2,
      }
                
    ],
  },

  {
    section: "Dokumentacija",
    groups: [
      {
        fields: ["registered"],
        columns: 1,
      },
    ],
  },

  {
    section: "Ostali parametri",
    groups: [
      {
        fields: [
          "additional_equipment",
          "additional_furnishing",
        ],
        columns: 2,
      },
      {
        fields: ["hot_water", "technical_equipment"],
        
        columns: 2,
      },
    ],
  },

  {
    section: "Opis oglasa",
    groups: [
      {
        fields: ["description"],
        columns: 1,
      },
    ],
  },
],

  // 🏢 Sobe
// 🏢 Sobe
sobe: [
  {
    section: "Osnovni podaci",
    groups: [
      {
        fields: ["price", "area"],
        columns: 2,
      },
    ],
  },
  {
    section: "Lokacija",
    groups: [
      {
        fields: ["city", "address"],
        columns: 2,
      },
      {
        fields: ["located", "public_transport"],
        columns: 2,
      },
    ],
  },
  {
    section: "Nekretnina",
    groups: [
      {
        fields: [
          "property_condition",
          "total_number_of_rooms",
          "bathroom_number",
        ],
        columns: 3,
      },
      {
        fields: [
          "floor_level",
          "heating_type",
          "terrain",
        ],
        columns: 3,
      },
    ],
  },
  {
    section: "Ostali parametri",
    groups: [
      {
        fields: [
          "additional_equipment",
          "technical_equipment",
          "additional_furnishing",
        ],
        columns: 3,
      },
      {
        fields: ["sewage_system"],
        columns: 1,
      },
    ],
  },
  {
    section: "Opis oglasa",
    groups: [
      {
        fields: ["description"],
        columns: 1,
      },
    ],
  },
],

  // 🏢 Ostali tipovi prostora
  // 🏢 Ostali tipovi prostora
ostali_tipovi_prostora: [
  {
    section: "Osnovni podaci",
    groups: [
      {
        fields: ["price", "area"],
        columns: 2,
      },
    ],
  },
  {
    section: "Lokacija",
    groups: [
      {
        fields: ["city", "address"],
        columns: 2,
      },
      {
        fields: ["located", "public_transport"],
        columns: 2,
      },
    ],
  },
  {
    section: "Nekretnina",
    groups: [
      {
        fields: ["property_condition"],
        columns: 1,
      },
    ],
  },
  {
    section: "Ostali parametri",
    groups: [
      {
        fields: [
          "additional_equipment",
          "technical_equipment",
          "additional_furnishing",
        ],
        columns: 3,
      },
      {
        fields: ["sewage_system"],
        columns: 1,
      },
    ],
  },
  {
    section: "Opis oglasa",
    groups: [
      {
        fields: ["description"],
        columns: 1,
      },
    ],
  },
],

  // 🏢 Gradjevinska zemljista
  // 🏢 Gradjevinska zemljista
gradjevinska_zemljista: [
  {
    section: "Osnovni podaci",
    groups: [
      {
        fields: [
          "price",
          "area",
          "land_area_in_ares",
        ],
        columns: 3,
      },
    ],
  },
  {
    section: "Lokacija",
    groups: [
      {
        fields: ["city", "address"],
        columns: 2,
      },
      {
        fields: ["located", "public_transport"],
        columns: 2,
      },
    ],
  },
  {
    section: "Nekretnina",
    groups: [
      {
        fields: ["terrain"],
        columns: 1,
      },
    ],
  },
  {
    section: "Ostali parametri",
    groups: [
      {
        fields: [
          "sewage_system",
          "water_availability",
          "electricity_availability",
        ],
        columns: 3,
      },
    ],
  },
  {
    section: "Opis oglasa",
    groups: [
      {
        fields: ["description"],
        columns: 1,
      },
    ],
  },
],

  // 🏢 Poljoprivredna zemljista
 // 🏢 Poljoprivredna zemljista
poljoprivredna_zemljista: [
  {
    section: "Osnovni podaci",
    groups: [
      {
        fields: [
          "price",
          "land_area_in_ares",
        ],
        columns: 2,
      },
    ],
  },
  {
    section: "Lokacija",
    groups: [
      {
        fields: ["city", "address"],
        columns: 2,
      },
      {
        fields: ["located", "public_transport"],
        columns: 2,
      },
    ],
  },
  {
    section: "Nekretnina",
    groups: [
      {
        fields: ["terrain"],
        columns: 1,
      },
    ],
  },
  {
    section: "Ostali parametri",
    groups: [
      {
        fields: [
          "sewage_system",
          "water_availability",
          "electricity_availability",
        ],
        columns: 3,
      },
    ],
  },
  {
    section: "Opis oglasa",
    groups: [
      {
        fields: ["description"],
        columns: 1,
      },
    ],
  },
],

  // 🏢 Vikendice i brvnare
// 🏢 Vikendice i brvnare
vikendice_i_brvnare: [
  {
    section: "Osnovni podaci",
    groups: [
      {
        fields: ["price", "area"],
        columns: 2,
      },
    ],
  },
  {
    section: "Lokacija",
    groups: [
      {
        fields: ["city", "address"],
        columns: 2,
      },
      {
        fields: ["located", "public_transport"],
        columns: 2,
      },
    ],
  },
  {
    section: "Nekretnina",
    groups: [
      {
        fields: [
          "rooms",
          "bathroom_number",
          "floor_level",
        ],
        columns: 3,
      },
      {
        fields: [
          "heating_type",
          "total_number_of_rooms",
          "property_condition",
        ],
        columns: 3,
      },
    ],
  },
  {
    section: "Ostali parametri",
    groups: [
      {
        fields: [
          "sewage_system",
          "additional_equipment",
          "technical_equipment",
        ],
        columns: 3,
      },
      {
        fields: ["additional_furnishing"],
        columns: 1,
      },
    ],
  },
  {
    section: "Opis oglasa",
    groups: [
      {
        fields: ["description"],
        columns: 1,
      },
    ],
  },
],
  
  // 🏢 Stan na dan
  stan_na_dan: [
    {
      section: "Osnovni podaci",
      groups: [
        {
          fields: ["price", "area"],
          columns: 2,
        },
      ],
    },
    {
      section: "Lokacija",
      groups: [
        {
          fields: ["city", "address"],
          columns: 2,
        },
        {
          fields: ["located", "public_transport"],
          columns: 2,
        },
      ],
    },
    {
      section: "Nekretnina",
      groups: [
        {
          fields: [
            "rooms",
            "bathroom_number",
            "floor_level",
          ],
          columns: 3,
        },
        {
          fields: [
            "heating_type",
            "total_number_of_rooms",
            "property_condition"
          ],
          columns: 3,
        },
       
      ],
    },
    
    {
      section: "Ostali parametri",
      groups: [
        {
          fields: [
            "sewage_system",
            "additional_equipment",
           
          ],
          columns: 2,
        },
        {
          fields: ["additional_furnishing", "technical_equipment"],
          columns: 2,
        },
      ],
    },
    {
      section: "Opis oglasa",
      groups: [
        {
          fields: ["description"],
          columns: 1,
        },
      ],
    },
  ],

  poslovni_prostori: [
    {
      section: "Osnovni podaci",
      groups: [
        {
          fields: ["price", "area"],
          columns: 2,
        },
      ],
    },
    {
      section: "Lokacija",
      groups: [
        {
          fields: ["city", "address"],
          columns: 2,
        },
        {
          fields: ["located", "public_transport"],
          columns: 2,
        },
      ],
    },
    {
      section: "Nekretnina",
      groups: [
        {
          fields: [
            "registered",
            "rooms",
            "bathroom_number",
          ],
          columns: 3,
        },
        {
          fields: [
            "floor_level",
            "heating_type",
            "total_number_of_rooms",
          ],
          columns: 3,
        },
        {
          fields: ["property_condition"],
          columns: 1,
        },
      ],
    },
    {
      section: "Ostali parametri",
      groups: [
        {
          fields: [
            "sewage_system",
            "additional_equipment",
            "technical_equipment",
          ],
          columns: 3,
        },
        {
          fields: ["additional_furnishing"],
          columns: 1,
        },
      ],
    },
    {
      section: "Opis oglasa",
      groups: [
        {
          fields: ["description"],
          columns: 1,
        },
      ],
    },
  ],




  // 🏢 Ugostiteljski objekti
  ugostiteljski_objekti: [
    {
      section: "Osnovni podaci",
      groups: [
        {
          fields: ["price", "area"],
          columns: 2,
        },
      ],
    },
    {
      section: "Lokacija",
      groups: [
        {
          fields: ["city", "address"],
          columns: 2,
        },
        {
          fields: ["located", "public_transport"],
          columns: 2,
        },
      ],
    },
    {
      section: "Nekretnina",
      groups: [
        {
          fields: [
            "registered",
            "rooms",
            "bathroom_number",
          ],
          columns: 3,
        },
        {
          fields: [
            "floor_level",
            "heating_type",
            "total_number_of_rooms",
          ],
          columns: 3,
        },
        {
          fields: ["property_condition"],
          columns: 1,
        },
      ],
    },
    {
      section: "Ostali parametri",
      groups: [
        {
          fields: [
            "sewage_system",
            "additional_equipment",
            "technical_equipment",
          ],
          columns: 3,
        },
        {
          fields: ["additional_furnishing"],
          columns: 1,
        },
      ],
    },
    {
      section: "Opis oglasa",
      groups: [
        {
          fields: ["description"],
          columns: 1,
        },
      ],
    },
  ],

  // 🏢 Sportski objekti
  sportski_objekti: [
    {
      section: "Osnovni podaci",
      groups: [
        {
          fields: ["price", "area"],
          columns: 2,
        },
      ],
    },
    {
      section: "Lokacija",
      groups: [
        {
          fields: ["city", "address"],
          columns: 2,
        },
        {
          fields: ["located", "public_transport"],
          columns: 2,
        },
      ],
    },
    {
      section: "Nekretnina",
      groups: [
        {
          fields: [
            "registered",
            "rooms",
            "bathroom_number",
          ],
          columns: 3,
        },
        {
          fields: [
            "floor_level",
            "heating_type",
            "total_number_of_rooms",
          ],
          columns: 3,
        },
        {
          fields: ["property_condition"],
          columns: 1,
        },
      ],
    },
    {
      section: "Ostali parametri",
      groups: [
        {
          fields: [
            "sewage_system",
            "additional_equipment",
            "technical_equipment",
          ],
          columns: 3,
        },
        {
          fields: ["additional_furnishing"],
          columns: 1,
        },
      ],
    },
    {
      section: "Opis oglasa",
      groups: [
        {
          fields: ["description"],
          columns: 1,
        },
      ],
    },
  ],

  // 🏢 Proizvodni objekti
  proizvodni_objekti: [
    {
      section: "Osnovni podaci",
      groups: [
        {
          fields: ["price", "area"],
          columns: 2,
        },
      ],
    },
    {
      section: "Lokacija",
      groups: [
        {
          fields: ["city", "address"],
          columns: 2,
        },
        {
          fields: ["located", "public_transport"],
          columns: 2,
        },
      ],
    },
    {
      section: "Nekretnina",
      groups: [
        {
          fields: [
            "registered",
            "rooms",
            "bathroom_number",
          ],
          columns: 3,
        },
        {
          fields: [
            "floor_level",
            "heating_type",
            "total_number_of_rooms",
          ],
          columns: 3,
        },
        {
          fields: ["property_condition"],
          columns: 1,
        },
      ],
    },
    {
      section: "Ostali parametri",
      groups: [
        {
          fields: [
            "sewage_system",
            "additional_equipment",
            "technical_equipment",
          ],
          columns: 3,
        },
        {
          fields: ["additional_furnishing"],
          columns: 1,
        },
      ],
    },
    {
      section: "Opis oglasa",
      groups: [
        {
          fields: ["description"],
          columns: 1,
        },
      ],
    },
  ],

};