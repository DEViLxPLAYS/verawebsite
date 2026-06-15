# Vera Pakistan 🧋

Premium artisan drinks brand website — Juices, Boba Tea & Specialty Coffee from Bahawalpur, Pakistan.

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite |
| Styling | Pure CSS (custom properties) |
| Icons | lucide-react |
| Fonts | Playfair Display, DM Sans, Dancing Script |
| Backend | Node.js + Express |
| Database | Supabase (stubbed) |

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Install all dependencies
npm install
cd client && npm install
cd ../server && npm install
cd ..
```

### Development

```bash
# Start both client (port 5173) and server (port 3001)
npm run dev
```

### Individual Services

```bash
# Frontend only
cd client && npm run dev

# Backend only
cd server && node index.js
```

## Project Structure

```
vera-pakistan/
├── client/                   # React + Vite frontend
│   ├── src/
│   │   ├── components/       # All section components
│   │   ├── data/             # Static mock data
│   │   ├── App.jsx           # Main app assembly
│   │   ├── main.jsx          # React entry point
│   │   └── index.css         # Complete design system
│   ├── public/               # Static assets (logo)
│   └── index.html            # HTML entry with Google Fonts
├── server/                   # Express backend
│   ├── index.js              # Server entry point
│   ├── routes/contact.js     # Newsletter API
│   └── .env.example          # Environment template
└── README.md
```

## Environment Variables

Copy `server/.env.example` to `server/.env` and fill in:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
PORT=3001
```

## Links

- WhatsApp: [Order Now](https://wa.me/923345932333)
- Instagram: [@vera.pakistan](https://www.instagram.com/vera.pakistan/)
- Facebook: [Vera Pakistan](https://www.facebook.com/p/verapakistan-61587568582546/)

---

Built with 🧡 by Zroxz
