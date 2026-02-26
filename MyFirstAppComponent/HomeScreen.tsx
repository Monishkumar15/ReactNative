import { Text, StyleSheet, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from './constant';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>
export default function HomeScreen ({navigation}: Props) {
    return (
      <View style={styles.conatiner}>
        <TouchableOpacity style={styles.button} onPress={()=> navigation.navigate("A")}>
            <Text style={styles.text}>ATextInput</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={()=> navigation.navigate("FetchAPI")}>
            <Text style={styles.text}>Fetch API</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={()=> navigation.navigate("AxiosAPI")}>
            <Text style={styles.text}>Axios API</Text>
        </TouchableOpacity>
      </View>
    );
}

const styles = StyleSheet.create({
    conatiner:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        padding:20,
    },
    button:{
        backgroundColor:"#2f6631ff",
        padding:15,
        marginVertical:10,
        borderRadius:10,
        cursor:"pointer",
    },
    text:{
        color:"white",
        fontSize:16,
        textAlign:"center",
    }
})