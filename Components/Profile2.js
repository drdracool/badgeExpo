import React from "react";

import { Image, Text, View, SafeAreaView } from "react-native";

export default function Profile2({ navigation }) {
  // useFocusEffect(
  //   React.useCallback(() => {
  //     alert("Screen was focused");
  //     // Do something when the screen is focused
  //     return () => {
  //       alert("Screen was unfocused");
  //       // Do something when the screen is unfocused
  //       // Useful for cleanup functions
  //     };
  //   }, [])
  // );
  // const [fontsLoaded] = useFonts({
  //   Abel: require("../asset/fonts/Abel/Abel-Regular.ttf"),
  //   Roboto: require("../asset/fonts/Roboto/Roboto-Regular.ttf"),
  // });

  // useEffect(() => {
  //   async function prepare() {
  //     await SplashScreen.preventAutoHideAsync();
  //   }
  //   prepare();
  // }, []);

  // const onLayoutRootView = useCallback(async () => {
  //   if (fontsLoaded) {
  //     await SplashScreen.hideAsync();
  //   }
  // }, [fontsLoaded]);

  // if (!fontsLoaded) {
  //   return null;
  // }

  return (
    <SafeAreaView style={{ backgroundColor: "rgba(40,43,51,1)" }}>
      <View
        style={{
          justifyContent: "flex-start",
          alignItems: "flex-start",
          backgroundColor: "rgba(40,43,51,1)",
          left: 30,
        }}
      >
        <View
          style={{
            top: "20%",
            marginBottom: 300,
          }}
        >
          <Image
            style={{
              width: 189.81,
              height: 61.36,
              marginBottom: 26,
            }}
            source={require("../asset/logo.png")}
          />
          <Text
            style={{
              fontSize: 24,
              fontFamily: "Abel",
              fontWeight: "400",
              lineHeight: 32,
              color: "rgba(255, 255, 255, 1)",
            }}
          >
            次世代の{"\n"}信頼管理システム
          </Text>
        </View>

        <Text
          style={{
            fontSize: 17,
            fontFamily: "Roboto",
            fontWeight: "500",
            letterSpacing: 1,
            color: "rgba(255, 255, 255, 1)",
            marginBottom: 25,
            textTransform: "uppercase",
          }}
        >
          Connect From
        </Text>
        <View
          style={{
            flexDirection: "row",
            marginBottom: 150,
          }}
        >
          <View
            style={{
              alignContent: "center",
              justifyContent: "center",
              backgroundColor: "rgba(47,51,60,1)",
              marginRight: 20,
              borderRadius: 8,
              width: 148,
              height: 208,
            }}
          >
            <Image
              style={{
                width: 142,
                height: 143,
                alignSelf: "center",
              }}
              source={require("../asset/Connection1Image.png")}
            />
          </View>
          <View
            style={{
              alignContent: "center",
              justifyContent: "center",
              backgroundColor: "rgba(0,82,255,1)",
              borderRadius: 8,
              width: 148,
              height: 208,
              marginRight: 20,
            }}
          >
            <Image
              style={{
                width: 126,
                height: 127,
                alignSelf: "center",
              }}
              source={require("../asset/Connection2Image.png")}
            />
          </View>
          <View
            style={{
              backgroundColor: "rgba(196,196,196,1)",
              width: 148,
              height: 208,
              borderRadius: 8,
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
