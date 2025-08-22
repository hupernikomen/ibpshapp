import { StatusBar, View, Text } from 'react-native';
import * as Font from 'expo-font';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useEffect, useState } from 'react';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

import Home from './src/pages/home';
import Login from './src/pages/login';
import { AppProvider } from './src/context/appContext';
import Icone from './src/componentes/Icone';
import { auth } from './firebaseConnection';

const Stack = createNativeStackNavigator();
const Tab = createMaterialTopTabNavigator();

const Theme = {
  ...DefaultTheme,
  colors: {
    theme: '#fefefe',
    botao: '#fbfbfb',
    contra_theme: '#393c46ff',
    background: '#f3f4f5ff',
    receita: '#659f99',
    despesa: '#db5e5eff',
    alerta: '#E39B0E',
  },
};

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarScrollEnabled: true,
        tabBarActiveTintColor: Theme.colors.contra_theme,
        tabBarInactiveTintColor: '#ddd',
        tabBarStyle: { backgroundColor: Theme.colors.theme },
        tabBarLabelStyle: {
          fontSize: 12,
          color: Theme.colors.contra_theme,
        },
        tabBarIcon: () => null,
        tabBarLabel: () => null,
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color, size }) => (
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingBottom: 4 }}>
              <Icone
                name={'repeat'}
                size={20}
                color={color}
                style={{ marginRight: 14 }}
              />
              <Text
                style={{
                  fontSize: 12,
                  color: color,
                  fontFamily: 'Roboto-Regular',
                }}
              >
                FEED
              </Text>
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    async function loadFontsAndCheckAuth() {
      try {
        // Carrega fontes
        await Font.loadAsync({
          'Raleway-Regular': require('./assets/fonts/Raleway-Regular.ttf'),
          'Raleway-Bold': require('./assets/fonts/Raleway-Bold.ttf'),
          'Raleway-Thin': require('./assets/fonts/Raleway-Thin.ttf'),
          'Raleway-Light': require('./assets/fonts/Raleway-Light.ttf'),
          'Roboto-Regular': require('./assets/fonts/Roboto-Regular.ttf'),
          'Roboto-Medium': require('./assets/fonts/Roboto-Medium.ttf'),
          'Roboto-Bold': require('./assets/fonts/Roboto-Bold.ttf'),
          'Roboto-Thin': require('./assets/fonts/Roboto-Thin.ttf'),
          'Roboto-Light': require('./assets/fonts/Roboto-Light.ttf'),
        });
        setFontsLoaded(true);

        // Verifica o estado de autenticação
        const unsubscribe = onAuthStateChanged(auth, (user) => {
          setInitialRoute(user ? 'Main' : 'Login');
        });
        return () => unsubscribe();
      } catch (error) {
        console.error('Erro ao carregar fontes ou verificar autenticação:', error);
      }
    }
    loadFontsAndCheckAuth();
  }, []);

  if (!fontsLoaded || !initialRoute) {
    return null;
  }

  return (
    <NavigationContainer theme={Theme}>
      <StatusBar backgroundColor={Theme.colors.theme} barStyle={'dark-content'} />
      <AppProvider>
        <Stack.Navigator
          initialRouteName={initialRoute}
          screenOptions={({ navigation, route }) => ({
            headerStyle: {
              backgroundColor: Theme.colors.theme,
            },
            headerTitleStyle: {
              fontFamily: 'Roboto-Bold',
              fontSize: 18,
              color: Theme.colors.contra_theme,
            },
            headerTintColor: Theme.colors.contra_theme,
          })}
        >
          <Stack.Screen
            name="Main"
            component={TabNavigator}
            options={{
              title: 'Tesouraria PSH',
              headerShadowVisible: false,
              headerLeft: () => (
                <View style={{ paddingHorizontal: 7 }}>
                  <Icone name={'leaf'} color={Theme.colors.receita} />
                </View>
              ),
            }}
          />
          <Stack.Screen
            name="Login"
            component={Login}
            options={{ title: 'Criar Registro', headerShadowVisible: false }}
          />
        </Stack.Navigator>
      </AppProvider>
    </NavigationContainer>
  );
}