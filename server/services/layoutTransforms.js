export function resizeArtboard(layout, new_w, new_h) {
  const updated = structuredClone(layout);
  const root_id = updated.rootNodes[0];
  const board = updated.nodes[root_id];

  board.width = new_w;
  board.height = new_h;

  for (const child_id of board.children) {
    const node = updated.nodes[child_id];

    if (typeof node.nx === "number") {
      node.x = Math.round(node.nx * new_w);
    }

    if (typeof node.ny === "number") {
      node.y = Math.round(node.ny * new_h);
    }

    if (typeof node.nw === "number") {
      node.width = Math.round(node.nw * new_w);
    }

    if (typeof node.nh === "number") {
      node.height = Math.round(node.nh * new_h);
    }
  }

  return updated;
}

export function moveHeadlineTop(layout) {
  const updated = structuredClone(layout);
  const node = findText(updated, "Luxury Comfort");

  if (!node) {
    return updated;
  }

  node.ny = 0.06;
  node.y = Math.round(getBoard(updated).height * node.ny);

  return updated;
}

export function makeHeadlineSmall(layout) {
  const updated = structuredClone(layout);
  const node = findText(updated, "Luxury Comfort");

  if (!node) {
    return updated;
  }

  const visual = node.style?.visual || {};
  visual.fontSize = Math.max(28, Math.round((visual.fontSize || 72) * 0.8));
  node.fontSizeRatio = visual.fontSize / getBoard(updated).width;
  node.style.visual = visual;

  return updated;
}

export function centerProduct(layout) {
  const updated = structuredClone(layout);
  const node = findByName(updated, "Product.png");

  if (!node) {
    return updated;
  }

  node.nx = (1 - node.nw) / 2;
  node.x = Math.round(getBoard(updated).width * node.nx);

  return updated;
}

export function moveBadgeHigher(layout) {
  const updated = structuredClone(layout);
  const badge = findByName(updated, "Circle");
  const badge_text = findText(updated, "20%");

  if (badge) {
    badge.ny = Math.max(0.02, badge.ny - 0.08);
    badge.y = Math.round(getBoard(updated).height * badge.ny);
  }

  if (badge_text) {
    badge_text.ny = Math.max(0.02, badge_text.ny - 0.08);
    badge_text.y = Math.round(getBoard(updated).height * badge_text.ny);
  }

  return updated;
}

export function moveProductDown(layout) {
  const updated = structuredClone(layout);
  const node = findByName(updated, "Product.png");

  if (!node) {
    return updated;
  }

  node.ny = Math.min(0.8, node.ny + 0.08);
  node.y = Math.round(getBoard(updated).height * node.ny);

  return updated;
}

function getBoard(layout) {
  const root_id = layout.rootNodes[0];
  return layout.nodes[root_id];
}

function findByName(layout, name) {
  for (const id in layout.nodes) {
    const node = layout.nodes[id];

    if (node.name === name) {
      return node;
    }
  }

  return null;
}

function findText(layout, text) {
  for (const id in layout.nodes) {
    const node = layout.nodes[id];
    const content = node.data?.content || "";

    if (content.includes(text)) {
      return node;
    }
  }

  return null;
}