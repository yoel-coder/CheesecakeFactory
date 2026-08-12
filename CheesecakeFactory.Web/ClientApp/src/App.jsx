import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Pages/Home';
import Order from './Pages/Order';
import Orders from './Pages/Orders';
import ViewOrder from './Pages/ViewOrder';
import WhatsAppOrder from './Pages/WhatsAppOrder';
import PendingWhatsAppOrders from './Pages/PendingWhatsAppOrders';

const App = () => {
    return (
        <Layout>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/Order' element={<Order/>}/>
                <Route path='/WhatsAppOrder' element={<WhatsAppOrder/>}/>
                <Route path='/PendingWhatsAppOrders' element={<PendingWhatsAppOrders/>}/>
                <Route path='/Orders' element={<Orders/>}/>
                <Route path = 'ViewOrder/:id' element={<ViewOrder/>}/>
            </Routes>
        </Layout>
    );
}

export default App;
