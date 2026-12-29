import React from "react";

import {
  View,
  SafeAreaView,
  Image,
  Text,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function MyProfile() {
  const navigation = useNavigation();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "rgba(40,43,51,1)",
      }}
    >
      <View
        style={{
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "flex-start",
          backgroundColor: "rgba(40,43,51,1)",
          width: "100%",
          height: "100%",
        }}
      >
        <Text
          style={{
            fontSize: 17,
            fontFamily: "Roboto",
            fontWeight: "medium",
            letterSpacing: 1,
            color: "rgba(255,255,255,1)",
            textAlign: "center",
            justifyContent: "center",
            left: 34,
            top: 30,
            marginBottom: 50,
            textTransform: "uppercase",
          }}
        >
          My Badge
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("BadgeDetailScreen")}
          style={{ height: 164 }}
        >
          <View
            style={{
              display: "flex",
              flexDirection: "column",
              marginBottom: 6,
              left: 34,
            }}
          >
            <Image
              style={{
                width: 139,
                height: 138,
              }}
              source={require("../asset/UTImage.png")}
            />
            <Text
              style={{
                fontSize: 11,
                fontFamily: "Roboto",
                fontWeight: "medium",
                letterSpacing: 1,
                color: "rgba(255, 255, 255, 0.44)",
                textAlign: "center",
                justifyContent: "center",
                width: 137,
                height: 16,
                textTransform: "uppercase",
                top: 10,
              }}
            >
              東京大学在学バッジ
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
