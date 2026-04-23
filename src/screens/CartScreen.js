import React, { useContext, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  PanResponder,
  Alert,
} from "react-native";
import { StoreContext } from "../context/StoreContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function CartScreen({ navigation }) {
  const { cart, addToCart, decreaseQty, removeCartItem, checkout, darkMode } =
    useContext(StoreContext);

  const [sidebarVisible, setSidebarVisible] = useState(false);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => {
        return gesture.moveX < 30 && gesture.dx > 20;
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > 50) setSidebarVisible(true);
      },
    }),
  ).current;

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    checkout();

    Alert.alert("Checkout Successful !", "Thank you for shopping at Femmora.", [
      {
        text: "OK",
        onPress: () => navigation.navigate("History"),
      },
    ]);
  };

  return (
    <View
      {...panResponder.panHandlers}
      style={{ flex: 1, backgroundColor: darkMode ? "#2F3A52" : "#F8FCFF" }}
    >
      <Navbar
        title="Cart"
        onMenuPress={() => setSidebarVisible(true)}
        navigation={navigation}
      />

      <Sidebar
        visible={sidebarVisible}
        onClose={() => setSidebarVisible(false)}
        navigation={navigation}
      />

      <View style={{ flex: 1, padding: 16 }}>
        {cart.length === 0 ? (
          <Text
            style={{
              textAlign: "center",
              marginTop: 30,
              fontSize: 16,
              color: darkMode ? "#fff" : "#5B6A86",
            }}
          >
            Your cart is empty
          </Text>
        ) : (
          <>
            <FlatList
              data={cart}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View
                  style={{
                    backgroundColor: darkMode ? "#3D4961" : "#FFFFFF",
                    padding: 14,
                    borderRadius: 18,
                    marginBottom: 12,
                    flexDirection: "row",
                    elevation: 2,
                  }}
                >
                  <View
                    style={{
                      width: 90,
                      height: 90,
                      borderRadius: 14,
                      backgroundColor: darkMode ? "#55627D" : "#F6FBFF",
                      justifyContent: "center",
                      alignItems: "center",
                      marginRight: 14,
                    }}
                  >
                    <Image
                      source={item.image}
                      style={{
                        width: 70,
                        height: 70,
                        resizeMode: "contain",
                      }}
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        fontWeight: "800",
                        fontSize: 16,
                        color: darkMode ? "#fff" : "#5B6A86",
                      }}
                    >
                      {item.name}
                    </Text>

                    <Text
                      style={{
                        color: darkMode ? "#DDE8F5" : "#A7D8FF",
                        marginVertical: 4,
                      }}
                    >
                      Rp {item.price.toLocaleString("id-ID")}
                    </Text>

                    <Text
                      style={{
                        color: darkMode ? "#fff" : "#5B6A86",
                        marginBottom: 4,
                      }}
                    >
                      Qty: {item.qty}
                    </Text>

                    <Text
                      style={{
                        color: darkMode ? "#fff" : "#5B6A86",
                        marginBottom: 8,
                      }}
                    >
                      Subtotal: Rp{" "}
                      {(item.price * item.qty).toLocaleString("id-ID")}
                    </Text>

                    <View
                      style={{ flexDirection: "row", alignItems: "center" }}
                    >
                      <TouchableOpacity
                        onPress={() => decreaseQty(item.id)}
                        style={{
                          backgroundColor: "#DCEEFF",
                          paddingHorizontal: 12,
                          paddingVertical: 6,
                          borderRadius: 8,
                          marginRight: 8,
                        }}
                      >
                        <Text>-</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        onPress={() => addToCart(item)}
                        style={{
                          backgroundColor: "#A7D8FF",
                          paddingHorizontal: 12,
                          paddingVertical: 6,
                          borderRadius: 8,
                          marginRight: 8,
                        }}
                      >
                        <Text>+</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        onPress={() => removeCartItem(item.id)}
                        style={{
                          backgroundColor: "#FDECF3",
                          paddingHorizontal: 12,
                          paddingVertical: 6,
                          borderRadius: 8,
                        }}
                      >
                        <Text>×</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            />

            <View
              style={{
                backgroundColor: darkMode ? "#3D4961" : "#FFFFFF",
                padding: 16,
                borderRadius: 18,
              }}
            >
              {cart.map((item) => (
                <View
                  key={item.id}
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: 6,
                  }}
                >
                  <Text style={{ color: darkMode ? "#fff" : "#5B6A86" }}>
                    {item.name} ({item.qty}x)
                  </Text>
                  <Text style={{ color: darkMode ? "#fff" : "#5B6A86" }}>
                    Rp {(item.price * item.qty).toLocaleString("id-ID")}
                  </Text>
                </View>
              ))}

              <View
                style={{
                  borderTopWidth: 1,
                  borderTopColor: darkMode ? "#60708C" : "#E6F3FF",
                  marginTop: 10,
                  paddingTop: 10,
                }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "800",
                    color: darkMode ? "#fff" : "#5B6A86",
                    marginBottom: 12,
                  }}
                >
                  Total: Rp {total.toLocaleString("id-ID")}
                </Text>

                <TouchableOpacity
                  onPress={handleCheckout}
                  style={{
                    backgroundColor: "#A7D8FF",
                    paddingVertical: 12,
                    borderRadius: 12,
                  }}
                >
                  <Text
                    style={{
                      color: "#fff",
                      textAlign: "center",
                      fontWeight: "bold",
                    }}
                  >
                    Checkout
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      </View>
    </View>
  );
}
