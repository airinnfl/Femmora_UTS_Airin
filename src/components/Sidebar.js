import React, { useContext, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Animated,
  PanResponder,
  Dimensions,
  Pressable,
  Switch,
  Easing,
} from "react-native";
import { StoreContext } from "../context/StoreContext";

const SIDEBAR_WIDTH = 260;
const SCREEN_WIDTH = Dimensions.get("window").width;

export default function Sidebar({ visible, onClose, navigation }) {
  const { darkMode, setDarkMode } = useContext(StoreContext);

  const slideAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      openSidebar();
    }
  }, [visible]);

  const openSidebar = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 250,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(overlayAnim, {
        toValue: 1,
        duration: 250,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeSidebar = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: -SIDEBAR_WIDTH,
        duration: 250,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(overlayAnim, {
        toValue: 0,
        duration: 250,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  };

  const goTo = (screen) => {
    closeSidebar();
    setTimeout(() => {
      navigation.navigate(screen);
    }, 250);
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => {
        return Math.abs(gesture.dx) > 10;
      },
      onPanResponderMove: (_, gesture) => {
        if (gesture.dx < 0) {
          slideAnim.setValue(gesture.dx);

          const progress =
            1 - Math.min(Math.abs(gesture.dx) / SIDEBAR_WIDTH, 1);
          overlayAnim.setValue(progress);
        }
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -70) {
          closeSidebar();
        } else {
          Animated.parallel([
            Animated.timing(slideAnim, {
              toValue: 0,
              duration: 200,
              easing: Easing.out(Easing.ease),
              useNativeDriver: true,
            }),
            Animated.timing(overlayAnim, {
              toValue: 1,
              duration: 200,
              easing: Easing.out(Easing.ease),
              useNativeDriver: true,
            }),
          ]).start();
        }
      },
    }),
  ).current;

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="none">
      <View style={{ flex: 1, flexDirection: "row" }}>
        <Animated.View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.28)",
            opacity: overlayAnim,
          }}
        >
          <Pressable style={{ flex: 1 }} onPress={closeSidebar} />
        </Animated.View>

        <Animated.View
          {...panResponder.panHandlers}
          style={{
            width: SIDEBAR_WIDTH,
            height: "100%",
            backgroundColor: darkMode ? "#344055" : "#FFFFFF",
            padding: 20,
            transform: [{ translateX: slideAnim }],
            elevation: 12,
            shadowColor: "#000",
            shadowOpacity: 0.18,
            shadowRadius: 10,
            shadowOffset: { width: 2, height: 0 },
          }}
        >
          <Text
            style={{
              fontSize: 24,
              fontWeight: "800",
              color: darkMode ? "#DDE8F5" : "#8ECDF4",
              marginBottom: 24,
            }}
          >
            Femmora
          </Text>

          <TouchableOpacity
            onPress={() => goTo("Home")}
            style={{ paddingVertical: 14 }}
          >
            <Text
              style={{
                color: darkMode ? "#fff" : "#5B6A86",
                fontSize: 16,
                fontWeight: "700",
              }}
            >
              Home
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => goTo("Cart")}
            style={{ paddingVertical: 14 }}
          >
            <Text
              style={{
                color: darkMode ? "#fff" : "#5B6A86",
                fontSize: 16,
                fontWeight: "700",
              }}
            >
              Cart
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => goTo("Wishlist")}
            style={{ paddingVertical: 14 }}
          >
            <Text
              style={{
                color: darkMode ? "#fff" : "#5B6A86",
                fontSize: 16,
                fontWeight: "700",
              }}
            >
              Wishlist
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => goTo("History")}
            style={{ paddingVertical: 14 }}
          >
            <Text
              style={{
                color: darkMode ? "#fff" : "#5B6A86",
                fontSize: 16,
                fontWeight: "700",
              }}
            >
              History
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => goTo("Profile")}
            style={{ paddingVertical: 14 }}
          >
            <Text
              style={{
                color: darkMode ? "#fff" : "#5B6A86",
                fontSize: 16,
                fontWeight: "700",
              }}
            >
              Profile
            </Text>
          </TouchableOpacity>

          <View
            style={{
              marginTop: 24,
              padding: 14,
              borderRadius: 14,
              backgroundColor: darkMode ? "#44506A" : "#F7FBFF",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: darkMode ? "#fff" : "#5B6A86",
                fontWeight: "700",
              }}
            >
              Dark Mode
            </Text>
            <Switch value={darkMode} onValueChange={setDarkMode} />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
