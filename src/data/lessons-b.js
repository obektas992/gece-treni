// Remaining B1 lessons and the B2 line.
export const b1b2 = {
  possibility: {
    scene: [
      ['A', 'Where is Tom? He is not answering.'],
      ['B', 'He might be on the train. The signal is bad there.'],
      ['A', 'Or he may be asleep. He worked late.'],
      ['B', 'It could be both!'],
    ],
    explain: [
      '**Might, may, could** + yalın fiil "olabilir, belki" anlamı verir: He might be late = Belki geç kalır / geç kalabilir.',
      'Üçü de yaklaşık aynı olasılığı anlatır; may biraz daha resmi, might en yaygın.',
      'Olumsuz: **might not / may not** ("olmayabilir"). Dikkat: **couldn’t** olasılık değil "imkânsız" anlamı verir: That couldn’t be true.',
      'Günlük konuşmada **maybe** ile de söylenebilir: Maybe he’s on the train = He might be on the train.',
    ],
    mistakes: [
      { wrong: 'He might comes later.', right: 'He might come later.', note: 'Modal + yalın fiil.' },
      { wrong: 'It may to rain.', right: 'It may rain.', note: 'To yok.' },
      { wrong: 'Maybe he might be late.', right: 'He might be late. / Maybe he will be late.', note: 'İkisini birlikte kullanma.' },
    ],
    examples: [
      ['I might go to the party, but I’m not sure.', 'Partiye gidebilirim ama emin değilim.'],
      ['Take an umbrella. It may rain later.', 'Şemsiye al. Sonra yağmur yağabilir.'],
      ['The shop might not be open on Sunday.', 'Dükkan pazar günü açık olmayabilir.'],
      ['This could be a good chance for you.', 'Bu senin için iyi bir fırsat olabilir.'],
    ],
    exercises: [
      { t: 'choice', q: "I'm not sure, but I ___ visit my parents this weekend.", opts: ['might', 'must', 'should'], a: 0, why: 'Emin değil: might.' },
      { t: 'choice', q: 'She ___ not come. She feels ill.', opts: ['may', 'can', 'will'], a: 0, why: 'Olumsuz olasılık: may not.' },
      { t: 'gap', q: "Don't wait for me. I ___ be late. (olabilir)", a: ['might', 'may', 'could'], why: 'Olasılık.' },
      { t: 'gap', q: 'That ___ be true! I saw him yesterday. (imkânsız)', a: ["can't", "couldn't", 'cannot'], why: 'İmkânsızlık: can’t / couldn’t.' },
      { t: 'order', words: ['might', 'We', 'a', 'taxi', 'need'], a: 'We might need a taxi', why: 'Özne + might + fiil.' },
      { t: 'tr', tr: 'Yarın kar yağabilir.', a: ['it might snow tomorrow', 'it may snow tomorrow', 'it could snow tomorrow'], why: 'Might + snow.' },
    ],
    speak: { task: 'Bu hafta sonu ne yapabilirsin? Emin olmadığın iki planı anlat.', example: "I might go to the cinema, or I may just stay at home and rest." },
    chat: { partner: { name: 'Zoe', initial: 'Z', role: 'a friend planning a weekend trip with you and the weather is uncertain' }, brief: 'Zoe ile hafta sonu gezisini planlıyorsunuz ama hava belirsiz.', goals: ['Bir olasılığı söyle (might…)', 'Olumsuz bir olasılık söyle (might not…)', 'B planı öner (We could…)'], opening: "The forecast isn't great. What do you think, should we still go?", hint: 'It might rain, but we could take umbrellas.' },
  },

  passive: {
    scene: [
      ['A', 'This bridge is beautiful. When was it built?'],
      ['B', 'It was built in 1890. It was designed by a French engineer.'],
      ['A', 'Is it still used by cars?'],
      ['B', 'No, it is only used by people on foot now.'],
    ],
    explain: [
      '**Passive** (edilgen) yapıda önemli olan eylemi kimin yaptığı değil, eylemin kendisi ya da etkilenen şeydir: "Köprü 1890’da yapıldı."',
      'Kalıp: **be + fiilin 3. hali**: is made, was built, has been sold, will be finished.',
      'Yapanı söylemek istersek **by** kullanılır: It was painted by Picasso. Ama çoğu zaman gerek yoktur.',
      'Haberlerde, talimatlarda ve resmi dilde çok yaygındır: English is spoken here. My car was stolen.',
    ],
    mistakes: [
      { wrong: 'The car was stole.', right: 'The car was stolen.', note: '3. hal: stolen.' },
      { wrong: 'This house built in 1990.', right: 'This house was built in 1990.', note: 'Be eksik.' },
      { wrong: 'I was born at 1990.', right: 'I was born in 1990.', note: 'Born passive’dir; yılda in.' },
    ],
    examples: [
      ['The museum is closed on Mondays.', 'Müze pazartesileri kapalıdır.'],
      ['My bag was stolen at the station.', 'Çantam istasyonda çalındı.'],
      ['The results will be announced tomorrow.', 'Sonuçlar yarın açıklanacak.'],
      ['Breakfast is served from 7 to 10.', 'Kahvaltı 7’den 10’a kadar servis edilir.'],
    ],
    exercises: [
      { t: 'choice', q: 'Rice ___ in many countries.', opts: ['grows', 'is grown', 'is grow'], a: 1, why: 'Be + 3. hal.' },
      { t: 'choice', q: 'The window ___ yesterday.', opts: ['was broken', 'is broken', 'broke by'], a: 0, why: 'Geçmiş passive.' },
      { t: 'gap', q: 'This song was written ___ my favourite singer.', a: ['by'], why: 'Yapan: by.' },
      { t: 'gap', q: 'The new hospital will ___ opened next year.', a: ['be'], why: 'Will be + 3. hal.' },
      { t: 'order', words: ['made', 'is', 'Cheese', 'from', 'milk'], a: 'Cheese is made from milk', why: 'Özne + is + made.' },
      { t: 'tr', tr: 'Telefonum çalındı.', a: ['my phone was stolen', 'my phone has been stolen'], why: 'Was stolen.' },
    ],
    speak: { task: 'Yaşadığın şehirde ünlü bir yapı ya da yemek hakkında passive ile bilgi ver.', example: 'The Galata Tower was built in the 14th century. It is visited by thousands of people.' },
    chat: { partner: { name: 'Officer Grant', initial: 'G', role: 'a police officer taking a report about your stolen bike' }, brief: 'Bisikletin çalındı, polise anlatıyorsun.', goals: ['Ne çalındığını söyle (was stolen)', 'Ne zaman ve nerede olduğunu söyle', 'Bir sonraki adımı sor (Will it be…?)'], opening: 'Good afternoon. How can I help you?', hint: 'My bike was stolen this morning.' },
  },

  phrasal: {
    scene: [
      ['A', "I can't find my keys. Can you look for them in the kitchen?"],
      ['B', 'Sure. Did you check your coat? Maybe you put them in your pocket.'],
      ['A', 'Oh no, I gave up and called a locksmith!'],
      ['B', 'Call him back and tell him not to come.'],
    ],
    explain: [
      '**Phrasal verb** fiil + küçük bir kelimeden (up, out, off, on…) oluşur ve çoğu zaman yeni bir anlam taşır: give **up** = vazgeçmek, run **out of** = tükenmek.',
      'Günlük konuşmada çok sık kullanılır; resmi kelimelerden daha doğal duyulur: "find out" (öğrenmek) yerine "discover" daha resmidir.',
      'Bazıları ayrılabilir: turn **off** the light = turn the light **off**. Nesne zamir ise mutlaka araya girer: turn **it** off (turn off it değil).',
      'Ezberlemenin en iyi yolu kalıp olarak, örnek cümleyle öğrenmek.',
    ],
    mistakes: [
      { wrong: 'Turn off it.', right: 'Turn it off.', note: 'Zamir araya girer.' },
      { wrong: 'I gave up to smoke.', right: 'I gave up smoking.', note: 'Give up + -ing.' },
      { wrong: 'Can you pick me?', right: 'Can you pick me up?', note: 'Up eksik.' },
    ],
    examples: [
      ['We ran out of coffee.', 'Kahvemiz bitti.'],
      ['Can you pick me up at the station?', 'Beni istasyondan alabilir misin?'],
      ['I need to find out the price first.', 'Önce fiyatı öğrenmem lazım.'],
      ['Hold on, I’m coming.', 'Bekle, geliyorum.'],
    ],
    exercises: [
      { t: 'choice', q: 'Please ___ your shoes before you come in.', opts: ['take off', 'take on', 'take out'], a: 0, why: 'Çıkarmak: take off.' },
      { t: 'choice', q: "Don't ___! You can do it.", opts: ['give up', 'give out', 'give in to'], a: 0, why: 'Vazgeçme: give up.' },
      { t: 'gap', q: "The music is loud. Can you turn it ___?", a: ['down'], why: 'Sesi kısmak: turn down.' },
      { t: 'gap', q: 'I get ___ at 7 every day.', a: ['up'], why: 'Kalkmak: get up.' },
      { t: 'order', words: ['the', 'up', 'Look', 'word', 'dictionary', 'in', 'the'], a: 'Look up the word in the dictionary', why: 'Look up = sözlükte bakmak.' },
      { t: 'tr', tr: 'Sütümüz bitti.', a: ['we ran out of milk', "we've run out of milk", 'we have run out of milk'], why: 'Run out of.' },
    ],
    speak: { task: 'Sabah rutinini en az üç phrasal verb ile anlat (wake up, get up, put on…).', example: 'I wake up at 7, I get up quickly, put on my clothes and set off for work.' },
    chat: { partner: { name: 'Ryan', initial: 'R', role: 'a flatmate organising chores with you' }, brief: 'Ev arkadaşın Ryan ile ev işlerini paylaşıyorsunuz.', goals: ['Bir şeyin bittiğini söyle (run out of)', 'Ryan’dan bir iş iste (pick up / take out…)', 'Yapacağın bir işi söyle (I’ll clean up…)'], opening: 'OK, the flat is a mess. What do we need to do?', hint: "We've run out of milk. Can you pick some up?" },
  },

  'perfect-continuous': {
    scene: [
      ['A', 'You look tired.'],
      ['B', "I've been working on this report all day."],
      ['A', 'How long have you been doing it?'],
      ['B', "Since 9 o'clock! I haven't had lunch yet."],
    ],
    explain: [
      '**Present perfect continuous** (have been + -ing) geçmişte başlayıp hâlâ süren ya da az önce biten ve etkisi görülen eylemleri anlatır.',
      'Süreyi vurgular: How long have you been waiting? I’ve been learning English **for** two years / **since** 2023.',
      'Sonucu görünen yakın eylemler: You’re wet. Have you been running? (Islaksın, koşuyor muydun?)',
      'Ne kadar tamamlandığını söylüyorsak present perfect simple: I’ve **read** 3 books. Süreç önemliyse continuous: I’ve **been reading** all morning.',
    ],
    mistakes: [
      { wrong: 'I am waiting here for an hour.', right: "I've been waiting here for an hour.", note: 'Süre + hâlâ: perfect continuous.' },
      { wrong: "I've been knowing him for years.", right: "I've known him for years.", note: 'Know -ing almaz.' },
      { wrong: 'She has been living here since three years.', right: 'She has been living here for three years.', note: 'Süre: for.' },
    ],
    examples: [
      ['It has been raining all day.', 'Bütün gün yağmur yağıyor.'],
      ['How long have you been working here?', 'Ne zamandır burada çalışıyorsun?'],
      ["I've been trying to call you!", 'Seni arayıp duruyorum!'],
      ["We've been living in this flat since 2020.", '2020’den beri bu dairede oturuyoruz.'],
    ],
    exercises: [
      { t: 'choice', q: 'I ___ for the bus for 20 minutes.', opts: ['wait', 'am waiting', "'ve been waiting"], a: 2, why: 'Süre + hâlâ.' },
      { t: 'choice', q: "Your eyes are red. ___ you been crying?", opts: ['Have', 'Did', 'Are'], a: 0, why: 'Have you been + -ing.' },
      { t: 'gap', q: "She's been studying English ___ 2019.", a: ['since'], why: 'Başlangıç noktası: since.' },
      { t: 'gap', q: "I've ___ (know) her since school.", a: ['known'], why: 'Know: simple.' },
      { t: 'order', words: ['have', 'How', 'long', 'you', 'been', 'learning', 'English'], a: 'How long have you been learning English', why: 'How long + have + been + -ing.' },
      { t: 'tr', tr: 'İki saattir bekliyorum.', a: ["i've been waiting for two hours", 'i have been waiting for two hours', "i've been waiting for 2 hours", 'i have been waiting for 2 hours'], why: 'For + süre.' },
    ],
    speak: { task: 'Ne zamandır şu anki işini yapıyorsun, nerede oturuyorsun, İngilizce çalışıyorsun?', example: "I've been working as a designer for five years and I've been living in Ankara since 2021." },
    chat: { partner: { name: 'Hannah', initial: 'H', role: 'an old friend you meet by chance after many years' }, brief: 'Yıllar sonra eski bir arkadaşınla karşılaştın. Bu süre içinde neler yaptığını anlat.', goals: ['Ne zamandır bir yerde yaşadığını söyle', 'Ne zamandır bir işi yaptığını söyle', 'Hannah’ya "How long have you been…?" diye sor'], opening: "Oh my God, is that you? It's been ages! What have you been doing?", hint: "I've been living in Izmir for three years." },
  },

  'past-perfect': {
    scene: [
      ['A', 'Did you catch the train?'],
      ['B', 'No! When I got to the station, the train had already left.'],
      ['A', 'Oh no. What did you do?'],
      ['B', "I took a taxi. I'd never paid so much for a taxi before!"],
    ],
    explain: [
      '**Past perfect** (had + 3. hal) geçmişteki bir olaydan **daha önce** olmuş şeyi anlatır: "İstasyona vardığımda tren çoktan gitmişti."',
      'Genelde iki geçmiş olay vardır; önce olan past perfect, sonra olan past simple: When I arrived, the film **had started**.',
      'Already, just, never, before, by the time ile sık gelir.',
      'Olaylar sırayla anlatılıyorsa past simple yeterli: I woke up, had breakfast and left.',
    ],
    mistakes: [
      { wrong: 'When I arrived, the film already started.', right: 'When I arrived, the film had already started.', note: 'Önceki olay: had started.' },
      { wrong: 'I had went there before.', right: 'I had been there before.', note: '3. hal: gone/been.' },
      { wrong: 'He told me he has lost his job.', right: 'He told me he had lost his job.', note: 'Geçmişten önce: had.' },
    ],
    examples: [
      ["I'd never seen snow before I moved to Erzurum.", 'Erzurum’a taşınmadan önce hiç kar görmemiştim.'],
      ['By the time we arrived, everyone had gone home.', 'Biz vardığımızda herkes eve gitmişti.'],
      ['She was tired because she had worked all night.', 'Bütün gece çalıştığı için yorgundu.'],
      ['Had you met him before the party?', 'Partiden önce onunla tanışmış mıydın?'],
    ],
    exercises: [
      { t: 'choice', q: 'When I got home, my wife ___ dinner.', opts: ['already cooked', 'had already cooked', 'has already cooked'], a: 1, why: 'Önceki olay.' },
      { t: 'choice', q: "I didn't go to the film because I ___ it.", opts: ['had seen', 'have seen', 'see'], a: 0, why: 'Daha önce görmüştüm.' },
      { t: 'gap', q: 'By the time the police came, the thief ___ escaped.', a: ['had'], why: 'Had + 3. hal.' },
      { t: 'gap', q: "I'd never ___ (eat) sushi before that night.", a: ['eaten'], why: '3. hal: eaten.' },
      { t: 'order', words: ['had', 'The', 'already', 'shop', 'closed'], a: 'The shop had already closed', why: 'Had + already + 3. hal.' },
      { t: 'tr', tr: 'Oraya daha önce hiç gitmemiştim.', a: ["i had never been there before", "i'd never been there before"], why: 'Had never been.' },
    ],
    speak: { task: 'Kötü giden bir günü anlat: biri geldiğinde ne olmuştu, sen varınca ne olmuştu?', example: 'When I got to the airport, my flight had already been cancelled.' },
    chat: { partner: { name: 'Lucy', initial: 'L', role: 'a friend asking about your disastrous holiday' }, brief: 'Tatilin kötü geçti. Lucy ne olduğunu soruyor.', goals: ['Bir olaydan önce olan bir şeyi anlat (had…)', 'By the time veya when ile bir cümle kur', 'Daha önce hiç yaşamadığın bir şeyi söyle (I’d never…)'], opening: 'So how was the holiday? You look a bit stressed!', hint: 'When we arrived, the hotel had given our room to someone else.' },
  },

  wish: {
    scene: [
      ['A', 'I wish I had more free time.'],
      ['B', 'Me too. If I had known the job was so busy, I would have chosen another one.'],
      ['A', 'Do you regret it?'],
      ['B', 'A bit. I wish I had asked more questions in the interview.'],
    ],
    explain: [
      '**Wish + past simple** şimdiki bir durumun farklı olmasını istemek: I wish I **had** a car (keşke arabam olsa). Be için resmi dilde **were**: I wish I were taller.',
      '**Wish + past perfect** geçmişe dair pişmanlık: I wish I **had studied** harder (keşke daha çok çalışsaydım).',
      '**Third conditional** geçmişte olmayan bir durumu ve sonucunu anlatır: If I **had known**, I **would have come** (bilseydim gelirdim).',
      'Başkasının davranışından şikâyet: I wish you **would** stop talking.',
    ],
    mistakes: [
      { wrong: 'I wish I have a car.', right: 'I wish I had a car.', note: 'Şimdi için past simple.' },
      { wrong: 'If I would have known, I would come.', right: 'If I had known, I would have come.', note: 'If kısmında had + 3. hal.' },
      { wrong: 'I wish I didn’t eat so much yesterday.', right: "I wish I hadn't eaten so much yesterday.", note: 'Geçmiş: past perfect.' },
    ],
    examples: [
      ['I wish I could speak English fluently.', 'Keşke akıcı İngilizce konuşabilsem.'],
      ["I wish I hadn't said that.", 'Keşke onu söylemeseydim.'],
      ['If we had left earlier, we wouldn’t have missed the plane.', 'Daha erken çıksaydık uçağı kaçırmazdık.'],
      ['I wish it would stop raining.', 'Keşke yağmur dursa.'],
    ],
    exercises: [
      { t: 'choice', q: 'I wish I ___ closer to my work.', opts: ['live', 'lived', 'will live'], a: 1, why: 'Şimdi için past.' },
      { t: 'choice', q: 'If you ___ me, I would have helped you.', opts: ['told', 'had told', 'would tell'], a: 1, why: 'Third conditional.' },
      { t: 'gap', q: "I wish I ___ (not / buy) this phone. It's terrible.", a: ["hadn't bought", 'had not bought'], why: 'Geçmiş pişmanlık.' },
      { t: 'gap', q: 'If she had studied, she would ___ passed.', a: ['have'], why: 'Would have + 3. hal.' },
      { t: 'order', words: ['I', 'wish', 'I', 'could', 'come'], a: 'I wish I could come', why: 'Wish + could.' },
      { t: 'tr', tr: 'Keşke daha çok zamanım olsa.', a: ['i wish i had more time'], why: 'Wish + had.' },
    ],
    speak: { task: 'Hayatında değiştirmek istediğin bir şeyi ve geçmişte farklı yapmak istediğin bir şeyi anlat.', example: "I wish I lived by the sea. I wish I had started learning English earlier." },
    chat: { partner: { name: 'Olivia', initial: 'O', role: 'a friend chatting about regrets and dreams over tea' }, brief: 'Olivia ile çay içerken keşkelerinizi konuşuyorsunuz.', goals: ['Şimdiki bir keşke söyle (I wish I had/were…)', 'Geçmişe dair bir keşke söyle (I wish I had…)', 'If I had… I would have… cümlesi kur'], opening: "Sometimes I think about how different life could be. Do you ever have regrets?", hint: 'I wish I had travelled more when I was younger.' },
  },

  reported: {
    scene: [
      ['A', 'What did the doctor say?'],
      ['B', 'She said I needed to rest for a week.'],
      ['A', 'Did she give you any medicine?'],
      ['B', 'She told me to take these pills twice a day.'],
    ],
    explain: [
      '**Reported speech** birinin söylediğini aktarır. Genelde zaman bir adım geriye gider: "I am tired" → He said he **was** tired.',
      'Değişim: present → past, past / present perfect → past perfect, will → would, can → could.',
      '**Say** ile kime söylendiği belirtilmez; **tell** ile kişi gelir: He said that… / He told **me** that…',
      'Sorular düz cümle sırasına döner: "Where do you live?" → She asked where I **lived**. Evet/hayır sorusunda **if**: She asked if I was ready. Ricalarda **to**: He told me to wait.',
    ],
    mistakes: [
      { wrong: 'He said me that he was busy.', right: 'He told me that he was busy.', note: 'Kişi varsa tell.' },
      { wrong: 'She asked where did I live.', right: 'She asked where I lived.', note: 'Soru sırası düzelir.' },
      { wrong: 'He told me wait.', right: 'He told me to wait.', note: 'Tell + kişi + to.' },
    ],
    examples: [
      ['She said she would call me later.', 'Beni sonra arayacağını söyledi.'],
      ['He told me he had lost his keys.', 'Anahtarlarını kaybettiğini söyledi.'],
      ['They asked if we could help.', 'Yardım edip edemeyeceğimizi sordular.'],
      ['My boss told me not to worry.', 'Patronum endişelenmememi söyledi.'],
    ],
    exercises: [
      { t: 'choice', q: '"I am hungry." → She said she ___ hungry.', opts: ['is', 'was', 'has been'], a: 1, why: 'Present → past.' },
      { t: 'choice', q: 'He ___ me that the meeting was cancelled.', opts: ['said', 'told', 'asked'], a: 1, why: 'Kişi var: told.' },
      { t: 'gap', q: '"Will you come?" → She asked ___ I would come.', a: ['if', 'whether'], why: 'Evet/hayır sorusu: if.' },
      { t: 'gap', q: '"Don\'t be late." → He told us ___ to be late.', a: ['not'], why: 'Olumsuz rica: not to.' },
      { t: 'order', words: ['asked', 'She', 'me', 'where', 'I', 'worked'], a: 'She asked me where I worked', why: 'Düz cümle sırası.' },
      { t: 'tr', tr: 'Bana yorgun olduğunu söyledi.', a: ['he told me he was tired', 'she told me she was tired', 'he told me that he was tired', 'she told me that she was tired'], why: 'Told me + past.' },
    ],
    speak: { task: 'Bugün biri sana ne söyledi? Aktararak anlat.', example: 'My manager told me that the project was going well and asked if I could finish it by Friday.' },
    chat: { partner: { name: 'Chris', initial: 'C', role: 'a colleague who missed the meeting and asks what was said' }, brief: 'İş arkadaşın Chris toplantıyı kaçırdı. Ona kimin ne dediğini aktar.', goals: ['Birinin söylediğini aktar (said that…)', 'Bir ricayı aktar (told us to…)', 'Bir soruyu aktar (asked if/where…)'], opening: "Sorry I missed the meeting. What did they say?", hint: 'The manager said that the deadline was next Friday.' },
  },

  'deduction-past': {
    scene: [
      ['A', "The door is open and the lights are on. Where's Sam?"],
      ['B', 'He must have forgotten to lock it.'],
      ['A', 'Or someone might have come in…'],
      ['B', "Don't worry. He can't have gone far. His car is still here."],
    ],
    explain: [
      'Geçmiş hakkında tahmin için **modal + have + 3. hal** kullanılır.',
      '**Must have** = kesin gibi ("…mış olmalı"): He must have missed the bus. **Can’t / couldn’t have** = imkânsız ("…mış olamaz").',
      '**Might / may / could have** = belki ("…mış olabilir"): She might have left already.',
      '**Should have** geçmişteki doğru davranışı ya da pişmanlığı anlatır: You should have told me (bana söylemeliydin).',
    ],
    mistakes: [
      { wrong: 'He must forgot it.', right: 'He must have forgotten it.', note: 'Must have + 3. hal.' },
      { wrong: 'You should told me.', right: 'You should have told me.', note: 'Have eksik.' },
      { wrong: "She mustn't have seen us.", right: "She can't have seen us.", note: 'Olumsuz tahmin: can’t have.' },
    ],
    examples: [
      ['You must have been very tired.', 'Çok yorgun olmalısın (o zaman).'],
      ['I might have left my phone at the café.', 'Telefonumu kafede bırakmış olabilirim.'],
      ["He can't have finished already!", 'Şimdiden bitirmiş olamaz!'],
      ['We should have booked a table.', 'Masa ayırtmalıydık.'],
    ],
    exercises: [
      { t: 'choice', q: "The ground is wet. It ___ rained last night.", opts: ['must have', "can't have", 'should have'], a: 0, why: 'Güçlü tahmin.' },
      { t: 'choice', q: "She ___ seen me. She didn't say hello.", opts: ['must have', "can't have", 'should have'], a: 1, why: 'İmkânsız gibi.' },
      { t: 'gap', q: 'I failed the exam. I should have ___ (study) more.', a: ['studied'], why: 'Should have + 3. hal.' },
      { t: 'gap', q: "I'm not sure where he is. He ___ have gone home. (belki)", a: ['might', 'may', 'could'], why: 'Belki: might have.' },
      { t: 'order', words: ['must', 'You', 'have', 'been', 'worried'], a: 'You must have been worried', why: 'Must have been.' },
      { t: 'tr', tr: 'Bana söylemeliydin.', a: ['you should have told me', "you should've told me"], why: 'Should have told.' },
    ],
    speak: { task: 'Bir arkadaşın toplantıya gelmedi. Ne olmuş olabilir? Üç tahmin yap.', example: "He must have overslept, or he might have missed the bus. He can't have forgotten." },
    chat: { partner: { name: 'Detective Rose', initial: 'R', role: 'a detective in a fun mystery game asking for your theories' }, brief: 'Eğlenceli bir gizem oyunu: ofisteki pasta kayboldu. Dedektif Rose ile ne olduğunu tahmin edin.', goals: ['Güçlü bir tahmin yap (must have…)', 'Bir ihtimali ele (can’t have…)', 'Biri ne yapmalıydı söyle (should have…)'], opening: 'The cake was here at 3 and gone by 4. What do you think happened?', hint: 'Someone from the marketing team must have taken it.' },
  },

  linkers: {
    scene: [
      ['A', 'Did you enjoy the trip?'],
      ['B', 'Yes, although the weather was terrible.'],
      ['A', 'Despite the rain?'],
      ['B', 'Despite the rain! However, I did get a cold.'],
    ],
    explain: [
      '**Although / even though** + cümle: Although it was cold, we went out. (Even though daha vurguludur.)',
      '**Despite / in spite of** + isim ya da -ing: Despite **the rain**… Despite **being** tired… (Despite the fact that + cümle.)',
      '**However** iki cümleyi bağlar, genelde yeni cümlenin başında ve virgülle: It was expensive. However, it was worth it.',
      'Diğer faydalı bağlaçlar: **because / because of**, **so**, **while**, **whereas**, **as a result**, **on the other hand**.',
    ],
    mistakes: [
      { wrong: 'Despite it was raining, we went out.', right: 'Although it was raining, we went out.', note: 'Despite + isim.' },
      { wrong: 'Although the rain, we went out.', right: 'Despite the rain, we went out.', note: 'Although + cümle.' },
      { wrong: 'It was late, however we continued.', right: 'It was late. However, we continued.', note: 'However genelde yeni cümle.' },
    ],
    examples: [
      ['Although I was tired, I finished the work.', 'Yorgun olmama rağmen işi bitirdim.'],
      ['Despite the traffic, we arrived on time.', 'Trafiğe rağmen zamanında vardık.'],
      ['The hotel was cheap. However, the rooms were clean.', 'Otel ucuzdu. Ancak odalar temizdi.'],
      ['I stayed at home because of the storm.', 'Fırtına yüzünden evde kaldım.'],
    ],
    exercises: [
      { t: 'choice', q: '___ being ill, she came to work.', opts: ['Although', 'Despite', 'However'], a: 1, why: '-ing ile despite.' },
      { t: 'choice', q: '___ he is rich, he lives simply.', opts: ['Although', 'Despite', 'In spite of'], a: 0, why: 'Cümle ile although.' },
      { t: 'gap', q: 'The film was long. ___, it was never boring.', a: ['however'], why: 'Yeni cümle bağlantısı.' },
      { t: 'gap', q: 'We cancelled the picnic because ___ the rain.', a: ['of'], why: 'Because of + isim.' },
      { t: 'order', words: ['the', 'Despite', 'price', 'bought', 'we', 'it'], a: 'Despite the price we bought it', why: 'Despite + isim.' },
      { t: 'tr', tr: 'Pahalı olmasına rağmen aldım.', a: ['although it was expensive i bought it', 'even though it was expensive i bought it', 'although it was expensive, i bought it'], why: 'Although + cümle.' },
    ],
    speak: { task: 'Son tatilini anlat; iyi ve kötü yanlarını although / despite / however ile bağla.', example: 'Although the hotel was small, the view was amazing. However, the food was quite expensive.' },
    chat: { partner: { name: 'Mark', initial: 'M', role: 'a colleague asking for your honest opinion about a new restaurant' }, brief: 'Mark yeni açılan restoranı merak ediyor. Hem iyi hem kötü yanlarını anlat.', goals: ['Although ile bir cümle kur', 'Despite ile bir cümle kur', 'However ile bir karşıtlık söyle'], opening: "I heard you tried the new Italian place. Is it worth it?", hint: 'Although it was a bit expensive, the pasta was great.' },
  },

  'question-tags': {
    scene: [
      ['A', "It's cold today, isn't it?"],
      ['B', 'Yes, freezing! You didn’t bring a coat, did you?'],
      ['A', 'No, I forgot. You can lend me yours, can’t you?'],
      ['B', 'Nice try!'],
    ],
    explain: [
      '**Question tag** cümlenin sonuna eklenen kısa sorudur, Türkçedeki "…, değil mi?" gibidir.',
      'Olumlu cümleye olumsuz tag, olumsuz cümleye olumlu tag: You’re tired, **aren’t you**? You aren’t tired, **are you**?',
      'Cümledeki yardımcı fiil kullanılır; yoksa do/does/did: She lives here, **doesn’t she**? They left, **didn’t they**?',
      'Özel durumlar: I’m late, **aren’t I**? Let’s go, **shall we**? Ses tonu düşerse onay bekliyorsun, yükselirse gerçekten soruyorsun.',
    ],
    mistakes: [
      { wrong: "You like coffee, isn't it?", right: "You like coffee, don't you?", note: 'Fiile göre: don’t you.' },
      { wrong: "She can swim, can she?", right: "She can swim, can't she?", note: 'Olumlu → olumsuz tag.' },
      { wrong: "I'm right, amn't I?", right: "I'm right, aren't I?", note: 'Özel: aren’t I.' },
    ],
    examples: [
      ["It's a beautiful day, isn't it?", 'Ne güzel bir gün, değil mi?'],
      ["You haven't seen my keys, have you?", 'Anahtarlarımı görmedin, değil mi?'],
      ['He works with you, doesn’t he?', 'Seninle çalışıyor, değil mi?'],
      ["Let's order pizza, shall we?", 'Pizza söyleyelim mi?'],
    ],
    exercises: [
      { t: 'choice', q: "You're from Ankara, ___?", opts: ["aren't you", "don't you", "isn't it"], a: 0, why: 'Be → aren’t you.' },
      { t: 'choice', q: 'They went home early, ___?', opts: ["weren't they", "didn't they", 'did they'], a: 1, why: 'Past simple → didn’t.' },
      { t: 'gap', q: "She doesn't eat meat, ___ she?", a: ['does'], why: 'Olumsuz → olumlu.' },
      { t: 'gap', q: "You've been to Paris, ___ you?", a: ["haven't"], why: 'Have → haven’t.' },
      { t: 'order', words: ["won't", 'come', 'He', 'will', 'he'], a: "He will come won't he", why: 'Will → won’t he.' },
      { t: 'tr', tr: 'Bu çok pahalı, değil mi?', a: ["this is very expensive isn't it", "it's very expensive isn't it", "it's really expensive isn't it", "this is really expensive isn't it"], why: 'Is → isn’t it.' },
    ],
    speak: { task: 'Yanındaki biriyle sohbet açmak için üç question tag kullan (hava, iş, yemek).', example: "It's really hot today, isn't it? You work near here, don't you?" },
    chat: { partner: { name: 'Grace', initial: 'G', role: 'a stranger waiting next to you at a bus stop, open to small talk' }, brief: 'Otobüs durağında yanındaki Grace ile küçük bir sohbet başlat.', goals: ['Havayla ilgili tag soru sor', 'Olumsuz bir cümleye tag ekle', 'Let’s… shall we? kullan'], opening: '(She looks at her watch.) The bus is late again.', hint: "It's always late, isn't it?" },
  },

  'so-such': {
    scene: [
      ['A', 'The concert was so good!'],
      ['B', 'It was such a great night. But it was too loud for me.'],
      ['A', "Really? I didn't think it was loud enough!"],
      ['B', "You're so young…"],
    ],
    explain: [
      '**So** + sıfat/zarf: so good, so quickly. **Such** + (a) + sıfat + isim: such a nice day, such good people. İkisi de "çok, o kadar" anlamı verir.',
      'Sonuç için **so/such … that**: It was so cold that we stayed home. It was such a cold day that…',
      '**Too** + sıfat = gereğinden fazla (olumsuz anlam): too expensive (alamayacak kadar pahalı).',
      '**Enough** = yeterince; sıfattan **sonra**, isimden **önce** gelir: old enough, enough money.',
    ],
    mistakes: [
      { wrong: 'It was so a good film.', right: 'It was such a good film.', note: 'Such + a + sıfat + isim.' },
      { wrong: "I'm not enough old.", right: "I'm not old enough.", note: 'Sıfattan sonra enough.' },
      { wrong: 'This coffee is too much hot.', right: 'This coffee is too hot.', note: 'Too + sıfat.' },
    ],
    examples: [
      ["I'm so tired today.", 'Bugün çok yorgunum.'],
      ["It's such a beautiful city.", 'O kadar güzel bir şehir ki.'],
      ['The bag was too heavy to carry.', 'Çanta taşınamayacak kadar ağırdı.'],
      ["We don't have enough chairs.", 'Yeterince sandalyemiz yok.'],
    ],
    exercises: [
      { t: 'choice', q: 'They are ___ nice people.', opts: ['so', 'such', 'too'], a: 1, why: 'Such + sıfat + isim.' },
      { t: 'choice', q: "I can't drink this tea. It's ___ hot.", opts: ['too', 'enough', 'such'], a: 0, why: 'Gereğinden fazla: too.' },
      { t: 'gap', q: 'Is the room big ___ for four people?', a: ['enough'], why: 'Sıfat + enough.' },
      { t: 'gap', q: 'The film was ___ boring that I fell asleep.', a: ['so'], why: 'So + sıfat + that.' },
      { t: 'order', words: ['such', 'It', 'a', 'was', 'long', 'day'], a: 'It was such a long day', why: 'Such a + sıfat + isim.' },
      { t: 'tr', tr: 'Yeterince zamanım yok.', a: ["i don't have enough time", "i haven't got enough time", 'i do not have enough time'], why: 'Enough + isim.' },
    ],
    speak: { task: 'Çok beğendiğin ya da hiç beğenmediğin bir yeri so, such, too, enough ile anlat.', example: "It was such a lovely café, but it was too small and there weren't enough tables." },
    chat: { partner: { name: 'Tina', initial: 'T', role: 'an estate agent showing you a flat to rent' }, brief: 'Emlakçı Tina sana kiralık bir daire gösteriyor. Beğendiğin ve beğenmediğin yanları söyle.', goals: ['So veya such ile beğeni söyle', 'Too ile bir sorun söyle', 'Enough ile bir eksik söyle'], opening: "So, here's the living room. What do you think?", hint: "It's such a bright room, but it's a bit too small." },
  },
};
