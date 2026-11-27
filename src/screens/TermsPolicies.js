import React, { useState } from 'react';
import {
    View,
    Text,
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

const SUPPORT_EMAIL = 'support@bharatbargains.com'; // apna email yaha daalo

/*
 * All policy content lives here. Change the text to match your real policies.
 * Each section has: a heading + a list of points (bullets)
 */
const POLICIES = [
    {
        id: 'terms',
        icon: 'document-text-outline',
        title: 'Terms of Use',
        updated: 'Last updated: 1 January 2026',
        sections: [
            {
                heading: 'Using the app',
                points: [
                    'You must be 18 years or older, or use the app under a parent or guardian.',
                    'Keep your login details safe. You are responsible for all activity on your account.',
                    'Do not misuse the app, try to hack it, or post false information.',
                ],
            },
            {
                heading: 'Orders and prices',
                points: [
                    'Prices and offers can change without notice.',
                    'We may cancel an order if the product is out of stock or the price was shown by mistake.',
                    'Your order is confirmed only after payment succeeds or Cash on Delivery is accepted.',
                ],
            },
            {
                heading: 'Account suspension',
                points: [
                    'We can suspend or close accounts that break these terms or misuse offers and coupons.',
                ],
            },
        ],
    },
    {
        id: 'privacy',
        icon: 'shield-checkmark-outline',
        title: 'Privacy Policy',
        updated: 'Last updated: 1 January 2026',
        sections: [
            {
                heading: 'What we collect',
                points: [
                    'Name, email, mobile number, gender and date of birth that you add to your profile.',
                    'Saved addresses and order history.',
                    'Basic device information to keep the app secure and working well.',
                ],
            },
            {
                heading: 'How we use it',
                points: [
                    'To process and deliver your orders.',
                    'To send order updates and, if you allow, offers and notifications.',
                    'To improve the app and prevent fraud.',
                ],
            },
            {
                heading: 'Your choices',
                points: [
                    'You can edit your profile and delete saved addresses any time.',
                    'We do not sell your personal data to anyone.',
                    'To delete your account, write to our support team.',
                ],
            },
        ],
    },
    {
        id: 'returns',
        icon: 'return-down-back-outline',
        title: 'Return & Refund Policy',
        updated: 'Last updated: 1 January 2026',
        sections: [
            {
                heading: 'Returns',
                points: [
                    'Most products can be returned within 7 days of delivery.',
                    'The product must be unused, with tags, box and invoice.',
                    'Some items such as innerwear and personal care cannot be returned.',
                ],
            },
            {
                heading: 'Refunds',
                points: [
                    'Refund goes to your original payment method in 5 to 7 working days after pickup.',
                    'For Cash on Delivery orders, refund goes to your bank account or wallet.',
                ],
            },
        ],
    },
    {
        id: 'shipping',
        icon: 'cube-outline',
        title: 'Shipping & Delivery',
        updated: 'Last updated: 1 January 2026',
        sections: [
            {
                heading: 'Delivery time',
                points: [
                    'Most orders arrive in 3 to 7 working days, depending on your pincode.',
                    'You will get tracking updates after the order is shipped.',
                ],
            },
            {
                heading: 'Delivery charges',
                points: [
                    'Delivery charges, if any, are shown at checkout before you pay.',
                ],
            },
        ],
    },
    {
        id: 'cancel',
        icon: 'close-circle-outline',
        title: 'Cancellation Policy',
        updated: 'Last updated: 1 January 2026',
        sections: [
            {
                heading: 'Cancel an order',
                points: [
                    'You can cancel an order before it is shipped.',
                    'After shipping, you can refuse delivery or return the product.',
                    'Prepaid orders are refunded to the original payment method.',
                ],
            },
        ],
    },
    {
        id: 'licenses',
        icon: 'code-slash-outline',
        title: 'Open Source Licenses',
        updated: 'Third-party libraries used in this app',
        sections: [
            {
                heading: 'Libraries',
                points: [
                    'React Native (MIT License)',
                    'React Navigation (MIT License)',
                    'react-native-vector-icons (MIT License)',
                    'react-native-safe-area-context (MIT License)',
                    'Axios (MIT License)',
                ],
            },
            {
                heading: 'Trademarks',
                points: [
                    'All product names, logos and brands belong to their respective owners.',
                ],
            },
        ],
    },
];

const TermsPolicies = ({ navigation }) => {
    // Which item is open (only one can be open at a time)
    const [openId, setOpenId] = useState(null);

    const toggle = (id) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setOpenId((prev) => (prev === id ? null : id));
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
                <Text style={styles.topTitle}>Terms, Policies and Licenses</Text>
            </View>

            <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
                <View style={styles.section}>
                    {POLICIES.map((p, i) => {
                        const open = openId === p.id;
                        const isLast = i === POLICIES.length - 1;
                        return (
                            <View key={p.id} style={[styles.item, isLast && !open && styles.itemLast]}>
                                {/* Row (tap to open/close) */}
                                <TouchableOpacity style={styles.row} activeOpacity={0.7} onPress={() => toggle(p.id)}>
                                    <Ionicons name={p.icon} size={20} color={GOLD_DARK} />
                                    <Text style={styles.rowLabel}>{p.title}</Text>
                                    <Ionicons
                                        name={open ? 'chevron-up' : 'chevron-down'}
                                        size={18}
                                        color="#bdbdbd"
                                    />
                                </TouchableOpacity>

                                {/* Content */}
                                {open && (
                                    <View style={styles.content}>
                                        <Text style={styles.updated}>{p.updated}</Text>

                                        {p.sections.map((s) => (
                                            <View key={s.heading} style={styles.block}>
                                                <Text style={styles.heading}>{s.heading}</Text>
                                                {s.points.map((pt, idx) => (
                                                    <View key={idx} style={styles.pointRow}>
                                                        <View style={styles.dot} />
                                                        <Text style={styles.pointText}>{pt}</Text>
                                                    </View>
                                                ))}
                                            </View>
                                        ))}
                                    </View>
                                )}
                            </View>
                        );
                    })}
                </View>

                {/* Contact card */}
                <View style={styles.contactCard}>
                    <Text style={styles.contactTitle}>Have a question about our policies?</Text>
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

export default TermsPolicies;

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
    rowLabel: { flex: 1, marginLeft: 14, fontSize: 15, color: TEXT },

    // opened content
    content: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        backgroundColor: '#fffdf5',
        borderTopWidth: 0.5,
        borderColor: '#eeeeee',
    },
    updated: { fontSize: 12, color: GREY, marginTop: 12 },
    block: { marginTop: 14 },
    heading: { fontSize: 14, fontWeight: '700', color: TEXT, marginBottom: 6 },
    pointRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
    dot: {
        width: 5,
        height: 5,
        borderRadius: 3,
        backgroundColor: GOLD_DARK,
        marginTop: 7,
        marginRight: 10,
    },
    pointText: { flex: 1, fontSize: 13.5, lineHeight: 20, color: '#424242' },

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