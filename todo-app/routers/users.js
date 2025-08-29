import express from "express";
import { createUser, listUsers } from "../services/userService.js";
import { getTodosByUserId } from "../services/todoService.js";
import { users } from "../db/users.js";
import { validateUserCreate } from "../middlewares/validators.js";


const router = express.Router();


router.post("/", validateUserCreate, (req, res) => {
  const result = createUser(req.body);
  if (result?.error) return res.status(400).json({ message: result.error });
  
  return res.status(201).json(result.data);
  
});

router.get("/",(req,res)=> {
    return res.status(200).json(listUsers());
})

router.get("/:id/todos",(req,res)=>{
    const {id} = req.params;

    const user = users.find((u) => u.id == id)
    if (!user) return res.status(404).json({ error: "user not found" });

    const userTodos = getTodosByUserId(id);
    return res.status(200).json(userTodos);
})

export default router;
