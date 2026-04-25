import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  Alert
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { agricultureAPI } from '../services/api';
import { TrendingUp, DollarSign, MapPin, ChevronDown, Upload, Package, LayoutGrid } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

const StatCard = ({ title, value, icon: Icon, color }) => (
  <View style={styles.statCard}>
    <View style={[styles.statIcon, { backgroundColor: color + '15' }]}>
      <Icon color={color} size={24} />
    </View>
    <View>
      <Text style={styles.statTitle}>{title}</Text>
      <Text style={[styles.statValue, { color: color }]}>{value}</Text>
    </View>
  </View>
);

const QuickAction = ({ title, icon: Icon, color, onPress }) => (
  <TouchableOpacity style={styles.quickAction} onPress={onPress}>
    <View style={[styles.actionIcon, { backgroundColor: color + '15' }]}>
      <Icon color={color} size={24} />
    </View>
    <Text style={styles.actionText}>{title}</Text>
  </TouchableOpacity>
);

export default function DashboardScreen({ navigation }) {
  const [commodity, setCommodity] = useState('Wheat');
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState('');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const userRole = await AsyncStorage.getItem('userRole');
      setRole(userRole);
      
      // Fetch initial prediction
      const data = await agricultureAPI.getPricePrediction(commodity);
      setPrediction(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPrediction = async () => {
    setLoading(true);
    try {
      const data = await agricultureAPI.getPricePrediction(commodity);
      setPrediction(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch prediction');
    } finally {
      setLoading(false);
    }
  };

  const chartData = {
    labels: prediction?.historical_data?.slice(-6).map(d => d.Date.split('-')[1]) || ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      data: prediction?.historical_data?.slice(-6).map(d => d['Price (per unit)']) || [2100, 2150, 2200, 2180, 2250, 2300],
      color: (opacity = 1) => `rgba(46, 125, 50, ${opacity})`,
      strokeWidth: 3
    }]
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>{role} Dashboard</Text>
          <Text style={styles.subtitle}>Welcome back to Krushi Sarjana</Text>
        </View>

        {/* Quick Actions for Farmers and Retailers */}
        {(role === 'Farmer' || role === 'Retailer') && (
          <View style={styles.actionGrid}>
            <QuickAction 
              title="Upload Product" 
              icon={Upload} 
              color="#2E7D32" 
              onPress={() => navigation.navigate('UploadProduct')} 
            />
            <QuickAction 
              title="My Listings" 
              icon={Package} 
              color="#1565C0" 
              onPress={() => navigation.navigate('MyListings')} 
            />
            <QuickAction 
              title="Order History" 
              icon={LayoutGrid} 
              color="#E65100" 
              onPress={() => navigation.navigate('Orders')} 
            />
          </View>
        )}

        {/* Prediction Search (Farmer only on web, let's keep it for all for value) */}
        <View style={styles.searchSection}>
          <Text style={styles.sectionTitle}>Price Prediction</Text>
          <View style={styles.searchInputContainer}>
            <TextInput 
              style={styles.searchInput}
              placeholder="Commodity (e.g. Tomato)"
              value={commodity}
              onChangeText={setCommodity}
            />
            <TouchableOpacity style={styles.searchButton} onPress={fetchPrediction}>
              <Text style={styles.searchButtonText}>Predict</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Charts */}
        <View style={styles.chartContainer}>
          {loading ? (
            <ActivityIndicator size="large" color="#2E7D32" style={{ height: 220 }} />
          ) : (
            <LineChart
              data={chartData}
              width={width - 48}
              height={220}
              chartConfig={{
                backgroundColor: '#FFFFFF',
                backgroundGradientFrom: '#FFFFFF',
                backgroundGradientTo: '#FFFFFF',
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(46, 125, 50, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(141, 110, 99, ${opacity})`,
                style: { borderRadius: 16 },
                propsForDots: { r: '6', strokeWidth: '2', stroke: '#2E7D32' }
              }}
              bezier
              style={styles.chart}
            />
          )}
        </View>

        <View style={styles.statsRow}>
          <StatCard 
            title="Total Sales" 
            value="₹45,200" 
            icon={DollarSign} 
            color="#2E7D32" 
          />
          <StatCard 
            title="Active Listings" 
            value="12" 
            icon={Package} 
            color="#1565C0" 
          />
        </View>
        
        <View style={{ height: 100 }} />
      </ScrollView>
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
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#154212',
  },
  subtitle: {
    fontSize: 14,
    color: '#8D6E63',
    marginTop: 4,
  },
  searchSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  searchInputContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E3E3DE',
    padding: 4,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#2E7D32',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  predictionCard: {
    margin: 24,
    marginTop: 0,
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F1F8E9',
    elevation: 2,
  },
  predictionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  predictionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#154212',
    marginLeft: 8,
  },
  predictedPrice: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  priceUnit: {
    fontSize: 14,
    color: '#8D6E63',
    marginTop: 4,
  },
  trendRow: {
    flexDirection: 'row',
    marginTop: 12,
  },
  trendText: {
    color: '#154212',
  },
  trendValue: {
    color: '#2E7D32',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#154212',
    marginBottom: 12,
  },
  actionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  quickAction: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    elevation: 2,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#154212',
    textAlign: 'center',
  },
  chartContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  chart: {
    borderRadius: 16,
    paddingRight: 40,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    margin: 8,
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statTitle: {
    fontSize: 12,
    color: '#8D6E63',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  fullReportButton: {
    margin: 24,
    marginTop: 0,
    backgroundColor: '#F1F8E9',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2E7D32',
  },
  fullReportText: {
    color: '#2E7D32',
    fontWeight: 'bold',
  }
});
