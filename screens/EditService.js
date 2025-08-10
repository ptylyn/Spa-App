import { View, Alert, StyleSheet } from "react-native";
import { Button, TextInput, Text } from "react-native-paper";
import { useEffect, useState } from "react";
import firestore from "@react-native-firebase/firestore";

const EditService = ({ route, navigation }) => {
  const { serviceId } = route.params;
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    const fetchService = async () => {
      try {
        const doc = await firestore().collection("SERVICES").doc(serviceId).get();
        if (doc.exists) {
          const data = doc.data();
          setName(data.name || "");
          setDescription(data.description || "");
          setPrice(data.price?.toString() || "");
        }
      } catch (error) {
        Alert.alert("Lỗi", "Không thể tải thông tin dịch vụ.");
      }
    };

    fetchService();
  }, []);

  const handleUpdate = () => {
    if (!name || !description || !price) {
      Alert.alert("Lỗi", "Vui lòng điền đầy đủ thông tin.");
      return;
    }

    firestore()
      .collection("SERVICES")
      .doc(serviceId)
      .update({
        name,
        description,
        price: Number(price),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      })
      .then(() => {
        Alert.alert("Thành công", "Cập nhật dịch vụ thành công.");
        navigation.goBack();
      })
      .catch(() => Alert.alert("Lỗi", "Không thể cập nhật dịch vụ."));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chỉnh sửa dịch vụ</Text>

      <TextInput
        label="Tên dịch vụ (*)"
        value={name}
        onChangeText={setName}
        mode="outlined"
        style={styles.input}
      />
      <TextInput
        label="Mô tả (*)"
        value={description}
        onChangeText={setDescription}
        mode="outlined"
        multiline
        style={styles.input}
      />
      <TextInput
        label="Giá (*)"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        mode="outlined"
        style={styles.input}
      />

      <Button
        mode="contained"
        onPress={handleUpdate}
        buttonColor="#e91e63"
        textColor="#fff"
        style={styles.button}
      >
        Cập nhật
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffe6f0",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#e91e63",
    marginBottom: 16,
  },
  input: {
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  button: {
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 12,
  },
});

export default EditService;
