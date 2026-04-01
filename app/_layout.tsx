import "../global.css";
import { ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import 'react-native-reanimated';
import { Provider } from 'react-redux';
import { useDispatch, useSelector } from 'react-redux';

import { useAppLocale, useNavigationTheme } from '@/constants/localization';
import { AppDispatch, RootState, store } from '@/store';
import { hydrateStoredUser } from '@/store/user-slice';
import { loadStoredUserProfile } from '@/utils/user-storage';

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootNavigator() {
  const dispatch = useDispatch<AppDispatch>();
  const hydrated = useSelector((state: RootState) => state.user.hydrated);
  const { palette } = useAppLocale();
  const navigationTheme = useNavigationTheme();

  useEffect(() => {
    let isMounted = true;

    const hydrateProfile = async () => {
      const storedUser = await loadStoredUserProfile();

      if (isMounted) {
        dispatch(hydrateStoredUser(storedUser));
      }
    };

    void hydrateProfile();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  if (!hydrated) {
    return (
      <View
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: palette.screenBg }}>
        <ActivityIndicator color={palette.accent} size="large" />
        <View className="mt-4">
          <StatusBar style={palette.statusBarStyle} />
        </View>
      </View>
    );
  }

  return (
    <ThemeProvider value={navigationTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style={palette.statusBarStyle} />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
}
