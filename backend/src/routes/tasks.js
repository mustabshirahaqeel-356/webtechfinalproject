// routes/tasks.js: the 5 CRUD endpoints for /api/tasks
const express = require("express");
const supabase = require("../db");
const { checkTask, pickTask, isValidId } = require("../validate");

const router = express.Router();

// GET /api/tasks  -> all tasks (200)
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase.from("tasks").select("*").order("id");
    if (error) throw error;
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not load tasks" });
  }
});

// GET /api/tasks/:id  -> one task (200) or 404
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ message: "Task id must be a positive number" });
  try {
    const { data, error } = await supabase.from("tasks").select("*").eq("id", id).maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: "Task not found" });
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not load the task" });
  }
});

// POST /api/tasks  -> create (201) or 400
router.post("/", async (req, res) => {
  const problem = checkTask(req.body);
  if (problem) return res.status(400).json({ message: problem });
  try {
    const { data, error } = await supabase.from("tasks").insert(pickTask(req.body)).select().single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not create the task" });
  }
});

// PUT or PATCH /api/tasks/:id  -> update (200), 400 or 404
async function updateTask(req, res) {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ message: "Task id must be a positive number" });
  const problem = checkTask(req.body, true);
  if (problem) return res.status(400).json({ message: problem });
  try {
    const { data, error } = await supabase
      .from("tasks")
      .update(pickTask(req.body))
      .eq("id", id)
      .select()
      .maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: "Task not found" });
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not update the task" });
  }
}
router.patch("/:id", updateTask);
router.put("/:id", updateTask);

// DELETE /api/tasks/:id  -> 200 or 404
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ message: "Task id must be a positive number" });
  try {
    const { data, error } = await supabase.from("tasks").delete().eq("id", id).select().maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: "Task not found" });
    res.status(200).json({ message: "Task deleted", task: data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not delete the task" });
  }
});

module.exports = router;