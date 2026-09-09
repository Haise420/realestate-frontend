export const formatLocationName = (value?: string | null) => {
    if (!value) return "";

    return value
        .replace(/_/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase()
        .replace(/\b\w/g, (char) => char.toUpperCase());
};


export const formatPropertyType = (value?: string | null) => {
    if (!value) return "-";

    return value
        .replace(/_/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase()
        .replace(/^./, (char) => char.toUpperCase());
};