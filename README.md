## Project structure

```text
book-a-taxi/
├─ index.html
├─ package.json
├─ vite.config.js
└─ src/
   ├─ main.jsx               # App entry; mounts React + Router
   ├─ App.jsx                # Top-level routes/layout shell
   ├─ styles/
   │  └─ globals.css         # Global styles (Uber-inspired)
   ├─ assets/
   │  └─ logo.svg            # Branding assets
   ├─ components/
   │  ├─ Header.jsx          # Site header + nav
   │  ├─ Footer.jsx          # Footer links
   │  └─ Button.jsx          # Reusable button
   └─ pages/
      ├─ Home.jsx            # Landing + quick-book form
      ├─ About.jsx           # About page
      ├─ Services.jsx        # Service cards + deep links
      ├─ Contact.jsx         # Contact form (demo)
      └─ Booking.jsx         # Booking form + validation
```
