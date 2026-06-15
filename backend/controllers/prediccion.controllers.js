import { Tabla } from "../models/prediccion.model.js";

Tabla.create({
  nombre: "Carlos Mendoza Castro",
  matricula: 234679,
  materias: "Fisica, Matematicas, Ciencias naturales, Educacion fisica",
  calificacion_por_materia: "8, 10, 9, 7",
  asistencia: 20,
  promedio: 8.5,
  Grado: 3,
});

Tabla.create({
  nombre: "Sofia Olvera Martinez",
  matricula: 789543,
  materias: "Quimica, Calculo diferencial, Etica, Artes",
  calificacion_por_materia: "6, 10, 5, 9",
  asistencia: 25,
  promedio: 7.5,
  Grado: 6,
});

Tabla.create({
  nombre: "Alejandro Silva Torres",
  matricula: 797655,
  materias: "Geometria, Psicologia, Historia, Computacion",
  calificacion_por_materia: "10, 10, 9, 10",
  asistencia: 19,
  promedio: 9.7,
  Grado: 5,
});

Tabla.create({
  nombre: "Valeria Caballero Rios",
  matricula: 556748,
  materias: "Ingles, Matematicas, Geografia, Español",
  calificacion_por_materia: "7, 7, 5, 8",
  asistencia: 22,
  promedio: 6.7,
  Grado: 7,
});

Tabla.create({
  nombre: "Javier Espinoza Roche",
  matricula: 123459,
  materias: "Fisica, Artes, Deep Learning, Liderazgo",
  calificacion_por_materia: "5, 10, 9, 10",
  asistencia: 24,
  promedio: 8.5,
  Grado: 9,
});

Tabla.create({
  nombre: "Camila Flores Juarez",
  matricula: 677589,
  materias: "Ingles, Danza, Confeccion, Matematicas",
  calificacion_por_materia: "10, 10, 10, 10",
  asistencia: 30,
  promedio: 10,
  Grado: 4,
});

Tabla.create({
  nombre: "Mateo Delgado Ortiz",
  matricula: 256790,
  materias: "Geografia, Musica, Geometria, Lectura y redaccion",
  calificacion_por_materia: "8, 9, 9, 9",
  asistencia: 20,
  promedio: 8.7,
  Grado: 6,
});

Tabla.create({
  nombre: "Natalia Paredes Villa",
  matricula: 650089,
  materias: "Cocina, Quimica, Ciencias, Computacion",
  calificacion_por_materia: "6, 10, 8, 10",
  asistencia: 28,
  promedio: 8.5,
  Grado: 2,
});

Tabla.create({
  nombre: "Santiago Benitez Luna",
  matricula: 233445,
  materias: "Historia, Fisica, Calculo de varias variables, Ingles",
  calificacion_por_materia: "10, 10, 9, 10",
  asistencia: 20,
  promedio: 9.7,
  Grado: 8,
});

Tabla.create({
  nombre: "Elena Salgado Navarro",
  matricula: 240767,
  materias: "Artes, Geografia, Diseño industrial, Educacion fisica",
  calificacion_por_materia: "10, 10, 9, 7",
  asistencia: 20,
  promedio: 9.0,
  Grado: 5,
});

export const test = () => console.log("Llamando el controlador en app");
