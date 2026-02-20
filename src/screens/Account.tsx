import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
  ScrollView,
} from 'react-native';

export default function Account({ goBack }: any) {
  const [anonymous, setAnonymous] = React.useState(true);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* 🔹 PROFILE */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={{ fontSize: 28 }}>👤</Text>
          </View>
          <Text style={styles.username}>Username</Text>

          <View style={styles.anonRow}>
            <Text>Anonymous Mode</Text>
            <Switch value={anonymous} onValueChange={setAnonymous} />
          </View>
        </View>

        {/* 🔹 ACTION GRID */}
        <View style={styles.grid}>
          {[
            'Talk to Psychologist',
            'Book a Schedule',
            'Records',
            'Prescription History',
            'Anonymous Chat',
            'Bill History',
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.actionBox}>
              <Text style={styles.actionText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 🔹 FEELING */}
        <Text style={styles.sectionTitle}>How Are You Feeling Today?</Text>
        <View style={styles.feelRow}>
          {['Sad', 'Happy', 'Mid'].map((mood, index) => (
            <View key={index} style={styles.feelBox}>
              <Text>{mood}</Text>
            </View>
          ))}
        </View>

        {/* 🔹 QUOTE */}
        <Text style={styles.sectionTitle}>Motivational Quote</Text>
        <View style={styles.quoteBox}>
          <Text style={{ textAlign: 'center' }}>
            “You don’t have to control your thoughts. You just have to stop letting them control you.”
          </Text>
        </View>

        {/* 🔹 BACK */}
        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <Text style={{ color: '#fff', textAlign: 'center' }}>Back</Text>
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

  profileSection: {
    alignItems: 'center',
    marginBottom: 20,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  username: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  anonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  actionBox: {
    width: '48%',
    backgroundColor: '#eee',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  actionText: {
    textAlign: 'center',
    fontSize: 13,
  },

  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },

  feelRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },

  feelBox: {
    backgroundColor: '#eee',
    padding: 12,
    borderRadius: 20,
    marginRight: 10,
  },

  quoteBox: {
    backgroundColor: '#eee',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },

  backBtn: {
    backgroundColor: '#6A0DAD',
    padding: 14,
    borderRadius: 8,
  },
});
