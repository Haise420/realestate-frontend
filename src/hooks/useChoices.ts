import { useEffect, useState } from "react";
import api from "../api/axios";

export const useChoices = () => {
  const [choices, setChoices] = useState<any>({});

  useEffect(() => {
    const fetchChoices = async () => {
      try {
        const response = await api.get("choices/");
        setChoices(response.data);
      } catch (error) {
        console.error("Failed to fetch choices:", error);
      }
    };

    fetchChoices();
  }, []);

  return {
    choices,
  };
};