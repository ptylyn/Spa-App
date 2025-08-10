import { Alert, StyleSheet, View } from "react-native";
import { Button, HelperText, Text, TextInput } from "react-native-paper";
import { useState } from "react";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";

const Register = ({ navigation }) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [hiddenPassword, setHiddenPassword] = useState(true);
  const [hiddenPasswordConfirm, setHiddenPasswordConfirm] = useState(true);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const hasErrorFullName = () => fullName === "";
  const hasErrorEmail = () => email !== "" && !email.includes("@");
  const hasErrorPassword = () => password !== "" && password.length < 6;
  const hasErrorPasswordConfirm = () =>
    passwordConfirm !== "" && passwordConfirm !== password;

  const USERS = firestore().collection("USERS");

  const handleCreateAccount = () => {
    if (
      !hasErrorFullName() &&
      !hasErrorEmail() &&
      !hasErrorPassword() &&
      !hasErrorPasswordConfirm()
    ) {
      auth()
        .createUserWithEmailAndPassword(email, password)
        .then((response) => {
          const uid = response.user.uid;
          USERS.doc(uid).set({
            fullName,
            email,
            password,
            phone,
            address,
            role: "customer",
          });
          navigation.navigate("Login");
        })
        .catch((e) =>
          Alert.alert("Registration Error", "Account may already exist or is invalid.")
        );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register New Account</Text>

      <TextInput
        label="Full Name"
        value={fullName}
        onChangeText={setFullName}
        style={styles.input}
        mode="outlined"
        outlineColor="#e91e63"
        activeOutlineColor="#e91e63"
      />
      <HelperText type="error" visible={hasErrorFullName()}>
        Full name is required
      </HelperText>

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
        mode="outlined"
        outlineColor="#e91e63"
        activeOutlineColor="#e91e63"
      />
      <HelperText type="error" visible={hasErrorEmail()}>
        Invalid email address
      </HelperText>

      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={hiddenPassword}
        style={styles.input}
        mode="outlined"
        outlineColor="#e91e63"
        activeOutlineColor="#e91e63"
        right={
          <TextInput.Icon
            icon={hiddenPassword ? "eye-off" : "eye"}
            onPress={() => setHiddenPassword(!hiddenPassword)}
          />
        }
      />
      <HelperText type="error" visible={hasErrorPassword()}>
        Password must be at least 6 characters
      </HelperText>

      <TextInput
        label="Confirm Password"
        value={passwordConfirm}
        onChangeText={setPasswordConfirm}
        secureTextEntry={hiddenPasswordConfirm}
        style={styles.input}
        mode="outlined"
        outlineColor="#e91e63"
        activeOutlineColor="#e91e63"
        right={
          <TextInput.Icon
            icon={hiddenPasswordConfirm ? "eye-off" : "eye"}
            onPress={() => setHiddenPasswordConfirm(!hiddenPasswordConfirm)}
          />
        }
      />
      <HelperText type="error" visible={hasErrorPasswordConfirm()}>
        Passwords do not match
      </HelperText>

      <TextInput
        label="Address"
        value={address}
        onChangeText={setAddress}
        style={styles.input}
        mode="outlined"
        outlineColor="#e91e63"
        activeOutlineColor="#e91e63"
      />
      <TextInput
        label="Phone"
        value={phone}
        onChangeText={setPhone}
        style={styles.input}
        mode="outlined"
        keyboardType="phone-pad"
        outlineColor="#e91e63"
        activeOutlineColor="#e91e63"
      />

      <Button
        mode="contained"
        onPress={handleCreateAccount}
        style={styles.button}
        buttonColor="#e91e63"
        contentStyle={{ paddingVertical: 8 }}
        labelStyle={{ fontSize: 16 }}
      >
        Create Account
      </Button>

      <View style={styles.row}>
        <Text style={styles.text}>Already have an account?</Text>
        <Button onPress={() => navigation.navigate("Login")} textColor="#e91e63">
          Login
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#ffe6f0", 
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    alignSelf: "center",
    color: "#e91e63", 
    marginTop: 50,
    marginBottom: 30,
  },
  input: {
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 12,
  },
  button: {
    marginTop: 10,
    borderRadius: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
  },
  text: {
    fontSize: 14,
    color: "#333",
  },
});

export default Register;
