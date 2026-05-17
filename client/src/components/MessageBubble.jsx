export default function MessageBubble({ message }) {
  const is_user = message.role === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: is_user ? "flex-end" : "flex-start",
        marginBottom: "10px",
      }}
    >
      <div
        style={{
          maxWidth: "80%",
          padding: "10px 14px",
          borderRadius: "12px",
          background: is_user ? "#2563eb" : "#e5e7eb",
          color: is_user ? "white" : "black",
        }}
      >
        {message.content}
      </div>
    </div>
  );
}