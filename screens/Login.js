import { View, StyleSheet } from "react-native";
import { Button, HelperText, Text, TextInput } from "react-native-paper";
import { login, useMyContextController } from "../store";
import { useEffect, useState } from "react";

const Login = ({ navigation }) => {
  const [controller, dispatch] = useMyContextController();
  const { userLogin } = controller;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hiddenPassword, setHiddenPassword] = useState(true); 

  const hasErrorEmail = () => email !== "" && !email.includes("@");
  const hasErrorPassword = () => password !== "" && password.length < 6;

  const handleLogin = () => {
    if (!hasErrorEmail() && !hasErrorPassword()) {
      login(dispatch, email, password);
    }
  };

  useEffect(() => {
    if (userLogin != null) {
      if (userLogin.role === "admin") navigation.navigate("Admin");
      else if (userLogin.role === "customer") navigation.navigate("Customer");
    }
  }, [userLogin]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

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

      <Button
        mode="contained"
        buttonColor="#e91e63"
        onPress={handleLogin}
        style={styles.button}
        contentStyle={{ paddingVertical: 8 }}
        labelStyle={{ fontSize: 16 }}
      >
        Login
      </Button>

      <View style={styles.row}>
        <Text style={styles.text}>Don't have an account?</Text>
        <Button
          onPress={() => navigation.navigate("Register")}
          textColor="#e91e63"
        >
          Create New Account
        </Button>
      </View>

      <View style={styles.row}>
        <Button
          onPress={() => navigation.navigate("ForgotPassword")}
          textColor="#e91e63"
        >
          Forgot Password?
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
    fontSize: 40,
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
    marginTop: 10,
  },
  text: {
    fontSize: 14,
    color: "#333",
  },
});

export default Login;
