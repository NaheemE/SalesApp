import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { FONTS } from '@app/constants/theme';

const InitailScreen = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontFamily: FONTS.ExtraBold }}>InitailScreen</Text>
      <Text style={{ fontFamily: FONTS.Bold }}>InitailScreen</Text>
      <Text style={{ fontFamily: FONTS.Medium }}>InitailScreen</Text>
      <Text style={{ fontFamily: FONTS.Regular }}>InitailScreen</Text>
      <Text style={{ fontFamily: FONTS.Light }}>InitailScreen</Text>
    </View>
  );
};

export default InitailScreen;

const styles = StyleSheet.create({});
