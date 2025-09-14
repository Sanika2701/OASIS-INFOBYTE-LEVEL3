import React from "react";

function PizzaCard({ order }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h3>{order.pizzaType} x {order.quantity}</h3>
      <p><strong>Name:</strong> {order.name}</p>
      <p><strong>Address:</strong> {order.address}</p>
      <p><small>Ordered at: {new Date(order.createdAt).toLocaleString()}</small></p>
    </div>
  );
}

export default PizzaCard;