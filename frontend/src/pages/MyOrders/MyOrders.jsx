import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import axios from 'axios'
import { StoreContext } from '../../Context/StoreContext';
import { assets } from '../../assets/assets';

const statusConfig = {
  "Food Processing": { color: "#FF4C24", bg: "#FFF0ED", label: "Food Processing" },
  "Out for delivery": { color: "#1a73e8", bg: "#E8F0FE", label: "Out for delivery" },
  "Delivered": { color: "#2e7d32", bg: "#E8F5E9", label: "Delivered" },
}

const MyOrders = () => {

  const [data, setData] = useState([]);
  const { url, token, currency } = useContext(StoreContext);

  const fetchOrders = async () => {
    const response = await axios.post(url + "/api/order/userorders", {}, { headers: { token } });
    setData(response.data.data.reverse());
  }

  useEffect(() => {
    if (token) fetchOrders();
  }, [token])

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      <div className="container">
        {data.length === 0
          ? <p className="my-orders-empty">No orders yet. Go grab something delicious!</p>
          : data.map((order, index) => {
            const config = statusConfig[order.status] || statusConfig["Food Processing"];
            return (
              <div key={index} className='my-orders-order'>
                <img src={assets.parcel_icon} alt="" />
                <p className='order-items-text'>
                  {order.items.map((item, i) =>
                    i === order.items.length - 1
                      ? `${item.name} x ${item.quantity}`
                      : `${item.name} x ${item.quantity}, `
                  )}
                </p>
                <p className='order-amount'>{currency}{order.amount}.00</p>
                <p className='order-count'>Items: {order.items.length}</p>
                <span className='order-status-badge' style={{ color: config.color, backgroundColor: config.bg }}>
                  &#x25cf; {config.label}
                </span>
                <button onClick={fetchOrders}>Track Order</button>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default MyOrders
