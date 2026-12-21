// C1 and C2 lessons.
export const c1c2 = {
  'future-advanced': {
    scene: [
      ['A', 'Can I call you at 8 tomorrow?'],
      ['B', "Better not. I'll be driving to Ankara then."],
      ['A', 'What about 10?'],
      ['B', "Perfect. I'll have arrived by then."],
    ],
    explain: [
      '**Future continuous** (will be + -ing) gelecekte belli bir anda sürmekte olacak eylem: This time tomorrow I’**ll be lying** on the beach.',
      'Kibar soru için de kullanılır, planı soruyormuş gibi: **Will you be using** the car tonight? (Arabayı isteyeceğim demenin nazik yolu.)',
      '**Future perfect** (will have + 3. hal) gelecekteki bir ana kadar bitmiş olacak eylem: By June, I **will have finished** the course.',
      '**By** (…e kadar) ve **by the time** future perfect ile sık gelir. Süre vurgusu için future perfect continuous: By May, I’ll have been working here for ten years.',
    ],
    mistakes: [
      { wrong: 'By next year I will finish my degree.', right: 'By next year I will have finished my degree.', note: 'By + bitmiş olacak: future perfect.' },
      { wrong: 'At 9 tomorrow I will work.', right: "At 9 tomorrow I'll be working.", note: 'O anda sürüyor olacak.' },
      { wrong: 'I will have been finished.', right: 'I will have finished.', note: 'Aktif yapıda been yok.' },
    ],
    examples: [
      ["Don't call at 7. We'll be having dinner.", '7’de arama, yemek yiyor olacağız.'],
      ['Will you be passing the shop on your way home?', 'Eve dönerken dükkanın önünden geçecek misin?'],
      ['By the time you get here, the film will have started.', 'Sen buraya gelene kadar film başlamış olacak.'],
      ["In two years, I'll have paid off the loan.", 'İki yıl içinde krediyi ödemiş olacağım.'],
    ],
    exercises: [
      { t: 'choice', q: 'This time next week, I ___ on a beach in Bodrum.', opts: ['will lie', "'ll be lying", "'ll have lain"], a: 1, why: 'O anda sürüyor olacak.' },
      { t: 'choice', q: 'By 2030, scientists ___ a cure.', opts: ['will have found', 'will be finding', 'find'], a: 0, why: 'By + tamamlanmış.' },
      { t: 'gap', q: "Don't wake me at 6. I'll still ___ sleeping.", a: ['be'], why: 'Will be + -ing.' },
      { t: 'gap', q: 'By the end of the day, I will have ___ (write) 20 emails.', a: ['written'], why: '3. hal: written.' },
      { t: 'order', words: ['you', 'Will', 'be', 'using', 'the', 'car', 'tonight'], a: 'Will you be using the car tonight', why: 'Kibar soru: will you be + -ing.' },
      { t: 'tr', tr: 'Ay sonuna kadar projeyi bitirmiş olacağım.', a: ['i will have finished the project by the end of the month', "i'll have finished the project by the end of the month"], why: 'Will have finished + by.' },
    ],
    speak: { task: 'Bir yıl sonra bu saatte ne yapıyor olacaksın ve o zamana kadar neleri bitirmiş olacaksın?', example: "This time next year I'll be living abroad, and I'll have finished my master's." },
    chat: { partner: { name: 'Daniel', initial: 'D', role: 'a project manager planning a timeline with you' }, brief: 'Proje yöneticisi Daniel ile takvim planlıyorsunuz.', goals: ['Belli bir anda ne yapıyor olacağını söyle (I’ll be -ing)', 'Bir tarihe kadar neyi bitirmiş olacağını söyle (will have…)', 'Kibar bir soru sor (Will you be…?)'], opening: "We need to plan the next two months. Where do you think you'll be with the design by mid-March?", hint: "By mid-March I'll have finished the first draft." },
  },

  'mixed-cond': {
    scene: [
      ['A', 'Do you ever think about your career choice?'],
      ['B', "Sometimes. If I had studied medicine, I'd be a doctor now."],
      ['A', "And if you weren't so afraid of blood, you might have done it!"],
      ['B', 'Exactly.'],
    ],
    explain: [
      '**Mixed conditional** iki farklı zamanı karıştırır.',
      'Geçmiş koşul → şimdiki sonuç: If I **had taken** that job, I **would be** rich now. (Geçmişte almadım, şimdi zengin değilim.)',
      'Şimdiki koşul (kalıcı bir özellik) → geçmiş sonuç: If I **weren’t** so shy, I **would have spoken** to her at the party.',
      'Resmi dilde if düşürülüp devrik yapılabilir: **Had I known**, I would have helped. **Were I** you, I’d accept.',
    ],
    mistakes: [
      { wrong: 'If I studied harder at school, I would have a better job now.', right: 'If I had studied harder at school, I would have a better job now.', note: 'Geçmiş koşul: had studied.' },
      { wrong: "If I wasn't afraid, I would go to the party last night.", right: "If I wasn't afraid, I would have gone to the party last night.", note: 'Geçmiş sonuç: would have gone.' },
      { wrong: 'Had I knew, I would have come.', right: 'Had I known, I would have come.', note: 'Had + 3. hal.' },
    ],
    examples: [
      ["If we'd left earlier, we'd be there by now.", 'Daha erken çıksaydık şimdiye orada olurduk.'],
      ["If she didn't love him, she wouldn't have moved to London.", 'Onu sevmeseydi Londra’ya taşınmazdı.'],
      ["If I hadn't met you, my life would be very different.", 'Seninle tanışmasaydım hayatım çok farklı olurdu.'],
      ['Had I known about the traffic, I would have taken the metro.', 'Trafiği bilseydim metroya binerdim.'],
    ],
    exercises: [
      { t: 'choice', q: "If I ___ the 8 o'clock train, I'd be at work now.", opts: ['caught', 'had caught', 'would catch'], a: 1, why: 'Geçmiş koşul.' },
      { t: 'choice', q: "If he were more organised, he ___ the deadline.", opts: ["wouldn't miss", "wouldn't have missed", "didn't miss"], a: 1, why: 'Kalıcı özellik → geçmiş sonuç.' },
      { t: 'gap', q: '___ I known, I would have called you.', a: ['had'], why: 'Devrik: Had I known.' },
      { t: 'gap', q: "If you had listened to me, we ___ be lost now.", a: ["wouldn't", 'would not'], why: 'Şimdiki sonuç.' },
      { t: 'order', words: ['were', 'If', 'I', 'you', 'accept', "I'd", 'it'], a: "If I were you I'd accept it", why: 'If I were you…' },
      { t: 'tr', tr: 'O işi kabul etseydim şimdi Londra’da yaşıyor olurdum.', a: ["if i had accepted that job i would be living in london now", "if i'd accepted that job i'd be living in london now", "if i had accepted that job i would live in london now", "if i had taken that job i would be living in london now", "if i'd taken that job i'd be living in london now"], why: 'Geçmiş koşul → şimdiki sonuç.' },
    ],
    speak: { task: 'Hayatında farklı bir karar vermiş olsaydın şimdi ne olurdu? İki mixed conditional kur.', example: "If I had moved to Berlin, I'd speak German now. If I weren't so lazy, I would have started earlier." },
    chat: { partner: { name: 'Sophie', initial: 'S', role: 'a thoughtful friend discussing life choices over dinner' }, brief: 'Sophie ile hayattaki dönüm noktalarını konuşuyorsunuz.', goals: ['Geçmiş koşul → şimdiki sonuç cümlesi kur', 'Şimdiki özellik → geçmiş sonuç cümlesi kur', 'Devrik bir yapı kullan (Had I…)'], opening: "Do you ever wonder how your life would look if you'd made different choices?", hint: "If I had studied abroad, I'd probably live in another country now." },
  },

  inversion: {
    scene: [
      ['A', 'How was the hotel?'],
      ['B', 'Never have I seen such a beautiful view.'],
      ['A', 'And the service?'],
      ['B', 'Not only was it fast, but it was also really friendly.'],
    ],
    explain: [
      '**Devrik yapı** vurgu için olumsuz ya da kısıtlayıcı bir ifadeyi başa alır ve soru sırası kullanır: **Never have I** seen…',
      'Sık kullanılanlar: **Never / Rarely / Seldom** have I…, **Not only** did she…, but…, **Hardly / Scarcely** had I… when…, **No sooner** had I… than…, **Only then / Only after** did I…',
      'Yardımcı fiil yoksa do/does/did eklenir: Not only **did he** apologise, but he also paid.',
      'Daha çok yazı ve resmi konuşmada kullanılır; günlük dilde vurgulu anlatımda da duyulur.',
    ],
    mistakes: [
      { wrong: 'Never I have seen this.', right: 'Never have I seen this.', note: 'Yardımcı fiil özneden önce.' },
      { wrong: 'Not only he apologised, but…', right: 'Not only did he apologise, but…', note: 'Did eklenir.' },
      { wrong: 'No sooner had I sat down when the phone rang.', right: 'No sooner had I sat down than the phone rang.', note: 'No sooner … than.' },
    ],
    examples: [
      ['Rarely do we get such good weather in April.', 'Nisanda nadiren böyle güzel hava olur.'],
      ['Hardly had I arrived when it started to rain.', 'Daha yeni varmıştım ki yağmur başladı.'],
      ['Only after the meeting did I understand the problem.', 'Sorunu ancak toplantıdan sonra anladım.'],
      ['Under no circumstances should you open this door.', 'Bu kapıyı hiçbir koşulda açmamalısın.'],
    ],
    exercises: [
      { t: 'choice', q: 'Never ___ such a delicious meal.', opts: ['I have eaten', 'have I eaten', 'I ate'], a: 1, why: 'Never + have I.' },
      { t: 'choice', q: 'Not only ___ late, but she also forgot the tickets.', opts: ['she was', 'was she', 'did she was'], a: 1, why: 'Be ile: was she.' },
      { t: 'gap', q: 'No sooner had we left ___ it started snowing.', a: ['than'], why: 'No sooner … than.' },
      { t: 'gap', q: 'Only then ___ I realise my mistake.', a: ['did'], why: 'Only then + did.' },
      { t: 'order', words: ['do', 'Rarely', 'I', 'TV', 'watch'], a: 'Rarely do I watch TV', why: 'Rarely + do + özne.' },
      { t: 'tr', tr: 'Hayatımda hiç bu kadar yorulmamıştım.', a: ['never in my life have i been so tired', 'never have i been so tired in my life', 'never have i been this tired'], why: 'Never have I been.' },
    ],
    speak: { task: 'Unutamadığın bir deneyimi iki devrik cümleyle vurgulayarak anlat.', example: 'Never have I felt so nervous. Not only did I forget my speech, but I also dropped the microphone.' },
    chat: { partner: { name: 'James', initial: 'J', role: 'a journalist interviewing you about the most impressive trip of your life' }, brief: 'Bir gazeteci hayatının en etkileyici yolculuğunu soruyor. Vurgulu anlat.', goals: ['Never have I… ile başla', 'Not only… but also kullan', 'Hardly / No sooner ile bir an anlat'], opening: 'Thank you for joining us. Tell our readers about the most unforgettable trip of your life.', hint: 'Never have I seen anything as beautiful as Cappadocia at sunrise.' },
  },

  cleft: {
    scene: [
      ['A', 'Do you want a new job?'],
      ['B', "Not exactly. What I really need is more time with my family."],
      ['A', 'So it’s the long hours that bother you?'],
      ['B', "Yes, it's the evenings that I miss."],
    ],
    explain: [
      '**Cleft sentence** (vurgu cümlesi) cümlenin bir kısmını öne çıkarır.',
      '**It is/was … that/who …**: It was **Ayşe** who called, not Elif. It’s **the price** that worries me.',
      '**What … is/was …**: **What I need is** a holiday. **What surprised me was** his reaction.',
      'Konuşmada düzeltme ve vurgu için çok doğaldır: I didn’t lose my wallet. **It was my keys that** I lost.',
    ],
    mistakes: [
      { wrong: 'What I need it is a break.', right: 'What I need is a break.', note: 'Fazladan it yok.' },
      { wrong: 'It was John which helped me.', right: 'It was John who helped me.', note: 'İnsan: who / that.' },
      { wrong: 'The thing what I like is…', right: 'The thing (that) I like is… / What I like is…', note: 'The thing + that.' },
    ],
    examples: [
      ['What I love about this city is the food.', 'Bu şehirde en sevdiğim şey yemekler.'],
      ["It's not the money that matters, it's the people.", 'Önemli olan para değil, insanlar.'],
      ['It was in Rome that we first met.', 'İlk kez Roma’da tanıştık.'],
      ['What happened was that the system crashed.', 'Olan şu: sistem çöktü.'],
    ],
    exercises: [
      { t: 'choice', q: '___ I need right now is a coffee.', opts: ['What', 'That', 'Which'], a: 0, why: 'What … is.' },
      { t: 'choice', q: 'It was my sister ___ told me the news.', opts: ['which', 'who', 'what'], a: 1, why: 'İnsan: who.' },
      { t: 'gap', q: "It's the noise ___ I can't stand.", a: ['that'], why: 'It’s … that.' },
      { t: 'gap', q: 'What surprised me ___ how calm he was.', a: ['was'], why: 'What … was.' },
      { t: 'order', words: ['What', 'I', 'want', 'is', 'some', 'peace'], a: 'What I want is some peace', why: 'What + özne + fiil + is.' },
      { t: 'tr', tr: 'Beni asıl üzen onun yalan söylemesiydi.', a: ['what really upset me was that he lied', 'what upset me was that he lied', 'what really upset me was that she lied', 'what upset me was that she lied', 'what really upset me was his lying'], why: 'What … was that…' },
    ],
    speak: { task: 'İşinde ya da şehrinde en çok sevdiğin ve hiç sevmediğin şeyi cleft cümlelerle anlat.', example: "What I love about my job is the people. It's the commute that I can't stand." },
    chat: { partner: { name: 'Emma', initial: 'E', role: 'a customer service agent who keeps misunderstanding your complaint' }, brief: 'Müşteri hizmetleri seni yanlış anlıyor. Vurgulayarak düzelt.', goals: ['It wasn’t… it was… that… ile düzelt', 'What I need is… ile talebini söyle', 'What happened was… ile olayı anlat'], opening: 'So I understand the problem is with your internet speed, is that right?', hint: "No, it's not the speed. It's the connection that keeps dropping." },
  },

  participle: {
    scene: [
      ['A', 'How did the interview go?'],
      ['B', 'Having prepared for weeks, I felt quite confident.'],
      ['A', 'Did they ask difficult questions?'],
      ['B', 'Not really. Feeling relaxed, I answered everything easily.'],
    ],
    explain: [
      '**Participle clause** iki cümleyi kısaltarak birleştirir, yazıda ve resmi konuşmada akıcılık katar.',
      '**-ing** (aynı anda ya da sebep): **Feeling** tired, I went to bed (yorgun hissettiğim için…). **Walking** home, I saw an accident.',
      '**Having + 3. hal** (önce olan): **Having finished** the work, she left (işi bitirdikten sonra…).',
      '**3. hal** (edilgen anlam): **Built** in 1890, the bridge is now a museum. Dikkat: iki kısmın öznesi aynı olmalı.',
    ],
    mistakes: [
      { wrong: 'Walking to work, the rain started.', right: 'Walking to work, I got caught in the rain.', note: 'Özne aynı olmalı (yağmur yürümüyor).' },
      { wrong: 'Having finish the report, I sent it.', right: 'Having finished the report, I sent it.', note: 'Having + 3. hal.' },
      { wrong: 'Writing in 1850, the book is still popular.', right: 'Written in 1850, the book is still popular.', note: 'Edilgen: written.' },
    ],
    examples: [
      ['Not knowing what to say, I smiled.', 'Ne diyeceğimi bilemeden gülümsedim.'],
      ['Having lived abroad, she understands different cultures.', 'Yurtdışında yaşamış olduğu için farklı kültürleri anlıyor.'],
      ['Made in Italy, these shoes are very expensive.', 'İtalya’da yapılmış bu ayakkabılar çok pahalı.'],
      ['Arriving late, we missed the start of the show.', 'Geç vardığımız için gösterinin başını kaçırdık.'],
    ],
    exercises: [
      { t: 'choice', q: '___ the email, he closed his laptop.', opts: ['Having sent', 'Sent', 'Having send'], a: 0, why: 'Önce olan: having + 3. hal.' },
      { t: 'choice', q: '___ in 1923, the republic celebrated 100 years in 2023.', opts: ['Founding', 'Founded', 'Having founded'], a: 1, why: 'Edilgen anlam: founded.' },
      { t: 'gap', q: '___ (feel) hungry, we stopped at a restaurant.', a: ['feeling'], why: 'Sebep: -ing.' },
      { t: 'gap', q: 'Not ___ the way, I asked a police officer.', a: ['knowing'], why: 'Olumsuz: not + -ing.' },
      { t: 'order', words: ['Having', 'seen', 'the', 'film', 'I', "didn't", 'go'], a: "Having seen the film I didn't go", why: 'Having seen…' },
      { t: 'tr', tr: 'Kahvaltıyı bitirdikten sonra işe gitti.', a: ['having finished breakfast he went to work', 'having finished breakfast she went to work', 'having had breakfast he went to work', 'having had breakfast she went to work'], why: 'Having + 3. hal.' },
    ],
    speak: { task: 'Bugününü participle clause kullanarak iki-üç cümleyle anlat.', example: 'Having slept badly, I woke up late. Rushing to work, I forgot my lunch.' },
    chat: { partner: { name: 'Professor Hall', initial: 'H', role: 'a writing tutor helping you make your sentences more elegant' }, brief: 'Yazı hocası Hall, cümlelerini daha akıcı hale getirmen için seni çalıştırıyor.', goals: ['-ing ile bir sebep cümlesi kur', 'Having + 3. hal ile sıralı iki olay anlat', 'Edilgen bir participle (Built in…) kullan'], opening: "Let's practise. Tell me what you did this morning, but try to join your sentences elegantly.", hint: 'Having had a quick breakfast, I left the house.' },
  },

  'advanced-modals': {
    scene: [
      ['A', "I brought an umbrella, but it didn't rain."],
      ['B', "You needn't have brought it. The forecast was clear."],
      ['A', 'Well, you had better take it tomorrow. They say storms are coming.'],
      ['B', "I'd rather stay at home, to be honest."],
    ],
    explain: [
      '**Needn’t have + 3. hal**: yaptın ama gerek yoktu: You needn’t have cooked (yemek yapmana gerek yoktu). **Didn’t need to** ise genelde yapmadığını anlatır.',
      '**Had better** (’d better) + yalın fiil: güçlü tavsiye ya da uyarı: You’d better leave now or you’ll miss the bus.',
      '**Would rather** + yalın fiil: tercih: I’d rather walk. Başkası için + past: I’d rather you **didn’t** tell anyone.',
      '**It’s (high) time** + past: bir şeyin artık yapılması gerektiğini söyler: It’s time we **went** home.',
    ],
    mistakes: [
      { wrong: 'You had better to go.', right: "You'd better go.", note: 'Had better + yalın fiil.' },
      { wrong: "I'd rather you don't smoke here.", right: "I'd rather you didn't smoke here.", note: 'Başkası için past.' },
      { wrong: "It's time we go.", right: "It's time we went.", note: 'It’s time + past.' },
    ],
    examples: [
      ["You needn't have waited for me.", 'Beni beklemene gerek yoktu.'],
      ["We'd better book a table. It gets busy.", 'Masa ayırtsak iyi olur, kalabalık oluyor.'],
      ["I'd rather have tea than coffee.", 'Kahve yerine çay tercih ederim.'],
      ["It's high time you found a new job.", 'Artık yeni bir iş bulmanın zamanı geldi.'],
    ],
    exercises: [
      { t: 'choice', q: "You ___ bought flowers. That's so kind, but not necessary!", opts: ["needn't have", "mustn't have", "hadn't better"], a: 0, why: 'Gereksiz yapılmış: needn’t have.' },
      { t: 'choice', q: "It's high time we ___ a decision.", opts: ['make', 'made', 'will make'], a: 1, why: 'It’s time + past.' },
      { t: 'gap', q: "You'd better ___ (not / be) late again.", a: ['not be'], why: 'Had better not + fiil.' },
      { t: 'gap', q: "I'd rather ___ at home tonight. (stay)", a: ['stay'], why: 'Would rather + yalın.' },
      { t: 'order', words: ["I'd", 'rather', 'you', "didn't", 'call', 'me', 'at', 'night'], a: "I'd rather you didn't call me at night", why: 'Başkası için past.' },
      { t: 'tr', tr: 'Taksi tutmana gerek yoktu, seni alırdım.', a: ["you needn't have taken a taxi i would have picked you up", "you needn't have taken a taxi i'd have picked you up", "you needn't have got a taxi i would have picked you up"], why: 'Needn’t have taken.' },
    ],
    speak: { task: 'Bir arkadaşına tavsiye ver (had better), bir tercihini söyle (would rather) ve gereksiz yaptığın bir şeyi anlat (needn’t have).', example: "You'd better see a doctor. I'd rather stay in tonight. I needn't have bought so much food." },
    chat: { partner: { name: 'Uncle Pete', initial: 'P', role: 'a slightly bossy but kind uncle giving advice before your big move abroad' }, brief: 'Yurtdışına taşınıyorsun, Pete amcan sürekli tavsiye veriyor. Kibarca karşılık ver.', goals: ['Had better ile bir uyarıya cevap ver', 'Would rather ile kendi tercihini söyle', 'Needn’t have ile bir şeye gerek olmadığını söyle'], opening: "So, you're really leaving next week? You'd better pack warm clothes, it's cold there!", hint: "Thanks, but I'd rather buy clothes there." },
  },

  'future-in-past': {
    scene: [
      ['A', 'I thought you were going to call me yesterday.'],
      ['B', 'I was going to, but my phone died.'],
      ['A', 'You said you would be free after six.'],
      ['B', "I know. I didn't know the meeting would last so long."],
    ],
    explain: [
      '**Geçmişte gelecek**: geçmişteki bir anda gelecek olarak görülen şeyleri anlatır.',
      '**Was/were going to**: niyet vardı ama çoğu zaman olmadı: I was going to call you, but I forgot.',
      '**Would**: geçmişten bakınca gelecek ya da tahmin: I knew she **would** love it. He promised he **would** help.',
      '**Was about to** (tam yapmak üzereydim) ve **was to** (kader/plan, edebi): I was about to leave when you called. They were never to meet again.',
    ],
    mistakes: [
      { wrong: 'I was going to called you.', right: 'I was going to call you.', note: 'Going to + yalın.' },
      { wrong: 'I knew you will like it.', right: 'I knew you would like it.', note: 'Geçmişten bakınca would.' },
      { wrong: 'I was about leaving.', right: 'I was about to leave.', note: 'About to + yalın.' },
    ],
    examples: [
      ['We were going to buy a house, but prices went up.', 'Ev alacaktık ama fiyatlar yükseldi.'],
      ['I had a feeling it would be a long day.', 'Uzun bir gün olacağını hissetmiştim.'],
      ['I was just about to text you!', 'Tam sana mesaj atmak üzereydim!'],
      ['Little did they know that they were to become famous.', 'Ünlü olacaklarından haberleri yoktu.'],
    ],
    exercises: [
      { t: 'choice', q: 'I ___ go to the gym, but I was too tired.', opts: ['was going to', 'will', 'am going to'], a: 0, why: 'Olmayan niyet.' },
      { t: 'choice', q: 'She promised she ___ be on time.', opts: ['will', 'would', 'is going to'], a: 1, why: 'Geçmişten bakınca would.' },
      { t: 'gap', q: 'I was ___ to leave when it started raining. (tam … üzereydim)', a: ['about'], why: 'Was about to.' },
      { t: 'gap', q: 'Nobody expected that the film ___ win the prize.', a: ['would'], why: 'Geçmişteki beklenti: would.' },
      { t: 'order', words: ['were', 'We', 'going', 'to', 'tell', 'you'], a: 'We were going to tell you', why: 'Were going to + fiil.' },
      { t: 'tr', tr: 'Seni arayacaktım ama unuttum.', a: ['i was going to call you but i forgot'], why: 'Was going to.' },
    ],
    speak: { task: 'Planladığın ama yapamadığın iki şeyi ve neden olmadığını anlat.', example: "I was going to learn the guitar last year, but I never found the time. I thought it would be easy!" },
    chat: { partner: { name: 'Anna', initial: 'A', role: 'a friend disappointed that you missed her birthday dinner' }, brief: 'Arkadaşın Anna’nın doğum günü yemeğini kaçırdın. Ne planladığını ve neden olmadığını açıkla.', goals: ['Was going to ile planını söyle', 'Would ile geçmişteki bir beklentiyi söyle', 'Was about to ile bir anı anlat'], opening: "So… you didn't come on Saturday. What happened?", hint: "I'm so sorry. I was going to come, but my flight was delayed." },
  },

  ellipsis: {
    scene: [
      ['A', "I'm really tired today."],
      ['B', 'So am I. Are you coming to the party tonight?'],
      ['A', "I hope not! Well, I might. Are you?"],
      ['B', "I'd like to, but I don't think so."],
    ],
    explain: [
      'Doğal İngilizcede tekrar edilen kısımlar atılır (**ellipsis**) ya da kısa kelimelerle değiştirilir (**substitution**).',
      'Katılma: **So do I / Neither do I / So am I / Neither can I** (yardımcı fiil öznenin önüne). "Ben de" için resmi olmayan **Me too / Me neither**.',
      '**so / not** ile cevap: I think **so**, I hope **so**, I don’t think **so**, I hope **not**, I’m afraid **not**.',
      'Fiil tekrarı yerine yardımcı fiil ya da **to**: I can’t swim, but my sister **can**. I wanted to go, but I didn’t want **to**.',
    ],
    mistakes: [
      { wrong: 'I like jazz. — So I do.', right: 'I like jazz. — So do I.', note: 'So + yardımcı fiil + özne.' },
      { wrong: "I don't think it.", right: "I don't think so.", note: 'Think so.' },
      { wrong: 'I hope no.', right: 'I hope not.', note: 'Hope not.' },
    ],
    examples: [
      ["I haven't been to Japan. — Neither have I.", '"Japonya’ya gitmedim." "Ben de."'],
      ['Will it rain? — I hope not.', '"Yağmur yağacak mı?" "Umarım yağmaz."'],
      ["She said she'd help, and she did.", 'Yardım edeceğini söyledi, etti de.'],
      ['You can come if you want to.', 'İstersen gelebilirsin.'],
    ],
    exercises: [
      { t: 'choice', q: "I can't swim. — ___", opts: ['Neither can I.', 'So can I.', "Neither I can't."], a: 0, why: 'Olumsuza katılma.' },
      { t: 'choice', q: 'Is the shop open on Sunday? — I think ___.', opts: ['it', 'so', 'yes'], a: 1, why: 'I think so.' },
      { t: 'gap', q: 'I loved the film. — So ___ I.', a: ['did'], why: 'Past simple: did.' },
      { t: 'gap', q: 'Are we going to be late? — I hope ___.', a: ['not'], why: 'Olumsuz umut: not.' },
      { t: 'order', words: ['I', "don't", 'think', 'so'], a: "I don't think so", why: 'Kalıp.' },
      { t: 'tr', tr: '"Yorgunum." "Ben de."', a: ["i'm tired so am i", 'i am tired so am i', "i'm tired me too"], why: 'So am I.' },
    ],
    speak: { task: 'Arkadaşının söylediği üç cümleye kısa ve doğal cevaplar ver (So do I, I hope so, I don’t think so…).', example: 'I love summer. — So do I! Will it be hot tomorrow? — I hope so.' },
    chat: { partner: { name: 'Liam', initial: 'L', role: 'a chatty colleague making lots of small statements and questions' }, brief: 'Konuşkan iş arkadaşın Liam ile kısa ve doğal cevaplarla sohbet et.', goals: ['So / Neither ile katıl', 'I think so / I hope not gibi bir cevap ver', 'Fiili tekrarlamadan cevap ver (I can / I didn’t want to)'], opening: "Ugh, I hate Mondays. Don't you?", hint: 'So do I! Especially rainy Mondays.' },
  },

  hedging: {
    scene: [
      ['A', 'Is the new plan going to work?'],
      ['B', 'It seems to be working so far, but it might be a bit early to say.'],
      ['A', 'Are the clients happy?'],
      ['B', 'They tend to be cautious. I would say most of them are fairly positive.'],
    ],
    explain: [
      '**Hedging** fikirleri kesin değil yumuşak söylemektir; İngilizcede kibar ve profesyonel duyulur.',
      'Görünüş fiilleri: **It seems / appears that…, It seems to be…** Genelleme: **tend to** (eğilimindedir).',
      'Yumuşatıcı kelimeler: **quite, fairly, a bit, somewhat, probably, possibly, perhaps**. Kişisel çerçeve: **I would say…, I’m not sure, but…, It could be argued that…**',
      'Eleştiriyi yumuşatma: "It’s bad" yerine **It’s not ideal / It could be better / I’m not sure it works**.',
    ],
    mistakes: [
      { wrong: 'Your idea is wrong.', right: "I'm not sure that idea would work.", note: 'Doğrudan eleştiri kaba duyulabilir.' },
      { wrong: 'He seems that he is tired.', right: 'He seems (to be) tired. / It seems that he is tired.', note: 'Kalıplar karışmasın.' },
      { wrong: 'People tend being late.', right: 'People tend to be late.', note: 'Tend to + yalın.' },
    ],
    examples: [
      ['It seems that we have a small problem.', 'Görünüşe göre küçük bir sorunumuz var.'],
      ['Prices tend to rise in summer.', 'Fiyatlar yazın artma eğiliminde.'],
      ["I'd say it's a fairly good result.", 'Oldukça iyi bir sonuç diyebilirim.'],
      ['It could be argued that the plan is too ambitious.', 'Planın fazla iddialı olduğu söylenebilir.'],
    ],
    exercises: [
      { t: 'choice', q: 'It ___ that the train is delayed.', opts: ['seems', 'tends', 'would'], a: 0, why: 'It seems that…' },
      { t: 'choice', q: 'Small businesses ___ suffer more in a crisis.', opts: ['tend to', 'tend', 'are tending'], a: 0, why: 'Tend to + fiil.' },
      { t: 'gap', q: "I ___ say the meeting went quite well. (kibar görüş)", a: ['would', "'d"], why: 'I would say.' },
      { t: 'gap', q: 'The results are ___ positive, but not perfect. (oldukça)', a: ['fairly', 'quite', 'rather'], why: 'Yumuşatıcı.' },
      { t: 'order', words: ["I'm", 'not', 'sure', 'it', 'would', 'work'], a: "I'm not sure it would work", why: 'Yumuşak eleştiri.' },
      { t: 'tr', tr: 'Görünüşe göre bir yanlış anlaşılma olmuş.', a: ['it seems there has been a misunderstanding', 'it seems that there has been a misunderstanding', 'there seems to have been a misunderstanding', 'it seems there was a misunderstanding'], why: 'It seems…' },
    ],
    speak: { task: 'Bir iş arkadaşının fikrine katılmıyorsun. Kibar ve yumuşak bir dille itirazını söyle.', example: "I'd say it's a good idea in general, but I'm not sure the timing is right. It might be a bit early." },
    chat: { partner: { name: 'Ms. Carter', initial: 'C', role: 'a senior manager asking for your opinion on her risky new strategy' }, brief: 'Yöneticin Carter yeni stratejisini soruyor. Kaba olmadan şüphelerini söyle.', goals: ['It seems… ile bir gözlem söyle', 'Tend to ile bir genelleme yap', 'Yumuşak bir eleştiri yap (I’m not sure… / It might be…)'], opening: "I'd like your honest opinion on the new strategy. What do you think?", hint: "It seems promising, but I'm not sure our team has enough time." },
  },

  register: {
    scene: [
      ['A', '(email) I am writing to enquire about the position advertised on your website.'],
      ['B', '(message to a friend) Hey! Saw the job ad, gonna apply. Wish me luck!'],
      ['A', '(email) I would be grateful if you could send me further details.'],
      ['B', '(message) Can you send me the info? Thanks!'],
    ],
    explain: [
      '**Üslup (register)**: aynı şey resmi ve gündelik olarak çok farklı söylenir. Doğru üslubu seçmek ileri seviyenin en önemli işaretlerinden biri.',
      'Resmi dil: uzun kalıplar, Latin kökenli kelimeler, kısaltmasız yazım: **request, assist, enquire, purchase, I would be grateful if…**',
      'Gündelik dil: phrasal verb, kısaltma ve kısa cümleler: **ask for, help, find out, buy, Can you…?**',
      'Ara üslup (nötr) çoğu iş e-postası için idealdir: **Could you please…? Thanks in advance. Let me know if…**',
    ],
    mistakes: [
      { wrong: 'Hey Mr. Smith, wanna meet tomorrow?', right: 'Dear Mr Smith, would you be available to meet tomorrow?', note: 'Resmi kişiye gündelik dil.' },
      { wrong: 'I would be grateful if you could pass the salt.', right: 'Could you pass the salt?', note: 'Gündelik ortama fazla resmi.' },
      { wrong: 'Dear Sir, I want the money back.', right: 'Dear Sir or Madam, I would like to request a refund.', note: 'Want yerine would like / request.' },
    ],
    examples: [
      ['I am writing to complain about… / Just wanted to say I’m not happy with…', 'Şikayet: resmi / gündelik.'],
      ['Please find attached… / Here’s the file.', 'Ek: resmi / gündelik.'],
      ['I look forward to hearing from you. / Talk soon!', 'Kapanış: resmi / gündelik.'],
      ['We regret to inform you that… / Sorry, but…', 'Kötü haber: resmi / gündelik.'],
    ],
    exercises: [
      { t: 'choice', q: 'Resmi e-posta: "I would like to ___ about your prices."', opts: ['enquire', 'ask around', 'check out'], a: 0, why: 'Resmi: enquire.' },
      { t: 'choice', q: 'Arkadaşa mesaj: "___ you at 8?"', opts: ['Shall I collect', 'Pick', 'Pick you up'], a: 0, why: 'Hepsi arasında doğru gramer bu; gündelikte "Shall I pick you up" da olur.' },
      { t: 'gap', q: 'Resmi kapanış: I look forward ___ hearing from you.', a: ['to'], why: 'Look forward to + -ing.' },
      { t: 'gap', q: 'Resmi: Please find ___ my CV.', a: ['attached'], why: 'Please find attached.' },
      { t: 'order', words: ['I', 'would', 'be', 'grateful', 'if', 'you', 'could', 'help'], a: 'I would be grateful if you could help', why: 'Resmi rica kalıbı.' },
      { t: 'tr', tr: '(Resmi) Geri ödeme talep etmek istiyorum.', a: ['i would like to request a refund', "i'd like to request a refund"], why: 'Request a refund.' },
    ],
    speak: { task: 'Aynı isteği iki kez söyle: önce patronuna resmi, sonra arkadaşına gündelik (ör. yarın izin istemek).', example: "Formal: Would it be possible for me to take tomorrow off? Informal: Hey, can I take tomorrow off?" },
    chat: { partner: { name: 'Mr. Whitfield', initial: 'W', role: 'a formal hotel manager handling your complaint, who becomes friendly later' }, brief: 'Otel müdürüne resmi bir dille şikâyetini ilet; o samimileşince sen de üslubunu ayarla.', goals: ['Resmi bir kalıpla şikâyet et (I am writing to… / I would like to…)', 'Resmi bir rica yap (I would be grateful if…)', 'Sohbet samimileşince gündelik bir cümle kur'], opening: 'Good afternoon. I understand you wished to speak with the manager. How may I be of assistance?', hint: 'Good afternoon. I would like to make a complaint about my room.' },
  },
};
