import React, { useContext, useRef, useState } from "react";
import { View, Text, FlatList, Image, PanResponder } from "react-native";
import { StoreContext } from "../context/StoreContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function DetailHistoryScreen({ route, navigation }) {
  const { transaction } = route.params;
  const { darkMode } = useContext(StoreContext);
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

  return (
    <View
      {...panResponder.panHandlers}
      style={{
        flex: 1,
        backgroundColor: darkMode ? "#2F3A52" : "#F8FCFF",
      }}
    >
      <Navbar
        title="Detail History"
        onMenuPress={() => setSidebarVisible(true)}
        navigation={navigation}
      />

      <Sidebar
        visible={sidebarVisible}
        onClose={() => setSidebarVisible(false)}
        navigation={navigation}
      />

      <View style={{ flex: 1, padding: 16 }}>
        <View
          style={{
            backgroundColor: darkMode ? "#3D4961" : "#FFFFFF",
            padding: 16,
            borderRadius: 18,
            marginBottom: 14,
            elevation: 2,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "800",
              color: darkMode ? "#fff" : "#5B6A86",
            }}
          >
            Transaction ID: {transaction.id}
          </Text>
          <Text
            style={{ marginTop: 6, color: darkMode ? "#DDE8F5" : "#7B90A8" }}
          >
            Date: {transaction.date}
          </Text>
          <Text
            style={{
              marginTop: 6,
              color: darkMode ? "#DDE8F5" : "#A7D8FF",
              fontWeight: "700",
            }}
          >
            Total: Rp {transaction.total.toLocaleString("id-ID")}
          </Text>
        </View>

        <FlatList
          data={transaction.items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={{
                backgroundColor: darkMode ? "#3D4961" : "#FFFFFF",
                padding: 14,
                borderRadius: 18,
                marginBottom: 12,
                elevation: 2,
                flexDirection: "row",
              }}
            >
              <View
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: 16,
                  backgroundColor: darkMode ? "#55627D" : "#F6FBFF",
                  justifyContent: "center",
                  alignItems: "center",
                  marginRight: 14,
                }}
              >
                <Image
                  source={item.image}
                  style={{ width: 70, height: 70, resizeMode: "contain" }}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontWeight: "800",
                    color: darkMode ? "#fff" : "#5B6A86",
                    fontSize: 15,
                  }}
                >
                  {item.name}
                </Text>
                <Text
                  style={{
                    marginTop: 4,
                    color: darkMode ? "#DDE8F5" : "#7B90A8",
                  }}
                >
                  Price: Rp {item.price.toLocaleString("id-ID")}
                </Text>
                <Text
                  style={{
                    marginTop: 4,
                    color: darkMode ? "#DDE8F5" : "#7B90A8",
                  }}
                >
                  Qty: {item.qty}
                </Text>
                <Text
                  style={{
                    marginTop: 4,
                    color: darkMode ? "#DDE8F5" : "#A7D8FF",
                    fontWeight: "700",
                  }}
                >
                  Subtotal: Rp {(item.price * item.qty).toLocaleString("id-ID")}
                </Text>
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
}
