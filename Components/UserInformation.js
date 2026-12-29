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

export default function UserInformation() {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{ backgroundColor: "rgba(40,43,51,1)" }}>
      <ScrollView>
        <View
          style={{
            backgroundColor: "rgba(40,43,51,1)",
          }}
        >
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
          {/* <AntDesign name="left" size={30} color="white" />
              <Text
                style={{
                  fontFamily: "Roboto",
                  fontWeight: "medium",
                  color: "white",
                  fontSize: 17,
                  left: 10,
                  letterSpacing: 1,
                }}
              >
                FIND PEOPLE
              </Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <AntDesign name="setting" size={25} color="white" />
            </TouchableOpacity>
          </View> */}

          <View style={{ alignItems: "center", justifyContent: "center" }}>
            <Image
              style={{
                width: "84%",
                height: 137,
                top: 30,
                borderRadius: 12,
                marginBottom: 40,
              }}
              source={require("../asset/Ikeda.png")}
            />
          </View>

          <View
            style={{
              alignItems: "flex-start",
              justifyContent: "center",
              left: 32,
              top: 25,
            }}
          >
            <Text
              style={{
                fontFamily: "Roboto",
                fontSize: 17,
                fontWeight: "medium",
                color: "white",
                letterSpacing: 1,
                marginBottom: 23,
              }}
            >
              BADGES
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              alignContent: "space-around",
              justifyContent: "center",
              flex: 1,
              left: 10,
              top: 25,
            }}
          >
            <View
              style={{
                flexDirection: "column",
                alignContent: "space-around",
                flex: 1,
              }}
            >
              <TouchableOpacity
                onPress={() => navigation.navigate("ExhibitionDetailScreen")}
              >
                <View
                  style={{
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 36,
                  }}
                >
                  <Image
                    style={{ width: 140, height: 140 }}
                    source={require("../asset/Exhibition.png")}
                  />
                  <Text
                    style={{
                      fontFamily: "Roboto",
                      fontWeight: "medium",
                      fontSize: 11,
                      letterSpacing: 1,
                      color: "rgba(142,142,147,1)",
                      top: 9,
                    }}
                  >
                    東大制作展2021記念
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate("KeioUDetailScreen")}
              >
                <View
                  style={{
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 36,
                  }}
                >
                  <Image
                    style={{ width: 140, height: 140 }}
                    source={require("../asset/KeioU.png")}
                  />
                  <Text
                    style={{
                      fontFamily: "Roboto",
                      fontWeight: "medium",
                      fontSize: 11,
                      letterSpacing: 1,
                      color: "rgba(142,142,147,1)",
                      top: 9,
                    }}
                  >
                    慶應大学卒業記念
                  </Text>
                </View>
              </TouchableOpacity>
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 36,
                }}
              >
                <Image
                  style={{
                    width: 140,
                    height: 140,
                  }}
                  source={require("../asset/TOEIC.png")}
                />
                <Text
                  style={{
                    fontFamily: "Roboto",
                    fontWeight: "medium",
                    fontSize: 11,
                    letterSpacing: 1,
                    color: "rgba(142,142,147,1)",
                    top: 9,
                  }}
                >
                  TOEIC 2020
                </Text>
              </View>
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 36,
                }}
              >
                <Image
                  style={{
                    width: 140,
                    height: 140,
                  }}
                  source={require("../asset/SDGSeminar.png")}
                />
                <Text
                  style={{
                    fontFamily: "Roboto",
                    fontWeight: "medium",
                    fontSize: 11,
                    letterSpacing: 1,
                    color: "rgba(142,142,147,1)",
                    top: 9,
                  }}
                >
                  SDGs seminer 2019 in tokyo
                </Text>
              </View>
            </View>
            <View
              style={{
                flexDirection: "column",
                flexWrap: "wrap",
                alignContent: "space-around",
                flex: 1,
              }}
            >
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 36,
                }}
              >
                <Image
                  style={{ width: 140, height: 140 }}
                  source={require("../asset/UTImage.png")}
                />
                <Text
                  style={{
                    fontFamily: "Roboto",
                    fontWeight: "medium",
                    fontSize: 11,
                    letterSpacing: 1,
                    color: "rgba(142,142,147,1)",
                    top: 9,
                  }}
                >
                  東京大学学生バッジ
                </Text>
              </View>
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 36,
                }}
              >
                <Image
                  style={{ width: 140, height: 140 }}
                  source={require("../asset/DrivingLicense.png")}
                />
                <Text
                  style={{
                    fontFamily: "Roboto",
                    fontWeight: "medium",
                    fontSize: 11,
                    letterSpacing: 1,
                    color: "rgba(142,142,147,1)",
                    top: 9,
                  }}
                >
                  自動車免許
                </Text>
              </View>
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 36,
                }}
              >
                <Image
                  style={{
                    width: 140,
                    height: 140,
                  }}
                  source={require("../asset/GoodDesign.png")}
                />
                <Text
                  style={{
                    fontFamily: "Roboto",
                    fontWeight: "medium",
                    fontSize: 11,
                    letterSpacing: 1,
                    color: "rgba(142,142,147,1)",
                    top: 9,
                  }}
                >
                  Good design 2019
                </Text>
              </View>
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 36,
                }}
              >
                <Image
                  style={{
                    width: 140,
                    height: 140,
                  }}
                  source={require("../asset/ArtMuseum.png")}
                />
                <Text
                  style={{
                    fontFamily: "Roboto",
                    fontWeight: "medium",
                    fontSize: 11,
                    letterSpacing: 1,
                    color: "rgba(142,142,147,1)",
                    top: 9,
                  }}
                >
                  静岡市美術館成立記念
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
