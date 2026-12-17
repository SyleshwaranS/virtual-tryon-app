import { useCallback, useState } from 'react';
import { Alert, Linking } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const PICKER_OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [3, 4],
  quality: 0.8,
};

function showSettingsAlert(title: string, message: string) {
  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Open Settings', onPress: () => Linking.openSettings() },
  ]);
}

/**
 * Handles picking a person photo from the gallery or capturing one with
 * the camera. Calls onImage(uri) when the user picks a photo.
 */
export function useImageSource(onImage: (uri: string) => void) {
  const [busy, setBusy] = useState(false);

  const handleResult = useCallback(
    (result: ImagePicker.ImagePickerResult) => {
      if (result.canceled) return;
      const uri = result.assets?.[0]?.uri;
      if (uri) {
        onImage(uri);
      } else {
        Alert.alert('Something went wrong', 'No image was returned. Please try again.');
      }
    },
    [onImage]
  );

  const pickFromGallery = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    try {
      // The system photo picker needs no permission prompt on current
      // Android/iOS versions, so we launch it directly and catch failures.
      const result = await ImagePicker.launchImageLibraryAsync(PICKER_OPTIONS);
      handleResult(result);
    } catch {
      showSettingsAlert(
        'Gallery unavailable',
        'We could not open your photo library. Please check that photo access is allowed for this app in Settings, then try again.'
      );
    } finally {
      setBusy(false);
    }
  }, [busy, handleResult]);

  const takePhoto = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        showSettingsAlert(
          'Camera permission needed',
          'Camera access was denied. Enable it in Settings to take a photo, or upload one from your gallery instead.'
        );
        return;
      }
      const result = await ImagePicker.launchCameraAsync(PICKER_OPTIONS);
      handleResult(result);
    } catch {
      Alert.alert(
        'Camera unavailable',
        'We could not open the camera on this device. Try uploading from your gallery instead.'
      );
    } finally {
      setBusy(false);
    }
  }, [busy, handleResult]);

  return { busy, pickFromGallery, takePhoto };
}