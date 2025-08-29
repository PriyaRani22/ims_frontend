# Priya IMS Frontend

![Angular](https://img.shields.io/badge/Angular-20.2.0-red.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue.svg)
![Angular Material](https://img.shields.io/badge/Angular%20Material-20.2.0-purple.svg)

A modern, responsive frontend for the Inventory Management System (IMS) built with Angular 20 and Angular Material.

## 🚀 Features

- **🔐 Authentication System**: Secure login with JWT token management
- **📊 Dashboard**: Overview of inventory statistics and metrics
- **📦 Product Management**: CRUD operations for products with search and filtering
- **📂 Category Management**: Organize products by categories
- **🏢 Supplier Management**: Track and manage suppliers
- **🎨 Modern UI**: Built with Angular Material for consistent design
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **🔍 Search & Filter**: Advanced filtering options for better data management
- **🛡️ Route Guards**: Protected routes with authentication checks
- **⚡ HTTP Interceptors**: Automatic token injection and error handling

## 🛠️ Technologies Used

- **Angular 20.2.0** - Modern web framework
- **TypeScript 5.9.2** - Type-safe JavaScript
- **Angular Material 20.2.0** - Material Design components
- **RxJS 7.8.0** - Reactive programming
- **Angular CDK** - Component development kit
- **SCSS** - Enhanced CSS with variables and nesting

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (v20.2.0)

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/PriyaRani22/priya-ims-frontend.git
cd priya-ims-frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Update the environment files with your backend API URL:

**src/environment/environment.ts** (Production):
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-backend-api-url.com/api'
};
```

**src/environment/environment.development.ts** (Development):
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

### 4. Start Development Server
```bash
ng serve
```

The application will be available at `http://localhost:4200/`

## 🏗️ Building for Production

```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## 🧪 Testing

### Unit Tests
```bash
ng test
```

### End-to-End Tests
```bash
ng e2e
```

## 📁 Project Structure

```
src/
├── app/
│   ├── auth/                 # Authentication module
│   │   ├── login/           # Login component
│   │   ├── auth.ts          # Auth service
│   │   └── auth-guard.ts    # Route guard
│   ├── core/                # Core services and components
│   │   ├── api.ts           # API service
│   │   ├── token-interceptor.ts # HTTP interceptor
│   │   └── top-nav/         # Navigation component
│   ├── pages/               # Feature pages
│   │   ├── dashboard/       # Dashboard page
│   │   ├── products/        # Products management
│   │   ├── categories/      # Categories management
│   │   └── suppliers/       # Suppliers management
│   ├── app.config.ts        # App configuration
│   ├── app.routes.ts        # Route configuration
│   └── app.ts              # Root component
├── environment/             # Environment configurations
├── index.html              # Main HTML file
└── styles.scss             # Global styles
```

## 🔌 API Integration

This frontend connects to the IMS Backend API. Make sure the backend is running and accessible.

**Backend Repository**: [priya-ims-backend](https://github.com/PriyaRani22/priya-ims-backend)

### API Endpoints Used:
- `POST /auth/login` - User authentication
- `GET /products` - Fetch products
- `POST /products` - Create product
- `PUT /products/{id}` - Update product
- `DELETE /products/{id}` - Delete product
- `GET /categories` - Fetch categories
- `GET /suppliers` - Fetch suppliers

## 🎨 UI Components

- **Material Design**: Consistent and modern UI
- **Responsive Layout**: Adapts to different screen sizes
- **Data Tables**: Advanced tables with sorting and pagination
- **Forms**: Reactive forms with validation
- **Navigation**: Intuitive sidebar and top navigation
- **Loading States**: Proper loading indicators
- **Error Handling**: User-friendly error messages

## 🔐 Authentication Flow

1. User enters credentials on login page
2. Frontend sends login request to backend
3. Backend validates and returns JWT token
4. Token is stored in localStorage
5. HTTP interceptor adds token to all API requests
6. Route guards protect authenticated routes

## 🚀 Deployment

### GitHub Pages
1. Build the project: `ng build --configuration production`
2. Deploy the `dist/` folder to GitHub Pages

### Other Platforms
- **Vercel**: Connect your GitHub repository
- **Netlify**: Drag and drop the `dist/` folder
- **Firebase Hosting**: Use Firebase CLI

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

- **Name**: Priya Rani
- **GitHub**: [@PriyaRani22](https://github.com/PriyaRani22)
- **Backend API**: [priya-ims-backend](https://github.com/PriyaRani22/priya-ims-backend)

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Note**: Make sure the backend API is running before starting the frontend application.
