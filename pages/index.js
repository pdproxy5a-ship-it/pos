import { useState, useEffect } from 'react';
import Head from 'next/head';
import Layout from '../components/Layout';
import ProductGrid from '../components/ProductGrid';
import Cart from '../components/Cart';
import CategoryFilter from '../components/CategoryFilter';
import PaymentModal from '../components/PaymentModal';

export default function POS() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  // Load products from API
  const loadProducts = async (category = 'all', search = '') => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category !== 'all') params.append('category', category);
      if (search) params.append('search', search);
      
      const response = await fetch(`/api/products?${params}`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
      // Fallback to sample data if API fails
      const sampleProducts = [
        { id: 1, name: 'Coffee', price: 3.50, category: 'beverages', image: '/icons/coffee.svg' },
        { id: 2, name: 'Tea', price: 2.50, category: 'beverages', image: '/icons/tea.svg' },
        { id: 3, name: 'Sandwich', price: 5.99, category: 'food', image: '/icons/sandwich.svg' },
        { id: 4, name: 'Croissant', price: 2.99, category: 'food', image: '/icons/croissant.svg' },
        { id: 5, name: 'Cake', price: 4.50, category: 'desserts', image: '/icons/cake.svg' },
        { id: 6, name: 'Cookie', price: 1.50, category: 'desserts', image: '/icons/cookie.svg' },
        { id: 7, name: 'Soda', price: 1.99, category: 'beverages', image: '/icons/soda.svg' },
        { id: 8, name: 'Water', price: 1.00, category: 'beverages', image: '/icons/water.svg' },
      ];
      setProducts(sampleProducts);
    } finally {
      setLoading(false);
    }
  };

  // Load products on component mount and when category/search changes
  useEffect(() => {
    loadProducts(selectedCategory, searchTerm);
  }, [selectedCategory, searchTerm]);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckoutSuccess = async (paymentData) => {
    try {
      // Save order to API
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cart,
          total: getTotal(),
          paymentMethod: paymentData.method,
          amountReceived: paymentData.amountReceived,
          change: paymentData.change
        }),
      });

      if (response.ok) {
        clearCart();
        setShowPaymentModal(false);
        // You could show a success message here
        alert('Order completed successfully!');
      }
    } catch (error) {
      console.error('Error saving order:', error);
      alert('Order completed but failed to save. Please check console.');
    }
  };

  const categories = ['all', 'beverages', 'food', 'desserts'];

  return (
    <div>
      <Head>
        <title>POS System</title>
        <meta name="description" content="Point of Sale System" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <div className="flex flex-col lg:flex-row h-screen bg-gray-50">
          {/* Left Side - Products */}
          <div className="flex-1 p-4 lg:p-6">
            <div className="mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4">
                Point of Sale
              </h1>
              
              {/* Search Bar */}
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Category Filter */}
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              </div>
            )}

            {/* Product Grid */}
            {!loading && (
              <ProductGrid
                products={products}
                onAddToCart={addToCart}
              />
            )}
          </div>

          {/* Right Side - Cart */}
          <div className="w-full lg:w-96 bg-white border-l border-gray-200">
            <Cart
              cart={cart}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeFromCart}
              onClearCart={clearCart}
              onCheckout={() => setShowPaymentModal(true)}
              total={getTotal()}
            />
          </div>
        </div>

        {/* Payment Modal */}
        {showPaymentModal && (
          <PaymentModal
            total={getTotal()}
            cart={cart}
            onClose={() => setShowPaymentModal(false)}
            onSuccess={handleCheckoutSuccess}
          />
        )}
      </Layout>
    </div>
  );
}