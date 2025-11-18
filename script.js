class TranslateApp {
    constructor() {
        this.supportedLanguages = {
            'auto': 'Detect Language',
            'en': 'English',
            'fr': 'French', 
            'es': 'Spanish',
            'de': 'German',
            'it': 'Italian',
            'zh': 'Chinese',
            'zh-CN': 'Chinese (Simplified)',
            'zh-TW': 'Chinese (Traditional)',
            'bn': 'Bengali',
            'hi': 'Hindi',
            'ar': 'Arabic',
            'ja': 'Japanese',
            'ko': 'Korean',
            'ru': 'Russian',
            'pt': 'Portuguese'
        };
        
        this.contextTranslations = {
            'general': {
                'en': {
                    'fr': 'Bonjour, comment allez-vous?',
                    'es': 'Hola, ¿cómo estás?',
                    'de': 'Hallo, wie geht es dir?',
                    'it': 'Ciao, come stai?',
                    'zh': '你好，你好吗？',
                    'zh-CN': '你好，你好吗？',
                    'zh-TW': '你好，你好嗎？',
                    'bn': 'হ্যালো, আপনি কেমন আছেন?',
                    'hi': 'नमस्ते, आप कैसे हैं?',
                    'ja': 'こんにちは、お元気ですか？',
                    'ko': '안녕하세요, 어떻게 지내세요?'
                }
            },
            'formal': {
                'en': {
                    'fr': 'Bonjour, comment allez-vous aujourd\'hui?',
                    'es': 'Hola, ¿cómo se encuentra usted?',
                    'de': 'Guten Tag, wie geht es Ihnen?',
                    'it': 'Salve, come sta?',
                    'zh': '您好，请问您今天好吗？',
                    'zh-CN': '您好，请问您今天好吗？',
                    'zh-TW': '您好，請問您今天好嗎？',
                    'bn': 'নমস্কার, আপনি আজ কেমন আছেন?',
                    'hi': 'नमस्ते, आप आज कैसे हैं?',
                    'ja': 'こんにちは、今日はいかがお過ごしですか？',
                    'ko': '안녕하세요, 오늘 어떠세요?'
                }
            },
            'informal': {
                'en': {
                    'fr': 'Salut, ça va?',
                    'es': '¡Hola! ¿Qué tal?',
                    'de': 'Hi, wie geht\'s?',
                    'it': 'Ciao, come va?',
                    'zh': '嘿，最近怎么样？',
                    'zh-CN': '嘿，最近怎么样？',
                    'zh-TW': '嘿，最近怎麼樣？',
                    'bn': 'হাই, কি অবস্থা?',
                    'hi': 'हाय, क्या हाल है?',
                    'ja': 'やあ、元気？',
                    'ko': '안녕, 잘 지내?'
                }
            },
            'technical': {
                'en': {
                    'fr': 'Bonjour, quel est votre statut opérationnel actuel?',
                    'es': 'Hola, ¿cuál es su estado operativo actual?',
                    'de': 'Hallo, wie ist Ihr aktueller Betriebsstatus?',
                    'it': 'Salve, qual è il suo stato operativo attuale?',
                    'zh': '您好，请问您当前运行状态如何？',
                    'zh-CN': '您好，请问您当前运行状态如何？',
                    'zh-TW': '您好，請問您當前運行狀態如何？',
                    'bn': 'হ্যালো, আপনার বর্তমান অপারেশনাল অবস্থা কি?',
                    'hi': 'नमस्ते, आपकी वर्तमान परिचालन स्थिति क्या है?',
                    'ja': 'こんにちは、現在の動作ステータスはどうなっていますか？',
                    'ko': '안녕하세요, 현재 작동 상태는 어떻게 되나요?'
                }
            }
        };
        
        this.translationMemory = new TranslationMemory();
        this.analytics = new Analytics();
        this.privacyManager = new PrivacyManager();
        this.apiManager = new APIManager();
        this.offlineManager = new OfflineManager();
        
        this.history = JSON.parse(localStorage.getItem('translationHistory')) || [];
        this.settings = JSON.parse(localStorage.getItem('appSettings')) || {
            autoTranslate: true,
            autoDeleteHistory: true,
            enableShortcuts: true,
            enableAnalytics: true,
            encryptStorage: false,
            enableOffline: true,
            translationContext: 'general'
        };
        
        this.debounceTimer = null;
        this.isListening = false;
        this.touchStartX = 0;
        this.touchStartY = 0;
        
        this.init();
    }

    init() {
        this.initializeDOM();
        this.setupEventListeners();
        this.loadSettings();
        this.setupGestureControls();
        this.offlineManager.init();
        this.renderHistory();
        this.updateAnalyticsDisplay();
        this.translate(); // Auto-translate the example text
    }

    initializeDOM() {
        // DOM Elements
        this.sourceText = document.getElementById('sourceText');
        this.translatedText = document.getElementById('translatedText');
        this.sourceLang = document.getElementById('sourceLang');
        this.targetLang = document.getElementById('targetLang');
        this.translateBtn = document.getElementById('translateBtn');
        this.clearInput = document.getElementById('clearInput');
        this.copyOutput = document.getElementById('copyOutput');
        this.speakInput = document.getElementById('speakInput');
        this.speakOutput = document.getElementById('speakOutput');
        this.swapLanguages = document.getElementById('swapLanguages');
        this.detectLang = document.getElementById('detectLang');
        this.voiceInput = document.getElementById('voiceInput');
        this.exportBtn = document.getElementById('exportBtn');
        this.clearHistory = document.getElementById('clearHistory');
        this.settingsBtn = document.getElementById('settingsBtn');
        this.closeSettings = document.getElementById('closeSettings');
        this.settingsPanel = document.getElementById('settingsPanel');
        this.autoTranslate = document.getElementById('autoTranslate');
        this.autoDeleteHistory = document.getElementById('autoDeleteHistory');
        this.enableShortcuts = document.getElementById('enableShortcuts');
        this.enableAnalytics = document.getElementById('enableAnalytics');
        this.encryptStorage = document.getElementById('encryptStorage');
        this.enableOffline = document.getElementById('enableOffline');
        this.translationContext = document.getElementById('translationContext');
        this.clearCache = document.getElementById('clearCache');
        this.cacheSize = document.getElementById('cacheSize');
        this.exportAllData = document.getElementById('exportAllData');
        this.analyticsStats = document.getElementById('analyticsStats');
        this.historyList = document.getElementById('historyList');
        this.sourceCharCount = document.getElementById('sourceCharCount');
        this.translatedCharCount = document.getElementById('translatedCharCount');
        this.progressFill = document.getElementById('progressFill');
        this.qualityIndicator = document.getElementById('qualityIndicator');
    }

    setupEventListeners() {
        // Translation events
        this.translateBtn.addEventListener('click', () => this.translate());
        this.sourceText.addEventListener('input', (e) => this.handleInput(e));
        this.targetLang.addEventListener('change', () => this.handleLanguageChange());
        
        // Action events
        this.clearInput.addEventListener('click', () => this.clearText());
        this.copyOutput.addEventListener('click', () => this.copyToClipboard());
        this.speakInput.addEventListener('click', () => this.speakText(this.sourceText.value, this.sourceLang.value));
        this.speakOutput.addEventListener('click', () => this.speakText(this.translatedText.value, this.targetLang.value));
        this.swapLanguages.addEventListener('click', () => this.swapLanguagesHandler());
        this.detectLang.addEventListener('click', () => this.autoDetectLanguage());
        this.voiceInput.addEventListener('click', () => this.toggleVoiceInput());
        this.exportBtn.addEventListener('click', () => this.exportHistory());
        this.clearHistory.addEventListener('click', () => this.clearAllHistory());
        
        // Settings events
        this.settingsBtn.addEventListener('click', () => this.openSettings());
        this.closeSettings.addEventListener('click', () => this.closeSettingsPanel());
        this.autoTranslate.addEventListener('change', (e) => this.updateSetting('autoTranslate', e.target.checked));
        this.autoDeleteHistory.addEventListener('change', (e) => this.updateSetting('autoDeleteHistory', e.target.checked));
        this.enableShortcuts.addEventListener('change', (e) => this.updateSetting('enableShortcuts', e.target.checked));
        this.enableAnalytics.addEventListener('change', (e) => this.updateSetting('enableAnalytics', e.target.checked));
        this.encryptStorage.addEventListener('change', (e) => this.toggleEncryption(e.target.checked));
        this.enableOffline.addEventListener('change', (e) => this.updateSetting('enableOffline', e.target.checked));
        this.translationContext.addEventListener('change', (e) => this.updateSetting('translationContext', e.target.value));
        this.clearCache.addEventListener('click', () => this.clearOfflineCache());
        this.exportAllData.addEventListener('click', () => this.exportAllDataHandler());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcut(e));
        
        // Close settings when clicking outside
        this.settingsPanel.addEventListener('click', (e) => {
            if (e.target === this.settingsPanel) {
                this.closeSettingsPanel();
            }
        });

        // History item click
        this.historyList.addEventListener('click', (e) => {
            const historyItem = e.target.closest('.history-item');
            if (historyItem) {
                this.useHistoryItem(historyItem);
            }
        });
    }

    setupGestureControls() {
        // Swipe gesture for mobile
        this.appContainer = document.querySelector('.app-container');
        
        this.appContainer.addEventListener('touchstart', (e) => {
            this.touchStartX = e.touches[0].clientX;
            this.touchStartY = e.touches[0].clientY;
        });

        this.appContainer.addEventListener('touchend', (e) => {
            if (!this.touchStartX || !this.touchStartY) return;

            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            
            const diffX = this.touchStartX - touchEndX;
            const diffY = this.touchStartY - touchEndY;

            // Only consider horizontal swipes with minimal vertical movement
            if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
                if (diffX > 0) {
                    // Swipe left - swap languages
                    this.swapLanguagesHandler();
                    this.showGestureHint('Languages swapped!');
                } else {
                    // Swipe right - could be used for other actions
                    this.showGestureHint('Swipe left to swap languages');
                }
            }
        });
    }

    showGestureHint(message) {
        // Create or update gesture hint
        let hint = document.querySelector('.gesture-hint');
        if (!hint) {
            hint = document.createElement('div');
            hint.className = 'gesture-hint';
            document.body.appendChild(hint);
        }
        
        hint.textContent = message;
        hint.style.display = 'block';
        
        setTimeout(() => {
            hint.style.display = 'none';
        }, 2000);
    }

    handleInput(e) {
        const text = e.target.value;
        this.sourceCharCount.textContent = text.length;
        
        // Clear existing timer
        clearTimeout(this.debounceTimer);
        
        // Set new timer for auto-translation
        if (this.settings.autoTranslate && text.length > 3) {
            this.debounceTimer = setTimeout(() => {
                this.translate();
            }, 1000);
        }
    }

    handleLanguageChange() {
        if (this.settings.autoTranslate && this.sourceText.value.trim().length > 3) {
            this.translate();
        }
    }

    async translate() {
        const text = this.sourceText.value.trim();
        if (!text) {
            this.showNotification('Please enter text to translate', 'warning');
            return;
        }

        const sourceLang = this.sourceLang.value;
        const targetLang = this.targetLang.value;

        if (sourceLang === targetLang && sourceLang !== 'auto') {
            this.showNotification('Source and target languages are the same', 'warning');
            return;
        }

        // Show loading state
        this.setLoadingState(true);

        try {
            let translation, confidence;
            
            // Check if offline mode is enabled and we have cached translation
            if (this.settings.enableOffline) {
                const offlineResult = await this.offlineManager.getCachedTranslation(text, sourceLang, targetLang);
                if (offlineResult) {
                    translation = offlineResult.translation;
                    confidence = offlineResult.confidence;
                }
            }

            // If no cached translation, check translation memory
            if (!translation) {
                translation = this.translationMemory.getCachedTranslation(text, sourceLang, targetLang);
                confidence = translation ? 95 : 0;
            }

            // If still no translation, try APIs
            if (!translation) {
                translation = await this.apiManager.makeTranslationRequest(text, sourceLang, targetLang);
                confidence = translation ? 85 : 0;
                
                if (!translation) {
                    // Use context-aware demo translation
                    translation = this.getContextAwareTranslation(text, sourceLang, targetLang);
                    confidence = 75;
                } else {
                    // Cache the translation for future use
                    this.translationMemory.cacheTranslation(text, sourceLang, targetLang, translation);
                    if (this.settings.enableOffline) {
                        this.offlineManager.cacheTranslation(text, sourceLang, targetLang, translation, confidence);
                    }
                }
            }

            this.translatedText.value = translation;
            this.translatedCharCount.textContent = translation.length;

            // Update quality indicator
            this.updateQualityIndicator(confidence);

            // Save to history and analytics
            this.saveToHistory(text, translation, sourceLang, targetLang);
            if (this.settings.enableAnalytics) {
                this.analytics.recordTranslation(text, translation, sourceLang, targetLang);
            }
            
            this.showNotification('Translation completed!', 'success');
        } catch (error) {
            console.error('Translation error:', error);
            this.showNotification('Translation failed. Using demo translation.', 'warning');
            
            const demoTranslation = this.getContextAwareTranslation(text, sourceLang, targetLang);
            if (demoTranslation) {
                this.translatedText.value = demoTranslation;
                this.translatedCharCount.textContent = demoTranslation.length;
                this.saveToHistory(text, demoTranslation, sourceLang, targetLang);
                this.updateQualityIndicator(70);
            }
        } finally {
            this.setLoadingState(false);
        }
    }

    getContextAwareTranslation(text, sourceLang, targetLang) {
        const context = this.settings.translationContext || 'general';
        const actualSourceLang = sourceLang === 'auto' ? 'en' : sourceLang;
        
        // Check if we have a context-specific translation
        if (this.contextTranslations[context] && 
            this.contextTranslations[context][actualSourceLang] &&
            this.contextTranslations[context][actualSourceLang][targetLang]) {
            return this.contextTranslations[context][actualSourceLang][targetLang];
        }
        
        // Fallback to general context
        if (this.contextTranslations.general[actualSourceLang] &&
            this.contextTranslations.general[actualSourceLang][targetLang]) {
            return this.contextTranslations.general[actualSourceLang][targetLang];
        }
        
        return `[${context} Translation: ${actualSourceLang} → ${targetLang}] ${text}`;
    }

    updateQualityIndicator(confidence) {
        const qualityElement = this.qualityIndicator.querySelector('.quality-badge');
        qualityElement.className = 'quality-badge ';
        
        if (confidence >= 90) {
            qualityElement.classList.add('quality-excellent');
            qualityElement.textContent = 'Excellent';
        } else if (confidence >= 75) {
            qualityElement.classList.add('quality-good');
            qualityElement.textContent = 'Good';
        } else if (confidence >= 60) {
            qualityElement.classList.add('quality-fair');
            qualityElement.textContent = 'Fair';
        } else {
            qualityElement.classList.add('quality-poor');
            qualityElement.textContent = 'Poor';
        }
    }

    setLoadingState(isLoading) {
        this.translateBtn.textContent = isLoading ? 'Translating...' : 'Translate →';
        this.translateBtn.disabled = isLoading;
        this.translateBtn.classList.toggle('loading', isLoading);
        
        const progressBar = this.progressFill.parentElement;
        if (isLoading) {
            progressBar.style.display = 'block';
            this.progressFill.classList.add('loading');
        } else {
            progressBar.style.display = 'none';
            this.progressFill.classList.remove('loading');
        }
    }

    saveToHistory(original, translated, sourceLang, targetLang) {
        const historyItem = {
            id: Date.now(),
            original,
            translated,
            sourceLang,
            targetLang,
            timestamp: new Date().toISOString(),
            context: this.settings.translationContext
        };

        this.history.unshift(historyItem);
        // Keep only last 50 items
        this.history = this.history.slice(0, 50);
        
        // Encrypt if enabled
        if (this.settings.encryptStorage) {
            const encrypted = this.privacyManager.encryptData(this.history);
            localStorage.setItem('translationHistory', encrypted);
        } else {
            localStorage.setItem('translationHistory', JSON.stringify(this.history));
        }
        
        this.renderHistory();
    }

    renderHistory() {
        if (this.history.length === 0) {
            this.historyList.innerHTML = '<div class="history-item">No translations yet. Enter text and click Translate to get started!</div>';
            return;
        }

        this.historyList.innerHTML = this.history.map(item => {
            const sourceClass = item.sourceLang.startsWith('zh') ? 'chinese-text' : 
                              item.sourceLang === 'bn' ? 'bengali-text' : '';
            const targetClass = item.targetLang.startsWith('zh') ? 'chinese-text' : 
                              item.targetLang === 'bn' ? 'bengali-text' : '';
            
            const date = new Date(item.timestamp).toLocaleDateString();
            const time = new Date(item.timestamp).toLocaleTimeString();
            
            return `
                <div class="history-item" data-id="${item.id}">
                    <div class="original ${sourceClass}">${item.original}</div>
                    <div class="translated ${targetClass}">${item.translated}</div>
                    <div class="meta">
                        <span>${this.supportedLanguages[item.sourceLang]} → ${this.supportedLanguages[item.targetLang]}</span>
                        <span>${date} ${time}</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    useHistoryItem(historyItem) {
        const id = parseInt(historyItem.dataset.id);
        const item = this.history.find(h => h.id === id);
        
        if (item) {
            this.sourceText.value = item.original;
            this.translatedText.value = item.translated;
            this.sourceLang.value = item.sourceLang;
            this.targetLang.value = item.targetLang;
            this.sourceCharCount.textContent = item.original.length;
            this.translatedCharCount.textContent = item.translated.length;
            
            this.showNotification('Translation loaded from history', 'info');
        }
    }

    clearText() {
        this.sourceText.value = '';
        this.translatedText.value = '';
        this.sourceCharCount.textContent = '0';
        this.translatedCharCount.textContent = '0';
    }

    copyToClipboard() {
        if (!this.translatedText.value) {
            this.showNotification('No text to copy', 'warning');
            return;
        }

        this.translatedText.select();
        document.execCommand('copy');
        
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(this.translatedText.value);
        }
        
        this.showNotification('Copied to clipboard!', 'success');
    }

    speakText(text, langCode) {
        if (!text) {
            this.showNotification('No text to speak', 'warning');
            return;
        }

        if ('speechSynthesis' in window) {
            speechSynthesis.cancel();

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = this.getSpeechLangCode(langCode);
            utterance.rate = 0.8;
            utterance.pitch = 1;
            utterance.volume = 1;

            utterance.onerror = (event) => {
                console.error('Speech synthesis error:', event);
                this.showNotification('Text-to-speech not available for this language', 'warning');
            };

            speechSynthesis.speak(utterance);
        } else {
            this.showNotification('Text-to-speech not supported in your browser', 'warning');
        }
    }

    getSpeechLangCode(langCode) {
        const speechLangMap = {
            'zh': 'zh-CN',
            'zh-CN': 'zh-CN',
            'zh-TW': 'zh-TW',
            'bn': 'bn-BD',
            'en': 'en-US',
            'fr': 'fr-FR',
            'es': 'es-ES',
            'de': 'de-DE',
            'it': 'it-IT',
            'ja': 'ja-JP',
            'ko': 'ko-KR',
            'hi': 'hi-IN',
            'ar': 'ar-SA'
        };
        
        return speechLangMap[langCode] || langCode;
    }

    toggleVoiceInput() {
        if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
            this.showNotification('Voice input not supported in your browser', 'warning');
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!this.recognition) {
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = this.getSpeechLangCode(this.sourceLang.value);

            this.recognition.onstart = () => {
                this.isListening = true;
                this.voiceInput.classList.add('voice-input-listening');
                this.showNotification('Listening...', 'info');
            };

            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                this.sourceText.value = transcript;
                this.sourceCharCount.textContent = transcript.length;
                this.translate();
            };

            this.recognition.onerror = (event) => {
                this.showNotification('Voice recognition error: ' + event.error, 'error');
                this.stopVoiceInput();
            };

            this.recognition.onend = () => {
                this.stopVoiceInput();
            };
        }

        if (this.isListening) {
            this.recognition.stop();
        } else {
            this.recognition.lang = this.getSpeechLangCode(this.sourceLang.value);
            this.recognition.start();
        }
    }

    stopVoiceInput() {
        this.isListening = false;
        this.voiceInput.classList.remove('voice-input-listening');
    }

    swapLanguagesHandler() {
        const sourceLangValue = this.sourceLang.value;
        const targetLangValue = this.targetLang.value;
        
        if (sourceLangValue !== 'auto') {
            this.sourceLang.value = targetLangValue;
            this.targetLang.value = sourceLangValue;
            
            const sourceTextValue = this.sourceText.value;
            this.sourceText.value = this.translatedText.value;
            this.translatedText.value = sourceTextValue;
            
            this.sourceCharCount.textContent = this.sourceText.value.length;
            this.translatedCharCount.textContent = this.translatedText.value.length;
            
            this.showNotification('Languages swapped!', 'success');
        } else {
            this.showNotification('Cannot swap when source is set to auto-detect', 'warning');
        }
    }

    autoDetectLanguage() {
        const text = this.sourceText.value.trim();
        if (!text) {
            this.showNotification('Please enter text to detect language', 'warning');
            return;
        }

        const detectedLang = this.detectInputLanguage(text);
        this.showNotification(`Detected language: ${this.supportedLanguages[detectedLang]}`, 'info');
        
        if (this.sourceLang.value === 'auto') {
            this.sourceLang.value = detectedLang;
        }
    }

    detectInputLanguage(text) {
        if (/[\u4e00-\u9fff]/.test(text)) return 'zh';
        if (/[\u0980-\u09FF]/.test(text)) return 'bn';
        if (/[áéíóúñ]/.test(text) && text.match(/[a-z]/i)) return 'es';
        if (/[àâäéèêëîïôöùûüÿç]/.test(text) && text.match(/[a-z]/i)) return 'fr';
        if (/[äöüß]/.test(text) && text.match(/[a-z]/i)) return 'de';
        
        return 'en';
    }

    handleKeyboardShortcut(e) {
        if (!this.settings.enableShortcuts) return;

        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'Enter':
                    e.preventDefault();
                    this.translate();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    this.swapLanguagesHandler();
                    break;
                case 'Delete':
                    e.preventDefault();
                    this.clearText();
                    break;
                case 's':
                    e.preventDefault();
                    this.openSettings();
                    break;
            }
        }
    }

    openSettings() {
        this.updateCacheSize();
        this.updateAnalyticsDisplay();
        this.settingsPanel.style.display = 'flex';
    }

    closeSettingsPanel() {
        this.settingsPanel.style.display = 'none';
    }

    updateSetting(key, value) {
        this.settings[key] = value;
        localStorage.setItem('appSettings', JSON.stringify(this.settings));
        
        if (key === 'autoDeleteHistory' && value) {
            this.cleanOldHistory();
        }
        
        if (key === 'enableAnalytics' && value) {
            this.updateAnalyticsDisplay();
        }
    }

    toggleEncryption(enabled) {
        this.settings.encryptStorage = enabled;
        localStorage.setItem('appSettings', JSON.stringify(this.settings));
        
        if (enabled) {
            // Encrypt existing data
            const encryptedHistory = this.privacyManager.encryptData(this.history);
            localStorage.setItem('translationHistory', encryptedHistory);
            
            const encryptedMemory = this.privacyManager.encryptData(this.translationMemory.memory);
            localStorage.setItem('translationMemory', encryptedMemory);
            
            this.showNotification('Data encryption enabled', 'success');
        } else {
            // Decrypt data
            this.history = this.privacyManager.decryptData(localStorage.getItem('translationHistory')) || [];
            this.translationMemory.memory = this.privacyManager.decryptData(localStorage.getItem('translationMemory')) || {};
            
            localStorage.setItem('translationHistory', JSON.stringify(this.history));
            localStorage.setItem('translationMemory', JSON.stringify(this.translationMemory.memory));
            
            this.showNotification('Data encryption disabled', 'info');
        }
    }

    loadSettings() {
        this.autoTranslate.checked = this.settings.autoTranslate;
        this.autoDeleteHistory.checked = this.settings.autoDeleteHistory;
        this.enableShortcuts.checked = this.settings.enableShortcuts;
        this.enableAnalytics.checked = this.settings.enableAnalytics;
        this.encryptStorage.checked = this.settings.encryptStorage;
        this.enableOffline.checked = this.settings.enableOffline;
        this.translationContext.value = this.settings.translationContext;
        
        if (this.settings.autoDeleteHistory) {
            this.cleanOldHistory();
        }
        
        // Load encrypted data if encryption is enabled
        if (this.settings.encryptStorage) {
            this.history = this.privacyManager.decryptData(localStorage.getItem('translationHistory')) || [];
            this.translationMemory.memory = this.privacyManager.decryptData(localStorage.getItem('translationMemory')) || {};
        }
    }

    cleanOldHistory() {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        
        this.history = this.history.filter(item => {
            const itemDate = new Date(item.timestamp);
            return itemDate > thirtyDaysAgo;
        });
        
        localStorage.setItem('translationHistory', JSON.stringify(this.history));
        this.renderHistory();
    }

    updateCacheSize() {
        if (this.settings.enableOffline) {
            const size = this.offlineManager.getCacheSize();
            this.cacheSize.textContent = `${(size / 1024).toFixed(2)} KB`;
        } else {
            this.cacheSize.textContent = 'Offline mode disabled';
        }
    }

    clearOfflineCache() {
        this.offlineManager.clearCache();
        this.updateCacheSize();
        this.showNotification('Offline cache cleared', 'success');
    }

    updateAnalyticsDisplay() {
        if (!this.settings.enableAnalytics) {
            this.analyticsStats.innerHTML = '<div>Analytics disabled</div>';
            return;
        }

        const stats = this.analytics.getStats();
        this.analyticsStats.innerHTML = `
            <div>Total Translations: ${stats.totalTranslations}</div>
            <div>Characters Translated: ${stats.charactersTranslated}</div>
            <div>Most Used Pair: ${stats.mostUsedPair || 'N/A'}</div>
            <div>Busiest Hour: ${stats.busiestHour !== null ? `${stats.busiestHour}:00` : 'N/A'}</div>
        `;
    }

    exportHistory() {
        const data = {
            history: this.history,
            exportedAt: new Date().toISOString(),
            version: '1.0'
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `translation-history-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        this.showNotification('History exported successfully!', 'success');
    }

    exportAllDataHandler() {
        const data = {
            history: this.history,
            translationMemory: this.translationMemory.memory,
            analytics: this.analytics.stats,
            settings: this.settings,
            exportedAt: new Date().toISOString(),
            version: '1.0'
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `translate-app-backup-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        this.showNotification('All data exported successfully!', 'success');
    }

    clearAllHistory() {
        if (confirm('Are you sure you want to clear all translation history?')) {
            this.history = [];
            localStorage.setItem('translationHistory', JSON.stringify(this.history));
            this.renderHistory();
            this.showNotification('History cleared', 'success');
        }
    }

    showNotification(message, type = 'info') {
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Supporting Classes
class APIManager {
    constructor() {
        this.rateLimit = 1000;
        this.lastRequest = 0;
        this.retryCount = 3;
    }

    async makeTranslationRequest(text, sourceLang, targetLang) {
        // Rate limiting
        const now = Date.now();
        if (now - this.lastRequest < this.rateLimit) {
            await new Promise(resolve => 
                setTimeout(resolve, this.rateLimit - (now - this.lastRequest))
            );
        }

        for (let i = 0; i < this.retryCount; i++) {
            try {
                const translation = await this.callTranslateAPI(text, sourceLang, targetLang);
                if (translation) {
                    this.lastRequest = Date.now();
                    return translation;
                }
            } catch (error) {
                if (i === this.retryCount - 1) throw error;
                await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
            }
        }
        return null;
    }

    async callTranslateAPI(text, sourceLang, targetLang) {
        try {
            const response = await fetch('https://libretranslate.com/translate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    q: text,
                    source: sourceLang === 'auto' ? '' : sourceLang,
                    target: targetLang,
                    format: 'text'
                })
            });

            if (!response.ok) {
                throw new Error(`LibreTranslate API error: ${response.status}`);
            }

            const data = await response.json();
            return data.translatedText;
        } catch (error) {
            console.error('Primary API failed:', error);
            return await this.callBackupTranslateAPI(text, sourceLang, targetLang);
        }
    }

    async callBackupTranslateAPI(text, sourceLang, targetLang) {
        try {
            const response = await fetch(
                `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang === 'auto' ? 'en' : sourceLang}|${targetLang}`
            );

            if (!response.ok) {
                throw new Error(`MyMemory API error: ${response.status}`);
            }

            const data = await response.json();
            return data.responseData.translatedText;
        } catch (error) {
            console.error('Backup API failed:', error);
            return null;
        }
    }
}

class TranslationMemory {
    constructor() {
        this.memory = JSON.parse(localStorage.getItem('translationMemory')) || {};
    }

    getCachedTranslation(text, sourceLang, targetLang) {
        const key = this.createCacheKey(text, sourceLang, targetLang);
        const cached = this.memory[key];
        
        if (cached && Date.now() - cached.timestamp < 7 * 24 * 60 * 60 * 1000) { // 7 days
            return cached.translation;
        }
        return null;
    }

    cacheTranslation(text, sourceLang, targetLang, translation) {
        const key = this.createCacheKey(text, sourceLang, targetLang);
        this.memory[key] = {
            translation: translation,
            timestamp: Date.now()
        };
        localStorage.setItem('translationMemory', JSON.stringify(this.memory));
    }

    createCacheKey(text, sourceLang, targetLang) {
        return `${sourceLang}-${targetLang}-${text.toLowerCase().trim()}`;
    }
}

class Analytics {
    constructor() {
        this.stats = JSON.parse(localStorage.getItem('translationStats')) || {
            totalTranslations: 0,
            charactersTranslated: 0,
            favoriteLanguagePairs: {},
            usageByHour: Array(24).fill(0),
            commonPhrases: {}
        };
    }

    recordTranslation(text, translation, sourceLang, targetLang) {
        this.stats.totalTranslations++;
        this.stats.charactersTranslated += text.length;
        
        const pair = `${sourceLang}-${targetLang}`;
        this.stats.favoriteLanguagePairs[pair] = (this.stats.favoriteLanguagePairs[pair] || 0) + 1;
        
        const hour = new Date().getHours();
        this.stats.usageByHour[hour] = (this.stats.usageByHour[hour] || 0) + 1;

        localStorage.setItem('translationStats', JSON.stringify(this.stats));
    }

    getStats() {
        let mostUsedPair = null;
        let maxCount = 0;
        
        for (const [pair, count] of Object.entries(this.stats.favoriteLanguagePairs)) {
            if (count > maxCount) {
                mostUsedPair = pair;
                maxCount = count;
            }
        }
        
        let busiestHour = null;
        let maxHourCount = 0;
        
        this.stats.usageByHour.forEach((count, hour) => {
            if (count > maxHourCount) {
                busiestHour = hour;
                maxHourCount = count;
            }
        });
        
        return {
            totalTranslations: this.stats.totalTranslations,
            charactersTranslated: this.stats.charactersTranslated,
            mostUsedPair: mostUsedPair,
            busiestHour: busiestHour
        };
    }
}

class PrivacyManager {
    constructor() {
        this.encryptionKey = 'translate-app-secret-key'; // In a real app, this would be user-provided
    }

    encryptData(data) {
        try {
            const jsonString = JSON.stringify(data);
            // Simple XOR encryption for demonstration
            // In production, use a proper encryption library like Web Crypto API
            let encrypted = '';
            for (let i = 0; i < jsonString.length; i++) {
                encrypted += String.fromCharCode(jsonString.charCodeAt(i) ^ this.encryptionKey.charCodeAt(i % this.encryptionKey.length));
            }
            return btoa(encrypted);
        } catch (error) {
            console.error('Encryption error:', error);
            return null;
        }
    }

    decryptData(encryptedData) {
        if (!encryptedData) return null;
        
        try {
            const decoded = atob(encryptedData);
            let decrypted = '';
            for (let i = 0; i < decoded.length; i++) {
                decrypted += String.fromCharCode(decoded.charCodeAt(i) ^ this.encryptionKey.charCodeAt(i % this.encryptionKey.length));
            }
            return JSON.parse(decrypted);
        } catch (error) {
            console.error('Decryption error:', error);
            return null;
        }
    }
}

class OfflineManager {
    constructor() {
        this.dbName = 'TranslateAppDB';
        this.dbVersion = 1;
        this.db = null;
    }

    async init() {
        return new Promise((resolve, reject) => {
            if (!window.indexedDB) {
                console.warn('IndexedDB not supported');
                resolve(false);
                return;
            }

            const request = indexedDB.open(this.dbName, this.dbVersion);

            request.onerror = () => {
                console.error('IndexedDB error:', request.error);
                resolve(false);
            };

            request.onsuccess = () => {
                this.db = request.result;
                resolve(true);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains('translations')) {
                    const store = db.createObjectStore('translations', { keyPath: 'id', autoIncrement: true });
                    store.createIndex('source_target_text', ['sourceLang', 'targetLang', 'text'], { unique: true });
                    store.createIndex('timestamp', 'timestamp', { unique: false });
                }
            };
        });
    }

    async cacheTranslation(text, sourceLang, targetLang, translation, confidence) {
        if (!this.db) return;

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['translations'], 'readwrite');
            const store = transaction.objectStore('translations');
            
            const translationData = {
                text: text,
                sourceLang: sourceLang,
                targetLang: targetLang,
                translation: translation,
                confidence: confidence,
                timestamp: Date.now()
            };

            const request = store.add(translationData);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async getCachedTranslation(text, sourceLang, targetLang) {
        if (!this.db) return null;

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['translations'], 'readonly');
            const store = transaction.objectStore('translations');
            const index = store.index('source_target_text');
            
            const request = index.get([sourceLang, targetLang, text]);

            request.onsuccess = () => {
                const result = request.result;
                if (result && Date.now() - result.timestamp < 7 * 24 * 60 * 60 * 1000) { // 7 days
                    resolve({
                        translation: result.translation,
                        confidence: result.confidence
                    });
                } else {
                    resolve(null);
                }
            };

            request.onerror = () => {
                console.error('Error retrieving cached translation:', request.error);
                resolve(null);
            };
        });
    }

    getCacheSize() {
        // Simple approximation - in a real app, you'd calculate actual storage usage
        return Object.keys(localStorage).reduce((size, key) => {
            return size + localStorage.getItem(key).length;
        }, 0);
    }

    async clearCache() {
        if (!this.db) return;

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['translations'], 'readwrite');
            const store = transaction.objectStore('translations');
            const request = store.clear();

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TranslateApp();
});