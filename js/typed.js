/**
 * Vanilla Custom Typewriter Engine without External Dependencies
 */
class VanillaTypewriter {
    constructor(elementId, wordsArray, speed = 100, pause = 2000) {
        this.el = document.getElementById(elementId);
        this.words = wordsArray;
        this.speed = speed;
        this.pause = pause;
        this.txt = '';
        this.wordIndex = 0;
        this.isDeleting = false;
        
        if (this.el) {
            this.executeLoop();
        }
    }

    executeLoop() {
        const currentIdx = this.wordIndex % this.words.length;
        const completeWord = this.words[currentIdx];

        if (this.isDeleting) {
            this.txt = completeWord.substring(0, this.txt.length - 1);
        } else {
            this.txt = completeWord.substring(0, this.txt.length + 1);
        }

        this.el.innerHTML = this.txt;

        let dynamicTypingSpeed = this.speed;

        if (this.isDeleting) {
            dynamicTypingSpeed /= 2; // Delete faster than insertion
        }

        if (!this.isDeleting && this.txt === completeWord) {
            dynamicTypingSpeed = this.pause;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.wordIndex++;
            dynamicTypingSpeed = 400; // Pause briefly before writing next word
        }

        setTimeout(() => this.executeLoop(), dynamicTypingSpeed);
    }
}

// Instantiate explicitly via initialization lifecycle hooks
document.addEventListener('DOMContentLoaded', () => {
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
        const words = JSON.parse(typewriterElement.getAttribute('data-words'));
        new VanillaTypewriter('typewriter', words, 120, 2500);
    }
});