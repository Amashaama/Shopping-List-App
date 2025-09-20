import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useState } from "react";
import {
  Alert,
  Button,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  ActivityIndicator,
  StatusBar,
} from "react-native";
import { RootParamList } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

type SignInNavigationProps = NativeStackNavigationProp<
  RootParamList,
  "ScreenOne"
>;

const helloImage = require("../../assets/hello.png");

const PUBLIC_API_URL = "https://93a0a6dcb318.ngrok-free.app";

export default function SignInScreen() {
  const navigator = useNavigation<SignInNavigationProps>();

  const [getEmail, setEmail] = React.useState("");
  const [getPassword, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(true);
  const [isLoading,setIsLoading] = React.useState(false);

  if(isLoading){
    return(
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000ff" />
        <Text>Loading...</Text>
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
          <Image source={helloImage} style={styles.helloImage} />

          <Text style={styles.pageTitle}>My Shoppping List</Text>
          <Text style={styles.subTitle}>
            Welcome back! Please sign in to your account
          </Text>
        </View>
        <View style={styles.inputContiner}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            inputMode="email"
            placeholder="Enter your email"
            keyboardType="email-address"
            onChangeText={setEmail}
            value={getEmail}
          />
        </View>

        <View style={styles.inputContiner}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordContainer}>
          <TextInput
            style={styles.inputPassword}
           
            placeholder="Enter your password"
            onChangeText={setPassword}
            value={getPassword}
            secureTextEntry={showPassword}
          />

          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <Text style={{ fontSize: 18 }}>
              {showPassword ? "🔒" : "👁️"}
            </Text>
          </Pressable>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Pressable
            style={styles.loginButton}
            onPress={async () => {
              setIsLoading(true);
              try{
              const loginData = {
                email: getEmail,
                password: getPassword,
              };

              const LoginJson = JSON.stringify(loginData);

              const response = await fetch(
                PUBLIC_API_URL + "/MyApp/LoginAccount",
                {
                  method: "POST",
                  body: LoginJson,
                  headers: {
                    "Content-Type": "application/json",
                  },
                }
              );

              if (response.ok) {
                const json = await response.json();
                if (json.status) {
                  await AsyncStorage.setItem("email", getEmail);
                  setEmail("");
                  setPassword("");
                  
                  navigator.navigate("ScreenThree", { userEmail: getEmail });
                } else {
                  Alert.alert("Warning", json.message);
                }
              } else {
                Alert.alert(
                  "Error",
                  "Something went wrong. Please try again later"
                );
              }
            }catch(error){
                Alert.alert("Error", "Network error");
            }finally{
              setIsLoading(false);
            }
            }}
          >
            <Text style={styles.loginButtonText}>SignIn</Text>
          </Pressable>

          <Pressable
            style={styles.createAccountButton}
            onPress={() => {
              navigator.navigate("ScreenTwo");
            }}
          >
            <Text style={styles.createAccountButtonText}>Create Account</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 15,
  },

  loginButton: {
    flex: 1,
    backgroundColor: "#4A90E2",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#f4efefff",
  },

  loginButtonText: {
    color: "#ffffffff",
    fontSize: 16,
    fontWeight: "bold",
  },

  createAccountButton: {
    flex: 1,
    backgroundColor: "transparent",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#4A90E2",
  },

  createAccountButtonText: {
    color: "#4A90E2",
    fontSize: 16,
    fontWeight: "bold",
  },

  pickerContainer: {
    borderWidth: 1,
    borderColor: "#666666",
    borderRadius: 8,
    backgroundColor: "#ffffff",
  },
  picker: {
    height: 50,
    width: "100%",
  },

  inputContiner: {
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000ff",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#3f3e3eff",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#ffffff",
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#3f3e3eff",
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: "#ffffff",
  },
  inputPassword: {
    flex: 1,
    padding: 12,
    fontSize: 16,
  },

  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    padding: 1,
  },
  scrollcontent: {
    flexGrow: 1,
    padding: 40,
  },
  helloImage: {
    width: 100,
    height: 100,
    resizeMode: "contain",
    marginBottom: 20,
    marginTop: 30,
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 16,
    color: "#666666",
    textAlign: "center",
  },
  loadingContainer:{
    flex:1,
    backgroundColor:"#f5f5f5",
    paddingTop:StatusBar.currentHeight,
    justifyContent:"center",
    alignItems:"center",
  }
});
