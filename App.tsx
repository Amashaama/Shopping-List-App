import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SignInScreen from "./src/screens/SignInScreenOne";
import SignUpScreen from "./src/screens/SignUpScreenTwo";
import ShoppingListScreen from "./src/screens/ScreenThree";
import React, { useEffect } from "react";

export type RootParamList={
  ScreenOne:undefined;
  ScreenTwo:undefined;
  ScreenThree:{userEmail:string};
  

}

const Stack = createNativeStackNavigator<RootParamList>();

export default function App(){

  
   
  return(

    <NavigationContainer>
      <Stack.Navigator>
     
        <Stack.Screen name="ScreenOne" component={SignInScreen} options={{headerShown:false}}/>
        <Stack.Screen name="ScreenTwo" component={SignUpScreen} options={{headerShown:false}}/>
        <Stack.Screen name="ScreenThree" component={ShoppingListScreen} options={{headerShown:false}} />

      </Stack.Navigator>

      
    </NavigationContainer>


  );
}