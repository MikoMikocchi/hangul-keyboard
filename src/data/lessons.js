// The Learn Hangul curriculum: 40 touch-typing lessons in keyboard order.
// Every lesson teaches one consonant or vowel, how to type it on a standard
// QWERTY keyboard, and four real words that contain the letter.

export const UNITS = [
  {
    id: 'home-row',
    number: 1,
    title: 'Home row',
    keys: 'A S D F G · H J K L',
    description:
      'Start where your fingers rest. Nine letters, a gentle rhythm, and no looking down.',
    tone: 'peach',
  },
  {
    id: 'top-row',
    number: 2,
    title: 'Top row',
    keys: 'Q W E R T · Y U I O P',
    description:
      'Reach up for ten more letters, including the bright vowels ㅛ ㅕ ㅑ ㅐ ㅔ.',
    tone: 'sky',
  },
  {
    id: 'bottom-row',
    number: 3,
    title: 'Bottom row',
    keys: 'Z X C V · B N M',
    description:
      'Drop down for the last seven base letters, including the rounded ㅠ ㅜ and flat ㅡ.',
    tone: 'mint',
  },
  {
    id: 'shift-keys',
    number: 4,
    title: 'Shift keys',
    keys: 'Shift + Q W E R T O P',
    description:
      'Hold Shift with the opposite pinky for five tense consonants and two y-vowels.',
    tone: 'lilac',
  },
  {
    id: 'compound-vowels',
    number: 5,
    title: 'Compound vowels',
    keys: 'two vowel keys, one sound',
    description:
      'Build seven more vowels by typing two vowel keys in a row — one smooth glide.',
    tone: 'sand',
  },
]

export const LESSONS = [
  // ---------------------------------------------------------------- Unit 1
  {
    id: 'mieum',
    unit: 'home-row',
    jamo: 'ㅁ',
    kind: 'consonant',
    name: '미음',
    romanName: 'mieum',
    roman: 'm',
    ipa: '/m/',
    sound:
      'Like the m in moon: close your lips and let the sound hum gently through your nose.',
    tip:
      'ㅁ is a little mouth box. Press A with your left pinky — the first key under your resting finger.',
    words: [
      { ko: '마음', en: 'heart, mind' },
      { ko: '엄마', en: 'mom' },
      { ko: '모자', en: 'hat' },
      { ko: '마을', en: 'village' },
    ],
  },
  {
    id: 'nieun',
    unit: 'home-row',
    jamo: 'ㄴ',
    kind: 'consonant',
    name: '니은',
    romanName: 'nieun',
    roman: 'n',
    ipa: '/n/',
    sound:
      'Like the n in nose. Touch the tip of your tongue to the ridge just behind your top teeth.',
    tip:
      'ㄴ bends like a tongue reaching up. Press S with your left ring finger and keep the touch light.',
    words: [
      { ko: '나무', en: 'tree' },
      { ko: '눈', en: 'eye, snow' },
      { ko: '안녕', en: 'hello' },
      { ko: '하나', en: 'one' },
    ],
  },
  {
    id: 'ieung',
    unit: 'home-row',
    jamo: 'ㅇ',
    kind: 'consonant',
    name: '이응',
    romanName: 'ieung',
    roman: 'silent / ng',
    ipa: 'silent, /ŋ/',
    sound:
      'At the start of a syllable it is silent — a quiet placeholder for the vowel. At the bottom of a syllable it sounds like the ng in song.',
    tip:
      'ㅇ is a soft round zero: no sound at the top, a gentle ng at the bottom. Press D with your left middle finger.',
    words: [
      { ko: '아이', en: 'child' },
      { ko: '우유', en: 'milk' },
      { ko: '오이', en: 'cucumber' },
      { ko: '영어', en: 'English' },
    ],
  },
  {
    id: 'rieul',
    unit: 'home-row',
    jamo: 'ㄹ',
    kind: 'consonant',
    name: '리을',
    romanName: 'rieul',
    roman: 'r / l',
    ipa: '/ɾ, l/',
    sound:
      'A light tap between r and l — one quick flick of the tongue, like the tt in American “butter.” At the end of a syllable it settles into a clear l.',
    tip:
      'Your left index finger rests on F. Tap F for a soft r/l and let your tongue flick just once.',
    words: [
      { ko: '라면', en: 'ramen' },
      { ko: '사랑', en: 'love' },
      { ko: '우리', en: 'we, our' },
      { ko: '다리', en: 'leg, bridge' },
    ],
  },
  {
    id: 'hieut',
    unit: 'home-row',
    jamo: 'ㅎ',
    kind: 'consonant',
    name: '히읗',
    romanName: 'hieut',
    roman: 'h',
    ipa: '/h/',
    sound:
      'Like the h in hello, but softer — a light puff of air from the back of the throat.',
    tip:
      'Stretch your left index finger one key right from F to G. ㅎ has a little hat over a round circle: a breath of air.',
    words: [
      { ko: '하늘', en: 'sky' },
      { ko: '하나', en: 'one' },
      { ko: '고향', en: 'hometown' },
      { ko: '행복', en: 'happiness' },
    ],
  },
  {
    id: 'o',
    unit: 'home-row',
    jamo: 'ㅗ',
    kind: 'vowel',
    name: null,
    romanName: 'o',
    roman: 'o',
    ipa: '/o/',
    sound:
      'Like the o in go, with rounded lips — but keep it short and clean, without the glide at the end.',
    tip:
      'Your right index finger rests on J and reaches one key left to H. ㅗ is a calm horizontal line with a small stem pointing up.',
    words: [
      { ko: '오이', en: 'cucumber' },
      { ko: '고기', en: 'meat' },
      { ko: '소', en: 'cow' },
      { ko: '토요일', en: 'Saturday' },
    ],
  },
  {
    id: 'eo',
    unit: 'home-row',
    jamo: 'ㅓ',
    kind: 'vowel',
    name: null,
    romanName: 'eo',
    roman: 'eo',
    ipa: '/ʌ/',
    sound:
      'Like the u in cup or the aw in saw, with a relaxed, open mouth. It is not the “yo” in yoga.',
    tip:
      'J is the home key under your right index finger. Press J for ㅓ — a short line with its stem pointing left.',
    words: [
      { ko: '어머니', en: 'mother' },
      { ko: '언어', en: 'language' },
      { ko: '서울', en: 'Seoul' },
      { ko: '커피', en: 'coffee' },
    ],
  },
  {
    id: 'a',
    unit: 'home-row',
    jamo: 'ㅏ',
    kind: 'vowel',
    name: null,
    romanName: 'a',
    roman: 'a',
    ipa: '/a/',
    sound:
      'Like the a in father, bright and open — a little shorter than the English “ah.”',
    tip:
      'Your right middle finger rests on K, so ㅏ needs no reaching at all. Press K and keep your wrist relaxed.',
    words: [
      { ko: '사과', en: 'apple' },
      { ko: '바다', en: 'sea' },
      { ko: '가방', en: 'bag' },
      { ko: '나라', en: 'country' },
    ],
  },
  {
    id: 'i',
    unit: 'home-row',
    jamo: 'ㅣ',
    kind: 'vowel',
    name: null,
    romanName: 'i',
    roman: 'i',
    ipa: '/i/',
    sound:
      'Like the ee in see, but short and crisp — no long glide.',
    tip:
      'Press L with your right ring finger. ㅣ is a single upright line; tap it lightly and let the finger return home.',
    words: [
      { ko: '이름', en: 'name' },
      { ko: '시간', en: 'time' },
      { ko: '이모', en: 'aunt' },
      { ko: '비', en: 'rain' },
    ],
  },

  // ---------------------------------------------------------------- Unit 2
  {
    id: 'bieup',
    unit: 'top-row',
    jamo: 'ㅂ',
    kind: 'consonant',
    name: '비읍',
    romanName: 'bieup',
    roman: 'b / p',
    ipa: '/p~b/',
    sound:
      'Like b in book at the start of a word, and a soft p at the end. Keep it gentle and unaspirated — very little puff of air.',
    tip:
      'Lift your left pinky from A up to Q. ㅂ looks like a small cup with two handles. Press Q and bring the pinky straight home.',
    words: [
      { ko: '바다', en: 'sea' },
      { ko: '가방', en: 'bag' },
      { ko: '비', en: 'rain' },
      { ko: '아버지', en: 'father' },
    ],
  },
  {
    id: 'jieut',
    unit: 'top-row',
    jamo: 'ㅈ',
    kind: 'consonant',
    name: '지읒',
    romanName: 'jieut',
    roman: 'j',
    ipa: '/tɕ~dʑ/',
    sound:
      'Like the j in jump, but lighter and softer — the tongue stays flat behind the ridge, with none of the heavy English buzz.',
    tip:
      'From S, your left ring finger slides up to W. ㅈ has two soft strokes over a little base, like a rounded z.',
    words: [
      { ko: '자동차', en: 'car' },
      { ko: '가족', en: 'family' },
      { ko: '저녁', en: 'evening' },
      { ko: '지갑', en: 'wallet' },
    ],
  },
  {
    id: 'digeut',
    unit: 'top-row',
    jamo: 'ㄷ',
    kind: 'consonant',
    name: '디귿',
    romanName: 'digeut',
    roman: 'd / t',
    ipa: '/t~d/',
    sound:
      'Like d in day at the start of a word, and a crisp t at the end. Soft and unaspirated.',
    tip:
      'From D, your left middle finger reaches up to E. Think “D for digeut, E for elevate” and return to D after each press.',
    words: [
      { ko: '다리', en: 'leg, bridge' },
      { ko: '어디', en: 'where' },
      { ko: '도시', en: 'city' },
      { ko: '드라마', en: 'drama' },
    ],
  },
  {
    id: 'giyeok',
    unit: 'top-row',
    jamo: 'ㄱ',
    kind: 'consonant',
    name: '기역',
    romanName: 'giyeok',
    roman: 'g / k',
    ipa: '/k~g/',
    sound:
      'Like g in go at the start of a word and a clipped k at the end. Keep it light, without a strong burst of air.',
    tip:
      'Your left index finger reaches up one row from F to R. ㄱ bends like a soft elbow — press R and let the finger fall back home.',
    words: [
      { ko: '가구', en: 'furniture' },
      { ko: '고기', en: 'meat' },
      { ko: '가방', en: 'bag' },
      { ko: '한국', en: 'Korea' },
    ],
  },
  {
    id: 'siot',
    unit: 'top-row',
    jamo: 'ㅅ',
    kind: 'consonant',
    name: '시옷',
    romanName: 'siot',
    roman: 's',
    ipa: '/s~ɕ/',
    sound:
      'Like s in see. Before the vowel ㅣ or a y-vowel it softens toward the sh in sheep.',
    tip:
      'Reach your left index finger from F to T. ㅅ is two gentle slopes meeting at a soft peak — picture a little mountain, not a sharp triangle.',
    words: [
      { ko: '사과', en: 'apple' },
      { ko: '사람', en: 'person' },
      { ko: '도시', en: 'city' },
      { ko: '버스', en: 'bus' },
    ],
  },
  {
    id: 'yo',
    unit: 'top-row',
    jamo: 'ㅛ',
    kind: 'vowel',
    name: null,
    romanName: 'yo',
    roman: 'yo',
    ipa: '/jo/',
    sound:
      'Like yo in yoga, with rounded lips on the o.',
    tip:
      'From H, your right index finger reaches up to Y. ㅛ is a horizontal line with two small stems pointing up.',
    words: [
      { ko: '요리', en: 'cooking, cuisine' },
      { ko: '요일', en: 'day of the week' },
      { ko: '교실', en: 'classroom' },
      { ko: '좋아요', en: 'good, I like it' },
    ],
  },
  {
    id: 'yeo',
    unit: 'top-row',
    jamo: 'ㅕ',
    kind: 'vowel',
    name: null,
    romanName: 'yeo',
    roman: 'yeo',
    ipa: '/jʌ/',
    sound:
      'Like the “yu” in young or the “yaw” in yawning, but without a w glide: yeo.',
    tip:
      'From J, your right index finger slides up to U. ㅕ has two small stems pointing left.',
    words: [
      { ko: '여자', en: 'woman' },
      { ko: '여행', en: 'travel' },
      { ko: '겨울', en: 'winter' },
      { ko: '여기', en: 'here' },
    ],
  },
  {
    id: 'ya',
    unit: 'top-row',
    jamo: 'ㅑ',
    kind: 'vowel',
    name: null,
    romanName: 'ya',
    roman: 'ya',
    ipa: '/ja/',
    sound:
      'Like ya in yard, bright and open.',
    tip:
      'From K, your right middle finger reaches up to I. ㅑ has two small stems pointing right.',
    words: [
      { ko: '야구', en: 'baseball' },
      { ko: '야채', en: 'vegetable' },
      { ko: '양', en: 'sheep' },
      { ko: '약속', en: 'promise, plan' },
    ],
  },
  {
    id: 'ae',
    unit: 'top-row',
    jamo: 'ㅐ',
    kind: 'vowel',
    name: null,
    romanName: 'ae',
    roman: 'ae',
    ipa: '/ɛ/',
    sound:
      'Like the e in bed or the a in cat — an open e. In modern Korean most speakers say ㅐ and ㅔ the same way.',
    tip:
      'From L, your right ring finger reaches up to O. ㅐ is ㅏ with one extra short stroke on the left.',
    words: [
      { ko: '개', en: 'dog' },
      { ko: '새', en: 'bird' },
      { ko: '생일', en: 'birthday' },
      { ko: '냉면', en: 'cold noodles' },
    ],
  },
  {
    id: 'e',
    unit: 'top-row',
    jamo: 'ㅔ',
    kind: 'vowel',
    name: null,
    romanName: 'e',
    roman: 'e',
    ipa: '/e/',
    sound:
      'Like the e in bed, a little tighter and closer than ㅐ. Younger speakers pronounce ㅐ and ㅔ identically, so let the spelling guide your fingers.',
    tip:
      'From L, your right pinky reaches up to P. ㅔ is ㅓ with one extra short stroke on the right.',
    words: [
      { ko: '네', en: 'yes' },
      { ko: '세수', en: 'washing your face' },
      { ko: '게임', en: 'game' },
      { ko: '메뉴', en: 'menu' },
    ],
  },

  // ---------------------------------------------------------------- Unit 3
  {
    id: 'kieuk',
    unit: 'bottom-row',
    jamo: 'ㅋ',
    kind: 'consonant',
    name: '키읔',
    romanName: 'kieuk',
    roman: 'k',
    ipa: '/kʰ/',
    sound:
      'An aspirated k: say “k” with a clear puff of air, as in kite. Stronger and breathier than ㄱ.',
    tip:
      'Drop your left pinky from A down to Z. ㅋ is ㄱ with one extra stroke — the extra line is the puff of air.',
    words: [
      { ko: '커피', en: 'coffee' },
      { ko: '케이크', en: 'cake' },
      { ko: '키', en: 'key, height' },
      { ko: '코', en: 'nose' },
    ],
  },
  {
    id: 'tieut',
    unit: 'bottom-row',
    jamo: 'ㅌ',
    kind: 'consonant',
    name: '티읕',
    romanName: 'tieut',
    roman: 't',
    ipa: '/tʰ/',
    sound:
      'An aspirated t: like t in top, with a noticeable puff of air. Stronger than ㄷ.',
    tip:
      'From S, your left ring finger drops to X. ㅌ is ㄷ with an extra line — the line adds air.',
    words: [
      { ko: '토요일', en: 'Saturday' },
      { ko: '파티', en: 'party' },
      { ko: '티켓', en: 'ticket' },
      { ko: '기타', en: 'guitar' },
    ],
  },
  {
    id: 'chieut',
    unit: 'bottom-row',
    jamo: 'ㅊ',
    kind: 'consonant',
    name: '치읓',
    romanName: 'chieut',
    roman: 'ch',
    ipa: '/tɕʰ/',
    sound:
      'An aspirated ch, like ch in cheese with a puff of air. Lighter than English j and breathier than ㅈ.',
    tip:
      'From D, your left middle finger drops to C. ㅊ is ㅈ with a tiny extra stroke on top — a little breath mark.',
    words: [
      { ko: '차', en: 'tea, car' },
      { ko: '친구', en: 'friend' },
      { ko: '고추', en: 'chili pepper' },
      { ko: '지하철', en: 'subway' },
    ],
  },
  {
    id: 'pieup',
    unit: 'bottom-row',
    jamo: 'ㅍ',
    kind: 'consonant',
    name: '피읖',
    romanName: 'pieup',
    roman: 'p',
    ipa: '/pʰ/',
    sound:
      'An aspirated p: like p in pot, with a clear puff of air. Stronger than ㅂ.',
    tip:
      'Drop your left index finger from F to V. ㅍ has two top strokes, like a little pair of glasses — extra lines, extra air.',
    words: [
      { ko: '피자', en: 'pizza' },
      { ko: '커피', en: 'coffee' },
      { ko: '편지', en: 'letter' },
      { ko: '포도', en: 'grapes' },
    ],
  },
  {
    id: 'yu',
    unit: 'bottom-row',
    jamo: 'ㅠ',
    kind: 'vowel',
    name: null,
    romanName: 'yu',
    roman: 'yu',
    ipa: '/ju/',
    sound:
      'Like “you,” said quickly and lightly, with rounded lips.',
    tip:
      'From H, your right index finger stretches down-left to B. ㅠ is a horizontal line with two small stems pointing down.',
    words: [
      { ko: '우유', en: 'milk' },
      { ko: '유리', en: 'glass' },
      { ko: '교육', en: 'education' },
      { ko: '휴일', en: 'holiday, day off' },
    ],
  },
  {
    id: 'u',
    unit: 'bottom-row',
    jamo: 'ㅜ',
    kind: 'vowel',
    name: null,
    romanName: 'u',
    roman: 'u',
    ipa: '/u/',
    sound:
      'Like oo in moon, but short and pure — no w glide.',
    tip:
      'From H, your right index finger drops to N. ㅜ is a horizontal line with one small stem pointing down.',
    words: [
      { ko: '우유', en: 'milk' },
      { ko: '나무', en: 'tree' },
      { ko: '구두', en: 'dress shoes' },
      { ko: '수요일', en: 'Wednesday' },
    ],
  },
  {
    id: 'eu',
    unit: 'bottom-row',
    jamo: 'ㅡ',
    kind: 'vowel',
    name: null,
    romanName: 'eu',
    roman: 'eu',
    ipa: '/ɯ/',
    sound:
      'Like the oo in good, but with your lips spread flat instead of rounded — a relaxed “uh” said with a slight smile.',
    tip:
      'From N, your right index finger moves right to M. ㅡ is one calm horizontal line.',
    words: [
      { ko: '음악', en: 'music' },
      { ko: '이름', en: 'name' },
      { ko: '그림', en: 'picture, drawing' },
      { ko: '크다', en: 'to be big' },
    ],
  },

  // ---------------------------------------------------------------- Unit 4
  {
    id: 'ssangbieup',
    unit: 'shift-keys',
    jamo: 'ㅃ',
    kind: 'consonant',
    name: '쌍비읍',
    romanName: 'ssangbieup',
    roman: 'pp',
    ipa: '/p͈/',
    sound:
      'A tense, tight p: press your lips together firmly and release with almost no air, like p in “spin” but stronger.',
    tip:
      'Hold right Shift with your right pinky, then tap Q with your left pinky. ㅃ is simply two ㅂs side by side.',
    words: [
      { ko: '빵', en: 'bread' },
      { ko: '아빠', en: 'dad' },
      { ko: '빠르다', en: 'to be fast' },
      { ko: '바쁘다', en: 'to be busy' },
    ],
  },
  {
    id: 'ssangjieut',
    unit: 'shift-keys',
    jamo: 'ㅉ',
    kind: 'consonant',
    name: '쌍지읒',
    romanName: 'ssangjieut',
    roman: 'jj',
    ipa: '/tɕ͈/',
    sound:
      'A tense, tight j: like j in jeep but harder and tenser, with no puff of air.',
    tip:
      'Hold right Shift with your right pinky, then tap W with your left ring finger. ㅉ is two ㅈs side by side.',
    words: [
      { ko: '짜다', en: 'to be salty' },
      { ko: '찌개', en: 'stew' },
      { ko: '짜장면', en: 'jajangmyeon noodles' },
      { ko: '쭉', en: 'straight, continuously' },
    ],
  },
  {
    id: 'ssangdigeut',
    unit: 'shift-keys',
    jamo: 'ㄸ',
    kind: 'consonant',
    name: '쌍디귿',
    romanName: 'ssangdigeut',
    roman: 'tt',
    ipa: '/t͈/',
    sound:
      'A tense, tight t: like t in “stop” with no puff of air, the tongue pressed firmly behind the teeth.',
    tip:
      'Hold right Shift with your right pinky, then tap E with your left middle finger. ㄸ is two ㄷs side by side.',
    words: [
      { ko: '딸', en: 'daughter' },
      { ko: '딸기', en: 'strawberry' },
      { ko: '또', en: 'again, also' },
      { ko: '떡', en: 'rice cake' },
    ],
  },
  {
    id: 'ssanggiyeok',
    unit: 'shift-keys',
    jamo: 'ㄲ',
    kind: 'consonant',
    name: '쌍기역',
    romanName: 'ssanggiyeok',
    roman: 'kk',
    ipa: '/k͈/',
    sound:
      'A tense, tight k: like k in “sky” with almost no air, the back of the tongue pressed firm.',
    tip:
      'Hold right Shift with your right pinky, then tap R with your left index finger. ㄲ is two ㄱs side by side.',
    words: [
      { ko: '꽃', en: 'flower' },
      { ko: '꿈', en: 'dream' },
      { ko: '까치', en: 'magpie' },
      { ko: '끝', en: 'end' },
    ],
  },
  {
    id: 'ssangsiot',
    unit: 'shift-keys',
    jamo: 'ㅆ',
    kind: 'consonant',
    name: '쌍시옷',
    romanName: 'ssangsiot',
    roman: 'ss',
    ipa: '/s͈/',
    sound:
      'A tense, hissing s: hold the sound a little tighter and longer than ㅅ, without its airy softness.',
    tip:
      'Hold right Shift with your right pinky, then tap T with your left index finger. ㅆ is two ㅅs side by side.',
    words: [
      { ko: '쌀', en: 'rice' },
      { ko: '쓰다', en: 'to write, to use, bitter' },
      { ko: '있어요', en: 'there is, I have' },
      { ko: '했어요', en: 'did' },
    ],
  },
  {
    id: 'yae',
    unit: 'shift-keys',
    jamo: 'ㅒ',
    kind: 'vowel',
    name: null,
    romanName: 'yae',
    roman: 'yae',
    ipa: '/jɛ/',
    sound:
      'Like “ye” in yes, with the open vowel of ㅐ: yae. Like ㅐ and ㅔ, it usually sounds the same as ㅖ today.',
    tip:
      'Hold left Shift with your left pinky, then tap O with your right ring finger. Shift adds a y-glide to ㅐ, just as ㅑ adds y to ㅏ.',
    words: [
      { ko: '얘기', en: 'story, talk' },
      { ko: '걔', en: 'that person (informal)' },
      { ko: '쟤', en: 'that person over there' },
      { ko: '얘기해요', en: 'talks, tells' },
    ],
  },
  {
    id: 'ye',
    unit: 'shift-keys',
    jamo: 'ㅖ',
    kind: 'vowel',
    name: null,
    romanName: 'ye',
    roman: 'ye',
    ipa: '/je/',
    sound:
      'Like “ye” in yes, with the tighter e of ㅔ: ye. In everyday speech it often sounds the same as ㅒ.',
    tip:
      'Hold left Shift with your left pinky, then tap P with your right pinky. Shift adds a y-glide to ㅔ, turning it into ㅖ.',
    words: [
      { ko: '예약', en: 'reservation' },
      { ko: '시계', en: 'watch, clock' },
      { ko: '계획', en: 'plan' },
      { ko: '예쁘다', en: 'to be pretty' },
    ],
  },

  // ---------------------------------------------------------------- Unit 5
  {
    id: 'wa',
    unit: 'compound-vowels',
    jamo: 'ㅘ',
    kind: 'vowel',
    name: null,
    romanName: 'wa',
    roman: 'wa',
    ipa: '/wa/',
    sound:
      'Like wa in water: a quick w glide into the open a of ㅏ.',
    tip:
      'Type ㅗ then ㅏ without a pause: H, then K. The two strokes combine into one vowel, ㅘ. Both keys belong to your right hand.',
    words: [
      { ko: '과일', en: 'fruit' },
      { ko: '사과', en: 'apple' },
      { ko: '화요일', en: 'Tuesday' },
      { ko: '와요', en: 'comes' },
    ],
  },
  {
    id: 'wae',
    unit: 'compound-vowels',
    jamo: 'ㅙ',
    kind: 'vowel',
    name: null,
    romanName: 'wae',
    roman: 'wae',
    ipa: '/wɛ/',
    sound:
      'Like “we” in wet, with the open ㅐ vowel: wae.',
    tip:
      'Type ㅗ then ㅐ: H, then O. Both keys sit under your right hand, so let the index finger roll into the ring finger.',
    words: [
      { ko: '왜', en: 'why' },
      { ko: '왜요', en: 'why? (polite)' },
      { ko: '돼지', en: 'pig' },
      { ko: '괜찮아요', en: 'it’s okay, I’m fine' },
    ],
  },
  {
    id: 'woe',
    unit: 'compound-vowels',
    jamo: 'ㅚ',
    kind: 'vowel',
    name: null,
    romanName: 'woe',
    roman: 'woe',
    ipa: '/we, ø/',
    sound:
      'Like “we” in wedding, or a rounded “oh” with the tongue saying e. Most speakers say “we” today.',
    tip:
      'Type ㅗ then ㅣ: H, then L. Press H with your right index finger, then let your right ring finger land on L.',
    words: [
      { ko: '외국', en: 'foreign country' },
      { ko: '회사', en: 'company' },
      { ko: '교회', en: 'church' },
      { ko: '회의', en: 'meeting' },
    ],
  },
  {
    id: 'wo',
    unit: 'compound-vowels',
    jamo: 'ㅝ',
    kind: 'vowel',
    name: null,
    romanName: 'wo',
    roman: 'wo',
    ipa: '/wʌ/',
    sound:
      'Like “wo” in wonder, with the open ㅓ vowel: wo.',
    tip:
      'Type ㅜ then ㅓ: N, then J. Your right index finger presses both keys — N for ㅜ, then a short lift up to J for ㅓ.',
    words: [
      { ko: '뭐', en: 'what' },
      { ko: '더워요', en: 'it’s hot' },
      { ko: '추워요', en: 'it’s cold' },
      { ko: '배워요', en: 'learns, I learn' },
    ],
  },
  {
    id: 'we',
    unit: 'compound-vowels',
    jamo: 'ㅞ',
    kind: 'vowel',
    name: null,
    romanName: 'we',
    roman: 'we',
    ipa: '/we/',
    sound:
      'Like “we” in wet, with the tighter ㅔ vowel. In everyday speech ㅙ, ㅚ and ㅞ often sound alike; the spelling tells them apart.',
    tip:
      'Type ㅜ then ㅔ: N, then P. Your right index finger presses N, then your right pinky stretches up to P. This is the rarest vowel, so take your time.',
    words: [
      { ko: '웨이터', en: 'waiter' },
      { ko: '스웨터', en: 'sweater' },
      { ko: '웨딩', en: 'wedding' },
      { ko: '웨일스', en: 'Wales' },
    ],
  },
  {
    id: 'wi',
    unit: 'compound-vowels',
    jamo: 'ㅟ',
    kind: 'vowel',
    name: null,
    romanName: 'wi',
    roman: 'wi',
    ipa: '/wi/',
    sound:
      'Like “we” in queen: a quick w glide into the crisp ee of ㅣ.',
    tip:
      'Type ㅜ then ㅣ: N, then L. Your right index finger presses N and your right ring finger moves to L. Combine them into ㅟ.',
    words: [
      { ko: '위', en: 'above, stomach' },
      { ko: '귀', en: 'ear' },
      { ko: '뒤', en: 'behind, back' },
      { ko: '쥐', en: 'mouse, rat' },
    ],
  },
  {
    id: 'ui',
    unit: 'compound-vowels',
    jamo: 'ㅢ',
    kind: 'vowel',
    name: null,
    romanName: 'ui',
    roman: 'ui',
    ipa: '/ɰi/',
    sound:
      'Start with the flat ㅡ and glide quickly into ㅣ: “u-ee” in one breath. As a possessive particle it is often shortened to “e” in speech.',
    tip:
      'Type ㅡ then ㅣ: M, then L. Both keys belong to your right hand. ㅢ is the only compound vowel built from ㅡ and ㅣ.',
    words: [
      { ko: '의사', en: 'doctor' },
      { ko: '의자', en: 'chair' },
      { ko: '의미', en: 'meaning' },
      { ko: '주의', en: 'caution, attention' },
    ],
  },
]

export const UNIT_BY_ID = Object.fromEntries(UNITS.map((unit) => [unit.id, unit]))
export const LESSON_BY_ID = Object.fromEntries(LESSONS.map((lesson) => [lesson.id, lesson]))
export const LESSON_INDEX_BY_ID = Object.fromEntries(
  LESSONS.map((lesson, index) => [lesson.id, index]),
)

export const UNIT_LESSONS = Object.fromEntries(
  UNITS.map((unit) => [unit.id, LESSONS.filter((lesson) => lesson.unit === unit.id)]),
)

export const LETTER_COUNTS = {
  total: LESSONS.length,
  consonants: LESSONS.filter((lesson) => lesson.kind === 'consonant').length,
  vowels: LESSONS.filter((lesson) => lesson.kind === 'vowel').length,
  words: LESSONS.reduce((sum, lesson) => sum + lesson.words.length, 0),
}
