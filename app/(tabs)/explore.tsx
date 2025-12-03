import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ChartsContainer } from '@/src/components';

export default function ChartsScreen() {
  return (
    <View style={styles.container}>
      <ChartsContainer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
});
