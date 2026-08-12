import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Layout = ({ children }) => {
    return (
        <div>
            <header>
                <nav className="navbar navbar-expand-sm navbar-dark fixed-top bg-dark border-bottom box-shadow">
                    <div className="container">
                        <a className="navbar-brand">CheesecakeFactory</a>
                        <button className="navbar-toggler" type="button" data-toggle="collapse"
                            data-target=".navbar-collapse" aria-controls="navbarSupportedContent"
                            aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="navbar-collapse collapse d-sm-inline-flex justify-content-between">
                            <ul className="navbar-nav flex-grow-1">
                              <li className="nav-item"><Link to="/" className='nav-link text-light'>Home</Link></li>
                            </ul>
                            <ul className="navbar-nav flex-grow-1">
                         <li className="nav-item"><Link to="/Order" className='nav-link text-light'>Order</Link></li>
                      </ul>
                        <ul className="navbar-nav flex-grow-1">
                         <li className="nav-item"><Link to="/WhatsAppOrder" className='nav-link text-light'>Order by WhatsApp</Link></li>
                      </ul>
                        <ul className="navbar-nav flex-grow-1">
                         <li className="nav-item"><Link to="/PendingWhatsAppOrders" className='nav-link text-light'>Pending WhatsApp Orders</Link></li>
                      </ul>
                        <ul className="navbar-nav flex-grow-1">
                         <li className="nav-item"><Link to="/Orders" className='nav-link text-light'>Orders</Link></li>
                      </ul>
                        </div>
                    </div>
                </nav>
            </header>
            <div className="container mt-5">
                {children}
            </div>
        </div>
    )
}

export default Layout;
