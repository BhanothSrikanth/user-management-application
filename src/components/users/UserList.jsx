import React from "react";
import UserItem from "./UserItem";
import { Link } from "react-router-dom";

export default function UserList({ users, onDelete }) {
  if (!users.length) {
    return <p>No users available.</p>;
  }
  return (
    <div>
      <Link to="/add-user" className="btn btn-primary">
        Add User
      </Link>
      <table className="user-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UserItem key={user.id} user={user} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
