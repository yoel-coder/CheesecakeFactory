import { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import dayjs from 'dayjs';
import OrderRow from "../components/OrderRow";
import App from "../App";


function Orders(){

    const [orders,setorders]= useState([]);

useEffect(()=>{
    const getOrders= async () => {
        const {data} = await axios.get('/api/Orders/getOrders');
        setorders(data)
    };
    getOrders();
},
[]);
return(
<div className="container">
    <h1>Your Orders</h1>
<table className="table table-hover table-striped table-bordered">
<thead>
<tr>
    <th>name/email</th>
    <th>Base flavor</th>
    <th>Toppings</th>
    <th>Special Requsets</th>
    <th>Quantity</th>
    <th>Delivery date</th>
    <th>Total</th>
</tr>
</thead>
<tbody>
    {orders.map(o=> <OrderRow order={o} key={o.id}/>)}
</tbody>
</table>
</div>
)

}
export default Orders