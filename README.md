🌐 Translate App
A modern, feature-rich translation application built with vanilla JavaScript, HTML, and CSS. Supports multiple languages with advanced features like voice input, gesture controls, offline capability, and privacy-focused encryption.

https://img.shields.io/badge/Version-1.0.0-blue.svg
https://img.shields.io/badge/License-MIT-green.svg

✨ Features
🎯 Core Features
Multi-language Translation: Support for 15+ languages including English, Chinese, Bengali, Spanish, French, and more

Real-time Translation: Auto-translate as you type with configurable delay

Language Detection: Automatic detection of input language

Text-to-Speech: Listen to translations in native pronunciation

Copy to Clipboard: One-click copy of translated text

📱 User Experience
Responsive Design: Perfect on both desktop and mobile devices

Side-by-Side Layout: Desktop-optimized interface with input and output panels

Gesture Controls: Swipe to swap languages on mobile devices

Keyboard Shortcuts: Quick actions with keyboard shortcuts

Quality Indicators: Visual feedback on translation accuracy

🔧 Advanced Features
Voice Input: Speak instead of type using Web Speech API

Translation Memory: Smart caching of frequent translations

Context-Aware Translation: Different styles (formal, informal, technical, general)

Offline Capability: Works without internet connection using cached translations

Privacy Encryption: Optional local data encryption

Export Functionality: Export translation history and app data

⚙️ Smart Features
Auto-translate: Configurable automatic translation while typing

Language Swap: Quick swap between source and target languages

History Management: Browse and reuse previous translations

Analytics: Usage statistics and insights

Customizable Settings: Extensive customization options

🚀 Quick Start
Prerequisites
Modern web browser with JavaScript enabled

Internet connection (for initial API translations)

Microphone permission (for voice input)

Installation
Download the project files:

bash
git clone https://github.com/yourusername/translate-app.git
cd translate-app
Open the application:

Simply open index.html in your web browser, or

Serve with a local web server:

bash

# Using Python

python -m http.server 8000

# Using Node.js

npx http-server

# Using PHP

php -S localhost:8000
Access the app:
Open http://localhost:8000 in your browser

🛠 Technologies Used
Frontend: HTML5, CSS3, Vanilla JavaScript

APIs: LibreTranslate, MyMemory Translation API

Storage: LocalStorage, IndexedDB (for offline)

Speech: Web Speech API (voice input & text-to-speech)

Fonts: Google Fonts (Inter, Noto Sans SC, Noto Sans Bengali)

📖 Usage Guide
Basic Translation
Enter text in the left panel ("Translateable")

Select source language or use "Detect Language"

Choose target language in the right panel

Click "Translate" or press Ctrl+Enter

Voice Input
Click the 🎤 microphone button

Allow microphone permissions when prompted

Speak your text - it will automatically appear and translate

Mobile Gestures
Swipe left on the translation area to swap languages

Swipe right to see gesture hints

Keyboard Shortcuts
Ctrl+Enter - Translate text

Ctrl+ArrowLeft - Swap languages

Ctrl+Delete - Clear text

Ctrl+S - Open settings

Exporting Data
Open Settings (⚙️ button)

Click "Export All Data"

Download your translation history and preferences

⚙️ Configuration
Settings Panel
Access comprehensive settings through the ⚙️ button:

Translation Settings:

Auto-translate on/off

Translation style (General, Formal, Informal, Technical)

Keyboard shortcuts enable/disable

Privacy & Data:

Auto-delete history (30 days)

Data encryption

Analytics collection

Offline Mode:

Enable/disable offline cache

Clear cache

View cache size

🔌 API Integration
The app uses multiple translation APIs with fallback support:

Primary API: LibreTranslate
Free and open-source

Supports all major languages

Good for general translations

Backup API: MyMemory Translation API
Fallback when primary API fails

Extensive language support

Rate-limited free tier

Demo Mode
When APIs are unavailable, the app uses built-in demo translations for common phrases.

🏗 Project Structure
text
translate-app/
├── index.html # Main application file
├── styles.css # All styling and responsive design
├── script.js # Application logic and features
└── README.md # This file
Code Architecture
The application follows a modular class-based architecture:

TranslateApp - Main application controller

APIManager - Handles translation API calls

TranslationMemory - Manages cached translations

Analytics - Tracks usage statistics

PrivacyManager - Handles data encryption

OfflineManager - Manages offline storage

🌍 Supported Languages
✅ English

✅ Chinese (Simplified & Traditional)

✅ Bengali

✅ Spanish

✅ French

✅ German

✅ Italian

✅ Hindi

✅ Arabic

✅ Japanese

✅ Korean

✅ Russian

✅ Portuguese

🔒 Privacy & Security
Local Processing: All translations happen client-side when possible

Optional Encryption: Encrypt local data for added security

No Data Selling: We don't collect or sell your translation data

Auto-cleanup: Automatic deletion of old history

Transparent Analytics: Optional usage analytics with clear insights

🚀 Performance
Fast Response: Debounced auto-translation prevents excessive API calls

Smart Caching: Translation memory reduces duplicate API requests

Offline First: Works without internet using cached translations

Progressive Loading: Features load as needed for better initial performance

🤝 Contributing
We welcome contributions! Please feel free to submit pull requests or open issues for bugs and feature requests.

Development Setup
Fork the repository

Create a feature branch: git checkout -b feature/amazing-feature

Commit changes: git commit -m 'Add amazing feature'

Push to branch: git push origin feature/amazing-feature

Open a Pull Request

Areas for Contribution
Additional language support

Improved UI/UX designs

New translation APIs

Enhanced offline capabilities

Browser extension version

Mobile app versions

📝 License
This project is licensed under the MIT License - see the LICENSE file for details.

🐛 Troubleshooting
Common Issues
Voice Input Not Working:

Ensure microphone permissions are granted

Check browser support for Web Speech API

Try in Chrome or Edge for best compatibility

Translation Failing:

Check internet connection

APIs might be temporarily unavailable

App will use demo translations as fallback

Offline Mode Not Working:

Enable offline mode in settings

Ensure IndexedDB is supported by your browser

Clear cache and retry

Browser Compatibility
✅ Chrome 80+

✅ Firefox 75+

✅ Safari 13+

✅ Edge 80+

📞 Support
If you encounter any issues or have questions:

Check the Troubleshooting section above

Open an Issue on GitHub with details about the problem

Include browser version, steps to reproduce, and error messages

🔮 Roadmap
Planned Features
PWA (Progressive Web App) support

Browser extension

Additional translation APIs

Phrasebook feature

Collaborative translations

Advanced grammar checking

Document translation

Real-time conversation mode

Version History
v1.0.0 - Initial release with core features

v1.1.0 - Added voice input and gesture controls

v1.2.0 - Enhanced offline capability and privacy features

🙏 Acknowledgments
LibreTranslate for providing free translation API

MyMemory for backup translation service

Google Fonts for beautiful typography

Web Speech API for voice capabilities

Contributors and testers who helped improve the app

Made with ❤️ for the global community

Breaking language barriers, one translation at a time
