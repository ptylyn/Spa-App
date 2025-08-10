import { View, StyleSheet, Alert } from "react-native";
import { TextInput, Button, Text, HelperText } from "react-native-paper";
import { useState } from "react";
import auth from "@react-native-firebase/auth";

const ForgotPassword = ({ navigation }) => {
  const [email, setEmail] = useState("");

  const hasErrorEmail = () => email !== "" && !email.includes("@");

  const handleReset = () => {
    if (hasErrorEmail()) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    auth()
      .sendPasswordResetEmail(email)
      .then(() => {
        Alert.alert("Email Sent", "Check your inbox to reset your password.");
        navigation.navigate("Login");
      })
      .catch((e) => {
        Alert.alert("Error", e.message);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forgot Password</Text>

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

      <Button
        mode="contained"
        onPress={handleReset}
        style={styles.button}
        buttonColor="#e91e63"
        contentStyle={{ paddingVertical: 8 }}
        labelStyle={{ fontSize: 16 }}
      >
        Send Reset Email
      </Button>

      <View style={styles.row}>
        <Text style={styles.text}>Remember your password?</Text>
        <Button onPress={() => navigation.navigate("Login")} textColor="#e91e63">
          Go to Login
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
    fontSize: 28,
    fontWeight: "bold",
    alignSelf: "center",
    color: "#e91e63",
    marginTop: 80,
    marginBottom: 40,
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
    marginTop: 20,
  },
  text: {
    fontSize: 14,
    color: "#333",
  },
});

export default ForgotPassword;
