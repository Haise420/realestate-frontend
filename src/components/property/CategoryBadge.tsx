import styles from "./CategoryBadge.module.css";
import badgeIcon from "../../assets/images/badge-icon.png";

type Props = {
    label: string;
};

function CategoryBadge({ label }: Props) {
    return (
        <div className={styles.badge}>
            <img src={badgeIcon} alt="" />
            <span>{label}</span>
        </div>
    );
}

export default CategoryBadge;