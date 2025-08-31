// Custom hook for managing user data, loading, error, and API requests
import { useState, useEffect } from "react";
import * as userService from "../api/userService";

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await userService.getUsers();
      setUsers(response.data);
    } catch (err) {
      setError("Failed to fetch users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const addUser = async (user) => {
    setLoading(true);
    try {
      const response = await userService.createUser(user);
      // API doesn't save, so also add to state
      setUsers((prev) => [...prev, response.data]);
      return true;
    } catch (err) {
      setError("Failed to add user.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const editUser = async (id, updatedUser) => {
    setLoading(true);
    try {
      const response = await userService.updateUser(id, updatedUser);
      setUsers((prev) =>
        prev.map((user) => (user.id === id ? response.data : user))
      );
      return true;
    } catch (err) {
      setError("Failed to update user.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const removeUser = async (id) => {
    setLoading(true);
    try {
      await userService.deleteUser(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
      return true;
    } catch (err) {
      setError("Failed to delete user.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    loading,
    error,
    fetchUsers,
    addUser,
    editUser,
    removeUser,
    setError,
  };
}
