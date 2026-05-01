import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Dimensions, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../utils/api';

const { width, height } = Dimensions.get('window');

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      const res = await api.post('/auth/login', { email, password });
      await AsyncStorage.setItem('userToken', res.data.token);
      await AsyncStorage.setItem('userData', JSON.stringify(res.data.user));
      navigation.replace('Dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <LinearGradient colors={['#1c1c2b', '#2a1b38', '#1b2a38']} style={styles.background} />
      
      <View style={[styles.orb, { top: height * 0.05, left: -width * 0.2, backgroundColor: '#00d4ff' }]} />
      <View style={[styles.orb, { bottom: -height * 0.1, right: -width * 0.1, backgroundColor: '#ff007f' }]} />

      <View style={styles.content}>
        <BlurView intensity={80} tint="dark" style={styles.glassCard}>
          <Text style={styles.title}>Welcome Back</Text>
          
          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#rgba(255,255,255,0.5)"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#rgba(255,255,255,0.5)"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <LinearGradient colors={['#ff007f', '#7f00ff']} style={styles.buttonGradient}>
              <Text style={styles.buttonText}>Log In</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.linkText}>Don't have an account? Sign Up</Text>
          </TouchableOpacity>
        </BlurView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
  orb: { position: 'absolute', width: 250, height: 250, borderRadius: 125, opacity: 0.5, filter: 'blur(50px)' },
  content: { flex: 1, justifyContent: 'center', padding: 20 },
  glassCard: { padding: 30, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', alignItems: 'center', overflow: 'hidden' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 30 },
  input: { width: '100%', backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: 10, padding: 15, marginBottom: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  button: { width: '100%', borderRadius: 10, overflow: 'hidden', marginTop: 10, marginBottom: 20 },
  buttonGradient: { paddingVertical: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  linkText: { color: '#rgba(255,255,255,0.8)', fontSize: 14 },
  errorText: { color: '#ff4d4d', marginBottom: 10 },
});
