
import api from "./axios";

export interface Message {
    id: number;
    conversation: number;
    sender: number;
    content: string;
    timestamp: string;
    is_read: boolean;
}

export interface Conversation {
    id: number;
    participants: number[];
    created_at: string;
    last_message: Message | null;
}

// Dobavljanje svih razgovora trenutno prijavljenog korisnika
export const getConversations = async (): Promise<Conversation[]> => {
    const response = await api.get<Conversation[]>("conversations/");
    return response.data;
};

// Dobavljanje istorije poruka konkretnog razgovora
export const getConversationMessages = async (
    conversationId: number
): Promise<Message[]> => {
    const response = await api.get<Message[]>(
        `conversations/${conversationId}/messages/`
    );

    return response.data;
};

// Kreiranje ili pronalazak postojećeg razgovora
export const createConversation = async (
    participantId: number
): Promise<Conversation> => {
    const response = await api.post<Conversation>("conversations/", {
        participant_id: participantId,
    });

    return response.data;
};
