// ─── N5 ──────────────────────────────────────────────────────────────────────
// Core beginner vocabulary — everyday verbs, nouns, and basic adjectives.

const N5 = [
  { id:  1, kanji: '食べる',   kana: 'たべる',     romaji: 'taberu',      meaning: 'to eat',              tag: 'verb',   example: '毎日野菜を食べます。',               exampleEn: 'I eat vegetables every day.',                streak: 4 },
  { id:  2, kanji: '飲む',     kana: 'のむ',       romaji: 'nomu',        meaning: 'to drink',            tag: 'verb',   example: '水をたくさん飲んでください。',        exampleEn: 'Please drink plenty of water.',               streak: 3 },
  { id:  3, kanji: '行く',     kana: 'いく',       romaji: 'iku',         meaning: 'to go',               tag: 'verb',   example: '明日、学校に行きます。',             exampleEn: 'I will go to school tomorrow.',               streak: 5 },
  { id:  4, kanji: '来る',     kana: 'くる',       romaji: 'kuru',        meaning: 'to come',             tag: 'verb',   example: '友達が家に来ます。',                 exampleEn: 'A friend is coming to my house.',             streak: 2 },
  { id:  5, kanji: '見る',     kana: 'みる',       romaji: 'miru',        meaning: 'to see / watch',      tag: 'verb',   example: '映画を見ましょう。',                 exampleEn: "Let's watch a movie.",                        streak: 3 },
  { id:  6, kanji: '聞く',     kana: 'きく',       romaji: 'kiku',        meaning: 'to listen / ask',     tag: 'verb',   example: '音楽を聞くのが好きです。',           exampleEn: 'I like listening to music.',                  streak: 1 },
  { id:  7, kanji: '話す',     kana: 'はなす',     romaji: 'hanasu',      meaning: 'to speak',            tag: 'verb',   example: '日本語で話してください。',           exampleEn: 'Please speak in Japanese.',                   streak: 4 },
  { id:  8, kanji: '書く',     kana: 'かく',       romaji: 'kaku',        meaning: 'to write',            tag: 'verb',   example: '手紙を書きました。',                 exampleEn: 'I wrote a letter.',                           streak: 0 },
  { id:  9, kanji: '読む',     kana: 'よむ',       romaji: 'yomu',        meaning: 'to read',             tag: 'verb',   example: '本を読むのが好きです。',             exampleEn: 'I like reading books.',                       streak: 2 },
  { id: 10, kanji: '買う',     kana: 'かう',       romaji: 'kau',         meaning: 'to buy',              tag: 'verb',   example: 'スーパーで野菜を買いました。',        exampleEn: 'I bought vegetables at the supermarket.',     streak: 3 },
  { id: 11, kanji: '勉強',     kana: 'べんきょう', romaji: 'benkyou',     meaning: 'study',               tag: 'noun',   example: '毎日日本語を勉強します。',           exampleEn: 'I study Japanese every day.',                 streak: 3 },
  { id: 12, kanji: '電車',     kana: 'でんしゃ',   romaji: 'densha',      meaning: 'train',               tag: 'noun',   example: '電車で学校に行きます。',             exampleEn: 'I go to school by train.',                    streak: 2 },
  { id: 13, kanji: '時間',     kana: 'じかん',     romaji: 'jikan',       meaning: 'time / hour',         tag: 'noun',   example: '時間がありません。',                 exampleEn: "I don't have time.",                          streak: 4 },
  { id: 14, kanji: '学校',     kana: 'がっこう',   romaji: 'gakkou',      meaning: 'school',              tag: 'noun',   example: '学校は九時に始まります。',           exampleEn: 'School starts at nine o\'clock.',             streak: 5 },
  { id: 15, kanji: '先生',     kana: 'せんせい',   romaji: 'sensei',      meaning: 'teacher',             tag: 'noun',   example: '先生はとても親切です。',             exampleEn: 'The teacher is very kind.',                   streak: 1 },
  { id: 16, kanji: '友達',     kana: 'ともだち',   romaji: 'tomodachi',   meaning: 'friend',              tag: 'noun',   example: '友達と映画を見ました。',             exampleEn: 'I watched a movie with my friend.',           streak: 3 },
  { id: 17, kanji: '天気',     kana: 'てんき',     romaji: 'tenki',       meaning: 'weather',             tag: 'noun',   example: '今日は天気がいいですね。',           exampleEn: "The weather is nice today, isn't it?",        streak: 2 },
  { id: 18, kanji: '家族',     kana: 'かぞく',     romaji: 'kazoku',      meaning: 'family',              tag: 'noun',   example: '家族と夕食を食べました。',           exampleEn: 'I had dinner with my family.',                streak: 4 },
  { id: 19, kanji: '仕事',     kana: 'しごと',     romaji: 'shigoto',     meaning: 'work / job',          tag: 'noun',   example: '仕事は何時に終わりますか。',         exampleEn: 'What time does work end?',                    streak: 0 },
  { id: 20, kanji: '大きい',   kana: 'おおきい',   romaji: 'ookii',       meaning: 'big / large',         tag: 'i-adj',  example: 'あの山はとても大きいです。',         exampleEn: 'That mountain is very big.',                  streak: 4 },
  { id: 21, kanji: '小さい',   kana: 'ちいさい',   romaji: 'chiisai',     meaning: 'small / little',      tag: 'i-adj',  example: 'この猫は小さいです。',               exampleEn: 'This cat is small.',                          streak: 3 },
  { id: 22, kanji: '新しい',   kana: 'あたらしい', romaji: 'atarashii',   meaning: 'new',                 tag: 'i-adj',  example: '新しい携帯電話を買いました。',        exampleEn: 'I bought a new mobile phone.',                streak: 1 },
  { id: 23, kanji: '美味しい', kana: 'おいしい',   romaji: 'oishii',      meaning: 'delicious',           tag: 'i-adj',  example: 'このラーメンは美味しい。',           exampleEn: 'This ramen is delicious.',                    streak: 5 },
  { id: 24, kanji: '高い',     kana: 'たかい',     romaji: 'takai',       meaning: 'expensive / tall',    tag: 'i-adj',  example: 'あのビルはとても高いです。',         exampleEn: 'That building is very tall.',                 streak: 2 },
  { id: 25, kanji: '安い',     kana: 'やすい',     romaji: 'yasui',       meaning: 'cheap / inexpensive', tag: 'i-adj',  example: 'この店の服は安いです。',             exampleEn: 'The clothes in this store are cheap.',        streak: 3 },
];

// ─── N4 ──────────────────────────────────────────────────────────────────────
// Lower-intermediate — abstract nouns, more complex verbs, na-adjectives.

const N4 = [
  { id: 26, kanji: '旅行',   kana: 'りょこう',     romaji: 'ryokou',      meaning: 'travel / trip',       tag: 'noun',   example: '来年、日本へ旅行します。',           exampleEn: 'I will travel to Japan next year.',           streak: 2 },
  { id: 27, kanji: '図書館', kana: 'としょかん',   romaji: 'toshokan',    meaning: 'library',             tag: 'noun',   example: '図書館で本を読みます。',             exampleEn: 'I read books at the library.',                streak: 1 },
  { id: 28, kanji: '練習',   kana: 'れんしゅう',   romaji: 'renshuu',     meaning: 'practice',            tag: 'noun',   example: '毎日ピアノの練習をします。',         exampleEn: 'I practice piano every day.',                 streak: 0 },
  { id: 29, kanji: '意味',   kana: 'いみ',         romaji: 'imi',         meaning: 'meaning',             tag: 'noun',   example: 'この言葉の意味は何ですか。',         exampleEn: 'What is the meaning of this word?',           streak: 3 },
  { id: 30, kanji: '連絡',   kana: 'れんらく',     romaji: 'renraku',     meaning: 'contact / message',   tag: 'noun',   example: '後で連絡します。',                   exampleEn: 'I will contact you later.',                   streak: 1 },
  { id: 31, kanji: '準備',   kana: 'じゅんび',     romaji: 'junbi',       meaning: 'preparation',         tag: 'noun',   example: '試験の準備ができましたか。',         exampleEn: 'Are you ready for the exam?',                 streak: 2 },
  { id: 32, kanji: '心配',   kana: 'しんぱい',     romaji: 'shinpai',     meaning: 'worry / concern',     tag: 'noun',   example: '心配しないでください。',             exampleEn: "Please don't worry.",                         streak: 4 },
  { id: 33, kanji: '生活',   kana: 'せいかつ',     romaji: 'seikatsu',    meaning: 'daily life / living', tag: 'noun',   example: '日本での生活に慣れてきました。',     exampleEn: 'I am getting used to life in Japan.',         streak: 0 },
  { id: 34, kanji: '文化',   kana: 'ぶんか',       romaji: 'bunka',       meaning: 'culture',             tag: 'noun',   example: '日本の文化に興味があります。',       exampleEn: 'I am interested in Japanese culture.',        streak: 3 },
  { id: 35, kanji: '予定',   kana: 'よてい',       romaji: 'yotei',       meaning: 'plan / schedule',     tag: 'noun',   example: '週末の予定は何ですか。',             exampleEn: 'What are your plans for the weekend?',        streak: 2 },
  { id: 36, kanji: '決める', kana: 'きめる',       romaji: 'kimeru',      meaning: 'to decide',           tag: 'verb',   example: '何を食べるか決めましたか。',         exampleEn: 'Have you decided what to eat?',               streak: 1 },
  { id: 37, kanji: '続ける', kana: 'つづける',     romaji: 'tsuzukeru',   meaning: 'to continue',         tag: 'verb',   example: '諦めずに続けてください。',           exampleEn: 'Please continue without giving up.',          streak: 2 },
  { id: 38, kanji: '変わる', kana: 'かわる',       romaji: 'kawaru',      meaning: 'to change',           tag: 'verb',   example: '最近、生活が大きく変わりました。',   exampleEn: 'My lifestyle has changed a lot recently.',    streak: 0 },
  { id: 39, kanji: '頑張る', kana: 'がんばる',     romaji: 'ganbaru',     meaning: "to do one's best",   tag: 'verb',   example: '試験のために頑張ります。',           exampleEn: "I'll do my best for the exam.",               streak: 2 },
  { id: 40, kanji: '集める', kana: 'あつめる',     romaji: 'atsumeru',    meaning: 'to collect / gather', tag: 'verb',   example: '切手を集めるのが趣味です。',         exampleEn: 'My hobby is collecting stamps.',              streak: 1 },
  { id: 41, kanji: '不思議', kana: 'ふしぎ',       romaji: 'fushigi',     meaning: 'mysterious / strange',tag: 'na-adj', example: '不思議な夢を見ました。',             exampleEn: 'I had a mysterious dream.',                   streak: 3 },
  { id: 42, kanji: '丁寧',   kana: 'ていねい',     romaji: 'teinei',      meaning: 'polite / careful',    tag: 'na-adj', example: '丁寧な言葉を使いましょう。',         exampleEn: "Let's use polite language.",                  streak: 1 },
  { id: 43, kanji: '大切',   kana: 'たいせつ',     romaji: 'taisetsu',    meaning: 'important / precious',tag: 'na-adj', example: '時間を大切にしてください。',         exampleEn: 'Please value your time.',                     streak: 4 },
  { id: 44, kanji: '大丈夫', kana: 'だいじょうぶ', romaji: 'daijoubu',    meaning: 'OK / all right',      tag: 'na-adj', example: '大丈夫ですか。',                     exampleEn: 'Are you all right?',                          streak: 5 },
];

// ─── N3 ──────────────────────────────────────────────────────────────────────
// Intermediate — abstract concepts, nuanced verbs, compound expressions.

const N3 = [
  { id: 45, kanji: '紹介',   kana: 'しょうかい',   romaji: 'shoukai',     meaning: 'introduction',        tag: 'noun',   example: '友達を紹介します。',                 exampleEn: 'I will introduce my friend.',                 streak: 0 },
  { id: 46, kanji: '関係',   kana: 'かんけい',     romaji: 'kankei',      meaning: 'relationship',        tag: 'noun',   example: '二人の関係は複雑です。',             exampleEn: 'The relationship between the two is complex.',streak: 2 },
  { id: 47, kanji: '経験',   kana: 'けいけん',     romaji: 'keiken',      meaning: 'experience',          tag: 'noun',   example: '海外で働いた経験があります。',        exampleEn: 'I have experience working abroad.',           streak: 3 },
  { id: 48, kanji: '状況',   kana: 'じょうきょう', romaji: 'joukyou',     meaning: 'situation / condition',tag: 'noun',  example: '状況を説明してください。',           exampleEn: 'Please explain the situation.',               streak: 1 },
  { id: 49, kanji: '確認',   kana: 'かくにん',     romaji: 'kakunin',     meaning: 'confirmation / check',tag: 'noun',   example: '予約の確認をお願いします。',         exampleEn: 'Please confirm the reservation.',             streak: 0 },
  { id: 50, kanji: '影響',   kana: 'えいきょう',   romaji: 'eikyou',      meaning: 'influence / effect',  tag: 'noun',   example: '天気が気分に影響します。',           exampleEn: 'The weather affects my mood.',                streak: 4 },
  { id: 51, kanji: '解決',   kana: 'かいけつ',     romaji: 'kaiketsu',    meaning: 'solution / resolution',tag: 'noun',  example: '問題の解決策を考えています。',       exampleEn: 'I am thinking of a solution to the problem.', streak: 2 },
  { id: 52, kanji: '理解',   kana: 'りかい',       romaji: 'rikai',       meaning: 'understanding',       tag: 'noun',   example: '説明が理解できましたか。',           exampleEn: 'Did you understand the explanation?',         streak: 1 },
  { id: 53, kanji: '場合',   kana: 'ばあい',       romaji: 'baai',        meaning: 'case / occasion',     tag: 'noun',   example: '緊急の場合は119番に電話してください。',exampleEn: 'In an emergency, call 119.',                 streak: 0 },
  { id: 54, kanji: '余裕',   kana: 'よゆう',       romaji: 'yoyuu',       meaning: 'leeway / composure',  tag: 'noun',   example: '時間の余裕がありません。',           exampleEn: "I don't have time to spare.",                 streak: 3 },
  { id: 55, kanji: '達成',   kana: 'たっせい',     romaji: 'tassei',      meaning: 'achievement',         tag: 'noun',   example: '目標を達成しました。',               exampleEn: 'I achieved my goal.',                         streak: 2 },
  { id: 56, kanji: '応援',   kana: 'おうえん',     romaji: 'ouen',        meaning: 'support / cheering',  tag: 'noun',   example: '試合を応援に行きました。',           exampleEn: 'I went to cheer at the game.',                streak: 4 },
  { id: 57, kanji: '判断',   kana: 'はんだん',     romaji: 'handan',      meaning: 'judgment / decision', tag: 'noun',   example: '自分で判断することが大切です。',     exampleEn: 'It is important to make your own judgment.',  streak: 0 },
  { id: 58, kanji: '提案',   kana: 'ていあん',     romaji: 'teian',       meaning: 'proposal / suggestion',tag: 'noun',  example: '新しい提案をしてもいいですか。',     exampleEn: 'May I make a new proposal?',                  streak: 1 },
  { id: 59, kanji: '取り組む',kana: 'とりくむ',    romaji: 'torikumu',    meaning: 'to tackle / work on', tag: 'verb',   example: '問題に真剣に取り組んでいます。',     exampleEn: 'I am seriously tackling the problem.',        streak: 1 },
  { id: 60, kanji: '恐れる', kana: 'おそれる',     romaji: 'osoreru',     meaning: 'to fear / be afraid', tag: 'verb',   example: '失敗を恐れないでください。',         exampleEn: "Please don't be afraid of failure.",          streak: 0 },
  { id: 61, kanji: '適当',   kana: 'てきとう',     romaji: 'tekitou',     meaning: 'suitable / moderate', tag: 'na-adj', example: '適当な答えが見つかりません。',       exampleEn: "I can't find a suitable answer.",             streak: 2 },
];

// ─── N2 ──────────────────────────────────────────────────────────────────────
// Upper-intermediate — formal vocabulary, compound verbs, abstract concepts.

const N2 = [
  { id: 62, kanji: '批判',   kana: 'ひはん',       romaji: 'hihan',       meaning: 'criticism',           tag: 'noun',   example: '政策への批判が高まっています。',     exampleEn: 'Criticism of the policy is growing.',         streak: 2 },
  { id: 63, kanji: '傾向',   kana: 'けいこう',     romaji: 'keikou',      meaning: 'tendency / trend',    tag: 'noun',   example: '最近、健康志向の傾向があります。',   exampleEn: 'Recently there is a health-conscious trend.',  streak: 1 },
  { id: 64, kanji: '維持',   kana: 'いじ',         romaji: 'iji',         meaning: 'maintenance / upkeep',tag: 'noun',   example: '体重を維持するのは難しいです。',     exampleEn: 'It is difficult to maintain your weight.',    streak: 0 },
  { id: 65, kanji: '仕組み', kana: 'しくみ',       romaji: 'shikumi',     meaning: 'mechanism / system',  tag: 'noun',   example: 'この機械の仕組みを教えてください。', exampleEn: 'Please explain the mechanism of this machine.',streak: 1 },
  { id: 66, kanji: '恩恵',   kana: 'おんけい',     romaji: 'onkei',       meaning: 'benefit / grace',     tag: 'noun',   example: '技術の恩恵を受けています。',         exampleEn: 'We are benefiting from technology.',          streak: 0 },
  { id: 67, kanji: '促す',   kana: 'うながす',     romaji: 'unagasu',     meaning: 'to urge / prompt',    tag: 'verb',   example: '上司が部下の成長を促しました。',     exampleEn: "The manager encouraged the staff's growth.",  streak: 3 },
  { id: 68, kanji: '見直す', kana: 'みなおす',     romaji: 'minaosu',     meaning: 'to reconsider',       tag: 'verb',   example: '計画を見直す必要があります。',       exampleEn: 'We need to reconsider the plan.',             streak: 1 },
  { id: 69, kanji: '積極的', kana: 'せっきょくてき',romaji: 'sekkyokuteki',meaning: 'proactive / positive',tag: 'na-adj', example: '積極的に参加してください。',         exampleEn: 'Please participate proactively.',             streak: 2 },
  { id: 70, kanji: '具体的', kana: 'ぐたいてき',   romaji: 'gutaiteki',   meaning: 'concrete / specific', tag: 'na-adj', example: '具体的な例を挙げてください。',       exampleEn: 'Please give a concrete example.',             streak: 0 },
  { id: 71, kanji: '柔軟',   kana: 'じゅうなん',   romaji: 'juunan',      meaning: 'flexible / supple',   tag: 'na-adj', example: '柔軟な考え方が大切です。',           exampleEn: 'Flexible thinking is important.',             streak: 1 },
];

// ─── N1 ──────────────────────────────────────────────────────────────────────
// Advanced — formal written Japanese, legal/academic vocabulary.

const N1 = [
  { id: 72, kanji: '概念',   kana: 'がいねん',     romaji: 'gainen',      meaning: 'concept / notion',    tag: 'noun',   example: '抽象的な概念を理解するのは難しい。', exampleEn: 'It is difficult to understand abstract concepts.',streak: 0 },
  { id: 73, kanji: '妥協',   kana: 'だきょう',     romaji: 'dakyou',      meaning: 'compromise',          tag: 'noun',   example: '彼は決して妥協しない。',             exampleEn: 'He never compromises.',                       streak: 2 },
  { id: 74, kanji: '義務',   kana: 'ぎむ',         romaji: 'gimu',        meaning: 'obligation / duty',   tag: 'noun',   example: '国民には納税の義務がある。',         exampleEn: 'Citizens have the obligation to pay taxes.',  streak: 1 },
  { id: 75, kanji: '契約',   kana: 'けいやく',     romaji: 'keiyaku',     meaning: 'contract',            tag: 'noun',   example: '契約書に署名してください。',         exampleEn: 'Please sign the contract.',                   streak: 0 },
  { id: 76, kanji: '貢献',   kana: 'こうけん',     romaji: 'kouken',      meaning: 'contribution',        tag: 'noun',   example: '社会への貢献が評価されました。',     exampleEn: 'His contribution to society was recognized.', streak: 3 },
  { id: 77, kanji: '矛盾',   kana: 'むじゅん',     romaji: 'mujun',       meaning: 'contradiction',       tag: 'noun',   example: '彼の発言は矛盾しています。',         exampleEn: 'His statement is contradictory.',             streak: 0 },
  { id: 78, kanji: '把握',   kana: 'はあく',       romaji: 'haaku',       meaning: 'grasp / comprehension',tag: 'noun',  example: '全体像を把握することが重要です。',   exampleEn: 'It is important to grasp the overall picture.',streak: 1 },
  { id: 79, kanji: '懸念',   kana: 'けねん',       romaji: 'kenen',       meaning: 'concern / apprehension',tag: 'noun', example: '環境への懸念が高まっています。',     exampleEn: 'Concern about the environment is growing.',   streak: 0 },
  { id: 80, kanji: '是非',   kana: 'ぜひ',         romaji: 'zehi',        meaning: 'by all means / please',tag: 'adv',   example: 'ぜひ一度いらしてください。',         exampleEn: 'Please do come by sometime.',                 streak: 2 },
];

const PRODUCTION_VOCAB = {
  N5: [
    { id: 81, kanji: '今日', kana: 'きょう', romaji: 'kyou', meaning: 'today', tag: 'noun', example: '今日は日本語を勉強します。', exampleEn: 'Today I will study Japanese.', streak: 0 },
    { id: 82, kanji: '明日', kana: 'あした', romaji: 'ashita', meaning: 'tomorrow', tag: 'noun', example: '明日、友達に会います。', exampleEn: 'Tomorrow I will meet a friend.', streak: 0 },
    { id: 83, kanji: '昨日', kana: 'きのう', romaji: 'kinou', meaning: 'yesterday', tag: 'noun', example: '昨日は雨でした。', exampleEn: 'It rained yesterday.', streak: 0 },
    { id: 84, kanji: '名前', kana: 'なまえ', romaji: 'namae', meaning: 'name', tag: 'noun', example: 'お名前は何ですか。', exampleEn: 'What is your name?', streak: 0 },
    { id: 85, kanji: '駅', kana: 'えき', romaji: 'eki', meaning: 'station', tag: 'noun', example: '駅はどこですか。', exampleEn: 'Where is the station?', streak: 0 },
    { id: 86, kanji: '休む', kana: 'やすむ', romaji: 'yasumu', meaning: 'to rest / be absent', tag: 'verb', example: '今日は少し休みます。', exampleEn: 'I will rest a little today.', streak: 0 },
    { id: 87, kanji: '白い', kana: 'しろい', romaji: 'shiroi', meaning: 'white', tag: 'i-adj', example: '白い花が咲いています。', exampleEn: 'White flowers are blooming.', streak: 0 },
    { id: 88, kanji: '黒い', kana: 'くろい', romaji: 'kuroi', meaning: 'black', tag: 'i-adj', example: '黒いかばんを買いました。', exampleEn: 'I bought a black bag.', streak: 0 },
  ],
  N4: [
    { id: 89, kanji: '必要', kana: 'ひつよう', romaji: 'hitsuyou', meaning: 'necessary', tag: 'na-adj', example: '予約が必要です。', exampleEn: 'A reservation is necessary.', streak: 0 },
    { id: 90, kanji: '安全', kana: 'あんぜん', romaji: 'anzen', meaning: 'safe / safety', tag: 'na-adj', example: '安全な場所で待ってください。', exampleEn: 'Please wait in a safe place.', streak: 0 },
    { id: 91, kanji: '説明', kana: 'せつめい', romaji: 'setsumei', meaning: 'explanation', tag: 'noun', example: 'もう一度説明してください。', exampleEn: 'Please explain it one more time.', streak: 0 },
    { id: 92, kanji: '約束', kana: 'やくそく', romaji: 'yakusoku', meaning: 'promise / appointment', tag: 'noun', example: '友達と約束があります。', exampleEn: 'I have plans with a friend.', streak: 0 },
    { id: 93, kanji: '間に合う', kana: 'まにあう', romaji: 'maniau', meaning: 'to be on time', tag: 'verb', example: '電車に間に合いました。', exampleEn: 'I was on time for the train.', streak: 0 },
    { id: 94, kanji: '残る', kana: 'のこる', romaji: 'nokoru', meaning: 'to remain', tag: 'verb', example: 'まだ時間が残っています。', exampleEn: 'There is still time left.', streak: 0 },
    { id: 95, kanji: '正しい', kana: 'ただしい', romaji: 'tadashii', meaning: 'correct', tag: 'i-adj', example: '正しい答えを選んでください。', exampleEn: 'Please choose the correct answer.', streak: 0 },
    { id: 96, kanji: '珍しい', kana: 'めずらしい', romaji: 'mezurashii', meaning: 'rare / unusual', tag: 'i-adj', example: '珍しい鳥を見ました。', exampleEn: 'I saw a rare bird.', streak: 0 },
  ],
  N3: [
    { id: 97, kanji: '努力', kana: 'どりょく', romaji: 'doryoku', meaning: 'effort', tag: 'noun', example: '努力すれば上手になります。', exampleEn: 'If you make an effort, you will improve.', streak: 0 },
    { id: 98, kanji: '原因', kana: 'げんいん', romaji: 'genin', meaning: 'cause', tag: 'noun', example: '問題の原因を調べています。', exampleEn: 'We are investigating the cause of the problem.', streak: 0 },
    { id: 99, kanji: '結果', kana: 'けっか', romaji: 'kekka', meaning: 'result', tag: 'noun', example: '試験の結果が出ました。', exampleEn: 'The exam results came out.', streak: 0 },
    { id: 100, kanji: '態度', kana: 'たいど', romaji: 'taido', meaning: 'attitude', tag: 'noun', example: '彼の態度はとても丁寧です。', exampleEn: 'His attitude is very polite.', streak: 0 },
    { id: 101, kanji: '比べる', kana: 'くらべる', romaji: 'kuraberu', meaning: 'to compare', tag: 'verb', example: '二つの方法を比べましょう。', exampleEn: 'Let us compare the two methods.', streak: 0 },
    { id: 102, kanji: '断る', kana: 'ことわる', romaji: 'kotowaru', meaning: 'to refuse', tag: 'verb', example: '丁寧に断りました。', exampleEn: 'I politely refused.', streak: 0 },
    { id: 103, kanji: '確か', kana: 'たしか', romaji: 'tashika', meaning: 'certain / if I remember correctly', tag: 'na-adj', example: '確か、会議は三時です。', exampleEn: 'If I remember correctly, the meeting is at three.', streak: 0 },
    { id: 104, kanji: '急速', kana: 'きゅうそく', romaji: 'kyuusoku', meaning: 'rapid', tag: 'na-adj', example: '技術が急速に進歩しています。', exampleEn: 'Technology is advancing rapidly.', streak: 0 },
  ],
  N2: [
    { id: 105, kanji: '需要', kana: 'じゅよう', romaji: 'juyou', meaning: 'demand', tag: 'noun', example: 'この商品の需要が高まっています。', exampleEn: 'Demand for this product is increasing.', streak: 0 },
    { id: 106, kanji: '供給', kana: 'きょうきゅう', romaji: 'kyoukyuu', meaning: 'supply', tag: 'noun', example: '供給が追いついていません。', exampleEn: 'Supply is not keeping up.', streak: 0 },
    { id: 107, kanji: '規模', kana: 'きぼ', romaji: 'kibo', meaning: 'scale / size', tag: 'noun', example: '計画の規模が大きくなりました。', exampleEn: 'The scale of the plan became larger.', streak: 0 },
    { id: 108, kanji: '削減', kana: 'さくげん', romaji: 'sakugen', meaning: 'reduction / cut', tag: 'noun', example: '費用の削減が必要です。', exampleEn: 'Cost reduction is necessary.', streak: 0 },
    { id: 109, kanji: '導入', kana: 'どうにゅう', romaji: 'dounyuu', meaning: 'introduction / implementation', tag: 'noun', example: '新しい制度を導入しました。', exampleEn: 'We introduced a new system.', streak: 0 },
    { id: 110, kanji: '占める', kana: 'しめる', romaji: 'shimeru', meaning: 'to occupy / account for', tag: 'verb', example: '輸出が売上の半分を占めます。', exampleEn: 'Exports account for half of sales.', streak: 0 },
    { id: 111, kanji: '伴う', kana: 'ともなう', romaji: 'tomonau', meaning: 'to accompany / involve', tag: 'verb', example: '変化にはリスクが伴います。', exampleEn: 'Change involves risk.', streak: 0 },
    { id: 112, kanji: '慎重', kana: 'しんちょう', romaji: 'shinchou', meaning: 'careful / cautious', tag: 'na-adj', example: '慎重に判断するべきです。', exampleEn: 'You should judge carefully.', streak: 0 },
  ],
  N1: [
    { id: 113, kanji: '措置', kana: 'そち', romaji: 'sochi', meaning: 'measure / step', tag: 'noun', example: '政府は緊急措置を取った。', exampleEn: 'The government took emergency measures.', streak: 0 },
    { id: 114, kanji: '見解', kana: 'けんかい', romaji: 'kenkai', meaning: 'view / opinion', tag: 'noun', example: '専門家の見解が分かれている。', exampleEn: 'Experts are divided in their views.', streak: 0 },
    { id: 115, kanji: '根拠', kana: 'こんきょ', romaji: 'konkyo', meaning: 'basis / grounds', tag: 'noun', example: 'その主張には根拠がある。', exampleEn: 'There are grounds for that claim.', streak: 0 },
    { id: 116, kanji: '是正', kana: 'ぜせい', romaji: 'zesei', meaning: 'correction / rectification', tag: 'noun', example: '格差を是正する必要がある。', exampleEn: 'It is necessary to correct the disparity.', streak: 0 },
    { id: 117, kanji: '著しい', kana: 'いちじるしい', romaji: 'ichijirushii', meaning: 'remarkable / significant', tag: 'i-adj', example: '著しい進歩が見られる。', exampleEn: 'Remarkable progress can be seen.', streak: 0 },
    { id: 118, kanji: '乏しい', kana: 'とぼしい', romaji: 'toboshii', meaning: 'scarce / poor', tag: 'i-adj', example: 'この地域は資源に乏しい。', exampleEn: 'This region is poor in resources.', streak: 0 },
    { id: 119, kanji: '阻む', kana: 'はばむ', romaji: 'habamu', meaning: 'to obstruct / prevent', tag: 'verb', example: '悪天候が救助活動を阻んだ。', exampleEn: 'Bad weather obstructed rescue efforts.', streak: 0 },
    { id: 120, kanji: '携わる', kana: 'たずさわる', romaji: 'tazusawaru', meaning: 'to be involved in', tag: 'verb', example: '教育に携わる仕事をしています。', exampleEn: 'I work in a job involved with education.', streak: 0 },
  ],
};

const tag = (arr, level) => arr.map(w => ({ ...w, level }));

export const VOCAB = [
  ...tag([...N5, ...PRODUCTION_VOCAB.N5], 'N5'),
  ...tag([...N4, ...PRODUCTION_VOCAB.N4], 'N4'),
  ...tag([...N3, ...PRODUCTION_VOCAB.N3], 'N3'),
  ...tag([...N2, ...PRODUCTION_VOCAB.N2], 'N2'),
  ...tag([...N1, ...PRODUCTION_VOCAB.N1], 'N1'),
];

export const VOCAB_BY_LEVEL = {
  N5: tag([...N5, ...PRODUCTION_VOCAB.N5], 'N5'),
  N4: tag([...N4, ...PRODUCTION_VOCAB.N4], 'N4'),
  N3: tag([...N3, ...PRODUCTION_VOCAB.N3], 'N3'),
  N2: tag([...N2, ...PRODUCTION_VOCAB.N2], 'N2'),
  N1: tag([...N1, ...PRODUCTION_VOCAB.N1], 'N1'),
};
