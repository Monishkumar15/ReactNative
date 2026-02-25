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

function App() {

  const Stack = createNativeStackNavigator<RootStackParamList>();
  const data = ["Apple", "Mango", "Banana"];
  return (
      <SafeAreaProvider>
        <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="A" component={A} />
          <Stack.Screen name="B" component={B} />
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
