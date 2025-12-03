
import { View, Text, StyleSheet } from "react-native";

const Titulo = ({ titulo }) => {
  return (
    <View>
      <Text style={styles.texto}>{titulo}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  texto: {
    color: "#f7f6e8ff",
    fontSize: 25,
    fontWeight: "bold",
    padding: 10,
  },
});

export default Titulo;
