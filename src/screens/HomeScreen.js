import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  Dimensions,
  Linking
} from 'react-native';
import { Cloud, Sun, ArrowRight, LayoutGrid, FileText, MessageSquare, ShoppingBag } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const QuickAction = ({ icon: Icon, title, onPress, color }) => (
  <TouchableOpacity style={styles.actionCard} onPress={onPress}>
    <View style={[styles.iconCircle, { backgroundColor: color + '20' }]}>
      <Icon color={color} size={28} />
    </View>
    <Text style={styles.actionTitle}>{title}</Text>
  </TouchableOpacity>
);

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Hello, Arjun!</Text>
            <Text style={styles.dateText}>Monday, 25 April</Text>
          </View>
          <View style={styles.coinBadge}>
            <Image 
              source={{ uri: 'https://cdn-icons-png.flaticon.com/512/272/272525.png' }} 
              style={styles.coinIcon}
            />
            <Text style={styles.coinText}>150</Text>
          </View>
        </View>

        {/* Weather Card */}
        <View style={styles.weatherCard}>
          <View style={styles.weatherInfo}>
            <View>
              <Text style={styles.cityName}>Pune, Maharashtra</Text>
              <Text style={styles.tempText}>32°C</Text>
              <Text style={styles.weatherDesc}>Sunny with light clouds</Text>
            </View>
            <Sun color="#FBC02D" size={64} fill="#FBC02D" />
          </View>
          <View style={styles.weatherStats}>
            <View style={styles.statItem}>
              <Cloud color="#FFFFFF" size={16} />
              <Text style={styles.statText}>5% Rain</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statText}>Humidity: 45%</Text>
            </View>
          </View>
        </View>

        {/* Action Grid */}
        <Text style={styles.sectionTitle}>Main Services</Text>
        <View style={styles.grid}>
          <QuickAction 
            icon={ShoppingBag} 
            title="Marketplace" 
            color="#2E7D32"
            onPress={() => navigation.navigate('Market')}
          />
          <QuickAction 
            icon={FileText} 
            title="Schemes" 
            color="#1565C0"
            onPress={() => navigation.navigate('Schemes')}
          />
          <QuickAction 
            icon={MessageSquare} 
            title="Assistant" 
            color="#6A1B9A"
            onPress={() => navigation.navigate('Assistant')}
          />
          <QuickAction 
            icon={LayoutGrid} 
            title="Inventory" 
            color="#E65100"
            onPress={() => {}}
          />
        </View>

        {/* Featured Section */}
        <View style={styles.featuredHeader}>
          <Text style={styles.sectionTitle}>Success Stories</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredScroll}>
          {[1, 2].map((item) => (
            <View key={item} style={styles.featuredCard}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=800' }} 
                style={styles.featuredImage}
              />
              <View style={styles.featuredContent}>
                <Text style={styles.featuredTitle}>Organic Farming: A New Era</Text>
                <Text style={styles.featuredSubtitle}>How farmers in Nashik doubled their yield.</Text>
                <TouchableOpacity style={styles.readMore}>
                  <Text style={styles.readMoreText}>Read Story</Text>
                  <ArrowRight color="#2E7D32" size={16} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* News Marquee */}
        <View style={styles.marqueeContainer}>
          <View style={styles.marqueeHeader}>
            <View style={styles.liveIndicator} />
            <Text style={styles.marqueeLabel}>LATEST UPDATES</Text>
          </View>
          <Text style={styles.marqueeText}>
            • Minimum Support Price (MSP) increased for wheat by 5% • New irrigation subsidy announced • Nashik Mandi prices remain stable today
          </Text>
        </View>

        {/* PM-Kisan Quick Links */}
        <Text style={styles.sectionTitle}>PM-Kisan Links</Text>
        <View style={styles.linksContainer}>
          <TouchableOpacity 
            style={styles.linkCard} 
            onPress={() => Linking.openURL('https://pmkisan.gov.in/homenew.aspx')}
          >
            <LayoutGrid color="#2E7D32" size={24} />
            <Text style={styles.linkText}>Check Beneficiary Status</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.linkCard} 
            onPress={() => Linking.openURL('https://pmkisan.gov.in/RegistrationFormNew.aspx')}
          >
            <FileText color="#2E7D32" size={24} />
            <Text style={styles.linkText}>New Registration</Text>
          </TouchableOpacity>
        </View>

        {/* About Us Section */}
        <View style={styles.aboutSection}>
          <Text style={styles.aboutTitle}>About Krushi Sarjana</Text>
          <Text style={styles.aboutText}>
            Connecting farmers and consumers directly through technology, ensuring fair prices and fresher produce for everyone.
          </Text>
          <TouchableOpacity style={styles.aboutButton}>
            <Text style={styles.aboutButtonText}>Learn More 🌱</Text>
          </TouchableOpacity>
        </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#154212',
  },
  dateText: {
    fontSize: 14,
    color: '#8D6E63',
    marginTop: 4,
  },
  coinBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E3E3DE',
  },
  coinIcon: {
    width: 20,
    height: 20,
    marginRight: 6,
  },
  coinText: {
    fontWeight: 'bold',
    color: '#FBC02D',
  },
  weatherCard: {
    margin: 24,
    marginTop: 0,
    padding: 24,
    backgroundColor: '#2E7D32',
    borderRadius: 24,
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  weatherInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cityName: {
    color: '#FFFFFFCC',
    fontSize: 14,
  },
  tempText: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: 'bold',
  },
  weatherDesc: {
    color: '#FFFFFF',
    fontSize: 16,
    marginTop: 4,
  },
  weatherStats: {
    flexDirection: 'row',
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#FFFFFF30',
    paddingTop: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  statText: {
    color: '#FFFFFF',
    marginLeft: 6,
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#154212',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  actionCard: {
    width: (width - 64) / 2,
    backgroundColor: '#FFFFFF',
    margin: 8,
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#154212',
  },
  featuredHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 24,
  },
  viewAll: {
    color: '#2E7D32',
    fontWeight: '600',
  },
  featuredScroll: {
    paddingLeft: 24,
    marginBottom: 24,
  },
  featuredCard: {
    width: width * 0.75,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginRight: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  featuredImage: {
    width: '100%',
    height: 150,
  },
  featuredContent: {
    padding: 16,
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#154212',
  },
  featuredSubtitle: {
    fontSize: 13,
    color: '#8D6E63',
    marginTop: 4,
    lineHeight: 18,
  },
  readMore: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  readMoreText: {
    color: '#2E7D32',
    fontWeight: 'bold',
    marginRight: 4,
    fontSize: 14,
  },
  marqueeContainer: {
    margin: 24,
    padding: 16,
    backgroundColor: '#FEF3F2',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FEE4E2',
    marginBottom: 100,
  },
  marqueeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  liveIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D12424',
    marginRight: 8,
  },
  marqueeLabel: {
    color: '#D12424',
    fontWeight: 'bold',
    fontSize: 10,
    letterSpacing: 1,
  },
  marqueeText: {
    color: '#B42318',
    fontSize: 14,
    fontWeight: '500',
  },
  linksContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F8E9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2E7D3220',
  },
  linkText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#154212',
    fontWeight: '600',
  },
  aboutSection: {
    padding: 24,
    backgroundColor: '#FFFFFF',
    marginBottom: 100,
  },
  aboutTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#154212',
    marginBottom: 12,
  },
  aboutText: {
    fontSize: 14,
    color: '#8D6E63',
    lineHeight: 22,
    marginBottom: 20,
  },
  aboutButton: {
    borderWidth: 2,
    borderColor: '#2E7D32',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  aboutButtonText: {
    color: '#2E7D32',
    fontWeight: 'bold',
    fontSize: 16,
  }
});
