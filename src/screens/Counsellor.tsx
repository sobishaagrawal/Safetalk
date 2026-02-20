import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function Counsellor({ goAppointment, goBack }: any) {
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* 🔹 TOP BAR */}
        <View style={styles.topBar}>
          <TextInput placeholder="Search" style={styles.search} />
          <TouchableOpacity style={styles.filterBtn}>
            <Text>Filter</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>👤</Text>
          </TouchableOpacity>
        </View>

        {/* 🔹 RECENT */}
        <Text style={styles.sectionTitle}>Recent</Text>

        {[1, 2].map((_, i) => (
          <View key={i} style={styles.card}>
            <View style={styles.avatar}>
              <Text>👩‍⚕️</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>About Counsellor</Text>
            </View>
            <TouchableOpacity
              style={styles.consultBtn}
              onPress={goAppointment}
            >
              <Text style={styles.consultText}>Consult</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* 🔹 ALL COUNSELLORS */}
        <Text style={styles.sectionTitle}>Counsellors</Text>

        {[1, 2, 3, 4, 5].map((_, i) => (
          <View key={i} style={styles.card}>
            <View style={styles.avatar}>
              <Text>👨‍⚕️</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>About Counsellor</Text>
            </View>
            <TouchableOpacity
              style={styles.consultBtn}
              onPress={goAppointment}
            >
              <Text style={styles.consultText}>Consult</Text>
            </TouchableOpacity>
          </View>
        ))}

        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <Text style={{ color: '#fff' }}>Back</Text>
        </TouchableOpacity>
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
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
  filterBtn: {
    backgroundColor: '#eee',
    padding: 8,
    borderRadius: 12,
    marginRight: 8,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  name: {
    fontSize: 13,
  },
  consultBtn: {
    backgroundColor: '#000',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  consultText: {
    color: '#fff',
    fontSize: 12,
  },
  backBtn: {
    backgroundColor: '#6A0DAD',
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
});
