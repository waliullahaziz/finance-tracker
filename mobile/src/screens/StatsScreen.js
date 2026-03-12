import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { MONTHLY_DATA, CATEGORY_SPENDING } from '../constants/data';
import StatBar from '../components/StatBar';

const PERIODS = ['Week', 'Month', '6 Months', 'Year'];

const StatsScreen = () => {
  const [activePeriod, setActivePeriod] = useState('6 Months');

  const maxValue = Math.max(
    ...MONTHLY_DATA.map((d) => Math.max(d.income, d.expense))
  );

  const totalIncome = MONTHLY_DATA.reduce((sum, d) => sum + d.income, 0);
  const totalExpense = MONTHLY_DATA.reduce((sum, d) => sum + d.expense, 0);
  const savingsRate = Math.round(((totalIncome - totalExpense) / totalIncome) * 100);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <Text style={styles.title}>Statistics</Text>
        <TouchableOpacity style={styles.calendarButton}>
          <Ionicons name="calendar-outline" size={22} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Period Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.periodContainer}
        >
          {PERIODS.map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodTab,
                activePeriod === period && styles.periodTabActive,
              ]}
              onPress={() => setActivePeriod(period)}
            >
              <Text
                style={[
                  styles.periodText,
                  activePeriod === period && styles.periodTextActive,
                ]}
              >
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <View style={[styles.summaryCard, { borderLeftColor: COLORS.income }]}>
            <Text style={styles.summaryLabel}>Total Income</Text>
            <Text style={[styles.summaryValue, { color: COLORS.income }]}>
              Rs {(totalIncome / 1000).toFixed(0)}K
            </Text>
            <View style={styles.trendRow}>
              <Ionicons name="trending-up" size={14} color={COLORS.income} />
              <Text style={[styles.trendText, { color: COLORS.income }]}>+12%</Text>
            </View>
          </View>
          <View style={[styles.summaryCard, { borderLeftColor: COLORS.expense }]}>
            <Text style={styles.summaryLabel}>Total Expense</Text>
            <Text style={[styles.summaryValue, { color: COLORS.expense }]}>
              Rs {(totalExpense / 1000).toFixed(0)}K
            </Text>
            <View style={styles.trendRow}>
              <Ionicons name="trending-down" size={14} color={COLORS.expense} />
              <Text style={[styles.trendText, { color: COLORS.expense }]}>-5%</Text>
            </View>
          </View>
        </View>

        {/* Savings Rate */}
        <View style={styles.savingsCard}>
          <View style={styles.savingsHeader}>
            <Text style={styles.savingsTitle}>Savings Rate</Text>
            <View style={styles.savingsBadge}>
              <Ionicons name="trending-up" size={14} color={COLORS.income} />
              <Text style={styles.savingsBadgeText}>Great!</Text>
            </View>
          </View>
          <Text style={styles.savingsPercent}>{savingsRate}%</Text>
          <View style={styles.savingsBarBg}>
            <View
              style={[styles.savingsBarFill, { width: `${savingsRate}%` }]}
            />
          </View>
          <Text style={styles.savingsNote}>
            You saved Rs {((totalIncome - totalExpense) / 1000).toFixed(0)}K this period
          </Text>
        </View>

        {/* Chart */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Income vs Expense</Text>
          <View style={styles.chartLegend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.income }]} />
              <Text style={styles.legendText}>Income</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.expense }]} />
              <Text style={styles.legendText}>Expense</Text>
            </View>
          </View>
          <View style={styles.chartContainer}>
            {MONTHLY_DATA.map((item, index) => (
              <StatBar
                key={index}
                label={item.month}
                income={item.income}
                expense={item.expense}
                maxValue={maxValue}
              />
            ))}
          </View>
        </View>

        {/* Category Breakdown */}
        <View style={styles.categoryCard}>
          <Text style={styles.chartTitle}>Spending by Category</Text>
          {CATEGORY_SPENDING.map((item, index) => (
            <View key={index} style={styles.categoryRow}>
              <View style={[styles.categoryDot, { backgroundColor: item.color }]} />
              <Text style={styles.categoryName}>{item.category}</Text>
              <Text style={styles.categoryAmount}>
                Rs {item.amount.toLocaleString()}
              </Text>
              <View style={styles.categoryBarBg}>
                <View
                  style={[
                    styles.categoryBarFill,
                    { width: `${item.percentage}%`, backgroundColor: item.color },
                  ]}
                />
              </View>
              <Text style={styles.categoryPercent}>{item.percentage}%</Text>
            </View>
          ))}
        </View>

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
  calendarButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  periodContainer: {
    paddingHorizontal: SIZES.padding,
    gap: 10,
    marginBottom: SIZES.padding,
  },
  periodTab: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    ...SHADOWS.small,
  },
  periodTabActive: {
    backgroundColor: COLORS.primary,
  },
  periodText: {
    fontSize: SIZES.caption,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  periodTextActive: {
    color: COLORS.white,
  },
  summaryRow: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.padding,
    gap: 12,
    marginBottom: SIZES.padding,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    borderLeftWidth: 4,
    ...SHADOWS.small,
  },
  summaryLabel: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: SIZES.h3,
    fontWeight: '800',
    marginBottom: 4,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trendText: {
    fontSize: SIZES.small,
    fontWeight: '600',
  },
  savingsCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.paddingLarge,
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  savingsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  savingsTitle: {
    fontSize: SIZES.h4,
    fontWeight: '600',
    color: COLORS.text,
  },
  savingsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.income + '15',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  savingsBadgeText: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.income,
  },
  savingsPercent: {
    fontSize: 40,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 12,
  },
  savingsBarBg: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  savingsBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  savingsNote: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
  },
  chartCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.paddingLarge,
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  chartTitle: {
    fontSize: SIZES.h4,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  chartLegend: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },
  categoryCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.paddingLarge,
    marginHorizontal: SIZES.padding,
    ...SHADOWS.small,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  categoryDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  categoryName: {
    flex: 1,
    fontSize: SIZES.caption,
    color: COLORS.text,
    fontWeight: '500',
  },
  categoryAmount: {
    fontSize: SIZES.caption,
    color: COLORS.text,
    fontWeight: '600',
    marginRight: 10,
    width: 80,
    textAlign: 'right',
  },
  categoryBarBg: {
    width: 60,
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    overflow: 'hidden',
    marginRight: 8,
  },
  categoryBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  categoryPercent: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: '600',
    width: 30,
    textAlign: 'right',
  },
});

export default StatsScreen;
