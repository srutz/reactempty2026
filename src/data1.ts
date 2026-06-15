const smilies = [
  { "smiley": "😀", "description": "Grinning face, cheerful and happy" },
  { "smiley": "😁", "description": "Beaming face with smiling eyes" },
  { "smiley": "😂", "description": "Face with tears of joy, laughing hard" },
  { "smiley": "🙂", "description": "Slightly smiling face" },
  { "smiley": "😊", "description": "Smiling face with smiling eyes, warm" },
  { "smiley": "😍", "description": "Smiling face with heart-eyes, adoring" },
  { "smiley": "😎", "description": "Smiling face with sunglasses, cool" },
  { "smiley": "😉", "description": "Winking face, playful" },
  { "smiley": "😜", "description": "Winking face with tongue, goofy" },
  { "smiley": "😇", "description": "Smiling face with halo, innocent" },
  { "smiley": "🥰", "description": "Smiling face with hearts, loved" },
  { "smiley": "😅", "description": "Grinning face with sweat, relieved laugh" },
  { "smiley": "🙃", "description": "Upside-down face, silly or ironic" },
] as const

type SmileyType = typeof smilies[number]

export { smilies, type SmileyType }
