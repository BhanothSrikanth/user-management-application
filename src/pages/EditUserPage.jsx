import React, { useState, useEffect } from "react";
import useUsers from "../hooks/useUsers";
import UserForm from "../components/users/UserForm";
import { useParams, useNavigate } from "react-router-dom";
import Spinner from "../components/common/Spinner";

export default function EditUserPage() {
  const { users, editUser, loading } = useUsers();
  const { id } = useParams();
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const user = users.find((u) => u.id === Number(id));

  useEffect(() => {
    if (!user) {
      setMessage("User not found");
    }
  }, [user]);

  const handleEdit = async (data) => {
    if (!user) return;
    const ok = await editUser(user.id, { ...user, ...data });
    if (ok) {
      setMessage("User updated!");
      setTimeout(() => navigate("/"), 1200);
    }
  };

  if (message === "User not found") {
    return <div>{message}</div>;
  }
  return (
    <div>
      <h2>Edit User</h2>
      {loading && <Spinner />}
      {message && <div className="success-message">{message}</div>}
      <UserForm initial={user} onSubmit={handleEdit} />
    </div>
  );
}
