import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Suspense, lazy, useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MobileDrawer from './components/navigation/MobileDrawer';
import MobileSearchModal from './components/navigation/MobileSearchModal';
import CartDrawer from './components/cart/CartDrawer';
import AppLoader from './components/common/AppLoader';
import AddonsModal from './components/modals/AddonsModal';
import ToastStack from './components/common/ToastStack';
import { useUiStore } from './store/uiStore';

// Pages are code-split: each route is fetched on first visit, so the initial
// bundle only ships the shell (header, footer, cart, home). Small inline
// import()s keep the route map in one readable block.
const Home = lazy(() => import('./pages/Home'));
const Shop = lazy(() => import('./pages/Shop'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Confirmation = lazy(() => import('./pages/Confirmation'));
const TrackOrder = lazy(() => import('./pages/TrackOrder'));
const CustomCake = lazy(() => import('./pages/CustomCake'));
const CorporateCakes = lazy(() => import('./pages/CorporateCakes'));
const Login = lazy(() => import('./pages/Login'));
const Account = lazy(() => import('./pages/Account'));
const Blog = lazy(() => import('./pages/Blog'));
const Article = lazy(() => import('./pages/Article'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Privacy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Terms })));
const Policy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Policy })));
const Careers = lazy(() => import('./pages/Careers'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const ComingSoon = lazy(() => import('./pages/ComingSoon'));

function RouteFallback() {
  // Route chunk loading — light inline spinner, the shell (header/footer) stays up.
  return <div className="route-loader" aria-hidden="true" />;
}

import { useProductStore } from './store/productStore';
import { useContentStore } from './store/contentStore';
import FestiveRoot from './festive/FestiveRoot';
import { useUserStore } from './store/userStore';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const closeAllOverlays = useUiStore((s) => s.closeAllOverlays);
  const mobileMenuOpen = useUiStore((s) => s.mobileMenuOpen);
  const cartDrawerOpen = useUiStore((s) => s.cartDrawerOpen);
  const addonsModalOpen = useUiStore((s) => s.addonsModalOpen);
  const fetchCatalog = useProductStore((s) => s.fetchCatalog);
  const fetchContent = useContentStore((s) => s.fetchContent);
  const hydrateUser = useUserStore((s) => s.hydrate);
  const catalogReady = useProductStore((s) => s.catalogLoaded || !!s.catalogError);
  const contentReady = useContentStore((s) => s.contentLoaded || !!s.contentError);
  const appReady = catalogReady && contentReady;
  const { pathname } = useLocation();

  useEffect(() => {
    fetchCatalog();
    fetchContent();
    hydrateUser();
  }, [fetchCatalog, fetchContent, hydrateUser]);

  useEffect(() => {
    closeAllOverlays();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen || cartDrawerOpen || addonsModalOpen ? 'hidden' : '';
  }, [mobileMenuOpen, cartDrawerOpen, addonsModalOpen]);

  return (
    <>
      <AppLoader ready={appReady} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToTop />
      <FestiveRoot />
      <Header />
      <main id="main">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/confirmation" element={<Confirmation />} />
            <Route path="/track" element={<TrackOrder />} />
            <Route path="/custom" element={<CustomCake />} />
            <Route path="/corporate-cakes" element={<CorporateCakes />} />
            <Route path="/login" element={<Login />} />
            <Route path="/account" element={<Account />} />
            <Route path="/orders" element={<Navigate to="/account?tab=orders" replace />} />
            <Route path="/wishlist" element={<Navigate to="/account?tab=wishlist" replace />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<Article />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            {/* key remounts the page when moving between policies */}
            <Route path="/refund-policy" element={<Policy key="refund" section="legal.refund" />} />
            <Route path="/shipping-policy" element={<Policy key="shipping" section="legal.shipping" />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="*" element={<ComingSoon />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <MobileDrawer />
      <MobileSearchModal />
      <CartDrawer />
      <AddonsModal />
      <ToastStack />
    </>
  );
}
