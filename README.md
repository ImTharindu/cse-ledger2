# CSE Ledger - Portfolio Management Application

A comprehensive portfolio management application for tracking Colombo Stock Exchange (CSE) investments with advanced analytics and diversification insights.

## Features

### Core Portfolio Management
- **Transaction Recording**: Buy/sell transaction logging with costs tracking
- **Portfolio Summary**: Real-time portfolio valuation and holdings overview  
- **Profit/Loss Tracking**: Realized and unrealized P&L calculation
- **Transaction History**: Complete transaction log with filtering capabilities

### Advanced Analytics
- **GICS Sector Diversification**: Visual breakdown of portfolio allocation by Global Industry Classification Standard sectors
- **Interactive Pie Charts**: Detailed sector allocation with percentage breakdowns
- **Concentration Risk Analysis**: Automatic analysis of portfolio concentration risks
- **Responsive Design**: Mobile-friendly interface with adaptive layouts

### Technical Features
- **Firebase Integration**: Real-time data synchronization and authentication
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between light and dark modes
- **Real-time Updates**: Live portfolio updates as transactions are added

## GICS Classification Support

The application now includes comprehensive GICS (Global Industry Classification Standard) support for all CSE companies, enabling:

- **Sector Allocation Analysis**: Visual pie chart showing portfolio diversification across GICS sectors
- **Risk Assessment**: Automatic identification of concentration risks
- **Detailed Breakdowns**: Modal view with tabular sector analysis
- **Investment Insights**: Recommendations for portfolio rebalancing

### Supported GICS Sectors
- Banks
- Capital Goods  
- Materials
- Food, Beverage & Tobacco
- Consumer Services
- Diversified Financials
- Real Estate Management & Development
- Health Care Equipment & Services
- Consumer Durables & Apparel
- Insurance
- Utilities
- Energy
- Telecommunication Services
- Transportation
- Retailing
- Food & Staples Retailing
- Household & Personal Products
- Commercial & Professional Services
- Automobiles & Components

## Technology Stack

- **Frontend**: React 19 with Vite
- **Charts**: Recharts for data visualization
- **Styling**: SCSS with CSS custom properties
- **Backend**: Firebase (Firestore + Authentication)
- **Build Tool**: Vite
- **Package Manager**: npm

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cse-ledger-react
```

2. Install dependencies:
```bash
npm install
```

3. Configure Firebase:
   - Create a Firebase project
   - Enable Firestore and Authentication
   - Update `src/services/firebase-config.js` with your Firebase configuration

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
npm run preview
```

## Usage

1. **Sign up/Login**: Create an account or login with existing credentials
2. **Add Transactions**: Record buy/sell transactions with company ticker, quantity, price, and costs
3. **View Portfolio**: Monitor your current holdings and their performance
4. **Analyze Diversification**: Use the GICS sector allocation chart to understand portfolio diversification
5. **Track Performance**: Monitor realized profits/losses and overall portfolio growth

## Recent Updates

### v1.1.0 - GICS Sector Analysis
- Added comprehensive GICS classification for all CSE companies
- Implemented interactive GICS sector allocation pie chart
- Added detailed sector breakdown modal with risk analysis
- Enhanced responsive design with improved grid layouts
- Updated company database with 300+ CSE companies and their GICS classifications

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Colombo Stock Exchange for company data
- GICS classification system by MSCI and S&P Global
- Firebase for backend services
- Recharts for data visualization components
