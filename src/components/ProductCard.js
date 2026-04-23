import React, { useContext } from "react";
import { View, Text, Image, TouchableOpacity, Alert } from "react-native";
import { StoreContext } from "../context/StoreContext";

export default function ProductCard({ item, addToCart }) {
  const { darkMode, wishlist, toggleWishlist } = useContext(StoreContext);

  const isWishlisted = wishlist.some((w) => w.id === item.id);

  const handleWishlist = () => {
    toggleWishlist(item);
    Alert.alert(
      "Wishlist",
      isWishlisted
        ? "Product removed from wishlist"
        : "Product added to wishlist",
    );
  };

  const handleCart = () => {
    addToCart(item);
    Alert.alert("Cart", "Product added to cart");
  };

  return (
    <View
      style={{
        flex: 1,
        margin: 10,
        backgroundColor: darkMode ? "#3D4961" : "#FFFFFF",
        borderRadius: 22,
        padding: 12,
        elevation: 4,
      }}
    >
      <View
        style={{
          backgroundColor: darkMode ? "#55627D" : "#F8FCFF",
          borderRadius: 18,
          padding: 10,
          marginBottom: 10,
        }}
      >
        <Image
          source={item.image}
          style={{ width: "100%", height: 120, resizeMode: "contain" }}
        />
      </View>

      <Text
        style={{
          fontWeight: "800",
          fontSize: 15,
          color: darkMode ? "#fff" : "#5B6A86",
        }}
      >
        {item.name}
      </Text>

      <Text
        style={{
          color: "#A7D8FF",
          fontWeight: "700",
          marginBottom: 10,
        }}
      >
        Rp {item.price.toLocaleString("id-ID")}
      </Text>

      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <TouchableOpacity
          onPress={handleWishlist}
          style={{
            width: "47%",
            backgroundColor: isWishlisted
              ? "#F6A6C1"
              : darkMode
                ? "#6B7A99"
                : "#FDECF3",
            paddingVertical: 10,
            borderRadius: 12,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 18,
              color: darkMode ? "#fff" : "#C97A9A",
              fontWeight: "bold",
            }}
          >
            ☆
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleCart}
          style={{
            width: "47%",
            backgroundColor: darkMode ? "#8ECDF4" : "#EAF6FF",
            paddingVertical: 10,
            borderRadius: 12,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 20,
              color: darkMode ? "#1F2A44" : "#5B6A86",
              fontWeight: "bold",
            }}
          >
            +
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
