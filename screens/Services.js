import { View, FlatList, TouchableOpacity, Image, StyleSheet } from "react-native";
import { IconButton, Text } from "react-native-paper";
import firestore from "@react-native-firebase/firestore";
import { useEffect, useState } from "react";

const Services = ({ navigation }) => {
  const [services, setServices] = useState([]);
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    setIsMounted(true);

    const unsubscribe = firestore()
      .collection("SERVICES")
      .onSnapshot(snapshot => {
        if (isMounted && snapshot && snapshot.docs) {
          const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          setServices(list);
        } else {
          console.warn("Không thể đọc dữ liệu SERVICES hoặc snapshot.docs là null.");
          setServices([]); 
        }
      }, error => {
        console.error("Lỗi khi lấy dữ liệu SERVICES:", error);
      });

    return () => {
      setIsMounted(false);
      unsubscribe();
    };
  }, [isMounted]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("ServiceDetail", { serviceId: item.id })}
      style={styles.card}
    >
      <View style={styles.cardContent}>
        <Text style={styles.serviceName}>{item.name}</Text>
        <Text style={styles.servicePrice}>{item.price?.toLocaleString("vi-VN")} VNĐ</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Yến Linh</Text>
        <IconButton
          icon="account-circle"
          iconColor="#fff"
          size={28}
          onPress={() => {}}
        />
      </View>

      <View style={styles.logoContainer}>
        <Image
          source={require("../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.titleRow}>
        <Text style={styles.title}>Danh sách dịch vụ</Text>
        <IconButton
          icon="plus-circle"
          iconColor="#e91e63"
          size={28}
          onPress={() => navigation.navigate("AddNewService")}
        />
      </View>

      <FlatList
        data={services}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffe6f0",
  },
  header: {
    backgroundColor: "#e91e63",
    paddingVertical: 3,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  logoContainer: {
    alignItems: "center",
    marginTop: 8,
    marginBottom: 4,
  },
  logo: {
    width: 130,
    height: 130,
    borderRadius: 20,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 16,
    marginVertical: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 50,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginVertical: 6,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  serviceName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#e91e63",
  },
  servicePrice: {
    fontSize: 16,
    color: "#000",
  },
});

export default Services;
