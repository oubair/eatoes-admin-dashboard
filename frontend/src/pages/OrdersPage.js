import { useEffect, useState } from "react";
import api from "../api";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders").then(res => setOrders(res.data));
  }, []);

  return (
    <div>
      <h2>Orders</h2>
      {orders.map(order => (
        <div key={order._id} style={{ border: "1px solid #aaa", margin: 10, padding: 10 }}>
          <p><b>Order:</b> {order.orderNumber}</p>
     <p>
  Status:
  <select
    value={order.status}
    onChange={(e) => {
      api
        .patch(`/orders/${order._id}/status`, {
          status: e.target.value,
        })
        .then(() => {
          api.get("/orders").then(res => setOrders(res.data));
        });
    }}
  >
    <option value="Pending">Pending</option>
    <option value="Preparing">Preparing</option>
    <option value="Ready">Ready</option>
    <option value="Delivered">Delivered</option>
    <option value="Cancelled">Cancelled</option>
  </select>
</p>

          <p>Customer: {order.customerName}</p>
          <ul>
            {order.items.map((i, idx) => (
<li>
  {i.menuItem?.name} × {i.quantity}
</li>

            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
