import React, { useContext, useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  PanResponder,
  Animated,
} from "react-native";
import { StoreContext } from "../context/StoreContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function SwipeableWishlistItem({
  item,
  darkMode,
  moveWishlistToCart,
  removeWishlist,
}) {
  const translateX = useRef(new Animated.Value(0)).current;

  const resetPosition = () => {
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  };

  const handleDelete = () => {
    Animated.timing(translateX, {
      toValue: 400,
      duration: 180,
      useNativeDriver: true,
    }).start(() => {
      removeWishlist(item.id);
      translateX.setValue(0);
    });
  };

  const handleMoveToCart = () => {
    Animated.timing(translateX, {
      toValue: -400,
      duration: 180,
      useNativeDriver: true,
    }).start(() => {
      moveWishlistToCart(item);
      translateX.setValue(0);
    });
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 15,
      onPanResponderMove: (_, gesture) => {
        translateX.setValue(gesture.dx);
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > 80) {
          handleDelete();
        } else if (gesture.dx < -80) {
          handleMoveToCart();
        } else {
          resetPosition();
        }
      },
    }),
  ).current;

  return (
    <View style={{ marginBottom: 12 }}>
      <View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          flexDirection: "row",
          borderRadius: 18,
          overflow: "hidden",
        }}
      >
        {/* Swipe kanan -> delete */}
        <View
          style={{
            flex: 1,
            backgroundColor: "#FDECF3",
            justifyContent: "center",
            alignItems: "flex-start",
            paddingLeft: 20,
          }}
        >
          <Text style={{ color: "#C97A9A", fontWeight: "700" }}>Delete</Text>
        </View>

        {/* Swipe kiri -> cart */}
        <View
          style={{
            flex: 1,
            backgroundColor: "#EAF6FF",
            justifyContent: "center",
            alignItems: "flex-end",
            paddingRight: 20,
          }}
        >
          <Text style={{ color: "#7BA8C7", fontWeight: "700" }}>
            Move to Cart
          </Text>
        </View>
      </View>

      <Animated.View
        {...panResponder.panHandlers}
        style={{
          transform: [{ translateX }],
          backgroundColor: darkMode ? "#3D4961" : "#FFFFFF",
          padding: 14,
          borderRadius: 18,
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

        <View style={{ flex: 1, justifyContent: "center" }}>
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
              marginTop: 6,
            }}
          >
            Rp {item.price.toLocaleString("id-ID")}
          </Text>

          <Text
            style={{
              marginTop: 8,
              color: darkMode ? "#DDE8F5" : "#9AB2C7",
              fontSize: 12,
            }}
          >
            Swipe right to delete • Swipe left to add cart
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

export default function WishlistScreen({ navigation }) {
  const { wishlist, moveWishlistToCart, removeWishlist, darkMode } =
    useContext(StoreContext);

  const [sidebarVisible, setSidebarVisible] = useState(false);

  const screenPanResponder = useRef(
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
      {...screenPanResponder.panHandlers}
      style={{ flex: 1, backgroundColor: darkMode ? "#2F3A52" : "#F8FCFF" }}
    >
      <Navbar
        title="Wishlist"
        onMenuPress={() => setSidebarVisible(true)}
        navigation={navigation}
      />

      <Sidebar
        visible={sidebarVisible}
        onClose={() => setSidebarVisible(false)}
        navigation={navigation}
      />

      <View style={{ flex: 1, padding: 16 }}>
        {wishlist.length === 0 ? (
          <Text
            style={{
              textAlign: "center",
              marginTop: 30,
              fontSize: 16,
              color: darkMode ? "#fff" : "#5B6A86",
            }}
          >
            Your whislist is empty
          </Text>
        ) : (
          <FlatList
            data={wishlist}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <SwipeableWishlistItem
                item={item}
                darkMode={darkMode}
                moveWishlistToCart={moveWishlistToCart}
                removeWishlist={removeWishlist}
              />
            )}
          />
        )}
      </View>
    </View>
  );
}
