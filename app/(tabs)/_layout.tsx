import { Tabs } from 'expo-router';
import React from 'react';
import { Feather } from '@expo/vector-icons';

import { HapticTab } from '@/components/haptic-tab';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#FFFFFF',
                tabBarInactiveTintColor: '#666666',
                tabBarStyle: {
                    backgroundColor: '#000000',
                    borderTopWidth: 1,
                    borderTopColor: '#222222',
                },
                headerShown: false,
                tabBarButton: HapticTab,
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Treinos',
                    tabBarIcon: ({ color }) => <Feather size={24} name="activity" color={color} />,
                }}
            />
            <Tabs.Screen
                name="diet"
                options={{
                    title: 'Dieta',
                    tabBarIcon: ({ color }) => <Feather size={24} name="coffee" color={color} />,
                }}
            />
            <Tabs.Screen
                name="community"
                options={{
                    title: 'Comunidade',
                    tabBarIcon: ({ color }) => <Feather size={24} name="users" color={color} />,
                }}
            />
            <Tabs.Screen
                name="library"
                options={{
                    title: 'Biblioteca',
                    tabBarIcon: ({ color }) => <Feather size={24} name="book-open" color={color} />,
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Perfil',
                    tabBarIcon: ({ color }) => <Feather size={24} name="user" color={color} />,
                }}
            />
        </Tabs>
    );
}
