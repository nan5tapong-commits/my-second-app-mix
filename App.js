import { StyleSheet, Text, View, Image, TouchableOpacity, Alert } from 'react-native';
import React from 'react';

export default function App() {
  return (
    <View style={styles.container}>
      
      <View style={styles.phoneFrame}>
        
        
        <Image source={require('./assets/anh-luffy-8.jpg')} style={styles.photo} />

        
        <Text style={styles.name}>นายนันทพงศ์ จิตพินิจยล</Text>

        
        <Text style={styles.subText}>ชื่อเล่นมิก · ปวช2./เทคโนโลยีสารสนเทศ</Text>

        
        <View style={styles.hobbyContainer}>
          <Text style={styles.hobbyItem}>♥ เขียนโปรแกรม</Text>
          <Text style={styles.hobbyItem}>♥ เล่นเกม</Text>
          <Text style={styles.hobbyItem}>♥ ฟังเพลง</Text>
        </View>

        
        <TouchableOpacity
          style={styles.button}
          onPress={() => Alert.alert('สวัสดีครับ!', 'ยินดีที่ได้รู้จักครับ')}
        >
          <Text style={styles.buttonText}>ทักทาย</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111B33', 
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  phoneFrame: {
    width: 340, 
    height: 620, 
    backgroundColor: '#FCF3D9', 
    borderRadius: 45,
    borderWidth: 10,
    borderColor: '#243154', 
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  photo: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: '#2563EB', 
    marginBottom: 16,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 6,
  },
  subText: {
    fontSize: 15,
    color: '#475569',
    marginBottom: 18,
  },
  hobbyContainer: {
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  hobbyItem: {
    fontSize: 15,
    color: '#1E293B',
  },
  button: {
    backgroundColor: '#2563EB', 
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});