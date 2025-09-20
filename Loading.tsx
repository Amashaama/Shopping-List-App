import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Animated, Image, StyleSheet, View } from "react-native";
import { RootParamList } from "./App";
import LottieView from "lottie-react-native";



const loadingImage = require("../../assets/Loading animation blue.json");


export default function LoadingScreen(){
    return(
       <View style={styles.container}>
           
           <LottieView 
           source={loadingImage}
            style={styles.spinnerImage}
            autoPlay
            loop
            />

            


       </View>

    );
}

const styles= StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"#000000ff"

    },
    spinnerImage:{
        width:300,
        height:300,
    }
});