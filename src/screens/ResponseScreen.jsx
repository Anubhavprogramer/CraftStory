import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Clipboard,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CustomButton from '../componets/CustomButton';
import Colors from '../Controlers/Colors';

const ResponseScreen = ({ navigation, route }) => {
  const { response } = route.params || {};
  const { title, description, hashtags } = response || {};

  const copyToClipboard = (text, type) => {
    Clipboard.setString(text);
    Alert.alert('Copied!', `${type} copied to clipboard`);
  };

  const copyAll = () => {
    const allContent = `${title}\n\n${description}\n\n${hashtags}`;
    Clipboard.setString(allContent);
    Alert.alert('Copied!', 'All content copied to clipboard');
  };

  const shareContent = () => {
    // Implement sharing functionality
    Alert.alert('Share', 'Sharing functionality to be implemented');
  };

  if (!response) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Icon name="error-outline" size={60} color={Colors.error} />
          <Text style={styles.errorText}>No content to display</Text>
          <CustomButton
            title="Go Back"
            onPress={() => navigation.goBack()}
            variant="outline"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.title}>Generated Content</Text>
        <TouchableOpacity onPress={shareContent} style={styles.shareButton}>
          <Icon name="share" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Title Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Title</Text>
              <TouchableOpacity
                onPress={() => copyToClipboard(title, 'Title')}
                style={styles.copyButton}>
                <Icon name="content-copy" size={20} color={Colors.primary} />
              </TouchableOpacity>
            </View>
            <View style={styles.contentCard}>
              <Text style={styles.contentText}>{title}</Text>
            </View>
          </View>

          {/* Description Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Description</Text>
              <TouchableOpacity
                onPress={() => copyToClipboard(description, 'Description')}
                style={styles.copyButton}>
                <Icon name="content-copy" size={20} color={Colors.primary} />
              </TouchableOpacity>
            </View>
            <View style={styles.contentCard}>
              <Text style={styles.contentText}>{description}</Text>
            </View>
          </View>

          {/* Hashtags Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Hashtags</Text>
              <TouchableOpacity
                onPress={() => copyToClipboard(hashtags, 'Hashtags')}
                style={styles.copyButton}>
                <Icon name="content-copy" size={20} color={Colors.primary} />
              </TouchableOpacity>
            </View>
            <View style={styles.contentCard}>
              <Text style={styles.hashtagText}>{hashtags}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <CustomButton
              title="Copy All"
              onPress={copyAll}
              variant="outline"
            />
            <CustomButton
              title="Generate New"
              onPress={() => navigation.navigate('Home')}
            />
          </View>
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
  shareButton: {
    padding: 5,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  content: {
    paddingTop: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.white,
  },
  copyButton: {
    backgroundColor: Colors.white,
    padding: 8,
    borderRadius: 8,
  },
  contentCard: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 15,
  },
  contentText: {
    fontSize: 16,
    color: Colors.secondaryText,
    lineHeight: 24,
  },
  hashtagText: {
    fontSize: 16,
    color: Colors.primary,
    lineHeight: 24,
    fontWeight: '500',
  },
  actionButtons: {
    marginTop: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  errorText: {
    fontSize: 18,
    color: Colors.white,
    textAlign: 'center',
    marginVertical: 20,
  },
});

export default ResponseScreen;
