// Shared prompt and schema definitions for both the API build and the artifact trial build.
import { topics, topicIds } from './data/grammar.js';
const PROFILE = `The learner is a Turkish native speaker at about B1 level who hasn't practised for a long time. They read well but freeze when speaking. They want practical, everyday English.`;

const turnSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['reply', 'better', 'note_tr', 'goals_done', 'hint', 'finished'],
  properties: {
    reply: { type: 'string', description: "Your next line in character, spoken English." },
    better: { type: 'string', description: "A more natural version of the learner's last line, or empty string if it was already natural." },
    note_tr: { type: 'string', description: 'Very short Turkish explanation of the correction, or empty string.' },
    goals_done: { type: 'array', items: { type: 'integer' }, description: 'Zero-based indices of all goals the learner has completed so far.' },
    hint: { type: 'string', description: 'One short example line the learner could say next.' },
    finished: { type: 'boolean', description: 'True when the conversation has reached a natural end.' },
  },
};

export function turnSpec(scenario, history, mistakes) {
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
- Set "finished" to true once all goals are done and you have said a natural goodbye, or if the learner says goodbye.
${scenario.grammarFocus ? `\nThis is practice after a grammar lesson on: ${scenario.grammarFocus}. Ask questions that naturally make the learner use this structure. In "better" and "note_tr", pay special attention to this structure.\n` : ''}${recent ? `\nThe learner made these mistakes in earlier sessions. When it fits naturally, create a chance for them to use the correct form again:\n${recent}` : ''}`;

  const messages = history.map((m) => ({ role: m.role, content: m.text }));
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
