// ─── Blog Tags & Posts ─────────────────────────────────────────────────────────

/**
 * Predefined tag set for blog posts.
 */
export const BLOG_TAGS = [
  'study-tips',
  'culture',
  'grammar',
  'jlpt',
  'nepali-japanese',
  'vocabulary',
  'kanji',
  'conversation',
];

/**
 * @typedef {Object} BlogPost
 * @property {string} id - Unique identifier (kebab-case slug)
 * @property {{ ne: string, en: string }} title - Bilingual title (max 100 chars each)
 * @property {{ ne: string, en: string }} summary - Bilingual summary (max 300 chars each)
 * @property {{ ne: string, en: string }} body - Bilingual body (paragraphs separated by \n)
 * @property {string} author - Author name
 * @property {string} publishedDate - ISO 8601 date string (YYYY-MM-DD)
 * @property {string[]} tags - 1–5 tags from BLOG_TAGS
 */

/** @type {BlogPost[]} */
export const BLOG_POSTS = [
  {
    id: 'jlpt-n5-preparation-guide',
    title: {
      ne: 'JLPT N5 परीक्षाको तयारी कसरी गर्ने',
      en: 'How to Prepare for the JLPT N5 Exam',
    },
    summary: {
      ne: 'JLPT N5 परीक्षाको लागि प्रभावकारी तयारी रणनीति र अध्ययन योजना बनाउने तरिकाहरू सिक्नुहोस्।',
      en: 'Learn effective preparation strategies and how to build a study plan for the JLPT N5 exam.',
    },
    body: {
      ne: 'JLPT N5 जापानी भाषा दक्षता परीक्षाको सबैभन्दा पहिलो तह हो। यो परीक्षामा हिरागाना, काताकाना, आधारभूत कान्जी र सरल व्याकरण समावेश हुन्छ।\nतयारी सुरु गर्नुअघि, परीक्षाको ढाँचा बुझ्नुहोस्। N5 मा तीन खण्ड हुन्छन्: शब्दावली, व्याकरण/पठन, र सुनाइ।\nदैनिक अभ्यासको लागि कम्तिमा ३० मिनेट छुट्याउनुहोस्। फ्ल्यासकार्ड प्रयोग गरेर शब्दावली सिक्नुहोस् र SRS विधि अपनाउनुहोस्।\nमक परीक्षा दिनुहोस् र आफ्नो कमजोर क्षेत्रहरू पहिचान गर्नुहोस्। नियमित अभ्यासले सफलता ल्याउँछ।',
      en: 'JLPT N5 is the first level of the Japanese Language Proficiency Test. It covers hiragana, katakana, basic kanji, and simple grammar structures.\nBefore starting preparation, understand the exam format. N5 has three sections: vocabulary, grammar/reading, and listening.\nAllocate at least 30 minutes daily for practice. Use flashcards to learn vocabulary and adopt the SRS method for retention.\nTake mock exams regularly and identify your weak areas. Consistent practice leads to success.',
    },
    author: 'Suresh Adhikari',
    publishedDate: '2025-01-15',
    tags: ['jlpt', 'study-tips'],
  },
  {
    id: 'nepali-japanese-sentence-structure',
    title: {
      ne: 'नेपाली र जापानी वाक्य संरचनाको तुलना',
      en: 'Comparing Nepali and Japanese Sentence Structure',
    },
    summary: {
      ne: 'नेपाली र जापानी भाषाको वाक्य संरचनामा रहेका समानता र भिन्नताहरू बुझ्नुहोस्।',
      en: 'Understand the similarities and differences in sentence structure between Nepali and Japanese.',
    },
    body: {
      ne: 'नेपाली र जापानी दुवै SOV (कर्ता-कर्म-क्रिया) भाषाहरू हुन्। यसले नेपाली भाषीहरूलाई जापानी वाक्य संरचना बुझ्न सजिलो बनाउँछ।\nउदाहरणका लागि, "म भात खान्छु" जापानीमा "私はご飯を食べます" हुन्छ। दुवैमा क्रिया अन्त्यमा आउँछ।\nतर जापानीमा विशेषण संज्ञाअघि आउँछ र कारक चिन्ह (は, を, に) को प्रयोग नेपालीको विभक्तिसँग मिल्दोजुल्दो छ।\nयी समानताहरू बुझेर तपाईं जापानी व्याकरण छिटो सिक्न सक्नुहुन्छ।',
      en: 'Both Nepali and Japanese are SOV (Subject-Object-Verb) languages. This makes it easier for Nepali speakers to grasp Japanese sentence structure.\nFor example, "I eat rice" in Nepali is "म भात खान्छु" and in Japanese is "私はご飯を食べます". In both, the verb comes at the end.\nHowever, in Japanese, adjectives come before nouns and particle markers (は, を, に) function similarly to Nepali case markers (vibhakti).\nUnderstanding these similarities can help you learn Japanese grammar more quickly.',
    },
    author: 'Anita Sharma',
    publishedDate: '2025-02-10',
    tags: ['nepali-japanese', 'grammar'],
  },
  {
    id: 'japanese-culture-tips-for-nepali-students',
    title: {
      ne: 'नेपाली विद्यार्थीहरूका लागि जापानी संस्कृति बुझ्ने सुझावहरू',
      en: 'Tips for Nepali Students to Understand Japanese Culture',
    },
    summary: {
      ne: 'जापानमा बस्दा वा अध्ययन गर्दा जान्नुपर्ने सांस्कृतिक कुराहरू र शिष्टाचारका बारेमा जान्नुहोस्।',
      en: 'Learn about cultural norms and etiquette you should know when living or studying in Japan.',
    },
    body: {
      ne: 'जापानी संस्कृतिमा शिष्टाचार र सम्मानको ठूलो महत्त्व छ। "केइगो" (敬語) वा सम्मानजनक भाषा दैनिक जीवनमा प्रयोग हुन्छ।\nजापानमा समयमा पुग्नु अत्यन्त महत्त्वपूर्ण छ। ५ मिनेट अगाडि पुग्नु राम्रो मानिन्छ।\nखाना खाँदा "いただきます" (इतादाकिमासु) भन्नुहोस् र सकिएपछि "ごちそうさまでした" (गोचिसोउसामादेशिता) भन्नुहोस्।\nनेपाली विद्यार्थीहरूले "ओमोतेनाशी" (おもてなし) अर्थात् पाहुनासत्कारको भावना बुझ्नु जरुरी छ। यो नेपाली "अतिथि देवो भव" सँग मिल्दोजुल्दो छ।',
      en: 'Japanese culture places great importance on etiquette and respect. "Keigo" (敬語) or honorific language is used in daily life.\nPunctuality is extremely important in Japan. Arriving 5 minutes early is considered good practice.\nSay "いただきます" (itadakimasu) before eating and "ごちそうさまでした" (gochisousama deshita) after finishing a meal.\nNepali students should understand "omotenashi" (おもてなし), the spirit of hospitality. This is similar to the Nepali concept of "Atithi Devo Bhava" (the guest is god).',
    },
    author: 'Raju Poudel',
    publishedDate: '2025-03-05',
    tags: ['culture', 'study-tips', 'conversation'],
  },
];
