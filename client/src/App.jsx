import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import JsonViewer from "./components/JsonViewer";
import WireframePreview from "./components/WireframePreview";
import { useLayoutAgent } from "./hooks/useLayoutAgent";

export default function App() {
  const { layout, messages, loading, sendMessage } = useLayoutAgent();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "24px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Chat-Based Layout Agent</h1>

      <p>
        Type layout instructions like: Convert this design to 9:16, Move the
        headline to the top, Make the headline smaller.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
        }}
      >
        <div>
          <h2>Chat</h2>
          <ChatWindow messages={messages} />
          <ChatInput onSend={sendMessage} loading={loading} />
        </div>

        <div>
          <WireframePreview layout={layout} />

          <h2>Updated JSON</h2>
          <JsonViewer layout={layout} />
        </div>
      </div>
    </div>
  );
}