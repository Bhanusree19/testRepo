import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Montserrat_500Medium, Montserrat_600SemiBold, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import { Roboto_400Regular, Roboto_900Black } from '@expo-google-fonts/roboto';
import { Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { Lato_600SemiBold } from '@expo-google-fonts/lato';
import TravelScreen from './src/screens/TravelScreen';

const Stack = createNativeStackNavigator();
const linking = {
  prefixes: ['http://localhost:8081', 'travel://'],
  config: { screens: { TravelScreen2: 'travel-screen-2' } },
};

export default function App() {
  const [fontsLoaded] = useFonts({
    Montserrat_500Medium, Montserrat_600SemiBold, Montserrat_700Bold,
    Roboto_400Regular, Roboto_900Black, Inter_500Medium, Inter_600SemiBold, Lato_600SemiBold,
  });
  if (!fontsLoaded) return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator color="#585df9" /></View>;
  return (
    <NavigationContainer linking={linking} fallback={<View />}>
      <StatusBar style="dark" />
      <Stack.Navigator initialRouteName="TravelScreen2" screenOptions={{ headerShown: false, animation: 'fade', animationDuration: 250 }}>
        <Stack.Screen name="TravelScreen2" component={TravelScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
