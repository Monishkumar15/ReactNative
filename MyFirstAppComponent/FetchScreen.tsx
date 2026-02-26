import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Post, RootStackParamList } from './constant';


type Props = NativeStackScreenProps<RootStackParamList, "FetchAPI">

export default function FetchScreen() {
    const [data, setData] = useState<Post| null>(null);
    const [data1, setData1] = useState<Post| null>(null);
    useEffect(()=>{
        const fetchData = async (): Promise<void> => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts/6"
        );
        console.log(response);
        const json: Post = await response.json();
        console.log(json);
        setData1(json);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    fetchData();
        fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(res=>res.json())
        .then(setData);
    },[])
  return (
    <View style={{
        flex:1,
        padding:20,
        backgroundColor:"blue",
        paddingVertical:10,
        gap:10
        }}>
      <View style={styles.container}>
       <Text style={{color:"white"}}>Title: {data?.title}</Text>
      </View>
      <View style={styles.container}>
      <Text style={{color:"white"}}>UserID: {data1?.userId}</Text>
      <Text style={{color:"white"}}>ID: {data1?.id}</Text>
      <Text style={{color:"white"}}>Title: {data1?.title}</Text>
      <Text style={{color:"white"}}>Body: {data1?.body}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        padding:20,
        backgroundColor:"gray",
        borderRadius:20,
        fontFamily:"arial",
        }
})