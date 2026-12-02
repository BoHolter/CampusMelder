import * as Haptics from 'expo-haptics';
import { Alert, Platform, Vibration } from 'react-native';

export async function vibrateDevice(): Promise<void> {
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {
    // ignore
  }
  if (Platform.OS !== 'web') {
    Vibration.vibrate([0, 220, 100, 220]);
  }
}

/** Trillen + popup op het scherm (geen meldingenbalk). */
export async function successFeedback(
  title: string,
  body: string,
  options?: { alert?: boolean }
): Promise<void> {
  await vibrateDevice();
  if (options?.alert !== false) {
    Alert.alert(title, body);
  }
}
