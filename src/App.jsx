import React from 'react'
import Home from './pages/home/Home'
import { Route, Routes } from 'react-router-dom'
import Layout from './Layout'
import Shopping from './pages/shop/Shopping.jsx'
import Blogs from './pages/blogs/Blogs'
import ScrollToTop from './TopToScroll'
import BlogsID from './pages/blogs/BlogsID'
import ProductCards from './pages/product/ProductCards'
import ShoppingCards from './pages/shop/ShoppingCards'
import Product3Cards from './pages/product/Product3Cards.jsx'
import Cart from './pages/cart/Cart.jsx'
import Likes from './pages/likes/Likes'
import AdminPanel from './pages/adminPanel/AdminPanel'
import SellerDashboard from './pages/seller/SellerDashboard'
import Checkout from './pages/checkout/Checkout'
import OrderConfirmation from './pages/checkout/OrderConfirmation'
import MyOrders from './pages/orders/MyOrders'
function App() {

  return (
   <>
   <ScrollToTop/>
   <Routes>
      <Route path='/admin' element={<AdminPanel/>} />
      <Route path='/seller' element={<SellerDashboard/>} />
      <Route path='/checkout' element={<Checkout/>} />
      <Route path='/order-confirmation/:orderId' element={<OrderConfirmation/>} />
      {/* all pages that need header and footer are write here */}
      <Route path='/' element={<Layout/>}>
        {/* Child routes render inside outlet */}
        <Route index element={<Home/>}/>
        <Route path='/shop' element={<Shopping/>} />
        <Route path='/blog' element={<Blogs/>} />
        <Route path='/blog/:id' element={<BlogsID/>}/>
        <Route path='/product/:id' element={<ShoppingCards/>} />
        <Route path='/shop/:id' element={<ShoppingCards/>} />
        <Route path='/product3/:id' element={<ShoppingCards/>} />
        <Route path='/likes' element={<Likes/>} />
        <Route path='/cart' element={<Cart/>} />
        <Route path='/orders' element={<MyOrders/>} />
      </Route>
   </Routes>
   </>
  )
}

export default App
