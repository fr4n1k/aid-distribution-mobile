import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { DistributionDetailContainer } from '@/src/components';

export default function DistributionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <>
      <Stack.Screen options={{ title: 'Distribution Details', headerBackTitle: 'Back' }} />
      <View style={styles.container}>
        <DistributionDetailContainer distributionId={id as string} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
});
