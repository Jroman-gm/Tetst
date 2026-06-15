import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { test } from "./backend/controllers/prediccion.controllers.js";

dotenv.config();
mongoose.connect(process.env.url_bd)
    .then(() => console.log("Todo funciona bien en la BD"))
    .catch((error) => console.log("No esta funcionando la BD"))

const app = express();
app.use(cors());
app.listen(4000, () => console.log("Esta funcionando el servidor, no escucha borroso"))
test();

