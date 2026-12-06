import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function AddItemScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Books');
  const [condition, setCondition] = useState('Good');
  const [offerType, setOfferType] = useState('Donate for Free');
  const [image, setImage] = useState(null);

  const categories = [
    'Books', 'Clothes', 'Electronics',
    'Furniture', 'Home', 'Others',
  ];

  const conditions = ['New', 'Like New', 'Good', 'Fair'];

  const offerTypes = ['Donate for Free', 'Exchange'];

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission Required',
        'Please allow gallery access to select an item photo.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert(
        'Missing Information',
        'Please enter the item title and description.'
      );
      return;
    }

    Alert.alert(
      'Listing Preview',
      'Your item details have been entered successfully! Database submission will be added later.'
    );
  };

  const renderOptions = (options, selected, setSelected) => (
    <View style={styles.optionsContainer}>
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          style={[
            styles.option,
            selected === option && styles.selectedOption,
          ]}
          onPress={() => setSelected(option)}
        >
          <Text
            style={[
              styles.optionText,
              selected === option && styles.selectedOptionText,
            ]}
          >
            {option}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Add an Item</Text>
        <Text style={styles.subtitle}>
          Give your unused items a new home.
        </Text>

        <Text style={styles.label}>Item Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Winter Jacket"
          placeholderTextColor="#9A9F96"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Description *</Text>
        <TextInput
          style={[styles.input, styles.descriptionInput]}
          placeholder="Describe your item..."
          placeholderTextColor="#9A9F96"
          multiline
          textAlignVertical="top"
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.label}>Category</Text>
        {renderOptions(categories, category, setCategory)}

        <Text style={styles.label}>Item Condition</Text>
        {renderOptions(conditions, condition, setCondition)}

        <Text style={styles.label}>Offer Type</Text>
        {renderOptions(offerTypes, offerType, setOfferType)}

        <Text style={styles.label}>Item Photo</Text>

        <TouchableOpacity
          style={styles.photoBox}
          onPress={pickImage}
        >
          {image ? (
            <Image source={{ uri: image }} style={styles.selectedImage} />
          ) : (
            <>
              <Ionicons
                name="camera-outline"
                size={32}
                color="#245B45"
              />
              <Text style={styles.photoTitle}>Add Item Photo</Text>
              <Text style={styles.photoSubtitle}>
                Choose a picture from your gallery
              </Text>
            </>
          )}
        </TouchableOpacity>

        {image && (
          <TouchableOpacity
            style={styles.removePhoto}
            onPress={() => setImage(null)}
          >
            <Ionicons name="trash-outline" size={16} color="#C65D52" />
            <Text style={styles.removePhotoText}>Remove Photo</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
        >
          <Ionicons
            name="add-circle-outline"
            size={20}
            color="#FFFFFF"
          />
          <Text style={styles.submitText}>Submit Listing</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Share something useful. Make a difference.
        </Text>
      </ScrollView>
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
  heading: {
    fontSize: 27,
    fontWeight: '800',
    color: '#183B2E',
  },
  subtitle: {
    fontSize: 14,
    color: '#7B847B',
    marginTop: 6,
    marginBottom: 25,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#183B2E',
    marginBottom: 10,
    marginTop: 18,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E8DF',
    borderRadius: 13,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 14,
    color: '#37443B',
  },
  descriptionInput: {
    height: 110,
    paddingTop: 14,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  option: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#DCE3D8',
    backgroundColor: '#FFFFFF',
  },
  selectedOption: {
    backgroundColor: '#245B45',
    borderColor: '#245B45',
  },
  optionText: {
    fontSize: 12,
    color: '#536157',
    fontWeight: '600',
  },
  selectedOptionText: {
    color: '#FFFFFF',
  },
  photoBox: {
    height: 160,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#A8C5AE',
    borderRadius: 15,
    backgroundColor: '#E7EFE5',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  selectedImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  photoTitle: {
    color: '#245B45',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 8,
  },
  photoSubtitle: {
    color: '#89958A',
    fontSize: 11,
    marginTop: 5,
  },
  removePhoto: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    gap: 5,
    marginTop: 10,
  },
  removePhotoText: {
    color: '#C65D52',
    fontSize: 12,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#245B45',
    borderRadius: 13,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 28,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  footerText: {
    textAlign: 'center',
    color: '#92998F',
    fontSize: 11,
    marginTop: 18,
  },
});