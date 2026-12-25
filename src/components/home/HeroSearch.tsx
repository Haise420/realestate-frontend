import styles from "./HeroSearch.module.css";
import { useRef, useState, useEffect } from "react";
import Dropdown from "../../components/common/Dropdown/Dropdown";
import locationIcon from "../../assets/images/location-icon.png";
import propertyTypeIcon from "../../assets/images/property-type-icon.png";
import searchWhiteIcon from "../../assets/images/search-white-icon.png";
import plusIcon from "../../assets/images/plus-icon.png";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export type DropdownOption = {
    value: string;
    label: string;
};

function HeroSearch() {
    const [cityOptions, setCityOptions] = useState<DropdownOption[]>([]);
    const [city, setCity] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [activeType, setActiveType] = useState(0);
    const tabRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const [choices, setChoices] = useState<any>(null);

useEffect(() => {
    const fetchChoices = async () => {
        try {
            const res = await api.get("choices/");
            const data = res.data;

            setChoices(data); // OVO JE NEDOSTAJALO

            const options = Object.entries(data.gradovi || {}).map(
                ([value, label]) => ({
                    value,
                    label: String(label),
                })
            );

            setCityOptions(options);
        } catch (error) {
            console.error("Greška pri učitavanju filtera:", error);
        }
    };

    fetchChoices();
}, []);

    const [sliderStyle, setSliderStyle] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
});
    const navigate = useNavigate();



const handleSearch = () => {
    const params = new URLSearchParams();

    if (city) {
        params.set("city", city);
    }

    if (category) {
        const firstSubcategory =
            choices?.kategorija_map?.[category]?.[0];

        if (firstSubcategory) {
            params.set("category", firstSubcategory);
        }
    }

    if (price) {
        params.set("cena-do", price);
    }

    if (activeType === 0) {
        params.set("vrsta_oglasa", "prodaja");
        navigate(`/pretraga?${params.toString()}`);
        return;
    }

    if (activeType === 1) {
        params.set("vrsta_oglasa", "iznajmljivanje");
        navigate(`/pretraga?${params.toString()}`);
        return;
    }

    if (activeType === 2) {
        params.set("vrsta_oglasa", "stan_na_dan");
        navigate(`/pretraga?${params.toString()}`);
        return;
    }

    if (activeType === 3) {
        params.set("vrsta_oglasa", "novogradnja");
        navigate(`/pretraga?${params.toString()}`);
    }
};

    const propertyTypeOptions: DropdownOption[] = Object.entries(
        choices?.kategorija ?? {}
    ).map(([value, label]) => ({
        value,
        label: String(label),
    }));

    useEffect(() => {
    const updateSlider = () => {
        const activeTab = tabRefs.current[activeType];

        if (!activeTab) return;

        setSliderStyle({
            left: activeTab.offsetLeft,
            top: activeTab.offsetTop,
            width: activeTab.offsetWidth,
            height: activeTab.offsetHeight,
        });
    };

    updateSlider();

    window.addEventListener("resize", updateSlider);

    return () => {
        window.removeEventListener("resize", updateSlider);
    };
}, [activeType]);

    return (
        <section className={styles.hero}>
            <div className={styles.content}>


                <h2>
                    Nađi Gajbu<span className={styles.dot}>.</span>
                </h2>

                <p>
                    Stanovi, kuće, placevi, apartmani i poslovni prostori,
                    sve na jednom mestu.
                </p>

                <div className={styles["search-filters"]}>
                    <div className={styles["property-type-wrapper"]}>
                        <div className={styles["property-type"]}>
                            <div
                                className={styles["property-type-slider"]}
                                style={{
                                    left: sliderStyle.left,
                                    top: sliderStyle.top,
                                    width: sliderStyle.width,
                                    height: sliderStyle.height,
                                }}
                            ></div>

                            <span
                                ref={(el) => {
                                    tabRefs.current[0] = el;
                                }}
                                className={activeType === 0 ? styles.active : ""}
                                onClick={() => setActiveType(0)}
                            >
                                Kupi
                            </span>

                            <span
                                ref={(el) => {
                                    tabRefs.current[1] = el;
                                }}
                                className={activeType === 1 ? styles.active : ""}
                                onClick={() => setActiveType(1)}
                            >
                                Iznajmi
                            </span>

                            <span
                                ref={(el) => {
                                    tabRefs.current[2] = el;
                                }}
                                className={activeType === 2 ? styles.active : ""}
                                onClick={() => setActiveType(2)}
                            >
                                Stan na dan
                            </span>

                            <span
                                ref={(el) => {
                                    tabRefs.current[3] = el;
                                }}
                                className={activeType === 3 ? styles.active : ""}
                                onClick={() => setActiveType(3)}
                            >
                                Novogradnja
                            </span>
                        </div>
                    </div>


                    <div className={styles["property-filters"]}>
                        <div className={styles["property-filters-location"]}>
                            <Dropdown
                                placeholder="Lokacija"
                                options={cityOptions}
                                icon={locationIcon}
                                searchable
                                value={city}
                                onChange={setCity}
                            />
                        </div>
                        <div className={styles["property-filters-type"]}>
                            <Dropdown
                                placeholder="Tip nekretnine"
                                options={propertyTypeOptions}
                                value={category}
                                onChange={setCategory}
                                icon={propertyTypeIcon}
                            />
                        </div>
                        <div className={styles["price-input"]}>
                            <input
                                type="number"
                                min="1"
                                placeholder=" "
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                            />
                            <label>Cena do €</label>
                            
                        </div>

                        <button onClick={handleSearch} className={styles["hero-search-button"]}>
                            <img src={searchWhiteIcon} alt="Search icon" />
                            Pretraži
                        </button>

                        <div className={styles["advanced-search-wrapper"]}>
                            <button className={styles["advanced-search"]}>
                                <img src={plusIcon} alt="Advanced Icon" />
                                Napredna pretraga
                            </button>
                        </div>

                    </div>
                </div>




            </div>
        </section>
    );
}

export default HeroSearch;