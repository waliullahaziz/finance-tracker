import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const BalanceCard = ({ totalBalance, income, expense }) => {
  return (
    <View style={styles.container}>
      <View style={styles.gradient}>
        <Text style={styles.label}>Total Balance</Text>
        <Text style={styles.balance}>Rs {totalBalance.toLocaleString()}</Text>

        <View style={styles.row}>
          <View style={styles.incomeContainer}>
            <View style={styles.iconCircle}>
              <Ionicons name="arrow-down" size={16} color={COLORS.success} />
            </View>
            <View>
              <Text style={styles.subLabel}>Income</Text>
              <Text style={styles.subAmount}>Rs {income.toLocaleString()}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.expenseContainer}>
            <View style={[styles.iconCircle, { backgroundColor: COLORS.danger + '20' }]}>
              <Ionicons name="arrow-up" size={16} color={COLORS.danger} />
            </View>
            <View>
              <Text style={styles.subLabel}>Expense</Text>
              <Text style={styles.subAmount}>Rs {expense.toLocaleString()}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: SIZES.padding,
    marginTop: SIZES.padding,
    borderRadius: SIZES.radiusLarge,
    overflow: 'hidden',
    ...SHADOWS.large,
  },
  gradient: {
    backgroundColor: COLORS.primary,
    padding: SIZES.paddingLarge,
    borderRadius: SIZES.radiusLarge,
  },
  label: {
    fontSize: SIZES.caption,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 4,
  },
  balance: {
    fontSize: 36,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: SIZES.paddingLarge,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
  },
  incomeContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  expenseContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.success + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  subLabel: {
    fontSize: SIZES.small,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 2,
  },
  subAmount: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.white,
  },
  divider: {
    width: 1,
    height: 36,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginHorizontal: SIZES.padding,
  },
});

export default BalanceCard;
