import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { server } from '../api/msw';

interface MSWProviderProps {
  children: React.ReactNode;
}

export const MSWProvider: React.FC<MSWProviderProps> = ({ children }) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const startMSW = async () => {
      try {
        await server.listen({
          onUnhandledRequest: 'bypass',
        });
        setIsReady(true);
      } catch (error) {
        console.error('Failed to start MSW:', error);
        setIsReady(true);
      }
    };

    startMSW();

    return () => {
      server.close();
    };
  }, []);

  if (!isReady) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return <>{children}</>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
  },
});
