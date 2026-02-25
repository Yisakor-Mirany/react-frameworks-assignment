import { StyleSheet, Text, View } from "react-native";
import { COLORS, SPACING } from "../../constants/theme";

export default function ProjectsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Projects</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>React Frameworks</Text>
        <Text style={styles.cardText}>Next.js • Remix • Gatsby • Expo</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>UX/UI Design</Text>
        <Text style={styles.cardText}>
          Figma prototypes and product design.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: SPACING.md,
    color: COLORS.text,
  },
  card: {
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: 14,
    marginBottom: SPACING.md,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  cardText: {
    marginTop: 4,
    color: COLORS.muted,
  },
});
