import React, { useState } from "react";
import useUsers from "../hooks/useUsers";
import UserForm from "../components/users/UserForm";
import { useNavigate } from "react-router-dom";
import Spinner from "../components/common/Spinner";

export default function AddUserPage() {
  const { addUser, loading } = useUsers();
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleAdd = async (user) => {
    const ok = await addUser(user);
    if (ok) {
      setMessage("User added!");
      setTimeout(() => navigate("/"), 1200);
    }
  };

  return (
    <div>
      <h2>Add User</h2>
      {loading && <Spinner />}
      {message && <div className="success-message">{message}</div>}
      <UserForm onSubmit={handleAdd} />
    </div>
  );
}
