// Everyday word bank by level (0 A1 … 5 C2), for the word games when the learner's own list is short.
const raw = {
  0: [
    ['house', 'ev'], ['water', 'su'], ['bread', 'ekmek'], ['friend', 'arkadaş'], ['morning', 'sabah'], ['night', 'gece'],
    ['big', 'büyük'], ['small', 'küçük'], ['happy', 'mutlu'], ['tired', 'yorgun'], ['hungry', 'aç'], ['cold', 'soğuk'],
    ['hot', 'sıcak'], ['buy', 'satın almak'], ['eat', 'yemek yemek'], ['drink', 'içmek'], ['sleep', 'uyumak'], ['work', 'çalışmak'],
    ['today', 'bugün'], ['tomorrow', 'yarın'], ['yesterday', 'dün'], ['family', 'aile'], ['money', 'para'], ['street', 'sokak'],
    ['car', 'araba'], ['red', 'kırmızı'], ['open', 'açık / açmak'], ['closed', 'kapalı'], ['cheap', 'ucuz'], ['expensive', 'pahalı'],
  ],
  1: [
    ['borrow', 'ödünç almak'], ['lend', 'ödünç vermek'], ['book a table', 'masa ayırtmak'], ['delayed', 'rötarlı'], ['receipt', 'fiş'],
    ['change', 'para üstü'], ['queue', 'sıra, kuyruk'], ['fill in', 'doldurmak (form)'], ['pick up', 'almak (birini/bir şeyi)'],
    ['look for', 'aramak'], ['crowded', 'kalabalık'], ['quiet', 'sessiz'], ['neighbour', 'komşu'], ['luggage', 'bagaj'],
    ['ticket', 'bilet'], ['appointment', 'randevu'], ['headache', 'baş ağrısı'], ['on the corner', 'köşede'], ['next door', 'yan tarafta'],
    ['bakery', 'fırın'], ['enjoy', 'keyif almak'], ['decide', 'karar vermek'], ['forget', 'unutmak'], ['remember', 'hatırlamak'],
    ['invite', 'davet etmek'], ['cancel', 'iptal etmek'], ['early', 'erken'], ['late', 'geç'], ['careful', 'dikkatli'], ['busy', 'meşgul'],
  ],
  2: [
    ['afford', '(parası) yetmek'], ['refuse', 'reddetmek'], ['affect', 'etkilemek'], ['avoid', 'kaçınmak'], ['improve', 'geliştirmek'],
    ['tough', 'zor'], ['point out', 'belirtmek'], ['run out of', 'tükenmek, bitmek'], ['get used to', 'alışmak'], ['take care of', 'ilgilenmek'],
    ['complain', 'şikayet etmek'], ['suggest', 'önermek'], ['realise', 'farkına varmak'], ['patient', 'sabırlı'], ['confident', 'kendinden emin'],
    ['disappointed', 'hayal kırıklığına uğramış'], ['instead', 'onun yerine'], ['in the end', 'sonunda'], ['actually', 'aslında'],
    ['by mistake', 'yanlışlıkla'], ['on purpose', 'bilerek'], ['fair', 'adil'], ['reliable', 'güvenilir'], ['deal with', 'başa çıkmak'],
    ['look forward to', 'dört gözle beklemek'], ['make sure', 'emin olmak'], ['give up', 'vazgeçmek'], ['turn down', 'reddetmek (teklif)'],
  ],
  3: [
    ['postpone', 'ertelemek'], ['vague', 'belirsiz'], ['come up with', 'bulmak, ortaya atmak'], ['reluctantly', 'isteksizce'],
    ['soar', 'fırlamak (fiyat)'], ['take for granted', 'hafife almak, olağan saymak'], ['outcome', 'sonuç'], ['approach', 'yaklaşım'],
    ['assume', 'varsaymak'], ['consistent', 'tutarlı'], ['obvious', 'apaçık'], ['reasonable', 'makul'], ['overwhelmed', 'bunalmış'],
    ['struggle', 'zorlanmak'], ['figure out', 'çözmek, anlamak'], ['put off', 'ertelemek'], ['bring up', '(konu) açmak'],
    ['get along with', 'iyi geçinmek'], ['on the other hand', 'öte yandan'], ['as long as', '…dığı sürece'], ['whereas', 'oysa'],
    ['eventually', 'sonunda'], ['significant', 'önemli, kayda değer'], ['deadline', 'son teslim tarihi'], ['commute', 'işe gidip gelmek'],
  ],
  4: [
    ['undermine', 'baltalamak'], ['candid', 'açık sözlü'], ['inconclusive', 'kesin olmayan'], ['dwell on', 'takılıp kalmak'],
    ['meticulous', 'titiz'], ['nuance', 'nüans, ince fark'], ['feasible', 'uygulanabilir'], ['scrutinise', 'dikkatle incelemek'],
    ['compelling', 'ikna edici'], ['notwithstanding', '…e rağmen'], ['ambiguous', 'muğlak'], ['resilient', 'dayanıklı'],
    ['pull off', 'başarmak (zor bir şeyi)'], ['grudgingly', 'gönülsüzce'], ['far-fetched', 'akla yatkın olmayan'], ['bear in mind', 'aklında tutmak'],
    ['in hindsight', 'geriye dönüp bakınca'], ['come across as', '…gibi görünmek'], ['a blessing in disguise', 'görünüşte kötü ama aslında iyi'],
    ['cut corners', 'işi baştan savma yapmak'], ['on tenterhooks', 'diken üstünde'], ['uncanny', 'tuhaf derecede'], ['obfuscate', 'bulandırmak'],
  ],
};

export const bank = Object.entries(raw).flatMap(([lv, list]) => list.map(([en, tr]) => ({ en, tr, lv: +lv })));
