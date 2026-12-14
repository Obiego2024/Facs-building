import { useEffect, useState } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { GetAQuote } from './components/GetAQuote';
import { OurServices } from './components/OurServices';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Contact from './pages/Contact';
import ManageProducts from './admin/ManageProducts';
import AdminLogin from './admin/AdminLogin';

const ADMIN_SESSION_KEY = 'facs_admin_demo_authenticated';

export default function App() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.toLowerCase();
  const [adminAuthenticated, setAdminAuthenticated] = useState(
    () => window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true'
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Standalone Admin Layout (no public Navbar/Footer)
  if (normalizedPath === '/admin' || normalizedPath === '/manageproducts') {
    const login = () => {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      setAdminAuthenticated(true);
    };
    const logout = () => {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
      setAdminAuthenticated(false);
    };
    const adminPage = adminAuthenticated
      ? <ManageProducts onLogout={logout} />
      : <AdminLogin onLogin={login} />;

    return (
      <Routes>
        <Route path="/admin" element={adminPage} />
        <Route path="/manageproducts" element={adminPage} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B192C] font-sans antialiased selection:bg-[#E63946] selection:text-white">
      <Navbar />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/ourservices" element={<OurServices />} />
          <Route
            path="/getAQuote"
            element={
              <div className="py-12 px-4 bg-slate-50/60">
                <GetAQuote />
              </div>
            }
          />

          {/* 404 Fallback */}
          <Route
            path="*"
            element={
              <main className="max-w-xl mx-auto px-5 py-32 text-center">
                <span className="inline-block py-1 px-3 rounded-full bg-[#E63946]/10 text-[#E63946] text-xs font-bold tracking-wider uppercase mb-3">
                  404 Error
                </span>
                <h1 className="text-3xl font-bold text-[#0B192C]">Page Not Found</h1>
                <p className="mt-2 text-slate-600 text-sm">
                  The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>
                <Link
                  to="/"
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#0B192C] hover:bg-[#132d4e] text-white text-sm font-semibold rounded-md shadow transition-colors"
                >
                  <ArrowLeft size={16} /> Return to Home
                </Link>
              </main>
            }
          />
        </Routes>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}