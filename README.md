# Tunisia Travels - Premium Travel Agency Website

A modern, creative, and premium website for a Tunisian travel agency featuring stunning visuals, smooth animations, and comprehensive travel information.

## 🌟 Features

- **Responsive Design**: Fully responsive layout that works perfectly on all devices
- **Modern UI/UX**: Clean, premium design with smooth animations and transitions
- **Hero Slider**: Auto-rotating hero section showcasing Tunisia's beauty
- **Quick Search**: Advanced search functionality for destinations and dates
- **Destinations Grid**: Showcases popular Tunisian destinations with details
- **Travel Packages**: Filterable package cards (Adventure, Cultural, Relaxation, Luxury)
- **Interactive Elements**: Smooth scrolling, animated counters, and scroll effects
- **Newsletter Subscription**: Email subscription form for updates
- **Contact Form**: Full contact section with location and inquiry form
- **Social Integration**: Social media links and testimonials

## 📁 Project Structure

```
tunisia-travels/
├── index.html          # Main HTML file
├── styles.css          # All CSS styling
├── script.js           # JavaScript functionality
├── destinations.json   # Destinations data
├── packages.json       # Travel packages data
└── README.md          # This file
```

## 🚀 Getting Started

### Option 1: Direct Opening
Simply open `index.html` in your web browser.

### Option 2: Local Server (Recommended)
For best experience with JSON loading:

1. Using Python:
   ```bash
   python -m http.server 8000
   ```
   Then visit: http://localhost:8000

2. Using Node.js (http-server):
   ```bash
   npx http-server
   ```

3. Using VS Code Live Server:
   - Right-click on `index.html`
   - Select "Open with Live Server"

## 🎨 Design Features

### Color Scheme
- **Primary**: Gold (#d4af37) - Represents luxury and Tunisian warmth
- **Secondary**: Blue (#1a5490) - Mediterranean Sea
- **Accent**: Red (#e84545) - Energy and excitement
- **Neutral**: Dark grays and whites for clean contrast

### Typography
- **Headings**: Playfair Display (Elegant serif)
- **Body**: Poppins (Modern sans-serif)

### External Libraries Used
- **Font Awesome 6.4.0**: For icons
- **Google Fonts**: Playfair Display & Poppins
- **Unsplash**: High-quality placeholder images

## 📱 Sections

1. **Navigation**: Fixed navbar with smooth scroll and search modal
2. **Hero**: Full-screen slider with multiple slides
3. **Quick Search**: Destination, dates, and travelers search
4. **Destinations**: Grid of 9 popular Tunisian destinations
5. **Packages**: 12 travel packages with filtering
6. **Features**: Why choose us section
7. **Testimonials**: Customer reviews
8. **About**: Company story and statistics
9. **Newsletter**: Email subscription
10. **Contact**: Contact form and information
11. **Footer**: Complete footer with links

## ⚙️ JavaScript Features

- Smooth scroll navigation
- Auto-rotating hero slider
- Animated scroll-in effects
- Dynamic content loading from JSON
- Package filtering system
- Scroll-to-top button
- Animated statistics counter
- Form validation and submission
- Parallax effects
- Mobile menu toggle

## 🌍 Destinations Included

- Sidi Bou Said
- Sahara Desert
- Ancient Carthage
- Djerba Island
- Medina of Tunis
- Matmata
- Tozeur Oasis
- El Jem Amphitheatre
- Hammamet Beach

## 📦 Package Categories

- **Adventure**: Sahara expeditions, sports activities
- **Cultural**: Historical tours, heritage sites
- **Relaxation**: Beach resorts, wellness retreats
- **Luxury**: Premium accommodations, private tours

## 🔧 Customization

### To Add New Destinations
Edit `destinations.json` and add:
```json
{
    "id": 10,
    "name": "Your Destination",
    "location": "Location",
    "image": "image-url",
    "description": "Description",
    "rating": 4.5,
    "price": 99,
    "badge": "New"
}
```

### To Add New Packages
Edit `packages.json` and add:
```json
{
    "id": 13,
    "title": "Package Title",
    "category": "adventure",
    "image": "image-url",
    "tag": "New",
    "duration": "X Days / Y Nights",
    "groupSize": "Max X people",
    "destinations": 5,
    "price": 999,
    "description": "Package description"
}
```

## 🎯 Performance Features

- Optimized images loading
- CSS animations using transform and opacity
- Smooth scroll behavior
- Efficient JavaScript event listeners
- Lazy loading for images (can be added)
- Minimal external dependencies

## 📞 Contact Information

The website includes:
- Address: Avenue Habib Bourguiba, Tunis 1001, Tunisia
- Phone: +216 71 123 456
- Email: info@tunisiatravels.com
- Working Hours: Mon - Sat: 9:00 AM - 6:00 PM

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📝 License

This project is created as a demonstration website for Tunisia Travels agency.

## 🙏 Credits

- **Images**: Unsplash (placeholder images)
- **Icons**: Font Awesome
- **Fonts**: Google Fonts

---

**Created with ❤️ for Tunisia Travels - Your Gateway to Tunisian Wonders**