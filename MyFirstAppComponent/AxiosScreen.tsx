import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Post } from './constant';

export default function AxiosScreen() {
    const [data, setData]= useState<Post[]>([]);
    useEffect(()=>{
        const fetchData = async (): Promise<void> => {
            try {
                const response = await axios.get<Post[]>(
                "https://jsonplaceholder.typicode.com/posts/"
                );
                setData(response.data);
            } catch (error) {
                console.error("Axios error:", error);
            }
        };
    fetchData();
    },[])
  return (
    <View style={styles.container}>
      <Text>AxiosScreen</Text>
      {/* {data.map(post=>(
        <View style={styles.card}>
            <Text key={post.id} style={styles.title} >Title: {post.title}</Text>
            <Text key={post.id}>Body: {post.body}</Text>
        </View>
      ))} */}
       <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>Title: {item.title}</Text>
            <Text>Body: {item.body}</Text>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    card: {
        backgroundColor: "#c9b1b1ff",
        padding: 12,
        marginBottom: 10,
        borderRadius: 8,
    },
    title: { fontWeight: "bold", marginBottom: 5 },
})