import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CustomButton from '../componets/CustomButton';
import Colors from '../Controlers/Colors';
import { authService } from '../services/supabase';

const ProfileScreen = ({ navigation }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const { user, error } = await authService.getCurrentUser();
      if (error) {
        console.error('Error loading user:', error);
      } else {
        setUser(user);
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', onPress: performLogout },
      ]
    );
  };

  const performLogout = async () => {
    setLoading(true);
    try {
      const { error } = await authService.signOut();
      if (error) {
        Alert.alert('Error', error.message);
      }
      // Navigation will be handled by AuthContext
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
      console.error('Logout error:', error);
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
        <Text style={styles.title}>Profile</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          {/* Profile Avatar */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Icon name="account-circle" size={120} color={Colors.white} />
            </View>
          </View>

          {/* User Info */}
          <View style={styles.userInfo}>
            <Text style={styles.userName}>
              {user?.user_metadata?.full_name || 'User'}
            </Text>
            <Text style={styles.userEmail}>{user?.email || 'No email'}</Text>
            <Text style={styles.joinDate}>
              Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'Unknown'}
            </Text>
          </View>

          {/* Stats Cards */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Icon name="create" size={30} color={Colors.primary} />
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statLabel}>Content Generated</Text>
            </View>
            <View style={styles.statCard}>
              <Icon name="favorite" size={30} color={Colors.primary} />
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statLabel}>Favorites</Text>
            </View>
          </View>

          {/* Menu Options */}
          <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.menuItem}>
              <Icon name="history" size={24} color={Colors.primary} />
              <Text style={styles.menuText}>Generation History</Text>
              <Icon name="chevron-right" size={24} color={Colors.gray400} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Icon name="settings" size={24} color={Colors.primary} />
              <Text style={styles.menuText}>Settings</Text>
              <Icon name="chevron-right" size={24} color={Colors.gray400} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Icon name="help-outline" size={24} color={Colors.primary} />
              <Text style={styles.menuText}>Help & Support</Text>
              <Icon name="chevron-right" size={24} color={Colors.gray400} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Icon name="info-outline" size={24} color={Colors.primary} />
              <Text style={styles.menuText}>About</Text>
              <Icon name="chevron-right" size={24} color={Colors.gray400} />
            </TouchableOpacity>
          </View>

          {/* Logout Button */}
          <CustomButton
            title="Logout"
            onPress={handleLogout}
            loading={loading}
            variant="outline"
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
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    backgroundColor: Colors.secondary,
    borderRadius: 60,
    padding: 10,
  },
  userInfo: {
    alignItems: 'center',
    marginBottom: 30,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: Colors.white,
    opacity: 0.8,
    marginBottom: 5,
  },
  joinDate: {
    fontSize: 14,
    color: Colors.white,
    opacity: 0.6,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.secondaryText,
    marginVertical: 5,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.gray600,
    textAlign: 'center',
  },
  menuContainer: {
    backgroundColor: Colors.white,
    borderRadius: 15,
    marginBottom: 30,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray200,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: Colors.secondaryText,
    marginLeft: 15,
  },
});

export default ProfileScreen;
