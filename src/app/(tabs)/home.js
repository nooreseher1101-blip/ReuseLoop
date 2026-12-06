import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const categories = ['All', 'Books', 'Clothes', 'Electronics', 'Furniture'];

const items = [
  {
    id: 1,
    title: 'Books',
    category: 'Books',
    offer: 'Free',
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600',
  },
  {
    id: 2,
    title: 'Winter Jacket',
    category: 'Clothes',
    offer: 'Exchange',
    status: 'Reserved',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600',
  },
  {
    id: 3,
    title: 'Backpack',
    category: 'Clothes',
    offer: 'Free',
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
  },
  {
    id: 4,
    title: 'Water Bottle',
    category: 'Home',
    offer: 'Free',
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
  },
];

export default function HomeScreen() {
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.brandContainer}>
            <Text style={styles.logo}>♻</Text>
            <Text style={styles.brand}>ReuseLoop</Text>
          </View>

          <TouchableOpacity style={styles.profileButton}>
            <Text style={styles.profileIcon}>♟</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search for items..."
            placeholderTextColor="#858B80"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category &&
                  styles.activeCategory,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category &&
                    styles.activeCategoryText,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Available Items */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Discover Items</Text>
          <Text style={styles.itemCount}>
            {filteredItems.length} items
          </Text>
        </View>

        {/* Item Grid */}
        <View style={styles.itemsGrid}>
          {filteredItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.itemCard}
              activeOpacity={0.9}
              onPress={() => router.push('/item-details')}
            >
              <View style={styles.imageContainer}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.itemImage}
                  resizeMode="cover"
                />

                <TouchableOpacity style={styles.favoriteButton}>
                  <Text style={styles.favoriteIcon}>♡</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.itemDetails}>
                <Text style={styles.itemTitle} numberOfLines={1}>
                  {item.title}
                </Text>

                <View style={styles.itemBottomRow}>
                  <Text style={styles.offerText}>
                    {item.offer}
                  </Text>

                  <View
                    style={[
                      styles.statusBadge,
                      item.status === 'Reserved'
                        ? styles.reservedBadge
                        : styles.availableBadge,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        item.status === 'Reserved'
                          ? styles.reservedText
                          : styles.availableText,
                      ]}
                    >
                      {item.status}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>⌕</Text>
            <Text style={styles.emptyTitle}>No items found</Text>
            <Text style={styles.emptySubtitle}>
              Try searching for something else.
            </Text>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Give items a second life. 🌿
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5EA',
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 25,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logo: {
    fontSize: 29,
    color: '#245B45',
    marginRight: 9,
  },

  brand: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#183B2E',
    letterSpacing: -0.6,
  },

  profileButton: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: '#245B45',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },

  // Search
  searchContainer: {
    height: 48,
    backgroundColor: '#EEEEE4',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 20,
  },

  searchIcon: {
    fontSize: 25,
    color: '#68756D',
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#183B2E',
  },

  // Categories
  categoryContainer: {
    gap: 9,
    paddingBottom: 20,
  },

  categoryButton: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: '#EEEEE4',
  },

  activeCategory: {
    backgroundColor: '#245B45',
  },

  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#37443B',
  },

  activeCategoryText: {
    color: '#FFFFFF',
  },

  // Section Header
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#183B2E',
  },

  itemCount: {
    fontSize: 11,
    color: '#68756D',
  },

  // Item Cards
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 15,
  },

  itemCard: {
    width: '48.5%',
    backgroundColor: '#FFFDF6',
    borderRadius: 13,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E8E7DC',
  },

  imageContainer: {
    height: 125,
    position: 'relative',
    backgroundColor: '#E7EFE5',
  },

  itemImage: {
    width: '100%',
    height: '100%',
  },

  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 27,
    height: 27,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  favoriteIcon: {
    fontSize: 21,
    color: '#183B2E',
    marginTop: -2,
  },

  itemDetails: {
    paddingHorizontal: 9,
    paddingTop: 9,
    paddingBottom: 10,
  },

  itemTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#183B2E',
    marginBottom: 8,
  },

  itemBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  offerText: {
    fontSize: 11,
    color: '#37443B',
    fontWeight: '500',
  },

  statusBadge: {
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 9,
  },

  availableBadge: {
    backgroundColor: '#D7EAD5',
  },

  reservedBadge: {
    backgroundColor: '#F8E5C9',
  },

  statusText: {
    fontSize: 9,
    fontWeight: '700',
  },

  availableText: {
    color: '#245B45',
  },

  reservedText: {
    color: '#B66B20',
  },

  // Empty State
  emptyState: {
    alignItems: 'center',
    paddingVertical: 55,
  },

  emptyIcon: {
    fontSize: 45,
    color: '#829087',
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#183B2E',
    marginTop: 10,
  },

  emptySubtitle: {
    fontSize: 12,
    color: '#68756D',
    marginTop: 5,
  },

  // Footer
  footer: {
    alignItems: 'center',
    marginTop: 25,
    paddingVertical: 10,
  },

  footerText: {
    fontSize: 11,
    color: '#829087',
  },
});