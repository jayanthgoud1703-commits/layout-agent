export default function WireframePreview({ layout }) {
  const root_id = layout.rootNodes[0];
  const board = layout.nodes[root_id];
  const ratio = board.height / board.width;

  return (
    <div
      style={{
        background: "white",
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "20px",
      }}
    >
      <h3 style={{ marginTop: 0 }}>Wireframe Preview</h3>

      <div
        style={{
          position: "relative",
          width: "100%",
          paddingBottom: `${ratio * 100}%`,
          background: "#f3f4f6",
          border: "1px solid #ccc",
          overflow: "hidden",
        }}
      >
        {board.children.map((id) => {
          const node = layout.nodes[id];

          return (
            <div
              key={id}
              style={{
                position: "absolute",
                left: `${(node.nx || 0) * 100}%`,
                top: `${(node.ny || 0) * 100}%`,
                width: `${(node.nw || 0.1) * 100}%`,
                height: `${(node.nh || 0.05) * 100}%`,
                background: getColor(node.type),
                border: "1px solid #555",
                fontSize: "10px",
                overflow: "hidden",
                padding: "2px",
              }}
            >
              {node.data?.content || node.name}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getColor(type) {
  if (type === "image") {
    return "rgba(59,130,246,0.35)";
  }

  if (type === "text") {
    return "rgba(245,158,11,0.45)";
  }

  if (type === "shape") {
    return "rgba(239,68,68,0.45)";
  }

  return "#ddd";
}