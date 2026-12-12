import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ConfirmProvider } from './components/ConfirmProvider';
import { WishlistProvider } from './context/WishlistContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <ConfirmProvider>
            <App />
            <Toaster position="top-center" toastOptions={{ style: { background: '#17140F', color: '#F5EEDC', border: '1px solid rgba(212,175,95,.35)', borderRadius: '40px', padding: '10px 18px' } }} />
          </ConfirmProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  </BrowserRouter>
);
