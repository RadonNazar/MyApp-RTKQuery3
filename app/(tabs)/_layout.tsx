import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { AppMenu } from '@/components/ui/app-menu';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useAppLocale } from '@/constants/localization';

export default function TabLayout() {
  const { copy, palette } = useAppLocale();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: palette.tabBarActive,
        tabBarInactiveTintColor: palette.tabBarInactive,
        sceneStyle: {
          backgroundColor: palette.screenBg,
        },
        headerShown: true,
        tabBarButton: HapticTab,
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: palette.screenBg,
        },
        headerTitleStyle: {
          color: palette.textPrimary,
          fontSize: 20,
          fontWeight: '700',
        },
        headerRight: () => <AppMenu />,
        tabBarStyle: {
          backgroundColor: palette.tabBarBg,
          borderTopColor: palette.panelBorder,
          height: 76,
          paddingBottom: 12,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: copy.tabs.home,
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: copy.tabs.create,
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="plus.circle.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: copy.tabs.profile,
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="person.crop.circle.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
