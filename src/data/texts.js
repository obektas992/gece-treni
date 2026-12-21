// Leveled reading texts. Everything here works offline.
// glossary keys may be multi-word phrases; they are matched before single words.
export const texts = [
  {
    id: 'new-flat',
    level: 1,
    title: 'A New Flat',
    paragraphs: [
      'Emre moved to a new flat last week. It is small, but it is bright and quiet. There is a big window in the kitchen, and he can see a park from it.',
      'On the first morning, he went to the shop on the corner. He bought bread, eggs and some coffee. The woman at the till smiled and said, "Are you new here?" Emre said yes. She told him the bakery next door is better for bread.',
      'Now Emre goes to the bakery every morning. He is starting to feel at home.',
    ],
    glossary: {
      'flat': { tr: 'daire, apartman dairesi', ex: 'I live in a small flat.' },
      'bright': { tr: 'aydınlık', ex: 'The room is very bright in the morning.' },
      'on the corner': { tr: 'köşede', ex: 'There is a café on the corner.' },
      'till': { tr: 'kasa', ex: 'Please pay at the till.' },
      'bakery': { tr: 'fırın, unlu mamuller dükkanı', ex: 'The bakery opens at seven.' },
      'next door': { tr: 'yan tarafta, bitişikte', ex: 'My friend lives next door.' },
      'feel at home': { tr: 'kendini evinde hissetmek', ex: 'They made me feel at home.' },
    },
  },
  {
    id: 'rainy-saturday',
    level: 2,
    title: 'A Rainy Saturday',
    paragraphs: [
      'Selin had big plans for Saturday. She wanted to go cycling by the sea with her friends. But when she woke up, it was pouring with rain.',
      'At first she was disappointed. Then her friend Can called. "Why don\'t we go to the cinema instead?" he said. They met at noon, shared a huge bowl of popcorn and watched a silly comedy. Everyone laughed so much that the man behind them told them to keep it down.',
      'In the evening the rain finally stopped. "Maybe a rainy day isn\'t so bad after all," Selin thought.',
    ],
    glossary: {
      'pouring with rain': { tr: 'bardaktan boşanırcasına yağmur yağmak', ex: 'Take an umbrella, it\'s pouring with rain.' },
      'disappointed': { tr: 'hayal kırıklığına uğramış', ex: 'I was disappointed with the film.' },
      "why don't we": { tr: '...sak mı? (öneri)', ex: "Why don't we order a pizza?" },
      'instead': { tr: 'onun yerine', ex: "Let's walk instead of taking the bus." },
      'silly': { tr: 'saçma, komik', ex: 'It was a silly joke, but I laughed.' },
      'keep it down': { tr: 'sesini alçaltmak', ex: 'Could you keep it down, please?' },
      'after all': { tr: 'sonuçta, ne de olsa', ex: 'You were right after all.' },
    },
  },
  {
    id: 'night-bus',
    level: 3,
    title: 'The Night Bus',
    paragraphs: [
      'The bus left the station at midnight. Anna found a seat near the window and tried to doze off, but the man next to her kept talking on the phone.',
      'After an hour, the driver pulled over at a small café. Everyone looked tired and a little grumpy. Anna bought a tea and watched the empty road.',
      'Back on the bus, the man finally hung up. "Sorry about that," he said. "My daughter is starting a new job tomorrow and she was nervous." Anna smiled. Suddenly he didn\'t seem so annoying. They chatted quietly until the sun came up over the hills.',
    ],
    glossary: {
      'doze off': { tr: 'uyuyakalmak, kestirmek', ex: 'I dozed off during the film.' },
      'kept talking': { tr: 'konuşmaya devam etti', ex: 'She kept talking about her trip.' },
      'pulled over': { tr: 'kenara çekti (araç)', ex: 'Can you pull over here, please?' },
      'grumpy': { tr: 'huysuz, aksi', ex: 'He is always grumpy in the morning.' },
      'hung up': { tr: 'telefonu kapattı', ex: 'She hung up without saying goodbye.' },
      'nervous': { tr: 'gergin, endişeli', ex: 'I always feel nervous before exams.' },
      'annoying': { tr: 'sinir bozucu', ex: 'That noise is really annoying.' },
      'chatted': { tr: 'sohbet etti', ex: 'We chatted for hours.' },
    },
  },
  {
    id: 'wrong-order',
    level: 3,
    title: 'The Wrong Order',
    paragraphs: [
      'Mert ordered a vegetarian burger from a delivery app. Forty minutes later, the doorbell rang. He opened the bag and found a chicken wrap and two cans of cola. He didn\'t drink cola, and he definitely didn\'t eat chicken.',
      'He called the restaurant. A young man answered and apologised straight away. "We must have mixed up two orders. I\'ll send the right one now, and you can keep the wrap." Mert laughed. "I\'m vegetarian, but my neighbour will be happy."',
      'Twenty minutes later his burger arrived, with a free dessert and a handwritten note: "Sorry for the mix-up!"',
    ],
    glossary: {
      'delivery app': { tr: 'yemek siparişi uygulaması', ex: 'I ordered dinner on a delivery app.' },
      'definitely': { tr: 'kesinlikle', ex: "I'll definitely come to your party." },
      'apologised': { tr: 'özür diledi', ex: 'He apologised for being late.' },
      'straight away': { tr: 'hemen, derhal', ex: 'Call me straight away if you need help.' },
      'mixed up': { tr: 'karıştırdı', ex: 'I always mix up their names.' },
      'mix-up': { tr: 'karışıklık', ex: 'There was a mix-up with the tickets.' },
      'handwritten': { tr: 'el yazısıyla yazılmış', ex: 'She left a handwritten card.' },
    },
  },
  {
    id: 'job-interview',
    level: 4,
    title: 'The Interview',
    paragraphs: [
      'Deniz had rehearsed her answers for days, but on the morning of the interview her mind went blank. On the train she tried to remember her strengths and weaknesses, but all she could think about was whether she had left the oven on.',
      'The interviewer turned out to be surprisingly relaxed. Instead of asking tricky questions, he asked her to describe a problem she had solved at work. Deniz talked about a project that had almost fallen apart and how she had brought the team back together. As she spoke, her confidence grew.',
      'A week later she got an email offering her the job. She still doesn\'t know whether she left the oven on.',
    ],
    glossary: {
      'rehearsed': { tr: 'prova etti, çalıştı', ex: 'We rehearsed the speech twice.' },
      'went blank': { tr: 'aklı durdu, hiçbir şey hatırlayamadı', ex: 'My mind went blank in the exam.' },
      'strengths and weaknesses': { tr: 'güçlü ve zayıf yönler', ex: 'Everyone has strengths and weaknesses.' },
      'turned out': { tr: '...olduğu ortaya çıktı', ex: 'The test turned out to be easy.' },
      'tricky': { tr: 'zor, çetrefilli', ex: "That's a tricky question." },
      'fallen apart': { tr: 'dağılmak, çökmek', ex: 'The plan fell apart at the last minute.' },
      'confidence': { tr: 'özgüven', ex: 'Speaking every day builds confidence.' },
    },
  },
  {
    id: 'slow-travel',
    level: 5,
    title: 'In Praise of Slow Travel',
    paragraphs: [
      'For years, Burak treated holidays like a checklist: three cities in five days, every museum ticket booked in advance, every meal squeezed between train connections. He came home with hundreds of photos and the vague feeling that he hadn\'t really been anywhere.',
      'Last summer, almost by accident, he tried something different. A strike cancelled his trains, so he ended up staying a whole week in a small coastal town in Portugal. With nothing to tick off, he started noticing things: the fisherman who greeted him every morning, the way the café owner remembered his order by the third day.',
      'He has since become a quiet advocate of slow travel. "You don\'t get to know a place by rushing through it," he says. "You get to know it by letting it get to know you."',
    ],
    glossary: {
      'checklist': { tr: 'yapılacaklar listesi', ex: 'I made a checklist for the trip.' },
      'in advance': { tr: 'önceden', ex: 'Book your tickets in advance.' },
      'squeezed': { tr: 'sıkıştırılmış', ex: 'We squeezed a quick lunch between meetings.' },
      'vague': { tr: 'belirsiz, bulanık', ex: 'I have a vague memory of that day.' },
      'by accident': { tr: 'tesadüfen, kazara', ex: 'I found this café by accident.' },
      'strike': { tr: 'grev', ex: 'The train strike lasted two days.' },
      'ended up': { tr: 'sonunda ...e/a düştü, kendini ... bulmak', ex: 'We ended up staying at home.' },
      'tick off': { tr: 'listeden işaretlemek', ex: 'I ticked off everything on my list.' },
      'advocate': { tr: 'savunucu', ex: 'She is an advocate of healthy eating.' },
      'rushing through': { tr: 'aceleyle geçip gitmek', ex: "Don't rush through your homework." },
    },
  },
];

export function getText(id) {
  return texts.find((t) => t.id === id);
}

export function readingMinutes(t) {
  const words = t.paragraphs.join(' ').split(/\s+/).length;
  return Math.max(1, Math.round(words / 60));
}
