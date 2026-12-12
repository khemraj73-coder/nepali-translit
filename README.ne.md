# nepali-translit

**खेमराज भट्टराई द्वारा निर्मित र सञ्चालित**

Roman Nepali लाई देवनागरी नेपालीमा रूपान्तरण गर्ने हलुका Python पुस्तकालय।

> **०.१.० पूर्वावलोकन संस्करण:** मुख्य स्वचालित परीक्षण सफल छन्, तर भाषिक उदाहरणहरू नेपाली भाषाका जानकारबाट प्रमाणीकरण हुन बाँकी छन्। यो स्थिर १.० संस्करण होइन।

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

## परियोजना निरन्तरता

अर्को AI coding session मा परियोजना निरन्तरता दिन पूर्ण निर्देशन [`prompts/MASTER_PROJECT_PROMPT.md`](prompts/MASTER_PROJECT_PROMPT.md) मा सुरक्षित छ। नयाँ session सुरु गर्दा [`prompts/continue.md`](prompts/continue.md) प्रयोग गर्नुहोस्।

## सम्पर्क
Khemraj Bhattarai — Khemraj73@gmail.com

© 2026 Khemraj Bhattarai
