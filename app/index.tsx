import {View, Text, TextInput, TouchableOpacity, StyleSheet} from "react-native" ;
import { useState, useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Home(){
    const [value, setValue] = useState("")
    const [animalName, setAnimalName] = useState("")

    // เมื่อเปิดแอพให้ฟังชั่นโหลดข้อมูล ทำงาน
    useEffect(() => {
        loadAnimal()
    }, [])


    // สั่งให้บันทึก
    async function saveAnimal(){
        await AsyncStorage.setItem("animal" , value)
        setAnimalName(value)
        setValue("")
    }

    // สั่งให้โหลด
    async function  loadAnimal(){
        const a = await AsyncStorage.getItem("animal")
        //setAnimalName(a!.toString())
        if(a == ""){
            setAnimalName("ยังไม่ได้บันทึกค่า")
        }else{
            setAnimalName(a!)
        }
    }

    //สั่งให้ลบ
    async function removeAnimal(){
        await AsyncStorage.removeItem("animal")
        setAnimalName("")
    }
        

    return(
        <View style={myStyles.container}>
            <Text>
                Animal : {animalName}
            </Text>

            <TextInput style={myStyles.input} value={value} onChangeText={setValue}/>

            <TouchableOpacity onPress={saveAnimal}>
                <Text>บันทึก</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={removeAnimal}>
                <Text>ลบ</Text>
            </TouchableOpacity>
        </View>
    )
}

const myStyles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    },
    input:{
        borderWidth:1,
        width:"80%"
    }
})