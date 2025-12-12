import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import AdminPanel from './pages/AdminPanel';
import AdminUsuarios from './pages/admin/AdminUsuarios';
import AdminProductos from './pages/admin/AdminProductos';
import UsuarioForm from './pages/admin/UsuarioForm';
import ProductoForm from './pages/admin/ProductoForm';

const MainLayout = () => (
  <>
    <Navbar />
    <Outlet />
    <Footer />
  </>
);

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen">
            <Routes>
              {/* Rutas sin Navbar/Footer (Login, Register) */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Rutas con Navbar y Footer */}
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/carrito" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-success" element={<OrderSuccess />} />

                {/* Admin Routes */}
                <Route path="/admin" element={
                  <ProtectedRoute role="ADMIN">
                    <AdminPanel />
                  </ProtectedRoute>
                } />
                <Route path="/admin/usuarios" element={
                  <ProtectedRoute role="ADMIN">
                    <AdminUsuarios />
                  </ProtectedRoute>
                } />
                <Route path="/admin/usuarios/nuevo" element={
                  <ProtectedRoute role="ADMIN">
                    <UsuarioForm />
                  </ProtectedRoute>
                } />
                <Route path="/admin/usuarios/editar/:id" element={
                  <ProtectedRoute role="ADMIN">
                    <UsuarioForm />
                  </ProtectedRoute>
                } />
                <Route path="/admin/productos" element={
                  <ProtectedRoute role="ADMIN">
                    <AdminProductos />
                  </ProtectedRoute>
                } />
                <Route path="/admin/productos/nuevo" element={
                  <ProtectedRoute role="ADMIN">
                    <ProductoForm />
                  </ProtectedRoute>
                } />
                <Route path="/admin/productos/editar/:id" element={
                  <ProtectedRoute role="ADMIN">
                    <ProductoForm />
                  </ProtectedRoute>
                } />
              </Route>
            </Routes>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
