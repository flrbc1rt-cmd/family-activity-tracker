import { useState } from "react";
import { ActivityIndicator, Button, Image, StyleSheet, Text, View } from "react-native";
import { pickAndUploadImage } from '../services/uploadMedia';

export default function Home() {
  const [uploading, setUploading] = useState(false);
  const [imageUri, setImageUri] = useState(null);

  const handleUpload = async () => {
    await pickAndUploadImage(setUploading);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📸 Family Activity Tracker</Text>
      <Text style={styles.subtitle}>Upload a photo to Firebase Storage</Text>

      {uploading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <Button title="Upload Photo" onPress={handleUpload} />
      )}

      {imageUri && (
        <Image source={{ uri: imageUri }} style={styles.imagePreview} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 16, marginBottom: 20, color: "#555" },
  imagePreview: { width: 200, height: 200, marginTop: 20, borderRadius: 10 },
});
