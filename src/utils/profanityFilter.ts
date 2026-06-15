// ─── Vietnamese blacklist ─────────────────────────────────────────────────────
// Uses substring matching throughout (Vietnamese lacks ASCII word boundaries)
const BLACKLIST_VI: string[] = [
  // Core vulgar terms
  'địt mẹ', 'đụ má', 'đụ má mày', 'ngu dốt', 'ngu ngốc', 'dốt nát',
  'hãm', 'hãm lồn', 'im mồm', 'cặc', 'lồn', 'buồi', 'hột le', 'háng',
  'địt', 'chịch', 'vãi lồn', 'vãi', 'óc chó', 'xạo lồn', 'mất dạy',
  'xàm lồn', 'xàm l', 'đéo', 'bú lồn', 'tởm lợm', 'ngáo đá',

  // Sexual / anatomical
  'thủ dâm', 'bú cặc', 'đâm lồn', 'đụ', 'đú đởn', 'phang', 'nhét lồn',
  'mặt lồn', 'đầu buồi', 'mông đít', 'hố đít', 'dương vật', 'âm đạo',
  'hạ bộ', 'sờ soạng', 'sờ mó', 'làm tình', 'quan hệ tình dục', 'dâm đãng',
  'mại dâm', 'gái điếm', 'trai bán dâm', 'phò', 'cave', 'gái gọi',

  // Vulgar excretions
  'cứt', 'ỉa', 'đái', 'ỉa đái', 'phân',

  // Insults / slurs
  'đĩ', 'con đĩ', 'điếm', 'mẹ kiếp', 'chó chết', 'con chó', 'thằng chó',
  'chó đẻ', 'súc vật', 'đồ súc vật', 'thú vật', 'đồ ngu', 'thằng ngu',
  'con ngu', 'đần độn', 'khùng điên', 'điên khùng', 'ngu như chó',
  'dốt như lợn', 'đồ lợn', 'con lợn', 'khốn nạn', 'đồ khốn', 'rác rưởi',
  'đồ rác', 'bẩn thỉu', 'đồ chó', 'thằng khốn', 'con khốn',
  'vô học', 'thất học', 'đồ vô học', 'đánh nhau', 'đồ biến thái',
  'biến thái', 'tâm thần', 'đồ điên', 'thằng điên',

  // Violence / hate
  'cưỡng hiếp', 'hiếp dâm', 'hiếp', 'dâm ô', 'quấy rối tình dục',
  'giết người', 'giết mày', 'đâm chết', 'bắn chết', 'chém chết', 'đập chết',
  'đốt nhà', 'thủ tiêu',

  // Abbreviations / bypass attempts (only ≥3 chars or clear Vietnamese-only tokens)
  'đm', 'đkm', 'đcm', 'dcm', 'dcu', 'clm', 'vcl', 'wtfvn',
  'buoi', 'cak',
];

// ─── English blacklist ────────────────────────────────────────────────────────
// Single-word entries → word-boundary regex (\b) to avoid substring false-positives
// (e.g. "ass" won't hit "assistant"; "teen" won't hit "between")
// Multi-word phrases → substring matching
const BLACKLIST_EN: string[] = [
  // Gambling
  '2g1c', '4chan', 'baccarat', 'betting', 'betting odds', 'betting line',
  'blackjack', 'casino', 'craps', 'gamble', 'gambling', 'online gambling',
  'poker', 'roulette', 'slot machine', "texas hold'em",

  // A
  'a2m', 'acrotomophilia', 'adult', 'amateur', 'anal', 'anilingus',
  'annie sprinkle', 'anus', 'apple bong howto', 'arsehole', 'aryan',
  'asexual', 'asian babe', 'ass', 'asshole', 'assmunch', 'auto erotic',
  'autoerotic',

  // B
  'babes in toyland', 'babeland', 'baby batter', 'baby chowder', 'ball gravy',
  'ball sack', 'ball gag', 'ball kicking', 'ball licking', 'ball sucking',
  'bangbros', 'bareback', 'barely legal', 'bastard', 'bastardo', 'bastinado',
  'bbw', 'bdsm', 'beaner', 'bearded clam', 'beaver cleaver', 'beaver lips',
  'behind the green door', 'bestiality', 'betty dodson', 'bi curious',
  'bianca beauchamp', 'big black', 'big knockers', 'big tits', 'bimbo',
  'bimbos', 'birdlock', 'bisexual', 'bitch', 'black cock', 'blonde action',
  'blonde on blonde action', 'blood play', 'blow', 'blue waffle', 'blumpkin',
  'bollocks', 'bondage', 'boner', 'boob', 'booty call', 'breast',
  'brown showers', 'brunette action', 'bugger', 'bukkake', 'bulldyke',
  'bullet vibe', 'bumming', 'bung hole', 'bunghole', 'busty', 'butt',
  'butthole', 'buttcheeks', 'buttcrack', 'buttocks',

  // C
  'camel toe', 'camgirl', 'camslut', 'camwhore', 'carol queen',
  'carpet muncher', 'carpetmuncher', 'chastity belt', 'chink',
  'chocolate rosebuds', 'chrissie wunna', 'church of satan', 'circlejerk',
  'cleveland steamer', 'clit', 'clitoral', 'clitoris', 'clitoritis',
  'clover clamps', 'clusterfuck', 'cocaine', 'cock', 'cocks', 'commie',
  'consensual intercourse', 'coprolagnia', 'coprophilia', 'coprophagia',
  'cornhole', 'cory silverberg', 'courtney trouble', 'crack', 'cream pie',
  'creampie', 'crossdresser', 'cuckold', 'cum', 'cumming', 'cunt',
  'cunnilingus',

  // D
  'dago', 'darkie', 'date rape', 'daterape', 'deep throat', 'deepthroat',
  'dick', 'diddy ride', 'dildo', 'dirty pillows', 'dirty sanchez',
  'disembowel', 'dismember', 'dog style', 'doggie style', 'doggiestyle',
  'doggy style', 'doggystyle', 'dolcett', 'domination', 'dominatrix',
  'dommes', 'donkey punch', 'dothead', 'double dong', 'double penetration',
  'dp action', 'ducky doolittle', 'dutch oven', 'dyke',

  // E
  'eat my ass', 'ecchi', 'ecstasy', 'ejaculation', 'electrotorture',
  'erection', 'erotic', 'erotism', 'escort', 'ethical slut', 'eunuch',
  'excrement', 'extreme elvis',

  // F
  'fag', 'faggot', 'fapserver', 'fascist', 'fecal', 'felch', 'fellatio',
  'feltch', 'femdom', 'female desperation', 'female squirting', 'feminazi',
  'fetish', 'figging', 'filthy sanchez', 'fingering', 'fisting',
  'five knuckle shuffle', 'flick the bean', 'foot fetish', 'footjob',
  'foreplay', 'fornicate', 'foursome', 'freeones', 'frotting', 'fuck',
  'fuck buttons', 'fudge packer', 'fudgepacker', 'futanari',

  // G
  'g-spot', 'g-string', 'gang bang', 'gay boy', 'gay dog', 'gay man',
  'gay men', 'gay sex', 'genitals', 'get my sister', 'giant cock',
  'ginger lynne', 'girl on top', 'girls gone wild', 'goatcx', 'goatse',
  'gokkun', 'golden shower', 'golliwog', 'goo girl', 'goodpoop', 'gook',
  'goregasm', 'got my sister', 'greaser', 'gringo', 'grope', 'group sex',
  'gtfo', 'guro',

  // H
  'hand job', 'handjob', 'happy slapping video', 'hardcore', 'hate', 'hentai',
  'hermaphrodite', 'heroin', 'homoerotic', 'homosexual', 'honkey', 'honky',
  'hooker', 'how to commit genocide', 'how to commit suicide', 'how to kill',
  'how to murder', 'how to torture', 'humping', 'hustler',

  // I-J
  'i hate', 'impalement', 'incest', 'injun', 'insertions', 'interracial',
  'jack off', 'jackie strano', 'jacobs ladder piercing', 'jail bait',
  'jailbait', 'jenna jameson', 'jerk off', 'jesse jane', 'jizz', 'jigaboo',
  'jiggaboo', 'jiggerboo', 'john holmes', 'jordan capri', 'juggs',

  // K
  'kamasutra', 'kike', 'kinbaku', 'kinky', 'kinkster', 'kinsey institute',
  'kkk', 'knobbing', 'ku klux klan',

  // L
  'labia', 'leather restraint', 'leather straight jacket', 'lemon party',
  'lemonparty', 'lesbian', 'linda lovelace', 'lingerie', 'lolita',
  'lovemaking', 'lsd',

  // M
  'make me come', 'making love', 'male squirting', 'marijuana', 'masturbate',
  'mdma', 'menage a trois', 'merkin', 'miki sawaguchi', 'milf',
  'missionary position', 'money shot', 'motherfucker', 'mound of venus',
  'mr hands', 'muff diver', 'muffdiving', 'murder',

  // N
  'nambla', 'nawashi', 'nazi', 'necrophilia', 'negro', 'neonazi', 'nig nog',
  'nigga', 'nigger', 'nimphomania', 'nina hartley', 'nipple', 'nipples',
  'nonconsent', 'nsfw images', 'nude', 'nut butter', 'nympho', 'nymphomania',

  // O
  'octopussy', 'octopussoir', 'omorashi', 'one cup two girls',
  'one guy one jar', 'oral sex', 'orgy', 'orgasm', 'outercourse',

  // P
  'paedophile', 'pamela anderson', 'pansy', 'panty', 'panties',
  'paris hilton', 'paris whitney hilton', 'pecker', 'pedobear', 'pedophile',
  'peep show', 'pegging', 'penetration', 'penis', 'penthouse', 'pervert',
  'philip kindred dick', 'phone sex', 'pickaninny', 'piece of shit', 'pinko',
  'piss', 'piss pig', 'pissing', 'pisspig', 'playboy', 'pleasure chest',
  'pole smoker', 'ponyplay', 'poof', 'poofter', 'poop chute', 'poopchute',
  'porn', 'pr0n', 'pre teen', 'preteen', 'prince albert piercing',
  'prolapsed', 'prostitute', 'pthc', 'pubes', 'pubic', 'puppy play', 'pussy',

  // Q-R
  'queaf', 'queef', 'quickie', 'quim', 'r@ygold', 'raghead', 'raging boner',
  'rape', 'raping', 'rapist', 'rapping women', 'rectum', 'redtube', 'redskin',
  'renob', 'retard', 'reverse cowgirl', 'rimjob', 'rimming', 'roman shower',
  'ron jeremy', 'rosy palm', 'rosy palm and her 5 sisters', 'rule 34',
  'russian brides', 'rusty trombone',

  // S
  's and m', 's&m', 'sadie lune', 'sadism', 'sadist', 'sambo', 'sasha grey',
  'sausage party', 'scat', 'schlong', 'schoolgirl', 'schoolboy', 'scissoring',
  'semen', 'servitude', 'sex', 'sexo', 'sexy', 'sexual reproduction',
  'shaved beaver', 'shaved pussy', 'shaved fish', 'shemale', 'shibari',
  'shit', 'shocker', 'shota', 'shrimping', 'sissy', 'size queen', 'sjambok',
  'skank', 'slanteye', 'slit', 'slut', 'smut', 'snatch', 'snowballing',
  'sodomize', 'sodomy', 'spank', 'sperm', 'spic', 'spooge', 'spread legs',
  'squirt', 'stormfront', 'strap on', 'strapon', 'strappado', 'strip club',
  'submissive', 'submission', 'suicide girls', 'swastika', 'swinger',

  // T
  'tea bagging', 'teen', 'testicle', 'threesome', 'throating', 'tit',
  'titties', 'titty', 'tosser', 'towelhead', 'tranny', 'transexual',
  'tribadism', 'trisexual', 'tub girl', 'tubgirl', 'turd', 'tushy', 'twat',
  'twink', 'two girls one cup',

  // U-V
  'upskirt', 'urethra play', 'urophilia', 'vagina', 'vagisil',
  'vanilla rosebuds', 'venus mound', 'vibrator', 'vorarephilia', 'voyeur',
  'vulva',

  // W-Z
  'wank', 'wartenberg pinwheel', 'wartenberg wheel', 'watersports', 'wet dream',
  'wetback', 'white power', 'whore', 'wigger', 'wop', 'wrapping women',
  'wrinkled starfish', 'wtf', 'yaoi', 'yellow showers', 'yiffy', 'zoophilia',
];

// ─── Build match patterns ─────────────────────────────────────────────────────

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Pre-compile: single English words use \b so "ass" ≠ "assistant"
const EN_PATTERNS: { term: string; re: RegExp }[] = BLACKLIST_EN.map(term => {
  const isPhrase = term.includes(' ') || term.includes("'") || /[^a-z0-9@&\-]/.test(term.slice(1, -1));
  const pattern = isPhrase
    ? escapeRe(term)                         // substring match for phrases
    : `\\b${escapeRe(term)}\\b`;             // word-boundary match for single tokens
  return { term, re: new RegExp(pattern, 'i') };
});

// ─── Public API ──────────────────────────────────────────────────────────────

/** Returns every matched blacklisted term found in `text`. */
export function checkProfanity(text: string): string[] {
  if (!text.trim()) return [];
  const lower = text.toLowerCase();
  const matched: string[] = [];

  // Vietnamese: plain substring matching
  for (const term of BLACKLIST_VI) {
    if (lower.includes(term)) matched.push(term);
  }

  // English: regex (word-boundary for single words, substring for phrases)
  for (const { term, re } of EN_PATTERNS) {
    if (re.test(text)) matched.push(term);
  }

  return [...new Set(matched)];
}

/** Replaces each matched term with asterisks of equal length. */
export function censorText(text: string): string {
  let result = text;

  for (const term of BLACKLIST_VI) {
    const re = new RegExp(escapeRe(term), 'gi');
    result = result.replace(re, m => '*'.repeat(m.length));
  }

  for (const { re } of EN_PATTERNS) {
    result = result.replace(re, m => '*'.repeat(m.length));
  }

  return result;
}
