import React, { useContext, useRef, useState } from "react";
import { View, Text, Image, PanResponder } from "react-native";
import { StoreContext } from "../context/StoreContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function ProfileScreen({ navigation }) {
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
      style={{ flex: 1, backgroundColor: darkMode ? "#101827" : "#EEF8FF" }}
    >
      <Navbar
        title="Profile"
        onMenuPress={() => setSidebarVisible(true)}
        navigation={navigation}
      />

      <Sidebar
        visible={sidebarVisible}
        onClose={() => setSidebarVisible(false)}
        navigation={navigation}
      />

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <View
          style={{
            width: "100%",
            backgroundColor: darkMode ? "#1E2638" : "#FFFFFF",
            borderRadius: 20,
            padding: 24,
            alignItems: "center",
            elevation: 3,
          }}
        >
          <Image
            source={require("../../assets/images/profile.png")}
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              marginBottom: 18,
              borderWidth: 3,
              borderColor: "#74C3FF",
            }}
          />

          <Text
            style={{
              fontSize: 22,
              fontWeight: "800",
              color: darkMode ? "#fff" : "#22324C",
              marginBottom: 8,
            }}
          >
            Airin Frantrishia Lay
          </Text>

          <Text
            style={{
              fontSize: 16,
              color: darkMode ? "#DCE4F5" : "#5B6A86",
              marginBottom: 6,
            }}
          >
            NIM: 00000093892
          </Text>
        </View>
      </View>
    </View>
  );
}
