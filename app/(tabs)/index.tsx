import { Text, View, StyleSheet } from "react-native";
import { Colors } from '../style/Colors';

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={styles.text}>Hi! Track your gym workouts with me :)</Text>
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