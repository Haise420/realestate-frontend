import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Message } from "../api/messages";

type ConnectionStatus =
    | "connecting"
    | "connected"
    | "disconnected"
    | "error";

interface UseChatReturn {
    messages: Message[];
    status: ConnectionStatus;
    error: string | null;
    sendMessage: (content: string) => boolean;
}

interface ConnectionState {
    conversationId: number | null;
    status: ConnectionStatus;
    error: string | null;
}

const WS_BASE_URL =
    import.meta.env.VITE_WS_URL || "ws://127.0.0.1:8000";

export function useChat(
    conversationId: number | null,
    initialMessages: Message[] = [],
    userId?: number
): UseChatReturn {
    const [liveMessages, setLiveMessages] = useState<{
        conversationId: number | null;
        messages: Message[];
    }>({
        conversationId: null,
        messages: [],
    });

    const [connection, setConnection] = useState<ConnectionState>({
        conversationId: null,
        status: "disconnected",
        error: null,
    });
    const [readMessageIds, setReadMessageIds] = useState<number[]>([]);
    const socketRef = useRef<WebSocket | null>(null);
    const token = localStorage.getItem("access");

    const messages = useMemo(() => {
        const combinedMessages = [
            ...initialMessages,
            ...(liveMessages.conversationId === conversationId
                ? liveMessages.messages
                : []),
        ];

        const uniqueMessages = new Map<number, Message>();

        combinedMessages.forEach((message) => {
            uniqueMessages.set(message.id, message);
        });

        return Array.from(uniqueMessages.values()).map((message) => ({
        ...message,
        is_read:
            message.is_read || readMessageIds.includes(message.id),
    })).sort(
            (a, b) =>
                new Date(a.timestamp).getTime() -
                new Date(b.timestamp).getTime()
        );
    }, [initialMessages, liveMessages, conversationId, readMessageIds]);

    const status: ConnectionStatus = !conversationId
        ? "disconnected"
        : !token
        ? "error"
        : connection.conversationId === conversationId
        ? connection.status
        : "connecting";

    const error =
        !conversationId
            ? null
            : !token
            ? "Niste prijavljeni."
            : connection.conversationId === conversationId
            ? connection.error
            : null;

        useEffect(() => {
        if (!conversationId || !token) return;

        const socket = new WebSocket(
            `${WS_BASE_URL}/ws/chat/${conversationId}/?token=${encodeURIComponent(token)}`
        );

        socketRef.current = socket;

        socket.onopen = () => {
            setConnection({
                conversationId,
                status: "connected",
                error: null,
            });

            socket.send(JSON.stringify({
                type: "messages.read",
            }));
        };

        socket.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);

                if (data.type === "chat.message") {
                    const newMessage: Message = {
                        id: data.id,
                        conversation: conversationId,
                        sender: data.sender_id,
                        content: data.message,
                        timestamp: data.timestamp,
                        is_read: data.is_read,
                    };

                    setLiveMessages((previous) => {
                        if (
                            previous.conversationId === conversationId &&
                            previous.messages.some(
                                (message) => message.id === newMessage.id
                            )
                        ) {
                            return previous;
                        }

                        return {
                            conversationId,
                            messages: [
                                ...(previous.conversationId === conversationId
                                    ? previous.messages
                                    : []),
                                newMessage,
                            ],
                        };
                    });
                }

                if (data.sender_id !== userId && socket.readyState === WebSocket.OPEN) {
                    socket.send(JSON.stringify({
                        type: "messages.read",
                    }));
                }

                if (data.type === "messages.read") {
                    setReadMessageIds((previous) => [
                        ...new Set([
                            ...previous,
                            ...data.message_ids,
                        ]),
                    ]);
                }

                if (data.type === "error") {
                    setConnection((previous) => ({
                        conversationId,
                        status: previous.status,
                        error: data.message,
                    }));
                }
            } catch {
                setConnection({
                    conversationId,
                    status: "error",
                    error: "Greška pri obradi poruke sa servera.",
                });
            }
        };

        socket.onerror = () => {
            setConnection({
                conversationId,
                status: "error",
                error: "WebSocket konekcija nije uspela.",
            });
        };

        socket.onclose = (event) => {
            if (socketRef.current === socket) {
                socketRef.current = null;
            }

            setConnection({
                conversationId,
                status: "disconnected",
                error:
                    event.code === 4401
                        ? "Sesija je istekla. Prijavite se ponovo."
                        : event.code === 4403
                        ? "Nemate pristup ovom razgovoru."
                        : null,
            });
        };

        return () => {
            socket.onopen = null;
            socket.onmessage = null;
            socket.onerror = null;
            socket.onclose = null;

            if (
                socket.readyState === WebSocket.OPEN ||
                socket.readyState === WebSocket.CONNECTING
            ) {
                socket.close();
            }

            if (socketRef.current === socket) {
                socketRef.current = null;
            }
        };
    }, [conversationId, token, userId]);

    const sendMessage = useCallback((content: string): boolean => {
        const socket = socketRef.current;
        const trimmedContent = content.trim();

        if (
            !trimmedContent ||
            !socket ||
            socket.readyState !== WebSocket.OPEN
        ) {
            return false;
        }

        socket.send(
            JSON.stringify({
                message: trimmedContent,
            })
        );

        return true;
    }, []);

    return {
        messages,
        status,
        error,
        sendMessage,
    };
}
