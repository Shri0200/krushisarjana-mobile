import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  FlatList, 
  Image, 
  TouchableOpacity,
  TextInput,
  Dimensions,
  ScrollView,
  ActivityIndicator,
  Alert
} from 'react-native';
import { Search, Filter, ShoppingCart, Star, Package } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { agricultureAPI } from '../services/api';

const { width } = Dimensions.get('window');

const ProductCard = ({ item, onBuy }) => (
  <View style={styles.card}>
    <View style={styles.imageContainer}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.typeBadge}>
        <Text style={styles.typeText}>{item.sellerType}</Text>
      </View>
    </View>
    <View style={styles.cardContent}>
      <Text style={styles.categoryText}>{item.category}</Text>
      <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
      <View style={styles.ratingRow}>
        <Star color="#FBC02D" size={14} fill="#FBC02D" />
        <Text style={styles.ratingText}>{item.reviews?.length || 0} reviews</Text>
      </View>
      <View style={styles.priceRow}>
        <View>
          <Text style={styles.priceText}>₹{item.price}</Text>
          <Text style={styles.unitText}>/unit</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={() => onBuy(item)}>
          <ShoppingCart color="#FFFFFF" size={20} />
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

export default function MarketplaceScreen() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [userRole, setUserRole] = useState('');
  const [userId, setUserId] = useState('');

  const categories = ['All', 'Vegetables', 'Fruits', 'Cereals', 'Grains', 'Seeds', 'Equipment'];

  useEffect(() => {
    loadUserAndProducts();
  }, []);

  const loadUserAndProducts = async () => {
    try {
      const role = await AsyncStorage.getItem('userRole');
      const id = await AsyncStorage.getItem('userId');
      setUserRole(role);
      setUserId(id);

      const allProducts = await agricultureAPI.getAllProducts();
      setProducts(allProducts);
      filterProducts(allProducts, role, id, 'All', '');
    } catch (error) {
      Alert.alert('Error', 'Failed to load marketplace');
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = (allProducts, role, uId, category, query) => {
    let filtered = allProducts.filter((product) => {
      if (!product || !product.sellerType) return false;
      
      // Role-based logic from web app
      if (role === "Farmer") return product.sellerType === "Retailer";
      if (role === "Customer") return product.sellerType === "Farmer";
      if (role === "Retailer") return product.seller === uId;
      return true;
    });

    if (category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }

    if (query) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.category.toLowerCase().includes(query.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    filterProducts(products, userRole, userId, cat, searchQuery);
  };

  const handleSearch = (text) => {
    setSearchQuery(text);
    filterProducts(products, userRole, userId, activeCategory, text);
  };

  const handleBuy = async (product) => {
    Alert.alert(
      'Confirm Order',
      `Do you want to order ${product.name} for ₹${product.price}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Order Now', 
          onPress: async () => {
            try {
              const token = await AsyncStorage.getItem('token');
              const orderData = {
                product: product._id,
                quantity: 1,
                totalAmount: product.price,
                shippingAddress: 'Main Street, Rural Area', // Placeholder or fetch from profile
                paymentMethod: 'COD'
              };
              await agricultureAPI.createOrder(orderData, token);
              Alert.alert('Success', 'Order placed successfully!');
            } catch (error) {
              Alert.alert('Error', error.message);
            }
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.searchBar}>
          <Search color="#8D6E63" size={20} />
          <TextInput 
            style={styles.searchInput} 
            placeholder="Search products..."
            placeholderTextColor="#8D6E63"
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Filter color="#2E7D32" size={24} />
        </TouchableOpacity>
      </View>

      {/* Category Tabs */}
      <View style={styles.categoryList}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24 }}>
          {categories.map((cat) => (
            <TouchableOpacity 
              key={cat} 
              style={[styles.categoryTab, activeCategory === cat && styles.activeTab]}
              onPress={() => handleCategoryChange(cat)}
            >
              <Text style={[styles.categoryTabText, activeCategory === cat && styles.activeTabText]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Product List */}
      <FlatList
        data={filteredProducts}
        renderItem={({ item }) => <ProductCard item={item} onBuy={handleBuy} />}
        keyExtractor={item => item._id}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Package size={64} color="#E3E3DE" />
            <Text style={styles.emptyText}>No products available for your role</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBF7',
  },
  header: {
    flexDirection: 'row',
    padding: 24,
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E3E3DE',
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#154212',
  },
  filterButton: {
    backgroundColor: '#F1F8E9',
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2E7D3230',
  },
  categoryList: {
    marginBottom: 16,
  },
  categoryTab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E3E3DE',
  },
  activeTab: {
    backgroundColor: '#2E7D32',
    borderColor: '#2E7D32',
  },
  categoryTabText: {
    color: '#8D6E63',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    margin: 8,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  imageContainer: {
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: 140,
  },
  typeBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FFFFFFEE',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  typeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  cardContent: {
    padding: 12,
  },
  categoryText: {
    fontSize: 10,
    color: '#8D6E63',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  productName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#154212',
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    fontSize: 12,
    color: '#8D6E63',
    marginLeft: 4,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 12,
  },
  priceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  unitText: {
    fontSize: 10,
    color: '#8D6E63',
  },
  addButton: {
    backgroundColor: '#2E7D32',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
