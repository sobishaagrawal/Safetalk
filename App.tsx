import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import auth from '@react-native-firebase/auth';

import Dashboard from './src/screens/Dashboard';
import Login from './src/screens/Login';
import Signup from './src/screens/Signup';
import Account from './src/screens/Account';
import Counsellor from './src/screens/Counsellor';
import AppointmentBook from './src/screens/AppointmentBook';
import CounsellingLink from './src/screens/CounsellingLink';

type Screen =
  | 'dashboard'
  | 'login'
  | 'signup'
  | 'account'
  | 'counsellor'
  | 'appointment'
  | 'counsellingLink';

export default function App() {
  const [screen, setScreen] = useState<Screen>('dashboard');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(u => {
      setUser(u);
    });
    return unsubscribe;
  }, []);

  return (
    <View style={{ flex: 1 }}>
      {screen === 'dashboard' && (
        <Dashboard
          user={user}
          goLogin={() => setScreen('login')}
          goSignup={() => setScreen('signup')}
          goAccount={() => setScreen('account')}
          goCounsellor={() => setScreen('counsellor')}
        />
      )}

      {screen === 'login' && (
        <Login
          onSuccess={() => setScreen('dashboard')}
          goSignup={() => setScreen('signup')}
        />
      )}

      {screen === 'signup' && (
        <Signup
          onSuccess={() => setScreen('dashboard')}
          goLogin={() => setScreen('login')}
        />
      )}

      {screen === 'account' && (
        <Account goBack={() => setScreen('dashboard')} />
      )}

      {screen === 'counsellor' && (
        <Counsellor
          goBack={() => setScreen('dashboard')}
          goAppointment={() => setScreen('appointment')}
        />
      )}

      {screen === 'appointment' && (
        <AppointmentBook
          goBack={() => setScreen('counsellor')}
          goCounsellingLink={() => setScreen('counsellingLink')}
        />
      )}

      {screen === 'counsellingLink' && (
        <CounsellingLink goBack={() => setScreen('appointment')} />
      )}

      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 60,
          borderTopWidth: 1,
          backgroundColor: '#fff',
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
        }}
      >
        <TouchableOpacity onPress={() => setScreen('dashboard')}>
          <Text style={{ color: screen === 'dashboard' ? '#2979ff' : '#000' }}>
            Home
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setScreen('counsellor')}>
          <Text style={{ color: screen === 'counsellor' ? '#2979ff' : '#000' }}>
            Counsellor
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setScreen('account')}>
          <Text style={{ color: screen === 'account' ? '#2979ff' : '#000' }}>
            Account
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
