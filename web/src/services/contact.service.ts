import { apiClient } from "./api.client";

export const contactService = {
  send: async (data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<void> => {
    await apiClient.post("/contact", data);
  },
};
