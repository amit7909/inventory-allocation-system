import { useState } from 'react';
import './App.css';

function App() {
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState(null);
  const [isError, setIsError] = useState(false);

  const handleOrder = async (e) => {
    e.preventDefault();
    setMessage('Processing...');
    setIsError(false);

    try {
      // Calls your single API endpoint
      const response = await fetch('http://localhost:3000/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          productId: productId.trim(), 
          quantity: parseInt(quantity) 
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Success: 200 OK
        setIsError(false);
        setMessage(`Success! Order ID: ${data.data.orderId}`);
      } else {
        // Error: 400 or 500 (handled by backend)
        setIsError(true);
        setMessage(`Error: ${data.message}`);
      }
    } catch (error) {
      setIsError(true);
      setMessage('Network Error: Could not connect to server.');
    }
  };

  return (
    <div style={{ padding: '50px', fontFamily: 'Arial' }}>
      <h1>Inventory System</h1>
      <div style={{ border: '1px solid #ccc', padding: '20px', maxWidth: '400px' }}>
        <form onSubmit={handleOrder}>
          <div style={{ marginBottom: '15px' }}>
            <label><strong>Product ID:</strong></label><br/>
            <input 
              type="text" 
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              placeholder="Paste Product ID here"
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              required 
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label><strong>Quantity:</strong></label><br/>
            <input 
              type="number" 
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter quantity"
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              required 
              min="1"
            />
          </div>

          <button 
            type="submit" 
            style={{ 
              padding: '10px 20px', 
              backgroundColor: '#007BFF', 
              color: 'white', 
              border: 'none', 
              cursor: 'pointer' 
            }}
          >
            Place Order
          </button>
        </form>

        {/* Response Message Display */}
        {message && (
          <div style={{ 
            marginTop: '20px', 
            padding: '10px', 
            backgroundColor: isError ? '#ffe6e6' : '#e6fffa',
            color: isError ? '#cc0000' : '#006600',
            border: `1px solid ${isError ? '#cc0000' : '#006600'}`
          }}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;