import React from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { DistributionListContainer } from '@/src/components';

export default function DistributionsScreen() {
  const handleDistributionPress = (id: string) => {
    router.push(`/distribution/${id}`);
  };

  return (
    <View style={styles.container}>
      <DistributionListContainer onDistributionPress={handleDistributionPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
});
