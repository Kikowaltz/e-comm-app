import ProductList from './pages/ProductList.jsx';
import Login from './pages/Login.jsx';
import { useAuth } from './context/AuthContext.jsx';
import { Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Register from './pages/Register.jsx';
import Cart from './pages/Cart.jsx';
import Order from './pages/Order.jsx';
import AdminEditProduct from './pages/admin/AdminEditProduct.jsx';
import Sidebar from './components/Sidebar.jsx'
import Layout from './components/Layout.jsx';
import EmblaCarousel from './components/Carousel.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import AdminLayout from './components/AdminLayout.jsx';
import AdminProductList from './pages/admin/AdminProductList.jsx';
import AdminOrders from './pages/admin/AdminOrders.jsx';
import CategoryGrid from './components/CategoryGrid.jsx';
import Trending from './components/Trending.jsx';
import Product from './pages/Product.jsx';
import TopNav from './components/TopNav.jsx';
import TopNavHome from './components/TopNavHome.jsx';
import LowerNav from './components/LowerNav.jsx';
import ContactUs from './pages/ContactUs.jsx';
import AboutUs from './pages/AboutUs.jsx';
import Footer from './components/Footer.jsx';


function App() {
  const { user } = useAuth();
  return (
    <div>
        <Routes>
          <Route element={<><Outlet /><Footer /></>}>
          <Route element={<TopNavHome/>}>
            <Route element={<Layout><Outlet/></Layout>}>
              <Route element={<LowerNav />}>
                <Route path="/products" element={<ProductList />} />
                <Route path='/cart' element={<Cart />}/>
                <Route path='/orders/my-orders' element={<Order />}/>
                <Route path='/product/:id' element={<Product />} />
                <Route path="/" element={ 
                  <>
                    <EmblaCarousel /> 
                    <CategoryGrid />
                    <Trending />
                  </> 
                  }
                />
              </Route>
            </Route>
            <Route path="/contact" element={<ContactUs/>}/>
            <Route path="/about" element={<AboutUs/>}/>
          </Route>
          </Route>

          <Route element={<TopNav></TopNav>}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />}/>
          </Route>

          <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="edit-product/:id" element={<AdminEditProduct />} />
            <Route path="products" element={<AdminProductList />} />
            <Route path='orders' element={<AdminOrders />}/>
          </Route>
        </Routes>
    </div>
  );
};

export default App;