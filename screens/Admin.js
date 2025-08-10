import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import RouterService from "../routers/RouterService";
import Transaction from "./Transaction";
import Customer from "./Customer";
import Setting from "./Setting";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const Tab = createBottomTabNavigator();

const Admin = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#E91E63",
        tabBarInactiveTintColor: "gray",
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "RouterService") iconName = "home";
          else if (route.name === "Transaction") iconName = "cash";
          else if (route.name === "Customer") iconName = "account";
          else if (route.name === "Setting") iconName = "cog";

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="RouterService"
        component={RouterService}
        options={{
          title: "Home",
        }}
      />
      <Tab.Screen
        name="Transaction"
        component={Transaction}
        options={{
          title: "Transaction",
        }}
      />
      <Tab.Screen
        name="Customer"
        component={Customer}
        options={{
          title: "Customer",
        }}
      />
      <Tab.Screen
        name="Setting"
        component={Setting}
        options={{
          title: "Setting",
        }}
      />
    </Tab.Navigator>
  );
};

export default Admin;
