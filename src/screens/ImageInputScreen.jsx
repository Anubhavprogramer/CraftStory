import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CustomInput from '../componets/CustomInput';
import CustomButton from '../componets/CustomButton';
import Colors from '../Controlers/Colors';
import { aiService } from '../services/supabase';

const ImageInputScreen = ({ navigation }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const selectImage = () => {
    Alert.alert(
      'Select Image',
      'Choose an option',
      [
        { text: 'Camera', onPress: openCamera },
        { text: 'Gallery', onPress: openGallery },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const openCamera = () => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
      includeBase64: true,
    };

    launchCamera(options, (response) => {
      if (response.assets && response.assets[0]) {
        setSelectedImage(response.assets[0]);
      }
    });
  };

  const openGallery = () => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
      includeBase64: true,
    };

    launchImageLibrary(options, (response) => {
      if (response.assets && response.assets[0]) {
        setSelectedImage(response.assets[0]);
      }
    });
  };

  const handleGenerate = async () => {
    if (!selectedImage) {
      Alert.alert('Error', 'Please select an image first');
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await aiService.generateFromImage(
        selectedImage.base64,
        description
      );

      if (error) {
        Alert.alert('Error', error.message || 'Failed to generate content');
      } else {
        navigation.navigate('Response', { response: data });
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
      console.error('Generation error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}>
            <Icon name="arrow-back" size={24} color={Colors.white} />
          </TouchableOpacity>
          <Text style={styles.title}>Upload Your Craft</Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.content}>
          <TouchableOpacity style={styles.imageContainer} onPress={selectImage}>
            {selectedImage ? (
              <Image source={{ uri: selectedImage.uri }} style={styles.image} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Icon name="add-a-photo" size={60} color={Colors.gray400} />
                <Text style={styles.imagePlaceholderText}>
                  Tap to select an image
                </Text>
              </View>
            )}
          </TouchableOpacity>

          <CustomInput
            label="Description (Optional)"
            placeholder="Tell us more about your craft..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            height={120}
          />

          <CustomButton
            title="Generate Content"
            onPress={handleGenerate}
            loading={loading}
            disabled={!selectedImage}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    padding: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.white,
  },
  placeholder: {
    width: 34,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  imageContainer: {
    backgroundColor: Colors.white,
    borderRadius: 15,
    marginBottom: 30,
    overflow: 'hidden',
    aspectRatio: 1,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  imagePlaceholderText: {
    color: Colors.gray400,
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
  },
});

export default ImageInputScreen;
