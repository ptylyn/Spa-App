import { MyContextControllerProvider } from "./store";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import Router from "./routers/Router"; 

const App = () => {
  const USERS = firestore().collection("USERS");

  const admin = {
    fullName: "Admin",
    email: "yenlinh@gmail.com",
    password: "12345a",
    phone: "0925297452",
    address: "Bình Dương",
    role: "admin",
  };

  useEffect(() => {
    USERS.where("email", "==", admin.email)
      .get()
      .then((snapshot) => {
        if (snapshot.empty) {
          auth()
            .createUserWithEmailAndPassword(admin.email, admin.password)
            .then((response) => {
              const uid = response.user.uid;
              USERS.doc(uid).set(admin);
              console.log("Add new account admin");
            })
            .catch((err) => {
              console.log("Failed to create admin:", err.message);
            });
        }
      });
  }, []);

  return (
    <MyContextControllerProvider>
      <NavigationContainer>
        <Router />
      </NavigationContainer>
    </MyContextControllerProvider>
  );
};

export default App;
