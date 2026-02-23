import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

app.get("/", (req, res) => {
  res.send("Agri 360 Backend Running ✅");
});

app.post("/analyze-soil", (req, res) => {
  const { ph, moisture } = req.body;

  let healthScore = 0;
  let fertilizer = "";
  let urea = "";

  if (ph >= 6.0 && ph <= 7.5) {
    healthScore = 85;
    fertilizer = "NPK 10-26-26 – 50kg/acre";
    urea = "Organic compost – 200kg/acre";
  } else if (ph < 6.0) {
    healthScore = 55;
    fertilizer = "Lime + DAP – 60kg/acre";
    urea = "Urea 46% – 40kg/acre + Farmyard manure 300kg";
  } else {
    healthScore = 60;
    fertilizer = "Gypsum + SSP – 50kg/acre";
    urea = "Neem-coated Urea – 35kg/acre";
  }

  if (moisture < 30) healthScore -= 10;
  else if (moisture > 70) healthScore -= 5;

  res.json({
    healthScore: Math.max(0, Math.min(100, healthScore)),
    fertilizer,
    urea
  });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});