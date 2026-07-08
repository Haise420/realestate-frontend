// src/pages/AddPropertyPage.tsx

import { useState, useEffect } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/navigation/Navbar";
import { INITIAL_FORM } from "../../config/initialForm";
import { CATEGORY_FIELDS } from "../../config/formConfig";
import { FIELD_TYPES } from "../../config/fieldTypes";
import { FIELD_LABELS } from "../../config/fieldLabels";
import { FIELD_CHOICES_MAP } from "../../config/fieldChoicesMap";
import { CATEGORY_LABELS } from "../../config/categoryLabels";

export default function AddPropertyPage() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("access");
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<any>(INITIAL_FORM);
  const [choices, setChoices] = useState<any>({});
  const [images, setImages] = useState<File[]>([]);

  // 🔥 FETCH
  useEffect(() => {
    const fetchChoices = async () => {
      const res = await api.get("choices/");
      setChoices(res.data);
    };

    fetchChoices();
  }, []);

// 🔧 HANDLERS

const handleChange = (e: any) => {
  const { name, value, type, checked } = e.target;

  setForm((prev: any) => ({
    ...prev,
    [name]: type === "checkbox" ? checked : value,
  }));
};


const handleCategoryChange = (e: any) => {
  const selectedCategory = e.target.value;

  let newType = form.type;

  for (const [group, subs] of Object.entries(choices.kategorija_map || {})) {
    if ((subs as string[]).includes(selectedCategory)) {
      newType = group;
      break;
    }
  }

  setForm((prev: any) => ({
    ...prev,
    category: selectedCategory,
    type: newType,
  }));
};

const handleSubmit = async () => {
  try {
    console.log("SUBMIT DATA:", form);

    // 1. create property
    const res = await api.post("properties/create/", form);
    const propertyId = res.data.id;

    // 2. upload images
    if (images.length > 0) {
      const formData = new FormData();

      formData.append("property_id", propertyId);

      images.forEach((img) => {
        formData.append("images", img);
      });

      await api.post("properties/add-images/", formData);
    }

    navigate("/");

  } catch (err: any) {
    console.error(err.response?.data);
  }
};

  // 🧠 BUILD KATEGORIJA
  const buildKategorija = () => {
    if (!choices.kategorija || !choices.kategorija_map) return {};

    const result: any = {};

    Object.entries(choices.kategorija).forEach(([key, label]) => {
      result[key] = {
        label,
        children: {},
      };

      const subs = choices.kategorija_map[key] || [];

      subs.forEach((sub: string) => {
        result[key].children[sub] =
          CATEGORY_LABELS[sub] || sub;
      });
    });

    return result;
  };

  const kategorija = buildKategorija();

  // 🧠 CATEGORY → GROUP
  const getCategoryGroup = (category: string) => {
    if (!choices.kategorija_map) return null;

    for (const [group, subs] of Object.entries(choices.kategorija_map)) {
      if ((subs as string[]).includes(category)) {
        return group;
      }
    }

    return null;
  };

    const group =
      getCategoryGroup(form.category) || form.type;

    const sections = CATEGORY_FIELDS[group || ""] || [];

  // 🔧 OPTIONS
  const renderOptions = (obj: any) =>
    Object.entries(obj || {}).map(([v, l]) => (
      <option key={v} value={v}>
        {l as string}
      </option>
    ));

  // 🔥 GENERIČKI FIELD
  const renderField = (field: string) => {
    const type = FIELD_TYPES[field];
    const choiceKey = FIELD_CHOICES_MAP[field];
    const options = choices[choiceKey];

    switch (type) {
      case "input":
        return (
          <input
            style={styles.input}
            name={field}
            value={form[field]}
            placeholder={FIELD_LABELS[field]}
            onChange={handleChange}
          />
        );

      case "textarea":
        return (
          <textarea
            name={field}
            style={styles.select}
            value={form[field]}
            placeholder={FIELD_LABELS[field]}
            onChange={handleChange}
          />
        );

      case "select":
        return (
          <select
            name={field}
            value={form[field]}
            onChange={handleChange}
            style={styles.select}
          >
            <option value="">-- izaberi --</option>
            {renderOptions(options)}
          </select>
        );

      case "select-multiple":
  return (
    <div style={styles.multiCheckboxGroup}>
      {Object.entries(options || {}).map(([value, label]) => {
        const checked = form[field]?.includes(value);

        return (
          <label key={value} style={styles.multiCheckboxItem}>
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => {
                let newValues = form[field] || [];

                if (e.target.checked) {
                  newValues = [...newValues, value];
                } else {
                  newValues = newValues.filter((v: string) => v !== value);
                }

                setForm({
                  ...form,
                  [field]: newValues,
                });
              }}
            />
            {label as string}
          </label>
        );
      })}
    </div>
  );

      case "checkbox":
        return (
          <div style={styles.checkboxWrapper}>
          <input
            type="checkbox"
            name={field}
            checked={form[field]}
            onChange={handleChange}
          />
          <span>{FIELD_LABELS[field]}</span>
        </div>
        );

      default:
        return null;
    }
  };

  // 🎨 UI
  return (
    <>
    <Navbar
            introFinished={true}
            isLoggedIn={isLoggedIn}
        />

    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Dodaj Nekretninu</h2>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <h3>Tip Nekretnine</h3>

            <select
              style={styles.select}
              value={form.type}
              onChange={(e) => {
              const selectedType = e.target.value;

              const firstCategory =
                choices.kategorija_map?.[selectedType]?.[0] || selectedType;

              const newForm = {
                ...INITIAL_FORM,
                type: selectedType,
                category: firstCategory,
              };

              console.log("STEP 1:");
              console.log("type:", selectedType);
              console.log("category:", firstCategory);

              setForm(newForm);
            }}
            >
              <option value="">-- izaberi --</option>
              <option value="stanovi">Stanovi</option>
              <option value="kuce">Kuće</option>
              <option value="sobe">Sobe</option>
              <option value="ostali_tipovi_prostora">Ostali tipovi prostora</option>
              <option value="gradjevinska_zemljista">Gradjevinska zemljišta</option>
              <option value="poljoprivredna_zemljista">Poljoprivredna zemljišta</option>
              <option value="vikendice_i_brvnare">Vikendice i brvnare</option>
              <option value="stan_na_dan">Stan na dan</option>
              <option value="poslovni_prostori">Poslovni prostori</option>
              <option value="ugostiteljski_objekti">Ugostiteljski objekti</option>
              <option value="sportski_objekti">Sportski objekti</option>
              <option value="proizvodni_objekti">Proizvodni objekti</option>

            </select>

            <button style={styles.button} onClick={() => setStep(2)}>
              Nastavi
            </button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <h3>Kategorija</h3>

            <select
              name="category"
              style={styles.select}
              value={
                form.category ||
                choices.kategorija_map?.[form.type]?.[0] ||
                ""
              }
              onChange={handleCategoryChange}
            >
              <option value="">Izaberi kategoriju</option>

              {Object.entries(kategorija).map(
                ([groupKey, group]: any) => (
                  <optgroup key={groupKey} label={group.label}>
                    {Object.entries(group.children).map(
                      ([value, label]) => (
                        <option key={value} value={value}>
                          {label as string}
                        </option>
                      )
                    )}
                  </optgroup>
                )
              )}
            </select>

            {/* 🔥 SECTIONS */}
            {sections.map((section: any) => (
              <div key={section.section}>
                <h3 style={styles.sectionTitle}>{section.section}</h3>

                {section.fields.map((field: string) => (
                  <div key={field} style={styles.fieldWrapper}>
                    <label style={styles.label}>
                      {FIELD_LABELS[field] || field}
                    </label>
                    {renderField(field)}
                  </div>
                ))}
              </div>
            ))}

            <button style={styles.button} onClick={() => setStep(3)}>
              Kreiraj
            </button>
          </>
        )}
        {step === 3 && (
        <>
          <h3>Dodaj slike</h3>

          <input
            type="file"
            multiple
            onChange={(e: any) => {
              setImages(Array.from(e.target.files));
            }}
          />

          <button style={styles.button} onClick={handleSubmit}>
            Kreiraj nekretninu
          </button>
        </>
      )}
      </div>
    </div>
    </>
  );
}

// 🎨 STYLES
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fb",
  },

  card: {
    width: "520px",
    padding: "30px",
    background: "#ffffff",
    borderRadius: "14px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },

  title: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "10px",
  },

  sectionTitle: {
    fontSize: "16px",
    fontWeight: "600",
    marginTop: "10px",
    marginBottom: "5px",
  },

  fieldWrapper: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "5px",
  },

  label: {
    fontSize: "13px",
    color: "#555",
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
    outline: "none",
    marginBottom: "10px",
    marginTop: "5px",
  },

  textarea: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
    minHeight: "80px",
    resize: "vertical" as const,
  },

  select: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
    background: "#fff",
    marginBottom: "10px",
  },
  section: {
    padding: "15px",
    borderRadius: "10px",
    background: "#f9fafb",
    border: "1px solid #eee",
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#2563eb",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.2s",
  },

  checkboxWrapper: {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  marginBottom: "10px",
},

multiCheckboxGroup: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "10px",
  marginBottom: "10px",
},

multiCheckboxItem: {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "8px",
  borderRadius: "8px",
  border: "1px solid #e5e7eb",
  background: "#fff",
  cursor: "pointer",
  marginBottom: "5px",
  width: "auto",        // 🔥 KLJUČNO
  maxWidth: "100%",
},
};