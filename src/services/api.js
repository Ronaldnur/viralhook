const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Universal safe API fetcher with credentials support for cookie-based authentication.
 */
async function fetchApi(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      credentials: "include",
    });

    // Safely parse JSON response
    let data = null;
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const textResult = await response.text();
      data = { message: textResult };
    }

    if (!response.ok) {
      throw new Error(
        data?.message || `Request failed with status ${response.status}`,
      );
    }

    return data;
  } catch (error) {
    console.error(`[API Error] ${endpoint}:`, error);
    throw error;
  }
}

export const authApi = {
  register: async ({ name, email, password }) => {
    return fetchApi("/users/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
  },

  login: async ({ email, password }) => {
    return fetchApi("/users/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },

  forgotPassword: async ({ email }) => {
    return fetchApi("/users/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  },

  resetPassword: async ({ token, newPassword }) => {
    return fetchApi("/users/reset-password", {
      method: "POST",
      // Kirim newPassword & new_password agar kompatibel dengan kedua penamaan properti backend
      body: JSON.stringify({
        token,
        newPassword,
        new_password: newPassword,
      }),
    });
  },

  verifyEmail: async (token) => {
    try {
      return await fetchApi(
        `/users/verify-email?token=${encodeURIComponent(token)}`,
        {
          method: "GET",
        }
      );
    } catch (err) {
      return await fetchApi("/users/verify-email", {
        method: "POST",
        body: JSON.stringify({ token }),
      });
    }
  },
};

export const chatbotApi = {
  getChats: async () => {
    try {
      return await fetchApi("/chatbot/conversations", {
        method: "GET",
      });
    } catch (err) {
      return await fetchApi("/chatbot/get-chats", {
        method: "GET",
      });
    }
  },

  getChatById: async (id) => {
    try {
      return await fetchApi(`/chatbot/conversations/${encodeURIComponent(id)}`, {
        method: "GET",
      });
    } catch (err) {
      return await fetchApi(`/chatbot/get-chat/${encodeURIComponent(id)}`, {
        method: "GET",
      });
    }
  },

  sendMessage: async ({
    userInput,
    promptType = "sosmed_mastermind",
    tone,
    conversationId,
  }) => {
    const payload = { userInput, promptType };
    if (tone) payload.tone = tone;
    if (conversationId) payload.conversationId = conversationId;

    return fetchApi("/chatbot/send-message", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  updateChat: async (id, { newPrompt, tone }) => {
    return fetchApi(`/chatbot/update-chat/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify({ newPrompt, tone }),
    });
  },

  deleteChat: async (id) => {
    try {
      return await fetchApi(`/chatbot/conversations/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    } catch (err) {
      return await fetchApi(`/chatbot/delete/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    }
  },
};
