import { View, Text, StyleSheet } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>
      <Text style={styles.subtitle}>
        Manage your account and personal details.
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#183B2E',
  },
  subtitle: {
    marginTop: 10,
    color: '#37443B',
  },
});