import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Colors from '../../Controlers/Colors';
import Variables from '../../Controlers/Variables';

const OnboardingScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CraftStory</Text>
      <Text style={styles.subtitle}>Your Craft. Your Story. Shared with the World.</Text>
      
      <View style={styles.textBlock}>
        <Text style={styles.bodyText}>
          Empower your handmade creations with AI–generated stories, captions, and audio — reach buyers everywhere, effortlessly.
        </Text>
      </View>
      
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryBackground, // This is an approximate color
    alignItems: 'center',
    paddingHorizontal: 30,
    justifyContent: 'space-between',
    paddingVertical: 100,
  },
  title: {
    color: 'white',
    fontSize: Variables.FONT_SIZE_TITLE, // 48
    fontWeight: 'bold',
    fontFamily: 'serif', // You'd need to use a custom font to get this exact look
  },
  subtitle: {
    color: 'white',
    fontSize: Variables.FONT_SIZE_SUBTITLE, // 18
    fontFamily: 'serif',
    marginTop: 5,
  },
  textBlock: {
    // This view helps to center the body text
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bodyText: {
    color: 'white',
    fontSize: Variables.FONT_SIZE_BODY, // 14
    textAlign: 'center',
    lineHeight: 36,
  },
  button: {
    backgroundColor: Colors.buttonBackground, // An approximation of the button color
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: Variables.CORNER_RADIUS, // 10
  },
  buttonText: {
    color: Colors.primaryText,
    fontSize: Variables.FONT_SIZE_BUTTON,
  },
});

export default OnboardingScreen;