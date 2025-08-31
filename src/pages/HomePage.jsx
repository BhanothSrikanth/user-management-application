import React from "react";
import useUsers from "../hooks/useUsers";
import UserList from "../components/users/UserList";
import Spinner from "../components/common/Spinner";
import ErrorMessage from "../components/common/ErrorMessage";

export default function HomePage() {
  const { users, loading, error, removeUser, setError } = useUsers();

  const handleDelete = async (id) => {
    if (window.confirm("Delete this user?")) {
      await removeUser(id);
    }
  };

  return (
    <div className="homepage">
      <h2>User Management</h2>
      <ErrorMessage message={error} onClose={() => setError("")} />
      {loading && <Spinner />}
      <UserList users={users} onDelete={handleDelete} />
    </div>
  );
}
