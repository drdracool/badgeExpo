import React from "react";
import {
  StyleSheet,
  View,
  SafeAreaView,
  Image,
  Text,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AntDesign } from "@expo/vector-icons";

export default function FindPeople() {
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
      <View style={styles.Profile}>
        <View
          style={{
            width: "84%",
            height: 40,
            top: 11,
            left: 30,
            padding: 10,
            paddingLeft: 13,
            borderRadius: 12,
            backgroundColor: "rgba(255,255,255,0.12)",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          <AntDesign name="search1" size={20} color="white" />
          <Text
            style={{
              fontFamily: "Roboto",
              fontWeight: "medium",
              fontSize: 18,
              color: "rgba(255,255,255,0.44)",
              left: 15,
              fontWeight: "bold",
              letterSpacing: 1,
            }}
          >
            Address
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate("UserInformationScreen")}
          style={{ height: "17%", width: "84%" }}
        >
          <View style={{ flex: 1, width: "100%", height: "100%" }}>
            <Image
              source={require("../asset/Ikeda.png")}
              style={{
                width: "100%",
                height: "100%",
                top: 30,
                left: 30,
                borderRadius: 12,
              }}
            />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  Profile: {
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    backgroundColor: "rgba(40,43,51,1)",
    width: "100%",
    height: "100%",
  },
  BadgeComposition: {
    display: "flex",
    flexDirection: "column",
    marginBottom: 6,
  },

  BadgeCaption: {
    fontSize: 11,
    fontFamily: "Roboto",
    fontWeight: "500",
    letterSpacing: 1,
    color: "rgba(255, 255, 255, 0.44)",
    textAlign: "center",
    justifyContent: "center",
    width: 137,
    height: 16,
    marginBottom: 420,
    textTransform: "uppercase",
  },
});
