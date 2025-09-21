import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import Colors from '../Controlers/Colors';

const CustomButton = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
  style,
  textStyle,
  ...props
}) => {
  const getButtonStyle = () => {
    if (variant === 'secondary') {
      return [styles.button, styles.secondaryButton, style];
    }
    if (variant === 'outline') {
      return [styles.button, styles.outlineButton, style];
    }
    return [styles.button, styles.primaryButton, style];
  };

  const getTextStyle = () => {
    if (variant === 'secondary') {
      return [styles.buttonText, styles.secondaryButtonText, textStyle];
    }
    if (variant === 'outline') {
      return [styles.buttonText, styles.outlineButtonText, textStyle];
    }
    return [styles.buttonText, styles.primaryButtonText, textStyle];
  };

  return (
    <TouchableOpacity
      style={[
        getButtonStyle(),
        (disabled || loading) && styles.disabledButton,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      {...props}>
      <View style={styles.buttonContent}>
        {loading && (
          <ActivityIndicator
            size="small"
            color={variant === 'outline' ? Colors.primary : Colors.white}
            style={styles.loader}
          />
        )}
        <Text style={getTextStyle()}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: '100%',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
  },
  secondaryButton: {
    backgroundColor: Colors.secondary,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  primaryButtonText: {
    color: Colors.white,
  },
  secondaryButtonText: {
    color: Colors.white,
  },
  outlineButtonText: {
    color: Colors.primary,
  },
  loader: {
    marginRight: 8,
  },
});

export default CustomButton;