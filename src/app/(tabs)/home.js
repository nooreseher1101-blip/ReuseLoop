import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to ReuseLoop</Text>
      <Text style={styles.subtitle}>
        Give unused items a new life.
      </Text>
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
    fontSize: 26,
    fontWeight: 'bold',
    color: '#183B2E',
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: '#37443B',
  },
});