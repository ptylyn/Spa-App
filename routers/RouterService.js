import Services from "../screens/Services";
import AddNewService from "../screens/AddNewService";
import ServiceDetail from "../screens/ServiceDetail";
import EditService from "../screens/EditService"; 
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

const RouterService = () => {
  return (
    <Stack.Navigator initialRouteName="Services">
      <Stack.Screen name="Services" component={Services} options={{ headerShown: false }}/>
      <Stack.Screen name="AddNewService" component={AddNewService} options={{ title: "Thêm dịch vụ" }}/>
      <Stack.Screen name="ServiceDetail" component={ServiceDetail} options={{ title: "Chi tiết dịch vụ" }}/>
      <Stack.Screen name="EditService" component={EditService} options={{ title: "Cập nhật dịch vụ" }}/> 
    </Stack.Navigator>
  );
};

export default RouterService;
