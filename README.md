# Modern Web Application

A stunning, modern, and highly user-friendly three-page web application built with Next.js 14, Tailwind CSS, and shadcn/ui components.

## 🚀 Features

### 🔐 Authentication Page (`/auth`)
- **Sign Up Flow**: Email, password with real-time strength indicator, and email verification with OTP
- **Sign In Flow**: Standard email/password authentication
- **Forgot Password**: Complete reset flow with OTP verification and new password setup
- **Password Strength Indicator**: Visual feedback with color-coded strength levels
- **OTP Verification**: 6-digit code with 3-minute countdown timer and resend functionality

### 👤 Profile & Settings Page (`/profile`)
- **Profile Management**: Full name, profile picture upload, gender selection, and bio
- **Security Settings**: Change password with current/new password confirmation
- **Credential Management**: Add, edit, and delete API credentials (GitHub, GitLab, Bitbucket)
- **Account Actions**: Secure logout functionality

### 💾 Database Deployment Page (`/database`)
- **Database Deployment**: Support for MongoDB, PostgreSQL, and MySQL
- **Custom Configuration**: Optional username, password, and database name settings
- **Connection Management**: View active connections with full connection details
- **One-Click Copy**: Easy copying of connection strings, credentials, and database info
- **Connection Testing**: Test database connectivity
- **Connection Deletion**: Remove deployed databases

### 🔑 Credential Management Page (`/credential`)
- **Credential Storage**: Secure storage of API tokens and credentials
- **Multiple Service Support**: GitHub, GitLab, Bitbucket integration
- **Token Visibility Toggle**: Show/hide sensitive credential information
- **Copy Functionality**: One-click copying of access tokens
- **CRUD Operations**: Create, read, update, and delete credentials

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Library**: shadcn/ui
- **Form Management**: React Hook Form with Zod validation
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## 🎨 Design Features

- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Modern UI**: Clean, minimalist design with subtle animations
- **Accessibility**: WCAG compliant components with proper ARIA labels
- **Dark/Light Mode**: Built-in theme support with CSS variables
- **Smooth Animations**: Framer Motion for enhanced user experience
- **Visual Feedback**: Loading states, success/error messages, and interactive elements

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-code-gen
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
├── app/                    # Next.js 14 App Router
│   ├── auth/              # Authentication page
│   ├── database/          # Database deployment page
│   ├── credential/        # Credential management page
│   ├── profile/           # Profile & settings page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── navigation.tsx    # Navigation component
│   └── password-strength-indicator.tsx
├── lib/                   # Utility functions
│   └── utils.ts
└── public/               # Static assets
```

## 🎯 Key Components

### Authentication Components
- **Password Strength Indicator**: Real-time password validation with visual feedback
- **OTP Verification**: Secure email verification with countdown timer
- **Form Validation**: Comprehensive validation using Zod schemas

### Database Components
- **Deployment Form**: Multi-step database deployment with custom options
- **Connection Display**: Professional connection information cards
- **Copy Functionality**: One-click copying with visual feedback

### Profile Components
- **Settings Tabs**: Organized profile, security, and credential management
- **Credential Cards**: Modern credential display with edit/delete actions
- **Form Management**: Advanced form handling with React Hook Form

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Add your environment variables here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Tailwind Configuration
The project uses a custom Tailwind configuration with:
- CSS variables for theming
- Custom animations
- Responsive breakpoints
- Component-specific styling

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎨 Customization

### Themes
Modify the CSS variables in `app/globals.css` to customize the theme:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;
  /* ... other variables */
}
```

### Animations
Customize Framer Motion animations in component files:

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
```

## 🔒 Security Features

- **Password Strength**: Real-time password validation
- **Token Masking**: Secure display of sensitive credentials
- **Form Validation**: Client and server-side validation
- **Secure Storage**: Proper handling of sensitive data

## 📊 Performance

- **Next.js 14**: Latest framework with App Router
- **Optimized Images**: Next.js Image component
- **Code Splitting**: Automatic code splitting
- **Lazy Loading**: Component-level lazy loading

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

## 🎉 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [shadcn/ui](https://ui.shadcn.com/) - UI component library
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [React Hook Form](https://react-hook-form.com/) - Form library
- [Zod](https://zod.dev/) - Schema validation
- [Lucide React](https://lucide.dev/) - Icon library






