import React, { useContext, useEffect, useState } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Button } from "react-native-paper";
import auth from "@react-native-firebase/auth";
import firestore from "@react-native-firebase/firestore";
import { useNavigation } from "@react-navigation/native";

const Setting = () => {
  const [userData, setUserData] = useState(null);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchUserData = async () => {
      const currentUser = auth().currentUser;
      if (currentUser) {
        try {
          const userDoc = await firestore()
            .collection("USERS")
            .doc(currentUser.uid)
            .get();

          // Kiểm tra nếu userDoc tồn tại và có dữ liệu
          if (userDoc.exists) {
            setUserData(userDoc.data());
          } else {
            console.log("User document does not exist.");
          }
        } catch (error) {
          console.error("Error fetching user data: ", error);
        }
      }
    };

    fetchUserData();
  }, []);

  const handleLogout = () => {
    auth()
      .signOut()
      .then(() => {
        // Điều hướng sau khi đăng xuất
        navigation.replace("Login");
      })
      .catch(error => {
        console.error("Error during logout: ", error);
      });
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require("../assets/avatar.jpg")}
          style={styles.avatar}
        />
        <Text style={styles.nameText}>
          {userData?.fullname || "Admin"}
        </Text>
        <Button
          mode="contained"
          onPress={handleLogout}
          style={styles.logoutButton}
        >
          Đăng xuất
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffe6f0",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    width: "80%",
    alignItems: "center",
    elevation: 4,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  nameText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#e91e63",
    marginBottom: 16,
  },
  logoutButton: {
    backgroundColor: "#e91e63",
    paddingVertical: 6,
    borderRadius: 8,
    width: "100%",
  },
});

export default Setting;
