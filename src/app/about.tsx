import { StyleSheet, Text, View } from 'react-native';

// Shows my name and student ID.
export default function AboutScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.name}>Felipe da Rocha Vieira Mattos</Text>
      <Text>Student ID: 101581203</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF', padding: 20, gap: 8 },
  name: { fontSize: 20, fontWeight: 'bold' },
});
