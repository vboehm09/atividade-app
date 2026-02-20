import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome, Entypo, MaterialCommunityIcons } from '@expo/vector-icons';

const ProfileCard = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatarWrapper}>
          <Image 
            source={require('./assets/darth_vader.png')}
            style={styles.avatar} 
          />
        </View>

        <Text style={styles.name}>Dev Junior</Text>
        <Text style={styles.role}>Full Stack Developer</Text>

        <View style={styles.socialContainer}>
          <TouchableOpacity activeOpacity={0.7}>
            <FontAwesome name="github" size={32} color="#000" />
          </TouchableOpacity>
          
          <TouchableOpacity activeOpacity={0.7}>
            <Entypo name="linkedin-with-circle" size={32} color="#0077b5" />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7}>
            <MaterialCommunityIcons name="email" size={32} color="#db4437" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    width: '85%',
    maxWidth: 320,
    borderRadius: 30,
    padding: 30,
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  avatarWrapper: {
    marginBottom: 15,
    borderRadius: 60,
    overflow: 'hidden',
  },
  avatar: {
    width: 110,
    height: 110,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  role: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 25,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
});

export default ProfileCard;