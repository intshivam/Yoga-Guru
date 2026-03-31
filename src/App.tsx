import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import PosesScreen from './screens/PosesScreen';
import InferenceScreen from './screens/InferenceScreen';

const Stack = createStackNavigator();

/**
 * App Component
 * 
 * Root navigation component that sets up the app structure
 * Handles navigation between Poses screen and Inference screen
 */
const App: React.FC = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animationEnabled: true,
            cardStyle: { backgroundColor: '#000' },
          }}
        >
          <Stack.Screen
            name="Poses"
            component={PosesScreen}
            options={{
              title: 'Select Pose',
            }}
          />
          <Stack.Screen
            name="Inference"
            component={InferenceScreen}
            options={{
              animationEnabled: true,
              title: 'Pose Detection',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
};

export default App;
