import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import CustomButton from '../../componets/CustomButton';
import CustomInput from './../../componets/CustomInput';
import Colors from './../../Controlers/Colors';
import Variables from './../../Controlers/Variables';

/**
 * The main screen component that renders the login form using the
 * reusable CustomInput and CustomButton components.
 */
const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    console.log('Login attempt with:', { email, password });
    // Add your login logic here
  };

  return (
    <View style={styles.container}>
      {/* Screen Title */}
      <Text style={styles.title}>Login</Text>
      
      {/* Input Fields */}
      <View style={styles.formContainer}>
        <CustomInput
          label="Enter the Email"
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <CustomInput
          label="Enter the Password"
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        
        {/* "Forget Password" Link */}
        <TouchableOpacity>
          <Text style={styles.forgotPassword}>Forget Password?</Text>
        </TouchableOpacity>
        
        {/* Login Button */}
        <CustomButton onPress={handleLogin}>Login</CustomButton>
      </View>

      {/* "Sign Up" Link */}
      <View style={styles.signUpContainer}>
        <Text style={styles.signUpText}>Not have an Account?</Text>
        <TouchableOpacity>
          <Text style={styles.signUpLink}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  title: {
    color: Colors.primaryText,
    fontSize: Variables.FONT_SIZE_TITLE,
    fontWeight: 'bold',
    position: 'absolute',
    top: 100,
  },
  formContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 100, // Adjust this as needed to center the form
  },
  forgotPassword: {
    color: Colors.primaryText,
    fontSize: Variables.FONT_SIZE_SMALL,
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  signUpContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 50,
  },
  signUpText: {
    color: Colors.primaryText,
    marginRight: 5,
  },
  signUpLink: {
    color: Colors.primaryText,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;
