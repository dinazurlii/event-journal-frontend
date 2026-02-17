import React from "react";
import { View, Button, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const HomeScreen = () => {

  const testPush = async () => {
  console.log("TOMBOL DIPENCET");

  const res = await fetch("http://192.168.1.4:8080/api/test-push", {
    method: "POST",
  });

  console.log("RESPONSE:", res.status);

  alert("Test push sent!");
};

  return (
    <View style={{ marginTop: 50 }}>
      <Button title="Test Push Notification" onPress={testPush} />
    </View>
  );
};

export default HomeScreen;
