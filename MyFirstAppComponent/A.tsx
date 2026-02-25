import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import B from './B';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from './constant';
import AsyncStorage from '@react-native-async-storage/async-storage'

type Props = NativeStackScreenProps<RootStackParamList, 'A'>
export default function A({navigation}:Props) {
  const [name, setName] = useState("");

  useEffect(()=>{
    loadName();
  },[])

  const loadName = async ()=>{
    try {
      const savedName = await AsyncStorage.getItem("userName")
      if(savedName!= null){
        setName(savedName);
      }
    } catch (error) {
      console.log("Failed to load name",error);
    }
  }
  
  const handleChange = async (text:string)=>{
    setName(text);
    try{
      await AsyncStorage.setItem("userName",text)
    }catch(error){
      console.log("Failed to save name",error);
    }
  }
  return (
    <View style={styles.container}>
      <Text>A</Text>
      <TextInput value={name} onChangeText={handleChange} placeholder='Enter the name' 
       style={{ borderWidth: 1, width: 200, marginVertical: 10 }}
      />
      <Button
        title="Submit"
        onPress={() =>navigation.navigate('B',{name}) }
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    backgroundColor: "orange",
    flex:1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems:"center",
    padding: 20,
    gap:20
  }
})