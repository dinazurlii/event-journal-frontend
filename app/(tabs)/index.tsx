import { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';

export default function HomeScreen() {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    registerForPushNotificationsAsync();
  }, []);

  async function registerForPushNotificationsAsync() {
    if (!Device.isDevice) {
      alert('Must use physical device');
      return;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      alert('Permission denied');
      return;
    }

    const tokenData = await Notifications.getExpoPushTokenAsync();
    console.log("EXPO TOKEN:", tokenData.data);
    setToken(tokenData.data);
  }

  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
      <Text>Event Journal</Text>
      <Text selectable>{token}</Text>
    </View>
  );
}
