import { useEffect, useState } from "react";
import OrderCard from "../components/OrderCard";
import OrderForm from "../components/OrderForm";
import { getOrders, deleteOrder } from "../services/order.service";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  async function fetchOrders() {
    try {
      const response = await getOrders();

      console.log("FULL ORDER RESPONSE:", response.data);

      const orderList = Array.isArray(response.data)
        ? response.data
        : response.data.data;

      setOrders(orderList || []);
    } catch (error) {
      console.log("GET ORDERS ERROR:", error.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteOrder(id);
      await fetchOrders();

      if (selectedOrder?._id === id) {
        setSelectedOrder(null);
      }
    } catch (error) {
      console.log("DELETE ORDER ERROR:", error.message);
    }
  }

  function handleEdit(order) {
    setSelectedOrder(order);
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="bg-slate-100 flex justify-center items-start p-6 font-sans">
      <div className="bg-white w-full max-w-3xl p-6 rounded-3xl border border-slate-200 shadow-xl">
        <h1 className="text-center text-3xl font-semibold text-slate-900 mb-5">
          Orders List
        </h1>

        <OrderForm
          selectedOrder={selectedOrder}
          setSelectedOrder={setSelectedOrder}
          fetchOrders={fetchOrders}
        />

        <div className="pt-5">
          {orders.length === 0 ? (
            <p className="text-center text-gray-500">No orders found</p>
          ) : (
            orders.map((order) => (
              <OrderCard
                key={order._id}
                data={order}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}