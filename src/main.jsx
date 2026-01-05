import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import { CartProvider } from './context/CartContext'
import { LikesProvider } from './context/LikesContext'
import { AuthProvider } from './context/AuthContext'
import { ActivityProvider } from './context/ActivityContext'
import { SellerProvider } from './context/SellerContext'
import { OrderProvider } from './context/OrderContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ActivityProvider>
        <AuthProvider>
          <SellerProvider>
            <CartProvider>
              <LikesProvider>
                <OrderProvider>
                  <App />
                </OrderProvider>
              </LikesProvider>
            </CartProvider>
          </SellerProvider>
        </AuthProvider>
      </ActivityProvider>
    </BrowserRouter>
  </StrictMode>
)
