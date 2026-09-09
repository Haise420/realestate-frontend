import styles from "./HeroSearch.module.css";
import { useRef, useState, useEffect } from "react";
import Dropdown from "../../components/common/Dropdown/Dropdown";
import locationIcon from "../../assets/images/location-icon.png";
import propertyTypeIcon from "../../assets/images/property-type-icon.png";
import searchWhiteIcon from "../../assets/images/search-white-icon.png";
import plusIcon from "../../assets/images/plus-icon.png";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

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
    const PROPERTY_TYPE_OPTIONS = [
        { value: "stanovi", label: "Stanovi" },
        { value: "kuce", label: "Kuće" },
        { value: "sobe", label: "Sobe" },
        { value: "ostali_tipovi_prostora", label: "Ostali tipovi prostora" },
        { value: "gradjevinska_zemljista", label: "Građevinska zemljišta" },
        { value: "poljoprivredna_zemljista", label: "Poljoprivredna zemljišta" },
        { value: "vikendice_i_brvnare", label: "Vikendice i brvnare" },
        { value: "stan_na_dan", label: "Stan na dan" },
        { value: "poslovni_prostori", label: "Poslovni prostori" },
        { value: "ugostiteljski_objekti", label: "Ugostiteljski objekti" },
        { value: "sportski_objekti", label: "Sportski objekti" },
        { value: "proizvodni_objekti", label: "Proizvodni objekti" },
    ];

    const [sliderStyle, setSliderStyle] = useState({
        left: 0,
        width: 0,
    });
    const navigate = useNavigate();


    const handleSearch = () => {
        navigate(`/search?city=${city}&category=${category}&max_price=${price}`);
    };

      useEffect(() => {
        const fetchCities = async () => {
                const res = await api.get("choices/");

                const options = Object.entries(res.data.gradovi).map(
                    ([value, label]) => ({
                        value,
                        label: label as string,
                    })
                );

                setCityOptions(options);
            };

            fetchCities();
        }, []);

    useEffect(() => {
        const activeTab = tabRefs.current[activeType];

        if (activeTab) {
            setSliderStyle({
                left: activeTab.offsetLeft,
                width: activeTab.offsetWidth,
            });
        }
    }, [activeType]);

    return (
        <section className={styles.hero}>
            <div className={styles.content}>


                <h1>
                    Nađi Gajbu<span className={styles.dot}>.</span>
                </h1>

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
                                    width: sliderStyle.width,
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
                                options={PROPERTY_TYPE_OPTIONS}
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