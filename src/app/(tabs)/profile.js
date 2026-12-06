import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {

  // User information
  const [user, setUser] = useState({
    name: 'Noor e Seher',
    email: 'noor@example.com',
    location: 'Lahore, Pakistan',
    memberSince: 'December 2026',
  });

  // Edit form information
  const [editModalVisible, setEditModalVisible] = useState(false);

  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    location: user.location,
  });

  // Demo statistics
  const stats = [
    {
      icon: 'cube-outline',
      value: '5',
      label: 'Items Listed',
    },
    {
      icon: 'heart-outline',
      value: '3',
      label: 'Items Shared',
    },
    {
      icon: 'leaf-outline',
      value: '8',
      label: 'Items Reused',
    },
  ];

  // Generate initials from name
  const getInitials = (name) => {
    return name
      .trim()
      .split(' ')
      .filter(word => word.length > 0)
      .slice(0, 2)
      .map(word => word[0].toUpperCase())
      .join('');
  };

  // Open edit profile modal
  const handleEditProfile = () => {
    setFormData({
      name: user.name,
      email: user.email,
      location: user.location,
    });

    setEditModalVisible(true);
  };

  // Update form fields
  const handleChange = (field, value) => {
    setFormData(previous => ({
      ...previous,
      [field]: value,
    }));
  };

  // Save profile changes
  const handleSaveChanges = () => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const location = formData.location.trim();

    if (!name || !email || !location) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    setUser({
      ...user,
      name,
      email,
      location,
    });

    setEditModalVisible(false);

    Alert.alert('Profile Updated', 'Your profile has been updated successfully.');
  };

  // Logout
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Demo Mode',
              'Authentication will be connected later.'
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}

        <Text style={styles.heading}>
          My Profile
        </Text>

        <Text style={styles.subtitle}>
          Manage your account and personal details.
        </Text>

        {/* PROFILE CARD */}

        <View style={styles.profileCard}>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {getInitials(user.name)}
            </Text>
          </View>

          <Text style={styles.userName}>
            {user.name}
          </Text>

          <Text style={styles.userEmail}>
            {user.email}
          </Text>

          <View style={styles.locationRow}>
            <Ionicons
              name="location-outline"
              size={15}
              color="#899188"
            />

            <Text style={styles.locationText}>
              {user.location}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={handleEditProfile}
            activeOpacity={0.8}
          >
            <Ionicons
              name="create-outline"
              size={16}
              color="#FFFFFF"
            />

            <Text style={styles.editButtonText}>
              Edit Profile
            </Text>
          </TouchableOpacity>

        </View>

        {/* STATISTICS */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            My Reuse Impact
          </Text>
        </View>

        <View style={styles.statsContainer}>

          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>

              <View style={styles.statIcon}>
                <Ionicons
                  name={stat.icon}
                  size={21}
                  color="#245B45"
                />
              </View>

              <Text style={styles.statValue}>
                {stat.value}
              </Text>

              <Text style={styles.statLabel}>
                {stat.label}
              </Text>

            </View>
          ))}

        </View>

        {/* ACCOUNT INFORMATION */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Account Information
          </Text>
        </View>

        <View style={styles.infoCard}>

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name="person-outline" size={19} color="#245B45" />
            </View>

            <View style={styles.infoDetails}>
              <Text style={styles.infoLabel}>Full Name</Text>
              <Text style={styles.infoValue}>{user.name}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name="mail-outline" size={19} color="#245B45" />
            </View>

            <View style={styles.infoDetails}>
              <Text style={styles.infoLabel}>Email Address</Text>
              <Text style={styles.infoValue}>{user.email}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name="location-outline" size={19} color="#245B45" />
            </View>

            <View style={styles.infoDetails}>
              <Text style={styles.infoLabel}>Location</Text>
              <Text style={styles.infoValue}>{user.location}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name="calendar-outline" size={19} color="#245B45" />
            </View>

            <View style={styles.infoDetails}>
              <Text style={styles.infoLabel}>Member Since</Text>
              <Text style={styles.infoValue}>{user.memberSince}</Text>
            </View>
          </View>

        </View>

        {/* LOGOUT */}

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Ionicons
            name="log-out-outline"
            size={19}
            color="#BD5147"
          />

          <Text style={styles.logoutText}>
            Logout
          </Text>
        </TouchableOpacity>

        {/* FOOTER */}

        <Text style={styles.footerText}>
          ReuseLoop — Give Items a Second Life.
        </Text>

      </ScrollView>

      {/* EDIT PROFILE MODAL */}

      <Modal
        visible={editModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setEditModalVisible(false)}
      >

        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >

          <View style={styles.modalCard}>

            {/* MODAL HEADER */}

            <View style={styles.modalHeader}>

              <View>
                <Text style={styles.modalTitle}>
                  Edit Profile
                </Text>

                <Text style={styles.modalSubtitle}>
                  Update your personal information.
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => setEditModalVisible(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={23} color="#37443B" />
              </TouchableOpacity>

            </View>

            {/* NAME INPUT */}

            <Text style={styles.inputLabel}>
              Full Name
            </Text>

            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={19} color="#899188" />

              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                placeholderTextColor="#A0A69F"
                value={formData.name}
                onChangeText={(value) => handleChange('name', value)}
              />
            </View>

            {/* EMAIL INPUT */}

            <Text style={styles.inputLabel}>
              Email Address
            </Text>

            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={19} color="#899188" />

              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#A0A69F"
                value={formData.email}
                onChangeText={(value) => handleChange('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* LOCATION INPUT */}

            <Text style={styles.inputLabel}>
              Location
            </Text>

            <View style={styles.inputContainer}>
              <Ionicons name="location-outline" size={19} color="#899188" />

              <TextInput
                style={styles.input}
                placeholder="Enter your location"
                placeholderTextColor="#A0A69F"
                value={formData.location}
                onChangeText={(value) => handleChange('location', value)}
              />
            </View>

            {/* ACTION BUTTONS */}

            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSaveChanges}
              activeOpacity={0.8}
            >
              <Ionicons name="checkmark-circle-outline" size={19} color="#FFFFFF" />

              <Text style={styles.saveButtonText}>
                Save Changes
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setEditModalVisible(false)}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelButtonText}>
                Cancel
              </Text>
            </TouchableOpacity>

          </View>

        </KeyboardAvoidingView>

      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#F7F5EA',
  },

  container: {
    flex: 1,
    backgroundColor: '#F7F5EA',
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 30,
  },

  // HEADER

  heading: {
    fontSize: 27,
    fontWeight: '800',
    color: '#183B2E',
  },

  subtitle: {
    fontSize: 14,
    color: '#7B847B',
    marginTop: 6,
    marginBottom: 22,
  },

  // PROFILE CARD

  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EDF0E9',
  },

  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#E7EFE5',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#A8C5AE',
  },

  avatarText: {
    fontSize: 27,
    fontWeight: '800',
    color: '#245B45',
  },

  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#183B2E',
    marginTop: 13,
  },

  userEmail: {
    fontSize: 12,
    color: '#899188',
    marginTop: 5,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 9,
  },

  locationText: {
    fontSize: 12,
    color: '#899188',
  },

  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: '#245B45',
    paddingHorizontal: 23,
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 18,
  },

  editButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // SECTION HEADINGS

  sectionHeader: {
    marginTop: 25,
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#183B2E',
  },

  // STATISTICS

  statsContainer: {
    flexDirection: 'row',
    gap: 9,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 15,
    paddingHorizontal: 5,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EDF0E9',
  },

  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E7EFE5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#245B45',
    marginTop: 9,
  },

  statLabel: {
    fontSize: 10,
    color: '#899188',
    marginTop: 4,
    textAlign: 'center',
  },

  // ACCOUNT INFORMATION

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#EDF0E9',
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },

  infoIcon: {
    width: 39,
    height: 39,
    borderRadius: 11,
    backgroundColor: '#E7EFE5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoDetails: {
    flex: 1,
    marginLeft: 12,
  },

  infoLabel: {
    fontSize: 10,
    color: '#899188',
  },

  infoValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#183B2E',
    marginTop: 4,
  },

  divider: {
    height: 1,
    backgroundColor: '#EDF0E9',
  },

  // LOGOUT

  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    backgroundColor: '#FCE8E5',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 25,
  },

  logoutText: {
    color: '#BD5147',
    fontSize: 13,
    fontWeight: '700',
  },

  // FOOTER

  footerText: {
    textAlign: 'center',
    color: '#92998F',
    fontSize: 11,
    marginTop: 22,
  },

  // EDIT PROFILE MODAL

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  modalCard: {
    backgroundColor: '#F7F5EA',
    borderRadius: 20,
    padding: 22,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 22,
  },

  modalTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: '#183B2E',
  },

  modalSubtitle: {
    fontSize: 12,
    color: '#899188',
    marginTop: 5,
  },

  closeButton: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: '#E7EFE5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#37443B',
    marginBottom: 8,
    marginTop: 13,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E8DF',
    paddingHorizontal: 13,
  },

  input: {
    flex: 1,
    height: 48,
    marginLeft: 10,
    fontSize: 13,
    color: '#183B2E',
  },

  saveButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#245B45',
    paddingVertical: 14,
    borderRadius: 11,
    marginTop: 25,
  },

  saveButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  cancelButton: {
    alignItems: 'center',
    paddingVertical: 13,
    marginTop: 5,
  },

  cancelButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#899188',
  },

});