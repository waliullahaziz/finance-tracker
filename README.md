# Finance Tracker - Full Stack Mobile Application

A beautiful, modern **Finance Tracker** mobile application built with **React Native (Expo)** for the frontend and **Spring Boot** for the backend, using **MySQL** as the database.

## Features

### Mobile App (React Native)
- **Dashboard** - Balance overview, income/expense summary, quick actions, top spending categories
- **Transactions** - Full transaction list with search & filter (All/Income/Expense)
- **Statistics** - Bar charts for income vs expense, savings rate, category breakdown
- **Profile** - User profile, settings, preferences, and account management
- **Offline Support** - Works with mock data when backend is unavailable

### Backend (Spring Boot)
- RESTful API with full CRUD for transactions
- Dashboard summary endpoint with aggregated data
- Monthly statistics and category-wise spending analysis
- Input validation, error handling, CORS configuration
- Auto-populated sample data on first run

---

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile framework |
| Expo | Development & build tooling |
| React Navigation | Tab-based navigation |
| @expo/vector-icons | Ionicons icon library |

### Backend
| Technology | Purpose |
|---|---|
| Spring Boot 3.5 | Backend framework |
| Spring Data JPA | ORM & database access |
| MySQL | Relational database |
| Lombok | Boilerplate reduction |
| Bean Validation | Input validation |

---

## Project Structure

```
finance-tracker/
├── mobile/                          # React Native Expo App
│   ├── App.js                       # App entry point
│   ├── app.json                     # Expo configuration
│   ├── package.json                 # Dependencies
│   └── src/
│       ├── components/              # Reusable UI components
│       │   ├── BalanceCard.js       # Balance summary card
│       │   ├── CategoryCard.js      # Category spending card
│       │   ├── StatBar.js           # Chart bar component
│       │   └── TransactionItem.js   # Transaction list item
│       ├── constants/
│       │   ├── theme.js             # Colors, sizes, fonts, shadows
│       │   └── data.js              # Mock data for offline mode
│       ├── navigation/
│       │   └── BottomTabNavigator.js # Tab navigation setup
│       ├── screens/
│       │   ├── HomeScreen.js        # Dashboard screen
│       │   ├── TransactionsScreen.js # Transaction list screen
│       │   ├── StatsScreen.js       # Statistics & charts screen
│       │   └── ProfileScreen.js     # Profile & settings screen
│       └── services/
│           └── api.js               # API service layer
│
├── backend/                         # Spring Boot Backend
│   ├── pom.xml                      # Maven dependencies
│   ├── mvnw                         # Maven wrapper
│   └── src/main/java/com/financetracker/
│       ├── FinanceTrackerBackendApplication.java
│       ├── model/                   # JPA Entities
│       │   ├── Transaction.java
│       │   ├── User.java
│       │   └── Category.java
│       ├── dto/                     # Data Transfer Objects
│       │   ├── TransactionDTO.java
│       │   ├── DashboardSummaryDTO.java
│       │   ├── CategorySpendingDTO.java
│       │   └── MonthlyStatsDTO.java
│       ├── repository/              # Spring Data JPA Repositories
│       │   ├── TransactionRepository.java
│       │   ├── UserRepository.java
│       │   └── CategoryRepository.java
│       ├── service/                 # Business Logic
│       │   └── TransactionService.java
│       ├── controller/              # REST API Controllers
│       │   ├── TransactionController.java
│       │   ├── DashboardController.java
│       │   ├── StatsController.java
│       │   └── CategoryController.java
│       └── config/                  # Configuration
│           ├── CorsConfig.java
│           ├── DataInitializer.java
│           └── GlobalExceptionHandler.java
│
└── README.md
```

---

## Getting Started

### Prerequisites
- **Node.js** >= 18
- **Java** 17+
- **MySQL** 8.0+
- **Expo CLI** (`npm install -g expo-cli`)

### Backend Setup

1. **Create MySQL Database:**
   ```sql
   CREATE DATABASE finance_tracker;
   ```

2. **Configure Database** (edit `backend/src/main/resources/application.properties`):
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/finance_tracker
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

3. **Run the Backend:**
   ```bash
   cd backend
   chmod +x mvnw
   ./mvnw spring-boot:run
   ```
   The API will be available at `http://localhost:8080`

### Mobile App Setup

1. **Install Dependencies:**
   ```bash
   cd mobile
   npm install
   ```

2. **Start the App:**
   ```bash
   npx expo start
   ```

3. **Run on Device/Emulator:**
   - Press `a` for Android emulator
   - Press `i` for iOS simulator
   - Scan QR code with Expo Go app for physical device

---

## API Endpoints

### Transactions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/transactions` | Get all transactions |
| GET | `/api/transactions?type=income` | Filter by type |
| GET | `/api/transactions/{id}` | Get single transaction |
| POST | `/api/transactions` | Create transaction |
| PUT | `/api/transactions/{id}` | Update transaction |
| DELETE | `/api/transactions/{id}` | Delete transaction |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/summary` | Get dashboard summary |

### Statistics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stats/monthly` | Get monthly income/expense stats |
| GET | `/api/stats/categories` | Get category-wise spending |

### Categories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| POST | `/api/categories` | Create a category |

### Sample Request
```bash
# Create a transaction
curl -X POST http://localhost:8080/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Lunch",
    "amount": 500,
    "type": "expense",
    "category": "food",
    "transactionDate": "2026-03-12",
    "note": "Office lunch"
  }'
```

---

## Key Design Decisions

- **Offline-First Mobile App**: Works with mock data when backend is unavailable
- **Clean Architecture**: Separate layers for models, DTOs, repositories, services, and controllers
- **Auto Data Seeding**: Backend automatically creates sample data on first run
- **Beautiful UI**: Custom-designed components with consistent theming and shadows
- **Floating Tab Bar**: Modern bottom navigation with rounded corners and elevated styling

---

## License
MIT License
