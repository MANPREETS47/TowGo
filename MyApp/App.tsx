import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Alert, Pressable, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const App: React.FC = () => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const onPressLogin = () => {
    // Handle login logic here
    console.log('Logging in with email:', email);
    console.log('Logging in with password:', password);
    if(email === '' || password === ''){
      return Alert.alert('Please enter both email and password');
    }
    if(!email.includes('@')){
      return Alert.alert('Please enter a valid email address');
    }
    

    setEmail(''); // Clear the input after login
    setPassword(''); // Clear the input after login
  }
  const signup = () => {
    // Handle signup logic here
  }
  return (
    <SafeAreaView style ={styles.safe}>
      <View style={styles.container}>
        <View style={styles.main}>
          <Text style={styles.title}>Create an account</Text>
          <TextInput
            placeholder="Enter your email"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
          <TextInput                                                                                                                        
            placeholder="Enter your password"
            style={styles.input}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity style={styles.button} onPress={onPressLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
          <Text style={styles.buttonText2}>
            Don't Have an account? Sign up
          </Text>
          <Pressable style={styles.button} onPress={(signup)}>
            <Text style = {styles.buttonText}>Sign Up</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0c151e' },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 20, color: '#222' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 20, width: '100%' },
  button: { backgroundColor: '#007AFF', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, elevation: 20, marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '500' },
  buttonText2: {color: ' #007AFF', fontSize: 16, fontWeight: '500', marginTop: 20},
  main: { backgroundColor: '#fff', borderRadius: 10, width: '90%', padding: 20, alignItems: 'center' },
});

export default App;

