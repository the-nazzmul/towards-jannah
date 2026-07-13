import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/hooks/useTheme';
import { Text } from 'react-native';

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  const theme = useTheme();
  return (
    <Text
      style={{
        fontSize: 18,
        opacity: focused ? 1 : 0.5,
        color: focused ? theme.colors.congregation : theme.colors.textSecondary,
      }}
    >
      {label}
    </Text>
  );
}

export default function TabLayout() {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.congregation,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          paddingTop: 4,
          height: 60,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.home'),
          tabBarIcon: ({ focused }) => <TabIcon label="🏠" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="congregation"
        options={{
          title: t('tabs.congregation'),
          tabBarIcon: ({ focused }) => <TabIcon label="🕌" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="prayer"
        options={{
          title: t('tabs.prayer'),
          tabBarIcon: ({ focused }) => <TabIcon label="🕐" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="worship"
        options={{
          title: t('tabs.worship'),
          tabBarIcon: ({ focused }) => <TabIcon label="📖" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: t('tabs.more'),
          tabBarIcon: ({ focused }) => <TabIcon label="⚙️" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
