import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, Pressable } from 'react-native';

const ministries = [
  'Sunday School Teacher',
  'Usher',
  'Dance Ministry',
  'Worship Team',
  'Technical Team',
  'Media Team',
];

export default function MinistrySelect({ navigation }) {
  const [selected, setSelected] = useState(null);

  // Split ministries into rows of 2
  const rows = [];
  for (let i = 0; i < ministries.length; i += 2) {
    rows.push(ministries.slice(i, i + 2));
  }

  const handleSignUp = () => {
    navigation.navigate('Dashboard');
  };

  return (
    <ImageBackground
      source={require('../../assets/Background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Select your Ministry</Text>
          <View style={styles.grid}>
            {rows.map((row, rowIdx) => (
              <View style={styles.row} key={rowIdx}>
                {row.map((ministry, idx) => {
                  const index = rowIdx * 2 + idx;
                  return (
                    <TouchableOpacity
                      key={ministry}
                      style={[
                        styles.ministryBtn,
                        selected === index && styles.selectedBtn,
                        styles.shadow,
                      ]}
                      onPress={() => setSelected(index)}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.btnText,
                          selected === index && styles.selectedBtnText,
                        ]}
                      >
                        {ministry}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
          </View>
          <TouchableOpacity
            style={styles.signupBtn}
            onPress={handleSignUp}
          >
            <Text style={styles.signupBtnText}>Sign up</Text>
          </TouchableOpacity>
          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Already have account? </Text>
            <Pressable onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginBtnText}>Login now</Text>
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
  title: {
    marginTop: 50,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 30,
    color: '#222',
    textAlign: 'left',
    alignSelf: 'flex-start',
    fontFamily: 'Shrikhand',
  },
  grid: {
    marginBottom: 40,
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  ministryBtn: {
    backgroundColor: '#fff',
    paddingVertical: 18,
    paddingHorizontal: 22,
    borderRadius: 16,
    marginHorizontal: 8,
    minWidth: 150,
    maxWidth: 150, // Ensure all buttons have the same width
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedBtn: {
    borderColor: '#167549',
  },
  btnText: {
    color: '#222',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  selectedBtnText: {
    color: '#167549',
    fontWeight: '700',
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.13,
    shadowRadius: 4,
    elevation: 4,
  },
  signupBtn: {
    backgroundColor: '#167549',
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 25,
    marginTop: 80,
    marginBottom: 18,
    alignSelf: 'center',
    height : 46,
    width: '60%',
  },
  signupBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  loginText: {
    fontSize: 15,
    color: '#333',
  },
  loginBtnText: {
    fontSize: 15,
    color: '#222',
    fontWeight: '700',
    textDecorationLine: 'underline',
    marginLeft: 2,
  },
});