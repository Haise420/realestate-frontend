import ProfileLayout from "./layout/ProfileLayout";
import styles from "./ProfilePlaceholderPage.module.css";

type Props = { title: string; description: string; fullName?: string; initials?: string };

export default function ProfilePlaceholderPage({ title, description, fullName = "Nikola Plazinić", initials = "NP" }: Props) {
    return (
        <ProfileLayout fullName={fullName} initials={initials}>
            <section className={styles.page}>
                <span className={styles.eyebrow}>KORISNIČKI NALOG</span>
                <h1>{title}</h1>
                <p>{description}</p>
                <div className={styles.empty}>
                    <span className={styles.icon}>✦</span>
                    <h2>Ova stranica je u pripremi</h2>
                    <p>Vizuelni prikaz i funkcionalnosti biće dodati u narednom koraku.</p>
                </div>
            </section>
        </ProfileLayout>
    );
}
