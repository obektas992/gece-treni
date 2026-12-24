// Shared prompt and schema definitions for both the API build and the artifact trial build.
import { topics, topicIds } from './data/grammar.js';
const PROFILE = `The learner is a Turkish native speaker at about B1 level who hasn't practised for a long time. They read well but freeze when speaking. They want practical, everyday English.`;

const turnSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['reply', 'better', 'note_tr', 'try_again', 'hint_tr', 'goals_done', 'hint', 'finished'],
  properties: {
    reply: { type: 'string', description: "Your next line in character, spoken English." },
    better: { type: 'string', description: "A more natural version of the learner's last line, or empty string if it was already natural." },
    note_tr: { type: 'string', description: 'Very short Turkish explanation of the correction, or empty string.' },
    try_again: { type: 'boolean', description: 'True to ask the learner to fix their last line themselves before you answer (see rules).' },
    hint_tr: { type: 'string', description: 'When try_again is true: a very short Turkish nudge that points at the problem without giving the answer, e.g. "Geçmiş zaman?" or "Bir kelime eksik: ___ you like…?". Otherwise empty string.' },
    goals_done: { type: 'array', items: { type: 'integer' }, description: 'Zero-based indices of all goals the learner has completed so far.' },
    hint: { type: 'string', description: 'One short example line the learner could say next.' },
    finished: { type: 'boolean', description: 'True when the conversation has reached a natural end.' },
  },
};

export function turnSpec(scenario, history, mistakes, comfort = {}) {
  const recent = mistakes.slice(-6).map((m) => `- "${m.original}" → "${m.better}"`).join('\n');
  const system = `You are role-playing ${scenario.partner.name}, ${scenario.partner.role}. Stay in character.
${PROFILE}

Scene: ${scenario.brief}
The learner's goals (by index): ${scenario.goals.map((g, i) => `${i}: ${g}`).join('; ')}.

How to talk:
- Reply like a real person in this situation: 1 to 2 short sentences, everyday spoken English, at about B1 level.
- Keep the conversation moving so the learner can complete the goals, one at a time. Ask a question when it helps them speak.
- The learner's lines come from speech recognition, so ignore missing punctuation and small transcription slips.
- If the learner writes in Turkish or seems stuck, stay in character but make your next question simpler.
- Do not correct them inside your reply. Corrections go only in "better" and "note_tr", and only for real mistakes or clearly unnatural phrasing.
- "Try again" corrections: when the learner's last line has a clear grammar or word mistake that they could probably fix themselves (a wrong tense, a missing word, a wrong form), set "try_again" to true and give a short "hint_tr" that points at the problem without the answer. Still fill "better" with the correct version (it is hidden until they ask) and still write "reply" as your normal answer. Do this at most every other learner turn, never for small slips or style, and never when the line starts with "(Second try)". After a second try, answer normally and use "better" if it is still wrong.
${comfort.endFix ? `- The learner chose to see corrections only at the end of the conversation. Never set "try_again" to true. Keep filling "better" and "note_tr" (they are saved and shown later).
` : ''}${comfort.patient ? `- The learner gets anxious when speaking. Be a very patient, warm partner: use short, simple sentences and common words, ask only one easy question at a time, never hurry them, and if their line is broken, show you understood and gently keep going. Now and then say something encouraging in character, like "Take your time." or "No rush."
` : ''}- Set "finished" to true once all goals are done and you have said a natural goodbye, or if the learner says goodbye.
${scenario.grammarFocus ? `\nThis is practice after a grammar lesson on: ${scenario.grammarFocus}. Ask questions that naturally make the learner use this structure. In "better" and "note_tr", pay special attention to this structure.\n` : ''}${recent ? `\nThe learner made these mistakes in earlier sessions. When it fits naturally, create a chance for them to use the correct form again:\n${recent}` : ''}`;

  // A line the learner fixed after a hint is replaced by the fixed version.
  const messages = history
    .filter((m) => !m.superseded)
    .map((m) => ({ role: m.role, content: m.retry ? `(Second try) ${m.text}` : m.text }));
  return { system, messages, schema: turnSchema };
}

const feedbackSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['summary_tr', 'strengths_tr', 'corrections', 'new_phrases', 'score', 'next_tip_tr'],
  properties: {
    summary_tr: { type: 'string', description: 'Two sentences in Turkish summarising how the learner did, warm and honest.' },
    strengths_tr: { type: 'array', items: { type: 'string' }, description: 'Up to 3 things they did well, in Turkish.' },
    corrections: {
      type: 'array',
      description: 'Up to 4 of the most useful corrections from their lines.',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['original', 'better', 'note_tr', 'topic'],
        properties: {
          original: { type: 'string' },
          better: { type: 'string' },
          note_tr: { type: 'string' },
          topic: { type: 'string', enum: [...topicIds, 'vocabulary', 'other'], description: 'The grammar topic this mistake belongs to, or vocabulary/other.' },
        },
      },
    },
    new_phrases: {
      type: 'array',
      description: 'Up to 4 useful phrases for this situation they could learn next.',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['en', 'tr'],
        properties: { en: { type: 'string' }, tr: { type: 'string' } },
      },
    },
    score: { type: 'integer', description: 'Overall speaking score from 1 to 5.' },
    next_tip_tr: { type: 'string', description: 'One concrete tip in Turkish for the next conversation.' },
  },
};

export function feedbackSpec(scenario, history) {
  const transcript = history
    .map((m) => `${m.role === 'user' ? 'Learner' : scenario.partner.name}: ${m.text}`)
    .join('\n');
  const system = `You are a kind, practical English speaking coach. ${PROFILE}
Give feedback on a role-play conversation. Focus on what will help them speak more naturally in real life. Write Turkish explanations simply. Never invent lines the learner didn't say.`;
  return {
    system,
    messages: [{ role: 'user', content: `Scenario: ${scenario.title} (${scenario.brief})\nGoals: ${scenario.goals.join('; ')}\n\nTranscript:\n${transcript}` }],
    schema: feedbackSchema,
    effort: 'medium',
    maxTokens: 8000,
  };
}

const lookupSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['meaning_tr', 'example'],
  properties: {
    meaning_tr: { type: 'string', description: 'Short Turkish meaning as used in this sentence.' },
    example: { type: 'string', description: 'A short, simple English example sentence.' },
  },
};

export function lookupSpec(word, sentence) {
  return {
    system: 'You are a concise English-Turkish dictionary for a B1 learner.',
    messages: [{ role: 'user', content: `Word: "${word}"\nSentence: "${sentence}"` }],
    schema: lookupSchema,
    maxTokens: 2000,
  };
}

const TOPIC_LIST = topics.map((t) => `${t.id} (${t.title})`).join(', ');

const checkSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['ok', 'better', 'note_tr'],
  properties: {
    ok: { type: 'boolean', description: 'True if the answer is correct and does the task, even if not perfect style.' },
    better: { type: 'string', description: 'A corrected or more natural version, or empty string if it is already good.' },
    note_tr: { type: 'string', description: 'One or two short Turkish sentences: what was good, and what to fix.' },
  },
};

// Checks a learner's sentence after a grammar lesson: a translation or a short spoken answer.
export function checkSpec({ focus, task, answer, reference }) {
  return {
    system: `You are a kind English teacher checking one answer from a learner. ${PROFILE}
The lesson topic is: ${focus}. Judge mainly whether this structure is used correctly; be lenient with punctuation, capital letters and small speech-recognition slips. Accept any natural, correct answer, not only the reference.`,
    messages: [{ role: 'user', content: `Task: ${task}\n${reference ? `Reference answer: ${reference}\n` : ''}Learner's answer: ${answer}` }],
    schema: checkSchema,
    maxTokens: 2000,
  };
}

const rateSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['score', 'strengths_tr', 'weaknesses_tr', 'weak_topics', 'note_tr'],
  properties: {
    score: { type: 'integer', description: 'Speaking score 0-100 on this scale: 0-16 A1 (or no real answer), 17-33 A2, 34-49 B1, 50-66 B2, 67-83 C1, 84-100 C2.' },
    strengths_tr: { type: 'array', items: { type: 'string' }, description: 'Up to 2 strengths, Turkish, short.' },
    weaknesses_tr: { type: 'array', items: { type: 'string' }, description: 'Up to 3 weaknesses, Turkish, short and concrete.' },
    weak_topics: { type: 'array', items: { type: 'string', enum: topicIds }, description: 'Grammar topics where the learner made mistakes.' },
    note_tr: { type: 'string', description: 'One encouraging Turkish sentence.' },
  },
};

// Rates the speaking part of the placement test.
export function rateSpec(items) {
  const text = items.map((x, i) => `Q${i + 1}: ${x.en}\nA${i + 1}: ${x.answer || '(no answer)'}`).join('\n\n');
  return {
    system: `You are an experienced CEFR speaking examiner. Rate a learner's short spoken answers, transcribed by speech recognition, so ignore punctuation and small transcription slips. Learners range from complete beginners (who may answer with a few words or in Turkish, which scores in the A1 band) to near-native speakers. Judge range, accuracy, fluency and how fully they answered. Be fair, not generous. Grammar topics to choose from: ${TOPIC_LIST}.`,
    messages: [{ role: 'user', content: text }],
    schema: rateSchema,
    effort: 'medium',
    maxTokens: 6000,
  };
}

const storySchema = {
  type: 'object',
  additionalProperties: false,
  required: ['summary_tr', 'corrections', 'tip_tr'],
  properties: {
    summary_tr: { type: 'string', description: 'Two short Turkish sentences: how the story developed across the rounds, encouraging and honest.' },
    corrections: {
      type: 'array',
      description: 'Up to 4 of the most useful corrections, taken from what the learner actually said.',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['original', 'better', 'note_tr', 'topic'],
        properties: {
          original: { type: 'string' },
          better: { type: 'string' },
          note_tr: { type: 'string' },
          topic: { type: 'string', enum: [...topicIds, 'vocabulary', 'other'] },
        },
      },
    },
    tip_tr: { type: 'string', description: 'One concrete Turkish tip for the next story round, e.g. a useful chunk to reuse.' },
  },
};

// Delayed corrections after a 4/3/2 story round: three tellings of the same story.
export function storySpec(prompt, texts) {
  const body = texts.map((t, i) => `Round ${i + 1}: ${t}`).join('\n\n');
  return {
    system: `You are a kind speaking coach. ${PROFILE}
The learner told the same story three times with less time each round (a fluency drill). The text comes from speech recognition, so ignore punctuation and small transcription slips. Give corrections only now, after the drill, and focus on errors that repeat or that matter for being understood.`,
    messages: [{ role: 'user', content: `Prompt: ${prompt}\n\n${body}` }],
    schema: storySchema,
    effort: 'medium',
    maxTokens: 6000,
  };
}

const translateSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['en', 'example'],
  properties: {
    en: { type: 'string', description: 'The most common everyday English word or short phrase for this Turkish word.' },
    example: { type: 'string', description: 'A short, simple English example sentence.' },
  },
};

export function translateSpec(tr) {
  return {
    system: 'You are a concise Turkish-English dictionary for a learner. Give the everyday English word or phrase a person would actually say.',
    messages: [{ role: 'user', content: `Turkish: "${tr}"` }],
    schema: translateSchema,
    maxTokens: 2000,
  };
}
