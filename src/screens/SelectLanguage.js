// src/screens/SelectLanguage.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Same colors as AccountScreen
const GOLD = '#F5B800';
const GOLD_DARK = '#C99700';
const BG = '#f1f3f6';
const TEXT = '#212121';
const GREY = '#878787';

/*
 * available: true  -> user can select it
 * available: false -> shown in grey, user cannot select it ("Coming soon")
 * When you add a new language to the app, just change its "available" to true.
 */
const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English', available: true },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', available: false },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', available: false },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', available: false },
  { code: 'mr', name: 'Marathi', native: 'मराठी', available: false },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', available: false },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', available: false },
  { code: 'ur', name: 'Urdu', native: 'اردو', available: false },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', available: false },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', available: false },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', available: false },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', available: false },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া', available: false },
  { code: 'mai', name: 'Maithili', native: 'मैथिली', available: false },
  { code: 'bho', name: 'Bhojpuri', native: 'भोजपुरी', available: false },
  { code: 'ne', name: 'Nepali', native: 'नेपाली', available: false },
  { code: 'sa', name: 'Sanskrit', native: 'संस्कृतम्', available: false },
  { code: 'ks', name: 'Kashmiri', native: 'कॉशुर', available: false },
];

const SelectLanguage = ({ navigation }) => {
  // English is always selected at the start
  const [selected, setSelected] = useState('en');

  // Read the saved language (only English can be saved for now)
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem('app_language');
        const found = LANGUAGES.find((l) => l.code === saved && l.available);
        if (found) setSelected(found.code);
      } catch (error) {
        console.log('Language read error:', error.message);
      }
    })();
  }, []);

  // Tap on a language
  const onSelect = (lang) => {
    if (!lang.available) {
      Alert.alert('Coming soon', `${lang.name} will be available soon.`);
      return;
    }
    setSelected(lang.code);
  };

  // Save the language and go back
  const save = async () => {
    try {
      await AsyncStorage.setItem('app_language', selected);
    } catch (error) {
      console.log('Language save error:', error.message);
    }
    navigation.goBack();
  };

  // One language row
  const renderItem = ({ item }) => {
    const on = item.code === selected;

    return (
      <TouchableOpacity
        style={[styles.row, on && styles.rowOn]}
        activeOpacity={item.available ? 0.7 : 1}
        onPress={() => onSelect(item)}
      >
        <Ionicons
          name={on ? 'radio-button-on' : 'radio-button-off'}
          size={22}
          color={on ? GOLD_DARK : item.available ? '#bdbdbd' : '#e0e0e0'}
        />

        <View style={styles.names}>
          <Text style={[styles.native, !item.available && styles.greyText]}>{item.native}</Text>
          <Text style={[styles.name, !item.available && styles.greyText]}>{item.name}</Text>
        </View>

        {!item.available && (
          <View style={styles.soonBadge}>
            <Text style={styles.soonText}>Coming soon</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar backgroundColor={GOLD} barStyle="dark-content" />

      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="arrow-back" size={26} color={TEXT} />
        </TouchableOpacity>
        <Text style={styles.topTitle}>Select Language</Text>
      </View>

      <FlatList
        style={styles.list}
        data={LANGUAGES}
        keyExtractor={(item) => item.code}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<Text style={styles.hint}>Choose your language</Text>}
        contentContainerStyle={{ paddingBottom: 16 }}
      />

      {/* Save button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.saveBtn} activeOpacity={0.85} onPress={save}>
          <Text style={styles.saveText}>SAVE</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SelectLanguage;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: GOLD },
  list: { flex: 1, backgroundColor: BG },

  // top bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: GOLD,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  topTitle: { marginLeft: 16, fontSize: 18, fontWeight: '700', color: TEXT },

  hint: {
    fontSize: 13,
    fontWeight: '700',
    color: GREY,
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },

  // language row
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderColor: '#eeeeee',
  },
  rowOn: { backgroundColor: '#FFF8E1' },
  names: { flex: 1, marginLeft: 14 },
  native: { fontSize: 16, fontWeight: '600', color: TEXT },
  name: { fontSize: 12, color: GREY, marginTop: 2 },
  greyText: { color: '#b5b5b5' },

  // "Coming soon" tag
  soonBadge: {
    backgroundColor: '#f0f0f0',
    borderRadius: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  soonText: { fontSize: 10, fontWeight: '700', color: GREY },

  // save button
  bottomBar: {
    backgroundColor: '#fff',
    padding: 12,
    borderTopWidth: 0.5,
    borderColor: '#e0e0e0',
  },
  saveBtn: {
    height: 48,
    borderRadius: 4,
    backgroundColor: GOLD,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  saveText: { fontSize: 16, fontWeight: '800', color: TEXT, letterSpacing: 1 },
});