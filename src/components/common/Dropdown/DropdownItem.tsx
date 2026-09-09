import styles from "./DropdownItem.module.css";

type DropdownOption = {
    value: string;
    label: string;
};

type DropdownItemProps = {
    option: DropdownOption;
    onClick: (option: DropdownOption) => void;
};

function DropdownItem({ option, onClick }: DropdownItemProps) {
    return (
        <button
            className={styles["dropdown-item"]}
            onClick={() => onClick(option)}
        >
            {option.label}
        </button>
    );
}

export default DropdownItem;