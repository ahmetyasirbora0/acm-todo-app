import {todos} from "../db/todos.js";
import {users} from "../db/users.js";
import { v4 as uuidv4 } from "uuid";



const getTodo = (todo) => ({
    id : todo.id,
    title: todo.title,
    description: todo.description,
    completed: Boolean(todo.completed),
    userId: todo.userId,
});

export const listTodos = () => todos.map(getTodo);

export const getTodoById = (id) => {
  const t = todos.find((x) => x.id === id);
  return t ? getTodo(t) : null;
};


export const getTodosByUserId = (userId) => todos.filter((t) => t.userId == userId).map(getTodo);


export const createTodo = (body) => {
    const newTodo = {
        id:uuidv4(),
        title : body.title,
        description : body.description,
        completed : body.completed ?? false,
        userId : body.userId
    }
    todos.push(newTodo);
    return {data: getTodo(newTodo)};
}


export const updateTodo = (id,body) => {

    const {title,description,completed} = body;

    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) return { notFound: true };

    todos[index] = {
        ...todos[index],
        title,
        description,
        completed: Boolean(completed)
    };

    return {data : getTodo(todos[index])};

};



export const patchTodo = (id, body) => {
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) return { notFound: true };

    const allowed = ["title", "description", "completed"];
    const keys = Object.keys(body);
    if (keys.length === 0) return { error: "no fields error" };

    keys.forEach((k) => {
        if (allowed.includes(k)) {
        if (k === "completed") {
            todos[index][k] = Boolean(body[k]);
        } else {
            todos[index][k] = body[k];
        }
        }
    });

    return { data: getTodo(todos[index]) };
};


export const deleteTodo = (id) => {
    const index = todos.findIndex((t)=> t.id === id);
    if(index === -1) return {notFound: true};

    todos.splice(index,1);
    return {success:true};

};

