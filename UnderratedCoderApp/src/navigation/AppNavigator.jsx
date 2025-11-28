import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen } from '../screens/HomeScreen';
import { Login } from '../components/Login';
import { Signup } from '../components/Signup';
import { Jobs } from '../components/Jobs';
import { Admissions } from '../components/Admissions';
import { FullStackCourse } from '../screens/FullStackCourse';
import { DSACourse } from '../screens/DSACourse';

const Stack = createStackNavigator();

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: '#000' },
          animationEnabled: true,
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen name="Jobs" component={Jobs} />
        <Stack.Screen name="Admissions" component={Admissions} />
        <Stack.Screen name="FullStackCourse" component={FullStackCourse} />
        <Stack.Screen name="DSACourse" component={DSACourse} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
