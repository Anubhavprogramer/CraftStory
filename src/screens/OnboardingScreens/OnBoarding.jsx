import React, { Component } from 'react';
import { View, Text } from 'react-native';

class onBoarding extends Component {
  constructor(props) {
    super(props);
    this.state = {
    };
  }

  render() {
    return (
      <View className="flex-1 justify-center items-center bg-c">
        <Text>On Boarding</Text>
      </View>
    );
  }
}

export default onBoarding;
