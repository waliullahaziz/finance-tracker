import { useState, useMemo } from 'react'
import './App.css'
import { MOCK_USER, MOCK_TRANSACTIONS, MONTHLY_DATA, CATEGORY_SPENDING, CATEGORIES } from './data'

const getCategoryInfo = (categoryId) => CATEGORIES.find(c => c.id === categoryId) || CATEGORIES[CATEGORIES.length - 1]

function TransactionItem({ transaction }) {
  const category = getCategoryInfo(transaction.category)
  const isIncome = transaction.type === 'income'
  return (
    <div className="transaction-item">
      <div className="txn-icon" style={{ background: category.color + '15' }}>
        {category.icon}
      </div>
      <div className="txn-details">
        <div className="txn-title">{transaction.title}</div>
        <div className="txn-category">{category.name}</div>
      </div>
      <div className="txn-amount-wrap">
        <div className={`txn-amount ${isIncome ? 'income' : 'expense'}`}>
          {isIncome ? '+' : '-'} Rs {transaction.amount.toLocaleString()}
        </div>
        <div className="txn-date">{transaction.date}</div>
      </div>
    </div>
  )
}

function HomeScreen({ onNavigate }) {
  const totalIncome = MOCK_TRANSACTIONS.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpense = MOCK_TRANSACTIONS.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const totalBalance = totalIncome - totalExpense

  const topCategories = CATEGORIES.slice(0, 4).map(cat => {
    const total = MOCK_TRANSACTIONS.filter(t => t.category === cat.id && t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    return { ...cat, total }
  })

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 17) return 'Good Afternoon'
    return 'Good Evening'
  }

  return (
    <div className="screen scrollable">
      <div className="header">
        <div>
          <div className="greeting">{getGreeting()} 👋</div>
          <div className="user-name">{MOCK_USER.name}</div>
        </div>
        <button className="icon-btn">
          🔔
          <span className="notif-badge"></span>
        </button>
      </div>

      <div className="balance-card">
        <div className="balance-label">Total Balance</div>
        <div className="balance-amount">Rs {totalBalance.toLocaleString()}</div>
        <div className="balance-row">
          <div className="balance-item">
            <div className="balance-icon income">↓</div>
            <div>
              <div className="balance-sub-label">Income</div>
              <div className="balance-sub-amount">Rs {totalIncome.toLocaleString()}</div>
            </div>
          </div>
          <div className="balance-divider"></div>
          <div className="balance-item">
            <div className="balance-icon expense">↑</div>
            <div>
              <div className="balance-sub-label">Expense</div>
              <div className="balance-sub-amount">Rs {totalExpense.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        {[
          { icon: '➕', label: 'Add', color: '#6C63FF' },
          { icon: '🔄', label: 'Transfer', color: '#4ECDC4' },
          { icon: '📊', label: 'Stats', color: '#FFA502' },
          { icon: '⋯', label: 'More', color: '#6B7280' },
        ].map((action, i) => (
          <button key={i} className="action-item" onClick={action.label === 'Stats' ? () => onNavigate('Stats') : undefined}>
            <div className="action-icon" style={{ background: action.color + '15' }}>{action.icon}</div>
            <span className="action-label">{action.label}</span>
          </button>
        ))}
      </div>

      <div className="section">
        <div className="section-header">
          <span className="section-title">Top Spending</span>
          <button className="see-all">See All</button>
        </div>
        <div className="category-scroll">
          {topCategories.map((cat, i) => (
            <div key={i} className="category-item">
              <div className="cat-icon" style={{ background: cat.color + '15' }}>{cat.icon}</div>
              <div className="cat-name">{cat.name}</div>
              <div className="cat-amount">Rs {cat.total.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <span className="section-title">Recent Transactions</span>
          <button className="see-all" onClick={() => onNavigate('Transactions')}>See All</button>
        </div>
        {MOCK_TRANSACTIONS.slice(0, 5).map(t => (
          <TransactionItem key={t.id} transaction={t} />
        ))}
      </div>
    </div>
  )
}

function TransactionsScreen() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    let result = MOCK_TRANSACTIONS
    if (activeFilter !== 'All') result = result.filter(t => t.type === activeFilter.toLowerCase())
    if (searchQuery.trim()) {
      result = result.filter(t =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    return result
  }, [activeFilter, searchQuery])

  const totalAmount = filtered.reduce((s, t) => t.type === 'income' ? s + t.amount : s - t.amount, 0)

  return (
    <div className="screen scrollable">
      <div className="header">
        <span className="screen-title">Transactions</span>
        <button className="add-btn">+</button>
      </div>

      <div className="search-bar">
        <span>🔍</span>
        <input placeholder="Search transactions..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        {searchQuery && <button style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => setSearchQuery('')}>✕</button>}
      </div>

      <div className="filter-tabs">
        {['All', 'Income', 'Expense'].map(f => (
          <button key={f} className={`filter-tab ${activeFilter === f ? 'active' : ''}`} onClick={() => setActiveFilter(f)}>{f}</button>
        ))}
      </div>

      <div className="summary-bar">
        <span className="summary-label">{filtered.length} transactions</span>
        <span className="summary-amount" style={{ color: totalAmount >= 0 ? '#2ED573' : '#FF4757' }}>
          {totalAmount >= 0 ? '+' : ''}Rs {Math.abs(totalAmount).toLocaleString()}
        </span>
      </div>

      <div className="txn-list">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <p>No transactions found</p>
          </div>
        ) : (
          filtered.map(t => <TransactionItem key={t.id} transaction={t} />)
        )}
      </div>
    </div>
  )
}

function StatsScreen() {
  const [activePeriod, setActivePeriod] = useState('6 Months')
  const maxValue = Math.max(...MONTHLY_DATA.map(d => Math.max(d.income, d.expense)))
  const totalIncome = MONTHLY_DATA.reduce((s, d) => s + d.income, 0)
  const totalExpense = MONTHLY_DATA.reduce((s, d) => s + d.expense, 0)
  const savingsRate = Math.round(((totalIncome - totalExpense) / totalIncome) * 100)

  return (
    <div className="screen scrollable">
      <div className="header">
        <span className="screen-title">Statistics</span>
        <button className="icon-btn">📅</button>
      </div>

      <div className="period-tabs">
        {['Week', 'Month', '6 Months', 'Year'].map(p => (
          <button key={p} className={`period-tab ${activePeriod === p ? 'active' : ''}`} onClick={() => setActivePeriod(p)}>{p}</button>
        ))}
      </div>

      <div className="summary-cards">
        <div className="summary-card" style={{ borderLeftColor: '#2ED573' }}>
          <div className="summary-card-label">Total Income</div>
          <div className="summary-card-value" style={{ color: '#2ED573' }}>Rs {(totalIncome / 1000).toFixed(0)}K</div>
          <div className="trend-row" style={{ color: '#2ED573' }}>📈 +12%</div>
        </div>
        <div className="summary-card" style={{ borderLeftColor: '#FF4757' }}>
          <div className="summary-card-label">Total Expense</div>
          <div className="summary-card-value" style={{ color: '#FF4757' }}>Rs {(totalExpense / 1000).toFixed(0)}K</div>
          <div className="trend-row" style={{ color: '#FF4757' }}>📉 -5%</div>
        </div>
      </div>

      <div className="savings-card">
        <div className="savings-header">
          <span className="savings-title">Savings Rate</span>
          <span className="savings-badge">📈 Great!</span>
        </div>
        <div className="savings-percent">{savingsRate}%</div>
        <div className="savings-bar-bg">
          <div className="savings-bar-fill" style={{ width: `${savingsRate}%` }}></div>
        </div>
        <div className="savings-note">You saved Rs {((totalIncome - totalExpense) / 1000).toFixed(0)}K this period</div>
      </div>

      <div className="chart-card">
        <div className="chart-title">Income vs Expense</div>
        <div className="chart-legend">
          <div className="legend-item">
            <div className="legend-dot" style={{ background: '#2ED573' }}></div>
            <span className="legend-text">Income</span>
          </div>
          <div className="legend-item">
            <div className="legend-dot" style={{ background: '#FF4757' }}></div>
            <span className="legend-text">Expense</span>
          </div>
        </div>
        <div className="chart-bars">
          {MONTHLY_DATA.map((item, i) => (
            <div key={i} className="chart-bar-group">
              <div className="bar-pair">
                <div className="bar" style={{
                  height: `${(item.income / maxValue) * 120}px`,
                  background: 'rgba(46,213,115,0.3)',
                  borderColor: '#2ED573'
                }}></div>
                <div className="bar" style={{
                  height: `${(item.expense / maxValue) * 120}px`,
                  background: 'rgba(255,71,87,0.3)',
                  borderColor: '#FF4757'
                }}></div>
              </div>
              <span className="bar-label">{item.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-title">Spending by Category</div>
        {CATEGORY_SPENDING.map((item, i) => (
          <div key={i} className="category-row">
            <div className="category-dot" style={{ background: item.color }}></div>
            <span className="category-name">{item.category}</span>
            <span className="category-amount">Rs {item.amount.toLocaleString()}</span>
            <div className="category-bar-bg">
              <div className="category-bar-fill" style={{ width: `${item.percentage}%`, background: item.color }}></div>
            </div>
            <span className="category-percent">{item.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function MenuItem({ icon, iconColor, title, subtitle, showToggle, toggleValue, onToggle }) {
  return (
    <div className="menu-item" onClick={onToggle}>
      <div className="menu-icon" style={{ background: (iconColor || '#6C63FF') + '15' }}>{icon}</div>
      <div className="menu-content">
        <div className="menu-title">{title}</div>
        {subtitle && <div className="menu-subtitle">{subtitle}</div>}
      </div>
      {showToggle ? (
        <button className={`toggle ${toggleValue ? 'on' : ''}`} onClick={e => { e.stopPropagation(); onToggle?.() }}>
          <div className="toggle-knob"></div>
        </button>
      ) : (
        <span className="menu-arrow">›</span>
      )}
    </div>
  )
}

function ProfileScreen() {
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className="screen scrollable">
      <div className="header">
        <span className="screen-title">Profile</span>
        <button className="icon-btn">✏️</button>
      </div>

      <div className="profile-card">
        <div className="avatar-container">
          <div className="avatar">{MOCK_USER.name.split(' ').map(n => n[0]).join('')}</div>
          <div className="online-dot"></div>
        </div>
        <div className="profile-name">{MOCK_USER.name}</div>
        <div className="profile-email">{MOCK_USER.email}</div>
        <div className="stats-row">
          <div className="stat-item">
            <div className="stat-value">Rs 183K</div>
            <div className="stat-label-text">Balance</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-value">156</div>
            <div className="stat-label-text">Transactions</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-value">52%</div>
            <div className="stat-label-text">Saved</div>
          </div>
        </div>
      </div>

      <div className="menu-section">
        <div className="menu-section-label">ACCOUNT</div>
        <div className="menu-group">
          <MenuItem icon="👤" title="Personal Info" subtitle="Name, email, phone" />
          <MenuItem icon="💳" iconColor="#4ECDC4" title="Payment Methods" subtitle="Cards, bank accounts" />
          <MenuItem icon="🛡️" iconColor="#2ED573" title="Security" subtitle="Password, 2FA" />
        </div>
      </div>

      <div className="menu-section">
        <div className="menu-section-label">PREFERENCES</div>
        <div className="menu-group">
          <MenuItem icon="🔔" iconColor="#FFA502" title="Notifications" showToggle toggleValue={notifications} onToggle={() => setNotifications(!notifications)} />
          <MenuItem icon="🌙" iconColor="#A855F7" title="Dark Mode" showToggle toggleValue={darkMode} onToggle={() => setDarkMode(!darkMode)} />
          <MenuItem icon="🌐" iconColor="#3B82F6" title="Currency" subtitle="PKR - Pakistani Rupee" />
          <MenuItem icon="🗣️" iconColor="#6C63FF" title="Language" subtitle="English" />
        </div>
      </div>

      <div className="menu-section">
        <div className="menu-section-label">SUPPORT</div>
        <div className="menu-group">
          <MenuItem icon="❓" iconColor="#4ECDC4" title="Help Center" subtitle="FAQs, contact support" />
          <MenuItem icon="📄" iconColor="#6B7280" title="Terms & Privacy" />
          <MenuItem icon="⭐" iconColor="#FFA502" title="Rate the App" />
        </div>
      </div>

      <button className="logout-btn">
        <span>🚪</span>
        <span className="logout-text">Log Out</span>
      </button>

      <div className="version-text">Version 1.0.0</div>
    </div>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState('Home')

  const tabs = [
    { name: 'Home', icon: '🏠' },
    { name: 'Transactions', icon: '🔄' },
    { name: 'Stats', icon: '📊' },
    { name: 'Profile', icon: '👤' },
  ]

  return (
    <div className="app">
      {activeTab === 'Home' && <HomeScreen onNavigate={setActiveTab} />}
      {activeTab === 'Transactions' && <TransactionsScreen />}
      {activeTab === 'Stats' && <StatsScreen />}
      {activeTab === 'Profile' && <ProfileScreen />}

      <nav className="tab-bar">
        {tabs.map(tab => (
          <button key={tab.name} className="tab-item" onClick={() => setActiveTab(tab.name)}>
            <div className={`tab-icon-wrap ${activeTab === tab.name ? 'active' : ''}`}>{tab.icon}</div>
            <span className={`tab-label ${activeTab === tab.name ? 'active' : ''}`}>{tab.name}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

export default App
