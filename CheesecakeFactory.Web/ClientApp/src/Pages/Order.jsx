import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import dayjs from 'dayjs';

function Order() {
    const navigate = useNavigate();
    const location = useLocation();
    const base = ['carmel', 'browny', 'cookie'];
    const toppingsList = ['Strawberries', 'Chocolate Chips', 'Whipped Cream', 'Caramel Sauce', 'Blueberries',
        'Crushed Oreos', 'Raspberries', 'Chopped Pecans'];
    const [order, setOrder] = useState({
        baseFlavor: '',
        price: '',
        quantity: 1,
        specialRequests: '',
        custumerName: '',
        email: '',
        deliveryDate: '',
        ...location.state?.order,
        toppings: location.state?.order?.toppings || []
    });

    const onTextChange = e => setOrder({ ...order, [e.target.name]: e.target.value });

    const onCheckBoxChange = t => {
        const toppings = order.toppings.includes(t)
            ? order.toppings.filter(item => item !== t)
            : [...order.toppings, t];
        setOrder({ ...order, toppings });
    };

    const onSubmitClick = async () => {
        const copy = { ...order };
        copy.price = (copy.toppings.length * 3.95 + 49.99) * copy.quantity;
        copy.toppings = copy.toppings.join(',');
        await axios.post('/api/Orders/addOrder', copy);
        navigate('/');
    };

    const { baseFlavor, toppings, quantity, specialRequests, custumerName, email, deliveryDate } = order;

    return (
        <div className="container" style={{ textAlign: 'center' }}>
            <h1 className="text-center my-4">Cheesecake Factory Order Form</h1>
            {location.state?.clarification && <div className="alert alert-warning text-start">{location.state.clarification}</div>}
            <h2 className="mb-4">Your order</h2>
            <div className="card-img-top img-fluid">
                <img src="https://res.cloudinary.com/hksqkdlah/image/upload/c_fill,dpr_2.0,f_auto,fl_lossy.progressive.strip_profile,g_faces:auto,h_599,q_auto:low/22870_sfs-foolproof-new-york-style-cheesecake-14"
                    style={{ width: '250px', height: '200px', objectFit: 'cover' }} />
                <div className="card body p-1 small text-start">
                    <h5 className="card-title">Your Custom Cheesecake</h5>
                    <p className="card-text">Toppings: {toppings.join(',')}</p>
                    <p className="card-text">Quantity: {quantity}</p>
                    <p className="card-text">Special Requests: {specialRequests}</p>
                    <p className="card-text">Delivery Date: {deliveryDate ? dayjs(deliveryDate).format('MM/DD/YYYY') : 'not selected'}</p>
                    <p className="card-text fw-bold">Total: ${(3.95 * toppings.length + 49.99) * quantity}</p>
                </div>
            </div>
            <div className="row">
                <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input type="text" name="custumerName" onChange={onTextChange} value={custumerName} className="form-control" />
                    <label className="form-label">Email</label>
                    <input type="text" name="email" value={email} onChange={onTextChange} className="form-control" />
                    <h5>Base flavor ($49.99)</h5>
                    <select className="form-control" value={baseFlavor} name="baseFlavor" onChange={onTextChange}>
                        <option value="" disabled hidden>Choose from...</option>
                        {base.map((b, index) => <option key={index}>{b}</option>)}
                    </select>
                    <h5>Toppings (each adds $3.95)</h5>
                    {toppingsList.map((t, index) => <div className="form-check text-start" key={index}>
                        <input className="form-check-input" type="checkbox" checked={toppings.includes(t)} onChange={() => onCheckBoxChange(t)} />
                        <label>{t}</label>
                    </div>)}
                    <label className="form-label">Delivery Date</label>
                    <div className="row">
                        <input type="date" name="deliveryDate" value={deliveryDate} onChange={onTextChange} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Special Requests</label>
                        <textarea className="form-control" name="specialRequests" onChange={onTextChange} value={specialRequests} rows="3" />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Quantity</label>
                        <input type="number" name="quantity" onChange={onTextChange} value={quantity} className="form-control" min="1" />
                    </div>
                    <button className="btn btn-primary" onClick={onSubmitClick}>Submit</button>
                </div>
            </div>
        </div>
    );
}

export default Order;
