import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>My Portfolio</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🚀 React Frameworks</Text>
        <Text style={styles.cardText}>
          Built using Next.js, Remix, Gatsby, and Expo.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎨 UX/UI Projects</Text>
        <Text style={styles.cardText}>
          Personas, wireframes, and prototypes created in Figma.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>⚙️ API Development</Text>
        <Text style={styles.cardText}>
          Node.js and Express APIs powering React applications.
        </Text>
      </View>

      <Text style={styles.footer}>© 2026 Yisakor Mirany</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: "#f5f7fb",
    alignItems: "center",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 25,
    marginTop: 40,
    color: "#111",
  },

  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 14,
    marginBottom: 18,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },

  cardText: {
    fontSize: 15,
    color: "#555",
    lineHeight: 22,
  },

  footer: {
    marginTop: 30,
    marginBottom: 40,
    color: "#888",
    fontSize: 14,
  },
});
