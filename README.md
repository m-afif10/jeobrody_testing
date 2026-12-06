# jeoBROdey 3.9 — Studio repair and question expansion

## Installation
Extract the full ZIP into the existing repository and commit. Or replace the six files in the 3.9 upgrade ZIP when upgrading directly from 3.8. The upgrade **includes questions.json**. The game supports Arabic and English, with no external backend. Refresh the page after deployment. Do not delete local storage unless you want to remove preferences and saved progress.

## Changes
- The normal and revealed studio columns use a contrast-adjusted primary theme color. The accent color remains on decorative trims. Timer warning and expiration lighting retain their yellow/red colors.
- The flattened elliptical top trim is replaced by a rounded architectural frame with two metallic strips and visible thickness.
- 50 new complete categories, each with 12 questions (four at each of 200/400/600 points). 600 new bilingual questions: 480 text, 60 original SVG puzzles, 60 original synthesized MP3 listening challenges. All original 36 categories and 444 questions are preserved as JSON data, including their media and IDs. Total: 86 categories, 1,044 questions.
- The four new text puzzle categories are included in the Challenges filter. The visual and audio categories appear in the corresponding media filters.

## Verification and limitations
All JavaScript passed syntax checks; the question bank passed the game validator (no errors; repeated media prompt warnings are expected). Each new category can supply six distinct board questions. All 60 new SVG files parsed and all 60 new MP3 clips decoded; representative media from each new media category loaded in Chromium. 46 prior regression checks and 30 targeted checks passed. Live GitHub deployment, Safari, physical device tests, offline caching, and listening quality were not independently tested. Factual questions were authored and reviewed, with selected facts checked against references; not every answer has been independently sourced or audited. This is a partial expansion toward the requested 600 additional categories, not a claim that all 600 categories have been created.

## Selected factual references
- NASA JPL NEO missions: https://cneos.jpl.nasa.gov/missions/
- NASA OSIRIS-REx: https://science.nasa.gov/mission/osiris-rex/
- FIDE chess rules: https://handbook.fide.com/chapter/e012023
- Smithsonian wandering albatross: https://ocean.si.edu/ocean-life/seabirds/wandering-albatross
- USGS highest North American mountain context: https://www.usgs.gov/publications/anomalously-high-relief-denali-alaska-caused-tectonic-lithologic-and-climatic-drivers

## New categories
- Physics Lab / مختبر الفيزياء
- Chemical World / عالم الكيمياء
- Inside the Cell / داخل الخلية
- Weather Watch / أحوال الطقس
- Rocks & Minerals / الصخور والمعادن
- Under the Sea / تحت البحر
- Bird World / عالم الطيور
- Plant Lab / مختبر النباتات
- Computer Fundamentals / أساسيات الحاسب
- Digital Safety / السلامة الرقمية
- Engineering Ideas / أفكار هندسية
- Circuit Club / نادي الدوائر الكهربائية
- Kitchen Science / علوم المطبخ
- Chess Club / نادي الشطرنج
- Board Game Rules / قواعد ألعاب الطاولة
- Classic Books / كتب كلاسيكية
- Art Studio / استوديو الفن
- Musical Instruments / الآلات الموسيقية
- Music Theory / نظرية الموسيقى
- Architecture / العمارة
- Space Missions / المهمات الفضائية
- Rivers & Lakes / الأنهار والبحيرات
- Mountains & Deserts / الجبال والصحارى
- Island World / عالم الجزر
- Ancient Civilizations / الحضارات القديمة
- Transport & Travel / وسائل النقل
- Time & Calendar / الوقت والتقويم
- Capital Challenge / تحدي العواصم
- World Currencies / عملات العالم
- Insect World / عالم الحشرات
- French Corner / الركن الفرنسي
- Spanish Corner / الركن الإسباني
- Arabic Vocabulary / كنوز اللغة العربية
- English Wordcraft / مهارات الكلمات الإنجليزية
- Sports Rules / قواعد الرياضة
- International Organizations / المنظمات الدولية
- Logic Detective / المحقق المنطقي
- Mental Math Arena / ساحة الحساب الذهني
- Code Trace / تتبع الشفرة
- Number Sequences / المتتاليات العددية
- Shape Inventory / جرد الأشكال
- Rotation Lab / مختبر الدوران
- Symbol Math / حساب الرموز
- Grid Explorer / مستكشف الشبكة
- Odd Tile Out / الشكل المختلف
- Pitch Detective / محقق طبقات الصوت
- Rhythm Counter / عداد الإيقاع
- Morse Listening / استماع شيفرة مورس
- Melody Match / مطابقة اللحن
- Sound Signal Detective / محقق الإشارات الصوتية
