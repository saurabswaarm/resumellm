# Resume Builder UI

A modern React application built with Vite, Redux Toolkit, ShadCN UI, and comprehensive testing setup.

## 🚀 Features

- **React 18** with TypeScript for type-safe development
- **Vite** for lightning-fast development and optimized builds
- **Redux Toolkit** with async thunks for state management
- **ShadCN UI** for beautiful, accessible components
- **Tailwind CSS** for modern styling
- **Vitest** and **React Testing Library** for comprehensive testing
- **ESLint** for code quality

## 📦 Tech Stack

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **State Management**: Redux Toolkit, React Redux
- **UI Components**: ShadCN UI, Radix UI
- **Styling**: Tailwind CSS, CSS Variables
- **Testing**: Vitest, React Testing Library, Jest DOM
- **Code Quality**: ESLint, TypeScript

## 🛠️ Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd resumebuilderui
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage report

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # ShadCN UI components
│   ├── UserManager.tsx  # Demo component with Redux
│   └── __tests__/       # Component tests
├── store/               # Redux store configuration
│   ├── features/        # Feature-specific slices
│   │   └── user/        # User management slice
│   ├── hooks.ts         # Typed Redux hooks
│   └── store.ts         # Store configuration
├── test/                # Test configuration
│   └── setup.ts         # Test setup file
├── App.tsx              # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles with Tailwind
```

## 🧪 Testing

The project includes a comprehensive testing setup:

- **Unit Tests**: For individual components and Redux slices
- **Integration Tests**: For component-Redux interactions
- **React Testing Library**: For user-centric testing
- **Vitest**: Fast test runner optimized for Vite

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with UI (browser-based test runner)
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## 🎨 UI Components

The project uses ShadCN UI for consistent, accessible components:

- **Button**: Interactive buttons with variants
- **Card**: Container components for content
- **Input**: Form input fields
- **Label**: Form labels

To add more ShadCN components:

```bash
npx shadcn@latest add <component-name>
```

## 🔄 State Management

Redux Toolkit is configured with:

- **Typed hooks** (`useAppSelector`, `useAppDispatch`)
- **Async thunks** for handling API calls
- **Feature-based slice organization**
- **Proper TypeScript integration**

### Example Usage

```typescript
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { fetchUsers, addUser } from '@/store/features/user/userSlice'

function MyComponent() {
  const dispatch = useAppDispatch()
  const { users, loading } = useAppSelector((state) => state.user)
  
  const handleFetch = () => {
    dispatch(fetchUsers())
  }
  
  // ... rest of component
}
```

## 🎯 Development Guidelines

- Use TypeScript strictly with proper type definitions
- Follow React best practices and hooks patterns
- Write tests for new components and Redux logic
- Use ShadCN UI components when possible
- Follow the established file structure
- Use the `@/` alias for clean imports

## 🔧 Configuration Files

- `vite.config.ts` - Vite configuration with path aliases and test setup
- `tailwind.config.js` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration with path mapping
- `components.json` - ShadCN UI configuration
- `.github/copilot-instructions.md` - GitHub Copilot instructions

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need help, please open an issue in the repository.

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
