import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { theme } from '@q-ha-events/qha-tokens/native';

const { colors } = theme;

const tabs = [
  { name: 'index', title: 'Início', icon: 'home' },
  { name: 'mapa', title: 'Mapa', icon: 'map' },
  { name: 'perfil', title: 'Perfil', icon: 'person' },
] as const;

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: { backgroundColor: colors.backgroundInverse },
        tabBarActiveTintColor: colors.textActiveOnNavy,
        tabBarInactiveTintColor: colors.textInverse,
      }}
    >
      {tabs.map(({ name, title, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name={icon} color={color} size={size} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
