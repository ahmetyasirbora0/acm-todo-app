
import { users } from "../db/users.js";
import {todos} from "../db/todos.js";

export const validateUserCreate = (req, res, next) => {
  const { username, email, password } = req.body || {};

  if (!username || !email || !password) {
    return res.status(400).json({ message: "username, email, password required" });
  }
  if (!String(email).includes("@")) {
    return res.status(400).json({ message: "invalid email" });
  }
  next();
};


export const validateTodoCreate = (req, res, next) => {
  const { title, description, userId, completed } = req.body || {};

  if (!title || !description || !userId) {
    return res.status(400).json({ message: "title, description, userId required" });
  }
  const exists = users.some((u) => u.id === userId);
  if (!exists) return res.status(400).json({ message: "invalid user id" });

  if (typeof completed !== "undefined" && typeof completed !== "boolean") {
    return res.status(400).json({ message: "completed must be boolean" });
  }
  next();
};



export const validateTodoUpdate = (req, res, next) => {
  const { title, description, completed } = req.body || {};

  if (req.method === "PATCH") {
    const provided = ["title", "description", "completed"].some((k) =>
      Object.hasOwn(req.body ?? {}, k)
    );
    if (!provided) return res.status(400).json({ message: "no fields to update" });
  }

  if (req.method === "PUT") {
    if (
      !Object.hasOwn(req.body ?? {}, "title") ||
      !Object.hasOwn(req.body ?? {}, "description") ||
      !Object.hasOwn(req.body ?? {}, "completed")
    ) {
      return res.status(400).json({ message: "title description completed required" });
    }
  }

  if (typeof completed !== "undefined" && typeof completed !== "boolean") {
    return res.status(400).json({ message: "completed must be boolean" });
  }
  next();
};


