# 🚀 Quick Setup Guide

## Getting Started

1. **Navigate to the project folder:**
   ```bash
   cd compliment-site-copy
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
compliment-site-copy/
├── public/
│   └── gifs/                 # Animation GIFs
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles
│   │   ├── layout.js         # Root layout
│   │   └── page.jsx          # Main app component
│   └── components/
│       └── screens/          # Screen components
├── package.json              # Dependencies
└── README.md                 # Project info
```

## 🎨 Customization Ideas

- **Change compliments:** Edit `ComplimentsScreen.jsx`
- **Update message:** Modify `MessageScreen.jsx`
- **Change colors:** Update CSS variables in `globals.css`
- **Add new screens:** Create new components in `/screens`
- **Replace GIFs:** Add your own GIFs to `/public/gifs`

## 🚀 Deploy to GitHub

1. **Initialize git:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Create GitHub repo and push:**
   ```bash
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

3. **Deploy to Vercel:**
   - Connect your GitHub repo to Vercel
   - Auto-deploy on every push

Happy coding! 💖