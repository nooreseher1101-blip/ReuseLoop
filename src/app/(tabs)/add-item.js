import { View, Text, StyleSheet } from 'react-native';

export default function AddItemScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Item</Text>
      <Text style={styles.subtitle}>Share something you no longer need.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F7F7F0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#183B2E',
  },
  subtitle: {
    marginTop: 10,
    color: '#37443B',
  },
});