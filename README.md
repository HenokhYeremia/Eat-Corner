# EatCozy Corner - UMKM Food Ordering Application

A modern, responsive web application for a food business (UMKM) built with React and Tailwind CSS.

## Features

### 🏠 Landing Page
- **Hero Section** with compelling headline and CTA
- **Featured Menu** showcasing best sellers
- **Promotional Banner** for discounts and free shipping
- **Customer Testimonials** to build trust
- **Footer** with contact info and social media

### 🍽️ Menu Page
- **Grid Layout** responsive (1-2 cols mobile, 3-4 cols desktop)
- **Search Bar** for quick product discovery
- **Category Filter** (Food, Beverages, Snacks)
- **Product Cards** with modern hover effects
- **Star Ratings** for each product

### 📦 Product Detail Page
- **Large Product Image**
- **Detailed Description**
- **Customization Options**:
  - Spice Level Selection
  - Topping Choices
- **Quantity Selector** (+ / - buttons)
- **Add to Cart** functionality

### 🛒 Cart Page
- **Item List** with remove option
- **Quantity Management**
- **Order Summary** with subtotal and shipping
- **Checkout Button**

### ✅ Checkout Page
- **Customer Information Form**:
  - Full Name
  - Phone Number
  - Address
- **Payment Method Selection**:
  - Cash on Delivery (COD)
  - Bank Transfer
- **Order Summary**
- **Success Modal** with order confirmation

### 🔐 Authentication
- **Login/Register Page**
  - Email/Password authentication
  - Form validation
  - User session management

### 👨‍💼 Admin Dashboard
- **Product Management**:
  - Add new products
  - Edit existing products
  - Delete products
  - View all products
- **Order Management**:
  - View all orders
  - Track order status
  - Customer details

## Tech Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS 3
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: Context API + localStorage

## Design System

### Colors
- **Cream/Beige**: `#F5E6D3` - Primary background
- **Coffee Brown**: `#6B4F3A` - Text and primary elements
- **Accent Green**: `#6BA368` - CTAs and highlights

### Typography
- **Headings**: Poppins / Inter
- **Body**: Inter

### Components
- Rounded cards with soft shadows
- Smooth hover transitions
- Mobile-first responsive design
- Consistent spacing (design system)

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── Button.jsx
│   ├── Modal.jsx
│   └── QuantitySelector.jsx
├── pages/              # Page components
│   ├── LandingPage.jsx
│   ├── MenuPage.jsx
│   ├── ProductDetail.jsx
│   ├── CartPage.jsx
│   ├── CheckoutPage.jsx
│   ├── LoginRegister.jsx
│   └── AdminDashboard.jsx
├── context/            # State management
│   └── CartContext.jsx
├── data/              # Mock data
│   └── menuData.js
├── App.jsx            # Main App component
├── index.css          # Global styles
└── main.jsx           # Entry point
```

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build
```bash
npm run build
```

### Preview
```bash
npm run preview
```

## Features Implemented

✅ Responsive design (mobile, tablet, desktop)  
✅ Product search and filtering  
✅ Shopping cart with local storage  
✅ Product customization (spice level, toppings)  
✅ Checkout flow  
✅ User authentication  
✅ Admin dashboard for product & order management  
✅ Lazy loading for images  
✅ Smooth animations and transitions  
✅ Accessible form inputs  
✅ Order confirmation modal  

## Future Enhancements

- Backend API integration
- Payment gateway integration (Midtrans, Stripe)
- User profile management
- Order history
- Real-time order tracking
- Push notifications
- Email notifications
- Analytics dashboard
- Multi-language support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License

---

Built with ❤️ for EatCozy Corner UMKM
