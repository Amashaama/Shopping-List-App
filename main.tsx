import AsyncStorage from "@react-native-async-storage/async-storage";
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

const PUBLIC_API_URL = "https://1d46e6e20855.ngrok-free.app";

export default function ShoppingListScreen() {
  const [getText, setText] = useState("");
  const [getUser, setUser] = useState("");
  const [getItems, setItems] = useState<any[]>([]);

  useEffect(() => {
    const loadItems = async () => {
      try {
        const saved = await AsyncStorage.getItem("SavedItem");
        if (saved) {
          setItems(JSON.parse(saved));
        }
      } catch (error) {
        console.log("Error loading items:", error);
      }
    };
    loadItems();
  }, []);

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
          <Text style={styles.headerText}>My Shopping List</Text>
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
                    "SavedItem",
                    JSON.stringify(updated)
                  );
                } else {
                  Alert.alert("Error", json.message);
                }
              } else {
                Alert.alert("Error", "Something went wrong. Try again later.");
              }
            }}
          >
            <Text style={styles.addText}>+</Text>
          </Pressable>
        </View>

        <View style={styles.buttonsRow}>
          <Pressable
            style={styles.removeButton}
            onPress={async () => {
              await AsyncStorage.removeItem("SavedItem");
              setItems([]);

              const response = await fetch(PUBLIC_API_URL + "/MyApp/SaveItems");

              if(response.ok){
                const json = await response.json();

                if(json.status){
                    Alert.alert("Items successfull Removed");
                }else{
                    Alert.alert("Items Not Found");
                }
              }else{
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

        <FlatList
          data={getItems}
          // keyExtractor={(item, index) =>
          //   item.id?.toString() || index.toString()
          // }
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={({ item,index }) => (
            <Pressable style={styles.item}  onLongPress={async ()=>{
              const response = await fetch(PUBLIC_API_URL+"/MyApp/DeleteItems",{
                method:"POST",
                body:JSON.stringify({id:item.id}),
                headers:{
                  "Content-Type":"application/json"
                }
              });
              if(response.ok){
                const json = await response.json();
                if(json.status){
                  

                  const updatedList= getItems.filter((it)=>it.id !== item.id );

                  setItems(updatedList);

                 await AsyncStorage.setItem("SavedItem",JSON.stringify(updatedList));

                 

                    
                }else{
                  Alert.alert(
                      "Warning",
                      json.message
                    );
                }

              }else{
                Alert.alert(
                      "Error",
                      "Something went wrong. Try again later."
                    );
              }
            }}>
              <View style={styles.itemRow}>
                <View>
                <Text style={styles.itemText} numberOfLines={10} ellipsizeMode="tail">
                  {item.item}
                </Text>
                <Text style={styles.time}>
                  {item.date ? new Date(item.date).toLocaleString() : "No date"}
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
                        "SavedItem",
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

  header: {
    paddingTop: 60,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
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
    backgroundColor: "#4A90E2",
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
    marginTop:5,
    flex: 1,
   
    padding: 15,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 12,
    backgroundColor: "#c8f0e9ff",
    elevation: 5,
  },
  itemRow:{

   flexDirection:"row",
   justifyContent:"space-between",
   alignItems:"flex-start"
    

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
