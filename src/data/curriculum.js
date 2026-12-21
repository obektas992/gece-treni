// The full grammar route, A1 to C2, in teaching order. Each level is one "line" of the route.
export const units = [
  { id: 'A1', title: 'Başlangıç' },
  { id: 'A2', title: 'Temel' },
  { id: 'B1', title: 'Orta' },
  { id: 'B2', title: 'Orta üstü' },
  { id: 'C1', title: 'İleri' },
  { id: 'C2', title: 'Ustalık' },
];

const list = {
  A1: [
    ['be', 'Am, is, are (olmak)'],
    ['there-is', 'There is / there are'],
    ['have-got', 'Have got / has got'],
    ['possessives', "My, your, his… ve -'s"],
    ['this-that', 'This, that, these, those'],
    ['can', 'Can ve can’t'],
    ['articles', 'A, an, the'],
    ['imperatives', 'Emir cümleleri'],
  ],
  A2: [
    ['present', 'Present simple ve continuous'],
    ['questions', 'Soru kurma'],
    ['frequency', 'Sıklık zarfları (always, never…)'],
    ['countable', 'Some, any, much, many'],
    ['past-simple', 'Past simple'],
    ['comparatives', 'Karşılaştırma'],
    ['prepositions', 'In, on, at ve diğer edatlar'],
  ],
  B1: [
    ['past-continuous', 'Past continuous'],
    ['used-to', 'Used to'],
    ['present-perfect', 'Present perfect'],
    ['perfect-vs-past', 'Present perfect mi, past simple mı?'],
    ['future', 'Will, going to ve plan'],
    ['modals', 'Should, must, have to'],
    ['possibility', 'Might, may, could (olasılık)'],
    ['conditionals', 'First ve second conditional'],
    ['passive', 'Passive'],
    ['relative', 'Relative clauses (who, which, that)'],
    ['gerund-inf', 'Gerund mı, infinitive mi?'],
    ['phrasal', 'Günlük phrasal verbs'],
  ],
  B2: [
    ['perfect-continuous', 'Present perfect continuous'],
    ['past-perfect', 'Past perfect'],
    ['wish', 'Wish ve third conditional'],
    ['reported', 'Reported speech'],
    ['deduction-past', 'Must have, might have, should have'],
    ['linkers', 'Although, despite, however'],
    ['question-tags', 'Question tags (…, isn’t it?)'],
    ['so-such', 'So, such, too, enough'],
  ],
  C1: [
    ['future-advanced', 'Future continuous ve future perfect'],
    ['mixed-cond', 'Mixed conditionals'],
    ['inversion', 'Devrik cümleler (Never have I…)'],
    ['cleft', 'Vurgu cümleleri (What I need is…)'],
    ['participle', 'Participle clauses (Having finished…)'],
    ['advanced-modals', 'Needn’t have, had better, would rather'],
  ],
  C2: [
    ['future-in-past', 'Geçmişte gelecek (was going to, would)'],
    ['ellipsis', 'Kısaltma ve yerine koyma (So do I, I hope so)'],
    ['hedging', 'Yumuşatma dili (It seems, tend to)'],
    ['register', 'Resmi ve gündelik üslup'],
  ],
};

export const topics = units.flatMap((u) => list[u.id].map(([id, title]) => ({ id, unit: u.id, title, level: u.id })));
