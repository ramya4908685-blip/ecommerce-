# 🛒 ShopEasy - E-Commerce Website

## Project Description

ShopEasy is a simple E-Commerce web application developed using Django (Python). It provides users with an online shopping experience where they can browse products, view product details, register and log in, add products to a shopping cart, and place orders.

This project was developed as part of the CodeAlpha Python Development Internship to demonstrate web development skills using Django.

---

## Features

- Home page with product listings
- Product details page
- Shopping cart
- User registration
- User login and logout
- Order placement
- Responsive user interface
- SQLite database support
- Django Admin Panel

---

## Technologies Used

- Python 3
- Django 6
- HTML5
- CSS3
- JavaScript
- SQLite3

---

## Project Structure

```
ecommerce/
│
├── ecommerce/
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
│
├── store/
│   ├── migrations/
│   ├── static/
│   │   ├── css/
│   │   ├── js/
│   │   └── images/
│   ├── templates/
│   │   └── store/
│   │       ├── home.html
│   │       ├── cart.html
│   │       ├── login.html
│   │       ├── register.html
│   │       ├── product_detail.html
│   │       └── order.html
│   ├── models.py
│   ├── views.py
│   ├── urls.py
│   └── admin.py
│
├── db.sqlite3
├── manage.py
├── requirements.txt
└── README.md
```

---

## Installation

### Clone the repository

```
git clone https://github.com/yourusername/shopeasy-ecommerce.git
```

### Open the project folder

```
cd ecommerce
```

### Install dependencies

```
pip install -r requirements.txt
```

### Apply migrations

```
python manage.py makemigrations
python manage.py migrate
```

### Create Superuser (Optional)

```
python manage.py createsuperuser
```

### Run the server

```
python manage.py runserver
```

### Open in Browser

```
http://127.0.0.1:8000/
```

---

## Website Pages

- Home Page
- Product Details
- Shopping Cart
- Login
- Register
- Place Order

---

## Database

SQLite database is used for storing:

- Product Information
- User Accounts
- Orders
- Authentication Data

Database File:

```
db.sqlite3
```

---

## Project Modules

### Home

Displays all available products with images and prices.

### Product Details

Shows detailed information about each product.

### Shopping Cart

Users can add products to their shopping cart.

### User Authentication

- User Registration
- User Login
- User Logout

### Order Processing

Users can place product orders.

---

## Future Enhancements

- Online Payment Gateway
- Product Search
- Product Categories
- Wishlist
- Order Tracking
- User Profile
- Product Reviews
- Email Notifications
- Admin Dashboard Improvements

---

## Software Requirements

- Python 3.10 or above
- Django 6
- Visual Studio Code
- SQLite3
- Git (Optional)

---

## Hardware Requirements

- Windows/Linux/macOS
- 4 GB RAM or above
- 500 MB Free Storage

---

## Screenshots

- Home Page
- Product Details Page
- Shopping Cart
- Login Page
- Register Page
- Order Page

(Add screenshots after completing the project.)

---

## Author

**Ramya G**

Python Development Intern

CodeAlpha Internship Project

---

## License

This project is created for educational purposes and internship submission.

---

## Acknowledgements

- Django Documentation
- Python Documentation
- HTML & CSS
- JavaScript
- CodeAlpha Internship

---

# Thank You

Thank you for visiting the ShopEasy E-Commerce Project.