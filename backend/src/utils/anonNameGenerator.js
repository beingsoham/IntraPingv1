const adjectives = ["Silent","Witty","Fierce","Cosmic","Sneaky","Lucky","Epic","Chill"];
const nouns = ["Fox","Tiger","Wolf","Eagle","Raven","Shark","Dragon","Otter"];

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

exports.generateAnonName = (userId) => {
  const hash = hashString(userId.toString());

  const adj = adjectives[hash % adjectives.length];
  const noun = nouns[(hash >> 3) % nouns.length]; // 👈 shifted hash
  const num = hash % 10000;

  return `${adj}${noun}${num}`;
};