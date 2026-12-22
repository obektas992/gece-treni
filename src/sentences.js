// Split English text into sentences so it can be read aloud with short pauses,
// like someone reading a story to a learner, not one fast stream.
export function sentences(text) {
  const parts = String(text)
    .replace(/\s+/g, ' ')
    .trim()
    .match(/[^.!?…]+(?:[.!?…]+["”’)]*|$)/g);
  return (parts || [text]).map((s) => s.trim()).filter(Boolean);
}

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Pause after a sentence: a bit longer for longer sentences, longest in story mode.
export const pauseAfter = (s, story) => (story ? 650 : 380) + Math.min(400, s.length * 4);
