import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import CalculatorApp from './calculatorapp';


const App = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" /> 
      <CalculatorApp />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', 
  },
});

export default App;