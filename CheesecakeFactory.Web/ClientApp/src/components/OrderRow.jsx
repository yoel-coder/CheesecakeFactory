import React from "react";
import dayjs from 'dayjs';
import { Link } from "react-router-dom";


const OrderRow = ({order}) =>{
const  {id, baseFlavor, toppings, price, quantity, specialRequests, custumerName, email, deliveryDate } = order
  return(
  <tr>
    <td>
    <Link to={`/ViewOrder/${id}`}>
   {custumerName,email}
 </Link>
 </td>
 <td>{baseFlavor}</td>
 <td>{toppings}</td>
 <td>{specialRequests}</td>
 <td>{quantity}</td>
 <td>{dayjs(deliveryDate).format('MM/DD/YYYY')}</td>
 <td>${price.toFixed(2)}</td>
  </tr>
  )

}

export default OrderRow






