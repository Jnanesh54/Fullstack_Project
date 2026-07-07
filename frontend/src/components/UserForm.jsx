import { useEffect, useState } from "react";
import { createUser, updateUser } from "../services/user.service";

const initialState = {
  name: "",
  email: "",
  age: "",
};

export default function UserForm({
  selectedUser,
  setSelectedUser,
  fetchUsers,
}) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (selectedUser) {
      setFormData({
        name: selectedUser.name || "",
        email: selectedUser.email || "",
        age: selectedUser.age || "",
      });
    } else {
      setFormData(initialState);
    }
  }, [selectedUser]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (selectedUser) {
        await updateUser(selectedUser._id, formData);
      } else {
        await createUser(formData);
      }

      await fetchUsers();
      setFormData(initialState);
      setSelectedUser(null);
    } catch (error) {
      console.log("SAVE USER ERROR:", error.message);
    }
  }

  function handleCancel() {
    setFormData(initialState);
    setSelectedUser(null);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-3xl shadow-lg border border-slate-200 mb-5"
    >
      <h2 className="text-2xl font-semibold text-slate-900 mb-4">
        {selectedUser ? "Update User" : "Add User"}
      </h2>

      <div className="mb-4">
        <label className="block mb-2 font-semibold text-slate-700">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter full name"
          className="border border-slate-300 bg-slate-50 w-full p-3 rounded-xl transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-semibold text-slate-700">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email address"
          className="border border-slate-300 bg-slate-50 w-full p-3 rounded-xl transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
          required
        />
      </div>

      <div className="mb-5">
        <label className="block mb-2 font-semibold text-slate-700">Age</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          placeholder="Enter age"
          className="border border-slate-300 bg-slate-50 w-full p-3 rounded-xl transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
          required
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-full border border-slate-300 bg-slate-50 px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
        >
          {selectedUser ? "Update User" : "Create User"}
        </button>

        {selectedUser && (
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}