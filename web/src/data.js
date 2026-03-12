export const MOCK_USER = {
  id: 1,
  name: 'Waliullah Aziz',
  email: 'wali@example.com',
  currency: 'PKR',
};

export const MOCK_TRANSACTIONS = [
  { id: 1, title: 'Grocery Shopping', category: 'food', amount: 3500, type: 'expense', date: '2026-03-12', note: 'Weekly groceries from market' },
  { id: 2, title: 'Salary', category: 'other', amount: 150000, type: 'income', date: '2026-03-01', note: 'Monthly salary' },
  { id: 3, title: 'Uber Ride', category: 'transport', amount: 850, type: 'expense', date: '2026-03-11', note: 'Office to home' },
  { id: 4, title: 'Netflix Subscription', category: 'entertainment', amount: 1500, type: 'expense', date: '2026-03-10', note: 'Monthly subscription' },
  { id: 5, title: 'Electricity Bill', category: 'bills', amount: 8500, type: 'expense', date: '2026-03-09', note: 'March electricity bill' },
  { id: 6, title: 'Freelance Payment', category: 'other', amount: 45000, type: 'income', date: '2026-03-08', note: 'Web development project' },
  { id: 7, title: 'Medicine', category: 'health', amount: 2200, type: 'expense', date: '2026-03-07', note: 'Monthly medicines' },
  { id: 8, title: 'Online Course', category: 'education', amount: 5000, type: 'expense', date: '2026-03-06', note: 'React Native course' },
  { id: 9, title: 'New Shoes', category: 'shopping', amount: 7500, type: 'expense', date: '2026-03-05', note: 'Running shoes' },
  { id: 10, title: 'Restaurant', category: 'food', amount: 4200, type: 'expense', date: '2026-03-04', note: 'Dinner with friends' },
  { id: 11, title: 'Gas Bill', category: 'bills', amount: 3200, type: 'expense', date: '2026-03-03', note: 'Monthly gas bill' },
  { id: 12, title: 'Bonus', category: 'other', amount: 25000, type: 'income', date: '2026-03-02', note: 'Performance bonus' },
];

export const MONTHLY_DATA = [
  { month: 'Oct', income: 180000, expense: 95000 },
  { month: 'Nov', income: 165000, expense: 110000 },
  { month: 'Dec', income: 200000, expense: 130000 },
  { month: 'Jan', income: 175000, expense: 88000 },
  { month: 'Feb', income: 190000, expense: 105000 },
  { month: 'Mar', income: 220000, expense: 36450 },
];

export const CATEGORY_SPENDING = [
  { category: 'Food & Dining', amount: 7700, percentage: 21, color: '#FF6B6B' },
  { category: 'Bills & Utilities', amount: 11700, percentage: 32, color: '#3B82F6' },
  { category: 'Shopping', amount: 7500, percentage: 21, color: '#FFA502' },
  { category: 'Education', amount: 5000, percentage: 14, color: '#F97316' },
  { category: 'Health', amount: 2200, percentage: 6, color: '#2ED573' },
  { category: 'Transport', amount: 850, percentage: 2, color: '#4ECDC4' },
  { category: 'Entertainment', amount: 1500, percentage: 4, color: '#A855F7' },
];

export const CATEGORIES = [
  { id: 'food', name: 'Food & Dining', icon: '🍽️', color: '#FF6B6B' },
  { id: 'transport', name: 'Transport', icon: '🚗', color: '#4ECDC4' },
  { id: 'shopping', name: 'Shopping', icon: '🛒', color: '#FFA502' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎮', color: '#A855F7' },
  { id: 'bills', name: 'Bills & Utilities', icon: '📄', color: '#3B82F6' },
  { id: 'health', name: 'Health', icon: '💊', color: '#2ED573' },
  { id: 'education', name: 'Education', icon: '📚', color: '#F97316' },
  { id: 'other', name: 'Other', icon: '📌', color: '#6B7280' },
];
