import * as ImagePicker from "expo-image-picker";
import { Alert } from "react-native";

const STORAGE_BUCKET = "familyactivitytracker-ebaec.appspot.com";

export async function pickAndUploadImage(setUploading) {
  try {
    // Ask for permission
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission denied", "Please allow access to photos.");
      return;
    }

    // Pick image
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"], // required for latest expo
      quality: 1,
    });

    if (result.canceled) return;

    const uri = result.assets[0].uri;
    setUploading(true);

    const response = await fetch(uri);
    const blob = await response.blob();
    const filename = `uploads/${Date.now()}.jpg`;

    const uploadUrl = `https://firebasestorage.googleapis.com/upload/storage/v1/b/${STORAGE_BUCKET}/o?uploadType=media&name=${encodeURIComponent(filename)}`;

    const uploadResponse = await fetch(uploadUrl, {
      method: "POST",
      headers: { "Content-Type": "image/jpeg" },
      body: blob,
    });

    const text = await uploadResponse.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error("Firebase returned non-JSON: " + text.slice(0, 100));
    }

    if (!uploadResponse.ok) {
      throw new Error(JSON.stringify(data));
    }

    setUploading(false);
    Alert.alert("✅ Upload successful!", "Your image was uploaded.");
    console.log("✅ Uploaded:", data);
  } catch (err) {
    setUploading(false);
    Alert.alert("❌ Upload failed", err.message);
    console.error("Upload error:", err);
  }
}
