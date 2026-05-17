import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages }) {
  return (
    <div
      style={{
        height: "450px",
        overflowY: "auto",
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "16px",
        background: "white",
      }}
    >
      {messages.map((msg, index) => (
        <MessageBubble key={index} message={msg} />
      ))}
    </div>
  );
}