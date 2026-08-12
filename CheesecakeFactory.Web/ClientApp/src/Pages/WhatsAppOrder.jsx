import { useState } from "react";
import axios from "axios";

function WhatsAppOrder() {
    const [message, setMessage] = useState('');
    const [isParsing, setIsParsing] = useState(false);
    const [error, setError] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const submitMessage = async messageToParse => {
        if (!messageToParse.trim()) return;

        setIsParsing(true);
        setError('');
        setIsSubmitted(false);
        try {
            await axios.post('/api/Orders/parseWhatsAppOrder', { message: messageToParse });
            setIsSubmitted(true);
        } catch (requestError) {
            setError(requestError.response?.data?.detail || requestError.response?.data || 'Unable to send your order. Please try again.');
        } finally {
            setIsParsing(false);
        }
    };

    return (
        <div className="container" style={{ maxWidth: '720px' }}>
            <h1 className="text-center my-4">Order by WhatsApp</h1>
            <div className="card">
                <div className="card-body">
                    <p>Paste your WhatsApp message below to place your cheesecake order.</p>
                    <label className="form-label" htmlFor="whatsapp-message">Your WhatsApp order message</label>
                    <textarea id="whatsapp-message" className="form-control" rows="7" value={message} onChange={e => setMessage(e.target.value)} placeholder="Paste your WhatsApp message here" />
                    {isParsing && <div className="text-muted mt-3">Sending your order...</div>}
                    {error && <div className="alert alert-danger mt-3 mb-0">{error}</div>}
                    {isSubmitted && <div className="alert alert-success mt-3 mb-0">Thanks! Your order was received and is waiting for review.</div>}
                    <button type="button" className="btn btn-success mt-3" onClick={() => submitMessage(message)} disabled={isParsing || !message.trim()}>
                        {isParsing ? 'Submitting order...' : 'Submit Order'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default WhatsAppOrder;
