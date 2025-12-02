import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen } from '../screens/HomeScreen';
import { Login } from '../components/Login';
import { Admissions } from '../components/Admissions';
import { FullStackCourse } from '../screens/FullStackCourse';
import { DSACourse } from '../screens/DSACourse';
import FreeCourses from '../screens/FreeCourses';
import FreeDSAVideos from '../screens/FreeDSAVideos';
import FreeFullstackVideos from '../screens/FreeFullstackVideos';
import LearnCoding from '../screens/LearnCoding';
import Community from '../screens/Community';
import ContactUs from '../screens/ContactUs';
import AboutUs from '../screens/AboutUs';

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
        <Stack.Screen name="Admissions" component={Admissions} />
        <Stack.Screen name="FullStackCourse" component={FullStackCourse} />
        <Stack.Screen name="DSACourse" component={DSACourse} />
        <Stack.Screen name="FreeCourses" component={FreeCourses} />
        <Stack.Screen name="FreeDSAVideos" component={FreeDSAVideos} />
        <Stack.Screen name="FreeFullstackVideos" component={FreeFullstackVideos} />
        <Stack.Screen name="LearnCoding" component={LearnCoding} />
        <Stack.Screen name="Community" component={Community} />
        <Stack.Screen name="ContactUs" component={ContactUs} />
        <Stack.Screen name="AboutUs" component={AboutUs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
