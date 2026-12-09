// W9: expo-notifications ile yerel bildirim servisi (web-safe)
import { Platform } from 'react-native';

let Notifications = null;
if (Platform.OS !== 'web') {
  Notifications = require('expo-notifications');
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export async function requestNotificationPermissions() {
  if (Platform.OS === 'web' || !Notifications) {
    return false;
  }

  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('umaylar-updates', {
        name: 'Umaylar Bildirimleri',
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    if (existingStatus === 'granted') {
      return true;
    }

    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  } catch (err) {
    console.warn('Bildirim izni alınamadı:', err);
    return false;
  }
}

export async function sendLocalNotification(title, body) {
  if (Platform.OS === 'web' || !Notifications) {
    return false;
  }

  try {
    const granted = await requestNotificationPermissions();
    if (!granted) {
      return false;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: true,
      },
      trigger: null,
    });
    return true;
  } catch (err) {
    console.warn('Yerel bildirim gönderilemedi:', err);
    return false;
  }
}

export async function notifySupportApproved(wishTitle) {
  return sendLocalNotification(
    'Destek Talebi Onaylandı',
    `"${wishTitle}" hayali için gönüllü desteği kurum yetkilisi tarafından onaylandı.`
  );
}

export async function notifyWishFulfilled(wishTitle) {
  return sendLocalNotification(
    'Bir Hayal Gerçek Oldu!',
    `"${wishTitle}" hayali başarıyla gerçekleşti. Desteğiniz için teşekkürler!`
  );
}
