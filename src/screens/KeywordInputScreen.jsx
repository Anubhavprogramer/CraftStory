import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CustomInput from '../componets/CustomInput';
import CustomButton from '../componets/CustomButton';
import Colors from '../Controlers/Colors';
import { aiService } from '../services/supabase';

const KeywordInputScreen = ({ navigation }) => {
  const [keywords, setKeywords] = useState('');
  const [artType, setArtType] = useState('');
  const [theme, setTheme] = useState('');
  const [materials, setMaterials] = useState('');
  const [colors, setColors] = useState('');
  const [inspiration, setInspiration] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!keywords.trim()) {
      Alert.alert('Error', 'Please enter at least some keywords');
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await aiService.generateFromKeywords(
        keywords,
        artType,
        theme,
        materials,
        colors,
        inspiration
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
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.title}>Describe Your Craft</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <CustomInput
            label="Keywords *"
            placeholder="e.g., handmade, pottery, ceramic..."
            value={keywords}
            onChangeText={setKeywords}
            multiline
            numberOfLines={2}
            height={80}
          />

          <CustomInput
            label="Art Type"
            placeholder="e.g., Pottery, Painting, Sculpture..."
            value={artType}
            onChangeText={setArtType}
          />

          <CustomInput
            label="Theme"
            placeholder="e.g., Nature, Abstract, Modern..."
            value={theme}
            onChangeText={setTheme}
          />

          <CustomInput
            label="Materials Used"
            placeholder="e.g., Clay, Acrylic paint, Wood..."
            value={materials}
            onChangeText={setMaterials}
          />

          <CustomInput
            label="Colors"
            placeholder="e.g., Blue, Earth tones, Bright colors..."
            value={colors}
            onChangeText={setColors}
          />

          <CustomInput
            label="Inspiration"
            placeholder="What inspired you to create this?"
            value={inspiration}
            onChangeText={setInspiration}
            multiline
            numberOfLines={3}
            height={100}
          />

          <CustomButton
            title="Generate Content"
            onPress={handleGenerate}
            loading={loading}
            disabled={!keywords.trim()}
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
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  content: {
    paddingTop: 20,
  },
});

export default KeywordInputScreen;
