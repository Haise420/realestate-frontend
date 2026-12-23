import { useEffect, useMemo, useState } from "react";
import ProfileLayout from "./layout/ProfileLayout";
import { getMe } from "../../api/auth";
import styles from "./MeetingsPage.module.css";

type Meeting = {
    id: string;
    title: string;
    name: string;
    phone: string;
    date: string;
    time: string;
    notes: string;
};

type User = {
    first_name?: string;
    last_name?: string;
    email?: string;
};

type MeetingForm = Omit<Meeting, "id">;

const EMPTY_FORM: MeetingForm = {
    title: "",
    name: "",
    phone: "",
    date: "",
    time: "",
    notes: "",
};

const WEEKDAYS = ["Pon", "Uto", "Sre", "Čet", "Pet", "Sub", "Ned"];

const pad = (value: number) => String(value).padStart(2, "0");

const toDateKey = (date: Date) =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const getInitials = (firstName = "", lastName = "") => {
    const first = firstName.trim().charAt(0);
    const last = lastName.trim().charAt(0);

    return `${first}${last}`.toUpperCase() || "K";
};

const formatMonth = (date: Date) =>
    new Intl.DateTimeFormat("sr-Latn", {
        month: "long",
        year: "numeric",
    }).format(date);

const formatDate = (dateKey: string) => {
    if (!dateKey) return "";

    return new Intl.DateTimeFormat("sr-Latn", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date(`${dateKey}T12:00:00`));
};

function MeetingsPage() {
    const [user, setUser] = useState<User | null>(null);
    const [currentMonth, setCurrentMonth] = useState(() => {
        const today = new Date();
        return new Date(today.getFullYear(), today.getMonth(), 1);
    });

    const [meetings, setMeetings] = useState<Meeting[]>([]);
    const [selectedDate, setSelectedDate] = useState(toDateKey(new Date()));
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMeetingId, setEditingMeetingId] = useState<string | null>(null);
    const [form, setForm] = useState<MeetingForm>(EMPTY_FORM);

    useEffect(() => {
        getMe()
            .then((response) => setUser(response.data))
            .catch((error) => {
                console.error("Greška pri učitavanju korisnika:", error);
            });
    }, []);

    const fullName =
        `${user?.first_name ?? ""} ${user?.last_name ?? ""}`.trim() ||
        user?.email ||
        "Korisnik";

    const initials = getInitials(user?.first_name, user?.last_name);

    const calendarDays = useMemo(() => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();

        const firstDay = new Date(year, month, 1);
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // Ponedeljak je prvi dan nedelje.
        const leadingEmptyDays = (firstDay.getDay() + 6) % 7;
        const totalCells = Math.ceil((leadingEmptyDays + daysInMonth) / 7) * 7;

        return Array.from({ length: totalCells }, (_, index) => {
            const dayNumber = index - leadingEmptyDays + 1;

            if (dayNumber < 1 || dayNumber > daysInMonth) {
                return null;
            }

            return new Date(year, month, dayNumber);
        });
    }, [currentMonth]);

    const selectedDateMeetings = meetings
        .filter((meeting) => meeting.date === selectedDate)
        .sort((a, b) => a.time.localeCompare(b.time));

    const changeMonth = (offset: number) => {
        setCurrentMonth(
            (month) => new Date(month.getFullYear(), month.getMonth() + offset, 1)
        );
    };

    const openAddModal = (date = selectedDate) => {
        setEditingMeetingId(null);
        setForm({
            ...EMPTY_FORM,
            date,
        });
        setIsModalOpen(true);
    };

    const openEditModal = (meeting: Meeting) => {
        setEditingMeetingId(meeting.id);
        setForm({
            title: meeting.title,
            name: meeting.name,
            phone: meeting.phone,
            date: meeting.date,
            time: meeting.time,
            notes: meeting.notes,
        });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingMeetingId(null);
        setForm(EMPTY_FORM);
    };

    const handleFormChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!form.title.trim() || !form.name.trim() || !form.date || !form.time) {
            return;
        }

        if (editingMeetingId) {
            setMeetings((previous) =>
                previous.map((meeting) =>
                    meeting.id === editingMeetingId
                        ? { ...form, id: editingMeetingId }
                        : meeting
                )
            );
        } else {
            setMeetings((previous) => [
                ...previous,
                {
                    ...form,
                    id: crypto.randomUUID(),
                },
            ]);
        }

        setSelectedDate(form.date);
        setCurrentMonth(new Date(`${form.date}T12:00:00`));
        closeModal();
    };

    const deleteMeeting = (meetingId: string) => {
        setMeetings((previous) =>
            previous.filter((meeting) => meeting.id !== meetingId)
        );
    };

    const todayKey = toDateKey(new Date());

    return (
        <ProfileLayout
            activeItem="Sastanci"
            fullName={fullName}
            initials={initials}
        >
            <div className={styles.meetingsPage}>
                <header className={styles.pageHeader}>
                    <div>
                        <p className={styles.eyebrow}>Organizacija</p>
                        <h1 className={styles.pageTitle}>Sastanci</h1>
                        <p className={styles.pageDescription}>
                            Pregledajte i organizujte svoje sastanke sa klijentima.
                        </p>
                    </div>

                    <button
                        type="button"
                        className={styles.primaryButton}
                        onClick={() => openAddModal()}
                    >
                        <span aria-hidden="true">+</span>
                        Novi sastanak
                    </button>
                </header>

                <section className={styles.calendarCard}>
                    <div className={styles.calendarHeader}>
                        <div>
                            <h2 className={styles.calendarTitle}>
                                {formatMonth(currentMonth)}
                            </h2>
                            <p className={styles.calendarSubtitle}>
                                Izaberite dan da biste videli sastanke
                            </p>
                        </div>

                        <div className={styles.calendarControls}>
                            <button
                                type="button"
                                className={styles.todayButton}
                                onClick={() => {
                                    const today = new Date();
                                    setCurrentMonth(
                                        new Date(today.getFullYear(), today.getMonth(), 1)
                                    );
                                    setSelectedDate(toDateKey(today));
                                }}
                            >
                                Danas
                            </button>

                            <button
                                type="button"
                                className={styles.monthButton}
                                aria-label="Prethodni mesec"
                                onClick={() => changeMonth(-1)}
                            >
                                ‹
                            </button>

                            <button
                                type="button"
                                className={styles.monthButton}
                                aria-label="Sledeći mesec"
                                onClick={() => changeMonth(1)}
                            >
                                ›
                            </button>
                        </div>
                    </div>

                    <div className={styles.calendarGrid}>
                        {WEEKDAYS.map((weekday) => (
                            <div key={weekday} className={styles.weekday}>
                                {weekday}
                            </div>
                        ))}

                        {calendarDays.map((date, index) => {
                            if (!date) {
                                return (
                                    <div
                                        key={`empty-${index}`}
                                        className={styles.emptyDay}
                                    />
                                );
                            }

                            const dateKey = toDateKey(date);
                            const dayMeetings = meetings.filter(
                                (meeting) => meeting.date === dateKey
                            );
                            const isToday = dateKey === todayKey;
                            const isSelected = dateKey === selectedDate;

                            return (
                                <button
                                    key={dateKey}
                                    type="button"
                                    className={[
                                        styles.dayCell,
                                        isToday ? styles.today : "",
                                        isSelected ? styles.selectedDay : "",
                                    ]
                                        .filter(Boolean)
                                        .join(" ")}
                                    onClick={() => setSelectedDate(dateKey)}
                                >
                                    <span className={styles.dayNumber}>
                                        {date.getDate()}
                                    </span>

                                    {dayMeetings.length > 0 && (
                                        <span className={styles.dayMeetings}>
                                            <span className={styles.meetingDot} />
                                            <span>
                                                {dayMeetings.length}{" "}
                                                {dayMeetings.length === 1
                                                    ? "sastanak"
                                                    : "sastanka"}
                                            </span>
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section className={styles.meetingsCard}>
                    <div className={styles.meetingsHeader}>
                        <div>
                            <h2 className={styles.sectionTitle}>
                                Sastanci za {formatDate(selectedDate)}
                            </h2>
                            <p className={styles.sectionSubtitle}>
                                {selectedDateMeetings.length === 0
                                    ? "Za ovaj dan nema zakazanih sastanaka."
                                    : `Ukupno sastanaka: ${selectedDateMeetings.length}`}
                            </p>
                        </div>

                        <button
                            type="button"
                            className={styles.secondaryButton}
                            onClick={() => openAddModal(selectedDate)}
                        >
                            + Dodaj sastanak
                        </button>
                    </div>

                    {selectedDateMeetings.length === 0 ? (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIcon} aria-hidden="true">
                                <svg
                                    viewBox="0 0 48 48"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <rect
                                        x="7"
                                        y="10"
                                        width="34"
                                        height="31"
                                        rx="5"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    />
                                    <path
                                        d="M15 6V14M33 6V14M7 19H41"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M17 27H31M17 33H26"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>
                            <h3>Nema zakazanih sastanaka</h3>
                            <p>Dodajte sastanak da biste ga prikazali u kalendaru.</p>
                        </div>
                    ) : (
                        <div className={styles.meetingList}>
                            {selectedDateMeetings.map((meeting) => (
                                <article
                                    key={meeting.id}
                                    className={styles.meetingItem}
                                >
                                    <div className={styles.meetingTime}>
                                        <span>{meeting.time}</span>
                                        <span className={styles.meetingTimeLine} />
                                    </div>

                                    <div className={styles.meetingDetails}>
                                        <h3>{meeting.title}</h3>
                                        <p className={styles.meetingName}>
                                            {meeting.name}
                                        </p>

                                        {meeting.phone && (
                                            <p className={styles.meetingContact}>
                                                {meeting.phone}
                                            </p>
                                        )}

                                        {meeting.notes && (
                                            <p className={styles.meetingNotes}>
                                                {meeting.notes}
                                            </p>
                                        )}
                                    </div>

                                    <div className={styles.meetingActions}>
                                        <button
                                            type="button"
                                            onClick={() => openEditModal(meeting)}
                                        >
                                            Izmeni
                                        </button>
                                        <button
                                            type="button"
                                            className={styles.deleteButton}
                                            onClick={() => deleteMeeting(meeting.id)}
                                        >
                                            Obriši
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                {isModalOpen && (
                    <div
                        className={styles.modalOverlay}
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) {
                                closeModal();
                            }
                        }}
                    >
                        <section
                            className={styles.modal}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="meeting-modal-title"
                        >
                            <div className={styles.modalHeader}>
                                <div>
                                    <h2 id="meeting-modal-title">
                                        {editingMeetingId
                                            ? "Izmena sastanka"
                                            : "Novi sastanak"}
                                    </h2>
                                    <p>Unesite podatke o sastanku.</p>
                                </div>

                                <button
                                    type="button"
                                    className={styles.closeButton}
                                    aria-label="Zatvori"
                                    onClick={closeModal}
                                >
                                    ×
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className={styles.meetingForm}>
                                <label className={styles.formField}>
                                    <span>Naziv sastanka *</span>
                                    <input
                                        name="title"
                                        value={form.title}
                                        onChange={handleFormChange}
                                        placeholder="Npr. Razgledanje stana"
                                        required
                                    />
                                </label>

                                <label className={styles.formField}>
                                    <span>Ime i prezime klijenta *</span>
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleFormChange}
                                        placeholder="Ime i prezime"
                                        required
                                    />
                                </label>

                                <label className={styles.formField}>
                                    <span>Broj telefona</span>
                                    <input
                                        name="phone"
                                        value={form.phone}
                                        onChange={handleFormChange}
                                        placeholder="+381 6X XXX XXXX"
                                        type="tel"
                                    />
                                </label>

                                <div className={styles.formRow}>
                                    <label className={styles.formField}>
                                        <span>Datum *</span>
                                        <input
                                            name="date"
                                            value={form.date}
                                            onChange={handleFormChange}
                                            type="date"
                                            required
                                        />
                                    </label>

                                    <label className={styles.formField}>
                                        <span>Vreme *</span>
                                        <input
                                            name="time"
                                            value={form.time}
                                            onChange={handleFormChange}
                                            type="time"
                                            required
                                        />
                                    </label>
                                </div>

                                <label className={styles.formField}>
                                    <span>Napomena</span>
                                    <textarea
                                        name="notes"
                                        value={form.notes}
                                        onChange={handleFormChange}
                                        placeholder="Dodatne informacije..."
                                        rows={3}
                                    />
                                </label>

                                <div className={styles.modalActions}>
                                    <button
                                        type="button"
                                        className={styles.cancelButton}
                                        onClick={closeModal}
                                    >
                                        Otkaži
                                    </button>
                                    <button
                                        type="submit"
                                        className={styles.primaryButton}
                                    >
                                        {editingMeetingId
                                            ? "Sačuvaj izmene"
                                            : "Dodaj sastanak"}
                                    </button>
                                </div>
                            </form>
                        </section>
                    </div>
                )}
            </div>
        </ProfileLayout>
    );
}

export default MeetingsPage;