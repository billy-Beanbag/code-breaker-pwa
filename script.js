// Code Breaker PWA - Game Logic
class CodeBreakerGame {
    constructor() {
        this.colors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
        this.codeLength = 4;
        this.maxAttempts = 10;
        this.currentAttempt = 0;
        this.secretCode = [];
        this.currentGuess = [];
        this.gameHistory = [];
        this.score = 0;
        this.gameWon = false;
        this.gameOver = false;
        
        this.initializeGame();
        this.bindEvents();
        this.initializePWA();
    }

    initializeGame() {
        this.generateSecretCode();
        this.currentGuess = new Array(this.codeLength).fill(null);
        this.currentAttempt = 0;
        this.gameHistory = [];
        this.gameWon = false;
        this.gameOver = false;
        this.updateUI();
        this.updateGameStatus('Select colors to make your guess!');
    }

    generateSecretCode() {
        this.secretCode = [];
        const availableColors = [...this.colors]; // Create a copy of colors array
        
        for (let i = 0; i < this.codeLength; i++) {
            const randomIndex = Math.floor(Math.random() * availableColors.length);
            const selectedColor = availableColors[randomIndex];
            this.secretCode.push(selectedColor);
            
            // Remove the selected color to ensure uniqueness
            availableColors.splice(randomIndex, 1);
        }
        console.log('Secret code:', this.secretCode); // For debugging
    }

    bindEvents() {
        // Color selection
        document.querySelectorAll('.color-option').forEach(colorElement => {
            colorElement.addEventListener('click', (e) => {
                if (this.gameOver) return;
                
                const color = e.target.dataset.color;
                this.selectColor(color);
            });
        });

        // Input slots
        document.querySelectorAll('.code-slot.input').forEach(slot => {
            slot.addEventListener('click', (e) => {
                if (this.gameOver) return;
                
                const position = parseInt(e.target.dataset.position);
                this.selectPosition(position);
            });
        });

        // Control buttons
        document.getElementById('submit-guess').addEventListener('click', () => {
            this.submitGuess();
        });

        document.getElementById('clear-guess').addEventListener('click', () => {
            this.clearCurrentGuess();
        });

        document.getElementById('new-game').addEventListener('click', () => {
            this.startNewGame();
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (this.gameOver) return;
            
            switch(e.key) {
                case 'Enter':
                    if (this.isGuessComplete()) {
                        this.submitGuess();
                    }
                    break;
                case 'Escape':
                    this.clearCurrentGuess();
                    break;
                case 'Backspace':
                    this.removeLastColor();
                    break;
                case '1':
                case '2':
                case '3':
                case '4':
                case '5':
                case '6':
                    const colorIndex = parseInt(e.key) - 1;
                    if (colorIndex < this.colors.length) {
                        this.selectColor(this.colors[colorIndex]);
                    }
                    break;
            }
        });
    }

    selectColor(color) {
        // Find the first empty position
        const emptyPosition = this.currentGuess.findIndex(guess => guess === null);
        if (emptyPosition !== -1) {
            this.currentGuess[emptyPosition] = color;
            this.updateCurrentGuessDisplay();
            this.updateSubmitButton();
            
            // Add visual feedback
            const slot = document.querySelector(`[data-position="${emptyPosition}"]`);
            slot.classList.add('pulse');
            setTimeout(() => slot.classList.remove('pulse'), 400);
        }
    }

    selectPosition(position) {
        // Clear the selected position
        this.currentGuess[position] = null;
        this.updateCurrentGuessDisplay();
        this.updateSubmitButton();
    }

    removeLastColor() {
        for (let i = this.codeLength - 1; i >= 0; i--) {
            if (this.currentGuess[i] !== null) {
                this.currentGuess[i] = null;
                this.updateCurrentGuessDisplay();
                this.updateSubmitButton();
                break;
            }
        }
    }

    clearCurrentGuess() {
        this.currentGuess = new Array(this.codeLength).fill(null);
        this.updateCurrentGuessDisplay();
        this.updateSubmitButton();
    }

    isGuessComplete() {
        return this.currentGuess.every(color => color !== null);
    }

    submitGuess() {
        if (!this.isGuessComplete() || this.gameOver) return;

        const feedback = this.evaluateGuess(this.currentGuess, this.secretCode);
        
        // Add to history
        this.gameHistory.push({
            attempt: this.currentAttempt + 1,
            guess: [...this.currentGuess],
            feedback: feedback
        });

        this.currentAttempt++;
        
        // Update display
        this.addAttemptToHistory(this.gameHistory[this.gameHistory.length - 1]);
        this.updateUI();

        // Check win condition
        if (feedback.correct === this.codeLength) {
            this.handleWin();
        } else if (this.currentAttempt >= this.maxAttempts) {
            this.handleLoss();
        } else {
            this.clearCurrentGuess();
            this.updateGameStatus(`Attempt ${this.currentAttempt + 1}/${this.maxAttempts} - Keep trying!`);
        }
    }

    evaluateGuess(guess, secret) {
        let correct = 0;
        let partial = 0;
        
        const secretCopy = [...secret];
        const guessCopy = [...guess];
        
        // First pass: find correct positions (red pegs)
        for (let i = 0; i < this.codeLength; i++) {
            if (guessCopy[i] === secretCopy[i]) {
                correct++;
                secretCopy[i] = null;
                guessCopy[i] = null;
            }
        }
        
        // Second pass: find correct colors in wrong positions (yellow pegs)
        for (let i = 0; i < this.codeLength; i++) {
            if (guessCopy[i] !== null) {
                const foundIndex = secretCopy.indexOf(guessCopy[i]);
                if (foundIndex !== -1) {
                    partial++;
                    secretCopy[foundIndex] = null;
                }
            }
        }
        
        // Only return red and yellow pegs (no white/wrong pegs)
        return {
            correct: correct,    // Red pegs
            partial: partial     // Yellow pegs
        };
    }

    handleWin() {
        this.gameWon = true;
        this.gameOver = true;
        
        // Calculate score
        const baseScore = 1000;
        const attemptBonus = Math.max(0, (this.maxAttempts - this.currentAttempt) * 100);
        const scoreGained = baseScore + attemptBonus;
        
        this.score += scoreGained;
        
        // Reveal secret code
        this.revealSecretCode();
        
        // Update UI
        this.updateUI();
        this.updateGameStatus(`🎉 Congratulations! You cracked the code in ${this.currentAttempt} attempts! +${scoreGained} points`, 'success');
        
        // Celebrate animation
        document.querySelector('.container').classList.add('celebrate');
        setTimeout(() => {
            document.querySelector('.container').classList.remove('celebrate');
        }, 600);
        
        // Show completion message
        setTimeout(() => {
            this.updateGameStatus(`🎉 Congratulations! You cracked the code! Click "New Game" to play again.`, 'success');
        }, 3000);
        
        // Save high score
        this.saveHighScore();
    }

    handleLoss() {
        this.gameOver = true;
        this.revealSecretCode();
        this.updateUI();
        this.updateGameStatus(`💀 Game Over! The secret code was revealed above. Try again!`, 'error');
    }

    revealSecretCode() {
        const secretSlots = document.querySelectorAll('.secret-code .code-slot');
        secretSlots.forEach((slot, index) => {
            slot.classList.remove('hidden');
            slot.style.backgroundColor = this.getColorValue(this.secretCode[index]);
            slot.textContent = '';
            slot.classList.add('pulse');
        });
    }

    startNewGame() {
        this.initializeGame();
        this.clearAttemptsHistory();
        this.hideSecretCode();
        this.updateGameStatus('New game started! Select colors to make your guess!');
    }

    updateCurrentGuessDisplay() {
        const inputSlots = document.querySelectorAll('.code-slot.input');
        inputSlots.forEach((slot, index) => {
            if (this.currentGuess[index]) {
                slot.style.backgroundColor = this.getColorValue(this.currentGuess[index]);
                slot.textContent = '';
                slot.classList.add('filled');
            } else {
                slot.style.backgroundColor = '';
                slot.textContent = '?';
                slot.classList.remove('filled');
            }
        });
    }

    updateSubmitButton() {
        const submitButton = document.getElementById('submit-guess');
        submitButton.disabled = !this.isGuessComplete() || this.gameOver;
    }

    updateUI() {
        document.getElementById('attempts').textContent = `${this.currentAttempt}/${this.maxAttempts}`;
        document.getElementById('score').textContent = this.score.toLocaleString();
        this.updateSubmitButton();
    }

    updateGameStatus(message, type = '') {
        const statusElement = document.getElementById('game-status');
        statusElement.innerHTML = `<p>${message}</p>`;
        statusElement.className = 'game-status ' + type;
    }

    addAttemptToHistory(attempt) {
        const historyElement = document.getElementById('attempts-history');
        const attemptElement = document.createElement('div');
        attemptElement.className = 'attempt-row';
        
        attemptElement.innerHTML = `
            <span class="attempt-number">#${attempt.attempt}</span>
            <div class="attempt-guess">
                ${attempt.guess.map(color => 
                    `<div class="code-slot" style="background-color: ${this.getColorValue(color)}"></div>`
                ).join('')}
            </div>
            <div class="attempt-feedback">
                ${this.generateFeedbackDots(attempt.feedback)}
            </div>
        `;
        
        historyElement.appendChild(attemptElement);
        historyElement.scrollTop = historyElement.scrollHeight;
    }

    generateFeedbackDots(feedback) {
        let dots = '';
        
        // Red pegs: Correct position (red)
        for (let i = 0; i < feedback.correct; i++) {
            dots += '<div class="feedback-dot red-peg"></div>';
        }
        
        // Yellow pegs: Correct color, wrong position (yellow)
        for (let i = 0; i < feedback.partial; i++) {
            dots += '<div class="feedback-dot yellow-peg"></div>';
        }
        
        // Fill remaining spaces with empty dots for visual consistency
        const totalPegs = feedback.correct + feedback.partial;
        for (let i = totalPegs; i < this.codeLength; i++) {
            dots += '<div class="feedback-dot empty"></div>';
        }
        
        return dots;
    }

    clearAttemptsHistory() {
        document.getElementById('attempts-history').innerHTML = '';
    }

    hideSecretCode() {
        const secretSlots = document.querySelectorAll('.secret-code .code-slot');
        secretSlots.forEach(slot => {
            slot.classList.add('hidden');
            slot.style.backgroundColor = '';
            slot.textContent = '?';
            slot.classList.remove('pulse');
        });
    }

    getColorValue(colorName) {
        const colorMap = {
            'red': '#ff4757',
            'blue': '#3742fa',
            'green': '#2ed573',
            'yellow': '#ffa502',
            'purple': '#a55eea',
            'orange': '#ff6348'
        };
        return colorMap[colorName] || '#ffffff';
    }

    saveHighScore() {
        const highScore = localStorage.getItem('codebreaker-high-score') || 0;
        if (this.score > highScore) {
            localStorage.setItem('codebreaker-high-score', this.score);
            this.updateGameStatus(
                `🏆 NEW HIGH SCORE! ${this.score.toLocaleString()} points!`, 
                'success'
            );
        }
    }

    loadHighScore() {
        const highScore = localStorage.getItem('codebreaker-high-score');
        if (highScore) {
            // Could display this in the UI somewhere
            console.log(`High Score: ${highScore}`);
        }
    }

    initializePWA() {
        this.loadHighScore();
        this.registerServiceWorker();
        this.handleInstallPrompt();
    }

    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered: ', registration);
                })
                .catch(registrationError => {
                    console.log('SW registration failed: ', registrationError);
                });
        }
    }

    handleInstallPrompt() {
        let deferredPrompt;
        const installPrompt = document.getElementById('install-prompt');
        const installButton = document.getElementById('install-button');
        const dismissButton = document.getElementById('dismiss-install');

        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            
            // Show install prompt after user plays for a bit
            setTimeout(() => {
                if (!this.gameOver && this.currentAttempt > 2) {
                    installPrompt.style.display = 'block';
                }
            }, 30000); // Show after 30 seconds
        });

        installButton.addEventListener('click', () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('User accepted the install prompt');
                    }
                    deferredPrompt = null;
                    installPrompt.style.display = 'none';
                });
            }
        });

        dismissButton.addEventListener('click', () => {
            installPrompt.style.display = 'none';
        });

        window.addEventListener('appinstalled', () => {
            console.log('PWA was installed');
            installPrompt.style.display = 'none';
        });
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new CodeBreakerGame();
});

// Add touch support for better mobile experience
document.addEventListener('touchstart', () => {}, { passive: true });