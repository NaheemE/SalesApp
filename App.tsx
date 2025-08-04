import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import InitailScreen from '@app/screens/InitailScreen';

function App() {
  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <InitailScreen />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
