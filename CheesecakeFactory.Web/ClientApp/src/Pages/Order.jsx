import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import dayjs from 'dayjs';

function Order() {

   const navigate = useNavigate()
    const base = ['carmel', 'browny', 'cookie'];
    const toppingsList = ['Strawberries', 'Chocolate Chips', 'Whipped Cream', 'Caramel Sauce', 'Blueberries',
        'Crushed Oreos', 'Raspberries', 'Chopped Pecans']
    const [order, setOrder] = useState({
        baseFlavor: '',
        toppings: [],
        price: '',
        quantity: 1,
        specialRequests: '',
        custumerName: '',
        email: '',
        deliveryDate: ''
    })

    const onTextChange = e => {
        const copy = { ...order }
        copy[e.target.name] = e.target.value
        setOrder(copy)
    }

    const onCheckBoxChange = (t) => {
        const copy = { ...order }
        if (copy.toppings.includes(t)) {
            copy.toppings = copy.toppings.filter(item => item !== t)
        }
        else {
            copy.toppings = [...copy.toppings, t]
        }
        setOrder(copy)
    }
    const onSubmitClick = async () => {

        const copy = { ...order }
        {dayjs(copy.deliveryDate).format('MM/DD/YYYY')}
        const toppingsPrice = copy.toppings.length * 3.95;
        const basePrice = toppingsPrice + 49.99;
        copy.price =basePrice * copy.quantity;
        copy.toppings = copy.toppings.join(',');
        console.log(copy)
        
        await axios.post('/api/Orders/addOrder',copy );
        navigate('/')
    }

    const { baseFlavor, toppings, price, quantity, specialRequests, custumerName, email, deliveryDate } = order


    return (


        <div className="container" style={{ textAlign: 'center' }}>
            <h1 className="text-center my-4">Cheesecake Factory Order Form</h1>
            <h2 className="mb-4">Your order</h2>
            <div className="card-img-top img-fluid">
                <img src="https://res.cloudinary.com/hksqkdlah/image/upload/c_fill,dpr_
2.0,f_auto,fl_lossy.progressive.strip_profile,g_faces:auto,h_599,q_auto:low/22870_sfs-foolproof-new-york-style-cheesecake-14"
                    style={{ width: '250px', height: '200px', objectFit: 'cover' }}></img>
                <div className="card body p-1 small text-start">
                    <h5 className="card-title">Your Custom Cheesecake</h5>
                    <p className="card-text">Toppings:{toppings.join(',')}</p>
                    <p className="card-text">Quantity:{quantity} </p>
                    <p className="card-text">Special Requests:{specialRequests} </p>
                    <p className="card-text">Delivery Date:{deliveryDate? dayjs(deliveryDate).format('MM/DD/YYYY'):'not selected'} </p>
                    <p className="card-text fw-bold">Total:${3.95 * toppings.length * quantity + 49.99 * quantity}</p>
                </div>
            </div>
            <div className="row">
                <div className="col-md-6">

                    <label className="form-label">Name</label>
                    <input type="text" name="custumerName" onChange={onTextChange} value={custumerName} className="form-control"></input>
                    <label className="form-label">Email</label>
                    <input type="text" name="email" value={email} onChange={onTextChange} className="form-control"></input>
                    <h5>Base flavor($49.99)</h5>
                    <select className="form-control" value={baseFlavor} name="baseFlavor" onChange={onTextChange}>
                         <option value="" disabled hidden>
                         Choose from...
                        </option>
                        {base.map((b, index) => {
                            return <option key={index}>{b}</option>
                        })}
                    </select>
                    <h5>Topings(each adds $3.95)</h5>
                    {toppingsList.map((t, index) => (<div className="form-check text-start" key={index}>
                        <input className="form-check-input" type="checkbox" onChange={() => onCheckBoxChange(t)} />
                        <label>{t}</label>
                    </div>))}
                    <label className="form-label">Delivary Date</label>
                    <div className="row">
                        <input
                            type="date"
                            name="deliveryDate"
                            value={deliveryDate}
                            onChange={onTextChange}
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Special Requests</label>
                        <textarea className="form-control" name='specialRequests' onChange={onTextChange} value={specialRequests} rows="3"></textarea>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Quantity</label>
                        <input type="number" name="quantity" onChange={onTextChange} value={quantity} className="form-control" min="1" ></input>
                    </div>
                    <button className="btn btn-primary" onClick={onSubmitClick}>Submit</button>

                </div>
            </div>
        </div>
    )




}




export default Order