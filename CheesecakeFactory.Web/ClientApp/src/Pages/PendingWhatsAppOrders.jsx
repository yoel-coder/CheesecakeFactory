import { useEffect, useState } from "react";
import axios from "axios";

function PendingWhatsAppOrders() {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState('');

    const loadOrders = async () => {
        try {
            const { data } = await axios.get('/api/Orders/getPendingWhatsAppOrders');
            setOrders(data);
        } catch {
            setError('Unable to load pending WhatsApp orders.');
        }
    };

    useEffect(() => { loadOrders(); }, []);

    const submitOrder = async id => {
        try {
            await axios.post(`/api/Orders/submitPendingWhatsAppOrder?id=${id}`);
            setOrders(currentOrders => currentOrders.filter(order => order.id !== id));
        } catch {
            setError('Unable to submit this order. Please try again.');
        }
    };

    return (
        <div className="container">
            <h1 className="my-4">Pending WhatsApp Orders</h1>
            <p>Customer messages converted by the API appear here. Review each order, then submit it to your Orders list.</p>
            {error && <div className="alert alert-danger">{error}</div>}
            {orders.length === 0 ? <div className="alert alert-info">There are no pending WhatsApp orders.</div> :
                <div className="table-responsive">
                    <table className="table table-striped table-bordered">
                        <thead><tr><th>Customer</th><th>Order</th><th>Delivery</th><th>Original message</th><th></th></tr></thead>
                        <tbody>{orders.map(order => <tr key={order.id}>
                            <td>{order.custumerName || 'Not provided'}<br /><small>{order.email}</small></td>
                            <td>{order.quantity} × {order.baseFlavor}<br /><small>{order.toppings}</small><br /><small>{order.specialRequests}</small></td>
                            <td>{order.deliveryDate || 'Not provided'}</td>
                            <td>{order.originalMessage}</td>
                            <td><button className="btn btn-primary" onClick={() => submitOrder(order.id)}>Submit to Orders</button></td>
                        </tr>)}</tbody>
                    </table>
                </div>}
        </div>
    );
}

export default PendingWhatsAppOrders;
