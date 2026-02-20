import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function CounsellingLink({ goBack }: any) {
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>

        <Text style={styles.title}>Start Your Counselling</Text>
        <Text style={styles.subTitle}>
          Choose how you want to connect with the counsellor
        </Text>

        <View style={styles.grid}>
          {[
            { label: 'Chat (in-app)', desc: 'Text-based anonymous chat' },
            { label: 'Audio Call', desc: 'Voice-only session' },
            { label: 'Video Call', desc: 'Face-to-face session' },
            { label: 'External App', desc: 'Open any preferred app' },
          ].map((item, i) => (
            <View key={i} style={styles.optionBox}>
              <Text style={styles.optionLabel}>{item.label}</Text>
              <Text style={styles.optionDesc}>{item.desc}</Text>
              <TouchableOpacity style={styles.actionBtn}>
                <Text style={{ color: '#fff' }}>Open</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Session Tips</Text>
        <View style={styles.tipBox}>
          <Text>
            Find a quiet space. Keep your identity private if you prefer. Share how you feel honestly—this is a safe space.
          </Text>
        </View>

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
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subTitle: {
    color: '#666',
    marginBottom: 16,
  },
  grid: {
    marginBottom: 20,
  },
  optionBox: {
    backgroundColor: '#eee',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  optionLabel: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  optionDesc: {
    color: '#555',
    marginBottom: 10,
  },
  actionBtn: {
    backgroundColor: '#6A0DAD',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  tipBox: {
    backgroundColor: '#eee',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  backBtn: {
    backgroundColor: '#000',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
});
