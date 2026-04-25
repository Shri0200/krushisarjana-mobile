import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
  Platform
} from 'react-native';
import { ExternalLink, ChevronRight, Info } from 'lucide-react-native';

const SCHEMES = [
  {
    name: "PM-KUSUM",
    description: "Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan (PM-KUSUM) aims to promote solar energy among farmers.",
    url: "https://pmkusum.mnre.gov.in/#/landing",
    color: '#E65100'
  },
  {
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    description: "A crop insurance scheme providing financial support to farmers in case of crop failure due to natural calamities.",
    url: "https://pmfby.gov.in/",
    color: '#1565C0'
  },
  {
    name: "PM-Kisan Samman Nidhi",
    description: "A direct income support scheme that provides ₹6,000 per year to small and marginal farmers.",
    url: "https://pmkisan.gov.in/",
    color: '#2E7D32'
  },
  {
    name: "Government Schemes Factsheet",
    description: "Official factsheet providing details on various agricultural schemes and policies.",
    url: "https://pib.gov.in/FactsheetDetails.aspx?Id=148600&reg=3&lang=1",
    color: '#6A1B9A'
  },
  {
    name: "Agri Infrastructure Fund",
    description: "A central government initiative providing financial support for developing agricultural infrastructure.",
    url: "https://agriinfra.dac.gov.in/Home",
    color: '#FBC02D'
  },
  {
    name: "Pandit Deendayal Upadhyay Unnat Krishi Shiksha Yojana",
    description: "An initiative by ICAR to provide agricultural education and skill development for rural youth and farmers.",
    url: "https://pdduuksy.icar.gov.in/",
    color: '#00838F'
  }
];

export default function SchemesScreen({ navigation }) {
  const openUrl = (url) => {
    Linking.openURL(url).catch((err) => console.error("An error occurred", err));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Govt. Schemes</Text>
        <Text style={styles.headerSubtitle}>Official programs for your benefit</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {SCHEMES.map((scheme, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.card}
            onPress={() => openUrl(scheme.url)}
            activeOpacity={0.7}
          >
            <View style={[styles.colorBar, { backgroundColor: scheme.color }]} />
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <Text style={styles.schemeName}>{scheme.name}</Text>
                <ExternalLink color="#8D6E63" size={18} />
              </View>
              <Text style={styles.description}>{scheme.description}</Text>
              <View style={styles.footer}>
                <View style={styles.applyContainer}>
                  <Text style={[styles.applyText, { color: scheme.color }]}>Apply Now</Text>
                  <ChevronRight color={scheme.color} size={16} />
                </View>
                <TouchableOpacity style={styles.infoButton}>
                  <Info color="#8D6E63" size={16} />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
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
    paddingTop: Platform.OS === 'android' ? 40 : 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#154212',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8D6E63',
    marginTop: 4,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  colorBar: {
    width: 6,
    height: '100%',
  },
  cardContent: {
    flex: 1,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  schemeName: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#154212',
    marginRight: 12,
  },
  description: {
    fontSize: 14,
    color: '#5D4037',
    lineHeight: 20,
    marginBottom: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 12,
  },
  applyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  applyText: {
    fontWeight: 'bold',
    fontSize: 14,
    marginRight: 4,
  },
  infoButton: {
    padding: 4,
  }
});
