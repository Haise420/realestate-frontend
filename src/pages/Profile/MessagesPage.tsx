
import { useEffect, useMemo, useRef, useState } from "react";
import {
    getConversations,
    getConversationMessages,
} from "../../api/messages";
import type { Conversation, Message } from "../../api/messages";
import { useChat } from "../../hooks/useChat";
import { useAuth } from "../../context/AuthContext";
import styles from "./MessagesPage.module.css";
import ProfileLayout from "./layout/ProfileLayout";
import { Check, Checks, ArrowLeft } from "@phosphor-icons/react";

export default function MessagesPage() {
    const { user } = useAuth();
    const userName = `${user?.first_name ?? ""} ${user?.last_name ?? ""}`.trim();
    const initials = `${user?.first_name?.[0] ?? ""}${user?.last_name?.[0] ?? ""}`.toUpperCase();
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [selectedConversationId, setSelectedConversationId] =
        useState<number | null>(null);
    const [mobileChatOpen, setMobileChatOpen] = useState(false);
    const [initialMessages, setInitialMessages] = useState<Message[]>([]);
    const [loadingConversations, setLoadingConversations] = useState(true);
    const [loadingMessages, setLoadingMessages] = useState(false);

    const [search, setSearch] = useState("");
    const [messageInput, setMessageInput] = useState("");

    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    const {
        messages,
        status,
        error,
        sendMessage,
    } = useChat(selectedConversationId, initialMessages, user?.id);

    // Učitavanje razgovora
    useEffect(() => {
        let active = true;

        const loadConversations = async () => {
            try {
                setLoadingConversations(true);

                const data = await getConversations();

                if (!active) return;

                setConversations(data);

                if (data.length > 0) {
                    setSelectedConversationId((current) => {
                        if (current && data.some((item) => item.id === current)) {
                            return current;
                        }

                        return data[0].id;
                    });
                }
            } catch (err) {
                console.error("Greška pri učitavanju razgovora:", err);
            } finally {
                if (active) {
                    setLoadingConversations(false);
                }
            }
        };

        loadConversations();

        return () => {
            active = false;
        };
    }, []);

    // Učitavanje istorije izabranog razgovora
    useEffect(() => {
        if (!selectedConversationId) {
            setInitialMessages([]);
            return;
        }

        let active = true;

        const loadMessages = async () => {
            try {
                setLoadingMessages(true);
                setInitialMessages([]);

                const data = await getConversationMessages(
                    selectedConversationId
                );

                if (active) {
                    setInitialMessages(data);
                }
            } catch (err) {
                console.error("Greška pri učitavanju poruka:", err);
            } finally {
                if (active) {
                    setLoadingMessages(false);
                }
            }
        };

        loadMessages();

        return () => {
            active = false;
        };
    }, [selectedConversationId]);

    // Skrolovanje na poslednju poruku
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages]);

    const filteredConversations = useMemo(() => {
        return conversations.filter((conversation) => {
            const otherParticipant = conversation.participants.find(
                (participantId) => participantId !== user?.id
            );

            const label = otherParticipant
                ? `Korisnik #${otherParticipant}`
                : "Razgovor";

            return label.toLowerCase().includes(search.toLowerCase());
        });
    }, [conversations, search, user?.id]);

    const selectedConversation = conversations.find(
        (conversation) => conversation.id === selectedConversationId
    );

    const otherParticipantId = selectedConversation?.participants.find(
        (participantId) => participantId !== user?.id
    );

    const handleSendMessage = () => {
        const content = messageInput.trim();

        if (!content) return;

        const sent = sendMessage(content);

        if (sent) {
            setMessageInput("");
        }
    };

    const handleKeyDown = (
        event: React.KeyboardEvent<HTMLTextAreaElement>
    ) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            handleSendMessage();
        }
    };

    const formatTime = (timestamp: string) => {
        return new Date(timestamp).toLocaleTimeString("sr-RS", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const formatDate = (timestamp: string) => {
        return new Date(timestamp).toLocaleDateString("sr-RS");
    };

    return (
        <ProfileLayout fullName={userName} initials={initials}>
        <div className={`${styles.messagesPage} ${
                mobileChatOpen ? styles.mobileChatOpen : ""
            }`}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <h1>Poruke</h1>
                    <span>{conversations.length}</span>
                </div>

                <div className={styles.searchWrapper}>
                    <input
                        type="text"
                        placeholder="Pretraži razgovore..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                <div className={styles.conversationList}>
                    {loadingConversations ? (
                        <p className={styles.emptyState}>
                            Učitavanje razgovora...
                        </p>
                    ) : filteredConversations.length === 0 ? (
                        <p className={styles.emptyState}>
                            Nema razgovora.
                        </p>
                    ) : (
                        filteredConversations.map((conversation) => {
                            const participantId = conversation.participants.find(
                                (id) => id !== user?.id
                            );

                            const active =
                                conversation.id === selectedConversationId;

                            return (
                                <button
                                    key={conversation.id}
                                    type="button"
                                    className={`${styles.conversationItem} ${
                                        active ? styles.activeConversation : ""
                                    }`}
                                    onClick={() => {
                                        setSelectedConversationId(conversation.id);
                                        setMobileChatOpen(true);
                                    }}
                                >
                                    <div className={styles.avatar}>
                                        {participantId ?? "?"}
                                    </div>

                                    <div className={styles.conversationInfo}>
                                        <strong>
                                            {participantId
                                                ? `Korisnik #${participantId}`
                                                : "Razgovor"}
                                        </strong>

                                        <p>
                                            {conversation.last_message?.content ??
                                                "Još nema poruka"}
                                        </p>
                                    </div>

                                    {conversation.last_message && (
                                        <time>
                                            {formatTime(conversation.last_message.timestamp)}
                                        </time>
                                    )}
                                </button>
                            );
                        })
                    )}
                </div>
            </aside>

            <main className={styles.chatPanel}>
                {!selectedConversation ? (
                    <div className={styles.noConversation}>
                        <h2>Vaše poruke</h2>
                        <p>Izaberite razgovor da biste započeli dopisivanje.</p>
                    </div>
                ) : (
                    <>
                        <header className={styles.chatHeader}>
                            <button
                                type="button"
                                className={styles.chatBackButton}
                                onClick={() => setMobileChatOpen(false)}
                                aria-label="Nazad na razgovore"
                            >
                                <ArrowLeft size={21} weight="bold" />
                            </button>
                            <div className={styles.avatar}>
                                {otherParticipantId ?? "?"}
                            </div>

                            <div>
                                <h2>
                                    {otherParticipantId
                                        ? `Korisnik #${otherParticipantId}`
                                        : "Razgovor"}
                                </h2>

                                <span className={styles.connectionStatus}>
                                    {status === "connected"
                                        ? "Povezan"
                                        : status === "connecting"
                                        ? "Povezivanje..."
                                        : status === "error"
                                        ? "Greška u konekciji"
                                        : "Nije povezano"}
                                </span>
                            </div>
                        </header>

                        <section className={styles.messageList}>
                            {loadingMessages ? (
                                <p className={styles.emptyState}>
                                    Učitavanje poruka...
                                </p>
                            ) : messages.length === 0 ? (
                                <p className={styles.emptyState}>
                                    Još nema poruka. Započnite razgovor!
                                </p>
                            ) : (
                                messages.map((message) => {
                                    const isMine = Number(message.sender) === Number(user?.id);

                                    return (
                                        <div
                                            key={message.id}
                                            className={`${styles.messageRow} ${
                                                isMine
                                                    ? styles.myMessageRow
                                                    : styles.theirMessageRow
                                            }`}
                                        >
                                            <div
                                                className={`${styles.messageBubble} ${
                                                    isMine
                                                        ? styles.myMessage
                                                        : styles.theirMessage
                                                }`}
                                            >
                                                <p>{message.content}</p>

                                                <div className={styles.messageMeta}>
                                                    <time>
                                                        {formatDate(message.timestamp)}
                                                        {" · "}
                                                        {formatTime(message.timestamp)}
                                                    </time>

                                                    {isMine && (
                                                        <span
                                                            className={`${styles.readStatus} ${
                                                                message.is_read ? styles.read : ""
                                                            }`}
                                                            title={message.is_read ? "Pročitano" : "Poslato"}
                                                        >
                                                            {message.is_read ? (
                                                                <Checks size={15} weight="bold" />
                                                            ) : (
                                                                <Check size={15} weight="bold" />
                                                            )}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}

                            <div ref={messagesEndRef} />
                        </section>

                        {error && (
                            <div className={styles.errorMessage}>
                                {error}
                            </div>
                        )}

                        <footer className={styles.messageComposer}>
                            <textarea
                                placeholder="Napišite poruku..."
                                value={messageInput}
                                onChange={(event) =>
                                    setMessageInput(event.target.value)
                                }
                                onKeyDown={handleKeyDown}
                                maxLength={5000}
                                rows={1}
                                disabled={status !== "connected"}
                            />

                            <button
                                type="button"
                                onClick={handleSendMessage}
                                disabled={
                                    status !== "connected" ||
                                    !messageInput.trim()
                                }
                            >
                                Pošalji
                            </button>
                        </footer>
                    </>
                )}
            </main>
        </div>
        </ProfileLayout>
    );
}
