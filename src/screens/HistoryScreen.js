import React, { useContext, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  TextInput,
  PanResponder,
} from "react-native";
import { StoreContext } from "../context/StoreContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function HistoryScreen({ navigation }) {
  const { history, darkMode } = useContext(StoreContext);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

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

  const filteredHistory = useMemo(() => {
    let result = history.filter((item) =>
      item.id.toLowerCase().includes(search.toLowerCase()),
    );

    if (filter === "highest") {
      result = [...result].sort((a, b) => b.total - a.total);
    } else if (filter === "lowest") {
      result = [...result].sort((a, b) => a.total - b.total);
    } else if (filter === "latest") {
      result = [...result];
    }

    return result;
  }, [history, search, filter]);

  return (
    <View
      {...panResponder.panHandlers}
      style={{ flex: 1, backgroundColor: darkMode ? "#2F3A52" : "#F8FCFF" }}
    >
      <Navbar
        title="History"
        onMenuPress={() => setSidebarVisible(true)}
        navigation={navigation}
      />

      <Sidebar
        visible={sidebarVisible}
        onClose={() => setSidebarVisible(false)}
        navigation={navigation}
      />

      <View style={{ flex: 1, padding: 16 }}>
        <TextInput
          placeholder="Search by Transaction ID"
          placeholderTextColor={darkMode ? "#D6E4F0" : "#9DB3C8"}
          value={search}
          onChangeText={setSearch}
          style={{
            backgroundColor: darkMode ? "#3D4961" : "#FFFFFF",
            borderRadius: 14,
            paddingHorizontal: 14,
            paddingVertical: 12,
            marginBottom: 14,
            color: darkMode ? "#fff" : "#5B6A86",
          }}
        />

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 14,
          }}
        >
          {["all", "latest", "highest", "lowest"].map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setFilter(item)}
              style={{
                backgroundColor:
                  filter === item
                    ? "#A7D8FF"
                    : darkMode
                      ? "#3D4961"
                      : "#FFFFFF",
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderRadius: 10,
              }}
            >
              <Text
                style={{
                  color:
                    filter === item ? "#fff" : darkMode ? "#fff" : "#5B6A86",
                  fontWeight: "700",
                  fontSize: 12,
                }}
              >
                {item.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filteredHistory.length === 0 ? (
          <Text
            style={{
              textAlign: "center",
              marginTop: 30,
              fontSize: 16,
              color: darkMode ? "#fff" : "#5B6A86",
            }}
          >
            No transaction history yet
          </Text>
        ) : (
          <FlatList
            data={filteredHistory}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("DetailHistory", { transaction: item })
                }
                style={{
                  backgroundColor: darkMode ? "#3D4961" : "#FFFFFF",
                  padding: 16,
                  borderRadius: 18,
                  marginBottom: 12,
                  elevation: 2,
                }}
              >
                <Text
                  style={{
                    fontWeight: "800",
                    fontSize: 16,
                    color: darkMode ? "#fff" : "#5B6A86",
                  }}
                >
                  ID: {item.id}
                </Text>
                <Text
                  style={{
                    marginTop: 6,
                    color: darkMode ? "#DDE8F5" : "#7B90A8",
                  }}
                >
                  Date: {item.date}
                </Text>
                <Text
                  style={{
                    marginTop: 4,
                    color: darkMode ? "#DDE8F5" : "#7B90A8",
                  }}
                >
                  Items: {item.items.length}
                </Text>
                <Text
                  style={{
                    marginTop: 6,
                    color: darkMode ? "#DDE8F5" : "#A7D8FF",
                    fontWeight: "700",
                  }}
                >
                  Total: Rp {item.total.toLocaleString("id-ID")}
                </Text>
              </TouchableOpacity>
            )}
          />
        )}
      </View>
    </View>
  );
}
