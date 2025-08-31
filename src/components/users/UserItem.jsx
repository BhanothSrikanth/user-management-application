import React from "react";
import { Link } from "react-router-dom";

export default function UserItem({ user, onDelete }) {
  return (
    <tr>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.phone}</td>
      <td>
        <Link to={`/edit-user/${user.id}`} className="btn btn-edit">
          Edit
        </Link>
        <button onClick={() => onDelete(user.id)} className="btn btn-delete">
          Delete
        </button>
      </td>
    </tr>
  );
}
