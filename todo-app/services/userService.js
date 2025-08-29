import { v4 as uuidv4 } from "uuid";
import { users } from "../db/users.js";


const getUsers = (user) => (
    {
      id: user.id,
      username : user.username,
      email: user.email}
)


export const createUser = (body) => {
    const newUser = {
        id:uuidv4(),
        username: body.username,
        email: body.email,
        password: body.password
    };

    users.push(newUser);
    return {data : getUsers(newUser)};
}


export const listUsers = () => users.map(getUsers);