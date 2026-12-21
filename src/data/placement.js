// Placement test item banks. Levels: 0 A1, 1 A2, 2 B1, 3 B2, 4 C1, 5 C2.
// Built for every learner, from someone who knows almost no English to a near-native speaker.
// Vocabulary and grammar are adaptive: the test picks the next item near the learner's current estimate.

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

// Where the adaptive test starts, chosen by the learner before the test.
export const STARTS = [
  { label: 'Hiç bilmiyorum', sub: 'Birkaç kelime belki', start: 0 },
  { label: 'Biraz biliyorum', sub: 'Basit cümleler kurabilirim', start: 1 },
  { label: 'Orta', sub: 'Günlük konuşmayı idare ederim', start: 2 },
  { label: 'İyi', sub: 'Rahat anlaşırım, bazen takılırım', start: 3 },
  { label: 'Çok iyi', sub: 'Neredeyse her şeyi anlarım', start: 4 },
];

// Pick the Turkish meaning of the word in *stars*.
export const vocab = [
  { lv: 0, s: 'Good *morning*!', opts: ['gece', 'sabah', 'akşam', 'öğle'], a: 1 },
  { lv: 0, s: 'I have two *brothers*.', opts: ['kız kardeş', 'erkek kardeş', 'arkadaş', 'kuzen'], a: 1 },
  { lv: 0, s: 'The car is *red*.', opts: ['mavi', 'kırmızı', 'büyük', 'eski'], a: 1 },
  { lv: 0, s: 'I am *hungry*.', opts: ['aç', 'yorgun', 'mutlu', 'hasta'], a: 0 },
  { lv: 0, s: 'See you *tomorrow*.', opts: ['dün', 'bugün', 'yarın', 'sonra'], a: 2 },
  { lv: 0, s: 'I *usually* get up at seven.', opts: ['genellikle', 'asla', 'bazen', 'hemen'], a: 0 },
  { lv: 0, s: 'The shop is *closed* on Sunday.', opts: ['kalabalık', 'kapalı', 'ucuz', 'yeni'], a: 1 },
  { lv: 0, s: 'Can you *help* me with this bag?', opts: ['taşımak', 'açmak', 'yardım etmek', 'bulmak'], a: 2 },
  { lv: 1, s: 'We need to *book* a table for Friday.', opts: ['okumak', 'rezervasyon yapmak', 'temizlemek', 'taşımak'], a: 1 },
  { lv: 1, s: 'The train was *delayed* because of the snow.', opts: ['rötar yaptı', 'iptal edildi', 'doldu', 'hızlandı'], a: 0 },
  { lv: 1, s: 'I *borrowed* some money from my brother.', opts: ['ödünç verdim', 'ödünç aldım', 'harcadım', 'buldum'], a: 1 },
  { lv: 1, s: 'Please *fill in* this form.', opts: ['imzala', 'doldur', 'yırt', 'gönder'], a: 1 },
  { lv: 2, s: 'He *refused* to pay for the broken glass.', opts: ['reddetti', 'unuttu', 'kabul etti', 'ertelendi'], a: 0 },
  { lv: 2, s: 'The new rules will *affect* everyone.', opts: ['korumak', 'etkilemek', 'şaşırtmak', 'kandırmak'], a: 1 },
  { lv: 2, s: 'I can’t *afford* a new car right now.', opts: ['sürmek', 'beklemek', '(parası) yetmek', 'seçmek'], a: 2 },
  { lv: 2, s: 'She *pointed out* a mistake in my report.', opts: ['sildi', 'gizledi', 'dikkat çekti / belirtti', 'düzeltti'], a: 2 },
  { lv: 2, s: 'It was a *tough* decision.', opts: ['zor', 'hızlı', 'aptalca', 'ortak'], a: 0 },
  { lv: 3, s: 'The meeting was *postponed* until next week.', opts: ['ertelendi', 'iptal edildi', 'kısaltıldı', 'kaydedildi'], a: 0 },
  { lv: 3, s: 'His explanation was quite *vague*.', opts: ['ikna edici', 'belirsiz', 'uzun', 'komik'], a: 1 },
  { lv: 3, s: 'We need to *come up with* a better plan.', opts: ['vazgeçmek', 'bulmak / ortaya atmak', 'kopyalamak', 'beklemek'], a: 1 },
  { lv: 3, s: 'The company *reluctantly* agreed to the changes.', opts: ['isteksizce', 'hemen', 'gizlice', 'sevinçle'], a: 0 },
  { lv: 3, s: 'Prices have *soared* this year.', opts: ['düştü', 'aynı kaldı', 'fırladı', 'dalgalandı'], a: 2 },
  { lv: 4, s: 'Her argument *undermines* the whole project.', opts: ['destekliyor', 'baltalıyor', 'özetliyor', 'açıklıyor'], a: 1 },
  { lv: 4, s: 'He gave a rather *candid* interview.', opts: ['açık sözlü', 'sıkıcı', 'kısa', 'kaba'], a: 0 },
  { lv: 4, s: 'The results were *inconclusive*.', opts: ['şaşırtıcı', 'kesin olmayan', 'yanlış', 'gizli'], a: 1 },
  { lv: 4, s: 'Don’t *dwell on* your mistakes.', opts: ['takılıp kalmak', 'saklamak', 'tekrarlamak', 'gülmek'], a: 0 },
  { lv: 5, s: 'His speech was full of *platitudes*.', opts: ['basmakalıp, içi boş sözler', 'şakalar', 'yanlış rakamlar', 'iltifatlar'], a: 0 },
  { lv: 5, s: 'She has an *uncanny* ability to remember faces.', opts: ['tuhaf derecede iyi', 'sıradan', 'yeni kazanılmış', 'zayıf'], a: 0 },
  { lv: 5, s: 'The minister tried to *obfuscate* the facts.', opts: ['açıklamak', 'bulandırmak / örtbas etmek', 'abartmak', 'kanıtlamak'], a: 1 },
  { lv: 5, s: 'He’s been *on tenterhooks* all week waiting for the results.', opts: ['çok rahat', 'diken üstünde', 'çok meşgul', 'hasta'], a: 1 },
  { lv: 5, s: 'It was a *pyrrhic* victory.', opts: ['ezici', 'beklenmedik', 'bedeli çok ağır olan', 'adil'], a: 2 },
];

// Choose the correct form. Each item feeds the topic score in the profile.
export const grammar = [
  { lv: 0, topic: 'be', q: 'I ___ a teacher.', opts: ['am', 'is', 'are', 'be'], a: 0 },
  { lv: 0, topic: 'be', q: 'They ___ from Turkey.', opts: ['is', 'am', 'are', 'be'], a: 2 },
  { lv: 0, topic: 'questions', q: '___ is your name?', opts: ['Who', 'What', 'Where', 'How'], a: 1 },
  { lv: 0, topic: 'present', q: 'He ___ coffee.', opts: ["don't like", "doesn't like", "not like", "isn't like"], a: 1 },
  { lv: 0, topic: 'present', q: 'She ___ in a hospital.', opts: ['work', 'works', 'working', 'is work'], a: 1 },
  { lv: 0, topic: 'articles', q: 'I have ___ umbrella in my bag.', opts: ['a', 'an', 'the', '—'], a: 1 },
  { lv: 0, topic: 'prepositions', q: 'The meeting is ___ Monday.', opts: ['in', 'at', 'on', 'to'], a: 2 },
  { lv: 1, topic: 'past-simple', q: 'We ___ to the cinema last night.', opts: ['go', 'goes', 'went', 'have gone'], a: 2 },
  { lv: 1, topic: 'questions', q: '___ you like your new job?', opts: ['Are', 'Do', 'Is', 'Have'], a: 1 },
  { lv: 1, topic: 'present', q: 'Look! It ___.', opts: ['snows', 'is snowing', 'snowed', 'snow'], a: 1 },
  { lv: 1, topic: 'comparatives', q: 'This hotel is ___ than the last one.', opts: ['more cheap', 'cheaper', 'cheapest', 'the cheaper'], a: 1 },
  { lv: 1, topic: 'past-simple', q: 'I ___ see him at the party.', opts: ["didn't", "don't", "wasn't", "haven't"], a: 0 },
  { lv: 2, topic: 'present-perfect', q: 'I ___ to London three times.', opts: ['was', 'have been', 'went', 'am'], a: 1 },
  { lv: 2, topic: 'perfect-vs-past', q: 'I ___ my keys yesterday.', opts: ['have lost', 'lost', 'lose', 'was losing'], a: 1 },
  { lv: 2, topic: 'past-continuous', q: 'I ___ dinner when you called.', opts: ['cooked', 'was cooking', 'have cooked', 'cook'], a: 1 },
  { lv: 2, topic: 'future', q: 'Look at those clouds. It ___ rain.', opts: ['will', 'is going to', 'rains', 'would'], a: 1 },
  { lv: 2, topic: 'modals', q: 'You ___ smoke here. It’s forbidden.', opts: ["don't have to", "mustn't", "needn't", "shouldn't to"], a: 1 },
  { lv: 2, topic: 'conditionals', q: 'If it ___ tomorrow, we’ll stay at home.', opts: ['will rain', 'rains', 'rained', 'would rain'], a: 1 },
  { lv: 2, topic: 'used-to', q: 'I ___ play football every day when I was a kid.', opts: ['use to', 'used to', 'was used to', 'am used to'], a: 1 },
  { lv: 2, topic: 'gerund-inf', q: 'I enjoy ___ in the morning.', opts: ['to run', 'running', 'run', 'to running'], a: 1 },
  { lv: 2, topic: 'relative', q: 'The woman ___ lives next door is a doctor.', opts: ['which', 'who', 'what', 'whose'], a: 1 },
  { lv: 3, topic: 'conditionals', q: 'If I ___ more time, I would learn to play the piano.', opts: ['have', 'had', 'will have', 'would have'], a: 1 },
  { lv: 3, topic: 'passive', q: 'The bridge ___ in 1973.', opts: ['built', 'was built', 'has built', 'is building'], a: 1 },
  { lv: 3, topic: 'possibility', q: 'He isn’t answering. He ___ be asleep.', opts: ['might', 'must to', 'should to', 'can’t to'], a: 0 },
  { lv: 3, topic: 'reported', q: 'She told me she ___ tired.', opts: ['is being', 'was', 'were', 'has'], a: 1 },
  { lv: 3, topic: 'present-perfect', q: 'How long ___ here?', opts: ['do you live', 'have you lived', 'are you living', 'did you live'], a: 1 },
  { lv: 3, topic: 'articles', q: '___ life is not always easy.', opts: ['The', 'A', '—', 'An'], a: 2 },
  { lv: 4, topic: 'wish', q: 'I wish I ___ that email. Now everyone is angry.', opts: ["didn't send", "hadn't sent", "wouldn't send", "haven't sent"], a: 1 },
  { lv: 4, topic: 'wish', q: 'If you had told me, I ___ you.', opts: ['would help', 'will help', 'would have helped', 'had helped'], a: 2 },
  { lv: 4, topic: 'passive', q: 'The results are expected ___ next week.', opts: ['to announce', 'to be announced', 'announcing', 'being announce'], a: 1 },
  { lv: 4, topic: 'phrasal', q: 'We ran ___ milk, so I went to the shop.', opts: ['out of', 'away from', 'off', 'into'], a: 0 },
  { lv: 5, topic: 'mixed-cond', q: 'Had I known about the traffic, I ___ earlier.', opts: ['would leave', 'would have left', 'had left', 'will have left'], a: 1 },
  { lv: 5, topic: 'inversion', q: 'Not only ___ late, but he also forgot the tickets.', opts: ['he was', 'was he', 'he has been', 'did he was'], a: 1 },
  { lv: 5, topic: 'deduction-past', q: 'You ___ have told me! I would have helped.', opts: ['must', 'should', 'can', 'will'], a: 1 },
  { lv: 5, topic: 'advanced-modals', q: 'It’s high time we ___ a decision.', opts: ['make', 'made', 'will make', 'have made'], a: 1 },
];

export const reading = [
  {
    lv: 0,
    title: 'My family',
    text: `Hello! My name is Sara. I am 25 years old. I live in a small flat with my sister. My sister is a nurse. I am a student. We have a cat. Her name is Lily. She is black and white.`,
    qs: [
      { q: 'Sara kiminle yaşıyor?', opts: ['Annesiyle', 'Kız kardeşiyle', 'Arkadaşıyla', 'Yalnız'], a: 1 },
      { q: 'Sara ne iş yapıyor?', opts: ['Hemşire', 'Öğretmen', 'Öğrenci', 'Doktor'], a: 2 },
      { q: 'Lily kim?', opts: ['Kız kardeşi', 'Kedileri', 'Arkadaşı', 'Komşusu'], a: 1 },
    ],
  },
  {
    lv: 1,
    title: 'A message from Tom',
    text: `Hi Ali, I'm sorry but I can't come to the cinema tonight. I have a bad cold and I want to stay in bed. Can we go on Saturday afternoon? There's a new film at 4 o'clock. I can buy the tickets online. Text me! Tom`,
    qs: [
      { q: 'Tom neden sinemaya gelemiyor?', opts: ['Çalışıyor', 'Hasta', 'Parası yok', 'Film kötü'], a: 1 },
      { q: 'Tom ne zaman gitmek istiyor?', opts: ['Bu akşam', 'Cumartesi öğleden sonra', 'Pazar sabahı', 'Saat 8’de'], a: 1 },
      { q: 'Biletleri kim alacak?', opts: ['Ali', 'Tom', 'Sinema', 'İkisi birlikte'], a: 1 },
    ],
  },
  {
    lv: 2,
    title: 'A note from the landlord',
    text: `Dear tenants, the water will be turned off on Thursday from 9 am to 1 pm because workers need to repair a pipe in the basement. Please fill some bottles the night before. If you work from home, you might prefer to use the café on the corner, which has agreed to give our tenants a 10% discount that day. Sorry for the trouble. — Mr Collins`,
    qs: [
      { q: 'Su neden kesilecek?', opts: ['Fatura ödenmedi', 'Bodrumdaki bir boru tamir edilecek', 'Bina boyanacak', 'Su kirli'], a: 1 },
      { q: 'Kiracılardan ne yapmaları isteniyor?', opts: ['Evden çıkmaları', 'Bir gece önce şişeleri doldurmaları', 'Kafeye gitmeleri', 'Mr Collins’i aramaları'], a: 1 },
      { q: 'Kafe hakkında hangisi doğru?', opts: ['Perşembe kapalı', 'Kiracılara indirim yapacak', 'Binanın içinde', 'Mr Collins’in kafesi'], a: 1 },
    ],
  },
  {
    lv: 3,
    title: 'Why we stopped answering emails at night',
    text: `Two years ago, our small design company introduced a simple rule: nobody sends work emails after 7 pm. At first, several clients complained, and some of us worried we would lose business. Surprisingly, the opposite happened. Because people were rested, the quality of our work improved, and clients began to value the clear boundaries. We still deal with genuine emergencies by phone, but we have learned that most “urgent” messages can easily wait until the morning.`,
    qs: [
      { q: 'Kural ilk başta nasıl karşılandı?', opts: ['Herkes çok sevdi', 'Bazı müşteriler şikayet etti', 'Kimse fark etmedi', 'Şirket hemen vazgeçti'], a: 1 },
      { q: 'Kuralın sonucu ne oldu?', opts: ['İş kaybettiler', 'İşin kalitesi arttı', 'Daha çok mesai yaptılar', 'Müşteriler ayrıldı'], a: 1 },
      { q: 'Yazara göre "acil" mesajların çoğu…', opts: ['hemen cevaplanmalı', 'telefonla gelmeli', 'sabaha kadar bekleyebilir', 'aslında spam'], a: 2 },
    ],
  },
  {
    lv: 4,
    title: 'The myth of multitasking',
    text: `We like to think of ourselves as accomplished multitaskers, yet the evidence suggests otherwise. What feels like doing two things at once is, in most cases, rapid switching between tasks, and every switch carries a hidden cost. Researchers have found that heavy multitaskers are, paradoxically, worse at filtering out irrelevant information than people who prefer to focus on one thing. The irony is that the very habit we cultivate to save time may be eroding the attention we need to use that time well.`,
    qs: [
      { q: 'Metne göre "multitasking" aslında nedir?', opts: ['Gerçekten aynı anda iki iş yapmak', 'İşler arasında hızla geçiş yapmak', 'Bir işi erteleme', 'Ekip çalışması'], a: 1 },
      { q: 'Çok fazla multitasking yapanlar hakkında ne bulunmuş?', opts: ['Gereksiz bilgiyi daha iyi eliyorlar', 'Gereksiz bilgiyi elemekte daha kötüler', 'Daha hızlı okuyorlar', 'Daha az yoruluyorlar'], a: 1 },
      { q: 'Son cümledeki "ironi" nedir?', opts: ['Zaman kazanma alışkanlığı, zamanı iyi kullanmak için gereken dikkati aşındırıyor olabilir', 'Araştırmacılar da multitasking yapıyor', 'İnsanlar tek işe odaklanmayı sevmiyor', 'Teknoloji dikkati artırıyor'], a: 0 },
    ],
  },
];

// Played with text-to-speech. At most two plays each.
export const listening = [
  { lv: 0, say: 'Hello, my name is Anna. I am from London.', q: 'Anna nereli?', opts: ['Paris', 'Londra', 'New York', 'Berlin'], a: 1 },
  { lv: 0, say: 'I have three children: two boys and a girl.', q: 'Kaç çocuğu var?', opts: ['İki', 'Üç', 'Dört', 'Bir'], a: 1 },
  { lv: 1, say: 'Excuse me, is there a pharmacy near here?', q: 'Konuşan ne arıyor?', opts: ['Eczane', 'Market', 'Otobüs durağı', 'Banka'], a: 0 },
  { lv: 2, say: 'Sorry, I can’t make it on Friday. How about Saturday morning instead?', q: 'Konuşan ne yapıyor?', opts: ['Cuma’yı onaylıyor', 'Buluşmayı cumartesi sabahına almak istiyor', 'Buluşmayı iptal ediyor', 'Cuma akşamını öneriyor'], a: 1 },
  { lv: 2, say: 'The 8:15 train to Oxford will leave from platform four, not platform two.', q: 'Tren hangi perondan kalkacak?', opts: ['İki', 'Dört', 'Sekiz', 'On beş'], a: 1 },
  { lv: 3, say: 'I would have called you earlier, but my phone died and I didn’t have a charger.', q: 'Neden daha önce aramadı?', opts: ['Unuttu', 'Telefonunun şarjı bitti', 'Numarası yoktu', 'Çok meşguldü'], a: 1 },
  { lv: 5, say: 'Needless to say, the board wasn’t exactly thrilled, but they grudgingly gave it the green light, provided we keep costs in check.', q: 'Yönetim kurulu ne yaptı?', opts: ['Planı reddetti', 'İsteksizce onayladı, maliyetler kontrol altında kalırsa', 'Çok heyecanlandı', 'Kararı erteledi'], a: 1 },
  { lv: 4, say: 'Frankly, the plan sounds great on paper, but I doubt we can pull it off with this budget.', q: 'Konuşan plan hakkında ne düşünüyor?', opts: ['Çok beğeniyor ve hemen başlamak istiyor', 'Kağıt üzerinde iyi ama bu bütçeyle zor', 'Bütçe fazla bile', 'Planı hiç anlamadı'], a: 1 },
];

// Spoken (or typed) answers rated by Claude, in three sets picked by the learner's estimate so far.
export const speakingEasy = [
  { tr: 'Adını, nereli olduğunu ve ne iş yaptığını söyle. Tek kelimeyle bile olur.', en: 'What is your name? Where are you from?' },
  { tr: 'Ailenden ya da bir arkadaşından bahset.', en: 'Tell me about your family or a friend.' },
  { tr: 'Hafta sonları ne yaparsın?', en: 'What do you do at the weekend?' },
];
export const speakingHard = [
  { tr: 'İşini ya da alanını, bilmeyen birine anlat: neyi zor, neyi ilginç?', en: 'Describe your work or field to someone outside it.' },
  { tr: 'Uzaktan çalışma ofisleri tamamen ortadan kaldırmalı mı? Bir tarafı savun.', en: 'Should remote work replace offices completely? Argue one side.' },
  { tr: 'Fikrini değiştirdiğin önemli bir konuyu ve neden değiştirdiğini anlat.', en: 'Tell me about something you changed your mind about, and why.' },
];
export const speaking = [
  { tr: 'Kendini tanıt: ne iş yapıyorsun, nerede yaşıyorsun, boş zamanında ne yaparsın?', en: 'Tell me a little about yourself.' },
  { tr: 'Geçen yıl yaptığın bir yolculuğu ya da unutamadığın bir günü anlat.', en: 'Tell me about a trip or a day you remember.' },
  { tr: 'Biraz daha zor: Sence telefonlar insanları daha mutlu mu ediyor, daha mutsuz mu? Neden?', en: 'Do phones make people happier or unhappier? Why?' },
];
