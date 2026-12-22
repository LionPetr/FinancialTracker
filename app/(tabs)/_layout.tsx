import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';

import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import { Pressable, Text } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme() ?? 'light';
  const { signOut } = useAuth();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme].tint,
        // Disable the static render of the header on web
        // to prevent a hydration error in React Navigation v6.
        headerShown: useClientOnlyValue(false, true),
        headerRight: () => (
          <Pressable onPress={() => signOut()} hitSlop={8} style={{ marginRight: 16 }}>
            <Text style={{ color: Colors[colorScheme].tint, fontSize: 16, fontWeight: '600' }}>Sign Out</Text>
          </Pressable>
        ),
      }}>
      <Tabs.Screen
        name="JointScreen"
        options={{ href: null }}
      />
      <Tabs.Screen
        name="PersonalScreen"
        options={{
          title: 'Personal',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: 'wallet.pass.fill',
                android: 'account_balance_wallet',
                web: 'account_balance_wallet',
              }}
              tintColor={color}
              size={28}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="ExpenseDistributionScreen"
        options={{
          title: 'Expense Settings',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: 'chart.bar.fill',
                android: 'bar_chart',
                web: 'bar_chart',
              }}
              tintColor={color}
              size={28}
            />
          ),
        }}
      />
    </Tabs>

  );
}
