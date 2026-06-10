
import express from "express";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();
const app = express();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

app.get("/generate-code", async (req, res) => {
  try {
    const newCode = Math.random().toString(36).substring(2, 10).toUpperCase();

    await supabase.from("Unity").insert([{ code: newCode, is_used: false }]);

    res.json({ code: newCode });
  } catch (error) {
    res.status(500).send("❌ Gabim gjatë gjenerimit të kodit.");
  }
});

app.listen(5000, () => console.log("Serveri po punon në portin 5000"));
