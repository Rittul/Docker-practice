// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import pkg from "pg";
const express = require("express");
const cors =require("cors");
const dotenv =require("dotenv");
const pkg =require("pg");

dotenv.config();
const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

app.get("/tasks", async (req, res) => {
  const result = await pool.query("SELECT * FROM tasks");
  res.json(result.rows);
});

app.post("/tasks", async (req, res) => {
  const { title } = req.body;
  const result = await pool.query(
    "INSERT INTO tasks (title) VALUES ($1) RETURNING *",
    [title]
  );
  res.json(result.rows[0]);
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});