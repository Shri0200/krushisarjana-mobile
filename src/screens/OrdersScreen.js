import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  FlatList, 
  TouchableOpacity, 
  Image, 
  Platform, 
  ActivityIndicator 
} from 'react-native';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { agricultureAPI } from '../services/api';

export default function OrdersScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const userId = await AsyncStorage.getItem('userId');
      if (!userId) return;
      
      const data = await agricultureAPI.getUserOrders(userId);
      setOrders(data);
    } catch (error) {
      console.error('Fetch Orders Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeTab === 'Pending') return order.orderStatus === 'Pending';
    if (activeTab === 'Completed') return order.orderStatus === 'Completed';
    return true;
  });

  const renderOrderItem = ({ item }) => (
    <View style={styles.orderCard}>
      <Image source={{ uri: item.product?.image }} style={styles.orderImage} />
      <View style={styles.orderInfo}>
        <View style={styles.orderHeader}>
          <Text style={styles.itemName}>{item.product?.name}</Text>
          <Text style={styles.price}>₹{item.totalAmount}</Text>
        </View>
        <Text style={styles.orderId}>ID: {item.orderId}</Text>
        <View style={styles.statusRow}>
          {item.orderStatus === 'Completed' ? (
            <CheckCircle color="#2E7D32" size={16} />
          ) : (
            <Clock color="#E65100" size={16} />
          )}
          <Text style={[styles.statusText, { color: item.orderStatus === 'Completed' ? '#2E7D32' : '#E65100' }]}>
            {item.orderStatus}
          </Text>
          <View style={styles.divider} />
          <Text style={[styles.statusText, { color: item.paymentStatus === 'Completed' ? '#2E7D32' : '#D32F2F' }]}>
            {item.paymentStatus} Payment
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Orders</Text>
      </View>

      <View style={styles.tabs}>
        {['All', 'Pending', 'Completed'].map((tab) => (
          <TouchableOpacity 
            key={tab} 
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2E7D32" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={filteredOrders}
          renderItem={renderOrderItem}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Package size={64} color="#E3E3DE" />
              <Text style={styles.emptyText}>No orders found</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBF7',
  },
  header: {
    padding: 24,
    paddingTop: Platform.OS === 'android' ? 40 : 20,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#154212',
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: '#F1F8E9',
  },
  activeTab: {
    backgroundColor: '#2E7D32',
  },
  tabText: {
    color: '#2E7D32',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  listContent: {
    padding: 16,
  },
  orderCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  orderImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  orderInfo: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#154212',
    flex: 1,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  orderId: {
    fontSize: 12,
    color: '#8D6E63',
    marginTop: 2,
  },
  date: {
    fontSize: 12,
    color: '#8D6E63',
    marginTop: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  divider: {
    width: 1,
    height: 12,
    backgroundColor: '#E3E3DE',
    marginHorizontal: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  emptyText: {
    marginTop: 16,
    color: '#8D6E63',
    fontSize: 16,
  }
});
