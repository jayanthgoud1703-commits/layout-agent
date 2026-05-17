export default function JsonViewer({ layout }) {
  return (
    <div
      style={{
        height: "450px",
        overflow: "auto",
        background: "#111827",
        color: "#86efac",
        borderRadius: "12px",
        padding: "16px",
        fontSize: "12px",
      }}
    >
      <pre>{JSON.stringify(layout, null, 2)}</pre>
    </div>
  );
}