// Global State
let gameState = {
    score: 0,
    usedWords: [],
    timeRemaining: 60,
    currentWord: '',
    selectedCells: [],
    grid: [],
    noClickCount: 0
};

let timerInterval = null;
let currentModalType = null; // Track which modal is currently shown

// Dictionary - Common English words (3+ letters)
const dictionary = [
    'ace', 'act', 'add', 'age', 'ago', 'aid', 'aim', 'air', 'all', 'and', 'ant', 'any', 'ape', 'arc', 'are', 'ark', 'arm', 'art', 'ash', 'ask', 'ate',
    'bad', 'bag', 'ban', 'bar', 'bat', 'bay', 'bed', 'bee', 'bet', 'bid', 'big', 'bin', 'bit', 'box', 'boy', 'bud', 'bug', 'bus', 'but', 'buy',
    'cab', 'can', 'cap', 'car', 'cat', 'cob', 'cod', 'cog', 'cop', 'cot', 'cow', 'cry', 'cub', 'cud', 'cup', 'cut',
    'dad', 'dam', 'day', 'den', 'dew', 'did', 'die', 'dig', 'dim', 'din', 'dip', 'dog', 'dot', 'dry', 'dub', 'dud', 'due', 'dug', 'dye',
    'ear', 'eat', 'eel', 'egg', 'ego', 'elf', 'elk', 'elm', 'emu', 'end', 'era', 'eve', 'eye',
    'fad', 'fan', 'far', 'fat', 'fax', 'fed', 'fee', 'few', 'fig', 'fin', 'fir', 'fit', 'fix', 'fly', 'foe', 'fog', 'for', 'fox', 'fry', 'fun', 'fur',
    'gag', 'gap', 'gas', 'gay', 'gel', 'gem', 'get', 'gig', 'gin', 'gnu', 'god', 'got', 'gum', 'gun', 'gut', 'guy', 'gym',
    'had', 'hag', 'ham', 'has', 'hat', 'hay', 'hem', 'hen', 'her', 'hew', 'hex', 'hid', 'him', 'hip', 'his', 'hit', 'hob', 'hog', 'hop', 'hot', 'how', 'hub', 'hue', 'hug', 'hum', 'hut',
    'ice', 'icy', 'ill', 'imp', 'ink', 'inn', 'ion', 'ire', 'irk', 'its', 'ivy',
    'jab', 'jag', 'jam', 'jar', 'jaw', 'jay', 'jet', 'jig', 'job', 'jog', 'jot', 'joy', 'jug',
    'keg', 'ken', 'key', 'kid', 'kin', 'kit',
    'lab', 'lad', 'lag', 'lap', 'law', 'lax', 'lay', 'lea', 'led', 'leg', 'let', 'lid', 'lie', 'lip', 'lit', 'log', 'lot', 'low', 'lug',
    'mad', 'man', 'map', 'mar', 'mat', 'max', 'may', 'men', 'met', 'mid', 'mix', 'mob', 'mod', 'mom', 'mop', 'mud', 'mug', 'mum',
    'nag', 'nap', 'nay', 'net', 'new', 'nib', 'nil', 'nip', 'nit', 'nod', 'nor', 'not', 'now', 'nub', 'nun', 'nut',
    'oak', 'oar', 'oat', 'odd', 'ode', 'off', 'oft', 'oil', 'old', 'one', 'opt', 'orb', 'ore', 'our', 'out', 'owe', 'owl', 'own',
    'pac', 'pad', 'pal', 'pan', 'par', 'pat', 'paw', 'pay', 'pea', 'peg', 'pen', 'pep', 'per', 'pet', 'pew', 'pie', 'pig', 'pin', 'pit', 'ply', 'pod', 'pop', 'pot', 'pox', 'pry', 'pub', 'pug', 'pun', 'pup', 'put',
    'rad', 'rag', 'ram', 'ran', 'rap', 'rat', 'raw', 'ray', 'red', 'ref', 'rep', 'rib', 'rid', 'rig', 'rim', 'rip', 'rob', 'rod', 'roe', 'rot', 'row', 'rub', 'rug', 'rum', 'run', 'rut', 'rye',
    'sac', 'sad', 'sag', 'sap', 'sat', 'saw', 'sax', 'say', 'sea', 'see', 'set', 'sew', 'she', 'shy', 'sin', 'sip', 'sir', 'sis', 'sit', 'six', 'ska', 'ski', 'sky', 'sly', 'sob', 'sod', 'son', 'sop', 'sot', 'sow', 'sox', 'soy', 'spa', 'spy', 'sty', 'sub', 'sue', 'sum', 'sun', 'sup',
    'tab', 'tad', 'tag', 'tan', 'tap', 'tar', 'tat', 'tax', 'tea', 'tee', 'ten', 'the', 'thy', 'tic', 'tie', 'tin', 'tip', 'toe', 'ton', 'too', 'top', 'tot', 'tow', 'toy', 'try', 'tub', 'tug', 'two',
    'ugh', 'ump', 'urn', 'use',
    'van', 'vat', 'vet', 'vex', 'via', 'vie', 'vow',
    'wad', 'wag', 'war', 'was', 'wax', 'way', 'web', 'wed', 'wee', 'wet', 'who', 'why', 'wig', 'win', 'wit', 'woe', 'wok', 'won', 'woo', 'wow',
    'yak', 'yam', 'yap', 'yaw', 'yea', 'yes', 'yet', 'yew', 'yin', 'you', 'yow',
    'zap', 'zen', 'zip', 'zit', 'zoo',
    'able', 'acid', 'aged', 'also', 'area', 'army', 'away', 'baby', 'back', 'ball', 'band', 'bank', 'base', 'bath', 'bear', 'beat', 'been', 'beer', 'bell', 'belt', 'best', 'bill', 'bird', 'blow', 'blue', 'boat', 'body', 'bomb', 'bond', 'bone', 'book', 'boom', 'born', 'boss', 'both', 'bowl', 'bulk', 'burn', 'bush', 'busy', 'call', 'calm', 'came', 'camp', 'card', 'care', 'case', 'cash', 'cast', 'cell', 'chat', 'chip', 'city', 'club', 'coal', 'coat', 'code', 'cold', 'come', 'cook', 'cool', 'cope', 'copy', 'core', 'cost', 'crew', 'crop', 'dark', 'data', 'date', 'dawn', 'days', 'dead', 'deal', 'dean', 'dear', 'debt', 'deep', 'deny', 'desk', 'dial', 'dick', 'diet', 'disc', 'disk', 'does', 'done', 'door', 'dose', 'down', 'draw', 'drew', 'drop', 'drug', 'dual', 'duke', 'dust', 'duty', 'each', 'earn', 'ease', 'east', 'easy', 'edge', 'else', 'even', 'ever', 'evil', 'exit', 'face', 'fact', 'fail', 'fair', 'fall', 'farm', 'fast', 'fate', 'fear', 'feed', 'feel', 'feet', 'fell', 'felt', 'file', 'fill', 'film', 'find', 'fine', 'fire', 'firm', 'fish', 'five', 'flat', 'flee', 'flew', 'flow', 'food', 'foot', 'ford', 'form', 'fort', 'four', 'free', 'from', 'fuel', 'full', 'fund', 'gain', 'game', 'gate', 'gave', 'gear', 'gene', 'gift', 'girl', 'give', 'glad', 'go', 'goal', 'goes', 'gold', 'golf', 'gone', 'good', 'gray', 'grew', 'grey', 'grow', 'gulf', 'hair', 'half', 'hall', 'hand', 'hang', 'hard', 'harm', 'hate', 'have', 'head', 'hear', 'heat', 'held', 'hell', 'help', 'here', 'hero', 'high', 'hill', 'hire', 'hold', 'hole', 'holy', 'home', 'hope', 'host', 'hour', 'huge', 'hung', 'hunt', 'hurt', 'idea', 'inch', 'into', 'iron', 'item', 'jack', 'jane', 'jean', 'john', 'join', 'jump', 'jury', 'just', 'keen', 'keep', 'kent', 'kept', 'kick', 'kill', 'kind', 'king', 'knee', 'knew', 'know', 'lack', 'lady', 'laid', 'lake', 'land', 'lane', 'last', 'late', 'lead', 'left', 'less', 'lied', 'life', 'lift', 'like', 'line', 'link', 'list', 'live', 'load', 'loan', 'lock', 'long', 'look', 'lord', 'lose', 'loss', 'lost', 'love', 'luck', 'lunch', 'made', 'mail', 'main', 'make', 'male', 'mall', 'many', 'mark', 'mass', 'mate', 'math', 'may', 'meal', 'mean', 'meat', 'meet', 'menu', 'mere', 'mile', 'milk', 'mill', 'mind', 'mine', 'miss', 'mode', 'mood', 'moon', 'more', 'most', 'move', 'much', 'must', 'name', 'navy', 'near', 'neck', 'need', 'news', 'next', 'nice', 'night', 'nine', 'none', 'nose', 'note', 'novel', 'nurse', 'okay', 'once', 'ones', 'only', 'onto', 'open', 'oral', 'other', 'ought', 'over', 'pace', 'pack', 'page', 'paid', 'pain', 'pair', 'palm', 'park', 'part', 'pass', 'past', 'path', 'peak', 'pick', 'pink', 'pipe', 'plan', 'play', 'plot', 'plus', 'poem', 'poet', 'pole', 'poll', 'pool', 'poor', 'pope', 'port', 'pose', 'post', 'pour', 'pray', 'pure', 'push', 'race', 'rail', 'rain', 'rank', 'rare', 'rate', 'read', 'real', 'rear', 'rely', 'rent', 'rest', 'rice', 'rich', 'ride', 'ring', 'rise', 'risk', 'river', 'road', 'rock', 'role', 'roll', 'roof', 'room', 'root', 'rose', 'rule', 'rush', 'ruth', 'safe', 'said', 'sake', 'sale', 'salt', 'same', 'sand', 'save', 'seat', 'seed', 'seek', 'seem', 'seen', 'self', 'sell', 'send', 'sent', 'sept', 'ship', 'shop', 'shot', 'show', 'shut', 'sick', 'side', 'sign', 'sing', 'sink', 'site', 'size', 'skin', 'slip', 'slow', 'snow', 'soft', 'soil', 'sold', 'sole', 'some', 'song', 'soon', 'sort', 'soul', 'spot', 'star', 'stay', 'step', 'stop', 'such', 'suit', 'sure', 'take', 'tale', 'talk', 'tall', 'tank', 'tape', 'task', 'team', 'tell', 'tend', 'term', 'test', 'text', 'than', 'that', 'them', 'then', 'they', 'thin', 'this', 'thus', 'tide', 'tied', 'tier', 'till', 'time', 'tiny', 'told', 'toll', 'tone', 'tony', 'took', 'tool', 'tops', 'torn', 'tour', 'town', 'tree', 'trip', 'true', 'tune', 'turn', 'twin', 'type', 'unit', 'upon', 'used', 'user', 'vary', 'vast', 'very', 'vice', 'view', 'vote', 'wage', 'wait', 'wake', 'walk', 'wall', 'want', 'ward', 'warm', 'warn', 'wash', 'wave', 'ways', 'weak', 'wear', 'week', 'well', 'went', 'were', 'west', 'what', 'when', 'whom', 'wide', 'wife', 'wild', 'will', 'wind', 'wine', 'wing', 'wire', 'wise', 'wish', 'with', 'wood', 'word', 'wore', 'work', 'worn', 'worth', 'would', 'yard', 'yeah', 'year', 'your', 'zero', 'zone',
    'about', 'above', 'abuse', 'actor', 'acute', 'admit', 'adopt', 'adult', 'after', 'again', 'agent', 'agree', 'ahead', 'alarm', 'album', 'alert', 'alike', 'alive', 'allow', 'alone', 'along', 'alter', 'angel', 'anger', 'angle', 'angry', 'apart', 'apple', 'apply', 'arena', 'argue', 'arise', 'array', 'aside', 'asset', 'audio', 'audit', 'avoid', 'award', 'aware', 'badly', 'baker', 'bases', 'basic', 'basis', 'beach', 'began', 'begin', 'being', 'below', 'bench', 'billy', 'birth', 'black', 'blade', 'blame', 'blind', 'block', 'blood', 'board', 'boost', 'booth', 'bound', 'brain', 'brand', 'bread', 'break', 'breed', 'brief', 'bring', 'broad', 'broke', 'brown', 'build', 'built', 'buyer', 'cable', 'calif', 'carry', 'catch', 'cause', 'chain', 'chair', 'chart', 'chase', 'cheap', 'check', 'chest', 'chief', 'child', 'china', 'chose', 'civic', 'civil', 'claim', 'class', 'clean', 'clear', 'click', 'clock', 'close', 'coach', 'coast', 'could', 'count', 'court', 'cover', 'craft', 'crash', 'crazy', 'cream', 'crime', 'cross', 'crowd', 'crown', 'crude', 'curve', 'cycle', 'daily', 'dance', 'dated', 'dealt', 'death', 'debut', 'delay', 'delta', 'dense', 'depot', 'depth', 'doing', 'doubt', 'dozen', 'draft', 'drama', 'drank', 'drawn', 'dream', 'dress', 'drill', 'drink', 'drive', 'drove', 'dying', 'eager', 'early', 'earth', 'eight', 'elite', 'empty', 'enemy', 'enjoy', 'enter', 'entry', 'equal', 'error', 'event', 'every', 'exact', 'exist', 'extra', 'faith', 'false', 'fault', 'fiber', 'field', 'fifth', 'fifty', 'fight', 'final', 'first', 'fixed', 'flash', 'fleet', 'floor', 'fluid', 'focus', 'force', 'forth', 'forty', 'forum', 'found', 'frame', 'frank', 'fraud', 'fresh', 'front', 'fruit', 'fully', 'funny', 'giant', 'given', 'glass', 'globe', 'going', 'grace', 'grade', 'grand', 'grant', 'grass', 'great', 'green', 'gross', 'group', 'grown', 'guard', 'guess', 'guest', 'guide', 'guilty', 'happy', 'harry', 'heart', 'heavy', 'hence', 'henry', 'horse', 'hotel', 'house', 'human', 'ideal', 'image', 'imply', 'index', 'inner', 'input', 'issue', 'japan', 'jimmy', 'joint', 'jones', 'judge', 'known', 'label', 'large', 'laser', 'later', 'laugh', 'layer', 'learn', 'lease', 'least', 'leave', 'legal', 'lemon', 'level', 'lewis', 'light', 'limit', 'links', 'lives', 'local', 'logic', 'loose', 'lower', 'lucky', 'lunch', 'lying', 'magic', 'major', 'maker', 'march', 'maria', 'match', 'maybe', 'mayor', 'meant', 'media', 'metal', 'might', 'minor', 'minus', 'mixed', 'model', 'money', 'month', 'moral', 'motor', 'mount', 'mouse', 'mouth', 'movie', 'music', 'needs', 'never', 'newly', 'night', 'noise', 'north', 'noted', 'novel', 'nurse', 'occur', 'ocean', 'offer', 'often', 'order', 'other', 'ought', 'paint', 'panel', 'paper', 'party', 'peace', 'peter', 'phase', 'phone', 'photo', 'piece', 'pilot', 'pitch', 'place', 'plain', 'plane', 'plant', 'plate', 'point', 'pound', 'power', 'press', 'price', 'pride', 'prime', 'print', 'prior', 'prize', 'proof', 'proud', 'prove', 'queen', 'quick', 'quiet', 'quite', 'radio', 'raise', 'range', 'rapid', 'ratio', 'reach', 'ready', 'refer', 'right', 'rival', 'river', 'roman', 'rough', 'round', 'route', 'royal', 'rural', 'scale', 'scene', 'scope', 'score', 'sense', 'serve', 'seven', 'shall', 'shape', 'share', 'sharp', 'sheet', 'shelf', 'shell', 'shift', 'shine', 'shirt', 'shock', 'shoot', 'short', 'shown', 'sight', 'since', 'sixth', 'sixty', 'sized', 'skill', 'sleep', 'slide', 'small', 'smart', 'smile', 'smith', 'smoke', 'solid', 'solve', 'sorry', 'sound', 'south', 'space', 'spare', 'speak', 'speed', 'spend', 'spent', 'split', 'spoke', 'sport', 'staff', 'stage', 'stake', 'stand', 'start', 'state', 'steam', 'steel', 'stick', 'still', 'stock', 'stone', 'stood', 'store', 'storm', 'story', 'strip', 'stuck', 'study', 'stuff', 'style', 'sugar', 'suite', 'super', 'sweet', 'table', 'taken', 'taste', 'taxes', 'teach', 'terry', 'texas', 'thank', 'theft', 'their', 'theme', 'there', 'these', 'thick', 'thing', 'think', 'third', 'those', 'three', 'threw', 'throw', 'tight', 'times', 'title', 'today', 'topic', 'total', 'touch', 'tough', 'tower', 'track', 'trade', 'train', 'treat', 'trend', 'trial', 'tribe', 'trick', 'tried', 'tries', 'troop', 'truck', 'truly', 'trust', 'truth', 'twice', 'under', 'undue', 'union', 'unity', 'until', 'upper', 'upset', 'urban', 'usage', 'usual', 'valid', 'value', 'video', 'virus', 'visit', 'vital', 'vocal', 'voice', 'waste', 'watch', 'water', 'wheel', 'where', 'which', 'while', 'white', 'whole', 'whose', 'woman', 'women', 'world', 'worry', 'worse', 'worst', 'would', 'wound', 'write', 'wrong', 'wrote', 'young', 'youth',
    'accept', 'access', 'across', 'acting', 'action', 'active', 'actual', 'advice', 'advise', 'affect', 'afford', 'afraid', 'agency', 'agenda', 'almost', 'always', 'amount', 'animal', 'annual', 'answer', 'anyone', 'anyway', 'appeal', 'appear', 'around', 'arrive', 'artist', 'aspect', 'assess', 'assist', 'assume', 'assure', 'attach', 'attack', 'attend', 'august', 'author', 'avenue', 'backed', 'barely', 'barrel', 'basket', 'battle', 'beauty', 'become', 'before', 'behalf', 'behave', 'behind', 'belief', 'belong', 'berlin', 'better', 'beyond', 'bishop', 'border', 'bottle', 'bottom', 'bought', 'branch', 'breast', 'breath', 'bridge', 'bright', 'bring', 'broken', 'budget', 'burden', 'bureau', 'button', 'camera', 'cancer', 'cannot', 'carbon', 'career', 'castle', 'casual', 'caught', 'center', 'centre', 'chance', 'change', 'charge', 'choice', 'choose', 'chosen', 'church', 'circle', 'client', 'closed', 'closer', 'coffee', 'column', 'combat', 'coming', 'common', 'comply', 'copper', 'corner', 'costly', 'county', 'couple', 'course', 'covers', 'create', 'credit', 'crisis', 'custom', 'damage', 'danger', 'dealer', 'debate', 'decade', 'decide', 'defeat', 'defend', 'define', 'degree', 'demand', 'depend', 'deputy', 'derive', 'design', 'desire', 'detail', 'detect', 'device', 'differ', 'dinner', 'direct', 'doctor', 'dollar', 'domain', 'double', 'driven', 'driver', 'during', 'easier', 'easily', 'eating', 'editor', 'effect', 'effort', 'eighth', 'either', 'eleven', 'emerge', 'empire', 'employ', 'enable', 'ending', 'energy', 'engage', 'engine', 'enough', 'ensure', 'entire', 'entity', 'equity', 'escape', 'estate', 'ethnic', 'europe', 'even', 'except', 'excess', 'expand', 'expect', 'expert', 'export', 'expose', 'extend', 'extent', 'fabric', 'facial', 'factor', 'failed', 'fairly', 'fallen', 'family', 'famous', 'father', 'fellow', 'female', 'figure', 'filing', 'finger', 'finish', 'fiscal', 'flight', 'flying', 'follow', 'forced', 'forest', 'forget', 'formal', 'format', 'former', 'foster', 'fought', 'fourth', 'french', 'friend', 'future', 'garden', 'gather', 'gender', 'german', 'global', 'golden', 'ground', 'growth', 'guilty', 'handed', 'handle', 'happen', 'hardly', 'headed', 'health', 'height', 'hidden', 'higher', 'highly', 'holder', 'honest', 'impact', 'import', 'impose', 'income', 'indeed', 'injury', 'inside', 'intend', 'intent', 'invest', 'island', 'itself', 'jersey', 'joseph', 'junior', 'killed', 'labour', 'latest', 'latter', 'launch', 'lawyer', 'leader', 'league', 'leaves', 'legacy', 'length', 'lesson', 'letter', 'likely', 'linked', 'liquid', 'listen', 'little', 'living', 'losing', 'lovely', 'lover', 'lowest', 'luxury', 'mainly', 'making', 'manage', 'manner', 'manual', 'margin', 'marine', 'marked', 'market', 'married', 'master', 'matter', 'mature', 'medium', 'member', 'memory', 'mental', 'merely', 'merged', 'method', 'middle', 'miller', 'mining', 'minute', 'mirror', 'mobile', 'modern', 'modest', 'module', 'moment', 'morris', 'mostly', 'mother', 'motion', 'moving', 'murder', 'museum', 'mutual', 'myself', 'narrow', 'nation', 'native', 'nature', 'nearby', 'nearly', 'nobody', 'normal', 'notice', 'notion', 'number', 'object', 'obtain', 'office', 'offset', 'online', 'option', 'orange', 'origin', 'output', 'oxford', 'packed', 'palace', 'parent', 'partly', 'passed', 'patent', 'people', 'period', 'permit', 'person', 'phrase', 'picked', 'planet', 'player', 'please', 'plenty', 'pocket', 'poetry', 'police', 'policy', 'prefer', 'pretty', 'priest', 'prince', 'prison', 'profit', 'proper', 'prove', 'public', 'purely', 'purple', 'pursue', 'pushed', 'racial', 'raised', 'random', 'rarely', 'rather', 'rating', 'reader', 'really', 'reason', 'recall', 'recent', 'record', 'reduce', 'reform', 'regard', 'regime', 'region', 'relate', 'relief', 'remain', 'remark', 'remove', 'render', 'repair', 'repeat', 'replay', 'report', 'rescue', 'resort', 'result', 'retail', 'retain', 'return', 'reveal', 'review', 'reward', 'riding', 'rising', 'robust', 'ruling', 'run', 'sacred', 'safety', 'salary', 'sample', 'saving', 'saying', 'scheme', 'school', 'screen', 'script', 'search', 'season', 'second', 'secret', 'sector', 'secure', 'seeing', 'seek', 'select', 'seller', 'senior', 'series', 'served', 'settle', 'severe', 'sexual', 'should', 'signal', 'signed', 'silent', 'silver', 'simple', 'simply', 'single', 'sister', 'slight', 'smooth', 'social', 'ソウル', 'solely', 'sought', 'source', 'soviet', 'speech', 'spirit', 'spoken', 'spread', 'spring', 'square', 'stable', 'status', 'steady', 'stolen', 'strain', 'strand', 'stream', 'street', 'stress', 'strict', 'strike', 'string', 'strong', 'struck', 'studio', 'submit', 'suffer', 'summer', 'summit', 'supply', 'surely', 'survey', 'survey', 'switch', 'symbol', 'system', 'taking', 'talent', 'target', 'taught', 'temple', 'tenant', 'tender', 'tennis', 'thanks', 'theory', 'thirty', 'though', 'thread', 'threat', 'throne', 'thrown', 'ticket', 'timely', 'timing', 'tissue', 'toward', 'travel', 'treaty', 'trying', 'tunnel', 'turned', 'twenty', 'unable', 'unique', 'united', 'unless', 'unlike', 'update', 'useful', 'valley', 'varied', 'vastly', 'vendor', 'versus', 'vessel', 'victim', 'viewer', 'village', 'violate', 'vision', 'volume', 'walker', 'wealth', 'weapon', 'weekly', 'weight', 'wholly', 'window', 'winner', 'winter', 'within', 'wonder', 'wooden', 'worker', 'wright', 'writer', 'yellow',
    'ability', 'absence', 'academy', 'account', 'accused', 'achieve', 'acquire', 'address', 'advance', 'adverse', 'advised', 'adviser', 'advocate', 'airport', 'alcohol', 'alliance', 'already', 'analysis', 'ancient', 'another', 'anxiety', 'anxious', 'anybody', 'applied', 'appoint', 'approve', 'arrange', 'arrival', 'article', 'assault', 'assume', 'athlete', 'attempt', 'attract', 'average', 'backing', 'balance', 'banking', 'barrier', 'battery', 'bearing', 'beating', 'because', 'bedroom', 'believe', 'benefit', 'beneath', 'besides', 'between', 'billion', 'binding', 'brother', 'brought', 'builder', 'burning', 'cabinet', 'caliber', 'capable', 'capital', 'captain', 'capture', 'careful', 'carrier', 'category', 'central', 'century', 'certain', 'chamber', 'channel', 'chapter', 'charity', 'charter', 'chicken', 'chronic', 'circuit', 'classes', 'classic', 'climate', 'closing', 'closure', 'clothes', 'collect', 'college', 'combine', 'comfort', 'command', 'comment', 'commerce', 'company', 'compare', 'compete', 'complex', 'concept', 'concern', 'concert', 'conclude', 'conduct', 'confine', 'confirm', 'conflict', 'conform', 'confuse', 'connect', 'consent', 'consist', 'constant', 'consult', 'consumer', 'contact', 'contain', 'content', 'contest', 'context', 'continue', 'contract', 'contrary', 'contrast', 'control', 'convert', 'convince', 'correct', 'council', 'counsel', 'counter', 'country', 'courage', 'coverage', 'covered', 'creation', 'creative', 'creature', 'critical', 'crystal', 'cultural', 'culture', 'curious', 'current', 'cutting', 'dealing', 'decline', 'default', 'deliver', 'delivery', 'density', 'depart', 'deposit', 'descend', 'descent', 'deserve', 'desktop', 'despair', 'despite', 'destroy', 'detailed', 'develop', 'diamond', 'digital', 'discuss', 'disease', 'display', 'dispute', 'distant', 'diverse', 'divided', 'divorce', 'domestic', 'dominant', 'drawing', 'duration', 'dynamic', 'eastern', 'economy', 'edition', 'educate', 'elderly', 'election', 'element', 'embrace', 'emotion', 'emperor', 'emphasis', 'empire', 'enclose', 'endless', 'enforce', 'engaged', 'enhance', 'enquire', 'enquiry', 'ensure', 'episode', 'equally', 'essence', 'ethical', 'evident', 'exactly', 'examine', 'example', 'exceed', 'exclude', 'exhibit', 'expense', 'expert', 'explain', 'explore', 'express', 'extend', 'extent', 'external', 'extreme', 'facility', 'factory', 'faculty', 'failure', 'fashion', 'feature', 'federal', 'feeling', 'fiction', 'fifteen', 'fighting', 'finding', 'fishing', 'fitness', 'foreign', 'forever', 'fortune', 'forward', 'founder', 'freedom', 'frequent', 'friendly', 'further', 'gallery', 'general', 'generate', 'genetic', 'genuine', 'gigantic', 'glass', 'governor', 'gradually', 'grateful', 'greater', 'greatly', 'grocery', 'growing', 'habitat', 'handling', 'hanging', 'happen', 'heading', 'healthy', 'hearing', 'heavily', 'helpful', 'helping', 'herself', 'highway', 'himself', 'history', 'holding', 'holiday', 'homeless', 'horizon', 'horror', 'hospital', 'hostile', 'housing', 'however', 'hundred', 'husband', 'identity', 'illegal', 'imagery', 'imagine', 'immediate', 'immense', 'implore', 'impose', 'improve', 'impulse', 'include', 'income', 'increase', 'indicate', 'indirect', 'industry', 'infant', 'infect', 'inflation', 'influence', 'inform', 'initial', 'injure', 'inquiry', 'insight', 'inspire', 'install', 'instance', 'instant', 'instead', 'intense', 'interim', 'internal', 'internet', 'interval', 'intimate', 'introduce', 'invasion', 'involved', 'isolated', 'jealous', 'journal', 'journey', 'justice', 'justify', 'keeping', 'killing', 'kingdom', 'kitchen', 'knowing', 'landing', 'language', 'largely', 'lasting', 'leading', 'learned', 'leather', 'leisure', 'liberal', 'library', 'license', 'lifetime', 'limited', 'literary', 'literature', 'location', 'logical', 'looking', 'loyalty', 'machine', 'magazine', 'maintain', 'majority', 'manager', 'mankind', 'married', 'massive', 'material', 'maximum', 'meaning', 'measure', 'medical', 'meeting', 'mention', 'message', 'military', 'mineral', 'minimal', 'minimum', 'minister', 'minority', 'mission', 'mistake', 'mixture', 'moderate', 'moment', 'monitor', 'monthly', 'morning', 'mortgage', 'mountain', 'movement', 'multiple', 'mystery', 'narrative', 'national', 'natural', 'nearest', 'necessary', 'negative', 'neither', 'nervous', 'network', 'neutral', 'nobody', 'northern', 'notable', 'nothing', 'nowhere', 'nuclear', 'numerous', 'nursery', 'obvious', 'occasion', 'occupy', 'offense', 'officer', 'official', 'ongoing', 'opening', 'operate', 'opinion', 'opponent', 'opposite', 'optical', 'organic', 'organize', 'original', 'outcome', 'outdoor', 'outline', 'outside', 'overall', 'overcome', 'overlap', 'overlook', 'overseas', 'overview', 'Pacific', 'package', 'painting', 'parallel', 'parking', 'partner', 'passage', 'passing', 'passion', 'passive', 'patient', 'patriot', 'pattern', 'payment', 'penalty', 'pension', 'people', 'percent', 'perfect', 'perform', 'perhaps', 'persist', 'personal', 'persuade', 'physical', 'picture', 'pioneer', 'plastic', 'platform', 'pleasant', 'pleased', 'pleasure', 'poetry', 'pointed', 'popular', 'portion', 'portrait', 'portray', 'position', 'positive', 'possible', 'possibly', 'poverty', 'powerful', 'practical', 'practice', 'precious', 'predict', 'pregnant', 'premium', 'prepare', 'presence', 'present', 'preserve', 'pressure', 'pretend', 'prevent', 'previous', 'primary', 'primary', 'prime', 'princess', 'principle', 'priority', 'prisoner', 'privacy', 'private', 'probably', 'problem', 'proceed', 'process', 'produce', 'product', 'profile', 'program', 'progress', 'project', 'promise', 'promote', 'prompt', 'property', 'proposal', 'propose', 'prospect', 'protect', 'protein', 'protest', 'protocol', 'proudly', 'provider', 'province', 'provision', 'publicly', 'publish', 'purchase', 'purpose', 'qualify', 'quality', 'quarter', 'question', 'quickly', 'radical', 'railway', 'rainbow', 'ranking', 'rapidly', 'readily', 'reading', 'reality', 'realize', 'reasoning', 'rebuild', 'receipt', 'receive', 'recent', 'recovery', 'recruit', 'reflect', 'refugee', 'refusal', 'regime', 'register', 'regular', 'regulate', 'reject', 'relation', 'relative', 'relevant', 'reliable', 'relieve', 'religion', 'reluctant', 'remaining', 'remember', 'remind', 'remote', 'removal', 'replace', 'reporter', 'republic', 'request', 'require', 'research', 'reserve', 'resident', 'resist', 'resolve', 'resource', 'respect', 'respond', 'response', 'restore', 'restrict', 'retail', 'retain', 'retire', 'retreat', 'retrieve', 'revenue', 'reverse', 'revision', 'revolution', 'romantic', 'routine', 'runner', 'russian', 'satisfy', 'scenario', 'schedule', 'scholarship', 'science', 'scratch', 'scrutiny', 'section', 'sector', 'secure', 'security', 'segment', 'seize', 'selection', 'senator', 'sensible', 'sensitive', 'sentence', 'separate', 'sequence', 'sergeant', 'series', 'seriously', 'servant', 'service', 'session', 'setting', 'settlement', 'several', 'severe', 'shelter', 'sheriff', 'shopping', 'shortage', 'shortly', 'shoulder', 'silence', 'similar', 'similarly', 'simple', 'singular', 'sister', 'situated', 'sixteen', 'slightly', 'smoking', 'so-called', 'society', 'soldier', 'solely', 'solid', 'solution', 'somehow', 'someone', 'somewhat', 'sophisticated', 'southern', 'sovereign', 'spanish', 'speaker', 'special', 'species', 'specific', 'spectrum', 'spending', 'spiritual', 'sponsor', 'squeeze', 'stability', 'stadium', 'standard', 'standing', 'starting', 'station', 'statistics', 'statute', 'sterling', 'stiff', 'storage', 'straight', 'strange', 'strategic', 'strategy', 'strength', 'stretch', 'strictly', 'striking', 'string', 'strip', 'stroke', 'strongly', 'struggle', 'student', 'studied', 'studying', 'subject', 'substance', 'substantial', 'succeed', 'success', 'successfully', 'sudden', 'suddenly', 'sufficient', 'suggest', 'suitable', 'summary', 'superior', 'support', 'suppose', 'suppress', 'supreme', 'surface', 'surgery', 'surplus', 'surprise', 'surround', 'survival', 'survive', 'survivor', 'suspect', 'suspend', 'sustain', 'sweeping', 'swimming', 'switch', 'symbol', 'syndrome', 'tactical', 'teacher', 'teaching', 'technical', 'technique', 'technology', 'teenage', 'telephone', 'television', 'temporary', 'tendency', 'terminal', 'terrible', 'territory', 'terrorist', 'testify', 'testing', 'theater', 'theatre', 'thinking', 'thirteen', 'thorough', 'thousand', 'threaten', 'through', 'throughout', 'thrust', 'thunder', 'ticket', 'tighten', 'together', 'tomorrow', 'tonight', 'totally', 'touch', 'tourism', 'tournament', 'towards', 'trading', 'tradition', 'traffic', 'tragedy', 'training', 'transaction', 'transfer', 'transform', 'transition', 'translate', 'transport', 'treasure', 'treasury', 'treaty', 'treatment', 'tremendous', 'triangle', 'tribunal', 'tribute', 'triumph', 'tropical', 'trouble', 'trusted', 'typical', 'ultimate', 'undergo', 'understand', 'undertake', 'unemployment', 'unfair', 'unfortunately', 'uniform', 'unique', 'universe', 'unknown', 'unlikely', 'unusual', 'upcoming', 'update', 'upgrade', 'uphold', 'upper', 'upset', 'urban', 'urgent', 'useful', 'utility', 'utterly', 'vacation', 'valid', 'valuable', 'variable', 'various', 'vehicle', 'venture', 'version', 'vertical', 'veteran', 'via', 'victim', 'victory', 'village', 'violate', 'violation', 'violence', 'violent', 'virtual', 'virtue', 'visible', 'vision', 'visitor', 'visual', 'vital', 'volume', 'voluntary', 'volunteer', 'wage', 'waiting', 'walking', 'warning', 'warrant', 'wealthy', 'wearing', 'weather', 'wedding', 'weekend', 'weekly', 'weigh', 'welcome', 'welfare', 'western', 'whatever', 'whenever', 'whereas', 'whereby', 'wherever', 'whether', 'whisper', 'widely', 'willing', 'window', 'winning', 'wisdom', 'withdraw', 'within', 'without', 'witness', 'wonder', 'wonderful', 'working', 'workshop', 'worried', 'worship', 'wounded', 'writing', 'written', 'wrongly', 'yellow', 'younger', 'yourself'
];

// DOM Elements
const lockIcon = document.getElementById('lockIcon');
const envelopeContainer = document.getElementById('envelopeContainer');
const envelope = document.querySelector('.envelope');
const envelopeFlap = document.getElementById('envelopeFlap');
const letter = document.getElementById('letter');
const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const modalOverlay = document.getElementById('modalOverlay');
const modalContainer = document.getElementById('modalContainer');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');
const heartsContainer = document.getElementById('heartsContainer');
const instructionText = document.getElementById('instructionText');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initEnvelope();
});

// Initialize Envelope
function initEnvelope() {
    lockIcon.addEventListener('click', () => {
        showChallengeModal();
    });

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    yesButton.addEventListener('click', handleYesClick);
    noButton.addEventListener('click', handleNoClick);
}

// Show Challenge Modal
function showChallengeModal() {
    currentModalType = 'challenge';
    const content = `
        <h2>Before You Open This... 💘</h2>
        <p>You will need to prove if you are worthy to open this envelope.</p>
        <p>I have the perfect task in mind to test you.</p>
        <p>I think you may be a bit familiar.</p>
        <button class="modal-button" onclick="startGame()">Start Test</button>
    `;
    modalContent.innerHTML = content;
    modalOverlay.classList.add('active');
}

// Show Modal
function showModal(content) {
    modalContent.innerHTML = content;
    modalOverlay.classList.add('active');
}

// Hide Modal
function hideModal() {
    modalOverlay.classList.remove('active');
}

// Close Modal
function closeModal() {
    // Stop timer if running
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    // If closing the game modal, unlock envelope
    if (currentModalType === 'game') {
        unlockEnvelope();
    } else {
        // Otherwise just hide modal
        hideModal();
    }

    currentModalType = null;
}

// Generate Random Letter (weighted for vowels)
function getRandomLetter() {
    const vowels = 'AEIOU';
    const consonants = 'BCDFGHJKLMNPQRSTVWXYZ';
    const isVowel = Math.random() < 0.4; // 40% chance of vowel
    if (isVowel) {
        return vowels[Math.floor(Math.random() * vowels.length)];
    } else {
        return consonants[Math.floor(Math.random() * consonants.length)];
    }
}

// Generate 4x4 Grid
function generateGrid() {
    const grid = [];
    for (let i = 0; i < 4; i++) {
        const row = [];
        for (let j = 0; j < 4; j++) {
            row.push(getRandomLetter());
        }
        grid.push(row);
    }
    return grid;
}

// Start Game
function startGame() {
    gameState = {
        score: 0,
        usedWords: [],
        timeRemaining: 60,
        currentWord: '',
        selectedCells: [],
        grid: generateGrid(),
        noClickCount: 0
    };

    renderGame();
    startTimer();
}

// Render Game
function renderGame() {
    currentModalType = 'game';
    let gridHTML = '';
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            gridHTML += `<div class="grid-cell" data-row="${i}" data-col="${j}">${gameState.grid[i][j]}</div>`;
        }
    }

    const content = `
        <div class="game-container">
            <h2>Word Hunt</h2>
            <div class="game-header">
                <div class="timer">Time: <span id="timerDisplay">${gameState.timeRemaining}s</span></div>
                <div class="score">Score: <span id="scoreDisplay">${gameState.score}</span></div>
            </div>
            <div class="game-grid" id="gameGrid">
                ${gridHTML}
            </div>
            <div class="current-word-display">
                <div class="current-word" id="currentWordDisplay">${gameState.currentWord || 'Select letters...'}</div>
            </div>
            <div class="game-actions">
                <button class="game-button submit-button" id="submitButton">Submit Word</button>
                <button class="game-button clear-button" id="clearButton">Clear</button>
            </div>
            <div class="used-words">
                <h3>Found Words:</h3>
                <div class="words-list" id="wordsList"></div>
            </div>
        </div>
    `;

    showModal(content);

    // Attach event listeners to grid cells
    const cells = document.querySelectorAll('.grid-cell');
    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const row = parseInt(cell.dataset.row);
            const col = parseInt(cell.dataset.col);
            selectCell(row, col);
        });
    });

    document.getElementById('submitButton').addEventListener('click', submitWord);
    document.getElementById('clearButton').addEventListener('click', clearSelection);
}

// Start Timer
function startTimer() {
    timerInterval = setInterval(() => {
        gameState.timeRemaining--;
        updateTimerDisplay();
        if (gameState.timeRemaining <= 0) {
            clearInterval(timerInterval);
            endGame();
        }
    }, 1000);
}

// Update Timer Display
function updateTimerDisplay() {
    const timerDisplay = document.getElementById('timerDisplay');
    if (timerDisplay) {
        timerDisplay.textContent = `${gameState.timeRemaining}s`;
    }
}

// Select Cell
function selectCell(row, col) {
    const cellIndex = gameState.selectedCells.findIndex(cell => cell.row === row && cell.col === col);

    // If cell is already selected, deselect it and all cells after it
    if (cellIndex !== -1) {
        gameState.selectedCells = gameState.selectedCells.slice(0, cellIndex);
        updateCurrentWord();
        updateCellHighlights();
        return;
    }

    // Check if cell is adjacent to the last selected cell
    if (gameState.selectedCells.length > 0) {
        const lastCell = gameState.selectedCells[gameState.selectedCells.length - 1];
        if (!isAdjacent(lastCell, { row, col })) {
            return; // Not adjacent, ignore click
        }
    }

    // Add cell to selection
    gameState.selectedCells.push({ row, col });
    updateCurrentWord();
    updateCellHighlights();
}

// Check if two cells are adjacent
function isAdjacent(cell1, cell2) {
    const rowDiff = Math.abs(cell1.row - cell2.row);
    const colDiff = Math.abs(cell1.col - cell2.col);
    return (rowDiff <= 1 && colDiff <= 1) && !(rowDiff === 0 && colDiff === 0);
}

// Update Current Word
function updateCurrentWord() {
    gameState.currentWord = gameState.selectedCells
        .map(cell => gameState.grid[cell.row][cell.col])
        .join('');

    const currentWordDisplay = document.getElementById('currentWordDisplay');
    if (currentWordDisplay) {
        currentWordDisplay.textContent = gameState.currentWord || 'Select letters...';
    }
}

// Update Cell Highlights
function updateCellHighlights() {
    const cells = document.querySelectorAll('.grid-cell');
    cells.forEach(cell => {
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        const isSelected = gameState.selectedCells.some(c => c.row === row && c.col === col);
        if (isSelected) {
            cell.classList.add('selected');
        } else {
            cell.classList.remove('selected');
        }
    });
}

// Submit Word
function submitWord() {
    const word = gameState.currentWord.toLowerCase();

    if (!word || word.length < 3) {
        alert('Words must be at least 3 letters long!');
        return;
    }

    if (gameState.usedWords.includes(word)) {
        alert('You already found that word!');
        return;
    }

    if (!dictionary.includes(word)) {
        alert('Not a valid word!');
        return;
    }

    // Valid word! Add to score
    const points = calculateScore(word.length);
    gameState.score += points;
    gameState.usedWords.push(word);

    // Update displays
    document.getElementById('scoreDisplay').textContent = gameState.score;
    updateWordsList();

    // Clear selection
    clearSelection();
}

// Calculate Score
function calculateScore(wordLength) {
    if (wordLength === 3) return 100;
    if (wordLength === 4) return 400;
    if (wordLength === 5) return 800;
    return 1400;
}

// Update Words List
function updateWordsList() {
    const wordsList = document.getElementById('wordsList');
    if (wordsList) {
        wordsList.innerHTML = gameState.usedWords
            .map(word => `<span class="word-tag">${word}</span>`)
            .join('');
    }
}

// Clear Selection
function clearSelection() {
    gameState.selectedCells = [];
    gameState.currentWord = '';
    updateCurrentWord();
    updateCellHighlights();
}

// End Game
function endGame() {
    clearInterval(timerInterval);
    currentModalType = 'endgame';

    const content = `
        <h2>Time's Up!</h2>
        <p>You found <strong>${gameState.usedWords.length}</strong> words and scored <strong>${gameState.score}</strong> points!</p>
        <p>You've proven yourself worthy... 💕</p>
        <button class="modal-button" onclick="unlockEnvelope()">Continue</button>
    `;

    showModal(content);
}

// Unlock Envelope
function unlockEnvelope() {
    hideModal();
    currentModalType = null;

    // Fade out lock
    lockIcon.classList.add('hidden');

    // Wait for lock to fade, then enable envelope click
    setTimeout(() => {
        envelope.classList.add('opened');
        envelope.addEventListener('click', openEnvelope);
    }, 1000);
}

// Open Envelope
function openEnvelope() {
    // Remove click listener
    envelope.removeEventListener('click', openEnvelope);
    envelope.style.cursor = 'default';

    // Hide instruction text
    instructionText.classList.remove('visible');

    // Open flap
    envelopeFlap.classList.add('open');

    // Start envelope drop after flap opens
    setTimeout(() => {
        envelope.classList.add('dropping');
    }, 1500);

    // Show letter coming up as envelope settles and falls
    setTimeout(() => {
        letter.classList.add('visible');
    }, 2000);

    // Enlarge letter after animation completes
    setTimeout(() => {
        letter.classList.add('enlarged');
    }, 3600);
}

// Handle No Button Click
function handleNoClick() {
    gameState.noClickCount++;

    // Calculate movement and scale (reduced for better centering)
    const moveAmount = gameState.noClickCount * 22; // pixels to move
    const scaleAmount = 1 + (gameState.noClickCount * 0.12); // grow Yes button (smaller final size)

    // Move Yes button right and scale up
    yesButton.style.transform = `translateX(${moveAmount}px) scale(${scaleAmount})`;
    yesButton.style.transition = 'transform 0.3s ease';

    // Move No button left
    noButton.style.transform = `translateX(-${moveAmount}px)`;
    noButton.style.transition = 'transform 0.3s ease';

    // After enough clicks, No button is covered
    if (gameState.noClickCount >= 5) {
        noButton.style.opacity = '0';
        noButton.style.pointerEvents = 'none';
        noButton.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    }
}

// Handle Yes Button Click
function handleYesClick() {
    celebrate();
}

// Celebration
function celebrate() {
    // Create falling hearts
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createHeart();
        }, i * 100);
    }

    // Show celebration modal
    setTimeout(() => {
        const content = `
            <h2>Yay! 🎉💕</h2>
            <p style="font-size: 24px; font-family: 'Dancing Script', cursive;">Thank god you said yes!</p>
            <p>Happy Valentine's Day beb! I can't wait to come see you again! I love you 💘</p>
        `;
        showModal(content);
    }, 1000);
}

// Create Heart
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '❤️';

    // Random size
    const size = Math.random() * 20 + 20;
    heart.style.fontSize = `${size}px`;

    // Random horizontal position
    heart.style.left = `${Math.random() * 100}%`;

    // Random drift and rotation
    heart.style.setProperty('--drift', `${(Math.random() - 0.5) * 200}px`);
    heart.style.setProperty('--rotation', `${Math.random() * 360}deg`);

    heartsContainer.appendChild(heart);

    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 5000);
}
