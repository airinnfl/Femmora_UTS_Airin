import React, { useContext, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  PanResponder,
} from "react-native";
import Swiper from "react-native-swiper";
import { StoreContext } from "../context/StoreContext";
import { products } from "../data/products";
import { banners } from "../data/banners";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function HomeScreen({ navigation }) {
  const { addToCart, darkMode } = useContext(StoreContext);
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
        title="Femmora"
        onMenuPress={() => setSidebarVisible(true)}
        navigation={navigation}
      />

      <Sidebar
        visible={sidebarVisible}
        onClose={() => setSidebarVisible(false)}
        navigation={navigation}
      />

      <View style={{ height: 190, marginTop: 10 }}>
        <Swiper autoplay showsPagination activeDotColor="#A7D8FF">
          {banners.map((banner) => (
            <View key={banner.id} style={{ paddingHorizontal: 12 }}>
              <Image
                source={banner.image}
                style={{
                  width: "100%",
                  height: 170,
                  borderRadius: 16,
                }}
                resizeMode="cover"
              />
            </View>
          ))}
        </Swiper>
      </View>

      <View
        style={{
          paddingHorizontal: 16,
          paddingTop: 14,
          paddingBottom: 6,
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "800",
            color: darkMode ? "#fff" : "#5B6A86",
          }}
        >
          Best Products For You
        </Text>

        <TouchableOpacity onPress={() => navigation.navigate("History")}>
          <Text
            style={{
              color: darkMode ? "#DDE8F5" : "#A0CFEF",
              fontWeight: "700",
            }}
          >
            History
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <ProductCard item={item} addToCart={addToCart} />
        )}
      />
    </View>
  );
}
