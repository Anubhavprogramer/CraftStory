import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Colors from '../Controlers/Colors';

const HomeScreen = ({ navigation }) => {
  const navigateToProfile = () => {
    navigation.navigate('Profile');
  };

  const navigateToImageInput = () => {
    navigation.navigate('ImageInput');
  };

  const navigateToKeywordInput = () => {
    navigation.navigate('KeywordInput');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appName}>CraftStory</Text>
          <TouchableOpacity onPress={navigateToProfile} style={styles.profileButton}>
            <Icon name="account-circle" size={32} color={Colors.white} />
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          {/* Upload Option */}
          <TouchableOpacity style={styles.optionCard} onPress={navigateToImageInput}>
            <View style={styles.iconContainer}>
              <Icon name="camera-alt" size={80} color={Colors.gray400} />
            </View>
            <Text style={styles.optionTitle}>Upload a photo or video of your craft</Text>
            <View style={styles.optionButton}>
              <Text style={styles.optionButtonText}>Upload</Text>
            </View>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Text Input Option */}
          <TouchableOpacity style={styles.optionCard} onPress={navigateToKeywordInput}>
            <View style={styles.iconContainer}>
              <Icon name="description" size={80} color={Colors.gray400} />
            </View>
            <Text style={styles.optionTitle}>Tell us about your craft in a few simple details</Text>
            <View style={styles.optionButton}>
              <Text style={styles.optionButtonText}>Enter the details</Text>
            </View>
          </TouchableOpacity>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
  },
  profileButton: {
    padding: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  optionCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    marginBottom: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  iconContainer: {
    marginBottom: 20,
  },
  optionTitle: {
    fontSize: 16,
    textAlign: 'center',
    color: Colors.secondaryText,
    marginBottom: 30,
    lineHeight: 22,
  },
  optionButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 10,
  },
  optionButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.white,
  },
  dividerText: {
    color: Colors.white,
    fontSize: 16,
    marginHorizontal: 20,
  },
});

export default HomeScreen;
