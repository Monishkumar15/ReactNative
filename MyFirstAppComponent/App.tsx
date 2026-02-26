/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { FlatList, ScrollView, StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import A from './A';
import B from './B';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { RootStackParamList } from './constant';
import React from 'react';
import HomeScreen from './HomeScreen';
import FetchScreen from './FetchScreen';
import AxiosScreen from './AxiosScreen';

function App() {

  const Stack = createNativeStackNavigator<RootStackParamList>();
  return (
      <SafeAreaProvider>
        <NavigationContainer>
        <Stack.Navigator initialRouteName ='Home'>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="A" component={A} />
          <Stack.Screen name="B" component={B} />
          <Stack.Screen name="FetchAPI" component={FetchScreen} />
          <Stack.Screen name="AxiosAPI" component={AxiosScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      </SafeAreaProvider>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:"red"
  },
});

export default App;
