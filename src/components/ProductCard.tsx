import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
  onProductPress?: (product: Product) => void;
}

const { width } = Dimensions.get('window');

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress, onProductPress }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleProductPress = () => {
    if (onProductPress) {
      onProductPress(product);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.productTouchable} onPress={handleProductPress}>
        <LinearGradient
          colors={['#1E3A8A', '#3B82F6']}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Image source={product.image} style={styles.image} resizeMode="cover" />
          <View style={styles.content}>
            <Text style={styles.name} numberOfLines={2}>
              {product.name}
            </Text>
            <Text style={styles.description} numberOfLines={2}>
              {product.description}
            </Text>
            <View style={styles.footer}>
              <Text style={styles.price}>
                R$ {product.price.toFixed(2).replace('.', ',')}
              </Text>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: (width - 48) / 2,
    marginBottom: 20,
    position: 'relative',
    height: 280,
  },
  productTouchable: {
    borderRadius: 16,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  gradient: {
    borderRadius: 16,
    overflow: 'hidden',
    height: '100%',
  },
  image: {
    width: '100%',
    height: 120,
  },
  content: {
    padding: 16,
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  description: {
    fontSize: 12,
    color: '#FFF',
    opacity: 0.9,
    marginBottom: 8,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  addButton: {
    backgroundColor: '#FFF',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 12,
    right: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    borderWidth: 2,
    borderColor: '#1E3A8A',
  },
                addButtonText: {
                fontSize: 22,
                fontWeight: '800',
                color: '#1E3A8A',
              },
}); 