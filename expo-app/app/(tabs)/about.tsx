import { StyleSheet, Text, View } from "react-native";
import { COLORS, SPACING } from "../../constants/theme";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About This App</Text>
      <Text style={styles.text}>
        Built using Expo Router and modern React Native patterns.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: SPACING.sm,
  },
  text: {
    color: COLORS.muted,
    textAlign: "center",
  },
});
