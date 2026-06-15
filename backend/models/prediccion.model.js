import { Schema, model } from "mongoose";

const Esqueleto_de_tabla = new Schema({
  nombre: String,
  matricula: Number,
  materias: String,
  calificacion_por_materia: String,
  asistencia: Number,
  promedio: Number,
  Grado: Number
});

export const Tabla = new model("Tabla_de_predicción", Esqueleto_de_tabla);
