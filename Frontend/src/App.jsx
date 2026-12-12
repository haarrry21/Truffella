import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Nav from './Components/Nav/Nav'
import Footer from './Components/Footer/Footer'
import ScrollToTop from './Components/ScrollToTop'
import Home from './Pages/Home/Home'
import Discover from './Pages/Discover/Discover'
import ProductInfo from './Pages/ProductInfo/ProductInfo'
import Cart from './Pages/Cart/Cart'
import { CartProvider } from './Pages/Cart/CartContext'
import Payment from './Pages/Payment/Payment'
import Blog from './Pages/Blog/Blog'
import Preview from './Pages/Blog/Preview'
import About from './Pages/About/About'
import Contact from './Pages/Contact/Contact'
import Personalinfo from './Pages/Profile/Personalinfo'
import LoginSecurity from './Pages/Profile/Login&Security'
import MyPayments from './Pages/Profile/MyPayments'
import MyOrder from './Pages/Profile/MyOrder'
import MyVouchers from './Pages/Profile/MyVouchers'

const App = () => {
  return (
    <CartProvider>
      <ScrollToTop />
      <div>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/product/:id" element={<ProductInfo />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/preview" element={<Preview />} />
          <Route path="/blog/preview/:id" element={<Preview />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile/personal-info" element={<Personalinfo />} />
          <Route path="/profile/security" element={<LoginSecurity />} />
          <Route path="/profile/payments" element={<MyPayments />} />
          <Route path="/profile/orders" element={<MyOrder />} />
          <Route path="/profile/vouchers" element={<MyVouchers />} />
        </Routes>
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App;
