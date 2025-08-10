import { View, Text, StyleSheet, FlatList } from "react-native";
import { Button } from "react-native-paper";
import { useState } from "react";

const transactionData = [
  { id: "1", description: "Mua dịch vụ ABC", amount: 150000, date: "12/05/2025" },
  { id: "2", description: "Nạp tiền", amount: 200000, date: "13/05/2025" },
  { id: "3", description: "Mua dịch vụ XYZ", amount: 300000, date: "14/05/2025" },
];

const Transaction = () => {
  const [transactions, setTransactions] = useState(transactionData);

  const handleAddTransaction = () => {
    console.log("Điều hướng đến trang thêm giao dịch mới");
  };

  const renderTransaction = ({ item }) => (
    <View style={styles.transactionItem}>
      <Text style={styles.transactionText}>
        <Text style={styles.boldText}>Mô tả:</Text> {item.description}
      </Text>
      <Text style={styles.transactionText}>
        <Text style={styles.boldText}>Số tiền:</Text> {item.amount.toLocaleString("vi-VN")} VNĐ
      </Text>
      <Text style={styles.transactionText}>
        <Text style={styles.boldText}>Ngày:</Text> {item.date}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách giao dịch</Text>

      <FlatList
        data={transactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />

      <Button
        mode="contained"
        onPress={handleAddTransaction}
        style={styles.addButton}
        buttonColor="#e91e63"
        textColor="#fff"
      >
        Thêm giao dịch mới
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
  listContainer: {
    marginBottom: 16,
  },
  transactionItem: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    elevation: 2,
  },
  transactionText: {
    fontSize: 16,
    marginBottom: 4,
  },
  boldText: {
    fontWeight: "bold",
  },
  addButton: {
    marginTop: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
});

export default Transaction;
