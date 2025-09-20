import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { RootParamList } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

type SignUpNavigationProps = NativeStackNavigationProp<RootParamList,"ScreenTwo">

const PUBLIC_API_URL = "https://93a0a6dcb318.ngrok-free.app";



export default function SignUpScreen() {

  const navigator = useNavigation<SignUpNavigationProps>();

  const [getfullname, setfullname] = useState("");
  const [getusername, setusername] = useState("");
  const [getemail, setemail] = useState("");
  const [getpassword, setpassword] = useState("");
  const [isLoading,setIsLoading] = React.useState(false);

  if(isLoading){
    return(
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000ff" />
      </SafeAreaView>
    );
  }


  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollcontent}
      >
        <View style={styles.header}>
          <Text style={styles.pageTitle1}>My Shoppping List</Text>
          <Text style={styles.pageTitle2}>Create New Account</Text>
          <Text style={styles.subTitle}>Please Enter Your Details</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              onChangeText={setfullname}
              value={getfullname}
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your username"
              onChangeText={setusername}
              value={getusername}
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              keyboardType="email-address"
              onChangeText={setemail}
              value={getemail}
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              onChangeText={setpassword}
              value={getpassword}
              secureTextEntry
            />
          </View>
          <View style={styles.buttonContainer}>
            <Pressable
              style={styles.signUpButton}
            
              onPress={async () => {
                setIsLoading(true);
               try{
                const response = await fetch(
                  PUBLIC_API_URL + "/MyApp/NewAccount",
                  {
                    method: "POST",
                     headers:{
                        "Content-Type":"application/json"
                    },
                    body: JSON.stringify({
                        "fullname":getfullname,
                        "username":getusername,
                        "email":getemail,
                        "password":getpassword
                    }),
                   
                    
                  }
                );
                if (response.ok) {
                  const json = await response.json();
                  if (json.status) {
                    Alert.alert("Success", "Account created successfully");
                    setfullname("");
                    setusername("");
                    setemail("");
                     setpassword("");
                    //  navigator.navigate("ScreenOne");
                  } else {
                    Alert.alert("Warning",json.message);
                  }
                } else {
                  Alert.alert(
                    "Error",
                    "Something went wrong. Try again later."
                  );
                }
              }catch(error){
               Alert.alert("Error","Network Error");
              }finally{
                  setIsLoading(false);
              }

              }}
          

            
            >
              <Text style={styles.signUpText}>Sign Up</Text>
            </Pressable>
            <Pressable style={styles.signInButton} onPress={()=>{navigator.navigate("ScreenOne")}}>
              <Text style={styles.signInText}>Sign In</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f8",
  },
  scrollcontent: {
    flexGrow: 1,
    padding: 40,
  },
  header: {
    marginTop: 20,
    alignItems: "center",
    marginBottom: 40,
  },
  pageTitle1: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000000ff",
    marginBottom: 10,
  },
    pageTitle2: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#0b0190ff",
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  form: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#555",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#3f3e3eff",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  buttonContainer: {
    width: "100%",
  },
  signInButton: {
    backgroundColor: "#2196F3",
    borderRadius: 8,
    padding: 12,
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
  },
  signInText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  signUpButton: {
    backgroundColor: "#4CAF50",
    borderRadius: 8,
    padding: 12,
    width: "100%",
    alignItems: "center",

    marginBottom: 10,
  },
  signUpText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  loadingContainer:{
    backgroundColor:"#f5f5f5",
    flex:1,
    justifyContent:"center",
    alignItems:"center",
  }
});
