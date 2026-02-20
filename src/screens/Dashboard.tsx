import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import auth from '@react-native-firebase/auth';

const { width } = Dimensions.get('window');

export default function Dashboard({
  user,
  goLogin,
  goSignup,
  goAccount,
  goCounsellor,
}: any) {
  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* 🔹 TOP BAR */}
        <View style={styles.topBar}>
          <TextInput placeholder="Search" style={styles.search} />

          <TouchableOpacity style={styles.consultBtn}>
            <Text style={styles.consultText}>Get Consultation</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.profileIcon} onPress={goAccount}>
            <Text>👤</Text>
          </TouchableOpacity>
        </View>

        {/* 🔹 BANNER */}
        <Image
          source={{
            uri: 'https://github.com/Sobisha-Agrawal/safetalkapp/blob/main/banner.png?raw=true',
          }}
          style={styles.banner}
        />

        {/* 🔹 SERVICES */}
        <Text style={styles.sectionTitle}>Services</Text>
        <Text style={styles.subTitle}>
          Choose the type of support you need
        </Text>

        <View style={styles.grid}>
          {[
            'Anxiety Support',
            'Depression Help',
            'Stress Management',
            'Relationship Issues',
            'Career Counselling',
            'Sleep Problems',
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.categoryBox}>
              <Text style={styles.categoryText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 🔹 FEELINGS */}
        <Text style={styles.sectionTitle}>How Are You Feeling Today?</Text>
        <View style={styles.row}>
          {['Sad', 'Okay', 'Happy'].map((mood, index) => (
            <View key={index} style={styles.feelBox}>
              <Text>{mood}</Text>
            </View>
          ))}
        </View>

        {/* 🔹 COUNSELLORS HEADER */}
        <View style={styles.counsellorHeader}>
          <Text style={styles.sectionTitle}>Counsellors</Text>

          {/* 🔗 VIEW MORE → COUNSELLOR SCREEN */}
          <TouchableOpacity onPress={goCounsellor}>
            <Text style={styles.viewMore}>View More</Text>
          </TouchableOpacity>
        </View>

        {/* Counsellor Preview */}
        <View style={styles.counsellorCard}>
          <View style={styles.avatar}>
            <Text>👩‍⚕️</Text>
          </View>
          <View>
            <Text style={styles.counsellorName}>
              Dr. Sobisha Agrawal
            </Text>
            <Text style={styles.counsellorDesc}>
              Psychiatrist • Anxiety & Depression
            </Text>
          </View>
        </View>

        {/* 🔹 AUTH */}
        {!user && (
          <>
            <TouchableOpacity style={styles.authBtn} onPress={goLogin}>
              <Text style={styles.authText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.authBtn} onPress={goSignup}>
              <Text style={styles.authText}>Sign Up</Text>
            </TouchableOpacity>
          </>
        )}
        {user && (
          <TouchableOpacity style={styles.authBtn} onPress={() => auth().signOut()}>
            <Text style={styles.authText}>Logout</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: width * 0.04,
    paddingBottom: 100,
  },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  search: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    height: 40,
    marginRight: 8,
  },

  consultBtn: {
    backgroundColor: '#000',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },

  consultText: {
    color: '#fff',
    fontSize: 12,
  },

  profileIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  banner: {
    width: '100%',
    height: width * 0.45,
    borderRadius: 12,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  subTitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  categoryBox: {
    width: '48%',
    backgroundColor: '#eee',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 10,
  },

  categoryText: {
    textAlign: 'center',
    fontSize: 13,
  },

  row: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  feelBox: {
    backgroundColor: '#eee',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 10,
  },

  counsellorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  viewMore: {
    color: '#6A0DAD',
    fontWeight: 'bold',
  },

  counsellorCard: {
    flexDirection: 'row',
    backgroundColor: '#eee',
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
    alignItems: 'center',
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  counsellorName: {
    fontWeight: 'bold',
  },

  counsellorDesc: {
    fontSize: 12,
    color: '#555',
  },

  authBtn: {
    backgroundColor: '#6A0DAD',
    padding: 14,
    borderRadius: 8,
    marginTop: 12,
  },

  authText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
