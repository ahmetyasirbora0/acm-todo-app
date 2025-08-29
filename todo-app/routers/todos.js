import express from "express";
import {
  listTodos,
  getTodoById,
  createTodo,
  updateTodo,
  patchTodo,
  deleteTodo,
} from "../services/todoService.js";
import {
  validateTodoCreate,
  validateTodoUpdate,
} from "../middlewares/validators.js";

const router = express.Router();


router.get("/", (_req, res) => {
  res.status(200).json(listTodos());
});

router.get("/:id", (req, res) => {
  const todo = getTodoById(req.params.id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  return res.status(200).json(todo);
});


router.post("/", validateTodoCreate, (req, res) => {
  const result = createTodo(req.body);
  if (result?.error) return res.status(400).json({ message: result.error });
  return res.status(201).json(result.data);
});


router.put("/:id", validateTodoUpdate, (req, res) => {
    const result = updateTodo(req.params.id, req.body);
  
    if (result?.notFound) return res.status(404).json({ error: "Todo not found" });
    if (result?.error) return res.status(400).json({ message: result.error });
  
  return res.status(200).json(result.data);
});


router.patch("/:id", validateTodoUpdate, (req, res) => {
  const result = patchTodo(req.params.id, req.body);
  if (result?.notFound) return res.status(404).json({ error: "Todo not found" });
  if (result?.error) return res.status(400).json({ message: result.error });
  return res.status(200).json(result.data);
});



router.delete("/:id", (req, res) => {
  const result = deleteTodo(req.params.id);
  if (result?.notFound) return res.status(404).json({ error: "Todo not found" });
  return res.status(204).send();
});

export default router;

