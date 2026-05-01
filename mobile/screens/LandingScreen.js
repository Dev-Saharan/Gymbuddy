import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

export default function LandingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Background Gradient */}
      <LinearGradient
        colors={['#1c1c2b', '#2a1b38', '#1b2a38']}
        style={styles.background}
      />
      
      {/* Decorative Orbs */}
      <View style={[styles.orb, { top: height * 0.1, left: width * 0.1, backgroundColor: '#ff007f' }]} />
      <View style={[styles.orb, { bottom: height * 0.2, right: width * 0.1, backgroundColor: '#00d4ff' }]} />

      <View style={styles.content}>
        <BlurView intensity={80} tint="dark" style={styles.glassCard}>
          <Text style={styles.title}>Gym Buddy</Text>
          <Text style={styles.subtitle}>Find your perfect workout partner</Text>

          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Login')}>
            <LinearGradient colors={['#ff007f', '#7f00ff']} style={styles.buttonGradient}>
              <Text style={styles.buttonText}>Log In</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.outlineButton]} onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.outlineButtonText}>Sign Up</Text>
          </TouchableOpacity>
        </BlurView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: {
    position: 'absolute', left: 0, right: 0, top: 0, bottom: 0,
  },
  orb: {
    position: 'absolute',
    width: 200, height: 200,
    borderRadius: 100,
    opacity: 0.6,
    filter: 'blur(40px)', // Experimental on some RN versions, handled by BlurView generally
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  glassCard: {
    width: '100%',
    padding: 30,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    overflow: 'hidden',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#rgba(255,255,255,0.7)',
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    width: '100%',
    borderRadius: 25,
    overflow: 'hidden',
    marginBottom: 15,
  },
  buttonGradient: {
    paddingVertical: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    paddingVertical: 15,
    alignItems: 'center',
  },
  outlineButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
