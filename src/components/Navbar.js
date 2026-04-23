import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StoreContext } from "../context/StoreContext";

export default function Navbar({ title, onMenuPress, navigation }) {
  const { cart, darkMode } = useContext(StoreContext);

  const bg = darkMode ? "#344055" : "#A7D8FF";

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={bg} />
      <SafeAreaView edges={["top"]} style={{ backgroundColor: bg }}>
        <View
          style={{
            height: 52,
            paddingHorizontal: 16,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <TouchableOpacity onPress={onMenuPress}>
            <Text style={{ color: "#fff", fontSize: 22, fontWeight: "bold" }}>
              ☰
            </Text>
          </TouchableOpacity>

          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "800" }}>
            {title}
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate("Cart")}
            style={{ position: "relative" }}
          >
            <Text style={{ color: "#fff", fontSize: 20 }}>🛒</Text>

            {cart.length > 0 && (
              <View
                style={{
                  position: "absolute",
                  top: -6,
                  right: -10,
                  backgroundColor: "#F6A6C1",
                  minWidth: 17,
                  height: 17,
                  borderRadius: 8.5,
                  justifyContent: "center",
                  alignItems: "center",
                  paddingHorizontal: 4,
                }}
              >
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 9,
                    fontWeight: "bold",
                  }}
                >
                  {cart.length}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}
