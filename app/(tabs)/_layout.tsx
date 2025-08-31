import { Stack, Tabs } from "expo-router";
import { Colors } from '../style/Colors';
import { MaterialIcons } from '@expo/vector-icons';
import Entypo from '@expo/vector-icons/Entypo';

export default function RootLayout() {
return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.light.tabIconSelected,
        tabBarInactiveTintColor: Colors.light.tabIconDefault,
        tabBarStyle: {
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          right: '5%',
          borderWidth: 1,
          borderColor: Colors.light.tabIconDefault
        }
      }}
      >
      <Tabs.Screen
        name="index"
        options={{
          title: "Track",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" color={color} size={size} />
          ),
        }}
      />
       <Tabs.Screen
        name="schedule"
        options={{
          title: "Set Schedules",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="book" color={color} size={size} />
          ),
        }}
      />
       <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarIcon: ({ color, size }) => (
            <Entypo name="back-in-time" color={color} size={size} />
          ),
        }}
      />

    </Tabs>
  );
}

