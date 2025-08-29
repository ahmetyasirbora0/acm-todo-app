import express from "express";
import usersRouter from "./routers/users.js"
import todosRouter from "./routers/todos.js"

const app = express();
app.use(express.json());


app.use("/api/users",usersRouter);
app.use("/api/todos",todosRouter);


app.get("/",(req,res) => res.send("Todo app"));

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

export default app;
