import React, { useEffect, useState } from "react";
import PizzaCard from "../components/PizzaCard";
import OrderForm from "../components/OrderForm";

function Home() {
  const [orders, setOrders] = useState([]);

  // Fetch orders from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data));
  }, []);

  return (
    <div>
      <OrderForm />
      <h2>Previous Orders</h2>
      {orders.map((order) => (
        <PizzaCard key={order._id} order={order} />
      ))}
    </div>
  );
}

export default Home;