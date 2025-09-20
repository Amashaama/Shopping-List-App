import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { RootParamList } from "../../App";
import { RouteProp, useNavigation } from "@react-navigation/native";

type ShoppingListNavigationProps = RouteProp<RootParamList, "ScreenThree">;
type Props = {
  route: ShoppingListNavigationProps;
};

const PUBLIC_API_URL = "https://93a0a6dcb318.ngrok-free.app";

export default function ShoppingListScreen({ route }: Props) {
  const navigator = useNavigation();

  const loggedInUser = route.params?.userEmail;

  const[getSearchItem,setSearchItem]= useState("");
  const [getText, setText] = useState("");
 
  const [getItems, setItems] = useState<any[]>([]);
 const[refreshing,setRefreshing]=  useState(false);


  useEffect(() => {
    const loadItems = async () => {
      try {
        const saved = await AsyncStorage.getItem("SavedItem" + loggedInUser);
        if (saved) {
          setItems(JSON.parse(saved));
        }
      } catch (error) {
        console.log("Error loading items:", error);
      }
    };
    loadItems();
  }, []);

  const filterItems = getItems.filter(
    (item)=>
        
    item.item.toLowerCase().
    includes(getSearchItem.toLocaleLowerCase()));

  const handleRefresh=async()=>{
   try {
    setRefreshing(true);
       const saved = await AsyncStorage.getItem("SavedItem" + loggedInUser);
        if (saved) {
          setItems(JSON.parse(saved));
        }else{
          setItems([]);
        }
    
   } catch (error) {
    Alert.alert("Error","Error Refreshing Items");
   }finally{
    setRefreshing(false);
   }



  }

  
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
    >
      <SafeAreaView style={styles.container}>
        <LinearGradient
          colors={["#5299eaff", "#208af5ff"]}
          style={styles.header}
        >
           <View style={styles.firstContainer}>
         
            <Text
              style={styles.SignOutText}
              onPress={async () => {

                const response = await fetch(PUBLIC_API_URL + "/MyApp/SignOut");
                if (response.ok) {
                  const json = await response.json();
                  if (json.status) {
                    // AsyncStorage.clear();
                    navigator.goBack();
                  }
                } else {
                  Alert.alert(
                    "Error",
                    "Something went wrong. Try again later."
                  );
                }
              }}
            >
              Sign Out
            </Text>
         
          
            <Text style={styles.itemCountText}>
              Item Count: {getItems.length}
            </Text>
         
          </View> 
          
          <Text style={styles.headerText}>My Shopping List</Text>

           <View style={styles.inputRow}>
            <TextInput 
                style={styles.input}
                onChangeText={setSearchItem}
                placeholder="Search Item..."
                value={getSearchItem}
               

            />
        </View>
        </LinearGradient>

       

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            onChangeText={setText}
            placeholder="Add item..."
            value={getText}
          />
          <Pressable
            style={styles.addButton}
            onPress={async () => {
              const response = await fetch(
                PUBLIC_API_URL + "/MyApp/SaveItems",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    item: getText,
                    status: 1,
                  }),
                }
              );

              if (response.ok) {
                const json = await response.json();
                if (json.status) {
                  setText("");

                  const updated = [json.savedItem, ...getItems];
                  setItems(updated);

                  await AsyncStorage.setItem(
                    "SavedItem" + loggedInUser,
                    JSON.stringify(updated)
                  );
                } else {
                  Alert.alert("Warning", json.message);
                }
              } else {
                Alert.alert("Error", "Something went wrong. Try again later.");
              }
            }}
          >
            <Text style={styles.addText}>+</Text>
          </Pressable>
        </View>
        {getItems.length > 1 && (
          <View style={styles.buttonsRow}>
            <Pressable
              style={styles.removeButton}
              onPress={async () => {
                await AsyncStorage.removeItem("SavedItem" + loggedInUser);
                setItems([]);

                const response = await fetch(
                  PUBLIC_API_URL + "/MyApp/SaveItems"
                );

                if (response.ok) {
                  const json = await response.json();

                  if (json.status) {
                    Alert.alert("Success", "Items successfull Removed");
                  } else {
                    Alert.alert("Error", "Items Not Found");
                  }
                } else {
                  Alert.alert("Something went wrong. Please try again later..");
                }
              }}
            >
              <Text style={styles.removeText}>Remove All</Text>
            </Pressable>
            {/* <Pressable style={styles.saveButton}>
            <Text style={styles.saveText}>Save Items</Text>
          </Pressable> */}
          </View>
        )}

        <FlatList
          data={filterItems}
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={({ item }) => (
            <Pressable
              style={styles.item}
              onLongPress={async () => {
                const response = await fetch(
                  PUBLIC_API_URL + "/MyApp/DeleteItem",
                  {
                    method: "POST",
                    body: JSON.stringify({ id: item.id }),
                    headers: {
                      "Content-Type": "application/json",
                    },
                  }
                );

                if (response.ok) {
                  const json = await response.json();
                  if (json.status) {
                    const updatedList = getItems.filter(
                      (it) => it.id !== item.id
                    );

                    setItems(updatedList);

                    await AsyncStorage.setItem(
                      "SavedItem" + loggedInUser,
                      JSON.stringify(updatedList)
                    );
                  } else {
                    navigator.goBack();
                  }
                } else {
                  Alert.alert(
                    "Error",
                    "Something went wrong. Try again later."
                  );
                }
              }}
            >
              <View style={styles.itemRow}>
                <View>
                  <Text
                    style={styles.itemText}
                    numberOfLines={10}
                    ellipsizeMode="tail"
                  >
                    {item.item}
                  </Text>
                  <Text style={styles.time}>
                    {item.date
                      ? new Date(item.date).toLocaleString()
                      : "No date"}
                  </Text>
                </View>

                <Pressable
                  onPress={async () => {
                    const response = await fetch(
                      PUBLIC_API_URL + "/MyApp/SaveItems",
                      {
                        method: "PUT",
                        body: JSON.stringify({
                          id: item.id,
                        }),
                        headers: {
                          "Content-Type": "application/json",
                        },
                      }
                    );

                    if (response.ok) {
                      const json = await response.json();
                      if (json.status) {
                        const updatedItem = json.UpdatedShoppingItem;

                        const updatedList = getItems.map((it) =>
                          it.id === updatedItem.id ? updatedItem : it
                        );

                        setItems(updatedList);

                        await AsyncStorage.setItem(
                          "SavedItem" + loggedInUser,
                          JSON.stringify(updatedList)
                        );
                      } else {
                        Alert.alert("Warning", json.message);
                      }
                    } else {
                      Alert.alert(
                        "Error",
                        "Something went wrong. Try again later."
                      );
                    }
                  }}
                >
                  <Text style={styles.statusIcon}>
                    {item.status.id === 1 ? "⏰" : "✔️"}
                  </Text>
                </Pressable>
              </View>
            </Pressable>
          )}

          refreshing={refreshing}
          onRefresh={handleRefresh}
        />
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f8",
  },
  firstContainer:{
      
       flexDirection:"row",
       justifyContent:"space-between",
       alignItems:"center",
       marginBottom:5,


  },
  
  SignOutText: {
    justifyContent: "flex-start",
    alignItems: "center",
    fontWeight: "bold",
    color:"#ffb700ff",
   
  },
  
  itemCountText: {
    justifyContent: "flex-start",
    alignItems: "center",
    fontWeight: "bold",
  },

  header: {
    paddingTop: 60,
    paddingBottom: 10,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  
  headerText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom:10,
  },
  inputRow: {
    flexDirection: "row",
    margin: 10,
    marginHorizontal: 20,
  },
  input: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#1e00ffff",
    padding: 12,
    fontSize: 16,
    backgroundColor: "#ffffff",
    elevation: 5,
  },
  addButton: {
    marginLeft: 10,
    backgroundColor: "#ebb906f4",
    borderRadius: 50,
    width: 55,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
  addText: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
  },
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 15,
    margin: 20,
  },
  removeButton: {
    flex: 1,
    backgroundColor: "#ff6f61",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    marginRight: 5,
  },
  removeText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  saveButton: {
    flex: 1,
    backgroundColor: "#2ecc71",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    marginLeft: 5,
  },
  saveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  item: {
    marginTop: 5,
    flex: 1,

    padding: 15,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 12,
    backgroundColor: "#c8f0e9ff",
    elevation: 5,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  itemText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000ff",
  },
  time: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },

  statusIcon: {
    fontSize: 20,
    marginLeft: 10,
  },
});
