// Encapsulates all API requests for users
import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com/users";

export const getUsers = () => axios.get(BASE_URL);

export const createUser = (user) => axios.post(BASE_URL, user);

export const updateUser = (id, updatedUser) =>
  axios.put(`${BASE_URL}/${id}`, updatedUser);

export const deleteUser = (id) => axios.delete(`${BASE_URL}/${id}`);
