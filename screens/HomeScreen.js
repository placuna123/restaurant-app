import React, { useState } from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const featuredItems = [
  {
    name: 'Truffle Pasta',
    description: 'Fresh fettuccine with truffle cream sauce and parmesan.',
    price: '$18',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Grilled Salmon',
    description: 'Citrus glazed salmon with roasted vegetables.',
    price: '$24',
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Garden Pizza',
    description: 'Stone-baked pizza topped with basil, tomato, and mozzarella.',
    price: '$16',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  },
];

export default function HomeScreen() {
  const [searchText, setSearchText] = useState('');

  const handleReservation = () => {
    Alert.alert(
      'Reservation Request',
      'Thanks for your interest. Our team will confirm your table shortly.'
    );
  };

  const handleMenuPress = () => {
    Alert.alert('Featured Menu', 'Our chef specials are available all day.');
  };

  const handleContactPress = () => {
    Alert.alert('Contact Us', 'Call us at (555) 123-4567 for orders and reservations.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Text style={styles.brandTag}>Downtown Dining Experience</Text>
          <Text style={styles.restaurantName}>Lacuna Bistro</Text>
          <Text style={styles.heroDescription}>
            Seasonal dishes, warm hospitality, and a relaxed atmosphere in the heart of the city.
          </Text>

          <View style={styles.hoursRow}>
            <View style={styles.infoChip}>
              <Text style={styles.infoLabel}>Open Today</Text>
              <Text style={styles.infoValue}>10:00 AM - 10:00 PM</Text>
            </View>
            <View style={styles.infoChip}>
              <Text style={styles.infoLabel}>Location</Text>
              <Text style={styles.infoValue}>125 Market Street</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Find your favorite meal</Text>
          <TextInput
            placeholder="Search dishes or drinks"
            placeholderTextColor="#8C7B6A"
            style={styles.searchInput}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Menu</Text>
            <Text style={styles.sectionSubtitle}>Chef picks for today</Text>
          </View>

          {featuredItems.map((item) => (
            <View key={item.name} style={styles.menuCard}>
              <Image source={{ uri: item.image }} style={styles.menuImage} />
              <View style={styles.menuText}>
                <Text style={styles.menuName}>{item.name}</Text>
                <Text style={styles.menuDescription}>{item.description}</Text>
              </View>
              <Text style={styles.menuPrice}>{item.price}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Visit Us</Text>
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Opening Hours</Text>
              <Text style={styles.detailText}>Mon - Sun | 10:00 AM - 10:00 PM</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Contact</Text>
              <Text style={styles.detailText}>(555) 123-4567 | hello@lacunabistro.com</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Address</Text>
              <Text style={styles.detailText}>125 Market Street, Riverfront District</Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleReservation}>
            <Text style={styles.primaryButtonText}>Reserve Table</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleMenuPress}>
            <Text style={styles.secondaryButtonText}>View Specials</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tertiaryButton} onPress={handleContactPress}>
            <Text style={styles.tertiaryButtonText}>Contact Us</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6EFE6',
  },
  content: {
    padding: 20,
    paddingBottom: 32,
    gap: 20,
  },
  heroCard: {
    backgroundColor: '#7A3E2B',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#2E1A12',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  brandTag: {
    color: '#F8D8A8',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  restaurantName: {
    color: '#FFF8F1',
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 10,
  },
  heroDescription: {
    color: '#F4E3D3',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 18,
  },
  hoursRow: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
  },
  infoChip: {
    flex: 1,
    minWidth: 140,
    backgroundColor: '#9A5A44',
    borderRadius: 16,
    padding: 14,
  },
  infoLabel: {
    color: '#F8D8A8',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  infoValue: {
    color: '#FFF8F1',
    fontSize: 15,
    fontWeight: '600',
  },
  section: {
    gap: 14,
  },
  sectionHeader: {
    gap: 4,
  },
  sectionTitle: {
    color: '#2F241F',
    fontSize: 22,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: '#7B685A',
    fontSize: 14,
  },
  searchInput: {
    backgroundColor: '#FFF8F1',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0C9B3',
    color: '#2F241F',
    fontSize: 15,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  menuCard: {
    backgroundColor: '#FFF8F1',
    borderRadius: 18,
    padding: 18,
    gap: 14,
    borderWidth: 1,
    borderColor: '#E7D7C7',
  },
  menuImage: {
    width: '100%',
    height: 180,
    borderRadius: 14,
  },
  menuText: {
    gap: 6,
  },
  menuName: {
    color: '#2F241F',
    fontSize: 18,
    fontWeight: '700',
  },
  menuDescription: {
    color: '#6F5E52',
    fontSize: 14,
    lineHeight: 21,
  },
  menuPrice: {
    color: '#7A3E2B',
    fontSize: 18,
    fontWeight: '800',
  },
  detailsCard: {
    backgroundColor: '#FFF8F1',
    borderRadius: 18,
    padding: 18,
    gap: 14,
    borderWidth: 1,
    borderColor: '#E7D7C7',
  },
  detailRow: {
    gap: 4,
  },
  detailLabel: {
    color: '#7A3E2B',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  detailText: {
    color: '#3A2E28',
    fontSize: 15,
    lineHeight: 22,
  },
  buttonRow: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#7A3E2B',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFF8F1',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#E8C9A8',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#533328',
    fontSize: 16,
    fontWeight: '700',
  },
  tertiaryButton: {
    backgroundColor: '#FFF8F1',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D3B69D',
  },
  tertiaryButtonText: {
    color: '#7A3E2B',
    fontSize: 16,
    fontWeight: '700',
  },
});
