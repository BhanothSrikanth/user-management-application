import React, { useState, useEffect } from "react";

export default function UserForm({ initial, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (initial) setForm(initial);
  }, [initial]);

  const handleChange = (e) => {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <label>
        Name:
        <input required name="name" value={form.name} onChange={handleChange} />
      </label>
      <label>
        Email:
        <input
          required
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
      </label>
      <label>
        Phone:
        <input
          required
          name="phone"
          value={form.phone}
          onChange={handleChange}
        />
      </label>
      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
  );
}
