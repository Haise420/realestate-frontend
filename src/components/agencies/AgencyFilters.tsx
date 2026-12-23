
import Dropdown from "../common/Dropdown/Dropdown";
import type { DropdownOption } from "../common/Dropdown/Dropdown";
import styles from "./AgencyFilters.module.css";

interface AgencyFiltersProps {
    city: string;
    cities: string[];
    onCityChange: (city: string) => void;
}

const AgencyFilters = ({
    city,
    cities,
    onCityChange,
}: AgencyFiltersProps) => {
    const cityOptions: DropdownOption[] = cities.map((item) => ({
        value: item,
        label: item,
    }));

    return (
        <div className={styles.filters}>
            <Dropdown
                placeholder="Izaberi grad"
                options={cityOptions}
                value={city}
                onChange={onCityChange}
                searchable
                className="agencyDropdown"
            />
        </div>
    );
};

export default AgencyFilters;
