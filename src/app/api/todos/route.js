import { pool } from "@/lib/db";

// GET all todos
export async function GET() {
  const [rows] = await pool.query("SELECT * FROM todos ORDER BY id DESC");
  return Response.json(rows);
}

// POST new todo
export async function POST(req) {
  const { title } = await req.json();
  const [result] = await pool.query("INSERT INTO todos (title) VALUES (?)", [title]);
  return Response.json({ id: result.insertId, title, completed: false });
}

// DELETE todo
export async function DELETE(req) {
  const { id } = await req.json();
  await pool.query("DELETE FROM todos WHERE id = ?", [id]);
  return Response.json({ message: "Todo deleted" });
}

// PATCH toggle completed
export async function PATCH(req) {
  const { id, completed } = await req.json();
  await pool.query("UPDATE todos SET completed = ? WHERE id = ?", [completed, id]);
  return Response.json({ id, completed });
}
