// One pattern per day; repeats only after the whole list is used.
export const phrases = [
  { en: 'Would you mind if I…?', tr: '…sam sakıncası var mı?', ex: 'Would you mind if I opened the window?' },
  { en: 'I was wondering if…', tr: 'Acaba … diye merak ediyordum (kibar rica)', ex: 'I was wondering if you could help me.' },
  { en: 'Could I get…?', tr: '… alabilir miyim?', ex: 'Could I get a glass of water, please?' },
  { en: "I'm not sure, but I think…", tr: 'Emin değilim ama sanırım…', ex: "I'm not sure, but I think it closes at six." },
  { en: 'Sorry, could you say that again?', tr: 'Pardon, tekrar söyler misiniz?', ex: 'Sorry, could you say that again more slowly?' },
  { en: "It's not a big deal.", tr: 'Önemli bir şey değil.', ex: "Don't worry, it's not a big deal." },
  { en: "I'd rather…", tr: '…yı tercih ederim', ex: "I'd rather stay in tonight." },
  { en: 'How about…?', tr: '…ya ne dersin?', ex: 'How about meeting at seven?' },
  { en: "I'm looking for…", tr: '…yı arıyorum', ex: "I'm looking for the train station." },
  { en: 'What do you mean by…?', tr: '… derken ne demek istiyorsun?', ex: 'What do you mean by "soon"?' },
  { en: "I'm used to…", tr: '…ya alışkınım', ex: "I'm used to getting up early." },
  { en: 'It depends on…', tr: '…ya bağlı', ex: 'It depends on the weather.' },
  { en: 'I ended up…', tr: 'Sonunda … oldu / yaptım', ex: 'I ended up taking a taxi.' },
  { en: 'Do you happen to know…?', tr: 'Acaba … biliyor musunuz?', ex: 'Do you happen to know where the bank is?' },
  { en: "That sounds great, but…", tr: 'Kulağa harika geliyor ama…', ex: "That sounds great, but I'm busy on Friday." },
  { en: "I've been meaning to…", tr: 'Bir süredir …mayı düşünüyordum', ex: "I've been meaning to call you." },
  { en: 'Let me think about it.', tr: 'Bir düşüneyim.', ex: "Let me think about it and I'll tell you tomorrow." },
  { en: 'Is it okay if…?', tr: '… olur mu?', ex: 'Is it okay if I pay by card?' },
  { en: "I'm running late.", tr: 'Geç kalıyorum.', ex: "Sorry, I'm running late. I'll be there in ten minutes." },
  { en: 'It turns out that…', tr: 'Meğer … çıktı', ex: 'It turns out that the shop was closed.' },
  { en: 'Could you recommend…?', tr: '… önerebilir misiniz?', ex: 'Could you recommend a good restaurant?' },
  { en: "I didn't catch that.", tr: 'Onu tam anlayamadım.', ex: "Sorry, I didn't catch your name." },
  { en: 'As far as I know…', tr: 'Bildiğim kadarıyla…', ex: 'As far as I know, the bus runs every hour.' },
  { en: "I'm thinking of…", tr: '…mayı düşünüyorum', ex: "I'm thinking of learning to cook." },
  { en: 'No wonder…', tr: 'Hiç şaşırtıcı değil ki…', ex: "No wonder you're tired, you worked all night." },
  { en: 'Make sure you…', tr: '…diğinden emin ol', ex: 'Make sure you lock the door.' },
  { en: "I can't help…ing", tr: '…mekten kendimi alamıyorum', ex: "I can't help laughing at that video." },
  { en: "What's it like…?", tr: '… nasıl bir şey?', ex: "What's it like living in London?" },
  { en: 'Thanks anyway.', tr: 'Yine de teşekkürler.', ex: "You don't have it? Okay, thanks anyway." },
  { en: 'Long time no see!', tr: 'Görüşmeyeli uzun zaman oldu!', ex: 'Long time no see! How have you been?' },
];

export function phraseOfDay(offset = 0) {
  const start = new Date(2026, 0, 1);
  const days = Math.floor((Date.now() - start.getTime()) / 86400000);
  const i = (((days + offset) % phrases.length) + phrases.length) % phrases.length;
  return phrases[i];
}
