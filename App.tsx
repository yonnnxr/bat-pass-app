import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Home from './src/screens/Home/Home';

export default function App() {
  return (
    <View style={styles.container}>  
      <StatusBar style="light" backgroundColor="black" />
      <Home />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
