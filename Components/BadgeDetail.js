import React from "react";

import {
  View,
  SafeAreaView,
  Image,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

import { AntDesign } from "@expo/vector-icons";

export default function BadgeDetail() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{ backgroundColor: "rgba(40,43,51,1)" }}>
      <ScrollView>
        <View style={{ backgroundColor: "rgba(40,43,51,1)" }}>
          {/* <View
            style={{
              paddingLeft: 30,
              paddingRight: 37,
              justifyContent: "space-between",
              flexDirection: "row",
              alignItems: "stretch",
            }}
          >
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <AntDesign name="left" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity>
              <AntDesign name="setting" size={24} color="white" />
            </TouchableOpacity>
          </View> */}

          <View
            style={{ alignItems: "center", justifyContent: "center", top: 37 }}
          >
            <Image
              style={{ width: 118, height: 118 }}
              source={require("../asset/UTImage.png")}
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
              東京大学 大学法人
            </Text>
            <Text
              style={{
                fontFamily: "Inter",
                fontSize: 24,
                lineHeight: 30,
                color: "white",
                top: 20,
                marginBottom: 40,
              }}
            >
              東京大学在学バッジ
            </Text>
          </View>

          <View
            style={{
              alignItems: "flex-start",
              justifyContent: "center",
              left: "14%",
              top: 41,
            }}
          >
            <Text
              style={{
                fontFamily: "Roboto",
                letterSpacing: 1,
                fontSize: 17,
                fontWeight: "black",
                color: "white",
                top: 5,
              }}
            >
              スマート学生証
            </Text>
            <Image
              style={{
                width: "84%",
                height: 181,
                left: -25,
                top: 6,
                marginBottom: 35,
              }}
              source={require("../asset/StudentCard.png")}
            />
            <Text
              style={{
                fontFamily: "Roboto",
                letterSpacing: 1,
                fontWeight: "black",
                fontSize: 17,
                color: "white",
                top: 5,
              }}
            >
              スマート証明を発行
            </Text>
            <Image
              style={{
                width: "84%",
                height: 181,
                left: -25,
                top: 6,
                marginBottom: 35,
              }}
              source={require("../asset/Certification.png")}
            />
            <View
              style={{
                flexDirection: "row",
                alignContent: "space-between",
                justifyContent: "center",
                top: 5,
              }}
            >
              <Text
                style={{
                  fontFamily: "Roboto",
                  fontSize: 17,
                  fontWeight: "black",
                  letterSpacing: 1,
                  color: "white",
                }}
              >
                スマートアクセス
              </Text>
              <Text
                style={{
                  fontFamily: "Roboto",
                  fontWeight: "Black",
                  fontSize: 13,
                  letterSpacing: 1,
                  color: "rgba(112,112,112,1)",
                  left: 90,
                }}
              >
                See All
              </Text>
            </View>
            <Image
              style={{
                width: "80%",
                height: 181,
                left: 0,
                top: 15,
                marginBottom: 35,
              }}
              source={require("../asset/SmartAccess.png")}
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
              university of Tokyo home page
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

          <TouchableOpacity
            onPress={() => navigation.navigate("GuestPageScreen")}
          >
            <View
              style={{
                backgroundColor: "rgba(0,127,182,1)",
                width: "75%",
                height: 64,
                top: 100,
                left: 55,
                marginBottom: 120,
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: "Roboto",
                  fontWeight: "bold",
                  fontSize: 15,
                  letterSpacing: 1,
                  color: "white",
                }}
              >
                ゲストページを見る
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
