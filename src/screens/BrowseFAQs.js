import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

// This is required to enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// Same colors as AccountScreen
const GOLD = '#F5B800';
const GOLD_DARK = '#C99700';
const BG = '#f1f3f6';
const TEXT = '#212121';
const GREY = '#878787';

const SUPPORT_EMAIL = 'support@bharatbargains.com'; // put your own support email here

const CATEGORIES = ['All', 'Orders', 'Payments', 'Returns', 'Account'];

/*
 * All FAQ content lives here. Change the text to match your real answers.
 * "cat" must be one of the CATEGORIES above (except "All").
 */
const FAQS = [
  {
    id: 'o1',
    cat: 'Orders',
    q: 'How can I track my order?',
    a: 'Open the Orders section in your account and tap the order. You will see the current status and tracking updates once it is shipped.',
  },
  {
    id: 'o2',
    cat: 'Orders',
    q: 'How long does delivery take?',
    a: 'Most orders arrive in 3 to 7 working days, depending on your pincode. The estimated date is shown on the product page and at checkout.',
  },
  {
    id: 'o3',
    cat: 'Orders',
    q: 'Can I change my delivery address after placing an order?',
    a: 'You can change the address only before the order is shipped. After that, the address cannot be changed.',
  },
  {
    id: 'o4',
    cat: 'Orders',
    q: 'How do I cancel an order?',
    a: 'Go to Orders, select the order and tap Cancel. You can cancel only before the order is shipped. Prepaid orders are refunded to the original payment method.',
  },
  // {
  //   id: 'p1',
  //   cat: 'Payments',
  //   q: 'Which payment methods do you accept?',
  //   a: 'We accept UPI, debit and credit cards, net banking, wallets and Cash on Delivery on eligible orders.',
  // },
  // {
  //   id: 'p2',
  //   cat: 'Payments',
  //   q: 'My money was deducted but the order was not placed. What should I do?',
  //   a: 'Do not worry. If the order was not confirmed, the amount is usually refunded automatically within 5 to 7 working days. If it is not, contact support with your payment reference.',
  // },
  // {
  //   id: 'p3',
  //   cat: 'Payments',
  //   q: 'Are my card details safe?',
  //   a: 'Yes. Payments are processed through secure payment gateways. We do not store your full card number or CVV.',
  // },
  // {
  //   id: 'r1',
  //   cat: 'Returns',
  //   q: 'What is the return policy?',
  //   a: 'Most products can be returned within 7 days of delivery. The product must be unused, with tags, box and invoice. Some items such as innerwear cannot be returned.',
  // },
  // {
  //   id: 'r2',
  //   cat: 'Returns',
  //   q: 'When will I get my refund?',
  //   a: 'After the returned product is picked up and checked, the refund is sent in 5 to 7 working days to your original payment method.',
  // },
  // {
  //   id: 'r3',
  //   cat: 'Returns',
  //   q: 'I received a damaged or wrong product. What now?',
  //   a: 'Raise a return request within 48 hours of delivery and add clear photos of the product and the packaging. We will arrange a pickup and a replacement or refund.',
  // },
  // {
  //   id: 'a1',
  //   cat: 'Account',
  //   q: 'How do I edit my profile?',
  //   a: 'Go to Account, then Edit Profile. You can update your name, email, gender and date of birth. The mobile number cannot be changed.',
  // },
  // {
  //   id: 'a2',
  //   cat: 'Account',
  //   q: 'How do I add or remove a saved address?',
  //   a: 'Go to Account, then Saved Addresses. Use the add button for a new address, or open an existing address to edit or delete it.',
  // },
  // {
  //   id: 'a3',
  //   cat: 'Account',
  //   q: 'How do I log out?',
  //   a: 'Open the Account tab, scroll to the bottom and tap Log Out.',
  // },
];

const BrowseFAQs = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  // Which FAQ is open (only one can be open at a time)
  const [openId, setOpenId] = useState(null);

  // Filter by category and by search text (question or answer)
  const list = useMemo(() => {
    const s = query.trim().toLowerCase();
    return FAQS.filter((f) => {
      const catOk = cat === 'All' || f.cat === cat;
      const textOk = !s || f.q.toLowerCase().includes(s) || f.a.toLowerCase().includes(s);
      return catOk && textOk;
    });
  }, [query, cat]);

  const toggle = (id) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenId((prev) => (prev === id ? null : id));
  };

  const pickCat = (c) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setCat(c);
    setOpenId(null);
  };

  const mailSupport = async () => {
    const url = `mailto:${SUPPORT_EMAIL}`;
    try {
      const ok = await Linking.canOpenURL(url);
      if (ok) await Linking.openURL(url);
      else Alert.alert('Email', `Please write to ${SUPPORT_EMAIL}`);
    } catch (e) {
      Alert.alert('Email', `Please write to ${SUPPORT_EMAIL}`);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar backgroundColor={GOLD} barStyle="dark-content" />

      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={26} color={TEXT} />
        </TouchableOpacity>
        <Text style={styles.topTitle}>Browse FAQs</Text>
      </View>

      <ScrollView
        style={styles.body}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Search */}
        <View style={styles.searchWrap}>
          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={20} color={GREY} />
            <TextInput
              style={styles.searchInput}
              value={query}
              onChangeText={setQuery}
              placeholder="Search your question"
              placeholderTextColor="#b0b0b0"
              returnKeyType="search"
            />
            {query.length > 0 && (
              <TouchableOpacity
                onPress={() => setQuery('')}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="close-circle" size={18} color="#bdbdbd" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Category chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipScroll}
          contentContainerStyle={styles.chipRow}
        >
          {CATEGORIES.map((c) => {
            const on = cat === c;
            return (
              <TouchableOpacity
                key={c}
                style={[styles.chip, on && styles.chipOn]}
                activeOpacity={0.8}
                onPress={() => pickCat(c)}
              >
                <Text style={[styles.chipText, on && styles.chipTextOn]}>{c}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* FAQ list */}
        {list.length > 0 ? (
          <View style={styles.section}>
            {list.map((f, i) => {
              const open = openId === f.id;
              const isLast = i === list.length - 1;
              return (
                <View key={f.id} style={[styles.item, isLast && styles.itemLast]}>
                  <TouchableOpacity style={styles.row} activeOpacity={0.7} onPress={() => toggle(f.id)}>
                    <Text style={[styles.question, open && styles.questionOn]}>{f.q}</Text>
                    <Ionicons
                      name={open ? 'chevron-up' : 'chevron-down'}
                      size={18}
                      color="#bdbdbd"
                    />
                  </TouchableOpacity>

                  {open && (
                    <View style={styles.answerBox}>
                      <Text style={styles.answer}>{f.a}</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        ) : (
          <View style={styles.empty}>
            <Ionicons name="help-circle-outline" size={46} color="#bdbdbd" />
            <Text style={styles.emptyTitle}>No matching questions</Text>
            <Text style={styles.emptyText}>Try different words, or contact support below.</Text>
          </View>
        )}

        {/* Contact card */}
        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>Still need help?</Text>
          <Text style={styles.contactText}>Write to us and we will reply within 2 working days.</Text>
          <TouchableOpacity style={styles.contactBtn} activeOpacity={0.85} onPress={mailSupport}>
            <Ionicons name="mail-outline" size={18} color={TEXT} />
            <Text style={styles.contactBtnText}>Email support</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.version}>Bharat Bargains · v1.0.0</Text>
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default BrowseFAQs;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: GOLD },
  body: { flex: 1, backgroundColor: BG },

  // top bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: GOLD,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  topTitle: { marginLeft: 16, fontSize: 18, fontWeight: '700', color: TEXT, flex: 1 },

  // search
  searchWrap: { backgroundColor: '#fff', padding: 12 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 4,
    paddingHorizontal: 12,
    backgroundColor: '#fafafa',
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 15, color: TEXT, paddingVertical: 0 },

  // category chips
  chipScroll: { backgroundColor: '#fff', flexGrow: 0 },
  chipRow: { paddingHorizontal: 12, paddingBottom: 12 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#d9d9d9',
    marginRight: 8,
    backgroundColor: '#fff',
  },
  chipOn: { backgroundColor: '#FFF8E1', borderColor: GOLD_DARK },
  chipText: { fontSize: 13, color: GREY },
  chipTextOn: { color: TEXT, fontWeight: '700' },

  // list
  section: { backgroundColor: '#fff', marginTop: 8 },
  item: { borderBottomWidth: 0.5, borderColor: '#eeeeee' },
  itemLast: { borderBottomWidth: 0 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  question: { flex: 1, marginRight: 12, fontSize: 15, lineHeight: 21, color: TEXT },
  questionOn: { fontWeight: '700' },
  answerBox: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 2,
    backgroundColor: '#fffdf5',
  },
  answer: { fontSize: 13.5, lineHeight: 20, color: '#424242' },

  // empty state
  empty: { alignItems: 'center', backgroundColor: '#fff', marginTop: 8, paddingVertical: 40 },
  emptyTitle: { fontSize: 15, fontWeight: '700', color: TEXT, marginTop: 10 },
  emptyText: { fontSize: 13, color: GREY, marginTop: 4 },

  // contact
  contactCard: { backgroundColor: '#fff', marginTop: 8, padding: 16 },
  contactTitle: { fontSize: 15, fontWeight: '700', color: TEXT },
  contactText: { fontSize: 13, color: GREY, marginTop: 4 },
  contactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 42,
    borderRadius: 4,
    backgroundColor: GOLD,
    marginTop: 14,
  },
  contactBtnText: { marginLeft: 8, fontSize: 14, fontWeight: '800', color: TEXT },

  version: { textAlign: 'center', color: GREY, fontSize: 12, marginTop: 16 },
});