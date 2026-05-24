import { useState } from "react";

export default function AddItem() {
  const [form, setForm] = useState({});
  const handleSubmit = (e) => {
  e.preventDefault();

  // validation (optional but good)
  if (!form.name || !form.category || !form.location) {
    alert("Please fill all fields");
    return;
  }

  const existingItems = JSON.parse(localStorage.getItem("items")) || [];

  existingItems.push(form);

  localStorage.setItem("items", JSON.stringify(existingItems));

  alert("Item Added Successfully!");

  // form reset
  setForm({});
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-xl font-bold mb-4">Add Found Item</h2>

        <input
          placeholder="Item Name"
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <select
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option>Select Category</option>
          <option>ID Card</option>
          <option>Electronics</option>
        </select>

        <select
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        >
          <option>Select Location</option>
          <option>Library</option>
          <option>Square One</option>
        </select>

        <button 
        onClick={handleSubmit}
        className="bg-green-500 hover:bg-green-600 text-white w-full py-2 rounded-lg">
          Submit
        </button>
      </div>

    </div>
  );
}