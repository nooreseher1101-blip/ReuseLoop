import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function ItemDetailsScreen() {
  const router = useRouter();

  // Static demo item
  const item = {
    title: 'Winter Jacket',
    category: 'Clothes',
    offer: 'Exchange',
    status: 'Available',
    condition: 'Good Condition',
    description:
      'A warm and comfortable winter jacket. It is gently used and still in excellent wearable condition. Looking for someone who can exchange it for another useful item.',
    owner: 'Ayesha Khan',
    location: 'Lahore, Pakistan',
    posted: '2 days ago',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900',
  };

  const handleRequest = () => {
    Alert.alert(
      'Request Item',
      'Request functionality will be connected with the backend later.'
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Image Section */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: item.image }}
            style={styles.itemImage}
            resizeMode="cover"
          />

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={22} color="#183B2E" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.favoriteButton}>
            <Ionicons name="heart-outline" size={23} color="#183B2E" />
          </TouchableOpacity>

          <View style={styles.imageBadge}>
            <Text style={styles.imageBadgeText}>
              {item.category}
            </Text>
          </View>
        </View>

        {/* Main Details */}
        <View style={styles.detailsContainer}>
          <View style={styles.titleRow}>
            <View style={styles.titleContainer}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.postedText}>
                Posted {item.posted}
              </Text>
            </View>

            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>{item.status}</Text>
            </View>
          </View>

          {/* Offer and Condition */}
          <View style={styles.badgesRow}>
            <View style={styles.offerBadge}>
              <Ionicons
                name="swap-horizontal"
                size={16}
                color="#245B45"
              />
              <Text style={styles.offerText}>{item.offer}</Text>
            </View>

            <View style={styles.conditionBadge}>
              <Ionicons
                name="checkmark-circle-outline"
                size={16}
                color="#68756D"
              />
              <Text style={styles.conditionText}>
                {item.condition}
              </Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>
              {item.description}
            </Text>
          </View>

          {/* Owner Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Item Owner</Text>

            <View style={styles.ownerCard}>
              <View style={styles.ownerAvatar}>
                <Ionicons
                  name="person"
                  size={25}
                  color="#FFFFFF"
                />
              </View>

              <View style={styles.ownerInfo}>
                <Text style={styles.ownerName}>{item.owner}</Text>

                <View style={styles.locationRow}>
                  <Ionicons
                    name="location-outline"
                    size={14}
                    color="#829087"
                  />
                  <Text style={styles.locationText}>
                    {item.location}
                  </Text>
                </View>
              </View>

              <Ionicons
                name="chevron-forward"
                size={19}
                color="#829087"
              />
            </View>
          </View>

          {/* Request Button */}
          <TouchableOpacity
            style={styles.requestButton}
            activeOpacity={0.85}
            onPress={handleRequest}
          >
            <Ionicons
              name="hand-right-outline"
              size={19}
              color="#FFFFFF"
            />
            <Text style={styles.requestButtonText}>
              Request This Item
            </Text>
          </TouchableOpacity>

          <Text style={styles.footerText}>
            Give unused items a new life. 🌿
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
    paddingBottom: 25,
  },

  // Image
  imageContainer: {
    height: 300,
    position: 'relative',
    backgroundColor: '#E7EFE5',
  },

  itemImage: {
    width: '100%',
    height: '100%',
  },

  backButton: {
    position: 'absolute',
    top: 15,
    left: 18,
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  favoriteButton: {
    position: 'absolute',
    top: 15,
    right: 18,
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  imageBadge: {
    position: 'absolute',
    bottom: 15,
    left: 18,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },

  imageBadgeText: {
    color: '#245B45',
    fontSize: 12,
    fontWeight: '700',
  },

  // Details
  detailsContainer: {
    paddingHorizontal: 20,
    paddingTop: 23,
  },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  titleContainer: {
    flex: 1,
  },

  itemTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#183B2E',
  },

  postedText: {
    fontSize: 12,
    color: '#829087',
    marginTop: 5,
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D7EAD5',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    marginLeft: 8,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: '#245B45',
    marginRight: 6,
  },

  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#245B45',
  },

  // Badges
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 17,
    gap: 10,
  },

  offerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E7EFE5',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    gap: 6,
  },

  offerText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#245B45',
  },

  conditionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEEEE4',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    gap: 6,
  },

  conditionText: {
    fontSize: 11,
    color: '#68756D',
    fontWeight: '600',
  },

  // Sections
  section: {
    marginTop: 27,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#183B2E',
    marginBottom: 12,
  },

  description: {
    fontSize: 13,
    lineHeight: 22,
    color: '#68756D',
  },

  // Owner
  ownerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFDF6',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8E7DC',
    padding: 13,
  },

  ownerAvatar: {
    width: 46,
    height: 46,
    borderRadius: 25,
    backgroundColor: '#245B45',
    alignItems: 'center',
    justifyContent: 'center',
  },

  ownerInfo: {
    flex: 1,
    marginLeft: 12,
  },

  ownerName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#183B2E',
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },

  locationText: {
    fontSize: 11,
    color: '#829087',
    marginLeft: 4,
  },

  // Request Button
  requestButton: {
    height: 53,
    backgroundColor: '#245B45',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    gap: 10,
    elevation: 2,
  },

  requestButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  footerText: {
    textAlign: 'center',
    fontSize: 11,
    color: '#829087',
    marginTop: 20,
  },
});