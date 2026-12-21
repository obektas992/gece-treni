// A1 and A2 lessons.
export const a1a2 = {
  be: {
    scene: [
      ['A', 'Hi! I am Deniz. I am from Izmir.'],
      ['B', 'Nice to meet you. I am Tom. Are you a student?'],
      ['A', "No, I'm not. I'm a nurse. And you?"],
      ['B', "I'm a teacher. My sister is a nurse too!"],
    ],
    explain: [
      '**Be** fiili Türkçedeki "-im, -sin, -dir" eklerinin karşılığıdır: "Ben öğretmenim" → **I am** a teacher.',
      'Kişiye göre değişir: **I am**, **you / we / they are**, **he / she / it is**. Konuşurken kısaltılır: I’m, you’re, he’s, it’s, we’re, they’re.',
      'Olumsuz için **not** eklenir: I’m not, she isn’t, they aren’t. Soru için be başa gelir: **Are** you tired? **Is** he at home?',
      'İngilizcede cümlede mutlaka bir fiil olmalı. "I happy" yanlıştır, **I am happy** denir.',
    ],
    mistakes: [
      { wrong: 'I happy today.', right: "I'm happy today.", note: 'Be fiili atlanmaz.' },
      { wrong: 'She are my friend.', right: 'She is my friend.', note: 'He/she/it ile is.' },
      { wrong: 'You are student?', right: 'Are you a student?', note: 'Soruda be başa gelir; meslekten önce a.' },
    ],
    examples: [
      ['I am 30 years old.', '30 yaşındayım.'],
      ['We are at home.', 'Evdeyiz.'],
      ["It isn't cold today.", 'Bugün hava soğuk değil.'],
      ['Is your brother married?', 'Erkek kardeşin evli mi?'],
    ],
    exercises: [
      { t: 'choice', q: 'They ___ my neighbours.', opts: ['is', 'are', 'am'], a: 1, why: 'They ile are.' },
      { t: 'choice', q: '___ you hungry?', opts: ['Is', 'Am', 'Are'], a: 2, why: 'Soruda be başa; you ile are.' },
      { t: 'gap', q: 'My father ___ a doctor.', a: ['is', "'s"], why: 'He (my father) ile is.' },
      { t: 'gap', q: 'I ___ (not) tired.', a: ["'m not", 'am not'], why: 'I ile am not.' },
      { t: 'order', words: ['is', 'Where', 'your', 'office'], a: 'Where is your office', why: 'Soru kelimesi + be + özne.' },
      { t: 'tr', tr: 'Ben Ankaralıyım.', a: ["i'm from ankara", 'i am from ankara'], why: '"-lıyım" = be from.' },
    ],
    speak: { task: 'Kendini tanıt: adın, nerelisin, ne işle meşgulsün.', example: "I'm Onur. I'm from Istanbul. I'm an engineer." },
    chat: { partner: { name: 'Amy', initial: 'A', role: 'a friendly new classmate on the first day of an English course' }, brief: 'Kursun ilk günü, yanındaki Amy seninle tanışmak istiyor.', goals: ['Adını ve nereli olduğunu söyle', 'Ne iş yaptığını söyle', 'Amy’ye bir soru sor (Are you…?)'], opening: "Hi! I'm Amy. Is this seat free?", hint: "Yes, it is. I'm Onur." },
  },

  'there-is': {
    scene: [
      ['A', 'Is there a supermarket near here?'],
      ['B', "Yes, there is. There's one on Park Street."],
      ['A', 'Great. Are there any cafés too?'],
      ['B', 'There are two cafés next to the bank.'],
    ],
    explain: [
      '**There is / there are** bir yerde bir şeyin "var" olduğunu söyler. Türkçedeki "var / yok" gibi düşün.',
      'Tekil için **there is** (there’s), çoğul için **there are**: There’s a park. There are three parks.',
      'Olumsuz: **there isn’t / there aren’t** ("yok"). Soru: **Is there…? Are there…?**',
      'Çoğul ve sayılamayan şeylerde soruda ve olumsuzda genelde **any** kullanılır: Are there any eggs?',
    ],
    mistakes: [
      { wrong: 'There have a bank here.', right: 'There is a bank here.', note: '"Var" için have değil there is.' },
      { wrong: 'There is two chairs.', right: 'There are two chairs.', note: 'Çoğulda are.' },
      { wrong: 'Is there any banks?', right: 'Are there any banks?', note: 'Çoğul soru: are there.' },
    ],
    examples: [
      ["There's a lot of traffic today.", 'Bugün çok trafik var.'],
      ["There aren't any tickets left.", 'Hiç bilet kalmadı.'],
      ['Is there a lift in the building?', 'Binada asansör var mı?'],
      ['There are some nice shops in my street.', 'Sokağımda güzel dükkanlar var.'],
    ],
    exercises: [
      { t: 'choice', q: '___ a cash machine here?', opts: ['Is there', 'Are there', 'There is'], a: 0, why: 'Tekil soru: Is there.' },
      { t: 'choice', q: 'There ___ five people in my family.', opts: ['is', 'are', 'have'], a: 1, why: 'Çoğul: are.' },
      { t: 'gap', q: 'There ___ any milk in the fridge.', a: ["isn't", 'is not'], why: 'Milk sayılamaz, tekil: isn’t.' },
      { t: 'gap', q: '___ there any good restaurants here?', a: ['are'], why: 'Çoğul soru.' },
      { t: 'order', words: ['a', 'There', 'park', 'is', 'near', 'my', 'house'], a: 'There is a park near my house', why: 'There is + şey + yer.' },
      { t: 'tr', tr: 'Odada iki yatak var.', a: ['there are two beds in the room'], why: 'Çoğul: there are.' },
    ],
    speak: { task: 'Evinin yakınında neler var, neler yok? Anlat.', example: "There's a bakery near my house, but there isn't a gym." },
    chat: { partner: { name: 'Sam', initial: 'S', role: 'a tourist asking a local about the neighbourhood' }, brief: 'Bir turist mahallen hakkında soru soruyor. Neler var, neler yok anlat.', goals: ['Yakında olan bir şeyi söyle', 'Olmayan bir şeyi söyle', 'Sam’e "Is there…?" diye bir soru sor'], opening: 'Excuse me, is there a pharmacy near here?', hint: "Yes, there's one on the corner." },
  },

  'have-got': {
    scene: [
      ['A', 'Have you got any brothers or sisters?'],
      ['B', "Yes, I've got one sister. She's got two children."],
      ['A', 'Nice! Have you got a photo?'],
      ['B', "Sorry, I haven't got my phone with me."],
    ],
    explain: [
      '**Have got** sahip olmayı anlatır, Türkçedeki "benim … var" yapısıdır: "Bir arabam var" → I’ve got a car.',
      'He/she/it ile **has got** (she’s got). Olumsuz: haven’t got / hasn’t got. Soru: **Have you got…?**',
      'Aynı anlamda sadece **have** de kullanılır, özellikle Amerikan İngilizcesinde: I have a car. Soru ve olumsuzda o zaman **do** gelir: Do you have…? I don’t have…',
      'Have got sadece sahiplik içindir; "kahvaltı yapmak" gibi eylemlerde have kullanılır: I have breakfast at 8.',
    ],
    mistakes: [
      { wrong: 'I have got 25 years.', right: "I'm 25 years old.", note: 'Yaş be ile söylenir.' },
      { wrong: 'She have got a dog.', right: "She's got a dog.", note: 'She ile has got.' },
      { wrong: 'Do you have got a pen?', right: 'Have you got a pen? / Do you have a pen?', note: 'İkisini karıştırma.' },
    ],
    examples: [
      ["I've got a headache.", 'Başım ağrıyor.'],
      ["We haven't got much time.", 'Fazla vaktimiz yok.'],
      ['Has your flat got a balcony?', 'Dairenin balkonu var mı?'],
      ['Do you have any questions?', 'Sorunuz var mı?'],
    ],
    exercises: [
      { t: 'choice', q: 'My brother ___ a new job.', opts: ['have got', 'has got', 'is got'], a: 1, why: 'He ile has got.' },
      { t: 'choice', q: '___ you got a car?', opts: ['Do', 'Are', 'Have'], a: 2, why: 'Have got sorusu: Have you got.' },
      { t: 'gap', q: 'I ___ (not) got any money.', a: ["haven't", 'have not'], why: 'Olumsuz: haven’t got.' },
      { t: 'gap', q: 'Do you ___ a minute?', a: ['have'], why: 'Do ile sadece have.' },
      { t: 'order', words: ['got', 'She', 'has', 'blue', 'eyes'], a: 'She has got blue eyes', why: 'Özne + has got + şey.' },
      { t: 'tr', tr: 'İki kedim var.', a: ["i've got two cats", 'i have got two cats', 'i have two cats'], why: 'Sahiplik: have got / have.' },
    ],
    speak: { task: 'Ailende kimler var, evinde neler var? Have got ile anlat.', example: "I've got a brother and a sister. We've got a small garden." },
    chat: { partner: { name: 'Mia', initial: 'M', role: 'a new friend curious about your family' }, brief: 'Yeni arkadaşın Mia aileni ve evini merak ediyor.', goals: ['Kardeşin ya da çocuğun olup olmadığını söyle', 'Sahip olduğun bir şeyi anlat', 'Mia’ya "Have you got…?" diye sor'], opening: 'So tell me about your family. Have you got any brothers or sisters?', hint: "Yes, I've got one brother." },
  },

  possessives: {
    scene: [
      ['A', 'Is this your bag?'],
      ['B', "No, it's my sister's bag. Mine is black."],
      ['A', "And whose keys are these? They're on the table."],
      ['B', "They're our neighbours' keys. I'll give them back."],
    ],
    explain: [
      'Sahiplik sıfatları isimden önce gelir: **my** (benim), **your** (senin), **his** (onun, erkek), **her** (onun, kadın), **its**, **our**, **their**.',
      'Türkçede "onun" tek kelime ama İngilizcede erkekse **his**, kadınsa **her**.',
      'İsimle sahiplik: **’s** eklenir: Ali’s car, my mother’s house. Çoğulda sadece kesme işareti: my parents’ house.',
      'İsim olmadan "benimki" demek için **mine, yours, his, hers, ours, theirs**: This is mine.',
    ],
    mistakes: [
      { wrong: 'This is the car of Ali.', right: "This is Ali's car.", note: 'İnsanlarda ’s daha doğal.' },
      { wrong: 'My sister loves his job.', right: 'My sister loves her job.', note: 'Kadın için her.' },
      { wrong: "It's my.", right: "It's mine.", note: 'İsimsiz: mine.' },
    ],
    examples: [
      ["What's your name?", 'Adın ne?'],
      ['Their house is very big.', 'Onların evi çok büyük.'],
      ["This is my friend's phone.", 'Bu arkadaşımın telefonu.'],
      ['Is this coffee yours?', 'Bu kahve seninki mi?'],
    ],
    exercises: [
      { t: 'choice', q: 'Ayşe is with ___ husband.', opts: ['his', 'her', 'their'], a: 1, why: 'Ayşe kadın: her.' },
      { t: 'choice', q: 'This is ___ car.', opts: ["my father's", 'my fathers', 'of my father'], a: 0, why: 'İsim + ’s.' },
      { t: 'gap', q: 'We love ___ new flat.', a: ['our'], why: 'We → our.' },
      { t: 'gap', q: "That isn't my umbrella. Mine is red. Is it ___? (senin)", a: ['yours'], why: 'İsimsiz: yours.' },
      { t: 'order', words: ['is', 'brother’s', 'This', 'my', 'room'], a: 'This is my brother’s room', why: 'my + isim’s + isim.' },
      { t: 'tr', tr: 'Onun (erkek) adı Mehmet.', a: ['his name is mehmet'], why: 'Erkek: his.' },
    ],
    speak: { task: 'Ailenden iki kişiyi ve onların işlerini/eşyalarını anlat (his/her kullan).', example: 'My brother is a chef. His restaurant is in Kadıköy.' },
    chat: { partner: { name: 'Leo', initial: 'L', role: 'a friend looking at your family photos' }, brief: 'Leo telefondaki aile fotoğraflarına bakıyor ve soruyor.', goals: ['Fotoğraftaki birini tanıt (This is my…)', 'His veya her ile birini anlat', 'Bir eşyanın kime ait olduğunu söyle'], opening: 'Oh, nice photo! Who is this?', hint: 'This is my sister. Her name is Elif.' },
  },

  'this-that': {
    scene: [
      ['A', 'How much is this T-shirt?'],
      ['B', 'This one is 20 pounds.'],
      ['A', 'And those shoes over there?'],
      ['B', 'Those are 45. These here are cheaper.'],
    ],
    explain: [
      '**This** (bu) ve **these** (bunlar) yakındaki şeyler için. **That** (şu/o) ve **those** (şunlar) uzaktaki şeyler için.',
      'Tekil: this / that. Çoğul: these / those. "Bu ayakkabılar" → these shoes.',
      'Tekrar etmemek için **one** kullanılır: I like this one. Which one?',
      'Telefonda kendini tanıtırken: **This is** Onur. Bir şeyi işaret ederken: **What’s that?**',
    ],
    mistakes: [
      { wrong: 'This shoes are nice.', right: 'These shoes are nice.', note: 'Çoğul: these.' },
      { wrong: 'I want this.', right: 'I want this one.', note: 'Mağazada one doğal.' },
      { wrong: 'Those is my car.', right: 'That is my car.', note: 'Tekil: that.' },
    ],
    examples: [
      ['Is this seat free?', 'Bu koltuk boş mu?'],
      ["That's a good idea!", 'Bu iyi bir fikir!'],
      ['These are my friends.', 'Bunlar arkadaşlarım.'],
      ['Who are those people?', 'Şu insanlar kim?'],
    ],
    exercises: [
      { t: 'choice', q: '___ apples here are fresh.', opts: ['This', 'These', 'That'], a: 1, why: 'Yakın ve çoğul.' },
      { t: 'choice', q: 'Look at ___ bird on the roof!', opts: ['that', 'those', 'these'], a: 0, why: 'Uzak ve tekil.' },
      { t: 'gap', q: 'Hello, ___ is Anna. Can I speak to Tom?', a: ['this'], why: 'Telefonda kendini tanıtma.' },
      { t: 'gap', q: "I don't like the red one. I prefer the blue ___.", a: ['one'], why: 'Tekrar yerine one.' },
      { t: 'order', words: ['are', 'Those', 'keys', 'my'], a: 'Those are my keys', why: 'Those + are.' },
      { t: 'tr', tr: 'Bu çanta kimin?', a: ['whose bag is this', 'whose is this bag'], why: 'Whose + isim + is this.' },
    ],
    speak: { task: 'Etrafındaki üç şeyi this/that/these ile göster ve anlat.', example: 'This is my laptop. Those are my books. That is my window.' },
    chat: { partner: { name: 'Jo', initial: 'J', role: 'a shop assistant at a clothes market stall' }, brief: 'Pazarda kıyafet bakıyorsun. Satıcıya fiyat sor, karşılaştır.', goals: ['"How much is this…?" diye sor', 'Uzaktaki bir şeyi sor (those / that)', 'Birini seç: "I’ll take this one"'], opening: 'Hi there! Looking for anything special?', hint: 'How much is this jacket?' },
  },

  can: {
    scene: [
      ['A', 'Can you swim?'],
      ['B', "Yes, I can, but I can't dive."],
      ['A', 'Can you help me with my bag?'],
      ['B', 'Sure. Can I put it here?'],
    ],
    explain: [
      '**Can** yetenek ("yapabilirim"), izin ("yapabilir miyim?") ve rica ("yapabilir misin?") için kullanılır.',
      'Her kişiyle aynıdır, -s almaz: I can, she can. Ardından fiil yalın gelir: She can **speak** (to speak değil).',
      'Olumsuz: **can’t** (cannot). Soru: **Can you…?** Kibar rica için **Could you…?** daha naziktir.',
      'Telaffuz ipucu: olumlu "can" kısa ve zayıf okunur, "can’t" ise uzun ve vurgulu.',
    ],
    mistakes: [
      { wrong: 'She cans drive.', right: 'She can drive.', note: 'Can -s almaz.' },
      { wrong: 'I can to speak English.', right: 'I can speak English.', note: 'Can’den sonra to yok.' },
      { wrong: 'You can help me?', right: 'Can you help me?', note: 'Soruda can başa.' },
    ],
    examples: [
      ['I can understand you, but I can’t speak fast.', 'Seni anlıyorum ama hızlı konuşamıyorum.'],
      ['Can I pay by card?', 'Kartla ödeyebilir miyim?'],
      ['Could you speak more slowly, please?', 'Biraz daha yavaş konuşabilir misiniz?'],
      ["My son can't sleep without the light on.", 'Oğlum ışık açık olmadan uyuyamıyor.'],
    ],
    exercises: [
      { t: 'choice', q: 'My grandmother ___ use a smartphone.', opts: ["can't", "can't to", "doesn't can"], a: 0, why: 'Can’t + yalın fiil.' },
      { t: 'choice', q: '___ I open the window?', opts: ['Do', 'Can', 'Am'], a: 1, why: 'İzin: Can I…?' },
      { t: 'gap', q: 'He can ___ (play) the guitar.', a: ['play'], why: 'Can + yalın fiil.' },
      { t: 'gap', q: '___ you repeat that, please? (kibar)', a: ['could'], why: 'Kibar rica: Could you.' },
      { t: 'order', words: ['you', 'Can', 'me', 'help'], a: 'Can you help me', why: 'Can + özne + fiil.' },
      { t: 'tr', tr: 'Burada sigara içebilir miyim?', a: ['can i smoke here', 'could i smoke here'], why: 'İzin: Can I.' },
    ],
    speak: { task: 'Yapabildiğin iki şeyi ve yapamadığın bir şeyi söyle.', example: "I can cook and I can drive, but I can't swim." },
    chat: { partner: { name: 'Ben', initial: 'B', role: 'a hotel receptionist' }, brief: 'Otel resepsiyonundasın. Ricalarda bulun ve izin iste.', goals: ['Bir şey için izin iste (Can I…?)', 'Resepsiyondan bir rica et (Could you…?)', 'Yapamadığın bir şeyi söyle (I can’t…)'], opening: 'Good evening! How can I help you?', hint: 'Can I check in early?' },
  },

  imperatives: {
    scene: [
      ['A', 'Excuse me, how do I get to the station?'],
      ['B', "Go straight on, then turn left at the lights. Don't cross the bridge."],
      ['A', 'Thank you!'],
      ['B', 'No problem. Have a nice day!'],
    ],
    explain: [
      'Emir ve talimat cümleleri fiilin yalın haliyle başlar, özne yoktur: **Sit down. Open the door.**',
      'Olumsuz için **Don’t**: Don’t worry. Don’t touch it.',
      'Kibar yapmak için **please** ekle ya da **Let’s** ile birlikte yapmayı öner: Let’s go. Let’s not wait.',
      'Yol tarifi, tarif ve kullanım talimatlarında çok sık kullanılır: Turn left, add salt, press the button.',
    ],
    mistakes: [
      { wrong: 'You sit down.', right: 'Sit down, please.', note: 'Emirde özne yok.' },
      { wrong: 'No worry!', right: "Don't worry!", note: 'Olumsuz emir: Don’t.' },
      { wrong: "Let's to go.", right: "Let's go.", note: 'Let’s + yalın fiil.' },
    ],
    examples: [
      ['Take the second street on the right.', 'Sağdaki ikinci sokağa gir.'],
      ["Don't forget your keys!", 'Anahtarlarını unutma!'],
      ['Please call me when you arrive.', 'Varınca lütfen beni ara.'],
      ["Let's have a break.", 'Biraz mola verelim.'],
    ],
    exercises: [
      { t: 'choice', q: '___ late tomorrow!', opts: ["Don't be", 'No be', "Not be"], a: 0, why: 'Olumsuz emir: Don’t be.' },
      { t: 'choice', q: "It's a nice day. ___ go to the park.", opts: ["Let's", 'Lets to', 'We let'], a: 0, why: 'Öneri: Let’s + fiil.' },
      { t: 'gap', q: '___ (turn) left at the corner.', a: ['turn'], why: 'Emir: yalın fiil.' },
      { t: 'gap', q: "___ touch that! It's hot.", a: ["don't", 'do not'], why: 'Olumsuz emir.' },
      { t: 'order', words: ['the', 'Close', 'please', 'window'], a: 'Close the window please', why: 'Fiil + nesne + please.' },
      { t: 'tr', tr: 'Merak etme, sorun yok.', a: ["don't worry it's ok", "don't worry it's okay", "don't worry no problem", "don't worry it's fine"], why: 'Don’t worry.' },
    ],
    speak: { task: 'Evinden en yakın markete nasıl gidilir? Tarif et.', example: 'Go out of the building, turn right and walk for two minutes.' },
    chat: { partner: { name: 'Kate', initial: 'K', role: 'a lost tourist asking for directions' }, brief: 'Kaybolmuş bir turist sana yol soruyor. Ona tarif ver.', goals: ['Yönü söyle (go straight / turn…)', 'Yapmaması gereken bir şeyi söyle (Don’t…)', 'İyi dileklerle bitir'], opening: "Hi, sorry, I'm lost. How do I get to the museum?", hint: 'Go straight on and turn left at the bank.' },
  },

  questions: {
    scene: [
      ['A', 'Where do you live?'],
      ['B', 'In Kadıköy. What about you?'],
      ['A', 'Near the airport. How long does it take you to get to work?'],
      ['B', 'About forty minutes. Why do you ask?'],
    ],
    explain: [
      'Be ve can gibi yardımcı fiillerde soru için fiil başa gelir: You are → **Are you…?**',
      'Diğer fiillerde **do / does / did** eklenir: You live → **Do you live…?** He works → **Does he work…?** (does varsa fiil -s almaz).',
      'Soru kelimesi en başa: **What, where, when, why, who, how, how much, how long**: Where do you work?',
      'Kalıp: Soru kelimesi + yardımcı fiil + özne + fiil. Türkçe sırayla kurulursa ("You live where?") yanlış olur.',
    ],
    mistakes: [
      { wrong: 'Where you work?', right: 'Where do you work?', note: 'Do eksik.' },
      { wrong: 'Does she works here?', right: 'Does she work here?', note: 'Does varsa fiil yalın.' },
      { wrong: 'What means this word?', right: 'What does this word mean?', note: 'Does + mean.' },
    ],
    examples: [
      ['What time does the shop close?', 'Dükkan saat kaçta kapanıyor?'],
      ['How often do you go to the gym?', 'Spor salonuna ne sıklıkla gidiyorsun?'],
      ['Why did you leave early?', 'Neden erken çıktın?'],
      ['Who lives in that house?', 'O evde kim yaşıyor?'],
    ],
    exercises: [
      { t: 'choice', q: '___ your brother like football?', opts: ['Do', 'Does', 'Is'], a: 1, why: 'He → does.' },
      { t: 'choice', q: 'Where ___ you last night?', opts: ['did', 'were', 'do'], a: 1, why: 'Be fiili geçmiş: were.' },
      { t: 'gap', q: 'How much ___ this cost?', a: ['does'], why: 'This → does.' },
      { t: 'gap', q: 'What ___ you do at the weekend? (genel)', a: ['do'], why: 'Genel alışkanlık: do.' },
      { t: 'order', words: ['do', 'What', 'you', 'time', 'up', 'get'], a: 'What time do you get up', why: 'Soru kelimesi + do + özne + fiil.' },
      { t: 'tr', tr: 'Bu kelime ne demek?', a: ['what does this word mean'], why: 'What does … mean?' },
    ],
    speak: { task: 'Yeni tanıştığın birine sorabileceğin üç soru sor.', example: 'Where do you live? What do you do? Do you like your job?' },
    chat: { partner: { name: 'Nora', initial: 'N', role: 'a new colleague you are getting to know at lunch' }, brief: 'Yeni iş arkadaşın Nora ile öğle yemeğindesin. Bu sefer soruları sen soruyorsun.', goals: ['Nerede yaşadığını sor', 'Boş zamanında ne yaptığını sor', 'Neden / nasıl ile bir soru sor'], opening: "Hi! I'm new here. I don't know anyone yet.", hint: 'Where do you live, Nora?' },
  },

  frequency: {
    scene: [
      ['A', 'Do you often eat out?'],
      ['B', 'Not really. I usually cook at home. We sometimes order pizza on Fridays.'],
      ['A', "I never cook! I'm always too tired."],
      ['B', 'Maybe we can cook together one day.'],
    ],
    explain: [
      'Sıklık zarfları bir şeyi ne kadar sık yaptığımızı söyler: **always** (her zaman) → **usually** → **often** → **sometimes** → **rarely** → **never** (asla).',
      'Normal fiilden önce gelir: I **usually** get up at 7. Ama **be** fiilinden sonra gelir: She is **always** late.',
      'Never zaten olumsuzdur; "I don’t never" denmez. I **never** eat meat.',
      '"Ne sıklıkla?" sorusu **How often…?** Cevapta **every day, once a week, twice a month** gibi ifadeler de kullanılır.',
    ],
    mistakes: [
      { wrong: 'I go always to work by bus.', right: 'I always go to work by bus.', note: 'Zarf fiilden önce.' },
      { wrong: 'He usually is busy.', right: 'He is usually busy.', note: 'Be fiilinden sonra.' },
      { wrong: "I don't never drink coffee.", right: 'I never drink coffee.', note: 'Çift olumsuz yok.' },
    ],
    examples: [
      ['I sometimes forget my password.', 'Bazen şifremi unutuyorum.'],
      ["We're never at home on Sundays.", 'Pazarları hiç evde olmayız.'],
      ['How often do you see your parents?', 'Aileni ne sıklıkla görüyorsun?'],
      ['I go swimming twice a week.', 'Haftada iki kez yüzmeye giderim.'],
    ],
    exercises: [
      { t: 'choice', q: 'She ___ late for work.', opts: ['is never', 'never is', 'does never'], a: 0, why: 'Be fiilinden sonra.' },
      { t: 'choice', q: 'I ___ breakfast.', opts: ['have always', 'always have', 'always am have'], a: 1, why: 'Normal fiilden önce.' },
      { t: 'gap', q: '___ often do you go to the cinema?', a: ['how'], why: 'How often.' },
      { t: 'gap', q: 'I go to the gym three times ___ week.', a: ['a'], why: 'Three times a week.' },
      { t: 'order', words: ['usually', 'I', 'tea', 'drink', 'morning', 'the', 'in'], a: 'I usually drink tea in the morning', why: 'Özne + zarf + fiil.' },
      { t: 'tr', tr: 'Ben asla geç kalmam.', a: ["i'm never late", 'i am never late'], why: 'Be + never.' },
    ],
    speak: { task: 'Bir haftanı anlat: her zaman, genelde ve asla yaptığın şeyler.', example: 'I always have coffee in the morning, I usually walk to work and I never watch TV.' },
    chat: { partner: { name: 'Dr. Lee', initial: 'D', role: 'a friendly doctor asking about your daily habits at a check-up' }, brief: 'Doktor kontrolündesin. Doktor alışkanlıklarını soruyor.', goals: ['Ne sıklıkla spor yaptığını söyle', 'Asla yapmadığın bir şeyi söyle', 'Doktora "How often should I…?" diye sor'], opening: 'So, tell me about your routine. How often do you exercise?', hint: 'I usually walk twice a week.' },
  },

  countable: {
    scene: [
      ['A', 'Have we got any eggs?'],
      ['B', "There are some, but we haven't got much milk."],
      ['A', 'How many eggs do we need for the cake?'],
      ['B', 'Three. And a little sugar.'],
    ],
    explain: [
      'İngilizcede isimler **sayılabilir** (an apple, two apples) ya da **sayılamaz** (water, money, bread, information) olur. Sayılamayanlar çoğul olmaz ve a/an almaz.',
      '**Some** olumlu cümlelerde ("biraz, birkaç"), **any** soru ve olumsuzda: I’ve got some bread. Have you got any bread? Rica ve teklifte some: Would you like some tea?',
      '**Many** sayılabilir çoğulla, **much** sayılamazla: How many people? How much money? Olumlu cümlede ikisinin yerine **a lot of** daha doğal.',
      'Az için: **a few** (sayılabilir), **a little** (sayılamaz).',
    ],
    mistakes: [
      { wrong: 'I need an information.', right: 'I need some information.', note: 'Information sayılamaz.' },
      { wrong: 'How much people came?', right: 'How many people came?', note: 'People sayılabilir.' },
      { wrong: "I haven't got some money.", right: "I haven't got any money.", note: 'Olumsuzda any.' },
    ],
    examples: [
      ['Could I have some water, please?', 'Biraz su alabilir miyim?'],
      ["There aren't many people here today.", 'Bugün burada pek insan yok.'],
      ['How much is it?', 'Ne kadar?'],
      ['I have a few friends in London.', 'Londra’da birkaç arkadaşım var.'],
    ],
    exercises: [
      { t: 'choice', q: 'How ___ sugar do you take?', opts: ['many', 'much', 'any'], a: 1, why: 'Sugar sayılamaz.' },
      { t: 'choice', q: 'Are there ___ questions?', opts: ['some', 'any', 'much'], a: 1, why: 'Soru: any.' },
      { t: 'gap', q: 'Would you like ___ coffee?', a: ['some'], why: 'Teklifte some.' },
      { t: 'gap', q: 'We have a ___ minutes before the train leaves.', a: ['few'], why: 'Minutes sayılabilir: a few.' },
      { t: 'order', words: ['much', "don't", 'have', 'We', 'time'], a: "We don't have much time", why: 'Olumsuzda much.' },
      { t: 'tr', tr: 'Kaç kardeşin var?', a: ['how many brothers and sisters have you got', 'how many brothers and sisters do you have', 'how many siblings do you have', 'how many siblings have you got'], why: 'Sayılabilir: how many.' },
    ],
    speak: { task: 'Bugün marketten neler almalısın? Some, any, a few kullan.', example: "I need some bread and a few apples. We haven't got any milk." },
    chat: { partner: { name: 'Max', initial: 'M', role: 'your flatmate planning a shopping list with you' }, brief: 'Ev arkadaşın Max ile alışveriş listesi yapıyorsunuz.', goals: ['Evde olmayan bir şeyi söyle (no / any)', 'Miktar sor (How much / How many)', 'Bir şey teklif et (some)'], opening: "Let's make a shopping list. What do we need?", hint: "We haven't got any milk." },
  },

  comparatives: {
    scene: [
      ['A', 'Which flat do you prefer?'],
      ['B', 'The first one is bigger, but the second one is cheaper.'],
      ['A', 'The second one is also closer to the metro.'],
      ['B', "True. It's the best option for us."],
    ],
    explain: [
      'İki şeyi karşılaştırırken kısa sıfatlara **-er + than**: big → bigger than, cheap → cheaper than.',
      'Uzun sıfatlarda **more … than**: more expensive than, more comfortable than.',
      'En üstün derece: **the -est** (the cheapest) ya da **the most** (the most beautiful).',
      'Düzensizler: good → better → the best, bad → worse → the worst, far → further. Eşitlik için **as … as**: as tall as.',
    ],
    mistakes: [
      { wrong: 'This is more cheap.', right: 'This is cheaper.', note: 'Kısa sıfat: -er.' },
      { wrong: 'She is taller from me.', right: 'She is taller than me.', note: 'Than kullanılır.' },
      { wrong: 'It is the more good restaurant.', right: "It's the best restaurant.", note: 'Good → the best.' },
    ],
    examples: [
      ['Istanbul is bigger than Ankara.', 'İstanbul Ankara’dan büyük.'],
      ['The train is more comfortable than the bus.', 'Tren otobüsten daha rahat.'],
      ['This is the worst coffee I have ever had.', 'Bu içtiğim en kötü kahve.'],
      ["My English isn't as good as yours.", 'İngilizcem seninki kadar iyi değil.'],
    ],
    exercises: [
      { t: 'choice', q: 'Today is ___ than yesterday.', opts: ['hotter', 'more hot', 'hottest'], a: 0, why: 'Kısa sıfat: hotter.' },
      { t: 'choice', q: 'This is the ___ film of the year.', opts: ['better', 'best', 'goodest'], a: 1, why: 'En iyi: the best.' },
      { t: 'gap', q: 'A taxi is more expensive ___ the metro.', a: ['than'], why: 'Than.' },
      { t: 'gap', q: 'My new job is ___ (bad) than my old one.', a: ['worse'], why: 'Bad → worse.' },
      { t: 'order', words: ['as', 'is', 'He', 'tall', 'as', 'his', 'father'], a: 'He is as tall as his father', why: 'as + sıfat + as.' },
      { t: 'tr', tr: 'Bu daha kolay.', a: ['this is easier', "this one is easier", "it's easier"], why: 'Easy → easier.' },
    ],
    speak: { task: 'Yaşadığın şehri başka bir şehirle karşılaştır.', example: 'Izmir is smaller than Istanbul, but it is more relaxing.' },
    chat: { partner: { name: 'Ella', initial: 'E', role: 'a friend helping you choose between two phones in a shop' }, brief: 'Arkadaşın Ella ile iki telefon arasında karar vermeye çalışıyorsunuz.', goals: ['Fiyatları karşılaştır', 'Bir özelliği karşılaştır (bigger, better…)', 'Seçimini en üstün derece ile söyle'], opening: 'So, the black one or the silver one? What do you think?', hint: 'The silver one is cheaper than the black one.' },
  },

  prepositions: {
    scene: [
      ['A', 'When is the meeting?'],
      ['B', "It's on Monday at 10, in the big room on the second floor."],
      ['A', 'And the party?'],
      ['B', 'In March, at my house.'],
    ],
    explain: [
      'Zaman için: **at** saat ve kısa anlar (at 5, at night, at the weekend), **on** günler ve tarihler (on Monday, on 3 May), **in** ay, yıl, mevsim ve gün bölümleri (in May, in 2020, in the morning).',
      'Yer için: **in** bir şeyin içi (in the box, in Istanbul), **on** bir yüzeyin üstü (on the table, on the wall), **at** bir nokta ya da etkinlik (at the bus stop, at work, at a party).',
      'Kalıplar: **on the bus**, **in a car**, **at home**, **in bed**, **on the second floor**.',
      'Edatları tek tek çevirmek yerine kalıp olarak öğrenmek en kolayı.',
    ],
    mistakes: [
      { wrong: 'See you in Monday.', right: 'See you on Monday.', note: 'Günlerde on.' },
      { wrong: 'I was at the bus.', right: 'I was on the bus.', note: 'Toplu taşıma: on.' },
      { wrong: 'I live at Istanbul.', right: 'I live in Istanbul.', note: 'Şehir: in.' },
    ],
    examples: [
      ["I'll call you at lunchtime.", 'Öğle arasında seni ararım.'],
      ['The keys are on the kitchen table.', 'Anahtarlar mutfak masasının üstünde.'],
      ["She's at work until 6.", 'Saat 6’ya kadar işte.'],
      ['We met in the summer of 2019.', '2019 yazında tanıştık.'],
    ],
    exercises: [
      { t: 'choice', q: 'The concert starts ___ 8 pm.', opts: ['in', 'on', 'at'], a: 2, why: 'Saat: at.' },
      { t: 'choice', q: 'My birthday is ___ July.', opts: ['in', 'on', 'at'], a: 0, why: 'Ay: in.' },
      { t: 'gap', q: "I'm ___ home. Come over!", a: ['at'], why: 'At home.' },
      { t: 'gap', q: 'There is a picture ___ the wall.', a: ['on'], why: 'Yüzey: on.' },
      { t: 'order', words: ['on', 'met', 'We', 'Friday', 'night'], a: 'We met on Friday night', why: 'Belirli gün: on.' },
      { t: 'tr', tr: 'Sabah saat yedide kalkarım.', a: ['i get up at seven in the morning', 'i get up at 7 in the morning', 'i wake up at seven in the morning', 'i wake up at 7 in the morning'], why: 'At + saat, in the morning.' },
    ],
    speak: { task: 'Gelecek haftanın planını gün ve saatlerle anlat.', example: "On Monday I'm at work. On Friday at 8 I'm meeting friends in a café." },
    chat: { partner: { name: 'Jack', initial: 'J', role: 'a friend trying to arrange a time to meet you' }, brief: 'Arkadaşın Jack ile buluşmak için gün, saat ve yer ayarlıyorsunuz.', goals: ['Bir gün öner (on…)', 'Saat söyle (at…)', 'Buluşma yerini söyle (in / at…)'], opening: 'Hey! We should meet this week. When are you free?', hint: "I'm free on Thursday at 7." },
  },
};
