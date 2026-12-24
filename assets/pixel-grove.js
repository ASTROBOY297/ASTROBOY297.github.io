/* Pixel Grove (CC0 1.0, https://goemon-labs.github.io/pixel-grove/) 16bit sprites: rocket / astronaut / slotmachine / coin.
   クレジット不要・商用利用可。素材は自サイト内に置き、外部依存なし。12fpsアニメーション。 */
(function () {
  var sprites = {};
  sprites.rocket = (() => {
  // 打ち上げロケット　12fps・32コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 74;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", S: "#8893b6",
    A: "#acbfe0", C: "#daeaff", W: "#fffefd", M: "#7e1933",
    R: "#f43c49", P: "#ff8980", G: "#ffbf2f", Y: "#fff28a",
    a: "#202e63", b: "#2a56ae", c: "#258ee8", d: "#64ceff",
    o: "#ff6b22"
  };

  const hull = { x: -2, y: -1, rows: [
    ".............................................KKKKKKKKK.",
    "......................................KKKKKKKKKKKKKKKKK",
    "...................................KKKKKKKKKKKRRRRRRMKK",
    ".................................KKKKKKRRRRRRRRRRRRRMKK",
    "...............................KKKKKBRRRRRRRRPPPPRRRMKK",
    ".............................KKKKKBRRRRRPWWPPPPPPRRMMKK",
    "...........................KKKKKBRRRRPWWWPPPPPRRRRRMMKK",
    ".........................KKKKKBMMMRRRPPPPRRRRRRRRRRMMKK",
    "........................KKKKBBCCMMMMRRRRRRRRRRRRRRRMMKK",
    ".......................KKKBBBCCWWMMMMMRRRRRRRRRRRRRMMKK",
    "......................KKKBBACWWWWWWMMMMMRRRRRRRRRRRMKKK",
    ".....................KKKBBAWWWWWWWWWMMMMMMRRRRRRRRMMKK.",
    ".............KKKKKKKKKKBBWWWWWWWWWWWWMMMMMMRRRRRRRMMKK.",
    "...........KKKKKKKKKKKBBWWWWWWWWWWWWWWWMMMMMRRRRRRMMKK.",
    ".........KKKKKMMMMMMMBBWWWWWWWWWWWWWWWCCMMMMMRRRRRMMKK.",
    "........KKKKMMMPPPRRBBWWWWWSSSSSBWWWWCCCCMMMMRRRRRMMKK.",
    "......KKKKMMMPPPPPRBBCWWWSSCCCSSSSBWCCCCCCCMMMRRRMMMKK.",
    "....KKKKKMMPPPPPRRBBCWWWSCCCbbbbbSSBCCCCCCCCMMMRRMMKKK.",
    "...KKKKMRPPPPPRRRBBCWWWSSCcdddcccbSSBCCCCCCCMMMMRMMKK..",
    "..KKKMRPPPPPRRRRBBCWWWWSCcdWdddcccbSBBCCCCCCCMMMMMKKK..",
    "..KKMRRPPPRRRRRBBAWWWWWSSdWWWWddccbbBBCCCCCCAMMMMMKK...",
    ".KKKMRRRRRRRRRRBAWWWWWSScWWWWWdccccbSBCCCCCCAAMMMKKK...",
    ".KKMRRRRRRRRRRBBCWWWWWDSccWWWdcccccbaBDCCCCAAAMMMKK....",
    "KKKRRRRRRRRRRMBAWWWWWWDScccWcccccccbaBDCCCAAABBMKKK....",
    "KKMMMMMMMMMMMBBWWWWWWWDSacccccccccbbaBDCAAAAABBBKK.....",
    "KKMMMMMMMMMMMBWWWWWWWWWBScccccccccbaBBCAAAAABBBKKK.....",
    "KKKKKKKKKKKKBBCWWWWWWWWDBacccccccbaaBDAAAAABBBBKK......",
    ".KKKKKKKKKKKBCCCWWWWWWWDDBaaMbbbbaaBDDAAAAABBBKKK......",
    "..........KKKBCCWWWWWWWWDDMRMaaaaaBDDAAAAABBBBKK.......",
    "...........KKKBACWWWWWWWCRRRMaaaBDDDAAAAABBBBKKK.......",
    "...........KKKDBAAWWWCCRRRRMMDDDDDDAAAAABBBBKKK........",
    "..........KKKDSSBBACCRRPPRRMCDDDAAAAAAABBBBKKK.........",
    ".........KKKDSSSSBBARRPPPRMMCCCAAAAAAABBBBKKK..........",
    ".........KKDSSSSSBBMRPPPRRMMCCAAAAAAABBBBMKK...........",
    ".........KKKDSSSBBBRPPPRRMMMAAAAAAAABBBBMMKK...........",
    "..........KKKDSBBBMPPPRRRMMAAAAAAABBBBBRMMKK...........",
    "...........KKKDBBSPPPRRRMMAAAAAAABBBBBRRMMKK...........",
    "............KKKDSMPPRRRRMMAAAAAABBBBBRRRMMKK...........",
    ".............KKKDRRRRRMMMBAAAAABBBBBRRRRMMKK...........",
    "..............KKMRRRMMMMBBBAAABBBBBRRRRRMMKK...........",
    ".............KKKRRMMMMMSDBBBABBBBRRRRRRRMMKK...........",
    ".............KKMMMMDSSSDKKBBBBBMMRRRRRRRMKKK...........",
    ".............KKKKKKKDSDKKKKBBKKMMRRRRRRMMKK............",
    "..............KKKKKKKDKKKKKKKKKMRRRRRRRMKKK............",
    "...................KKKKK..KKKKKMRRRRRRMMKK.............",
    "....................KKK.....KKKMRRRRRRMKKK.............",
    "............................KKMMRRRRRMMKK..............",
    "............................KKMMRRRRMMKKK..............",
    "............................KKMMRRRMMMKK...............",
    "............................KKMMRMMMMKKK...............",
    "............................KKMMMMMMKKK................",
    "............................KKMMMMKKKK.................",
    "............................KKMMKKKKK..................",
    "............................KKKKKKK....................",
    ".............................KKKK......................"
  ] };

  const flame = { x: 0, y: 30, rows: [
    "...........K...........",
    "..........KMK..........",
    "........KKMoYK.........",
    ".......KMMoGYYK........",
    "......KMoooGYWWK.......",
    ".....KMoooGYYWWWK......",
    "...KKMooooGYYYWWWK.....",
    "..KMoooooGGYYYYWWoK....",
    ".KMooooooGGYYYYYYYoK...",
    "KMMMKMMMoGYYYYYYGGGoK..",
    ".KKKMMMooGYYGGGGGoMMMK.",
    "...KMMMoGGGGGoooMMMMMMK",
    "...KMMMoGGooooMMMMMMMK.",
    "...KMMooGoooMMMMMMMKK..",
    "..KMMMooooMKKMMMMMK....",
    "..KMMoooMMK.KMMMKK.....",
    "..KMMoMMKK..KMKK.......",
    "..KMMMKK.....K.........",
    ".KMMMK.................",
    ".KMKK..................",
    "..K...................."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 12, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 32;
    const thrust = Math.sin(t * Math.PI / 32) ** 2;
    const x = Math.round(3 * thrust);
    const trail = Math.round(6 * thrust) + (t % 4 === 1 ? 1 : 0);
    for (let j = 0; j < flame.rows.length + trail; j++) {
      for (let i = -trail; i < flame.rows[0].length; i++) {
        const depth = Math.max(0, (flame.y + j - flame.x - i - 20) / 2);
        const inset = Math.round(depth * trail / (13 + trail));
        const row = flame.rows[j - inset];
        const color = row && row[i + inset];
        if (color) dot(flame.x + i + x, flame.y + j - x, color);
      }
    }
    paint(hull, x, -x);
    return canvas;
  };
})();;
  sprites.astronaut = (() => {
  // 月面の飛行士　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 76;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", B: "#59587b", S: "#8893b6", A: "#acbfe0",
    C: "#daeaff", W: "#fffefd", E: "#bf1c39", R: "#f43c49",
    H: "#733828", O: "#ca7026", T: "#ea9647", G: "#ffbf2f",
    Y: "#fff28a", F: "#fff2ce", X: "#3bd7bf", a: "#202e63",
    b: "#2a56ae", c: "#258ee8", d: "#64ceff"
  };

  const suit = { x: -2, y: 18, rows: [
    "....KKKKKKKKKK...................................",
    "...KKKKKKKKKKKK..................................",
    "..KKKSSSSSSSSKKK.................................",
    ".KKKSCCCCCCCCSKKK................................",
    "KKKSAAAAAAAAASSKKK....KKKKKKKKKKKKKK.............",
    "KKBAAAAAAAAAAASBKKKKKKKKKKKKKKKKKKKKK............",
    "KKBAAAAAAAAAAASBKKKKKKKBBBBBBBBBBBBKKKK..........",
    "KKBEEEEEAABBBBBBBBBBBBBBBBBBBBBBBBBBKKKK.........",
    "KKBEEEEEAABBBBBBBBBBBBBBBBBBBBBBBBBBBBKKK........",
    "KKBEEEEEAABBBBBBBAAAAAAAAAAAAAAAAABBBBBKKKK......",
    "KKBEEEEEAABBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKKKK.....",
    "KKBEEEEEABBSSSBBBBBBBBBBBBBBBBBBBBBBBBBBBBKKK....",
    "KKBAAAAAABSWWWBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKKKK..",
    "KKBAAAAAASAAAASSCCCCCCCCCCCCCCCCCCCCAABBBBBBKKKK.",
    "KKBAAAAASAAAAAASSCCCCCCaaaaaaaaaaaCCCASBBBBBBBKKK",
    "KKBAAAABAAAAAAAASBCCCCadddddccccccaCCASBBBBBBBBKK",
    "KKBAAAABRRRRRRRRRBCCCBbYYYYYbRRRbbaBCASBBBBBBBBKK",
    "KKBAAAABRRRRRRRRRBCCCBbYYYYYbRRRbbaBCASBBBBBBBKKK",
    "KKBRRRRBRRRRRRRRRBCCCBbbbbbbbbbbbbaBCASBBBBBBBKK.",
    "KKBRRRRBAAAAAAAASBCCCBaXXXXXXXXXXaaBCASBBBBBBKKK.",
    "KKBRRRRBSAAAAAASSBCCCCBaaaaaaaaaaaBSSSSBBBBBBKK..",
    "KKBAAAAABSAAAASSBSSSSSCBBBBBBBBBBBWCCCCSBBBBKKK..",
    "KKBSAAAAABSAASSBWWWWCCSCCCCCCBAAAAAAAAASBBBBKK...",
    "KKKBSAAAAABSSSBAAAAAAASBCCCCCBAAAAAAAAASBKKKKK...",
    ".KKKBSSSSSSBBBBAAAAAAASBCCCCCBARRRRRRRRRBKKKK....",
    "..KKKBBBBBBBBBBAAAAAAASBAAAAABARRRRRRRRRBKK......",
    "...KKKKKKKKKBBBAAAAAAASBSSSSSBAAAAAAAAASBKK......",
    "....KKKKKKKKKBBRRRRRRRRBBBBBBBAAAAAAAAASBKK......",
    "...........KKBBRRRRRRRRBKKKKKBAAAAAAAAASBKK......",
    "...........KKKBAAAAAAASBKKKKKBSAAAAAAASSBKKK.....",
    "............KKBAAAAAAASBKK.KKBBBBBBBBBBBBBKK.....",
    "...........KKKBAAAAAAASBKKKKKBBBBBBBBBBBBBKK.....",
    "...........KKBBBBBBBBBBBBKKKKBBBBBBBBBBBBBKK.....",
    "...........KKBBBBBBBBBBBBKKKKKKKKKKKKKKKKKKK.....",
    "...........KKBBBBBBBBBBBBKK.KKKKKKKKKKKKKKK......",
    "...........KKKKKKKKKKKKKKKK......................",
    "............KKKKKKKKKKKKKK......................."
  ] };

  const helmet = { x: 2, y: -2, rows: [
    ".................KKKKKKKKK.................",
    ".............KKKKKKKKKKKKKKKKK.............",
    "..........KKKKKKKKSWWWWWSKKKKKKK...........",
    "........KKKKKKAWWWWWWWWWWWWWSKKKKK.........",
    ".......KKKKAAWWWWWWWWWWWWWWWWWSKKKK........",
    "......KKKAAAWWWWWWWWWWWWBBBBBWWSSKKK.......",
    ".....KKKAAWWWWWWWWWWBBBBBKKKKKBBBSKKK......",
    "....KKKAAWWWWWWWWWBBBKKKKGGYYYOKKKBKKK.....",
    "...KKKAACWWWWWWWWBBBKGGGGYYYYYYYYGKBKKK....",
    "...KKAAAWWWWWWWWBBKKGGGYYWWWWYYYYYYOKKKK...",
    "..KKKAAWWWWWWWWBBKKGGYYYFWWWWYYYYYGGOKKKK..",
    "..KKAAAWWWWWWWBBKKGGYYYFFFYYYYYYGGGGGOKKK..",
    "..KKAAAWWWWWWWBBKGGGYYFFFYYYYYYGGGGGGGOKKK.",
    ".KKKAAAAWWWWWBBKKGGYYFFFYYYYYGGGGGGGGGOHKK.",
    "KKKAWWWWAWWWWBBKKGGYFFFYYYYYGGGGGGGGGGOOKKK",
    "KKBCCCCCABWWBBKKHOYYFFYYYYGGGGGGGGGGGOOOHKK",
    "KKBCRRRRABWWBBKKHOOYYYYYYGGGGGGGGGGGOOOOHKK",
    "KKBCRRRRABWWBBKKHHOOGYYGGGGGGGGGGGGOOOOHHKK",
    "KKBCRRRRABWWBBKKHHOOOGGGGGGGGGGGGGOOOOOHHKK",
    "KKBCRRRRABWWBBKKHHHOOOOOOGGGGGOOOOOOOOHHHKK",
    "KKBCRRRRABWWWBBKKHHHOOOOOOOOOOOOOOOOOHHHKKK",
    "KKBCRRRRABWWWBBKKHHHHOOOOOOOOOOOOOOTTHHHKK.",
    "KKBACCCAABWWWWBBKKHHHHHOOOOOOOOOOTTTTHHKKK.",
    "KKKBAAAABWWWWWBBKKKHHHHHHHOOOOOTTTTTHHKKK..",
    ".KKKBBBBSSWWWWWBBKKKHHHHHHHHHTTTTTHHHKKKK..",
    "..KKKKBBSSSSWWWWBBKKKHHHHHHHHTTTHHHHKKKK...",
    "...KKKKBBSSSSWWWWBBBKKKHHHHHHHHHHHKBKKK....",
    ".....KKKBBSSSSSWWWBBBKKKKKHHHHHKKKBKKK.....",
    "......KKKBBBSSSSSSSWBBBBBKKKKKBBBBKKK......",
    ".......KKKBBBBSSSSSSSSSSBBBBBBBBBKKK.......",
    "........KKKKBBBBBBSSSSSSSBBBBBBKKKK........",
    ".........KKKKKBBBBBBBBBBBBBBBKKKKK.........",
    "...........KKKKKKKBBBBBBBKKKKKKK...........",
    ".............KKKKKKKKKKKKKKKKK.............",
    ".................KKKKKKKKK................."
  ] };

  const hand = { x: 35, y: 17, rows: [
    ".......KKKKKK....",
    "......KKKKKKKK...",
    ".....KKKSWWSKKK..",
    "....KKKWSWWSWKKK.",
    "...KKKWWSWWSWWKKK",
    "..KKKAWWSWWSWWAKK",
    ".KKKCCWWSWWSWWAKK",
    "KKKCCCCWWWWWWWAKK",
    "KKCCCCCCWWWWWAAKK",
    "KKCCCCCCWWWWAAAKK",
    "KKKCCCCAAAAAAAKKK",
    ".KKKCCKAAAAAAKKK.",
    ".KKKKKSSAAAAKKK..",
    ".KKEEEEEEEEEEKK..",
    ".KKEEEEEEEEEEKK..",
    ".KKEEEEEEEEEEKK..",
    ".KKBAAAAAAASBKK..",
    ".KKBAAAAAAASBKK..",
    ".KKBSAAAAASSBKK..",
    ".KKKBSAAASSBKKK..",
    "..KKKBSSSSBKKK...",
    "...KKKBBBBKKK....",
    "....KKKKKKKK.....",
    ".....KKKKKK......"
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 12, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const bob = Math.round(2 * Math.sin(t * Math.PI / 24));
    paint(suit, 0, bob);
    paint(helmet, 0, bob);
    const wave = 0.31 * Math.sin(t * Math.PI / 6) * Math.max(0, Math.sin(t * Math.PI / 24));
    tilt(hand, 41, 36, 0.15 + wave, 0, bob);
    return canvas;
  };
})();;
  sprites.slotmachine = (() => {
  // 絵合わせスロット　12fps・64コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 76;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", S: "#8893b6",
    A: "#acbfe0", W: "#fffefd", M: "#7e1933", E: "#bf1c39",
    R: "#f43c49", P: "#ff8980", H: "#733828", O: "#ca7026",
    G: "#ffbf2f", Y: "#fff28a", I: "#ffdf9e", F: "#fff2ce",
    V: "#154336", N: "#237942", U: "#4db349", f: "#49266a",
    g: "#7241b1", h: "#9c6cfa", i: "#cbb7ff"
  };

  const caseRed = { x: -2, y: -1, rows: [
    "..............KKKKKKKKKKKKKKKKKKKKKKK...................",
    ".............KKKKKKKKKKKKKKKKKKKKKKKKK..................",
    "............KKKOOOOOOOOOGGGOOOOOOOOOKKK.................",
    "...........KKKOYYYYYYYYYYYGGYYYYYYYYOKKK................",
    "..........KKKOGGGGGGGGYYYYYGGGGGGGGGOOKKK...............",
    ".........KKKOGGGGEYEGHGYYYGGGHGEYEGGGOOKKK..............",
    ".........KKHGGGGEYYYEHGGGGGGGHEYYYEGGGOHKK..............",
    "......KKKKKHGGGEYYYYYHHGGGGGHHYYYYYEGGOHKKKKK...........",
    ".....KKKKKKHGGGEEYYYEEHHGGGHHEEYYYEEGGOHKKKKKK..........",
    "....KKKEEEEHGGGEEEYEEEGHHHHHGEEEYEEEGGOHEEEEKKK.........",
    "...KKKEPPPPHOGGGEEEEEGGGHHHGGGEEEEEGGOOHPPPPEKKK........",
    "..KKKERRRRRRHOGGGEEEGGGGGGGGGGGEEEGGOOHRRRRREEKKK.......",
    ".KKKERRRRRRRRHOGGGGGGGGGGGGGGGGGGGGOOHRRRRRRREEKKK......",
    "KKKERRHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHREEKKK.....",
    "KKMRRHIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIHREMKK.....",
    "KKMRHOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOHHEMKK.....",
    "KKMKOOODDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDOOHKMKK.....",
    "KKMKOODDBBBBBBBBBDDDDBBBBBBBBBDDDDBBBBBBBBBDDOHKMKK.....",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHKMKK.....",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHKMKK.....",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHKMKK.....",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHKMKKKK...",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHKMKKKKK..",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHKMBBBKKK.",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHKBSSBBKKK",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHDSSSSBDKK",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHDSSSSBDKK",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHDSSSSBDKK",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHDSSSSBDKK",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHDSSSSBDKK",
    "KKMKODDFFFFFFFFFFFDDFFFFFFFFFFFDDFFFFFFFFFFFDDHDSSSSBDKK",
    "KKMKODDDBBBBBBBBBDDDDBBBBBBBBBDDDDBBBBBBBBBDDDHDBSSBBDKK",
    "KKMKOODDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDOHKDBBBDKKK",
    "KKMKHOODDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDOHHKMDDDKKK.",
    "KKMRKHOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOHHKEMKKKKK..",
    "KKMRRKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKREMKKKK...",
    "KKMRRRKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKRREMKK.....",
    "KKMRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREMKK.....",
    "KKMRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREMKK.....",
    "KKMRRRRRROOOOOORRRRRRROOOOOORRRRRRRDDDDDDDDRRRREMKK.....",
    "KKMRRRRROGGGGGOORRRRROGGGGGOORRRRRDBBBBBBBDDRRREMKK.....",
    "KKMRRRRHGGGGGGGOHRRRHGGGGGGGOHRRRKBKKKKKKKKDKRREMKK.....",
    "KKMRRRRHOGGGGGOOHRRRHOGGGGGOOHRRRKBKKKKKKKKDKRREMKK.....",
    "KKMRRRRRHOOOOOOHRRRRRHOOOOOOHRRRRKDKKKKKKKKDKRREMKK.....",
    "KKMERRRRRHHHHHHRRRRRRRHHHHHHRRRRRRKDDDDDDDDKRREEMKK.....",
    "KKKMERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRKKKKKKKKRREEMKKK.....",
    ".KKKMERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEMKKK......",
    "..KKKMERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEMKKK.......",
    "...KKKMEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEMKKK........",
    "....KKKMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMKKK.........",
    ".....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..........",
    "......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..........."
  ] };

  const cherries = { x: 0, y: 0, rows: [
    ".....VUUUU",
    "....V.UUUU",
    "...V..V...",
    "...V..RRR.",
    ".RRR..PRR.",
    ".PRR.PPPRM",
    "PPPRMMPRRM",
    "MPRRMMRRRM",
    "MRRRM.MMM.",
    ".MMM...M..",
    "..M......."
  ] };

  const lemon = { x: 0, y: 0, rows: [
    "......UUU..",
    "...GGUUUUU.",
    ".GYYYYUUU..",
    "GGYYYYYGGO.",
    "GGYYYYYGGOH",
    "GGGGGGGGGOH",
    "HGGGGGGGOHH",
    ".HHGGGOOHH.",
    "..HHHHHHH..",
    "....HHH...."
  ] };

  const plum = { x: 1, y: 0, rows: [
    "....NN...",
    "...gNN...",
    "..hhNNh..",
    ".hiiihhh.",
    ".iiiiihh.",
    "fhiiihhhf",
    "fhhhhhhhf",
    "fhhhhhhhf",
    ".fhhhhhf.",
    ".ffgggff.",
    "..fffff..",
    "...fff..."
  ] };

  const ball = { x: 46, y: -1, rows: [
    ".....KKK.....",
    "..KKKEEEKK...",
    ".KRRRRRRREK..",
    ".KRPPPPPREEK.",
    "KRRPPPPPRREK.",
    "KRRPPPPPRREMK",
    "KRRRRRRRRREMK",
    "KMRRRRRRREEMK",
    ".KRRRRRRREMK.",
    ".KMMMEEEMMMK.",
    "..KMMMMMMMK..",
    "...KKMMMKK...",
    ".....KKK....."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 10, y + 13, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function shine(x, y, radius, color = "W") {
    for (let i = -radius; i <= radius; i++) {
      dot(x + i, y, color);
      dot(x, y + i, color);
    }
  }

  function span(x, y, width, color) {
    for (let i = 0; i < width; i++) dot(x + i, y, color);
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 64;
    const age = (t + 43) % 64;
    const lever = Math.round(15 * Math.max(0, Math.sin(age * Math.PI / 14)));
    for (let y = 6 + lever; y < 30; y++) {
      span(49, y, 5, "D");
      span(50, y, 2, "A");
    }
    paint(caseRed);
    paint(ball, 0, lever);
    for (let i = 0; i < 3; i++) {
      const motion = Math.max(0, Math.min(age - 7, 18 + i * 6));
      const shift = Math.round(motion * [7, 5.25, 8.4][i]);
      for (let j = 0; j < 12; j++) {
        const index = (j + shift) % 42;
        const symbol = [cherries, lemon, plum][Math.floor(index / 14)];
        const row = symbol.rows[index % 14 - symbol.y];
        if (row) for (let k = 0; k < row.length; k++) dot(5 + i * 13 + k + symbol.x, 18 + j, row[k]);
      }
    }
    if (age >= 38 && age < 55 && age % 6 < 3) {
      for (const x of [16, 23, 30]) shine(x, 6, 3);
    }
    return canvas;
  };
})();;
  sprites.coin = (() => {
  // 跳ねる金貨　12fps・36コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 75;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", W: "#fffefd", H: "#733828", O: "#ca7026",
    T: "#ea9647", G: "#ffbf2f", Y: "#fff28a", I: "#ffdf9e"
  };

  const gold = { x: -2, y: -2, rows: [
    ".....................KKKKKKKKKKK.....................",
    ".................KKKKKKKKKKKKKKKKKK..................",
    "..............KKKKKKKKOOOOOOOOOKKKKKKK...............",
    "............KKKKKKGGGGGYYYYYYYGOOOKKKKKK.............",
    "...........KKKKGGGGYYYYYYYYYYYYYYYOOOKKKK............",
    "..........KKKGGGGYYYYYYYYYYYYYYYYYYYOOOKKKK..........",
    "........KKKKGGGYYYYYYYYYGGGGGGYYYYYYYYOOKKKK.........",
    ".......KKKKGGYYYYYYYYYYYYYYGGGGGGYYYYYYYOOKKK........",
    ".......KKGGGYYYYYWWWWWYOOOOOOOGGGGGGYYYYYOOKKK.......",
    "......KKKGGYYYYWWWWWWWOOOOOOOOOOOGGGGYYYYYOOKKK......",
    ".....KKKGGYYYYWWWYOOOOOYYYOYYYOOOOOGGGGYYYYOOKKK.....",
    "....KKKGGYYYYWWWOOOOYYYYGOOOGYYGGOOOOGGGYYYYOHKK.....",
    "....KKGGYYYYWWWOOOYYYGGGOOOOOGGGGGGOOOGGGYYYYOKKK....",
    "...KKKGGYYYWWWOOOYYGGGGOOOYOOOGGGGGGOOOGGGYYYOOKKK...",
    "...KKGGYYYWWWOOYYGGGGGOOOYYYOOOGGGGGGGOOGGYYYYOHKK...",
    "..KKKGGYYWWWOOYYGGGGGOOOYYYYYOOOGGGGGGGOOGGYYYOOKKK..",
    "..KKHGYYYWWOOOYGGGGGOOOYYYYYYYOOOGGGGGGOOOGGYYYOHKK..",
    "..KKGGYYYYYOOYGGGGGOOOYYYYGYYYYOOOGGGGGGOOGGYYYOOKK..",
    ".KKKGYYYYYOOYYGGGGGOOYYYYTGGYYYYOOOGGGGGGOOGYYYYOKKK.",
    ".KKHGYYYGGOOYGGGGGOOYYYYTGGGGYYYYOOGGGGGGOOGGYYYOHKK.",
    ".KKOGYYYGOOYGGGGGOOOYYYTTGGGGGYYYOOOGGGGGGOOGYYYOOKK.",
    ".KKOGYYYGOOYGGGGOOOYYYTTTGGGGGGYYYOOOGGGGGOOGYYYOOKK.",
    "KKKOYYYGGOOGGGGOOOYYYYTTGGGGGGGYYYYOOOGGGGOOGOYYYOKKK",
    "KKHOYYYGOOGGGGOOIIIYYTTTGGGGGGGGYYYYOOOGGGGOOOYYYOHKK",
    "KKHOYYYGOOGGGOOOIIIYTTTTGGGGGGGGGYYYYOOOGGGOOOYYYOHKK",
    "KKHOYYYGOOGGOOOYIIITTTTGGGGGGGGGGGYYYYOOOGGOOOYYYOHKK",
    "KKHOYYYGOOGOOOYYYYTTTTTGGGGGGGGGGGGYYYYOOOGOOOYYYOHKK",
    "KKHOYYYGOOGGOOOYYYYTTTTTGGGGGGGGGGYYYYOOOGGOOOYYYOHKK",
    "KKHOYYYGOOGGGOOOYYYYTTTTGGGGGGGGTYYYYOOOGGGOOOYYYOHKK",
    "KKHOOYYYOOGGGGOOOYYYYTTTTGGGGGGTYYYYOOOGGGGOOYYYOOHKK",
    "KKKOOYYYGOOGGGGOOOYYYYTTTGGGGTTYYYYOOOGGGGOOOYYYOOKKK",
    ".KKHOYYYGOOGGGGOOOOYYYTTTTGTTTTYYYOOOOGGGGOOOYYYOHKK.",
    ".KKHOYYYYOOGGGGGOOOOYYYTTTTTTTYYYOOOOGGGGOOOYYYYOHKK.",
    ".KKHOOYYYGOOGGGGGOOOYYYYTTTTTYYYYOOOGGGGOOOOYYYOOHKK.",
    ".KKKHOYYYGOOGGGGGGOOOYYYYTTTYYYYOOOGGGGGOOOOYYYOHKKK.",
    "..KKHOOYYYOOOGGGGGGOOOYYYYTYYYYOOOGGGGGOOOOYYYOOHKK..",
    "..KKHHOYYYYOOOGGGGGGOOOYYYYYYYOOOGGGGGOOOOYYYYOHHKK..",
    "..KKKHOOYYYOOOGGGGGGGOOOYYYYYOOOGGGGGOOOOOYYYOOHKKK..",
    "...KKHHOYYYYOOOGGGGGGGOOOYYYOOOGGGGGOOOOOYYYYOHHKK...",
    "...KKKHHOYYYYOOOOOGGGGOOOOYOOOOGGGOOOOOOYYYYOHHKKK...",
    "....KKKHOOYYYYOOOOOOOGGOOOOOOOGGOOOOOOOYYYYOOHKKK....",
    ".....KKHHOOYYYYYOOOOOOOOOOOOOOOOOOOOOYYYYYOOHHKK.....",
    ".....KKKHHOOYYYYYOOOOOOOOOOOOOOOOOOOYYYYYOOHHKKK.....",
    "......KKKHHOOYYYYYYYOOOOOOOOOOOOOYYYYYYYOOHHKKK......",
    ".......KKKHHHOOYYYYYYYYOOOOOOOYYYYYYYYOOHHHKKK.......",
    "........KKKHHHOOOYYYYYYYYYYYYYYYYYYYOOOHHHKKK........",
    ".........KKKKHHHOOOYYYYYYYYYYYYYYYOOOHHHKKKK.........",
    "..........KKKKHHHHHOOOOYYYYYYYOOOOHHHHHKKKK..........",
    "............KKKKHHHHHHOOOOOOOOOHHHHHHKKKK............",
    ".............KKKKKKHHHHHHHHHHHHHHHKKKKKK.............",
    "...............KKKKKKKKHHHHHHHKKKKKKKK...............",
    "..................KKKKKKKKKKKKKKKKK..................",
    "......................KKKKKKKKK......................"
  ] };

  const rim = { x: 19, y: 0, rows: [
    "....KKK....",
    "...KOOOK...",
    "..KOYYYOK..",
    ".KOGGGGOOK.",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGOOOOOOHK",
    "KHGOOOOOOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGOOOOOOHK",
    "KHGOOOOOOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGOOOOOOHK",
    "KHGOOOOOOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGOOOOOOHK",
    "KHGOOOOOOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGOOOOOOHK",
    "KHGOOOOOOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHOGGGGOOHK",
    ".KHOGGOOHK.",
    "..KHOOOHK..",
    "...KHHHK...",
    "....KKK...."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 13, y + 17, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function shine(x, y, radius, color = "W") {
    for (let i = -radius; i <= radius; i++) {
      dot(x + i, y, color);
      dot(x, y + i, color);
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 36;
    const lift = -Math.round(7 * Math.sin(t * Math.PI / 36) ** 2);
    const angle = t * Math.PI / 18;
    const width = Math.round(26 * Math.abs(Math.cos(angle)));
    paint(rim, 0, lift);
    if (width > 2) {
      gold.rows.forEach((row, j) => {
        for (let i = -width; i <= width; i++) {
          const index = Math.round((1 + i / width) * (row.length - 1) / 2);
          dot(24 + i, gold.y + j + lift, row[index]);
        }
      });
    }
    if (t >= 15 && t <= 21) shine(37, 5 + lift, 4 - Math.abs(18 - t));
    return canvas;
  };
})();;
  function mount(el) {
    var draw = sprites[el.getAttribute("data-pixel")];
    if (!draw) return;
    var size = parseInt(el.getAttribute("data-pixel-size") || "72", 10);
    var canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    canvas.setAttribute("aria-hidden", "true");
    el.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    var frame = 0;
    function tick() {
      var src = draw(frame++);
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(src, 0, 0, size, size);
    }
    tick();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInterval(tick, 1000 / 12);
    }
  }
  document.querySelectorAll("[data-pixel]").forEach(mount);
})();
