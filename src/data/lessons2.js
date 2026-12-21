// Lessons 7–12 of the first set.
export const more = {
  future: {
    scene: [
      ['A', 'Any plans for the weekend?'],
      ['B', "Yes, I'm meeting my sister on Saturday. We're going to look at flats."],
      ['A', "Oh nice. I think it'll rain, though."],
      ['B', "Then I'll take an umbrella!"],
    ],
    explain: [
      '**Going to** önceden verilmiş kararlar ve niyetler için: "I’m going to learn Spanish." Ayrıca gördüğümüz bir işarete dayanan tahminler: "Look at the clouds, it’s going to rain."',
      '**Will** konuşurken o an verilen kararlar, teklifler, sözler ve genel tahminler için: "I’ll help you", "I think it will be fine".',
      '**Present continuous** saati, yeri belli kesin planlar için: "I’m seeing the doctor at 5." Türkçedeki "Yarın doktora gidiyorum" ile aynı mantık.',
    ],
    mistakes: [
      { wrong: 'I will to call you.', right: 'I will call you.', note: 'Will’den sonra to yok.' },
      { wrong: "Tomorrow I go to Ankara (plan).", right: "Tomorrow I'm going to Ankara.", note: 'Kesin plan: present continuous.' },
      { wrong: "The phone is ringing. I'm going to answer it.", right: "The phone is ringing. I'll answer it.", note: 'Anlık karar: will.' },
    ],
    examples: [
      ["I'm going to start running next month.", 'Gelecek ay koşmaya başlayacağım (niyetim bu).'],
      ["It's cold. I'll close the window.", 'Soğuk. Pencereyi kapatayım.'],
      ["We're flying to Izmir on Friday.", 'Cuma günü İzmir’e uçuyoruz.'],
      ["Don't worry, I won't tell anyone.", 'Merak etme, kimseye söylemeyeceğim.'],
    ],
    exercises: [
      { t: 'choice', q: '"I don’t have any cash." "No problem, I ___ pay."', opts: ['am going to', 'will', 'am paying'], a: 1, why: 'O an verilen karar.' },
      { t: 'choice', q: 'Look at that car! It ___ crash!', opts: ['will', 'is going to', 'crashes'], a: 1, why: 'Gördüğümüz işarete dayanan tahmin.' },
      { t: 'gap', q: 'I ___ (meet) Selin at 7 tonight. It’s booked.', a: ["am meeting", "'m meeting"], why: 'Kesin plan.' },
      { t: 'gap', q: 'She has decided. She ___ (study) medicine.', a: ['is going to study', "'s going to study"], why: 'Önceden verilmiş karar.' },
      { t: 'order', words: ["I'll", 'think', 'I', 'the', 'fish', 'have'], a: "I think I'll have the fish", why: 'Restoranda anlık karar.' },
      { t: 'tr', tr: 'Bu yaz İngilizce kursuna gideceğim (kararlıyım).', a: ["i'm going to take an english course this summer", 'i am going to take an english course this summer', "i'm going to go to an english course this summer", "i'm going to attend an english course this summer"], why: 'Niyet: going to.' },
    ],
    speak: { task: 'Bu hafta sonu için kesin bir planını ve bu yıl için bir niyetini söyle.', example: "On Saturday I'm meeting my friends, and this year I'm going to learn to swim." },
    chat: { partner: { name: 'Ella', initial: 'E', role: 'a friend trying to organise a weekend trip with you' }, brief: 'Arkadaşın Ella hafta sonu gezisi planlıyor. Planlarını konuş, anlık kararlar ver, yardım teklif et.', goals: ['Var olan bir planını söyle', 'Bir niyetini going to ile anlat', 'Will ile bir teklif ya da anlık karar ver'], opening: "So, are you free this weekend? I'm thinking of a trip to the coast.", hint: "I'm working on Saturday morning, but I'm free after that." },
  },

  modals: {
    scene: [
      ['A', 'I have a terrible headache.'],
      ['B', 'You should take a break. And you should drink some water.'],
      ['A', "I can't. I have to finish this report by 5."],
      ['B', "You mustn't work when you feel this bad!"],
    ],
    explain: [
      '**Should** tavsiye için: "You should see a doctor" (Doktora görünmelisin, bence iyi olur).',
      '**Have to** dış zorunluluk için, kural ya da durum öyle gerektiriyor: "I have to wear a uniform." **Must** konuşanın kendi güçlü hissi ya da yazılı kurallar için: "I must call my mum."',
      'Dikkat: **don’t have to** "gerek yok" demektir, **mustn’t** ise "yasak". "You don’t have to come" (gelmen gerekmiyor) ile "You mustn’t come" (gelmemelisin) çok farklıdır.',
    ],
    mistakes: [
      { wrong: 'You should to rest.', right: 'You should rest.', note: 'Should’dan sonra to yok.' },
      { wrong: 'I must to go.', right: 'I must go.', note: 'Must’tan sonra to yok.' },
      { wrong: "You mustn't pay, it's free.", right: "You don't have to pay, it's free.", note: 'Gerek yok: don’t have to.' },
    ],
    examples: [
      ['You should try the soup here.', 'Buranın çorbasını denemelisin.'],
      ['I have to get up at 6 tomorrow.', 'Yarın 6’da kalkmam gerekiyor.'],
      ["You don't have to bring anything.", 'Bir şey getirmene gerek yok.'],
      ["You mustn't smoke in here.", 'Burada sigara içmemelisin (yasak).'],
    ],
    exercises: [
      { t: 'choice', q: 'It’s a holiday tomorrow, so I ___ go to work.', opts: ["mustn't", "don't have to", "shouldn't to"], a: 1, why: 'Gerek yok anlamı.' },
      { t: 'choice', q: 'You look tired. You ___ go to bed early.', opts: ['should', 'have', 'must to'], a: 0, why: 'Tavsiye.' },
      { t: 'gap', q: 'In Turkey you ___ (have to / drive) on the right.', a: ['have to drive'], why: 'Kural.' },
      { t: 'choice', q: 'You ___ touch that. It’s very hot!', opts: ["don't have to", "mustn't", "shouldn't to"], a: 1, why: 'Yasak/tehlike.' },
      { t: 'order', words: ['you', 'think', 'should', 'I', 'him', 'call'], a: 'I think you should call him', why: 'I think + you should.' },
      { t: 'tr', tr: 'Bilet almana gerek yok, ücretsiz.', a: ["you don't have to buy a ticket, it's free", 'you do not have to buy a ticket, it is free', "you don't have to buy a ticket. it's free", "you don't need to buy a ticket, it's free"], why: 'Gerek yok: don’t have to.' },
    ],
    speak: { task: 'İngilizce öğrenen bir arkadaşına iki tavsiye ver ve işinde yapmak zorunda olduğun bir şeyi söyle.', example: 'You should watch series in English. At work I have to answer a lot of emails.' },
    chat: { partner: { name: 'Tom', initial: 'T', role: 'a new colleague asking for advice about the office and the city' }, brief: 'Yeni iş arkadaşın Tom şehre yeni taşındı. Tavsiye ver, işyerinin kurallarını anlat.', goals: ['Should ile iki tavsiye ver', 'Have to ile bir kural anlat', 'Don’t have to ile gerek olmayan bir şeyi söyle'], opening: "Hi, I'm Tom, I just started today. Any tips? I don't know anything about this place yet!", hint: 'Welcome! You should try the café on the ground floor.' },
  },

  conditionals: {
    scene: [
      ['A', "If it's sunny tomorrow, we'll go to the beach."],
      ['B', "Great! And if I had a car, I'd drive us there."],
      ['A', "Don't worry, if we leave early, we'll catch the bus."],
    ],
    explain: [
      '**First conditional** gerçek ve olası durumlar: If + present simple, will + fiil. "If it rains, I’ll stay home." Türkçedeki "Yağmur yağarsa evde kalırım" gibi.',
      '**Second conditional** hayali ya da şu an gerçek olmayan durumlar: If + past simple, would + fiil. "If I had more time, I would learn the guitar" (Zamanım olsaydı / olsa gitar öğrenirdim).',
      'Second conditional’da "if I were" yaygındır: "If I were you, I’d take the job." If tarafına will ya da would gelmez.',
    ],
    mistakes: [
      { wrong: 'If it will rain, I will stay home.', right: 'If it rains, I will stay home.', note: 'If tarafında will yok.' },
      { wrong: 'If I would have money, I would buy it.', right: 'If I had money, I would buy it.', note: 'If tarafında past simple.' },
      { wrong: 'If I am you, I would go.', right: 'If I were you, I would go.', note: 'Hayali durum: were.' },
    ],
    examples: [
      ["If you're hungry, I'll make a sandwich.", 'Açsan sandviç yaparım.'],
      ["If I lived by the sea, I'd swim every day.", 'Deniz kenarında yaşasaydım her gün yüzerdim.'],
      ["What would you do if you won the lottery?", 'Piyango çıksa ne yapardın?'],
    ],
    exercises: [
      { t: 'choice', q: 'If you ___ now, you’ll catch the train.', opts: ['leave', 'will leave', 'left'], a: 0, why: 'First conditional: if + present.' },
      { t: 'choice', q: 'If I ___ rich, I would travel the world.', opts: ['am', 'were', 'will be'], a: 1, why: 'Hayali durum.' },
      { t: 'gap', q: 'If she calls, I ___ (tell) her.', a: ["will tell", "'ll tell"], why: 'Gerçek olasılık.' },
      { t: 'gap', q: 'If we had a garden, we ___ (get) a dog.', a: ["would get", "'d get"], why: 'Second conditional.' },
      { t: 'order', words: ['were', 'I', 'if', 'you', "I'd", 'it', 'buy'], a: "if I were you I'd buy it", why: 'Tavsiye kalıbı.' },
      { t: 'tr', tr: 'Daha çok zamanım olsaydı İngilizce kursuna giderdim.', a: ['if i had more time, i would go to an english course', "if i had more time i'd go to an english course", 'if i had more time, i would take an english course', "if i had more time, i'd take an english course"], why: 'Second conditional.' },
    ],
    speak: { task: 'Yarın hava güzel olursa ne yapacağını, piyango çıksa ne yapacağını söyle.', example: "If it's sunny tomorrow, I'll go for a walk. If I won the lottery, I'd buy a house by the sea." },
    chat: { partner: { name: 'Kate', initial: 'K', role: 'a fun friend playing a "what would you do if..." game' }, brief: 'Kate seninle "olsa ne yapardın" oyunu oynuyor. Gerçek planlarını da hayallerini de anlat.', goals: ['First conditional ile bir plan söyle', 'Second conditional ile bir hayal anlat', 'Kate’e What would you do if… diye sor'], opening: "Okay, quick game! If you could live in any city in the world, where would you live?", hint: "If I could live anywhere, I'd live in Barcelona." },
  },

  articles: {
    scene: [
      ['A', 'I saw a great film yesterday.'],
      ['B', 'Oh, what was the film about?'],
      ['A', 'A man who lives on the moon. The ending was amazing.'],
    ],
    explain: [
      'Türkçede article olmadığı için bu konu Türk konuşanların en sık hatasıdır. **A/an** ilk kez bahsedilen, "herhangi bir" tekil şey: "I bought a car."',
      '**The** konuşanların ikisinin de bildiği belirli şey: "The car is red" (az önce bahsettiğim araba). Tek olan şeylerde de the: the sun, the city centre.',
      'Genel olarak konuşurken çoğul ya da sayılamayan isimlerde article yok: "I like dogs", "Coffee is expensive". Meslek söylerken a/an şart: "She is a doctor".',
    ],
    mistakes: [
      { wrong: 'I am teacher.', right: 'I am a teacher.', note: 'Meslekte a/an.' },
      { wrong: 'The life is short.', right: 'Life is short.', note: 'Genel kavram: article yok.' },
      { wrong: 'I have car.', right: 'I have a car.', note: 'Tekil sayılabilir isim tek başına durmaz.' },
    ],
    examples: [
      ["There's a café near my house. The café has great cakes.", 'Evimin yakınında bir kafe var. O kafenin harika pastaları var.'],
      ['She works as an engineer.', 'Mühendis olarak çalışıyor.'],
      ['I love music.', 'Müziği severim (genel olarak).'],
      ['Can you close the door, please?', 'Kapıyı kapatabilir misin? (bu odanın kapısı)'],
    ],
    exercises: [
      { t: 'choice', q: 'My sister is ___ architect.', opts: ['a', 'an', 'the'], a: 1, why: 'Meslek + sesli harf: an.' },
      { t: 'choice', q: "I don't like ___ coffee.", opts: ['the', 'a', '— (hiçbiri)'], a: 2, why: 'Genel: article yok.' },
      { t: 'choice', q: 'I bought a shirt and ___ trousers. ___ shirt is blue.', opts: ['some / The', 'a / A', 'the / A'], a: 0, why: 'İkinci bahiste the.' },
      { t: 'gap', q: 'Could you pass me ___ salt, please?', a: ['the'], why: 'Masadaki belli tuz.' },
      { t: 'gap', q: "He's ___ honest man.", a: ['an'], why: 'Honest sesli harfle okunur (h okunmaz).' },
      { t: 'tr', tr: 'Ben bir yazılım geliştiricisiyim.', a: ['i am a software developer', "i'm a software developer", 'i am a developer', "i'm a developer"], why: 'Meslekte a.' },
    ],
    speak: { task: 'Kendini ve işini tanıt, sonra evinin yakınındaki bir yeri anlat (önce a, sonra the kullan).', example: "I'm an engineer. There's a park near my house. The park is really quiet." },
    chat: { partner: { name: 'Ben', initial: 'B', role: 'a friendly stranger at a party asking about your life' }, brief: 'Bir partide Ben ile tanışıyorsun. İşini, yaşadığın yeri ve hobilerini anlat.', goals: ['Mesleğini a/an ile söyle', 'Yaşadığın yerde bir yeri önce a, sonra the ile anlat', 'Genel olarak sevdiğin bir şeyi söyle (article olmadan)'], opening: "Hi, I don't think we've met. I'm Ben. So, what do you do?", hint: "Nice to meet you, Ben. I'm an engineer." },
  },

  'gerund-inf': {
    scene: [
      ['A', 'I enjoy cooking, but I hate washing the dishes.'],
      ['B', 'Same here. I want to buy a dishwasher.'],
      ['A', 'Good idea. I decided to get one last month!'],
    ],
    explain: [
      'Bazı fiillerden sonra **-ing** gelir: enjoy, finish, mind, avoid, suggest, keep, like, love, hate. "I enjoy reading."',
      'Bazı fiillerden sonra **to + fiil** gelir: want, need, decide, hope, plan, promise, would like, try (denemek). "I want to learn."',
      'Edatlardan (about, of, at, without, before) sonra her zaman -ing: "I’m good at cooking", "Thanks for helping".',
    ],
    mistakes: [
      { wrong: 'I enjoy to swim.', right: 'I enjoy swimming.', note: 'Enjoy + -ing.' },
      { wrong: 'I want going home.', right: 'I want to go home.', note: 'Want + to.' },
      { wrong: "I'm thinking to change my job.", right: "I'm thinking of changing my job.", note: 'Think of + -ing.' },
    ],
    examples: [
      ['Would you mind opening the window?', 'Pencereyi açar mısınız?'],
      ["I've decided to quit sugar.", 'Şekeri bırakmaya karar verdim.'],
      ['She keeps forgetting my name.', 'Adımı unutup duruyor.'],
      ["I'm looking forward to seeing you.", 'Seni görmeyi dört gözle bekliyorum.'],
    ],
    exercises: [
      { t: 'choice', q: 'I need ___ some milk.', opts: ['buying', 'to buy', 'buy'], a: 1, why: 'Need + to.' },
      { t: 'choice', q: 'Have you finished ___ the report?', opts: ['writing', 'to write', 'write'], a: 0, why: 'Finish + -ing.' },
      { t: 'gap', q: "I'm interested in ___ (learn) Italian.", a: ['learning'], why: 'Edattan sonra -ing.' },
      { t: 'gap', q: 'We hope ___ (see) you soon.', a: ['to see'], why: 'Hope + to.' },
      { t: 'order', words: ['mind', 'you', 'would', 'waiting', 'minute', 'a'], a: 'would you mind waiting a minute', why: 'Mind + -ing.' },
      { t: 'tr', tr: 'Spor yapmayı seviyorum ama koşmaktan nefret ederim.', a: ['i like doing sport but i hate running', 'i love doing sport but i hate running', 'i like exercising but i hate running', 'i like doing sports but i hate running', 'i love doing sports, but i hate running', 'i like doing sport, but i hate running'], why: 'Like/hate + -ing.' },
    ],
    speak: { task: 'Boş zamanında yapmaktan hoşlandığın bir şeyi ve gelecek yıl yapmaya karar verdiğin bir şeyi söyle.', example: "I enjoy walking by the sea, and I've decided to learn the guitar next year." },
    chat: { partner: { name: 'Mia', initial: 'M', role: 'a friendly fitness coach at a gym interview' }, brief: 'Spor salonundaki koç Mia ilk görüşmede alışkanlıklarını ve hedeflerini soruyor.', goals: ['Yapmaktan hoşlandığın bir sporu söyle (-ing)', 'Bir hedefini want/hope to ile söyle', 'Kaçındığın ya da sevmediğin bir şeyi anlat'], opening: "Welcome! Let's get to know you. What kind of exercise do you enjoy?", hint: 'I enjoy swimming, but I want to get stronger.' },
  },

  relative: {
    scene: [
      ['A', "Who's that woman?"],
      ['B', "She's the teacher who helped me with my English."],
      ['A', 'And is that the café that you told me about?'],
      ['B', 'Yes, the one which has the best cheesecake!'],
    ],
    explain: [
      'Relative clause, bir ismi tanımlayan yan cümledir. Türkçedeki "-en, -an, -dığı" yapılarının karşılığıdır: "bana yardım eden öğretmen" = "the teacher who helped me".',
      '**Who** insanlar için, **which** şeyler için, **that** ikisi için de kullanılabilir (günlük konuşmada çok yaygın). **Where** yerler için: "the city where I was born".',
      'Türkçede tanımlayan kısım önde, İngilizcede arkada gelir. Önce ismi söyle, sonra who/which/that ile açıkla.',
    ],
    mistakes: [
      { wrong: 'The man which lives next door.', right: 'The man who lives next door.', note: 'İnsan için who/that.' },
      { wrong: 'This is the book I told you about it.', right: 'This is the book I told you about.', note: 'Fazladan zamir (it) eklenmez.' },
      { wrong: 'The city that I born.', right: 'The city where I was born.', note: 'Yer için where.' },
    ],
    examples: [
      ['I have a friend who speaks five languages.', 'Beş dil konuşan bir arkadaşım var.'],
      ['This is the phone that I bought last week.', 'Bu geçen hafta aldığım telefon.'],
      ["That's the restaurant where we had our first date.", 'İlk buluşmamızı yaptığımız restoran bu.'],
    ],
    exercises: [
      { t: 'choice', q: 'The woman ___ lives upstairs is a nurse.', opts: ['which', 'who', 'where'], a: 1, why: 'İnsan: who.' },
      { t: 'choice', q: "That's the hotel ___ we stayed last summer.", opts: ['where', 'which', 'who'], a: 0, why: 'Yer: where.' },
      { t: 'gap', q: 'I lost the keys ___ you gave me.', a: ['that', 'which'], why: 'Şey: that/which.' },
      { t: 'gap', q: 'Do you know anyone ___ can fix my bike?', a: ['who', 'that'], why: 'İnsan: who/that.' },
      { t: 'order', words: ['the', 'is', 'this', 'that', 'film', 'I', 'love'], a: 'this is the film that I love', why: 'İsim + that + yan cümle.' },
      { t: 'tr', tr: 'Dün tanıştığım adam doktor.', a: ['the man i met yesterday is a doctor', 'the man who i met yesterday is a doctor', 'the man that i met yesterday is a doctor', 'the man whom i met yesterday is a doctor'], why: 'Tanımlayan kısım isimden sonra.' },
    ],
    speak: { task: 'Hayatında önemli bir kişiyi ve sevdiğin bir yeri relative clause ile anlat.', example: "My best friend is someone who always makes me laugh. My favourite place is a café where I read on Sundays." },
    chat: { partner: { name: 'Leo', initial: 'L', role: 'a tourist who is lost and asks you to describe places and people' }, brief: 'Turist Leo şehri tanımıyor. Yerleri ve insanları who/which/where ile tarif et.', goals: ['Who ile bir kişiyi tarif et', 'Where ile bir yeri tarif et', 'That/which ile bir şeyi tarif et'], opening: "Excuse me, I'm looking for a good place to eat. Do you know somewhere nice?", hint: "There's a small restaurant where they make great kebab." },
  },
};
