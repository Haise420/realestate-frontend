
import api from "./axios";

// TYPES

export interface RegisterData {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    cell_phone: string;
    address: string;
    city: string;
    postal_code: string;
    client_type: string;
    agency_title?: string;
    broker_registration_number?: string | number;
    business_phone?: string;
    agency_postal_code?: string;
}

export interface AuthResponse {
    access: string;
    refresh: string;
    user: {
        id: number;
        email: string;
    };
}

export interface GoogleAuthResponse extends AuthResponse {
    created: boolean;
}

// REGISTER

export const register = async (data: RegisterData) => {
    const res = await api.post("auth/register/", data);
    return res.data;
};

// LOGIN

export const login = async (
    email: string,
    password: string
): Promise<AuthResponse> => {
    const res = await api.post("auth/login/", {
        email: email.trim(),
        password,
    });

    return res.data;
};

// GOOGLE LOGIN / REGISTER

export const googleAuth = async (
    idToken: string
): Promise<GoogleAuthResponse> => {
    const res = await api.post("auth/google/", {
        id_token: idToken,
    });

    return res.data;
};

// FORGOT PASSWORD

export const forgotPassword = async (email: string) => {
    const res = await api.post("auth/forgot-password/", {
        email: email.trim(),
    });

    return res.data;
};

// RESET PASSWORD

export const resetPassword = async (
    uid: string,
    token: string,
    newPassword: string
) => {
    const res = await api.post("auth/reset-password/", {
        uid,
        token,
        new_password: newPassword,
    });

    return res.data;
};

// CHANGE PASSWORD

export const changePassword = async (
    currentPassword: string,
    newPassword: string
) => {
    const res = await api.post("auth/change-password/", {
        current_password: currentPassword,
        new_password: newPassword,
    });

    return res.data;
};

// RESEND EMAIL VERIFICATION

export const resendVerification = async (email: string) => {
    const res = await api.post("auth/resend-verification/", {
        email: email.trim(),
    });

    return res.data;
};

// GET CURRENT USER

export const getMe = () => {
    return api.get("auth/me/");
};

// LOGOUT

export const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
};

export interface EmailVerificationResponse {
    detail: string;
}

export const verifyEmail = async (
    email: string,
    code: string
) => {
    const res = await api.post("auth/verify-email/", {
        email: email.trim(),
        code,
    });

    return res.data;
};