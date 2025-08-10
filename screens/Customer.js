import { View, Text, FlatList, StyleSheet, Alert } from "react-native";
import { Button } from "react-native-paper";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import { useState, useEffect } from "react";

const Customer = () => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    if (!auth().currentUser) return;

    const unsubscribe = firestore()
      .collection("USERS")
      .onSnapshot(snapshot => {
        if (!snapshot?.docs) return;
        const users = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setCustomers(users);
      });

    return () => unsubscribe();
  }, []);

  const handleDelete = (id) => {
    Alert.alert("Xác nhận", "Bạn có chắc muốn xóa người dùng này?", [
      { text: "Hủy", style: "cancel" },
      {
        text: "Xóa",
        onPress: () => {
          firestore().collection("USERS").doc(id).delete();
        },
        style: "destructive",
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.text}>
        <Text style={styles.label}>Tên: </Text>
        {item.fullName ? item.fullName : "Không có"}
      </Text>
      <Text style={styles.text}>
        <Text style={styles.label}>Email: </Text>
        {item.email || "Không có"}
      </Text>
      <Text style={styles.text}>
        <Text style={styles.label}>Số điện thoại: </Text>
        {item.phone || "Không có"}
      </Text>
      <Text style={styles.text}>
        <Text style={styles.label}>Vai trò: </Text>
        {item.role || "Không xác định"}
      </Text>

      <View style={styles.buttonRow}>
        <Button
          mode="outlined"
          textColor="#e91e63"
          onPress={() => handleDelete(item.id)}
          style={styles.deleteButton}
        >
          Xóa
        </Button>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách tài khoản</Text>

      <FlatList
        data={customers}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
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
  item: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  text: {
    fontSize: 16,
    marginBottom: 4,
  },
  label: {
    fontWeight: "bold",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
  deleteButton: {
    borderColor: "#e91e63",
  },
});

export default Customer;
