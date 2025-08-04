import React, { useState } from 'react';
import { View, StyleSheet, Modal } from 'react-native';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { Header } from './components/Header';
import { HomeScreen } from './screens/HomeScreen';
import { LoginScreen } from './screens/LoginScreen';
import { CartScreen } from './screens/CartScreen';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { Product } from './types';

export default function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showProductDetail, setShowProductDetail] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <AuthProvider>
      <CartProvider>
        <View style={styles.container}>
          <Header
            onLoginPress={() => setShowLogin(true)}
            onCartPress={() => setShowCart(true)}
          />
                      <HomeScreen
              onLoginPress={() => setShowLogin(true)}
              onCartPress={() => setShowCart(true)}
              onProductPress={(product) => {
                setSelectedProduct(product);
                setShowProductDetail(true);
              }}
            />

          {/* Modal de Login */}
          <Modal
            visible={showLogin}
            animationType="slide"
            presentationStyle="fullScreen"
          >
            <LoginScreen onClose={() => setShowLogin(false)} />
          </Modal>

                      {/* Modal do Carrinho */}
            <Modal
              visible={showCart}
              animationType="slide"
              presentationStyle="fullScreen"
            >
              <CartScreen onClose={() => setShowCart(false)} />
            </Modal>

            {/* Modal de Detalhes do Produto */}
            <Modal
              visible={showProductDetail}
              animationType="slide"
              presentationStyle="fullScreen"
            >
              {selectedProduct && (
                <ProductDetailScreen 
                  product={selectedProduct} 
                  onClose={() => setShowProductDetail(false)} 
                />
              )}
            </Modal>
        </View>
      </CartProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
}); 