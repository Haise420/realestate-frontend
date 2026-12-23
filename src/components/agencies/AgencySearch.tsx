import styles from "./AgencySearch.module.css";

interface AgencySearchProps {
    value: string;
    onChange: (value: string) => void;
}

const AgencySearch = ({ value, onChange }: AgencySearchProps) => {
    return (
        <div className={styles.search}>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Ime agencije"
                aria-label="Pretraži agencije"
            />
        </div>
    );
};

export default AgencySearch;