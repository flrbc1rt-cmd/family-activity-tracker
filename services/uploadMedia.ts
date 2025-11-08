import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

/**
 * Opens the image picker, lets the user choose a photo,
 * and returns the local URI of that photo.
 * You can later upload it to Firebase, S3, or your backend.
 */
export async function pickAndUploadImage(): Promise<string | null> {
  try {
    // Ask for permission to access the media library
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission required', 'Please allow access to your photo library.');
      return null;
    }

    // Let user pick an image
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (result.canceled) return null;

    const imageUri = result.assets[0].uri;
    console.log('Selected image URI:', imageUri);

    // ⚙️ Placeholder for real upload logic
    // await uploadToServer(imageUri);

    return imageUri;
  } catch (error) {
    console.error('Error selecting/uploading image:', error);
    Alert.alert('Error', 'Something went wrong while selecting the image.');
    return null;
  }
}
