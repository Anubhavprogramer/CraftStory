import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Colors from '../Controlers/Colors';
import Variables from '../Controlers/Variables';

const CustomButton = ({ title, onPress }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.buttonBackground,
    paddingVertical: Variables.PADDING,
    paddingHorizontal: Variables.MARGIN,
    borderRadius: Variables.CORNER_RADIUS,
  },
  buttonText: {
    color: Colors.primaryText,
    fontSize: Variables.FONT_SIZE_BUTTON,
  },
});

export default CustomButton;