import 'dotenv/config';
import mongoose from "mongoose";
import app from "./app.js";
//import { connectDB } from "./config/db.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 4000
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Falta MONGODB_URI en el archivo .env");
  process.exit(1);
}

async function main() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Conectado a MongoDB");

    app.listen(PORT, () => {
      console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Error conectando a MongoDB:", err.message);
    process.exit(1);
  }
}

main();
