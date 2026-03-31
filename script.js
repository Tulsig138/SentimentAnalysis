const API_KEY = 'AIzaSyAUu-gooJgRDaB3rJtQaCmTx5Pmk3EiQzQ';
const API_URL = 'https://language.googleapis.com/v1/documents:analyzeSentiment?key=' + API_KEY;

let analysisHistory = [];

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

    async function analyzeSentiment() {
        const text = textInput.value.trim();
        
        if (!text) {
            showMessage('Please enter some text to analyze.');
            return;
        }

        showLoading(true);
        
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    document: {
                        type: 'PLAIN_TEXT',
                        content: text
                    },
                    encodingType: 'UTF8'
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                const errorMessage = errorData.error?.message || 'Failed to analyze sentiment';
                
                if (errorMessage.includes('has not been used in project') || 
                    errorMessage.includes('disabled')) {
                    showMessage('Please enable Cloud Natural Language API: https://console.developers.google.com/apis?project=326692020148');
                } else if (errorMessage.includes('PERMISSION_DENIED')) {
                    showMessage('API key permission denied. Please check your API key and project settings.');
                } else if (errorMessage.includes('quota')) {
                    showMessage('API quota exceeded. Please try again later.');
                } else {
                    showMessage('API Error: ' + errorMessage);
                }
                
                throw new Error(errorMessage);
            }

            const data = await response.json();
            displayResults(data, text);
            addToHistory(text, data);
            showMessage('Analysis completed successfully!');
            
        } catch (error) {
            console.error('API Error:', error);
            if (!error.message.includes('has not been used') && 
                !error.message.includes('disabled') &&
                !error.message.includes('PERMISSION_DENIED') &&
                !error.message.includes('quota')) {
                showMessage('Network error: Please check your internet connection.');
            }
        } finally {
            showLoading(false);
        }
    }


    function displayResults(data, originalText) {
        const sentiment = data.documentSentiment;
        const score = sentiment.score;
        const magnitude = sentiment.magnitude;
        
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
        
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
            score: data.documentSentiment.score,
            magnitude: data.documentSentiment.magnitude,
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
