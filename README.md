# 🔓 Code Breaker PWA

A challenging code-breaking puzzle game built as a Progressive Web App. Guess the secret 4-color code in 10 attempts or less!

## 🎮 How to Play

1. **Objective**: Crack the secret 4-color code in 10 attempts or fewer
2. **Unique Colors**: Each color appears only once in the secret code
3. **Select Colors**: Click on the colored circles to build your guess
4. **Submit**: Click "Submit Guess" when you've filled all 4 positions
5. **Feedback**: 
   - 🔴 Red peg = Correct color in correct position
   - 🟡 Yellow peg = Correct color in wrong position
6. **Win**: Get all 4 colors in the correct positions!

## 🎯 Features

- **Progressive Web App**: Install on your device for offline play
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Score System**: Earn points based on performance
- **Consistent Challenge**: Each game provides the same balanced difficulty
- **Local Storage**: High scores saved locally
- **Keyboard Support**: Play with keyboard shortcuts
- **Touch Friendly**: Optimized for mobile devices

## 🎨 Colors Available

- 🔴 Red
- 🔵 Blue  
- 🟢 Green
- 🟡 Yellow
- 🟣 Purple
- 🟠 Orange

## ⌨️ Keyboard Shortcuts

- **1-6**: Select colors (1=Red, 2=Blue, 3=Green, 4=Yellow, 5=Purple, 6=Orange)
- **Enter**: Submit your guess
- **Escape**: Clear current guess
- **Backspace**: Remove last color

## 🏆 Scoring

- **Base Score**: 1000 points for winning
- **Attempt Bonus**: 100 points for each unused attempt
- **Best Performance**: Solve in fewer attempts for higher scores
- **High Score**: Best score saved locally

## 🚀 Installation

1. Open the game in a modern web browser
2. Look for the "Install" prompt or use your browser's "Add to Home Screen" option
3. The app will work offline once installed!

## 🔧 Setup for Development

1. Clone or download the project files
2. Open `create_icons.html` in a browser to generate the app icons
3. Download the generated icons as `icon-192.png` and `icon-512.png`
4. Serve the files using a local web server (required for PWA features)
5. Open `index.html` in your browser

### Serving Locally

You can use any web server. Here are a few options:

```bash
# Python 3
python -m http.server 8000

# Node.js (if you have http-server installed)
npx http-server

# PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 📱 PWA Features

- **Offline Support**: Play without an internet connection
- **Install Prompt**: Add to home screen for app-like experience
- **Service Worker**: Caches resources for fast loading
- **Responsive**: Works on desktop, tablet, and mobile
- **App Manifest**: Proper PWA metadata

## 🎭 Game Rules (Mastermind Style)

This is based on the classic Mastermind game:

1. The computer generates a secret code of 4 unique colors
2. Each color appears exactly once in the code
3. You have 10 attempts to guess the code
4. After each guess, you receive feedback:
   - **Red peg**: Right color in right place
   - **Yellow peg**: Right color in wrong place
   - **No peg**: Color not in the code
5. Use the feedback to refine your next guess
6. Try to solve it in as few attempts as possible!

## 🔮 Advanced Features

- **Unique Color System**: No repeated colors in the secret code
- **Smart Feedback**: Red and yellow pegs for clear guidance
- **Animated Feedback**: Smooth transitions and celebrations
- **Installation Prompt**: Smart PWA installation suggestions
- **Performance Tracking**: Local high score storage

## 🌐 Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge
- All modern mobile browsers

## 📄 License

This project is open source and available under the MIT License.

---

Enjoy cracking codes! 🕵️‍♂️