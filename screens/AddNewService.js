import { View, Alert } from "react-native";
import { Button, TextInput, Text } from "react-native-paper";
import { useState } from "react";
import firestore from "@react-native-firebase/firestore";

const AddNewService = ({ navigation }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    if (!name || !description || !price) {
      Alert.alert("Lỗi", "Tất cả các trường đều phải được điền đầy đủ!");
      return;
    }

    firestore()
      .collection("SERVICES")
      .add({
        name,
        description,
        price: Number(price),
        createdAt: firestore.FieldValue.serverTimestamp(),
      })
      .then(() => {
        navigation.goBack();
      })
      .catch((error) => {
        Alert.alert("Lỗi", "Có lỗi xảy ra khi thêm dịch vụ. Vui lòng thử lại.");
      });
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#ffe6f0", padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", color: "#e91e63", marginBottom: 16 }}>
        Vui lòng nhập ^-^
      </Text>

      <TextInput
        label="Tên dịch vụ (*)"
        value={name}
        onChangeText={setName}
        mode="outlined"
        style={{ marginBottom: 12 }}
      />
      <TextInput
        label="Mô tả (*)"
        value={description}
        onChangeText={setDescription}
        mode="outlined"
        multiline
        style={{ marginBottom: 12 }}
      />
      <TextInput
        label="Giá (*)"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        mode="outlined"
        style={{ marginBottom: 20 }}
      />

      <Button
        mode="contained"
        onPress={handleAdd}
        buttonColor="#e91e63"
        textColor="#fff"
        style={{ paddingVertical: 6, borderRadius: 8 }}
      >
        Thêm dịch vụ
      </Button>
    </View>
  );
};

export default AddNewService;
