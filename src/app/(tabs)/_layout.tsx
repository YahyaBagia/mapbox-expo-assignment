import { Colors } from '@/src/constants/Colors';
import { MaterialIcons } from '@expo/vector-icons';
import Mapbox from '@rnmapbox/maps';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';

Mapbox.setAccessToken(process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN || '');

export default function TabLayout() {
  const activeTintColor = Colors.primary;
  const inactiveTintColor = Colors.text.tertiary;

  const renderTabIcon = (name: keyof typeof MaterialIcons.glyphMap, focused: boolean, color: string) => (
    <View style={[styles.iconContainer, focused && styles.iconContainerFocused]}>
      <MaterialIcons
        size={focused ? 32 : 24}
        name={name}
        color={color}
      />
    </View>
  );

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: activeTintColor,
        tabBarInactiveTintColor: inactiveTintColor,
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabBarItem,
        tabBarLabelStyle: styles.tabBarLabelStyle,
      }}>
      <Tabs.Screen
        name="account"
        options={{
          title: 'My Account',
          tabBarIcon: ({ focused, color }) => renderTabIcon('person', focused, color),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Notifications',
          tabBarIcon: ({ focused, color }) => renderTabIcon('notifications', focused, color),
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Map',
          tabBarIcon: ({ focused, color }) => renderTabIcon('map', focused, color),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ focused, color }) => renderTabIcon('search', focused, color),
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused, color }) => renderTabIcon('home', focused, color),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    borderTopWidth: 0,
    elevation: 0,
    height: Platform.OS === 'ios' ? 95 : 75,
    backgroundColor: Colors.cardBackground,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    paddingTop: 10,
  },
  tabBarItem: {
    paddingTop: 8,
  },
  tabBarLabelStyle: {
    paddingBottom: 8,
    fontSize: 10,
    fontWeight: '500',
  },
  iconContainer: {
    width: 78,
    height: 58,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  iconContainerFocused: {
    backgroundColor: Colors.avatarBackground,
  },
});

