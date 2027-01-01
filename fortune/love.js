// 恋愛相性: 姓名判断(五格・三才の五行) + 数秘術 + 星座元素 + 干支
// 入力はブラウザ内のみ。送信・保存なし。
const GROUPS={1:"一乙凪",2:"二七八九十入人力刀又丁了乃",3:"三千上下大小山川口女子夕工土士才万丈久及弓己干巾",4:"中天日月木水火王文方心手今五六井介元公内分友父毛片反比不夫仁太",5:"田目白石立生正平北左右市主代以加可外四玉矢世古去広句号甲申由史司央旧礼永辺本",6:"吉光先行年地多名同好安宇守有早池江百合西寺妃羽耳肉自色至舟虫血衣伊向竹",7:"佐花赤青里見男町足車言谷角貝走身医杏位何克希孝志杉宋対杜忍尾形技決沢社秀良来寿村坂",8:"金長東雨音画国直知店歩林和武英幸奈典宗尚昌松沼波朋牧弥門夜空岡阿河青",9:"勇春夏秋冬星海風思神香信俊彦哉政柚祐美咲津南昭映泉洋洞洗活派律奏後前",10:"高島宮家原真理馬鳥魚夏純素哲朗桃桂桑桐格核浩浦流消浜益華峰航酒柴",11:"野清深淳健麻悠彩雪基崇常張強彗敏梓梅梨章笙細紹渉涼淑陸菊菅崎部近",12:"渡森裕翔智晴晶港渥温測湖湊滋結葵陽菜渚塚葉",13:"鈴愛福聖義敬新夢詩話誠蓮蒼楓椿遠",14:"嘉穂綾歌舞徳静碧颯輔緒増",15:"毅蔵凛凜輝潮",16:"橋樹橘龍横澪",17:"優翼嶺駿",18:"藤顔",19:"麗鯨鯛",20:"蘭",21:"鶴魔",24:"鷹鷲"};
const KANA={あ:3,い:2,う:2,え:2,お:3,か:3,き:4,く:1,け:3,こ:2,さ:3,し:1,す:2,せ:3,そ:1,た:4,ち:2,つ:1,て:1,と:2,な:4,に:3,ぬ:2,ね:2,の:1,は:3,ひ:1,ふ:4,へ:1,ほ:4,ま:3,み:2,む:3,め:2,も:3,や:3,ゆ:2,よ:2,ら:2,り:2,る:1,れ:2,ろ:1,わ:2,を:3,ん:1,が:3,ぎ:4,ぐ:1,げ:3,ご:2,ざ:3,じ:1,ず:2,ぜ:3,ぞ:1,だ:4,ぢ:2,づ:1,で:1,ど:2,ば:3,び:1,ぶ:4,べ:1,ぼ:4,ぱ:3,ぴ:1,ぷ:4,ぺ:1,ぽ:4,ぁ:3,ぃ:2,ぅ:2,ぇ:2,ぉ:3,ゃ:3,ゅ:2,ょ:2,っ:1,ー:1,ア:2,イ:2,ウ:3,エ:3,オ:3,カ:2,キ:3,ク:2,ケ:3,コ:2,サ:3,シ:3,ス:2,セ:2,ソ:2,タ:3,チ:3,ツ:3,テ:3,ト:2,ナ:2,ニ:2,ヌ:2,ネ:4,ノ:1,ハ:2,ヒ:2,フ:1,ヘ:1,ホ:4,マ:2,ミ:3,ム:2,メ:2,モ:3,ヤ:2,ユ:2,ヨ:3,ラ:2,リ:2,ル:2,レ:1,ロ:3,ワ:2,ヲ:3,ン:2,ガ:2,ギ:3,グ:2,ゲ:3,ゴ:2,ザ:3,ジ:3,ズ:2,ゼ:2,ゾ:2,ダ:3,ヂ:3,ヅ:3,デ:3,ド:2,バ:2,ビ:2,ブ:1,ベ:1,ボ:4,パ:2,ピ:2,プ:1,ペ:1,ポ:4,ァ:2,ィ:2,ゥ:3,ェ:3,ォ:3,ャ:2,ュ:2,ョ:3,ッ:3};
const STROKES={};for(const[n,c]of Object.entries(GROUPS))for(const ch of c)if(!(ch in STROKES))STROKES[ch]=+n;Object.assign(STROKES,KANA,{郎:9,介:4,輔:14,樹:16,翔:12,蓮:13,葵:12,凛:15,咲:9,結:12,菜:11,陽:12,向:6,日:4,向日葵:12});
const LUCK=("大吉,凶,大吉,凶,大吉,大吉,大吉,大吉,凶,凶,"+"大吉,凶,大吉,凶,大吉,大吉,大吉,大吉,凶,凶,"+"大吉,凶,大吉,大吉,大吉,半吉,半吉,凶,大吉,半吉,"+"大吉,大吉,大吉,凶,大吉,半吉,大吉,半吉,大吉,半吉,"+"大吉,半吉,半吉,凶,大吉,凶,大吉,大吉,半吉,半吉,"+"半吉,大吉,半吉,凶,半吉,凶,大吉,半吉,凶,凶,"+"大吉,凶,大吉,凶,大吉,凶,大吉,大吉,凶,凶,"+"半吉,凶,半吉,凶,半吉,凶,半吉,凶,凶,凶,"+"大吉").split(",");
const gogyo=n=>{const d=n%10;return d<=2?"木":d<=4?"火":d<=6?"土":d<=8?"金":"水"};
const SEI={木:"火",火:"土",土:"金",金:"水",水:"木"}; // 相生: keyがvalueを生む
const KOKU={木:"土",土:"水",水:"火",火:"金",金:"木"}; // 相剋
function gogyoScore(a,b){if(a===b)return[80,"同じ五行で価値観が似やすい組み合わせ"];if(SEI[a]===b||SEI[b]===a)return[92,"五行が相生（互いを育てる関係）"];if(KOKU[a]===b||KOKU[b]===a)return[55,"五行が相剋（刺激は強いがぶつかりやすい関係）"];return[70,"五行は中立の関係"]}
function nameInfo(surname,given){
  const s=[...surname.trim()],g=[...given.trim()];
  const unknown=[...s,...g].filter(ch=>!(ch in STROKES));
  const sum=a=>a.reduce((t,ch)=>t+(STROKES[ch]||0),0);
  const ten=sum(s)+(s.length===1?1:0), jin=(STROKES[s[s.length-1]]||0)+(STROKES[g[0]]||0), chi=sum(g)+(g.length===1?1:0), sou=sum(s)+sum(g);
  return{s,g,unknown,ten,jin,chi,sou,jinG:gogyo(jin),souLuck:LUCK[(sou-1)%81],chiLuck:LUCK[(chi-1)%81]};
}
const reduceNum=n=>{while(n>9&&n!==11&&n!==22)n=String(n).split("").reduce((a,c)=>a+ +c,0);return n};
function lifePath(d){return reduceNum(d.replaceAll("-","").split("").reduce((a,c)=>a+ +c,0))}
const SIGNS=[[1,19,"山羊座","地"],[2,18,"水瓶座","風"],[3,20,"魚座","水"],[4,19,"牡羊座","火"],[5,20,"牡牛座","地"],[6,21,"双子座","風"],[7,22,"蟹座","水"],[8,22,"獅子座","火"],[9,22,"乙女座","地"],[10,23,"天秤座","風"],[11,22,"蠍座","水"],[12,21,"射手座","火"],[12,31,"山羊座","地"]];
function signOf(d){const[,m,day]=d.split("-").map(Number);for(const[mm,dd,name,el]of SIGNS)if(m<mm||(m===mm&&day<=dd))return{name,el};return{name:"山羊座",el:"地"}}
const ETO=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
const etoOf=d=>ETO[((+d.slice(0,4))-4)%12];
function etoScore(a,b){const i=ETO.indexOf(a),j=ETO.indexOf(b),diff=Math.abs(i-j);if(i===j)return[78,"同じ干支でペースが合いやすい"];if(diff===4||diff===8)return[94,"干支が三合（引き合う組み合わせ）"];if(diff===6)return[52,"干支が対冲（正反対で刺激し合う組み合わせ）"];if(diff===3||diff===9)return[60,"干支が刑の関係（価値観のすり合わせが大切）"];return[72,"干支は穏やかな組み合わせ"]}
function elScore(a,b){if(a===b)return[88,"同じ元素で感覚が合いやすい"];const good={火:"風",風:"火",地:"水",水:"地"};if(good[a]===b)return[92,"元素が補い合う組み合わせ"];return[62,"元素が異なり、違いを楽しめるかどうかが鍵"]}
const $=id=>document.getElementById(id);
$("love-btn").addEventListener("click",()=>{
  const a=nameInfo($("love-a-sei").value,$("love-a-mei").value),b=nameInfo($("love-b-sei").value,$("love-b-mei").value);
  const da=$("love-a-dob").value,db=$("love-b-dob").value,out=$("love-result");
  if(!a.s.length||!a.g.length||!b.s.length||!b.g.length||!da||!db){out.innerHTML="<p>💗 2人の姓・名・生年月日をすべて入力してください。</p>";return}
  const[gs,gt]=gogyoScore(a.jinG,b.jinG);
  const luckScore=l=>l==="大吉"?90:l==="半吉"?70:50;
  const nameScore=Math.round(gs*.6+((luckScore(a.souLuck)+luckScore(b.souLuck))/2)*.4);
  const la=lifePath(da),lb=lifePath(db);
  const lpScore=la===lb?88:Math.abs(la-lb)<=2?82:68;
  const sa=signOf(da),sb=signOf(db);const[es,et]=elScore(sa.el,sb.el);
  const ea=etoOf(da),eb=etoOf(db);const[ts,tt]=etoScore(ea,eb);
  const total=Math.round(nameScore*.4+lpScore*.2+es*.2+ts*.2);
  const rank=total>=88?"💖 運命級の相性":total>=78?"💗 とても良い相性":total>=68?"🌸 良い相性":total>=58?"🌿 育てる相性":"🌙 刺激し合う相性";
  const unknown=[...a.unknown,...b.unknown];
  const bar=(label,v)=>`<div style="margin:.45rem 0"><div style="display:flex;justify-content:space-between"><span>${label}</span><strong>${v}点</strong></div><div style="height:.55rem;background:#f3d9e2;border-radius:99px;overflow:hidden"><div style="height:100%;width:${v}%;background:linear-gradient(90deg,#f472b6,#e11d63);border-radius:99px"></div></div></div>`;
  out.innerHTML=`
   <div style="text-align:center;padding:.5rem 0"><div style="font-size:2.6rem;font-weight:800;color:#e11d63">${total}<span style="font-size:1rem">点</span></div><div style="font-weight:700">${rank}</div></div>
   ${bar("💌 姓名判断の相性",nameScore)}${bar("🔢 数秘術（ライフパス）",lpScore)}${bar("✨ 星座の相性",es)}${bar("🐰 干支の相性",ts)}
   <ul style="line-height:1.8;padding-left:1.2rem">
    <li><strong>姓名判断：</strong>人格の五行は「${a.jinG}」と「${b.jinG}」。${gt}。総格は${a.sou}画（${a.souLuck}）と${b.sou}画（${b.souLuck}）。</li>
    <li><strong>数秘術：</strong>ライフパスナンバーは ${la} と ${lb}。${la===lb?"同じ数字で人生のテーマが重なりやすい2人です。":"数字の違いがお互いの学びになります。"}</li>
    <li><strong>星座：</strong>${sa.name}（${sa.el}）× ${sb.name}（${sb.el}）。${et}。</li>
    <li><strong>干支：</strong>${ea}年 × ${eb}年。${tt}。</li>
   </ul>
   <p style="background:#fff1f5;border-radius:.75rem;padding:.7rem .9rem;line-height:1.7">💡 <strong>2人へのアドバイス：</strong>${total>=78?"自然体でいられる相性です。感謝の言葉をこまめに伝えると、さらに長続きします。":total>=68?"違いを否定せず、相手のペースを尊重すると関係が深まります。小さな共通の楽しみを増やしてみてください。":"ぶつかるのは真剣な証拠。感情的になったら一度深呼吸して、相手の良いところを1つ思い出してみてください。"}</p>
   ${unknown.length?`<p style="font-size:.82rem">※画数表にない文字（${[...new Set(unknown)].join("・")}）は姓名の計算から除外しました。ひらがなで入力すると計算できます。</p>`:""}
   <p style="font-size:.82rem;line-height:1.6">根拠：姓名判断は五格（天格・人格・地格・外格・総格）の画数と三才配置の五行、数秘術は生年月日の数字を還元したライフパスナンバー、星座は四元素（火・地・風・水）、干支は三合・対冲などの伝統的な組み合わせに基づきます。占いは娯楽としてお楽しみください。</p>
   <button type="button" id="love-copy" style="width:100%;padding:.7rem;border:1px solid #e11d63;background:#fff;color:#e11d63;border-radius:99px;font-weight:700;cursor:pointer">📋 結果をコピーしてシェア</button>`;
  $("love-copy").addEventListener("click",async()=>{
    const text=`💗 恋愛相性診断 ${total}点「${rank.replace(/^\S+ /,"")}」\n姓名${nameScore}点／数秘${lpScore}点／星座${es}点／干支${ts}点\n詳しい占いはこちら https://astroboy297.mydns.jp/fortune/`;
    try{await navigator.clipboard.writeText(text);$("love-copy").textContent="✅ コピーしました"}catch{$("love-copy").textContent="コピーできませんでした"}
  });
});
