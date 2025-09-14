import React, { useState } from "react";

function OrderForm() {
  const [form, setForm] = useState({ name: "", address: "", pizzaType: "", quantity: 1 });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    alert("Order placed ✅");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input name="name" placeholder="Your Name" onChange={handleChange} required />
      <input name="address" placeholder="Your Address" onChange={handleChange} required />
      <select name="pizzaType" onChange={handleChange} required>
        <option value="">Select Pizza</option>
        <option value="Margherita">Margherita</option>
        <option value="Pepperoni">Pepperoni</option>
        <option value="Veggie">Veggie</option>
      </select>
      <input type="number" name="quantity" min="1" onChange={handleChange} value={form.quantity} />
      <button type="submit">Order Now</button>
    </form>
  );
}

export default OrderForm;