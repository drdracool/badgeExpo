import React from "react";

import {
  View,
  SafeAreaView,
  Image,
  Text,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

import { AntDesign } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";

export default function ExhibitionDetail() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{ backgroundColor: "rgba(239,239,239,1)", flex: 1 }}>
      <View style={{ backgroundColor: "rgba(239,239,239,1)" }}>
        {/* <View
          style={{
            paddingLeft: 30,
            paddingRight: 37,
            justifyContent: "space-between",
            flexDirection: "row",
            alignItems: "stretch",
          }}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 40,
            }}
          > */}
        {/* <AntDesign name="left" size={30} color="black" />
            <Text
              style={{
                fontFamily: "Roboto",
                fontWeight: "medium",
                color: "black",
                fontSize: 17,
                letterSpacing: 1,
                left: 10,
              }}
            >
              MY BADGES
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="ios-share-outline" size={24} color="black" />
          </TouchableOpacity>
        </View> */}

        <View
          style={{ alignItems: "center", justifyContent: "center", top: 33 }}
        >
          <Image
            style={{ width: 118, height: 118 }}
            source={require("../asset/KeioU.png")}
          />
          <Text
            style={{
              fontFamily: "Inter",
              fontWeight: "medium",
              fontSize: 10,
              lineHeight: 18,
              letterSpacing: "0.5%",
              color: "rgba(142,142,147,1)",
              top: 5,
            }}
          >
            慶應大学 大学法人
          </Text>
          <Text
            style={{
              fontFamily: "Inter",
              fontWeight: "semi bold",
              fontSize: 15,
              lineHeight: 18,
              letterSpacing: "0.5%",
              color: "rgba(175,175,178,1)",
              top: 5,
            }}
          >
            0x2B3...b75
          </Text>
          <Text
            style={{
              fontFamily: "Inter",
              fontWeight: 400,
              fontSize: 24,
              lineHeight: 30,
              color: "black",
              top: 20,
              marginBottom: 40,
            }}
          >
            慶應大学卒業記念バッジ
          </Text>
        </View>

        <View
          style={{
            alignItems: "flex-start",
            justifyContent: "center",
            left: 30,
            top: 30,
            marginBottom: 30,
          }}
        >
          <Text
            style={{
              fontFamily: "Roboto",
              fontWeight: "black",
              fontSize: 17,
              letterSpacing: 1,
              color: "black",
              top: 5,
            }}
          >
            2021卒業記念gallery
          </Text>
          <Image
            style={{
              width: "84%",
              height: 213,
              top: 15,
              marginBottom: 35,
            }}
            source={require("../asset/Gallery.png")}
          />

          <Text
            style={{
              fontFamily: "Abel",
              fontSize: 20,
              lineHeight: 28,
              color: "rgba(142,142,147,1)",
              top: 5,
              marginBottom: 15,
            }}
          >
            Keio University home page
          </Text>
          <Text
            style={{
              fontFamily: "Abel",
              fontSize: 20,
              lineHeight: 28,
              color: "rgba(142,142,147,1)",
              top: 5,
              marginBottom: 15,
            }}
          >
            about Badge3
          </Text>
          <Text
            style={{
              fontFamily: "Abel",
              fontSize: 20,
              lineHeight: 28,
              color: "rgba(142,142,147,1)",
              top: 5,
              marginBottom: 15,
            }}
          >
            private policy
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
