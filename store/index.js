import { createContext, useContext, useMemo, useReducer } from "react";
import auth from "@react-native-firebase/auth";
import firestore from "@react-native-firebase/firestore";
import { Alert } from "react-native";

const MyContext = createContext();
MyContext.displayName = "MyAppContext";

const reducer = (state, action) => {
  switch (action.type) {
    case "USER_LOGIN":
      return { ...state, userLogin: action.value };
    case "LOGOUT":
      return { ...state, userLogin: null };
    default:
      throw new Error("Action not found");
  }
};

const MyContextControllerProvider = ({ children }) => {
  const initialState = {
    userLogin: null,
    services: [],
  };
  const [controller, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => [controller, dispatch], [controller, dispatch]);
  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};

const useMyContextController = () => {
  const context = useContext(MyContext);
  if (context == null)
    throw new Error("useMyContextController must be used within a MyContextControllerProvider");
  return context;
};

const USERS = firestore().collection("USERS");

const login = (dispatch, email, password) => {
  auth()
    .signInWithEmailAndPassword(email, password)
    .then((response) => {
      const uid = response.user.uid;
      USERS.doc(uid).onSnapshot((u) => {
        if (u.exists) {
          dispatch({ type: "USER_LOGIN", value: u.data() });
        } else {
          console.warn("Không tìm thấy document người dùng trong Firestore.");
          dispatch({ type: "USER_LOGIN", value: null });
        }
      });
    })
    .catch((e) => Alert.alert("Đăng nhập thất bại", e.message));
};

const logout = (dispatch) => {
  auth()
    .signOut()
    .then(() => dispatch({ type: "LOGOUT" }));
};

export {
  MyContextControllerProvider,
  useMyContextController,
  login,
  logout
};