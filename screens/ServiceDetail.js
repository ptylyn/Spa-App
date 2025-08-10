import { Alert, View, StyleSheet } from "react-native";
import { Button, Text } from "react-native-paper";
import firestore from "@react-native-firebase/firestore";
import { useEffect, useState } from "react";
import moment from "moment";

const ServiceDetail = ({ route, navigation }) => {
  const { serviceId } = route.params;
  const [service, setService] = useState(null);

  useEffect(() => {
    const unsubscribe = firestore()
      .collection("SERVICES")
      .doc(serviceId)
      .onSnapshot(doc => {
        if (doc.exists) {
          setService({ id: doc.id, ...doc.data() });
        }
      });

    return () => unsubscribe();
  }, []);

  const handleDelete = () => {
    Alert.alert("Xác nhận", "Bạn có chắc muốn xóa dịch vụ này?", [
      { text: "Hủy", style: "cancel" },
      {
        text: "Xóa",
        style: "destructive",
        onPress: () => {
          firestore()
            .collection("SERVICES")
            .doc(serviceId)
            .delete()
            .then(() => navigation.goBack())
            .catch(() => Alert.alert("Lỗi", "Không thể xóa dịch vụ."));
        },
      },
    ]);
  };

  if (!service) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>Đang tải...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{service.name}</Text>

      <Text style={styles.detailText}>
        <Text style={styles.label}>Giá: </Text>
        {service.price?.toLocaleString("vi-VN")} VNĐ
      </Text>

      <Text style={styles.detailText}>
        <Text style={styles.label}>Người tạo: </Text>
        Linh
      </Text>

      <Text style={styles.detailText}>
        <Text style={styles.label}>Thời gian tạo: </Text>
        {service.createdAt
          ? moment(service.createdAt.toDate()).format("DD/MM/YYYY HH:mm:ss")
          : "Không có"}
      </Text>

      <Text style={styles.detailText}>
        <Text style={styles.label}>Cập nhật lần cuối: </Text>
        {service.updatedAt
          ? moment(service.updatedAt.toDate()).format("DD/MM/YYYY HH:mm:ss")
          : "Không có"}
      </Text>

      <View style={styles.buttonRow}>
        <Button
          mode="contained"
          buttonColor="#e91e63"
          textColor="#fff"
          onPress={() => navigation.navigate("EditService", { serviceId })}
          style={[styles.button, { marginRight: 8 }]}
        >
          Sửa
        </Button>
        <Button
          mode="outlined"
          textColor="#e91e63"
          onPress={handleDelete}
          style={[styles.button, { marginLeft: 8, borderColor: "#e91e63" }]}
        >
          Xóa
        </Button>
      </View>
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
  detailText: {
    fontSize: 16,
    marginBottom: 8,
  },
  label: {
    fontWeight: "bold",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
  },
  button: {
    flex: 1,
    borderRadius: 8,
  },
  loading: {
    fontSize: 16,
    padding: 16,
    color: "#555",
  },
});

export default ServiceDetail;
