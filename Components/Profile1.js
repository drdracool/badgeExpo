import React from "react";
import { StyleSheet, View, SafeAreaView, Image } from "react-native";

export default function Profile1({ navigation }) {
  return (
    <SafeAreaView
      style={{ flex: 1, justifyContent: "space-between", alignItems: "center" }}
    >
      <View style={styles.Profile}>
        <View style={styles.Ellipse96} />
        <View style={styles.Ellipse95} />
        <View style={styles.Ellipse94} />
        <View style={styles.Rectangle11969} />
        <View style={styles.Rectangle11956} />
        <View style={styles.Rectangle11968} />
        <View style={styles.Rectangle11967} />
        <Image
          style={styles.badgeTitle}
          source={require("../asset/logo-black.png")}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  Profile: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    backgroundColor: "rgba(241,241,241,1)",
    width: 375,
    height: 812,
  },

  Rectangle11956: {
    position: "absolute",
    top: "90.02%",
    bottom: "8.59%",
    // left: "94%",
    right: -30,
    backgroundColor: "rgba(107,83,253,1)",
    transform: [{ rotate: "-139.38deg" }],
    width: 51.38,
    height: 11.27,
    borderRadius: 14,
  },
  Rectangle11967: {
    position: "absolute",
    top: "69.71%",
    bottom: "28.91%",
    left: -30,
    backgroundColor: "rgba(253,210,80,1)",
    transform: [{ rotate: "-139.38deg" }],
    width: 51.38,
    height: 11.27,
    borderRadius: 14,
  },
  Rectangle11968: {
    position: "absolute",
    top: "12.07%",
    bottom: "86.54%",
    left: "83.6%",
    right: "-7.3%",
    backgroundColor: "rgba(239,126,70,1)",
    transform: [{ rotate: "-139.38deg" }],
    width: 51.38,
    height: 11.27,
    borderRadius: 14,
  },
  Rectangle11969: {
    position: "absolute",
    top: "34.85%",
    bottom: "63.76%",
    left: "81.73%",
    right: "-5.44%",
    backgroundColor: "rgba(255, 255, 255, 1)",
    transform: [{ rotate: "-139.38deg" }],
    width: 51.38,
    height: 11.27,
    borderRadius: 14,
  },
  Ellipse94: {
    position: "absolute",
    top: "84.85%",
    bottom: "13.18%",
    left: "31.33%",
    right: "54.67%",
    backgroundColor: "rgba(90,195,128,1)",
    width: 15,
    height: 16,
    borderRadius: 7.5,
  },
  Ellipse96: {
    position: "absolute",
    top: "25.74%",
    bottom: "72.29%",
    left: "15.27%",
    right: "79.73%",
    backgroundColor: "rgba(107,83,253,1)",
    width: 15,
    height: 16,
    borderRadius: 7.5,
  },
  Ellipse95: {
    position: "absolute",
    top: "17.49%",
    bottom: "80.67%",
    left: "56.27%",
    right: "39.73%",
    backgroundColor: "rgba(253,210,80,1)",
    width: 15,
    height: 15,
    borderRadius: 7.5,
  },
  badgeTitle: {
    width: 288.79,
    height: 93.36,
  },
});
