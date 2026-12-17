import { Platform, StatusBar } from 'react-native';

export const layout = {
  topInset: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 48,
  bottomInset: Platform.OS === 'android' ? 24 : 32,
};