import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function AppointmentBook({ goBack, goCounsellingLink }: any) {
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* 🔹 COUNSELLOR INFO */}
        <View style={styles.infoBox}>
          <View style={styles.avatar}>
            <Text style={{ fontSize: 22 }}>👩‍⚕️</Text>
          </View>
          <Text style={styles.infoText}>Counsellor’s Information</Text>
        </View>

        {/* 🔹 ANON MODE */}
        <View style={styles.row}>
          <View style={styles.option}><Text>Anonymous</Text></View>
          <View style={styles.option}><Text>Unanonymous</Text></View>
        </View>

        {/* 🔹 WHERE TO TALK */}
        <Text style={styles.sectionTitle}>Where to Talk?</Text>
        <View style={styles.row}>
          {['Chat', 'Audio', 'Video'].map((o, i) => (
            <View key={i} style={styles.option}>
              <Text>{o}</Text>
            </View>
          ))}
        </View>

        {/* 🔹 APPOINTMENT */}
        <Text style={styles.sectionTitle}>Appointment</Text>
        <View style={styles.row}>
          {['Now', 'Time', 'Date'].map((o, i) => (
            <View key={i} style={styles.option}>
              <Text>{o}</Text>
            </View>
          ))}
        </View>

        {/* 🔹 PAYMENT */}
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <View style={styles.grid}>
          {['eSewa', 'Khalti', 'IME Pay', 'Cash'].map((p, i) => (
            <View key={i} style={styles.payBox}>
              <Text>{p}</Text>
            </View>
          ))}
        </View>

        {/* 🔹 ACTION BUTTONS */}
        <TouchableOpacity style={styles.emergencyBtn}>
          <Text>Emergency Contact</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bookBtn} onPress={goCounsellingLink}>
          <Text style={{ color: '#fff' }}>Book Consultation</Text>
        </TouchableOpacity>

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
  infoBox: {
    alignItems: 'center',
    backgroundColor: '#eee',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoText: {
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  option: {
    backgroundColor: '#eee',
    padding: 12,
    borderRadius: 20,
    marginRight: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  payBox: {
    backgroundColor: '#eee',
    padding: 14,
    borderRadius: 12,
    width: '48%',
    marginRight: '4%',
    marginBottom: 10,
    alignItems: 'center',
  },
  emergencyBtn: {
    backgroundColor: '#ddd',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  bookBtn: {
    backgroundColor: '#6A0DAD',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  backBtn: {
    backgroundColor: '#000',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
});
