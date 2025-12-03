# Hivica - Tech Solutions

A modern, responsive website for Hivica, a tech solutions company. Built with HTML5, CSS3, Bootstrap 5, and vanilla JavaScript.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Pages](#pages)
- [Installation](#installation)
- [Usage](#usage)
- [Technologies Used](#technologies-used)
- [File Structure](#file-structure)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Responsive Design**: Mobile-first approach with Bootstrap 5
- **Modern UI/UX**: Clean and professional design with smooth animations
- **Multiple Pages**: Comprehensive website with various sections
- **Interactive Components**: Dynamic navigation, back-to-top button, and mobile menu
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Font Awesome Icons**: Rich icon library for visual enhancement
- **Google Fonts**: Professional typography (Inter & Poppins)
- **Custom Styling**: Extensive custom CSS for unique branding

## 📁 Project Structure

```
hivica/
├── Home.html                 # Landing page
├── About-us.html             # About company page
├── Services.html             # Services page
├── Blog.html                 # Blog listing page
├── Blog-detail.html          # Individual blog post page
├── Career.html               # Career opportunities page
├── Contact-us.html           # Contact form page
├── Faq.html                  # FAQ page
├── Privacy-policy.html       # Privacy policy page
├── Terms-conditions.html     # Terms and conditions page
├── Gallery-main.html         # Gallery main page
├── Gallery-sub.html          # Gallery sub page
├── footer.html               # Footer component
├── css/
│   └── styles.css            # Custom CSS styles (7780+ lines)
├── js/
│   └── script.js             # JavaScript functionality
├── assets/
│   ├── images/               # SVG and image assets
│   └── videos/               # Video assets
└── README.md                 # Project documentation
```

## 📄 Pages

### Home (`Home.html`)

The main landing page featuring the hero section, key services, and call-to-action elements.

### About Us (`About-us.html`)

Information about the company, mission, vision, and team members.

### Services (`Services.html`)

Detailed information about the tech solutions and services offered.

### Blog (`Blog.html`)

Blog listing page showing recent articles and news.

### Blog Detail (`Blog-detail.html`)

Individual blog post page with full article content.

### Career (`Career.html`)

Career opportunities and job listings.

### Contact Us (`Contact-us.html`)

Contact form and company contact information.

### FAQ (`Faq.html`)

Frequently asked questions about the services.

### Gallery (`Gallery-main.html` & `Gallery-sub.html`)

Portfolio and project gallery showcase.

### Legal Pages

- **Privacy Policy** (`Privacy-policy.html`)
- **Terms & Conditions** (`Terms-conditions.html`)

## 🚀 Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/rifatzaman5/hivica.git
   cd hivica
   ```

2. **No dependencies required** - This is a static website that runs in any modern web browser.

3. **Open in browser**:
   - Simply open `Home.html` in your preferred web browser
   - Or use a local server (recommended for better development experience)

### Using a Local Server

**With Python 3**:

```bash
python -m http.server 8000
```

**With Node.js (http-server)**:

```bash
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## 💻 Usage

The website is ready to use out of the box. Simply open any HTML file in a web browser. The site includes:

- **Navigation**: Sticky navbar with responsive mobile menu
- **Back-to-top Button**: Floating button to scroll to top
- **Mobile Menu**: Hamburger menu for mobile devices
- **Responsive Layout**: Adapts to all screen sizes

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Advanced styling with custom properties and animations
- **Bootstrap 5**: Responsive grid and components
- **JavaScript**: Vanilla JS for interactivity
- **Font Awesome 6.4.0**: Icon library
- **Google Fonts**: Typography (Inter & Poppins)

### CDN Dependencies

- Bootstrap CSS: `https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css`
- Bootstrap JS: `https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js`
- Font Awesome: `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css`
- Google Fonts: Inter & Poppins

## 🎨 Customization

### Colors

The main color variables are defined in `css/styles.css`:

```css
:root {
  --main-bg: #0d0d0d;
  --sec-bg: #1a1a1a;
  --sec-500: #2a75ff;
  --sec-600: #2266dd;
  --white: #ffffff;
  --light-gray: #e5e8ec;
}
```

### Adding New Pages

1. Create a new HTML file based on the existing template structure
2. Include the same head section with CDN links
3. Add navigation links in the navbar
4. Style using the existing CSS framework

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/improvement`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some improvement'`)
5. Push to the branch (`git push origin feature/improvement`)
6. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

- **GitHub**: [@rifatzaman5](https://github.com/rifatzaman5)

## 📧 Contact

For more information, visit our website or contact us through the Contact Us page.

---

**Made with ❤️ by Hivica Team**
