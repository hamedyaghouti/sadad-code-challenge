# Multi-Step Wizard

A modern, user-friendly multi-step wizard application built with Next.js 15, React 19, and TypeScript. This application guides users through a three-step registration process to create user profiles with comprehensive information including basic details, additional information, and address data.

## 🚀 Features

- **Multi-Step Form Wizard**: Intuitive 3-step registration process
  - Step 1: Basic Information (First Name, Last Name, Email)
  - Step 2: Additional Information (Age, Gender, Occupation)
  - Step 3: Address Information (Country, City, Detailed Address)
- **Progress Tracking**: Visual progress bar showing current step and completion status
- **Form Validation**: Client-side validation with helpful error messages
- **State Persistence**: Form data persists across steps using Zustand with sessionStorage
- **Dynamic Data Loading**: Country and city selection with dependent dropdowns
- **Success Page**: Confirmation page displaying created user information
- **Responsive Design**: Modern UI with Tailwind CSS, optimized for all devices
- **Type Safety**: Full TypeScript support throughout the application
- **Loading States**: Skeleton loaders and loading indicators for better UX

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Validation**: [AJV](https://ajv.js.org/) (JSON Schema validation)

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── api/                      # API routes
│   │   ├── cities/               # Cities API endpoint
│   │   ├── countries/            # Countries API endpoint
│   │   └── user/                 # User creation API endpoint
│   ├── user/
│   │   └── success/              # Success page after user creation
│   ├── wizard/                   # Wizard pages
│   │   ├── _components/          # Wizard-specific components
│   │   │   └── ProgressBar.tsx   # Progress indicator component
│   │   ├── step-1/               # Step 1: Basic Information
│   │   ├── step-2/               # Step 2: Additional Information
│   │   └── step-3/               # Step 3: Address Information
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/                    # Reusable UI components
│   ├── Button.tsx
│   ├── Field.tsx
│   ├── Input.tsx
│   ├── Select.tsx
│   └── Textarea.tsx
├── dto/                          # Data Transfer Objects
│   └── createUser.dto.ts         # User creation DTO
├── services/                     # API service functions
│   ├── createUser.ts
│   ├── getCities.ts
│   └── getCountries.ts
├── stores/                       # Zustand state stores
│   └── wizard.store.ts           # Wizard form state management
├── types/                        # TypeScript type definitions
│   ├── city.ts
│   ├── country.ts
│   ├── gender.ts
│   └── user.ts
└── utils/                        # Utility functions
    ├── axiosInstance.ts          # Axios configuration
    └── helpers.ts                # Helper functions
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd sadad-code-challenge
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📖 Usage

### User Flow

1. **Home Page**: Click "Create New User" button to start the wizard
2. **Step 1 - Basic Information**:
   - Enter First Name (English characters only)
   - Enter Last Name (English characters only)
   - Enter Email (valid email format)
   - Click "Next" to proceed
3. **Step 2 - Additional Information**:
   - Enter Age (numeric, greater than 0)
   - Select Gender (Male, Female, Other)
   - Enter Occupation
   - Click "Next" to proceed
4. **Step 3 - Address Information**:
   - Select Country (loads cities dynamically)
   - Select City (depends on selected country)
   - Enter Detailed Address
   - Click "Submit" to create user
5. **Success Page**: View created user information and return to home

### Navigation

- Users can navigate between completed steps using the progress bar
- Form data is automatically saved and persists across page refreshes
- Users cannot proceed to the next step without completing required fields

## 🔌 API Endpoints

### POST `/api/user`

Creates a new user with validation.

**Request Body:**

```json
{
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "age": number,
  "gender": "male" | "female" | "other",
  "occupation": "string",
  "country": "string",
  "city": "string",
  "detailedAddress": "string"
}
```

**Response:**

```json
{
  "data": {
    "id": "user_1234567890",
    ...userData
  }
}
```

**Status Codes:**

- `201`: User created successfully
- `400`: Validation error

### GET `/api/countries`

Returns list of available countries.

**Response:**

```json
{
  "data": [
    {
      "id": "string",
      "name": "string"
    }
  ]
}
```

### GET `/api/cities/[countryId]`

Returns list of cities for a specific country.

**Response:**

```json
{
  "data": [
    {
      "id": "string",
      "name": "string"
    }
  ]
}
```

**Status Codes:**

- `200`: Success
- `404`: Country not found

## 🗄️ State Management

The application uses Zustand for state management with sessionStorage persistence.

### Wizard Store (`wizard.store.ts`)

The store manages:

- **basicInfo**: First name, last name, email
- **additionalInfo**: Age, gender, occupation
- **address**: Country, city, detailed address
- **user**: Created user data
- **hydrationComplete**: Flag for client-side hydration

**Key Methods:**

- `setBasicInfo()`: Update basic information
- `setAdditionalInfo()`: Update additional information
- `setAddress()`: Update address information
- `resetForm()`: Clear all form data
- `setUser()`: Store created user

## 🧩 Components

### Reusable Components

- **Button**: Styled button component with loading and disabled states
- **Input**: Text input with error handling and loading states
- **Select**: Dropdown select component
- **Textarea**: Multi-line text input
- **Field**: Form field wrapper with label and error display

### Wizard Components

- **ProgressBar**: Visual progress indicator showing current step
- **CountrySelect**: Country selection with API integration
- **CitySelect**: City selection (depends on country)
- **GenderSelect**: Gender selection component

## ✅ Validation

### Client-Side Validation

- **First Name / Last Name**: Required, English characters only
- **Email**: Required, valid email format
- **Age**: Required, numeric, must be greater than 0
- **Gender**: Required selection
- **Occupation**: Required
- **Country**: Required
- **City**: Required
- **Detailed Address**: Required

### Server-Side Validation

The API endpoint uses AJV for JSON Schema validation:

- All fields are required
- Age must be a number with minimum value of 1
- Gender must be one of: "male", "female", "other"
- Email format validation

## 🎨 Styling

The application uses Tailwind CSS for styling with:

- Responsive design patterns
- Dark mode support (prepared)
- Custom color schemes
- Smooth transitions and animations
- Loading skeleton states

## 🔧 Development

### Key Utilities

- **helpers.ts**:

  - `isValidEmail()`: Email validation
  - `isEnglishCharacter()`: English character validation
  - `toEnglishDigits()`: Converts Persian/Arabic digits to English

- **axiosInstance.ts**: Configured Axios instance with base URL and timeout

### Type Definitions

All types are defined in the `types/` directory:

- `User`: Complete user type
- `Gender`: Gender enum
- `Country`: Country type
- `City`: City type

## 📝 Notes

- Form data persists in sessionStorage, so data is maintained during the browser session
- The wizard supports navigation between completed steps
- All API calls are made to local Next.js API routes
- The application handles loading states and errors gracefully
- Success page redirects to home if no user data is available

## 🚀 Deployment

The application can be deployed to any platform that supports Next.js:

- **Vercel** (Recommended): [Deploy on Vercel](https://vercel.com/new)
- **Netlify**: Configure Next.js build settings
- **Docker**: Use Next.js Docker image
- **Self-hosted**: Run `npm run build && npm start`

## 📄 License

This project is part of a code challenge.

---

Built with ❤️ using Next.js and React
