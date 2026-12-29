import React from "react";

import {
  View,
  SafeAreaView,
  Image,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AntDesign } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";

export default function GuestPage() {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{ backgroundColor: "rgba(239,239,239,1)" }}>
      <ScrollView>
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
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <AntDesign name="left" size={24} color="black" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="ios-share-outline" size={24} color="black" />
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
                fontWeight: "Semi Bold",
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
                fontSize: 24,
                color: "black",
                lineHeight: 30,
                top: 20,
                marginBottom: 30,
              }}
            >
              在学デジタルバッジ
            </Text>
            <Text
              style={{
                fontFamily: "Roboto",
                fontWeight: "medium",
                fontSize: 17,
                letterSpacing: 1,
                color: "rgba(180,180,180,1)",
                marginBottom: 40,
              }}
            >
              ( ゲストページ )
            </Text>
          </View>
          <View
            style={{
              alignItems: "flex-start",
              justifyContent: "center",
              top: 50,
              left: 40,
            }}
          >
            <Image
              source={require("../asset/GuestPageInformation.png")}
              style={{ width: "80%", height: 300 }}
            />
            <Text
              style={{
                fontFamily: "Abel",
                fontSize: 20,
                lineHeight: 28,
                color: "rgba(142,142,147,1)",
                top: 15,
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
                top: 25,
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
                top: 35,
                marginBottom: 15,
              }}
            >
              private policy
            </Text>

            <TouchableOpacity
              onPress={() => navigation.navigate("GuestPageScreen")}
            >
              <View
                style={{
                  marginBottom: 150,
                }}
              >
                <View
                  style={{
                    backgroundColor: "rgba(0,182,18,1)",
                    height: 64,
                    top: 80,
                    borderRadius: 12,
                    alignItems: "center",
                    justifyContent: "center",
                    width: Dimensions.get("window").width * 0.8,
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
                    ゲストページを編集
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
