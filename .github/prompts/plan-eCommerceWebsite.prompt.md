# Plan: E-Commerce Website with 7 Pages (Structure & Static Data)

## \*\*\*\* no logic (except only toggle button) just ui because use only tailwind css and html

## Recommended 7 Pages & Sections

### **1. Home Page (Landing)**

- **Categories Showcase** - Display 4-6 product categories with icons/images
- **Featured Products Section** - Showcase 6-8 bestselling/new products in grid
- **Newsletter Signup** - Email capture form
- **Footer** - Links, social media, company info

### **2. Products/Shop Page**

- **Header/Breadcrumb** - Navigation context
- **Filters Sidebar** - Price range, category, rating, availability (but just the ui no logic )
- **Search Bar** - Full-text search for products
- **Product Grid** - Display all products (12-16 items with pagination)
- **Sorting Options** - Sort by popularity, price, newest, rating
- **Footer** - Same as home page

### **3. Product Detail Page**

- **Product Image Gallery** - Main image + thumbnails
- **Product Info Section** - Name, price, SKU, stock status, rating stars
- **Product Description** - Detailed specs, materials, dimensions as list/tabs
- **Customer Reviews Section** - Individual reviews with ratings and comments
- **Related Products** - "You might also like" carousel (4-6 products)
- **Add to Cart/Wishlist** - Action buttons with quantity selector
- **Footer** - Same layout

### **4. Shopping Cart Page**

- **Cart Items List** - Each item shows image, name, price, quantity, subtotal
- **Quantity Management** - +/- buttons to adjust quantities, "Remove" option
- **Cart Summary** - Subtotal, tax estimate, shipping info, total
- **Promo Code Section** - Input field to apply discount codes
- **Checkout Button/CTA** - Prominent button to proceed to checkout
- **Continue Shopping Link** - Easy return to products page
- **Footer** - Same layout

### **5. Checkout Page**

- **Progress Indicator** - Step 1: Cart, Step 2: Shipping, Step 3: Payment, Step 4: Confirm
- **Shipping Address Form** - Full name, address, city, state, ZIP, phone
- **Shipping Method Selection** - Standard (5-7 days), Express (2-3 days), Overnight with prices
- **Billing Address** - Option to use same as shipping or enter new
- **Payment Method Section** - Credit card form (card number, expiry, CVV, cardholder name)
- **Order Review & Confirmation Button** - Summary of items, total, confirm order button
- **Footer** - Same layout

### **6. User Account/Dashboard Page**

- **Account Header/Profile Info** - Display logged-in user name, email, profile picture
- **My Orders Section** - Table of past orders (order #, date, total, status, "View Details" link)
- **Wishlist Section** - Grid of wishlist items with "Move to Cart" and "Remove" options
- **Saved Addresses** - List of saved shipping addresses with "Edit" and "Delete" buttons
- **Account Settings** - Email, password, notification preferences
- **Footer** - Same layout

### **7. FAQ/About/Contact Page**

- **Hero/Header Section** - Page title and brief description
- **About Us Section** - Company mission, values, brief history (3-4 paragraphs)
- **FAQ Accordion** - 8-10 FAQs on shopping, shipping, returns, policies
- **Contact Form** - Name, email, subject, message (static - no actual submission)
- **Contact Info** - Address, phone, email, business hours
- **Footer** - Same layout

**Common Components** (reusable across pages):

- Product card (image, name, price, rating, quick-add button)
- Form inputs (text, email, select, radio)
- Testimonial card
- Review card
