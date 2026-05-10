import { StyleSheet, Text, View } from 'react-native';

const MESSAGE = "Welcome to my first mobile app.";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Hello, World</Text>
      <Text style={styles.heading}>{MESSAGE}</Text>
      <Text style={styles.sub}>
        This screen displays a predefined text string. No user input required.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0d0d',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  label: {
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: '#666',
    marginBottom: 12,
    fontFamily: 'monospace',
  },
  heading: {
    fontSize: 22,
    fontWeight: '500',
    color: '#f0f0f0',
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: 12,
  },
  sub: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
  },
});

