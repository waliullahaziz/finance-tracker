import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const StatBar = ({ label, income, expense, maxValue }) => {
  const incomeHeight = (income / maxValue) * 120;
  const expenseHeight = (expense / maxValue) * 120;

  return (
    <View style={styles.container}>
      <View style={styles.barsContainer}>
        <View style={styles.barWrapper}>
          <View
            style={[
              styles.bar,
              {
                height: incomeHeight,
                backgroundColor: COLORS.income + '30',
                borderColor: COLORS.income,
              },
            ]}
          />
        </View>
        <View style={styles.barWrapper}>
          <View
            style={[
              styles.bar,
              {
                height: expenseHeight,
                backgroundColor: COLORS.expense + '30',
                borderColor: COLORS.expense,
              },
            ]}
          />
        </View>
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
  },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 130,
    gap: 3,
  },
  barWrapper: {
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  bar: {
    width: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    minHeight: 8,
  },
  label: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginTop: 6,
    fontWeight: '500',
  },
});

export default StatBar;
