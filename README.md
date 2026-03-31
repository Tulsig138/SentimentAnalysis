# 💰 Free Sentiment Analysis App

A beautiful, 100% free sentiment analysis web application that works without any API costs or external dependencies.

## 🚀 Features

- ** Completely Free** - No API keys or payments required
- **Advanced Analysis** - 100+ sentiment words with intelligent processing
- **Modern UI** - Beautiful gradients and smooth animations
- **Real-time Results** - Instant sentiment scoring with confidence metrics
- **Analysis History** - Local storage for previous analyses
- **Mobile Responsive** - Works perfectly on all devices
- **Offline Capable** - Works without internet connection

## 🛠️ Technology Stack

- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **Sentiment Engine**: Custom JavaScript algorithm
- **Styling**: Modern CSS with gradients and animations
- **Icons**: Font Awesome
- **Deployment**: Render Static Hosting

## 📦 Deployment on Render

### Prerequisites
- Free Render account
- GitHub repository with your code

### Step-by-Step Deployment

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Free Sentiment Analysis App"
   git branch -M main
   git remote add origin https://github.com/yourusername/sentiment-analysis.git
   git push -u origin main
   ```

2. **Create Render Service**
   - Go to [dashboard.render.com](https://dashboard.render.com)
   - Click "New +" → "Static Site"
   - Connect your GitHub repository
   - Configure settings:
     - **Name**: sentiment-analysis
     - **Branch**: main
     - **Root Directory**: . (leave empty)
     - **Build Command**: `npm install`
     - **Publish Directory**: . (leave empty)

3. **Deploy**
   - Click "Create Static Site"
   - Wait for deployment (2-3 minutes)
   - Your app will be live at: `https://sentiment-analysis.onrender.com`

### Alternative: Manual Deployment
If you prefer not to use `render.yaml`, you can configure manually in the Render dashboard:

**Build Settings:**
- Build Command: `npm install`
- Publish Directory: `.`

**Environment Variables:**
None required (this is a static site!)

## 🎯 How It Works

The app uses a sophisticated sentiment analysis algorithm:

1. **Word Tokenization** - Breaks text into individual words
2. **Sentiment Scoring** - Matches words against positive/negative dictionaries
3. **Intensifier Detection** - Identifies words like "very", "extremely"
4. **Negation Handling** - Detects "not good", "never happy" patterns
5. **Confidence Calculation** - Provides accuracy percentage
6. **Result Visualization** - Beautiful charts and color-coded feedback

## 📱 Usage

1. Enter any text in the input field
2. Click "Analyze Sentiment" or press Ctrl+Enter
3. View detailed results including:
   - Sentiment score (-1 to +1)
   - Emotional magnitude
   - Confidence percentage
   - Key sentiment words
4. Access previous analyses in the history section

## 🎨 Features

### Sentiment Analysis
- **Positive Sentiment**: Score > 0.25
- **Negative Sentiment**: Score < -0.25  
- **Neutral**: Score between -0.25 and 0.25

### Advanced Features
- **Confidence Metrics**: Shows analysis reliability
- **Dominant Words**: Highlights key sentiment words
- **History Tracking**: Stores last 10 analyses
- **Responsive Design**: Works on all screen sizes

## 🔧 Customization

### Adding New Sentiment Words
Edit `script-free.js` to expand the word dictionaries:

```javascript
const positiveWords = [
    // Add your positive words here
    'amazing', 'fantastic', 'your-word'
];

const negativeWords = [
    // Add your negative words here  
    'terrible', 'awful', 'your-negative-word'
];
```

### Styling Changes
Modify `styles.css` to customize colors, fonts, and layouts.

## 🌟 Live Demo

Once deployed, your app will be available at your Render URL with features like:
- Instant sentiment analysis
- Beautiful result visualization
- Mobile-responsive design
- No API costs ever!

## 📄 License

MIT License - Feel free to use, modify, and distribute.

## 🤝 Contributing

Contributions welcome! Please fork the repository and submit a pull request.

---

**Deploy now and start analyzing sentiment for FREE! 🚀**
