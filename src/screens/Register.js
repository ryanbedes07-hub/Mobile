import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground, Pressable } from 'react-native';

export default function Register({ navigation }) {
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);

  const handleProceed = () => {
    if (
      !fullname.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password.trim() ||
      !confirmPassword.trim() ||
      !agree
    ) {
      alert('Please fill in all fields and agree to terms and conditions.');
      return;
    }
    navigation.navigate('MinistrySelect');
  };

  return (
    <ImageBackground
      source={require('../../assets/Background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.registerTitle}>Register Account</Text>

          <Text style={styles.label}>Fullname</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your fullname"
            placeholderTextColor="#888"
            value={fullname}
            onChangeText={setFullname}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#888"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your phone number"
            placeholderTextColor="#888"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>Create Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#888"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <Text style={styles.label}>Confirm Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#888"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />

          <View style={styles.agreeRow}>
            <Pressable
              style={styles.checkbox}
              onPress={() => setAgree(!agree)}
            >
              <View style={[styles.checkboxBox, agree && styles.checkboxChecked]}>
                {agree && <Text style={styles.checkboxTick}>✓</Text>}
              </View>
            </Pressable>
            <Text style={styles.agreeText}>Agree to terms and conditions</Text>
          </View>

          <TouchableOpacity style={styles.proceedBtn} onPress={handleProceed}>
            <Text style={styles.btnText}>Proceed</Text>
          </TouchableOpacity>

          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Already have account? </Text>
            <Pressable onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginBtnText}>Login</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    marginTop: 120,
    backgroundColor: 'white',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 30,
    alignItems: 'center',
    width: '100%',
    flex: 1,
  },
  registerTitle: {
    fontSize: 30,
    fontWeight: '500',
    marginBottom: 5,
    fontFamily: 'Shrikhand',
    color: '#333',
    textAlign: 'center',
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
    marginTop: 15,
    color: '#333',
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#167549',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 2,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#F5F5F5',
  },
  agreeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 15,
    alignSelf: 'flex-start',
  },
  checkbox: {
    marginRight: 8,
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#167549',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    backgroundColor: '#167549',
    borderColor: '#167549',
  },
  checkboxTick: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  agreeText: {
    fontSize: 14,
    color: '#333',
  },
  proceedBtn: {
    backgroundColor: '#167549',
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 25,
    marginTop: 10,
    marginBottom: 10,
  },
  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  loginText: {
    fontSize: 14,
    color: '#333',
  },
  loginBtnText: {
    fontSize: 14,
    color: '#167549',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});