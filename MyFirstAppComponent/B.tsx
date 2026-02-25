import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from './constant'

type Props = NativeStackScreenProps<RootStackParamList, 'B'>

export default function B({route}:Props) {
    const {name} = route.params
  return (
    <View style={styles.container}>
        <Text>B</Text>
      <Text>Hello {name}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    }
})