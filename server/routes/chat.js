import express from "express";
import { buildSystemPrompt } from "../prompts/systemPrompt.js";
import { callLLM } from "../services/llmService.js";
import {
  resizeArtboard,
  moveHeadlineTop,
  makeHeadlineSmall,
  centerProduct,
  moveBadgeHigher,
  moveProductDown,
} from "../services/layoutTransforms.js";
import { validateLayout } from "../utils/jsonValidator.js";

const router = express.Router();

router.get("/test", (req, res) => {
  res.json({
    ok: true,
    message: "Chat route is working",
  });
});

router.post("/", async (req, res) => {
  try {
    const { message, layout, history = [] } = req.body;

    if (!message || !layout) {
      return res.status(400).json({
        error: "Message and layout are required",
      });
    }

    let updated = layout;
    let reply = "";
    const text = message.toLowerCase();

    if (text.includes("9:16") || text.includes("story") || text.includes("reel")) {
      updated = resizeArtboard(layout, 1080, 1920);
      reply = "Converted the design to 9:16 format.";
    } else if (text.includes("1:1")) {
      updated = resizeArtboard(layout, 1080, 1080);
      reply = "Converted the design to 1:1 format.";
    } else if (text.includes("4:5")) {
      updated = resizeArtboard(layout, 1080, 1350);
      reply = "Converted the design to 4:5 format.";
    } else if (text.includes("16:9")) {
      updated = resizeArtboard(layout, 1920, 1080);
      reply = "Converted the design to 16:9 format.";
    } else if (text.includes("headline") && text.includes("top")) {
      updated = moveHeadlineTop(layout);
      reply = "Moved the headline closer to the top.";
    } else if (text.includes("headline") && (text.includes("smaller") || text.includes("small"))) {
      updated = makeHeadlineSmall(layout);
      reply = "Made the headline smaller.";
    } else if (text.includes("center") && text.includes("product")) {
      updated = centerProduct(layout);
      reply = "Centered the product horizontally.";
    } else if ((text.includes("badge") || text.includes("offer")) && text.includes("higher")) {
      updated = moveBadgeHigher(layout);
      reply = "Moved the offer badge higher.";
    } else if (text.includes("product") && text.includes("down")) {
      updated = moveProductDown(layout);
      reply = "Moved the product down.";
    } else {
      const sys_prompt = buildSystemPrompt(layout);
      const result = await callLLM(sys_prompt, history.slice(-6), message);

      updated = result.updatedLayout;
      reply = result.explanation;
    }

    validateLayout(updated);

    res.json({
      explanation: reply,
      updatedLayout: updated,
    });
  } catch (err) {
    const msg = err?.response?.data?.error?.message || err.message || "Failed to update layout";

    res.status(500).json({
      error: msg,
    });
  }
});

export default router;