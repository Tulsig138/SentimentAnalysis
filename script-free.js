// Free Sentiment Analysis - No API Required!
let analysisHistory = [];

// Sentiment word dictionaries
const positiveWords = [
    'love', 'great', 'amazing', 'excellent', 'wonderful', 'fantastic', 'good', 'happy', 
    'joy', 'perfect', 'best', 'awesome', 'brilliant', 'beautiful', 'nice', 'terrific', 
    'outstanding', 'superb', 'magnificent', 'delightful', 'pleased', 'satisfied', 
    'thrilled', 'excited', 'glad', 'cheerful', 'optimistic', 'hopeful', 'grateful', 
    'proud', 'confident', 'successful', 'winner', 'victory', 'triumph', 'achievement',
    'accomplishment', 'progress', 'improvement', 'breakthrough', 'innovation', 'creative',
    'inspiring', 'motivating', 'encouraging', 'supportive', 'helpful', 'kind', 'generous',
    'caring', 'thoughtful', 'considerate', 'respectful', 'trustworthy', 'reliable',
    'honest', 'sincere', 'genuine', 'authentic', 'valuable', 'precious', 'important',
    'significant', 'meaningful', 'useful', 'effective', 'efficient', 'powerful', 'strong'
];

const negativeWords = [
    'hate', 'terrible', 'awful', 'bad', 'horrible', 'worst', 'disgusting', 'disappointed', 
    'sad', 'angry', 'frustrated', 'poor', 'ugly', 'annoying', 'useless', 'pathetic',
    'failure', 'failed', 'disaster', 'catastrophe', 'nightmare', 'horrendous', 'atrocious',
    'dreadful', 'lousy', 'miserable', 'unhappy', 'depressed', 'anxious', 'worried',
    'stressed', 'overwhelmed', 'exhausted', 'tired', 'weak', 'helpless', 'hopeless',
    'desperate', 'devastated', 'heartbroken', 'crushed', 'destroyed', 'ruined', 'damaged',
    'broken', 'sick', 'ill', 'painful', 'hurt', 'injured', 'wounded', 'scarred',
    'traumatized', 'shocked', 'stunned', 'appalled', 'disgusted', 'revolted', 'repulsed',
    'offended', 'insulted', 'humiliated', 'embarrassed', 'ashamed', 'guilty', 'regretful',
    'sorry', 'apologetic', 'remorseful', 'worried', 'concerned', 'troubled', 'disturbed'
];

const intensifiers = {
    'very': 1.5, 'extremely': 2.0, 'incredibly': 2.0, 'absolutely': 2.0, 'completely': 1.8,
    'totally': 1.8, 'really': 1.3, 'quite': 1.2, 'rather': 1.1, 'somewhat': 0.8,
    'slightly': 0.7, 'barely': 0.6, 'hardly': 0.6, 'too': 1.4, 'so': 1.4, 'such': 1.3
};

const negators = ['not', 'no', 'never', 'none', 'nothing', 'nowhere', 'neither', 'nor', 'cannot'];

document.addEventListener('DOMContentLoaded', function() {
    const textInput = document.getElementById('textInput');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const resultsSection = document.getElementById('resultsSection');
    const historySection = document.getElementById('historySection');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');
    const loadingOverlay = document.getElementById('loadingOverlay');

    analyzeBtn.addEventListener('click', analyzeSentiment);
    clearHistoryBtn.addEventListener('click', clearHistory);
    
    textInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && e.ctrlKey) {
            analyzeSentiment();
        }
    });

    loadHistory();

    function analyzeSentiment() {
        const text = textInput.value.trim();
        
        if (!text) {
            showMessage('Please enter some text to analyze.');
            return;
        }

        showLoading(true);
        
        // Simulate processing time for better UX
        setTimeout(() => {
            const result = performSentimentAnalysis(text);
            displayResults(result, text);
            addToHistory(text, result);
            showLoading(false);
            showMessage('Analysis completed successfully!');
        }, 800);
    }

    function performSentimentAnalysis(text) {
        const words = text.toLowerCase().match(/\b[\w']+\b/g) || [];
        let positiveScore = 0;
        let negativeScore = 0;
        let magnitude = 0;
        
        for (let i = 0; i < words.length; i++) {
            const word = words[i];
            let wordScore = 0;
            let intensityModifier = 1;
            
            // Check for intensifiers (look back one word)
            if (i > 0 && intensifiers[words[i - 1]]) {
                intensityModifier = intensifiers[words[i - 1]];
            }
            
            // Check for negation (look back two words)
            let isNegated = false;
            for (let j = Math.max(0, i - 2); j < i; j++) {
                if (negators.includes(words[j])) {
                    isNegated = true;
                    break;
                }
            }
            
            // Calculate word score
            if (positiveWords.includes(word)) {
                wordScore = 1 * intensityModifier;
                if (isNegated) wordScore *= -1;
                positiveScore += wordScore;
            } else if (negativeWords.includes(word)) {
                wordScore = -1 * intensityModifier;
                if (isNegated) wordScore *= -1;
                negativeScore += Math.abs(wordScore);
            }
            
            magnitude += Math.abs(wordScore);
        }
        
        // Normalize scores
        const totalSentimentWords = positiveScore + Math.abs(negativeScore);
        const normalizedScore = totalSentimentWords > 0 ? 
            (positiveScore - Math.abs(negativeScore)) / Math.sqrt(words.length) : 0;
        
        // Scale to -1 to 1 range
        const finalScore = Math.max(-1, Math.min(1, normalizedScore));
        
        // Calculate magnitude (emotional intensity)
        const finalMagnitude = Math.min(10, magnitude / Math.max(words.length / 10, 1));
        
        return {
            score: finalScore,
            magnitude: finalMagnitude,
            confidence: calculateConfidence(totalSentimentWords, words.length),
            dominantWords: findDominantWords(text)
        };
    }

    function calculateConfidence(sentimentWords, totalWords) {
        if (totalWords === 0) return 0;
        const ratio = sentimentWords / totalWords;
        return Math.min(0.95, ratio * 2); // Cap at 95%
    }

    function findDominantWords(text) {
        const words = text.toLowerCase().match(/\b[\w']+\b/g) || [];
        const found = [];
        
        words.forEach(word => {
            if (positiveWords.includes(word)) {
                found.push({word: word, type: 'positive'});
            } else if (negativeWords.includes(word)) {
                found.push({word: word, type: 'negative'});
            }
        });
        
        return found.slice(0, 5); // Return top 5 dominant words
    }

    function displayResults(result, originalText) {
        const score = result.score;
        const magnitude = result.magnitude;
        const confidence = result.confidence;
        const dominantWords = result.dominantWords;
        
        const scoreValue = document.getElementById('scoreValue');
        const scoreFill = document.getElementById('scoreFill');
        const magnitudeValue = document.getElementById('magnitudeValue');
        const classificationValue = document.getElementById('classificationValue');
        const sentimentEmoji = document.getElementById('sentimentEmoji');

        scoreValue.textContent = score.toFixed(3);
        magnitudeValue.textContent = magnitude.toFixed(3);
        
        const classification = getClassification(score);
        classificationValue.textContent = classification.text;
        classificationValue.style.color = classification.color;
        
        const percentage = ((score + 1) / 2) * 100;
        scoreFill.style.width = percentage + '%';
        
        sentimentEmoji.innerHTML = classification.emoji;
        sentimentEmoji.style.color = classification.color;
        
        // Add confidence and dominant words to results
        addDetailedResults(result);
        
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function addDetailedResults(result) {
        // Remove existing details if any
        const existingDetails = document.querySelector('.detailed-analysis');
        if (existingDetails) {
            existingDetails.remove();
        }
        
        const detailsDiv = document.createElement('div');
        detailsDiv.className = 'detailed-analysis';
        detailsDiv.innerHTML = `
            <div class="confidence-bar">
                <span class="confidence-label">Confidence: ${(result.confidence * 100).toFixed(1)}%</span>
                <div class="confidence-progress">
                    <div class="confidence-fill" style="width: ${result.confidence * 100}%"></div>
                </div>
            </div>
            ${result.dominantWords.length > 0 ? `
                <div class="dominant-words">
                    <span class="dominant-label">Key sentiment words:</span>
                    <div class="words-list">
                        ${result.dominantWords.map(w => 
                            `<span class="word-tag ${w.type}">${w.word}</span>`
                        ).join('')}
                    </div>
                </div>
            ` : ''}
        `;
        
        document.querySelector('.sentiment-details').appendChild(detailsDiv);
    }

    function getClassification(score) {
        if (score >= 0.25) {
            return {
                text: 'Positive',
                color: '#6bcf7f',
                emoji: '<i class="fas fa-smile"></i>'
            };
        } else if (score <= -0.25) {
            return {
                text: 'Negative',
                color: '#ff6b6b',
                emoji: '<i class="fas fa-frown"></i>'
            };
        } else {
            return {
                text: 'Neutral',
                color: '#ffd93d',
                emoji: '<i class="fas fa-meh"></i>'
            };
        }
    }

    function addToHistory(text, data) {
        const historyItem = {
            text: text,
            score: data.score,
            magnitude: data.magnitude,
            confidence: data.confidence,
            timestamp: new Date().toISOString()
        };
        
        analysisHistory.unshift(historyItem);
        
        if (analysisHistory.length > 10) {
            analysisHistory = analysisHistory.slice(0, 10);
        }
        
        localStorage.setItem('sentimentHistory', JSON.stringify(analysisHistory));
        displayHistory();
    }

    function displayHistory() {
        const historyList = document.getElementById('historyList');
        
        if (analysisHistory.length === 0) {
            historySection.style.display = 'none';
            return;
        }
        
        historySection.style.display = 'block';
        historyList.innerHTML = '';
        
        analysisHistory.forEach(item => {
            const historyElement = document.createElement('div');
            historyElement.className = 'history-item';
            
            const classification = getClassification(item.score);
            const truncatedText = item.text.length > 100 ? 
                item.text.substring(0, 100) + '...' : item.text;
            
            historyElement.innerHTML = `
                <div class="history-text">"${truncatedText}"</div>
                <div class="history-result">
                    <span class="history-score">Score: ${item.score.toFixed(3)}</span>
                    <span class="history-classification">${classification.text}</span>
                    <span class="history-confidence">Conf: ${(item.confidence * 100).toFixed(0)}%</span>
                    <span style="color: #999;">${new Date(item.timestamp).toLocaleTimeString()}</span>
                </div>
            `;
            
            historyList.appendChild(historyElement);
        });
    }

    function loadHistory() {
        const saved = localStorage.getItem('sentimentHistory');
        if (saved) {
            analysisHistory = JSON.parse(saved);
            displayHistory();
        }
    }

    function clearHistory() {
        if (confirm('Are you sure you want to clear all history?')) {
            analysisHistory = [];
            localStorage.removeItem('sentimentHistory');
            historySection.style.display = 'none';
        }
    }

    function showLoading(show) {
        loadingOverlay.style.display = show ? 'flex' : 'none';
    }

    function showMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            color: #333;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.2);
            z-index: 1001;
            max-width: 300px;
            font-size: 0.95rem;
        `;
        messageDiv.textContent = message;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.transition = 'opacity 0.5s ease';
            messageDiv.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(messageDiv);
            }, 500);
        }, 3000);
    }
});
