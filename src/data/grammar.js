// Grammar curriculum. `topics` is the full map (used by the test and the profile);
// `lessons` holds the lessons that are written so far.
export const units = [
  { id: 'u1', title: 'Şimdi ve alışkanlıklar' },
  { id: 'u2', title: 'Geçmiş' },
  { id: 'u3', title: 'Geçmiş ve şimdi bağlantısı' },
  { id: 'u4', title: 'Gelecek' },
  { id: 'u5', title: 'Modallar' },
  { id: 'u6', title: 'Koşul cümleleri' },
  { id: 'u7', title: 'Cümle yapıları' },
  { id: 'u8', title: 'Detaylar' },
];

export const topics = [
  { id: 'present', unit: 'u1', title: 'Present simple ve continuous', level: 'A2' },
  { id: 'questions', unit: 'u1', title: 'Soru kurma', level: 'A2' },
  { id: 'past-simple', unit: 'u2', title: 'Past simple', level: 'A2' },
  { id: 'past-continuous', unit: 'u2', title: 'Past continuous', level: 'B1' },
  { id: 'used-to', unit: 'u2', title: 'Used to', level: 'B1' },
  { id: 'present-perfect', unit: 'u3', title: 'Present perfect', level: 'B1' },
  { id: 'perfect-vs-past', unit: 'u3', title: 'Present perfect mi, past simple mı?', level: 'B1' },
  { id: 'future', unit: 'u4', title: 'Will, going to ve plan', level: 'B1' },
  { id: 'modals', unit: 'u5', title: 'Should, must, have to', level: 'B1' },
  { id: 'possibility', unit: 'u5', title: 'Might, may, could (olasılık)', level: 'B1' },
  { id: 'conditionals', unit: 'u6', title: 'First ve second conditional', level: 'B1' },
  { id: 'wish', unit: 'u6', title: 'Wish ve third conditional', level: 'B2' },
  { id: 'passive', unit: 'u7', title: 'Passive', level: 'B1' },
  { id: 'relative', unit: 'u7', title: 'Relative clauses (who, which, that)', level: 'B1' },
  { id: 'reported', unit: 'u7', title: 'Reported speech', level: 'B2' },
  { id: 'articles', unit: 'u8', title: 'A, an, the', level: 'A2' },
  { id: 'gerund-inf', unit: 'u8', title: 'Gerund mı, infinitive mi?', level: 'B1' },
  { id: 'prepositions', unit: 'u8', title: 'In, on, at ve diğer edatlar', level: 'A2' },
  { id: 'comparatives', unit: 'u8', title: 'Karşılaştırma', level: 'A2' },
  { id: 'phrasal', unit: 'u8', title: 'Günlük phrasal verbs', level: 'B1' },
];

export const topicIds = topics.map((t) => t.id);
export const getTopic = (id) => topics.find((t) => t.id === id);

export const lessons = {
  present: {
    scene: [
      ['A', "Hi Emre! What are you doing these days?"],
      ['B', "I'm working from home this month. Usually I work at the office, but they're painting it."],
      ['A', 'Nice. Do you like working from home?'],
      ['B', "I do, but I'm drinking too much coffee!"],
    ],
    explain: [
      '**Present simple** (I work) her zaman, genelde, alışkanlık olarak yaptığımız şeyler için: işin, rutinin, gerçekler. "Usually, every day, often, never" gibi kelimelerle sık gelir.',
      '**Present continuous** (I am working) şu an ya da bu günlerde geçici olarak olan şeyler için: "now, at the moment, this week, these days".',
      'Türkçede "çalışıyorum" hem "genelde çalışırım" hem "şu an çalışıyorum" anlamına gelebilir. İngilizcede bu ikisini ayırmak gerekir.',
      'Bazı fiiller (like, want, know, need, believe) genelde -ing almaz: "I know", "I am knowing" değil.',
    ],
    mistakes: [
      { wrong: 'I am work in a bank.', right: 'I work in a bank.', note: 'Genel durum: am + fiil kullanılmaz.' },
      { wrong: 'She go to the gym every day.', right: 'She goes to the gym every day.', note: 'He/she/it ile fiile -s eklenir.' },
      { wrong: "I'm wanting a coffee.", right: 'I want a coffee.', note: 'Want, -ing almaz.' },
    ],
    examples: [
      ['I usually take the bus to work.', 'Genelde işe otobüsle giderim.'],
      ["I'm taking a taxi today because it's raining.", 'Bugün yağmur yağdığı için taksiye biniyorum.'],
      ['Water boils at 100 degrees.', 'Su 100 derecede kaynar.'],
      ["What are you reading at the moment?", 'Şu an ne okuyorsun?'],
      ['He doesn’t eat meat.', 'Et yemez.'],
    ],
    exercises: [
      { t: 'choice', q: 'Listen! Someone ___ at the door.', opts: ['knocks', 'is knocking', 'knock'], a: 1, why: '"Listen!" şu anı anlatır: continuous.' },
      { t: 'choice', q: 'My brother ___ in Ankara.', opts: ['lives', 'is live', 'living'], a: 0, why: 'Kalıcı durum: present simple, he ile -s.' },
      { t: 'gap', q: 'I ___ (not / understand) this word.', a: ["don't understand", 'do not understand'], why: 'Understand -ing almaz.' },
      { t: 'gap', q: 'This week we ___ (stay) at my aunt’s house.', a: ["are staying", "'re staying"], why: '"This week" geçici durum.' },
      { t: 'order', words: ['usually', 'I', 'coffee', 'drink', 'tea', 'but', 'today', "I'm", 'drinking'], a: "I usually drink tea but today I'm drinking coffee", why: 'Alışkanlık + bugüne özel durum.' },
      { t: 'tr', tr: 'Şu an ne yapıyorsun?', a: ['what are you doing now', 'what are you doing right now', 'what are you doing at the moment'], why: 'Şu an: continuous.' },
    ],
    speak: { task: 'Genelde hafta sonları ne yaptığını ve bu hafta sonu farklı olarak ne yaptığını anlat.', example: "I usually visit my parents, but this weekend I'm working." },
    chat: { partner: { name: 'Lisa', initial: 'L', role: 'a friendly colleague having coffee with you' }, brief: 'İş arkadaşın Lisa ile kahve molası. Günlük rutinini ve bu aralar neyle uğraştığını konuş.', goals: ['Günlük rutinini anlat', 'Bu aralar yaptığın bir şeyi anlat', 'Lisa’ya rutinini sor'], opening: 'Hey! You look busy. What are you working on these days?', hint: "I'm working on a new project at the moment." },
  },

  'past-simple': {
    scene: [
      ['A', 'How was your weekend?'],
      ['B', 'Great! I went to Izmir and visited my cousin.'],
      ['A', 'Did you go to the beach?'],
      ['B', "No, we didn't. It rained all day on Saturday."],
    ],
    explain: [
      '**Past simple** geçmişte bitmiş, zamanı belli olan olaylar için kullanılır: yesterday, last week, in 2020, two days ago.',
      'Düzenli fiiller -ed alır (worked, visited). Düzensiz fiillerin kendi hali vardır (go → went, see → saw, buy → bought). En sık 30 düzensiz fiili ezberlemek günlük konuşmanın çoğunu kurtarır.',
      'Olumsuz ve soruda **did** kullanılır ve fiil yalın kalır: "I didn’t go", "Did you see?". "I didn’t went" yanlıştır.',
    ],
    mistakes: [
      { wrong: "I didn't went to work.", right: "I didn't go to work.", note: 'Did varsa fiil yalın.' },
      { wrong: 'Did you saw the film?', right: 'Did you see the film?', note: 'Soruda da fiil yalın.' },
      { wrong: 'Yesterday I go to the market.', right: 'Yesterday I went to the market.', note: 'Geçmiş zaman eki unutulmamalı.' },
    ],
    examples: [
      ['I bought a new phone last week.', 'Geçen hafta yeni bir telefon aldım.'],
      ['We met in 2019.', '2019’da tanıştık.'],
      ["She didn't call me back.", 'Beni geri aramadı.'],
      ['What time did you get home?', 'Eve saat kaçta geldin?'],
    ],
    exercises: [
      { t: 'choice', q: 'I ___ him at the party last night.', opts: ['see', 'saw', 'seen'], a: 1, why: 'See → saw.' },
      { t: 'choice', q: '___ you sleep well?', opts: ['Did', 'Do', 'Were'], a: 0, why: 'Geçmiş zaman sorusu: did.' },
      { t: 'gap', q: 'We ___ (not / have) time for breakfast.', a: ["didn't have", 'did not have'], why: 'Did not + yalın fiil.' },
      { t: 'gap', q: 'She ___ (leave) the office at six.', a: ['left'], why: 'Leave → left.' },
      { t: 'order', words: ['did', 'what', 'you', 'yesterday', 'do'], a: 'what did you do yesterday', why: 'Soru kelimesi + did + özne + fiil.' },
      { t: 'tr', tr: 'Dün akşam ne yedin?', a: ['what did you eat last night', 'what did you eat yesterday evening', 'what did you have last night', 'what did you have for dinner last night'], why: 'Did + yalın fiil.' },
    ],
    speak: { task: 'Geçen hafta sonu ne yaptığını iki üç cümleyle anlat.', example: 'I stayed at home on Saturday and I met my friends on Sunday.' },
    chat: { partner: { name: 'Mark', initial: 'M', role: 'a curious neighbour asking about your trip' }, brief: 'Komşun Mark son tatilini merak ediyor. Nereye gittiğini, ne yaptığını ve ne olduğunu anlat.', goals: ['Nereye gittiğini söyle', 'Orada yaptığın iki şeyi anlat', 'Mark’a da geçmişle ilgili bir soru sor'], opening: "Hey, I haven't seen you for a while! Were you away?", hint: 'Yes, I went to Antalya for a week.' },
  },

  'past-continuous': {
    scene: [
      ['A', 'Why didn’t you answer my call?'],
      ['B', 'Sorry, I was driving when you called.'],
      ['A', 'Oh, okay. What were you doing at 9, then?'],
      ['B', 'I was having dinner with my family.'],
    ],
    explain: [
      '**Past continuous** (was/were + -ing) geçmişte belli bir anda devam eden eylemi anlatır: "Saat 9’da yemek yiyordum."',
      'Çoğunlukla past simple ile birlikte gelir: uzun eylem continuous, araya giren kısa olay simple. "I was cooking when the phone rang."',
      '**When** genelde kısa olayın önüne, **while** uzun eylemin önüne gelir: "While I was cooking, the phone rang."',
    ],
    mistakes: [
      { wrong: 'I was cook when you called.', right: 'I was cooking when you called.', note: 'Was/were + fiil-ing.' },
      { wrong: 'They was watching TV.', right: 'They were watching TV.', note: 'They/we/you ile were.' },
    ],
    examples: [
      ['I was sleeping when the alarm went off.', 'Alarm çaldığında uyuyordum.'],
      ['What were you doing at 8 o’clock?', 'Saat 8’de ne yapıyordun?'],
      ['While we were walking, it started to rain.', 'Yürürken yağmur başladı.'],
    ],
    exercises: [
      { t: 'choice', q: 'I ___ a shower when the lights went out.', opts: ['took', 'was taking', 'am taking'], a: 1, why: 'Devam eden uzun eylem.' },
      { t: 'choice', q: 'While she was reading, her phone ___.', opts: ['was ringing', 'rang', 'rings'], a: 1, why: 'Araya giren kısa olay: past simple.' },
      { t: 'gap', q: 'We ___ (wait) for the bus when we saw the accident.', a: ['were waiting'], why: 'We + were + -ing.' },
      { t: 'gap', q: 'What ___ you ___ (do) at midnight?', a: ['were doing', 'were you doing'], why: 'Were + özne + -ing.' },
      { t: 'order', words: ['was', 'when', 'I', 'called', 'working', 'you'], a: 'I was working when you called', why: 'Uzun eylem + when + kısa olay.' },
      { t: 'tr', tr: 'Sen aradığında yemek yapıyordum.', a: ['i was cooking when you called'], why: 'Uzun eylem continuous, araya giren simple.' },
    ],
    speak: { task: 'Dün akşam saat 8’de ne yaptığını ve o sırada ne olduğunu anlat.', example: 'At 8 I was watching a film when my friend called me.' },
    chat: { partner: { name: 'Officer Hall', initial: 'H', role: 'a polite police officer asking a witness what they saw' }, brief: 'Mahallede küçük bir kaza oldu. Polis memuru o sırada ne yaptığını ve ne gördüğünü soruyor.', goals: ['O sırada ne yaptığını söyle', 'Ne gördüğünü anlat', 'Hava ya da ortamı anlat'], opening: 'Good afternoon. I understand you saw the accident. What were you doing at the time?', hint: 'I was walking to the bakery when I heard a loud noise.' },
  },

  'used-to': {
    scene: [
      ['A', 'Do you still play football?'],
      ['B', "Not really. I used to play every weekend, but now I don't have time."],
      ['A', 'Me too. I used to live near a park.'],
    ],
    explain: [
      '**Used to + fiil** geçmişte alışkanlık olan ama artık olmayan şeyler için: "Eskiden ... yapardım."',
      'Olumsuz ve soru: "I didn’t use to", "Did you use to?". Burada did varken "use" -d almaz.',
      '"Be used to" (bir şeye alışkın olmak) farklı bir yapıdır: "I’m used to waking up early" = erken kalkmaya alışkınım.',
    ],
    mistakes: [
      { wrong: 'I use to smoke.', right: 'I used to smoke.', note: 'Olumlu cümlede used.' },
      { wrong: 'Did you used to live here?', right: 'Did you use to live here?', note: 'Did varken use.' },
    ],
    examples: [
      ['I used to be very shy.', 'Eskiden çok utangaçtım.'],
      ["We didn't use to have a car.", 'Eskiden arabamız yoktu.'],
      ['Did you use to play an instrument?', 'Eskiden bir enstrüman çalar mıydın?'],
    ],
    exercises: [
      { t: 'choice', q: 'When I was a child, I ___ hate vegetables.', opts: ['use to', 'used to', 'was used to'], a: 1, why: 'Geçmiş alışkanlık.' },
      { t: 'choice', q: '___ you use to walk to school?', opts: ['Did', 'Were', 'Do'], a: 0, why: 'Soru: did + use to.' },
      { t: 'gap', q: 'My dad ___ (smoke), but he stopped ten years ago.', a: ['used to smoke'], why: 'Artık olmayan alışkanlık.' },
      { t: 'gap', q: "I ___ (not / like) coffee, but now I love it.", a: ["didn't use to like", 'did not use to like'], why: 'Didn’t use to.' },
      { t: 'order', words: ['used', 'in', 'we', 'live', 'to', 'Bursa'], a: 'we used to live in Bursa', why: 'Özne + used to + fiil.' },
      { t: 'tr', tr: 'Eskiden çok kitap okurdum.', a: ['i used to read a lot of books', 'i used to read a lot', 'i used to read many books'], why: 'Used to + yalın fiil.' },
    ],
    speak: { task: 'Çocukken yaptığın ama artık yapmadığın iki şeyi anlat.', example: 'I used to play in the street every evening, but now I work late.' },
    chat: { partner: { name: 'Grandpa Joe', initial: 'J', role: 'a warm elderly man who loves talking about the old days' }, brief: 'Parkta tanıştığın Joe eski günleri anlatıyor ve senin çocukluğunu merak ediyor.', goals: ['Çocukken yaptığın bir şeyi anlat', 'Artık yapmadığın bir alışkanlığı söyle', 'Joe’ya eskiden ne yaptığını sor'], opening: 'Ah, this park has changed so much. When I was young, there used to be a little cinema here. Where did you grow up?', hint: 'I grew up in Istanbul. We used to play in the street.' },
  },

  'present-perfect': {
    scene: [
      ['A', 'Have you ever been to London?'],
      ['B', "Yes, I've been there twice. Have you?"],
      ['A', "No, I haven't. But I've just booked a ticket!"],
    ],
    explain: [
      '**Present perfect** (have/has + V3) geçmişteki bir olayı zamanını söylemeden, şimdiyle bağlantılı anlatır: deneyimler (ever/never), yeni olan şeyler (just, already, yet) ve hâlâ süren durumlar (for, since).',
      'Türkçede bu yapının birebir karşılığı yok: "Londra’ya gittim" de "Londra’da bulundum" da olabilir. Zaman belliyse past simple, belli değilse ya da şimdiyi ilgilendiriyorsa present perfect.',
      'For süre ile (for two years), since başlangıç noktası ile (since 2020) kullanılır: "I have lived here for five years."',
    ],
    mistakes: [
      { wrong: 'I live here since 2018.', right: "I've lived here since 2018.", note: 'Hâlâ süren durum: present perfect.' },
      { wrong: 'Have you ever went to Paris?', right: 'Have you ever been to Paris?', note: 'Have + V3 (been/gone).' },
      { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', note: 'Yesterday varsa past simple.' },
    ],
    examples: [
      ["I've never tried sushi.", 'Hiç suşi denemedim.'],
      ["She's just left.", 'Az önce çıktı.'],
      ["Have you finished yet?", 'Bitirdin mi?'],
      ["We've known each other for ten years.", 'On yıldır birbirimizi tanıyoruz.'],
    ],
    exercises: [
      { t: 'choice', q: 'I ___ this film three times.', opts: ['saw', 'have seen', 'have saw'], a: 1, why: 'Deneyim, zaman yok.' },
      { t: 'choice', q: 'She has worked here ___ 2021.', opts: ['for', 'since', 'from'], a: 1, why: 'Başlangıç noktası: since.' },
      { t: 'gap', q: '___ you ever ___ (eat) Indian food?', a: ['have eaten', 'have you ever eaten'], why: 'Have + özne + ever + V3.' },
      { t: 'gap', q: "I can't find my keys. I ___ (lose) them.", a: ["have lost", "'ve lost"], why: 'Şimdiye etkisi var.' },
      { t: 'order', words: ['been', 'have', 'to', 'never', 'Japan', 'I'], a: 'I have never been to Japan', why: 'Have + never + V3.' },
      { t: 'tr', tr: 'Burada üç yıldır yaşıyorum.', a: ["i've lived here for three years", 'i have lived here for three years', "i've been living here for three years", 'i have been living here for three years'], why: 'Hâlâ süren durum + for.' },
    ],
    speak: { task: 'Hayatında hiç yapmadığın ama yapmak istediğin bir şeyi ve yaptığın ilginç bir şeyi söyle.', example: "I've never been to Japan, but I've tried sushi many times." },
    chat: { partner: { name: 'Nina', initial: 'N', role: 'a traveller you meet at a hostel who loves comparing travel experiences' }, brief: 'Hostelde tanıştığın Nina ile gittiğin ve gitmek istediğin yerleri konuşuyorsunuz.', goals: ['Gittiğin bir yeri söyle (have been)', 'Hiç yapmadığın bir şeyi söyle (have never)', 'Nina’ya bir deneyim sorusu sor (Have you ever)'], opening: "Hi! Is this your first time in Lisbon? I've been here three times already!", hint: "Yes, it's my first time. I've never been to Portugal before." },
  },

  'perfect-vs-past': {
    scene: [
      ['A', 'Have you seen the new Batman film?'],
      ['B', 'Yes, I saw it last Friday.'],
      ['A', 'Did you like it?'],
      ['B', "It was okay. I've seen better ones."],
    ],
    explain: [
      'Kural basit: **zaman belliyse past simple**, zaman yoksa ya da konu şimdiyi ilgilendiriyorsa **present perfect**.',
      'Sohbet çoğu zaman present perfect ile başlar (Have you seen…?) ve ayrıntıya geçince past simple’a döner (When did you see it?).',
      '"Yesterday, last week, in 2015, ago, when" gibi kelimeler past simple ister. "Ever, never, just, already, yet, so far" genelde present perfect ister.',
    ],
    mistakes: [
      { wrong: "I've been to Rome last year.", right: 'I went to Rome last year.', note: 'Last year: past simple.' },
      { wrong: 'When have you arrived?', right: 'When did you arrive?', note: 'When sorusu: past simple.' },
    ],
    examples: [
      ["I've lost my wallet. I lost it on the bus.", 'Cüzdanımı kaybettim. Otobüste kaybettim.'],
      ["Have you had lunch? — Yes, I had a sandwich at 12.", 'Öğle yemeği yedin mi? Evet, 12’de sandviç yedim.'],
      ["She's worked here since May. Before that, she worked in a café.", 'Mayıstan beri burada çalışıyor. Öncesinde bir kafede çalıştı.'],
    ],
    exercises: [
      { t: 'choice', q: 'I ___ my homework. Can I go out now?', opts: ['finished', 'have finished', 'finish'], a: 1, why: 'Şimdiye sonucu var, zaman yok.' },
      { t: 'choice', q: 'We ___ in a small village when I was a child.', opts: ['have lived', 'lived', 'live'], a: 1, why: '"When I was a child" belli geçmiş.' },
      { t: 'gap', q: 'When ___ you ___ (start) this job?', a: ['did start', 'did you start'], why: 'When: past simple.' },
      { t: 'gap', q: "I ___ (not / see) Ali yet today.", a: ["haven't seen", 'have not seen'], why: 'Yet + bugün henüz bitmedi.' },
      { t: 'choice', q: '"Have you ever eaten snails?" "Yes, I ___ them in France."', opts: ['have eaten', 'ate', 'eat'], a: 1, why: 'Ayrıntıya geçince past simple.' },
      { t: 'tr', tr: 'Anahtarlarımı kaybettim. Dün akşam kaybettim.', a: ["i've lost my keys. i lost them last night", 'i have lost my keys. i lost them last night', "i've lost my keys. i lost them yesterday evening"], why: 'Sonuç present perfect, zaman past simple.' },
    ],
    speak: { task: 'Gittiğin bir şehri present perfect ile söyle, sonra ne zaman gittiğini ve ne yaptığını past simple ile anlat.', example: "I've been to Rome. I went there in 2022 and I ate amazing pasta." },
    chat: { partner: { name: 'Sam', initial: 'S', role: 'a colleague chatting about films, books and trips' }, brief: 'Sam ile izlediğin filmler ve gittiğin yerler hakkında konuşuyorsunuz. Önce deneyimi söyle, sonra ayrıntıyı ver.', goals: ['Present perfect ile bir deneyim söyle', 'Past simple ile ne zaman olduğunu anlat', 'Sam’e Have you ever… diye sor'], opening: 'Have you seen any good films recently? I need something for the weekend.', hint: 'Yes, I have. I saw a great one last Saturday.' },
  },
};

import { more } from './lessons2.js';
Object.assign(lessons, more);
