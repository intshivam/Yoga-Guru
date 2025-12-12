import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import PosesScreen from '../screens/PosesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import InferenceScreen from '../screens/InferenceScreen';

// Custom screen transition interpolators to match Flutter's ScaleRoute and SizeRoute
const scaleTransition = {
  cardStyleInterpolator: ({ current }: any) => {
    return {
      cardStyle: {
        transform: [
          {
            scale: current.progress.interpolate({
              inputRange: [0, 1],
              outputRange: [0.8, 1],
            }),
          },
        ],
        opacity: current.progress.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [0, 0.5, 1],
        }),
      },
    };
  },
};

const sizeTransition = {
  cardStyleInterpolator: ({ current }: any) => {
    return {
      cardStyle: {
        transform: [
          {
            scaleX: current.progress.interpolate({
              inputRange: [0, 1],
              outputRange: [0.5, 1],
            }),
          },
          {
            scaleY: current.progress.interpolate({
              inputRange: [0, 1],
              outputRange: [0.5, 1],
            }),
          },
        ],
        opacity: current.progress.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [0, 0.5, 1],
        }),
      },
    };
  },
};

const Stack = createStackNavigator();

const AppNavigator = () => {
  const [isAuthenticated, setIsAuthenticated] = React.useState(true); // For now, assume user is authenticated

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#000000' },
          headerTintColor: '#ffffff',
          headerTitleStyle: { color: '#ffffff' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Poses"
          component={PosesScreen as any}
          options={scaleTransition}
        />
        <Stack.Screen
          name="Profile"
          component={ProfileScreen as any}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Inference"
          component={InferenceScreen as any}
          options={sizeTransition}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;