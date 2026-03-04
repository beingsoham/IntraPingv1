
// Start small; you can expand this list later
const bannedWords = [
  'abuse',
  'fuck',
  'idiot',
  'stupid',
  'bastard',
  'sax',
  'asshole',
  'bitch',
  'cunt',
  'nigger',
  'sux',
  'chut',
  'dick',
  'pussy',
  'chutiya',
  'bsdk',
  'mkc',
  'tmkc'
];

// Build a single regex: whole-word, case-insensitive
const bannedRegex = new RegExp(`\\b(${bannedWords.join('|')})\\b`, 'i');

exports.checkContent = (text = '') => {
  const normalized = text.trim();
  if (!normalized) {
    return { ok: false, reason: 'Post content cannot be empty.' };
  }

  const match = normalized.match(bannedRegex);
  if (match) {
    return {
      ok: false,
      reason: `Your post contains harmful or abusive language ("${match[0]}"). Please revise it.`
    };
  }

  return { ok: true };
};
