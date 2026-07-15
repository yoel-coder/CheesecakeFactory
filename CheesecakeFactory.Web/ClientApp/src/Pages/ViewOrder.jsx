import React from "react";
import { useState,useEffect } from "react";
import {Link, useParams } from "react-router-dom";
import axios from "axios";
function ViewOrder(){

const [order,setOrder]= useState("");
const {id}= useParams()
useEffect(()=>{

    const getOrder= async () => {
        const {data} = await axios.get(`/api/Orders/getOrderById?id=${id}`);
        setOrder(data)
    };
    getOrder();
},[])
const  { baseFlavor, toppings, price, quantity, specialRequests, custumerName, email, deliveryDate } = order
return(
     <div className="container" style={{ textAlign: "center" }}>
    <h1>{custumerName}</h1>
    <h2>{email}</h2>
    <h2>{baseFlavor}</h2>
    <h2>{toppings}</h2>
<h2>{deliveryDate}</h2>
<h2>{specialRequests}</h2>


    <div className="mt 4">
<Link to="/Orders">
<button className="btn btn-primary">Back To Orders</button>
</Link>

</div>
</div>
)





}

export default ViewOrder