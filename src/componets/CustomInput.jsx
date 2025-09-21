import React from "react";
import { View, Text, StyleSheet, TextInput } from "react-native";
import Colors from "../Controlers/Colors";

const CustomInput = ({ 
  label, 
  placeholder, 
  multiline = false, 
  numberOfLines = 1,
  height,
  ...props 
}) => {
  return (
    <View style={styles.inputContainer}>
      {label && <Text style={styles.inputLabel}>{label}</Text>}
      <TextInput
        style={[
          styles.input,
          multiline && styles.multilineInput,
          height && { height }
        ]}
        placeholder={placeholder}
        placeholderTextColor={Colors.placeholderText}
        multiline={multiline}
        numberOfLines={numberOfLines}
        textAlignVertical={multiline ? "top" : "center"}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  inputLabel: {
    color: Colors.primaryText,
    fontSize: 16,
    marginBottom: 8,
    alignSelf: 'flex-start',
    fontWeight: '500',
  },
  input: {
    width: '100%',
    backgroundColor: Colors.inputBackground,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    fontSize: 16,
    color: 'black',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  multilineInput: {
    minHeight: 100,
    paddingTop: 15,
  },
});

export default CustomInput;