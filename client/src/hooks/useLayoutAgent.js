import { useState } from "react";
import initialLayout from "../data/initialLayout.json";
import { sendLayoutMessage } from "../utils/api";

export function useLayoutAgent() {
  const [layout, setLayout] = useState(initialLayout);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! Tell me how you want to modify the layout.",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    if (!text.trim()) {
      return;
    }

    const user_msg = {
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, user_msg]);
    setLoading(true);

    try {
      const data = await sendLayoutMessage(text, layout, messages.slice(-6));

      setLayout(data.updatedLayout);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.explanation || "Layout updated successfully.",
        },
      ]);
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.message ||
        "Something went wrong while updating the layout.";

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: msg,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return {
    layout,
    messages,
    loading,
    sendMessage,
  };
}