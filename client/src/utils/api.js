import axios from "axios";

export async function sendLayoutMessage(message, layout, history) {
  const res = await axios.post("http://localhost:3001/api/chat", {
    message,
    layout,
    history,
  });

  return res.data;
}