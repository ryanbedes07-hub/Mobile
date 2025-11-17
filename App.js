import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useState, useRef } from 'react';
import * as Font from 'expo-font';

import WelcomeScreen from './src/screens/WelcomeScreens'; // Fixed typo
import Login from './src/screens/Login'; // Fixed typo
import Register from './src/screens/Register'; // Already imported
import MinistrySelect from './src/screens/MinistrySelect';
import Dashboard from './src/screens/Dashboard';
import Sidebar from './src/components/Sidebar';
import SidebarContext from './src/context/SidebarContext';


const Stack = createNativeStackNavigator();

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      await Font.loadAsync({
        'Shrikhand': require('./assets/font/Shrikhand-Regular.ttf'),
      });
      setFontsLoaded(true);
    }

    loadFonts();
  }, []);

  // Sidebar state and registration (always declare hooks before any early return)
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const onSelectRef = useRef(null);

  const openSidebar = () => setSidebarVisible(true);
  const closeSidebar = () => setSidebarVisible(false);
  const registerOnSelect = (fn) => { onSelectRef.current = fn; };
  const unregisterOnSelect = () => { onSelectRef.current = null; };

  const handleSidebarSelect = (screen) => {
    if (onSelectRef.current) onSelectRef.current(screen);
    // if not handled by registration, optionally navigate from App (left for future)
  };

  if (!fontsLoaded) {
    return null; // You can replace this with a loading spinner
  }

  return (
    <SidebarContext.Provider value={{ openSidebar, closeSidebar, registerOnSelect, unregisterOnSelect }}>
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="MinistrySelect"
          component={MinistrySelect}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Dashboard"
          component={Dashboard}
          options={{ headerShown: false }}
        />
  


      
      </Stack.Navigator>
      <StatusBar style="auto" />
      <Sidebar visible={sidebarVisible} onClose={closeSidebar} onSelect={handleSidebarSelect} />
    </NavigationContainer>
    </SidebarContext.Provider>
  );
}