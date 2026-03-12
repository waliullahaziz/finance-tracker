import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { MOCK_USER } from '../constants/data';

const MenuItem = ({ icon, iconColor, title, subtitle, onPress, showSwitch, switchValue }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
    <View style={[styles.menuIcon, { backgroundColor: (iconColor || COLORS.primary) + '15' }]}>
      <Ionicons name={icon} size={20} color={iconColor || COLORS.primary} />
    </View>
    <View style={styles.menuContent}>
      <Text style={styles.menuTitle}>{title}</Text>
      {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
    </View>
    {showSwitch ? (
      <Switch
        value={switchValue}
        trackColor={{ false: COLORS.border, true: COLORS.primary + '50' }}
        thumbColor={switchValue ? COLORS.primary : COLORS.textLight}
      />
    ) : (
      <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
    )}
  </TouchableOpacity>
);

const ProfileScreen = () => {
  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity style={styles.editButton}>
          <Ionicons name="create-outline" size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {MOCK_USER.name.split(' ').map((n) => n[0]).join('')}
              </Text>
            </View>
            <View style={styles.onlineDot} />
          </View>
          <Text style={styles.userName}>{MOCK_USER.name}</Text>
          <Text style={styles.userEmail}>{MOCK_USER.email}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>Rs 183K</Text>
              <Text style={styles.statLabel}>Balance</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>156</Text>
              <Text style={styles.statLabel}>Transactions</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>52%</Text>
              <Text style={styles.statLabel}>Saved</Text>
            </View>
          </View>
        </View>

        {/* Settings Sections */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ACCOUNT</Text>
          <View style={styles.menuGroup}>
            <MenuItem
              icon="person-outline"
              title="Personal Info"
              subtitle="Name, email, phone"
            />
            <MenuItem
              icon="card-outline"
              iconColor={COLORS.accent}
              title="Payment Methods"
              subtitle="Cards, bank accounts"
            />
            <MenuItem
              icon="shield-checkmark-outline"
              iconColor={COLORS.income}
              title="Security"
              subtitle="Password, 2FA"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>PREFERENCES</Text>
          <View style={styles.menuGroup}>
            <MenuItem
              icon="notifications-outline"
              iconColor={COLORS.warning}
              title="Notifications"
              showSwitch
              switchValue={notifications}
              onPress={() => setNotifications(!notifications)}
            />
            <MenuItem
              icon="moon-outline"
              iconColor={COLORS.entertainment}
              title="Dark Mode"
              showSwitch
              switchValue={darkMode}
              onPress={() => setDarkMode(!darkMode)}
            />
            <MenuItem
              icon="globe-outline"
              iconColor={COLORS.bills}
              title="Currency"
              subtitle="PKR - Pakistani Rupee"
            />
            <MenuItem
              icon="language-outline"
              iconColor={COLORS.primary}
              title="Language"
              subtitle="English"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SUPPORT</Text>
          <View style={styles.menuGroup}>
            <MenuItem
              icon="help-circle-outline"
              iconColor={COLORS.accent}
              title="Help Center"
              subtitle="FAQs, contact support"
            />
            <MenuItem
              icon="document-text-outline"
              iconColor={COLORS.textSecondary}
              title="Terms & Privacy"
            />
            <MenuItem
              icon="star-outline"
              iconColor={COLORS.warning}
              title="Rate the App"
            />
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.danger} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Version 1.0.0</Text>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingTop: 60,
    paddingBottom: SIZES.padding,
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.text,
  },
  editButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  profileCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusLarge,
    marginHorizontal: SIZES.padding,
    padding: SIZES.paddingLarge,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.white,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.income,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  userName: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginBottom: SIZES.paddingLarge,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: SIZES.h4,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.border,
  },
  section: {
    marginTop: SIZES.paddingLarge,
    paddingHorizontal: SIZES.padding,
  },
  sectionLabel: {
    fontSize: SIZES.small,
    fontWeight: '700',
    color: COLORS.textLight,
    marginBottom: 10,
    letterSpacing: 1,
  },
  menuGroup: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.danger + '10',
    marginHorizontal: SIZES.padding,
    marginTop: SIZES.paddingLarge,
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    gap: 8,
  },
  logoutText: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.danger,
  },
  versionText: {
    textAlign: 'center',
    fontSize: SIZES.small,
    color: COLORS.textLight,
    marginTop: SIZES.padding,
  },
});

export default ProfileScreen;
