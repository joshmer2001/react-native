import { Text, View } from "react-native";
import { StyleSheet } from "react-native";
import { Colors } from '../style/Colors';

export default function Schedule() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={styles.text}>Schedule m8</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  text: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.bright.text
  }
});