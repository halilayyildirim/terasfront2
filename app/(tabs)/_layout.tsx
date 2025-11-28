import { Tabs } from 'expo-router';
import Discover from './discover/index';

export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="discover" options={{ title: 'Keşfet' }} />
      <Tabs.Screen name="events" options={{ title: 'Etkinlikler' }} />
      <Tabs.Screen name="messages" options={{ title: 'Mesajlar' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profil' }} />
    </Tabs>
  );
}
