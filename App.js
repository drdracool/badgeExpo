import React, { useState, useEffect, useCallback } from "react";

import {
  StyleSheet,
  View,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { AntDesign } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";

import Profile1 from "./Components/Profile1";
import Profile2 from "./Components/Profile2";
import Tabs from "./navigation/tabs";
import BadgeDetail from "./Components/BadgeDetail";
import GuestPage from "./Components/GuestPage";
import UserInformation from "./Components/UserInformation";
import ExhibitionDetail from "./Components/ExhibitionDetail";
import KeioUDetail from "./Components/KeioUDetail";

function ProfileScreen1() {
  const navigation = useNavigation();

  return (
    <TouchableWithoutFeedback
      onPress={() => navigation.navigate("ProfileScreen2")}
    >
      <View>
        <Profile1 />
      </View>
    </TouchableWithoutFeedback>
  );
}

function ProfileScreen2() {
  const navigation = useNavigation();

  return (
    <TouchableWithoutFeedback onPress={() => navigation.navigate("HomeScreen")}>
      <View>
        <Profile2 />
      </View>
    </TouchableWithoutFeedback>
  );
}

const Stack = createNativeStackNavigator();

function App() {
  const [fontsLoaded] = useFonts({
    Abel: require("./asset/fonts/Abel/Abel-Regular.ttf"),
    Roboto: require("./asset/fonts/Roboto/Roboto-Regular.ttf"),
    Inter: require("./asset/fonts/Inter/static/Inter-Regular.ttf"),
  });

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
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="ProfileScreen1">
          <Stack.Screen
            name="ProfileScreen1"
            component={ProfileScreen1}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ProfileScreen2"
            component={ProfileScreen2}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="HomeScreen"
            component={Tabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="BadgeDetailScreen"
            component={BadgeDetail}
            options={() => ({
              headerTitle: "",
              headerStyle: { backgroundColor: "rgba(40,43,51,1)" },
              headerTintColor: "white",
              headerBackTitleVisible: false,

              headerRight: () => (
                <TouchableOpacity>
                  <AntDesign name="setting" size={24} color="white" />
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="GuestPageScreen"
            component={GuestPage}
            options={() => ({
              headerTitle: "",
              headerStyle: { backgroundColor: "rgba(239,239,239,1)" },
              headerTintColor: "black",
              headerBackTitleVisible: false,

              headerRight: () => (
                <TouchableOpacity>
                  <Ionicons name="ios-share-outline" size={24} color="black" />
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="UserInformationScreen"
            component={UserInformation}
            options={() => ({
              headerTitle: "",
              headerStyle: { backgroundColor: "rgba(40,43,51,1)" },
              headerTintColor: "white",
              headerBackTitle: "FIND PEOPLE",
              headerBackTitleStyle: {
                fontFamily: "Roboto",
                fontSize: 17,
              },
              headerRight: () => (
                <TouchableOpacity>
                  <AntDesign name="setting" size={25} color="white" />
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="ExhibitionDetailScreen"
            component={ExhibitionDetail}
            options={() => ({
              headerTitle: "",
              headerStyle: { backgroundColor: "white" },
              headerTintColor: "black",
              headerBackTitle: "MY BADGES",
              headerBackTitleStyle: {
                fontFamily: "Roboto",
                fontSize: 17,
              },
              headerRight: () => (
                <TouchableOpacity>
                  <Ionicons name="ios-share-outline" size={24} color="black" />
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen
            name="KeioUDetailScreen"
            component={KeioUDetail}
            options={() => ({
              headerTitle: "",
              headerStyle: { backgroundColor: "rgba(239,239,239,1)" },
              headerTintColor: "black",
              headerBackTitle: "MY BADGES",
              headerBackTitleStyle: {
                fontFamily: "Roboto",
                fontSize: 17,
              },
              headerRight: () => (
                <TouchableOpacity>
                  <Ionicons name="ios-share-outline" size={24} color="black" />
                </TouchableOpacity>
              ),
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
