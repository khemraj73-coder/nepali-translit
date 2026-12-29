# nepali-translit

**खेमराज भट्टराईद्वारा निर्मित तथा सञ्चालित**

Roman Nepali लाई देवनागरी नेपालीमा रूपान्तरण गर्ने हलुका Python पुस्तकालय।

> **०.१.० पूर्वावलोकन संस्करण:** स्वचालित CI परीक्षण सफल छन्। सञ्चालकले नेपाली भाषाका जानकारबाट समीक्षा तथा वास्तविक Desktop मा GUI परीक्षण सम्पन्न भएको पुष्टि गर्नुभएको छ। वेब डेमो GitHub Pages मा प्रकाशित छ र स्वचालित Chromium परीक्षण सफल भएको छ। व्यक्तिगत शब्द छनोट सोही उपकरणको ब्राउजरमा सुरक्षित हुन्छ। प्रत्येक भाषिक उदाहरणको छुट्टाछुट्टै प्रमाणीकरण भने अझै बाँकी छ। यो स्थिर १.० संस्करण होइन।

## एप (सबै प्लेटफर्म)

[पछिल्लो release](https://github.com/khemraj73-coder/nepali-translit/releases/latest) बाट डाउनलोड गर्नुहोस्:
Windows (`.exe` installer / `.zip`), macOS (`.dmg` / `.zip`, unsigned: right-click → Open),
Linux (`.AppImage` / `.deb`), Android (`.apk`) र iOS (unsigned `.ipa`, आफैं sign गर्नुपर्छ)।
[वेब एप](https://khemraj73-coder.github.io/nepali-translit/) install गर्न मिल्छ र अफलाइनमा पनि चल्छ।
सबै एप तपाईंकै उपकरणमा चल्छन्: खाता वा tracking छैन। — KRB · खेमराज भट्टराई

## स्थापना

यो पुस्तकालय अझै PyPI मा प्रकाशित भएको छैन। अहिले GitHub बाट सीधै स्थापना गर्नुहोस्:

    pip install git+https://github.com/khemraj73-coder/nepali-translit.git

## प्रयोग

    from nepali_translit import translit
    print(translit("ma ghar jaanchu"))
    # म घर जान्छु

## विशेषता
- Python 3.10+ र runtime dependency छैन
- Strict तथा lenient मोड
- आफ्नै शब्दकोश थप्न सकिने
- CLI र वैकल्पिक GUI
- GitHub Pages मा उपलब्ध वेब डेमो र उपकरणमै सुरक्षित हुने व्यक्तिगत शब्दकोश

## वेब डेमो

[नेपाली ट्रान्सलिट प्रयोग गर्नुहोस्](https://khemraj73-coder.github.io/nepali-translit/)

## व्यक्तिगत शब्दकोश

वेब डेमोमा वैकल्पिक हिज्जे छानेपछि त्यो सोही उपकरणको ब्राउजरमा सुरक्षित हुन्छ र पृष्ठ पुनः खोल्दा पनि कायम रहन्छ। अर्को उपकरणमा स्वतः सिङ्क हुँदैन। `Reset saved words` थिचेर सुरक्षित छनोट हटाउन सकिन्छ।

## भाषिक सीमा

Roman Nepali लेखनका नियम सबैमा समान छैनन्। `ma` जस्ता सन्दर्भअनुसार अर्थ बदलिने छोटा शब्दहरू अझै सीमितता हुन्। सर्वनाम `म` लाई गलत रूपमा `मा` नबनाइयोस् भनेर एउटै विश्वव्यापी रूपान्तरण गरिएको छैन। विस्तृत जानकारीका लागि [भाषिक नियम](docs/LINGUISTIC_RULES.md), [परीक्षण सूची](docs/TEST_CASES.md) र [म्यानुअल QA अभिलेख](docs/MANUAL_QA_ATTESTATION.md) हेर्नुहोस्।

## परियोजना निरन्तरता

अर्को AI coding session मा परियोजना निरन्तरता दिन पूर्ण निर्देशन [`prompts/MASTER_PROJECT_PROMPT.md`](prompts/MASTER_PROJECT_PROMPT.md) मा सुरक्षित छ। नयाँ session सुरु गर्दा [`prompts/continue.md`](prompts/continue.md) प्रयोग गर्नुहोस्।

## सम्पर्क
Khemraj Bhattarai — Khemraj73@gmail.com

© 2026 Khemraj Bhattarai
