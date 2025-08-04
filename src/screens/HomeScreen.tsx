import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ProductCard } from '../components/ProductCard';
import { products, getFeaturedProducts, getBestSellers, getProductsByCategory } from '../data/products';

const { width } = Dimensions.get('window');

interface HomeScreenProps {
  onLoginPress: () => void;
  onCartPress: () => void;
  onProductPress?: (product: Product) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onLoginPress, onCartPress, onProductPress }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'Todos', icon: '🍕' },
    { id: 'pizza', name: 'Pizzas', icon: '🍕' },
    { id: 'bebida', name: 'Bebidas', icon: '🥤' },
    { id: 'combo', name: 'Combos', icon: '📦' },
    { id: 'doce', name: 'Doces', icon: '🍰' },
  ];

  const getFilteredProducts = () => {
    if (selectedCategory === 'all') {
      return products;
    }
    return getProductsByCategory(selectedCategory);
  };

  const renderCategoryButton = (category: { id: string; name: string; icon: string }) => (
    <TouchableOpacity
      key={category.id}
      style={[
        styles.categoryButton,
        selectedCategory === category.id && styles.categoryButtonActive,
      ]}
      onPress={() => setSelectedCategory(category.id)}
    >
      <Text style={styles.categoryIcon}>{category.icon}</Text>
      <Text
        style={[
          styles.categoryText,
          selectedCategory === category.id && styles.categoryTextActive,
        ]}
      >
        {category.name}
      </Text>
    </TouchableOpacity>
  );

  const renderProductSection = (title: string, products: any[], showFeatured = false) => {
    if (products.length === 0) return null;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.productsGrid}>
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onProductPress={onProductPress}
            />
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Categorias */}
        <View style={styles.categoriesContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map(renderCategoryButton)}
          </ScrollView>
        </View>

        {/* Produtos em Destaque */}
        {selectedCategory === 'all' && (
          <>
            {renderProductSection('⭐ Produtos em Destaque', getFeaturedProducts(), true)}
            {renderProductSection('🔥 Mais Vendidos', getBestSellers())}
          </>
        )}

        {/* Produtos da categoria selecionada */}
        {renderProductSection(
          selectedCategory === 'all' ? '📦 Todos os Produtos' : `📦 ${categories.find(c => c.id === selectedCategory)?.name}`,
          getFilteredProducts()
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  categoriesContainer: {
    backgroundColor: '#FFF',
    paddingVertical: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoriesScroll: {
    paddingHorizontal: 16,
  },
  categoryButton: {
    alignItems: 'center',
    marginRight: 24,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    backgroundColor: '#F8F9FA',
    minWidth: 90,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
                categoryButtonActive: {
                backgroundColor: '#1E3A8A',
                borderColor: '#1E3A8A',
                shadowColor: '#1E3A8A',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 4,
                elevation: 3,
              },
  categoryIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#495057',
  },
  categoryTextActive: {
    color: '#FFF',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 20,
    textShadowColor: 'rgba(30, 58, 138, 0.1)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
}); 