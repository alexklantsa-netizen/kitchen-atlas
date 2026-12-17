/* Kitchen Atlas: draws a small top-down plate illustration for each recipe from its name and ingredients. */
(function () {
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function f(n) { return Math.round(n * 10) / 10; }
  function G(x, y, a, s, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }
  var CX = 120, CY = 76;
  var BOWL = ['#2f6690', '#c1583b', '#e9e4d6', '#3f7d5c', '#d9a441', '#6a4c93'];

  var GL = {
    leaf: function (c) { return '<ellipse rx="9" ry="4.2" fill="' + (c || '#5aa545') + '"/><path d="M-8 0H8" stroke="rgba(255,255,255,.35)" stroke-width="1"/>'; },
    dot: function (c) { return '<circle r="3.2" fill="' + c + '"/>'; },
    slice: function (c) { return '<circle r="8" fill="' + (c || '#d9412b') + '"/><circle r="5.6" fill="rgba(255,255,255,.28)"/><path d="M0-5.6V5.6M-5.6 0H5.6" stroke="rgba(255,255,255,.4)" stroke-width="1"/>'; },
    coin: function () { return '<circle r="5.6" fill="#ee8a2c"/><circle r="1.8" fill="#f7b66a"/>'; },
    chunk: function (c) { return '<rect x="-6" y="-6" width="12" height="12" rx="3.5" fill="' + (c || '#ead27a') + '"/><rect x="-3.5" y="-3.5" width="4.5" height="3" rx="1.5" fill="rgba(255,255,255,.4)"/>'; },
    wedge: function () { return '<path d="M-10 0A10 10 0 0 0 10 0Z" fill="#f2d24b"/><path d="M-7 0A7 7 0 0 0 7 0Z" fill="#fbeb93"/>'; },
    egg: function () { return '<ellipse rx="13" ry="11" fill="#fffdf6" stroke="rgba(0,0,0,.1)"/><circle cx="1" r="5.2" fill="#f3b63a"/><circle cx="-.6" cy="-1.6" r="1.6" fill="#ffe08a"/>'; },
    shrimp: function (c) { return '<path d="M-12 6Q-14-8 0-9 12-9 11 2" fill="none" stroke="' + (c || '#f4a38c') + '" stroke-width="7" stroke-linecap="round"/><path d="M-11 3Q-12-6 0-7" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.6" stroke-linecap="round"/><path d="M11 2l7 3-1-8z" fill="#ef8d74"/>'; },
    sausage: function () { return '<rect x="-16" y="-5" width="32" height="10" rx="5" fill="#a9562f"/><rect x="-12" y="-3" width="20" height="2.4" rx="1.2" fill="rgba(255,255,255,.28)"/>'; },
    steak: function (c) { return '<path d="M-18-4Q-20-14-6-13 8-16 18-7 22 4 10 11-4 15-16 8-22 4-18-4Z" fill="' + (c || '#8f4b2e') + '"/><path d="M-8-6L6 6M0-9L12 3M-14 0L-2 10" stroke="rgba(0,0,0,.28)" stroke-width="2" stroke-linecap="round"/><path d="M-12-7Q-4-11 6-10" stroke="rgba(255,255,255,.3)" stroke-width="2" fill="none" stroke-linecap="round"/>'; },
    chicken: function () { return '<path d="M-14-2Q-16-14 0-13 12-12 14-2 15 8 2 11-12 12-14-2Z" fill="#d98e43"/><path d="M-8-6Q-2-10 6-8" stroke="rgba(255,255,255,.35)" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="12" y="-2.5" width="14" height="5" rx="2.5" fill="#f3e9d6"/><circle cx="27" cy="-3" r="3" fill="#f3e9d6"/><circle cx="27" cy="3" r="3" fill="#f3e9d6"/>'; },
    fillet: function (c) { return '<path d="M-22 0Q-22-10-8-10 8-12 20-6 24 0 20 6 8 11-8 10-22 9-22 0Z" fill="' + c + '"/><path d="M-14-4Q-2-8 12-3M-14 3Q-2-1 14 4" stroke="rgba(255,255,255,.38)" stroke-width="2" fill="none" stroke-linecap="round"/>'; },
    fish: function (c) { return '<path d="M-24 0Q-10-14 12-6 18-3 20 0 18 3 12 6-10 14-24 0Z" fill="' + c + '"/><path d="M20 0L32-9 32 9Z" fill="' + c + '" opacity=".85"/><path d="M0-9L6-14 10-8Z" fill="' + c + '" opacity=".85"/><circle cx="-14" cy="-2" r="1.8" fill="#223"/><path d="M-6-7Q0 0-6 8" stroke="rgba(255,255,255,.45)" stroke-width="1.6" fill="none"/>'; },
    mush: function () { return '<path d="M-8 1A8 7 0 0 1 8 1Z" fill="#b58a62"/><rect x="-2.5" y="1" width="5" height="6" rx="2" fill="#efe3d0"/>'; },
    toast: function (c) { return '<rect x="-14" y="-12" width="28" height="24" rx="8" fill="#e2b36b"/><rect x="-11" y="-9" width="22" height="18" rx="6" fill="' + (c || '#f3d79b') + '"/>'; },
    cube: function (c) { return '<rect x="-4" y="-4" width="8" height="8" rx="1.5" fill="' + c + '"/>'; },
    broccoli: function () { return '<circle cx="-3" cy="-2" r="5" fill="#4f9a45"/><circle cx="4" cy="-3" r="5" fill="#5aa84d"/><circle cy="3" r="5" fill="#4a8f41"/><rect x="-1.5" y="4" width="3" height="6" rx="1.5" fill="#9bc57a"/>'; },
    olive: function () { return '<circle r="3.4" fill="#3c3a2f"/><circle r="1" fill="#c9c27a"/>'; },
    avocado: function () { return '<path d="M0-10Q10-4 8 4 5 11 0 11-5 11-8 4-10-4 0-10Z" fill="#6fa14a"/><circle cy="3" r="3.6" fill="#8b5a2b"/>'; },
    crescent: function (c) { return '<path d="M-12 5Q-12-9 0-9 12-9 12 5Z" fill="' + (c || '#f6eed9') + '" stroke="rgba(0,0,0,.14)"/><path d="M-8 3L-6-1M-3 3L-2-2M2 3L2-2M7 3L6-1" stroke="rgba(0,0,0,.14)" stroke-width="1.2" stroke-linecap="round"/>'; },
    ball: function (c) { return '<circle r="7.5" fill="' + c + '"/><circle cx="-2.4" cy="-2.6" r="2.4" fill="rgba(255,255,255,.25)"/>'; },
    roll: function (c) { return '<rect x="-12" y="-6" width="24" height="12" rx="6" fill="' + c + '"/><path d="M-6-5Q-4 0-6 5M0-6Q2 0 0 6M6-5Q8 0 6 5" stroke="rgba(255,255,255,.3)" stroke-width="1.4" fill="none"/>'; },
    pita: function () { return '<path d="M-11 8L0-10 11 8Z" fill="#e9c98a" stroke="rgba(0,0,0,.1)" stroke-linejoin="round"/>'; },
    chip: function () { return '<path d="M-10 7L0-9 10 7Z" fill="#e4b955" stroke="rgba(0,0,0,.1)" stroke-linejoin="round"/>'; }
  };

  function build(r) {
    var rnd = rng(hash(r.n)), name = r.n.toLowerCase(), txt = name + ' ' + r.i.join(' ').toLowerCase();
    var has = function (re) { return re.test(txt); };
    var nm = function (re) { return re.test(name); };
    var pick = function (a) { return a[Math.floor(rnd() * a.length)]; };
    var around = function (n, rad, cx, cy, fn) { var s = ''; for (var i = 0; i < n; i++) { var a = rnd() * 6.283, d = Math.sqrt(rnd()) * rad; s += fn(cx + Math.cos(a) * d, cy + Math.sin(a) * d, rnd() * 360, i); } return s; };
    var ring = function (n, rad, cx, cy, off, fn) { var s = ''; for (var i = 0; i < n; i++) { var a = off + i * 6.283 / n; s += fn(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, a * 57.3, i); } return s; };
    var shadow = '<ellipse cx="124" cy="84" rx="60" ry="56" fill="rgba(0,0,0,.15)"/>';
    var plate = shadow + '<circle cx="' + CX + '" cy="' + CY + '" r="58" fill="#fbfaf6"/><circle cx="' + CX + '" cy="' + CY + '" r="58" fill="none" stroke="rgba(0,0,0,.1)"/><circle cx="' + CX + '" cy="' + CY + '" r="46" fill="#f1eee6" stroke="rgba(0,0,0,.06)"/>';
    var herbs = function (n, rad) { return around(n, rad, CX, CY, function (x, y, a) { return G(x, y, a, .6, GL.leaf(pick(['#5aa545', '#6db35a', '#3f8f4a']))); }); };
    var fried = nm(/fried|batter|tempura|chips|breaded|schnitzel|katsu|fritter|calamari|hamsi|cutlet|kotlet/);
    var fishColor = fried ? '#d9a247' : has(/salmon|lox|trout/) ? '#f08a6c' : has(/tuna/) ? '#c4554e' : has(/mackerel|sardine|herring|anchov|bass|bream|carp|perch/) ? '#8ea6b8' : '#efe2cf';
    var wholeFish = nm(/sardine|mackerel|trout|bass|bream|carp|anchov|hamsi|bangus|ikan|milkfish|whole|river fish/);
    var sauceColor = has(/tomato|passata|salsa|paprika|gochujang|berbere|ketchup|chilli/) ? '#cf4a2a' : has(/cream|milk|cheese|yogurt|mayonnaise/) ? '#f4ead2' : has(/soy|oyster sauce|hoisin|teriyaki|kecap/) ? '#6b3d22' : has(/pesto|basil|herb|spinach/) ? '#6a9a46' : has(/curry|turmeric/) ? '#e3a23a' : '#c98b4a';
    var body = '';

    /* what kind of dish */
    var kind = 'plate';
    if (nm(/shakshuka|menemen|lecso|huevos rancheros/)) kind = 'pan';
    else if (nm(/hummus|guacamole|labneh|pate|obatzda|zaalouk|salo with/)) kind = 'dip';
    else if (nm(/burger|sandwich|bagel|wrap|banh mi|croque|francesinha|fischbr|ekmek|sabich|burrito|sloppy/)) kind = 'bun';
    else if (nm(/toast|tartine|torrada|pan con tomate|smorrebrod|rarebit|bruschetta|ricotta toast|beans on/)) kind = 'toast';
    else if (nm(/taco|quesadilla|fajita|chilaquiles/)) kind = 'taco';
    else if (nm(/soup|borscht|stew|chowder|curry|goulash|pho |pho$|ramen|congee|jok |porridge|harira|bessara|tagine|jjigae|sinigang|kapusniak|kulish|cholent|feijoada|pozole|bigos|fabada|caldo|skink|kholodnyk|minestrone|gazpacho|rendang|massaman|moilee|\bwat\b|chupe|bouillabaisse|moqueca|paprikash|halaszle|solyanka|zurek|rosol|dal tadka|chana|korma|adobo|saganaki|bobo|samgyetang|lobio|fasolada|shiro|mercimek|chakhokhbili|satsivi|chakapuli|kedgeree|oatmeal|kasha|banosh|mamalyha|upma|polenta|goulash|tom yum|tom kha|kapusta|tushkovana|mushroom soup|gado|yogurt with|cinnamon porridge|baked oatmeal|vushka|waters|pea soup|kimchi|dongtae|fisherman|sambar|ackee|brown stew|kleftiko|rogan|tibs|doro|misir|masala|butter chicken|polenta/) && !nm(/pie|pasty|pancake/)) kind = 'soup';
    else if (nm(/spaghetti|pasta|noodle|udon|pad thai|mie goreng|japchae|dan dan|orecchiette|carbonara|vongole|cacio|spatzle|spaetzle|mac and cheese|pancit|guksu|bun cha|vermicelli|lasagne|gnocchi|kopytka|halushky|tteokbokki|bun ca/)) kind = 'pasta';
    else if (nm(/skewer|kebab|souvlaki|shish|mtsvadi|satay|tikka(?! masala)/)) kind = 'skewer';
    else if (nm(/varenyky|dumpling|pierogi|pelmeni|khinkali|manti|gyoza|wonton|zrazy|pyrizhky|pasteis|lumpia|spring roll/)) kind = nm(/zrazy|pyrizhky|pasteis|lumpia|spring roll/) ? 'ball' : 'dumpling';
    else if (nm(/meatball|tefteli|albondigas|falafel|pkhali|kibbeh|cutlet|kotlety|pozharsky|crab cakes|fish cakes|croquette|burgers|scotch|kofte|kefta|sisig|rouladen|holubtsi|cabbage rolls|stuffed|toltott|gemista|zrazy|fritters/)) kind = 'ball';
    else if (nm(/salad|tabbouleh|fattoush|ceviche|som tam|caprese|esquites|tiradito|goi ga|olivier|beetroot salad|fur coat|boquerones|gravlax|herring|matjes|greek yogurt|pkhali/)) kind = 'salad';
    else if (nm(/pizza|quiche|flammkuchen|pide|lahmacun|manakish|khachapuri|pajeon|okonomiyaki|bougatsa|gozleme|langos|pao de queijo|pie|pasty|msemen|paratha|dosa|scallion|blini|pancake|crepe|nalesniki|nalysnyky|syrnyky|deruny|pfannkuchen|omelette|frittata|tortilla espanola|tamagoyaki|jajecznica|scrambled|egg bhurji|gyeran|kai jeow|steamed egg|banh xeo|churros|bhurji|migas|tapioca|imeruli|upma|latke|waffle|french toast|pain perdu|lazy|bauernfr|pytt|pelmeni/)) kind = 'flat';
    else if (nm(/rice|paella|biryani|risotto|bibimbap|nasi|arroz|mujaddara|sayadieh|poha|onigiri|chirashi|oyakodon|gyudon|kimbap|com tam|couscous|buckwheat|grits|bobo|pilaf|ptitim|fried rice|khao|xoi|jerk|rice and peas|ejili/)) kind = 'rice';

    if (kind === 'soup') {
      var liq = has(/kefir/) ? '#e8a2b8' : has(/beetroot/) ? '#a8203f' : has(/tomato|passata/) && has(/cream|butter/) ? '#e4743a' : has(/coconut|cream|milk/) && has(/curry|turmeric|korma|massaman|paste/) ? '#efb45c' : has(/green curry|panang/) ? '#9cbc5b' : has(/coconut|cream|milk|oats|semolina|cornmeal|rice/) ? '#f3e6c4' : has(/tomato|passata|paprika|gochug|gochujang|berbere|salsa|tamarind/) ? '#d2502e' : has(/spinach|pea|kale|green/) ? '#86b25a' : has(/soy|mushroom|beef|oxtail|bone|brisket/) ? '#92603e' : has(/carrot|pumpkin|curry|turmeric/) ? '#e9962f' : has(/lentil|bean|chickpea/) ? '#c79a45' : '#e6c673';
      body = shadow + '<circle cx="120" cy="76" r="56" fill="' + pick(BOWL) + '"/><circle cx="120" cy="76" r="49" fill="rgba(255,255,255,.22)"/><circle cx="120" cy="76" r="45" fill="' + liq + '"/><circle cx="120" cy="76" r="45" fill="none" stroke="rgba(0,0,0,.16)" stroke-width="3"/><path d="M86 58A38 38 0 0 1 108 42" stroke="rgba(255,255,255,.32)" stroke-width="4" fill="none" stroke-linecap="round"/>';
      var chunks = [];
      if (has(/potato/)) chunks.push(function (x, y, a) { return G(x, y, a, .8, GL.chunk('#ead27a')); });
      if (has(/carrot|pumpkin/)) chunks.push(function (x, y, a) { return G(x, y, a, .8, GL.coin()); });
      if (has(/beef|pork|chicken|lamb|sausage|ribs|bacon|brisket|goat/)) chunks.push(function (x, y, a) { return G(x, y, a, .75, GL.chunk('#a2623f')); });
      if (has(/mushroom/)) chunks.push(function (x, y, a) { return G(x, y, a, .9, GL.mush()); });
      if (has(/prawn|shrimp/)) chunks.push(function (x, y, a) { return G(x, y, a, .7, GL.shrimp()); });
      if (has(/tofu/)) chunks.push(function (x, y, a) { return G(x, y, a, .7, GL.chunk('#f7efdd')); });
      if (has(/bean|lentil|pea\b|chickpea/)) chunks.push(function (x, y, a) { return G(x, y, a, 1, GL.dot(pick(['#8b5a2b', '#c79a45', '#7c6a3a']))); });
      if (has(/cabbage|leek|kale|spinach|celery/)) chunks.push(function (x, y, a) { return G(x, y, a, .9, GL.leaf('#7fb35a')); });
      if (has(/egg/) && !has(/noodle/)) chunks.push(function (x, y, a) { return G(x, y, a, .6, GL.egg()); });
      if (has(/fish|cod|haddock|salmon|mackerel/)) chunks.push(function (x, y, a) { return G(x, y, a, .6, GL.fillet('#f2e3d0')); });
      chunks.slice(0, 4).forEach(function (fn) { body += around(4, 32, CX, CY, fn); });
      if (has(/sour cream|yogurt|cream/) && !has(/coconut|milk/)) body += G(CX + (rnd() * 12 - 6), CY + (rnd() * 10 - 5), rnd() * 60, 1.2, '<path d="M-10 0a10 7 0 1 1 10 8" stroke="#fffaf0" stroke-width="4.5" fill="none" stroke-linecap="round"/>');
      body += herbs(6, 30);
    } else if (kind === 'pan') {
      body = shadow + '<rect x="160" y="70" width="64" height="12" rx="6" fill="#2b2f33"/><circle cx="120" cy="76" r="56" fill="#33383c"/><circle cx="120" cy="76" r="48" fill="#43494e"/><circle cx="120" cy="76" r="44" fill="#d2502e"/><circle cx="120" cy="76" r="44" fill="#f08a3c" opacity=".35"/>';
      body += around(8, 30, CX, CY, function (x, y, a) { return G(x, y, a, .8, GL.chunk('#b83a22')); });
      body += ring(has(/4 eggs/) ? 4 : 3, 20, CX, CY, rnd() * 6, function (x, y, a) { return G(x, y, a, 1.05, GL.egg()); });
      body += has(/feta/) ? around(4, 30, CX, CY, function (x, y) { return G(x, y, 0, .8, GL.cube('#fffdf0')); }) : '';
      body += herbs(5, 34);
    } else if (kind === 'pasta') {
      var col = has(/rice noodle|vermicelli|glass/) ? '#f1ecdf' : has(/udon|wheat|egg noodle|ramen/) ? '#ecd9a6' : has(/gnocchi|kopytka|halushky|potato/) ? '#efe3c2' : has(/rice cake|tteok/) ? '#fbf3e6' : '#f0d58a';
      body = plate;
      var sp = '';
      for (var k = 0; k < 2; k++) { var pts = 'M', ph = k * 1.6 + rnd() * 3; for (var t = 0; t < 26; t += .35) { var rr = 5 + t * 1.15 + Math.sin(t * 2 + k) * 1.2; pts += f(CX + Math.cos(t + ph) * rr * 1.0) + ' ' + f(CY + Math.sin(t + ph) * rr * .86) + (t < 25.6 ? 'L' : ''); } sp += '<path d="' + pts + '" stroke="' + (k ? 'rgba(0,0,0,.1)' : col) + '" stroke-width="' + (k ? 2 : 5) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
      if (nm(/gnocchi|kopytka|halushky|tteok/)) { sp = around(14, 30, CX, CY, function (x, y, a) { return G(x, y, a, 1, '<ellipse rx="7" ry="5" fill="' + col + '"/><path d="M-3-3L-3 3M0-3L0 3M3-3L3 3" stroke="rgba(0,0,0,.1)" stroke-width="1"/>'); }); }
      body += sp;
      body += '<circle cx="' + (CX + 2) + '" cy="' + (CY - 1) + '" r="12" fill="' + sauceColor + '" opacity=".95"/>' + around(4, 9, CX, CY, function (x, y, a) { return G(x, y, a, .55, GL.leaf('#4f9a45')); });
      if (has(/prawn|shrimp/)) body += ring(3, 22, CX, CY, rnd() * 6, function (x, y, a) { return G(x, y, a, .8, GL.shrimp()); });
      if (has(/egg/) && has(/carbonara|pad thai|mie/)) body += G(CX + 24, CY + 26, 0, .8, GL.egg());
      body += herbs(3, 40);
    } else if (kind === 'rice') {
      var rc = nm(/paella|jerk/) || has(/saffron/) ? '#e6b73c' : has(/biryani/) ? '#e5a94a' : nm(/buckwheat/) ? '#7b5a3c' : nm(/couscous|ptitim/) ? '#e9cf8b' : nm(/grits|bobo/) ? '#f5ead0' : nm(/fried rice|nasi|mujaddara/) ? '#d9b46a' : '#fffdf8';
      body = plate + '<ellipse cx="120" cy="78" rx="31" ry="25" fill="rgba(0,0,0,.08)"/><ellipse cx="120" cy="74" rx="31" ry="25" fill="' + rc + '" stroke="rgba(0,0,0,.08)"/>';
      body += around(16, 24, CX, CY - 2, function (x, y, a) { return G(x, y, a, 1, '<ellipse rx="3.2" ry="1.5" fill="rgba(0,0,0,.1)"/>'); });
      if (has(/prawn|shrimp|mussel|squid|clam/)) body += ring(3, 24, CX, CY - 2, rnd() * 6, function (x, y, a) { return G(x, y, a, .8, GL.shrimp()); });
      else if (has(/beef|pork|chicken|lamb|bacon/)) body += around(3, 14, CX, CY - 4, function (x, y, a) { return G(x, y, a, .75, GL.chunk('#a2623f')); });
      else if (has(/salmon|tuna|fish|mackerel/)) body += G(CX, CY - 6, rnd() * 30 - 15, .8, GL.fillet(fishColor));
      body += (has(/egg/) ? G(CX + 2, CY - 6, 0, .9, GL.egg()) : '') + (has(/pea|bean|spinach|pepper|green/) ? around(6, 20, CX, CY - 2, function (x, y, a) { return G(x, y, a, 1, GL.dot(pick(['#5aa545', '#d9412b', '#6db35a']))); }) : '') + (has(/nori/) ? G(CX + 30, CY + 24, 20, 1, '<rect x="-7" y="-9" width="14" height="18" rx="2" fill="#23352b"/>') : '') + herbs(4, 40);
    } else if (kind === 'flat') {
      body = plate;
      if (nm(/pizza|flammkuchen|lahmacun|manakish|pide|okonomiyaki|pajeon/)) {
        body += '<circle cx="120" cy="76" r="41" fill="#e3b06a"/><circle cx="120" cy="76" r="36" fill="' + (nm(/flammkuchen/) ? '#f6eed8' : nm(/manakish|pide/) ? '#d9b46a' : '#d4472d') + '"/>' + around(6, 28, CX, CY, function (x, y) { return G(x, y, 0, 1, '<circle r="6" fill="#fff0c2"/><circle cx="-1.5" cy="-1.5" r="2" fill="rgba(255,255,255,.5)"/>'); }) + around(4, 30, CX, CY, function (x, y, a) { return G(x, y, a, .7, GL.leaf('#3f8f4a')); }) + '<path d="M120 40V112M84 58L156 94M84 94L156 58" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/>';
      } else if (nm(/pancake|blini|crepe|nalesniki|nalysnyky|syrnyky|deruny|pfannkuchen|paratha|dosa|msemen|scallion|latke|churros|lazy|pain perdu|french toast|tapioca/)) {
        body += [0, 1, 2].map(function (i) { return '<ellipse cx="120" cy="' + (88 - i * 9) + '" rx="34" ry="14" fill="' + (i === 2 ? '#e9b868' : '#d9a14f') + '"/><ellipse cx="120" cy="' + (85 - i * 9) + '" rx="34" ry="13" fill="' + (i === 2 ? '#f0c77c' : '#e4ae5b') + '"/>'; }).join('') + '<rect x="110" y="58" width="12" height="8" rx="2" fill="#fff0a8"/><path d="M100 64Q98 80 108 80 108 70 124 68 140 66 138 72 142 80 134 80" fill="#b9651e" opacity=".9"/>' + around(3, 38, CX, CY, function (x, y) { return G(x, y, 0, .8, GL.dot(pick(['#8f2d56', '#c0392b']))); });
      } else if (nm(/omelette|frittata|tamagoyaki|jajecznica|scrambled|bhurji|gyeran|kai jeow|steamed egg|migas|menemen|tortilla espanola|bauernfr|pytt/)) {
        body += nm(/tortilla espanola|frittata|kai jeow/) ? '<circle cx="120" cy="76" r="38" fill="#f0c94a"/><circle cx="120" cy="76" r="38" fill="none" stroke="#d6a52f" stroke-width="3"/><path d="M120 76L156 62" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/>' : '<path d="M82 84Q82 46 120 46 158 46 158 84Z" fill="#f4cf4f"/><path d="M82 84Q120 98 158 84Q158 80 120 82 82 80 82 84Z" fill="#e7b934"/>';
        body += herbs(6, 28) + (has(/sausage|bacon|chorizo|kielbasa/) ? ring(3, 38, CX, CY, rnd() * 6, function (x, y, a) { return G(x, y, a, .6, GL.sausage()); }) : '');
      } else {
        body += '<circle cx="120" cy="76" r="40" fill="#dcae62"/><circle cx="120" cy="76" r="40" fill="none" stroke="#c0904a" stroke-width="3" stroke-dasharray="4 3"/><circle cx="120" cy="76" r="32" fill="#e9c27a"/>' + (nm(/khachapuri/) ? '<ellipse cx="120" cy="76" rx="26" ry="14" fill="#fff0c2"/><circle cx="120" cy="76" r="7" fill="#f3b63a"/>' : around(7, 26, CX, CY, function (x, y, a) { return G(x, y, a, .9, GL.dot(pick(['#c0904a', '#b5833e', '#f4e0a8']))); }));
        body += has(/spinach|leek|herb/) ? herbs(5, 26) : '';
        body += nm(/pie|quiche|pasty/) ? '<path d="M120 36V116M82 56L158 96M82 96L158 56" stroke="rgba(120,80,30,.35)" stroke-width="1.4"/>' : '';
      }
    } else if (kind === 'bun') {
      body = plate;
      var fill = has(/chicken/) ? '#d9a35a' : has(/tuna|salmon|fish|herring/) ? '#f08a6c' : has(/beef|pork|ham|sausage|steak|bacon/) ? '#7b4026' : has(/egg|cheese/) ? '#f3d052' : '#6fa14a';
      body += '<ellipse cx="120" cy="104" rx="34" ry="5" fill="rgba(0,0,0,.12)"/><path d="M88 92Q88 99 96 99H144Q152 99 152 92Z" fill="#d9993f"/><path d="M86 90Q100 85 120 90 140 95 154 90 154 86 120 86 86 86 86 90Z" fill="#6fa14a"/><rect x="90" y="80" width="60" height="9" rx="4" fill="' + fill + '"/><path d="M92 79H148L140 73H100Z" fill="#f3d052"/><rect x="95" y="71" width="50" height="4" rx="2" fill="#d9412b"/><path d="M86 70Q86 44 120 44 154 44 154 70Z" fill="#e1a24c"/><path d="M96 56Q104 48 116 47" stroke="rgba(255,255,255,.35)" stroke-width="3" fill="none" stroke-linecap="round"/>' + [[105, 56], [118, 52], [132, 57], [124, 63], [110, 64]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.2" ry="1.2" fill="#fbeccb" transform="rotate(' + Math.round(rnd() * 90) + ' ' + p[0] + ' ' + p[1] + ')"/>'; }).join('');
      if (nm(/burger/)) body += [0, 1, 2].map(function (i) { return G(168 + i * 6, 100 - i * 14, 70 + i * 10, 1, '<rect x="-14" y="-2" width="28" height="4" rx="2" fill="#f0c647"/>'); }).join('');
    } else if (kind === 'toast') {
      var top = has(/avocado/) ? '#7cae52' : has(/salmon|lox|herring/) ? '#f08a6c' : has(/tomato/) ? '#d9412b' : has(/cheese|ricotta|labneh|rarebit|goat/) ? '#fbe9a8' : has(/honey|jam|fig/) ? '#d49a3a' : has(/bean/) ? '#c4552b' : '#f3d79b';
      body = plate + G(104, 70, -14, 1.5, GL.toast(top)) + G(140, 86, 12, 1.5, GL.toast(top)) + (has(/egg/) ? G(110, 70, 0, 1, GL.egg()) : around(3, 10, 104, 70, function (x, y, a) { return G(x, y, a, .8, GL.slice('#d9412b')); })) + herbs(5, 40) + (has(/lemon/) ? G(CX + 38, CY - 20, 20, 1, GL.wedge()) : '');
    } else if (kind === 'taco') {
      body = plate + [[-26, 6], [4, -10], [30, 14]].map(function (p, i) { return G(CX + p[0], CY + p[1], i * 18 - 10, 1.5, '<path d="M-14 4A14 14 0 0 1 14 4Z" fill="#e6bf7a" stroke="rgba(0,0,0,.12)"/>' + '<path d="M-12 1Q-6-8 0-3 6-9 12 1" fill="#5aa545"/><circle cx="-4" cy="-1" r="2.4" fill="' + (has(/pork|beef|chicken/) ? '#8f4b2e' : has(/fish|cod/) ? '#f2e3d0' : '#7b4a2a') + '"/><circle cx="4" cy="-1" r="2.2" fill="#d9412b"/>'); }).join('') + G(CX + 40, CY - 30, 0, 1, GL.wedge()) + herbs(4, 40);
    } else if (kind === 'dumpling') {
      body = plate + ring(7, 30, CX, CY, rnd() * 6, function (x, y, a) { return G(x, y, a + 90, 1.25, GL.crescent(nm(/khinkali|manti|pelmeni/) ? '#f1e6cf' : '#f6eed9')); }) + '<circle cx="120" cy="76" r="11" fill="#fffaf0" stroke="rgba(0,0,0,.1)"/>' + around(4, 6, CX, CY, function (x, y, a) { return G(x, y, a, .5, GL.leaf('#3f8f4a')); });
    } else if (kind === 'ball') {
      var bc = nm(/falafel|pkhali|fritters/) ? '#8aa14a' : nm(/crab|fish|cutlet|kotlety|pozharsky|zrazy|pyrizhky|pasteis|lumpia|scotch|croquette/) ? '#d8a247' : '#8e4d2f';
      body = plate + (has(/tomato|passata/) ? '<circle cx="120" cy="76" r="40" fill="#cf4a2a" opacity=".92"/>' : '');
      body += nm(/holubtsi|cabbage rolls|rouladen|gemista|stuffed|toltott|lumpia|pyrizhky/) ? ring(5, 28, CX, CY, rnd() * 6, function (x, y, a) { return G(x, y, a + 90, 1, GL.roll(nm(/rouladen|gemista|stuffed|toltott/) ? '#b66a3d' : '#a8b86a')); }) + G(CX, CY, 20, 1, GL.roll('#a8b86a')) : ring(6, 27, CX, CY, rnd() * 6, function (x, y) { return G(x, y, 0, 1.15, GL.ball(bc)); }) + G(CX, CY, 0, 1.15, GL.ball(bc));
      body += herbs(5, 40);
    } else if (kind === 'skewer') {
      body = plate + [-14, 8, 28].map(function (dy) { return '<path d="M82 ' + (CY + dy - 14) + 'L160 ' + (CY + dy - 10) + '" stroke="#c9a46c" stroke-width="2.4" stroke-linecap="round"/>' + [0, 1, 2, 3].map(function (i) { return G(94 + i * 16, CY + dy - 13 + i, 0, 1, GL.chunk(i % 2 ? '#d9412b' : has(/chicken|shish/) ? '#e7b169' : has(/lamb|adana|kofte/) ? '#8f4b2e' : '#b0623e')); }).join(''); }).join('') + G(CX + 38, CY + 34, 10, 1, GL.wedge()) + herbs(4, 40);
    } else if (kind === 'salad') {
      body = plate + around(13, 34, CX, CY, function (x, y, a) { return G(x, y, a, 1.1, GL.leaf(pick(['#5aa545', '#6db35a', '#8cc063', '#3f8f4a']))); }) + around(has(/tomato/) ? 4 : 1, 30, CX, CY, function (x, y) { return G(x, y, 0, 1, GL.slice('#d9412b')); }) + (has(/olive/) ? around(4, 32, CX, CY, function (x, y) { return G(x, y, 0, 1, GL.olive()); }) : '') + (has(/cucumber/) ? around(3, 32, CX, CY, function (x, y) { return G(x, y, 0, .9, GL.slice('#8cc063')); }) : '') + (has(/feta|cheese|mozzarella/) ? around(4, 30, CX, CY, function (x, y, a) { return G(x, y, a, .9, GL.cube('#fffdf0')); }) : '') + (has(/egg/) ? around(2, 22, CX, CY, function (x, y) { return G(x, y, 0, .8, GL.egg()); }) : '') + (has(/herring|salmon|tuna|prawn|fish|anchov|sardine/) ? G(CX, CY, rnd() * 40 - 20, .9, GL.fillet(fishColor)) : '') + (has(/beet/) ? around(6, 30, CX, CY, function (x, y) { return G(x, y, 0, .9, GL.dot('#a8203f')); }) : '');
    } else if (kind === 'dip') {
      var dc = nm(/hummus/) ? '#e8cf9a' : nm(/guacamole/) ? '#8dbb5a' : nm(/zaalouk/) ? '#b4552f' : nm(/pate/) ? '#c79a7d' : nm(/salo/) ? '#fbf1e0' : '#fbf8ee';
      body = plate + '<circle cx="120" cy="76" r="25" fill="' + pick(BOWL) + '"/><circle cx="120" cy="76" r="21" fill="rgba(255,255,255,.2)"/><circle cx="120" cy="76" r="18" fill="' + dc + '"/><path d="M108 74Q120 66 132 74" stroke="rgba(0,0,0,.14)" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="120" cy="76" r="5" fill="#d9a23a" opacity=".6"/>' + ring(6, 40, CX, CY, rnd() * 6, function (x, y, a) { return G(x, y, a + 90, .95, nm(/guacamole/) ? GL.chip() : nm(/salo/) ? GL.toast() : GL.pita()); }) + herbs(3, 14);
    } else {
      body = plate;
      var prot = '', cat = r.k;
      if (cat === 'fish') prot = G(106, 74, rnd() * 30 - 15, 1.35, wholeFish ? GL.fish(fishColor) : GL.fillet(fishColor));
      else if (cat === 'seafood' || has(/prawn|shrimp/)) prot = ring(3, 12, 106, 76, rnd() * 6, function (x, y, a) { return G(x, y, a, 1.15, GL.shrimp()); });
      else if (cat === 'chicken') prot = G(100, 62, -20, 1.1, GL.chicken()) + G(104, 88, 15, 1.1, GL.chicken());
      else if (has(/sausage|bratwurst|bangers|kielbasa|currywurst/) && cat === 'pork') prot = G(104, 62, -8, 1.1, GL.sausage()) + G(108, 82, 6, 1.1, GL.sausage());
      else if (cat === 'beef' || cat === 'pork' || cat === 'lamb' || cat === 'meat') prot = G(106, 74, rnd() * 30 - 15, 1.45, GL.steak(cat === 'pork' ? '#c98b64' : cat === 'lamb' ? '#7a3f2a' : '#8f4b2e'));
      else if (cat === 'egg') prot = G(102, 64, 0, 1.3, GL.egg()) + G(112, 90, 0, 1.3, GL.egg());
      else prot = G(104, 70, -10, 1, GL.broccoli()) + G(94, 88, 0, 1.1, GL.avocado()) + G(112, 90, 0, 1.2, GL.coin());
      body += prot;
      var sides = '';
      if (nm(/chips|fries/)) sides += [0, 1, 2, 3, 4].map(function (i) { return G(146 + i * 3, 56 + i * 9, 70 + i * 6, 1, '<rect x="-13" y="-2" width="26" height="4.2" rx="2" fill="#f0c647"/>'); }).join('');
      if (has(/potato/)) sides += around(4, 11, 150, 64, function (x, y, a) { return G(x, y, a, 1.1, GL.chunk('#ead27a')); });
      if (has(/rice/) && !has(/rice vinegar|rice wine/)) sides += '<ellipse cx="148" cy="92" rx="14" ry="11" fill="#fffdf8" stroke="rgba(0,0,0,.1)"/>';
      if (has(/tomato/)) sides += G(142, 100, 0, 1, GL.slice('#d9412b')) + G(154, 88, 0, .9, GL.slice('#e0533a'));
      if (has(/carrot/)) sides += G(150, 50, 0, 1, GL.coin());
      if (has(/mushroom/)) sides += G(134, 48, 0, 1, GL.mush());
      if (has(/lemon|lime/)) sides += G(CX + 34, CY + 34, 25, 1, GL.wedge());
      if (has(/bread|toast|bun|pita|flatbread|tortilla/)) sides += G(86, 108, -20, .8, GL.toast());
      sides += around(has(/lettuce|spinach|cabbage|kale|herb|parsley|dill|coriander|basil|pak choi|leek|broccoli|beans|cucumber|courgette|pepper/) ? 7 : 3, 38, CX + 6, CY + 2, function (x, y, a) { return G(x, y, a, .9, GL.leaf(pick(['#5aa545', '#6db35a', '#3f8f4a']))); });
      body += sides;
    }
    return '<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true">' + body + '</svg>';
  }

  var cache = {};
  window.KAArt = function (r) { return cache[r.id] || (cache[r.id] = build(r)); };
})();
