(() => {
"use strict";
// Stable gift IDs preserve the collection. Outside Christmas each ID is a new object
// in a purpose-built seasonal arrangement. Four distinct catalogues, with monthly motifs.
const rows=[
 // id | zone | winter | spring | summer | autumn  (name:type)
 ["tree","floor","編みかごの毛糸:knit","花籠:bigPlant","観葉植物:fern","紅葉の盆栽:maple"],
 ["wreath","wall","雪の刺繍額:embroidery","押し花の額:flowerframe","貝殻の額:shellframe","紅葉の額:leafframe"],
 ["chair","seat","厚いクッションの椅子:armchair","小さなベンチ:bench","藤の椅子:wicker","木のロッキングチェア:rocker"],
 ["lanterns","porch","和紙の行灯:andon","花のランタン:lantern","風鈴の灯り:glasslamp","琥珀色のランプ:lantern"],
 ["rug","rug","毛織物の敷物:quilt","花柄の丸いラグ:floralrug","い草の敷物:tatami","落ち葉色の絨毯:quilt"],
 ["snowman","garden","雪うさぎ:snowrabbit","チューリップの花壇:tulips","メダカ鉢:pond","かかし:scarecrow"],
 ["garland","loft","雪柄の旗飾り:flags","紙の花飾り:flowerswag","七夕の紙飾り:streamers","木の実の飾り:leaves"],
 ["boots","porch","防寒ブーツ:boots","長靴と種入れ:boots","麦わら帽子:hat","革の散歩靴:boots"],
 ["curtains","windowShade","厚手のカーテン:drape","花柄のカフェカーテン:cafe","竹のすだれ:bambooShade","格子柄のカーテン:drape"],
 ["birdhouse","back","雪の小鳥小屋:birdhouse","巣箱:birdhouse","鳥の水浴び場:birdbath","どんぐり置き場:feeder"],
 ["books","mantle","冬の読書セット:books","植物図鑑:books","航海の本:books","読書ノート:books"],
 ["fence","back","雪の柵:rail","花の支柱:trellis","竹の垣根:rail","木の柵:rail"],
 ["stockings","wall","手編みのミトン:mittens","花柄のエプロン:apron","団扇:fan","毛糸のマフラー:scarf"],
 ["doormat","threshold","厚い玄関マット:mat","野花の玄関マット:floralrug","すのこ:deck","木の葉の玄関マット:mat"],
 ["mug","mantle","甘酒の湯呑み:cup","桜茶:cup","冷たい麦茶:glass","ほうじ茶:cup"],
 ["sleigh","garden","木のそり:sled","花の手押し車:wheelbarrow","海辺の小舟:boat","収穫の手押し車:wheelbarrow"],
 ["logs","yard","薪の束:logs","園芸道具箱:toolbox","キャンプの薪:logs","栗拾いの籠:basket"],
 ["gingerbread","mantle","おせんべい:plate","桜もち:plate","水ようかん:plate","栗まんじゅう:plate"],
 ["yardlights","yard","雪路の行灯:andon","花形の庭灯:lantern","小さな提灯:paperlamp","落ち葉色の庭灯:lantern"],
 ["star","loft","白い紙の結晶:paperstar","春の蝶のモビール:butterfly","星のモビール:paperstar","木の実モビール:leaves"],
 ["music","mantle","木のオルゴール:musicbox","小鳥のオルゴール:musicbox","貝殻のオルゴール:musicbox","木の実のオルゴール:musicbox"],
 ["cookies","mantle","みかん皿:fruit","いちご皿:fruit","すいか皿:melon","りんご皿:fruit"],
 ["train","loft","冬のミニ鉄道:miniTrain","花畑のミニ鉄道:miniTrain","海沿いのミニ鉄道:miniTrain","山のミニ鉄道:miniTrain"],
 ["blanket","seatTop","膝掛け:quilt","薄手の花柄ブランケット:quilt","涼しい座布団:quilt","チェックの膝掛け:quilt"],
 ["bell","porch","真鍮の呼び鈴:bell","花の呼び鈴:bell","軒先の風鈴:windchime","木の呼び鈴:bell"],
 ["nutcracker","wall","小さな福だるま:daruma","木彫りのウサギ:rabbit","泳ぐ魚の飾り:fish","木彫りのリス:squirrel"],
 ["mailbox","back","木の郵便箱:mail","花柄の郵便箱:mail","青い郵便箱:mail","赤茶の郵便箱:mail"],
 ["minitree","sill","ミニ松:miniPlant","スミレ鉢:miniPlant","小さなサボテン:cactus","小さな紅葉鉢:maple"],
 ["arch","back","木の庭の門:arch","バラのアーチ:arch","つる草のパーゴラ:arch","葡萄の門:arch"],
 ["deer","back","雪のキツネ:fox","野ウサギ:rabbit","小鳥の像:bird","森のリス:squirrel"],
 ["path","path","雪道の飛び石:stonepath","花びらの飛び石:stonepath","木の飛び石:deck","紅葉の飛び石:stonepath"],
 ["igloo","back","小さな薪小屋:hut","園芸小屋:hut","日よけ小屋:hut","栗の小屋:hut"],
 ["poinsettia","sill","水仙の鉢:miniPlant","菜の花の鉢:miniPlant","朝顔の鉢:morningglory","菊の鉢:miniPlant"],
 ["picture","wall","雪山の絵:landscape","春の丘の絵:landscape","海の絵:landscape","紅葉の山の絵:landscape"],
 ["side-table","table","小さなこたつ:kotatsu","紅茶のテーブル:table","藤のサイドテーブル:table","木のカフェテーブル:table"],
 ["candle","mantle","蝋燭の灯り:candle","花のキャンドル:candle","涼しげな硝子灯:glasslamp","琥珀のキャンドル:candle"],
 ["skates","yard","雪かきスコップ:tools","植木用スコップ:tools","虫取り網:net","落ち葉の熊手:tools"],
 ["bunting","loft","和紙の飾り:flags","花柄の三角旗:flags","海色の旗:flags","収穫祭の旗:flags"],
 ["welcome","porch","松の木札:sign","花の木札:sign","貝殻の木札:sign","栗の木札:sign"],
 ["basket","floor","みかんの籠:basket","花摘みの籠:basket","野菜の籠:basket","木の実の籠:basket"],
 ["feeder","garden","雪の餌台:feeder","小鳥の餌台:feeder","浅い水鉢:birdbath","木の実の餌台:feeder"],
 ["penguin","garden","雪で作った小鳥:snowrabbit","蝶の止まる花:butterfly","カエルの置物:frog","ハリネズミの置物:hedgehog"],
 ["tiny-cabin","garden","雪のミニ家:hut","花咲くミニ家:hut","海辺のミニ家:hut","森のミニ家:hut"],
 ["windbell","windowHang","雪の吊り飾り:paperstar","花のモビール:flowerswag","硝子の風鈴:windchime","木の葉のモビール:leaves"],
 ["ice-rink","yard","小さな雪の池:pond","睡蓮の池:pond","涼しい噴水:fountain","静かな池:pond"],
 ["snow-globe","mantle","雪景色のガラス瓶:globe","花のテラリウム:globe","海のガラス瓶:globe","苔のテラリウム:globe"],
 ["pinwheel","garden","雪風車:pinwheel","春色の風車:pinwheel","海風の風車:pinwheel","紅葉色の風車:pinwheel"],
 ["icicle-lights","roof","つらら型の小さな灯:lights","小花の灯:lights","小さな提灯:paperlights","琥珀の灯:lights"],
 ["cocoa-cart","yard","焼き芋屋台:cart","花屋のカート:cart","ラムネ屋台:cart","焼き栗の屋台:cart"],
 ["loft-star","loft","星の小窓飾り:paperstar","花の吊り鉢:miniPlant","小型扇風機:smallfan","木の実飾り:leaves"],
 ["cuckoo-clock","wall","冬の振り子時計:clock","花時計:clock","船の時計:clock","木の振り子時計:clock"],
 ["paper-village","loft","雪村のミニチュア:village","花の村:village","海の村:village","山里の村:village"],
 ["letter-desk","desk","手紙と万年筆:desk","スケッチ机:desk","日記の机:desk","読書机:desk"],
 ["glass-moon","sill","硝子の月:moon","花入りのガラス瓶:vase","貝殻入りの瓶:globe","琥珀の月:moon"],
 ["snow-fox","yard","眠るキツネ:fox","昼寝するウサギ:rabbit","昼寝する猫:cat","丸まるハリネズミ:hedgehog"],
 ["ski-rack","back","木のスキー:tools","園芸支柱:tools","釣り竿:net","薪割り道具:tools"],
 ["sock-mouse","floor","毛糸のネズミ:mouse","小さな編みウサギ:rabbit","貝殻のカニ:crab","布のリス:squirrel"],
 ["ginger-friends","sill","招き猫の小物:cat","ひな人形:dolls","小さなシーグラス:shellframe","栗の人形:dolls"],
 ["sky-sleigh","skyGarden","凧揚げ:kite","燕の空飾り:bird","風に泳ぐ鯉:fish","紅葉の風船:kite"],
 ["bed","bed","冬の厚い布団:bed","春の花柄ベッド:bed","夏の薄掛けベッド:bed","秋色のベッド:bed"],
 ["tea-set","extraShelf","赤いティーポット:teapot","花柄のティーポット:teapot","冷茶のガラスピッチャー:pitcher","栗色の急須:teapot"],
 ["camera","extraShelf","クラシックカメラ:camera","花見用カメラ:camera","水色カメラ:camera","紅葉観察用の双眼鏡:binoculars"],
 ["postcards","extraShelf","雪の絵はがき:postcard","春の絵はがき:postcard","海の絵はがき:postcard","山の絵はがき:postcard"],
 ["herb-bottles","extraWall","スパイスの小瓶:bottles","花の種瓶:bottles","フルーツシロップ瓶:bottles","木の実の保存瓶:bottles"],
 ["telescope","extraWall","星空の望遠鏡:telescope","小鳥観察の双眼鏡:binoculars","海の望遠鏡:telescope","月の望遠鏡:telescope"],
 ["distant-station","ridge","雪の小さな駅舎:station","花の小さな駅舎:station","海辺の小さな駅舎:station","山の小さな駅舎:station"],
 ["footbridge","ridge","雪の木の橋:bridge","春の花かご橋:bridge","水辺の桟橋:bridge","紅葉の木の橋:bridge"],
 ["weather-vane","ridge","雪原の風見鶏:vane","春の風見鶏:vane","海鳥の風見鶏:vane","秋風の風見鶏:vane"],
 ["mushroom-patch","leftExtras","雪の木の実:mushrooms","野花の小さな寄せ植え:tulips","草むらの小さなきのこ:mushrooms","きのこの群生:mushrooms"],
 ["umbrella-stand","leftExtras","温かい色の傘立て:umbrella","花柄の傘:umbrella","日傘と傘立て:umbrella","木の葉の傘:umbrella"],
 ["picnic-hamper","leftExtras","冬のランチバスケット:hamper","花見のお弁当箱:hamper","ピクニックバスケット:hamper","収穫のバスケット:hamper"],
 ["bird-flight","skyExtra","冬空の鳥たち:flock","春を告げるツバメ:flock","空を飛ぶカモメ:flock","渡り鳥の群れ:flock"]
];
const seasonGroup=key=>['christmas','yearend','jan','feb'].includes(key)?0:['mar','apr','may'].includes(key)?1:['jun','jul','aug'].includes(key)?2:3;
const byId=new Map(rows.map((r,i)=>[r[0],{row:r,i}]));
const monthly={
 yearend:{star:"正月の紙飾り:paperstar",mug:"温かい年越し茶:cup",cookies:"年越しの干菓子:plate",garden:"雪の庭"},
 jan:{wreath:"縁起物の刺繍:embroidery",nutcracker:"福だるま:daruma",cookies:"みかん皿:fruit",gingerbread:"おかき:plate",mug:"甘酒:cup",["sky-sleigh"]:"正月の凧:kite"},
 feb:{cookies:"チョコレートの皿:plate",nutcracker:"節分の豆入れ:basket",wreath:"雪花の刺繍:embroidery",mug:"ホットココア:cup"},
 mar:{["ginger-friends"]:"おひなさま:dolls",cookies:"ひなあられ:plate",poinsettia:"梅の鉢:miniPlant",mug:"白桃茶:cup"},
 apr:{["ginger-friends"]:"桜の陶器:vase",cookies:"花見団子:plate",["snowman"]:"桜草の花壇:tulips",["sky-sleigh"]:"春の燕:bird"},
 may:{["sky-sleigh"]:"鯉のぼり:fish",cookies:"柏もち:plate",poinsettia:"すずらん鉢:miniPlant",nutcracker:"五月のかぶと:hat"},
 jun:{snowman:"紫陽花の花壇:bigPlant",poinsettia:"紫陽花の鉢:miniPlant",["sky-sleigh"]:"雨のモビール:paperstar",boots:"雨の日の長靴:boots",mug:"梅ソーダ:glass"},
 jul:{["sky-sleigh"]:"七夕の星の凧:kite",garland:"短冊飾り:streamers",mug:"冷やし麦茶:glass",cookies:"星型のゼリー:plate"},
 aug:{snowman:"ひまわり花壇:tulips",cookies:"すいか皿:melon",["windbell"]:"夏の硝子風鈴:windchime",poinsettia:"朝顔鉢:morningglory"},
 sep:{cookies:"お月見団子:plate",["glass-moon"]:"満月の硝子飾り:moon",snowman:"すすきの鉢:bigPlant",mug:"栗茶:cup"},
 oct:{cookies:"かぼちゃパイ:plate",snowman:"かぼちゃの置物:pumpkin",["ginger-friends"]:"小さなおばけの置物:ghost",yardlights:"かぼちゃ灯:pumpkin",mug:"かぼちゃラテ:cup"},
 nov:{cookies:"焼き栗:plate",snowman:"木の実の籠:basket",["glass-moon"]:"紅葉のガラス瓶:globe",mug:"ほうじ茶:cup"}
};
function objectFor(id,theme){
 const e=byId.get(id);if(!e)return null;
 const [name,type]=(monthly[theme.key]?.[id]||e.row[2+seasonGroup(theme.key)]).split(':');
 return {id,name,type,zone:e.row[1],index:e.i};
}
// Shape primitives use a 100x100 cell, origin at bottom center; slot sizes control depth.
const rnd=n=>{const v=Math.sin(n*72.51+3.4)*43758.54;return v-Math.floor(v)};
const ink="#644d3e",wood="#a87750",woodLight="#d0a471",cream="#f7ead4",leaf="#628659",gold="#d8b36a";
function oval(g,x,y,rx,ry,c,a=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,Math.PI*2);g.fill()}
function rect(g,x,y,w,h,c,r=5){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function poly(g,c,...p){g.fillStyle=c;g.beginPath();g.moveTo(...p[0]);p.slice(1).forEach(v=>g.lineTo(...v));g.closePath();g.fill()}
function line(g,c,w,...p){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(...p[0]);p.slice(1).forEach(v=>g.lineTo(...v));g.stroke()}
function arc(g,c,w,x,y,rx,ry,a,b){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,y,rx,ry,0,a,b);g.stroke()}
function flower(g,x,y,r,c,center=gold){for(let i=0;i<5;i++){let a=i*Math.PI*2/5;oval(g,x+Math.cos(a)*r*.68,y+Math.sin(a)*r*.68,r*.52,r*.37,c,a)}oval(g,x,y,r*.29,r*.29,center)}
function star(g,x,y,r,c){poly(g,c,...Array.from({length:10},(_,i)=>[x+Math.sin(i*Math.PI/5)*r*(i%2?.43:1),y-Math.cos(i*Math.PI/5)*r*(i%2?.43:1)]))}
function shadow(g,w=34){oval(g,0,-3,w,4,'#715b4133')}
function pot(g,c){shadow(g,28);poly(g,c,[-30,-37],[30,-37],[23,-3],[-23,-3]);rect(g,-34,-42,68,9,woodLight,3);line(g,'#e5c699',2,[-25,-28],[24,-28]);}
function plant(g,o,t,kind){pot(g,kind==='cactus'?'#be8b65':t.accent);if(kind==='cactus'){rect(g,-13,-89,24,48,t.tree[0],11);rect(g,-29,-76,15,25,t.tree[1],6);rect(g,10,-81,14,25,t.tree[1],6);flower(g,0,-88,7,t.flower);return}
 for(let i=0;i<7;i++){const x=-25+i*8,y=-50-rnd(i+o.index)*36;line(g,t.tree[0],3,[0,-40],[x,y]);if(kind==='fern'){for(let j=0;j<3;j++)oval(g,x+(j%2?9:-9),y+j*9,13,4,t.tree[j%2],j%2?.5:-.5)}else if(kind==='maple'){oval(g,x,y,11,8,t.tree[i%2]);poly(g,t.flower,[x-10,y],[x,y-10],[x+9,y],[x+2,y+9]);}else flower(g,x,y,8+o.index%3,t.flower)}
}
function shelf(g,x,y,w){rect(g,x-w/2,y,w,6,wood,2);rect(g,x-w/2+8,y+6,5,8,wood,1);rect(g,x+w/2-13,y+6,5,8,wood,1)}
function framed(g,t,type){rect(g,-43,-90,86,75,wood,5);rect(g,-37,-84,74,63,cream,3);
 if(type==='landscape'){rect(g,-35,-82,70,59,t.hill,2);oval(g,19,-70,9,9,'#f6dfa4');poly(g,t.tree[0],[-35,-24],[-11,-65],[6,-38],[19,-54],[35,-24]);}
 else if(type==='shellframe'){for(let i=0;i<3;i++){oval(g,-22+i*22,-55,10,13,t.flower,i*.8);for(let j=0;j<3;j++)line(g,woodLight,1,[-22+i*22,-43],[-27+i*22+j*5,-63]);}}
 else if(type==='leafframe'){for(let i=0;i<3;i++){const x=-22+i*21;oval(g,x,-60,10,19,t.tree[i%2],i-1);line(g,ink,1,[x,-40],[x,-72])}}
 else{for(let i=0;i<3;i++){let x=-20+i*20,y=-52-i%2*10;line(g,t.tree[0],2,[x,-29],[x,y]);flower(g,x,y,12,t.flower)}}
}
function animal(g,t,type){
 if(type==='snowrabbit'){oval(g,0,-24,29,25,'#f5f0e7');oval(g,14,-50,19,19,'#fffaf3');for(const x of [9,20])oval(g,x,-75,6,22,'#ede6de',x===9?-.18:.13);oval(g,20,-51,2.7,3,ink);oval(g,32,-45,3,3,t.accent);return}
 const color=type==='fox'?'#c4814f':type==='cat'?'#bca58e':type==='squirrel'?'#9a6b4d':type==='frog'?'#779e71':type==='crab'?'#c56d55':type==='hedgehog'?'#8b6e59':type==='bird'?'#8298a0':'#d7c5af';shadow(g,30);
 if(type==='crab'){oval(g,0,-23,25,16,color);for(const d of [-1,1]){for(let i=0;i<3;i++)line(g,color,4,[d*18,-18-i*3],[d*(31+i*3),-9-i*7]);oval(g,d*33,-39,12,9,color);line(g,color,5,[d*18,-20],[d*29,-35]);oval(g,d*10,-38,3,4,ink)}return}
 if(type==='bird'){oval(g,-7,-18,28,15,color,-.3);oval(g,14,-32,14,13,color);poly(g,gold,[25,-32],[37,-28],[25,-25]);oval(g,17,-35,2.5,2.5,ink);line(g,wood,3,[-5,-7],[-4,0]);return}
 oval(g,-6,-20,27,17,color);oval(g,15,-38,17,16,color);oval(g,20,-36,2.9,3,ink);
 if(type==='cat'||type==='fox'){poly(g,color,[2,-46],[5,-68],[17,-50],[26,-67],[30,-45]);oval(g,-29,-23,15,7,color,-.6);if(type==='fox')oval(g,-37,-24,7,5,cream)}
 else if(type==='rabbit'||type==='mouse'){oval(g,10,-61,type==='mouse'?11:5,type==='mouse'?11:24,color,-.2);oval(g,23,-61,type==='mouse'?10:5,type==='mouse'?10:21,color,.15);oval(g,-31,-19,8,8,cream)}
 else if(type==='squirrel'){oval(g,-27,-37,15,29,color,-.35);oval(g,10,-53,6,9,color);oval(g,25,-52,5,8,color)}
 else if(type==='hedgehog'){for(let i=0;i<9;i++)poly(g,color,[-30+i*5,-25],[-36+i*5,-43-i%2*5],[-23+i*5,-35]);oval(g,18,-26,16,11,'#d8b68c')}
 else if(type==='frog'){oval(g,8,-49,9,9,color);oval(g,25,-47,9,9,color);oval(g,9,-50,3,3,ink);oval(g,24,-48,3,3,ink);}
}
function art(g,o,t,tm){const type=o.type,A=t.accent,F=t.flower,T=t.tree,season=seasonGroup(t.key);
 switch(type){
 case 'knit':case 'basket':{shadow(g,35);arc(g,wood,5,0,-44,31,30,Math.PI,2*Math.PI);poly(g,woodLight,[-39,-43],[39,-43],[30,-3],[-30,-3]);for(let i=0;i<5;i++)line(g,wood,2,[-33,-35+i*7],[33,-35+i*7]);for(let i=0;i<5;i++){let x=-27+i*13,y=-43-rnd(i+o.index)*17;oval(g,x,y,10,10,type==='knit'?[A,F,cream][i%3]:season===3?'#a06e48':F);if(type==='knit')line(g,cream,2,[x-5,y-4],[x+4,y+5]);else oval(g,x+3,y-11,4,2,T[0],-.5)}break;}
 case 'bigPlant':case 'miniPlant':case 'fern':case 'maple':case 'cactus':case 'morningglory':plant(g,o,t,type);break;
 case 'embroidery':case 'flowerframe':case 'shellframe':case 'leafframe':case 'landscape':framed(g,t,type);break;
 case 'armchair':case 'bench':case 'wicker':case 'rocker':{
  shadow(g,43);const c=type==='wicker'?woodLight:A;for(const x of [-34,27])rect(g,x,-28,8,28,wood,2);rect(g,-37,-91,74,69,c,type==='armchair'?18:9);rect(g,-45,-39,90,22,c,9);rect(g,-47,-56,14,35,c,7);rect(g,33,-56,14,35,c,7);rect(g,-32,-77,64,33,F,9);if(type==='wicker'||type==='bench')for(let i=0;i<6;i++)line(g,wood,2,[-30+i*12,-81],[-30+i*12,-49]);if(type==='rocker')arc(g,wood,5,0,-20,46,17,0,Math.PI);break;}
 case 'quilt':case 'floralrug':case 'tatami':case 'mat':case 'deck':{
  if(type==='floralrug'){oval(g,0,-36,48,34,A);oval(g,0,-36,42,28,cream);for(let i=0;i<7;i++)flower(g,-30+i%4*19,-48+Math.floor(i/4)*23,7,F);}
  else{rect(g,-46,-75,92,70,type==='deck'?woodLight:A,8);rect(g,-40,-69,80,58,type==='tatami'?'#9fa66f':F,5);for(let j=0;j<7;j++)line(g,type==='deck'?wood:cream,2,[-37,-64+j*8],[37,-64+j*8]);if(type==='quilt')for(let i=0;i<5;i++)line(g,A,2,[-34+i*16,-67],[-34+i*16,-13]);}break;}
 case 'andon':case 'lantern':case 'glasslamp':case 'paperlamp':case 'candle':{
  shadow(g,22);if(type==='candle'){rect(g,-14,-59,28,56,A,4);oval(g,0,-59,14,4,cream);line(g,ink,2,[0,-60],[0,-68]);oval(g,0,-75,5,12,'#f3b75d');break}
  if(type==='paperlamp'){oval(g,0,-46,28,38,F);for(let i=0;i<7;i++)line(g,A,1,[-23,-73+i*9],[23,-73+i*9]);rect(g,-19,-88,38,8,ink,3);rect(g,-19,-9,38,7,ink,3);}
  else{rect(g,-27,-80,54,72,type==='glasslamp'?'#a6cad2':cream,5);for(const x of [-25,20])rect(g,x,-82,5,76,wood,1);poly(g,wood,[-34,-80],[0,-99],[34,-80]);rect(g,-31,-10,62,8,wood,3);line(g,A,4,[-24,-32],[24,-32]);oval(g,0,-39,10,17,'#f0bd73')}break;}
 case 'flags':case 'streamers':case 'flowerswag':case 'leaves':{
  line(g,wood,3,[-48,-90],[-24,-74],[0,-69],[24,-74],[48,-90]);for(let i=0;i<5;i++){let x=-40+i*20,y=-77+Math.sin(i*Math.PI/4)*12;if(type==='flowerswag')flower(g,x,y+7,9,F);else if(type==='leaves')oval(g,x,y+10,8,15,i%2?T[0]:F,i*.7);else if(type==='streamers')rect(g,x-6,y,12,35,[A,F,cream][i%3],2);else poly(g,[A,F,cream][i%3],[x-9,y],[x+9,y],[x,y+29]);}break;}
 case 'drape':case 'cafe':case 'bambooShade':{
  line(g,wood,4,[-49,-96],[49,-96]);if(type==='bambooShade'){rect(g,-47,-92,94,85,woodLight,3);for(let i=0;i<12;i++)line(g,wood,1.5,[-46,-88+i*7],[46,-88+i*7]);line(g,ink,2,[41,-8],[41,0]);}else{for(const s of [-1,1]){poly(g,A,[s*4,-92],[s*49,-92],[s*46,-7],[s*28,-7],[s*34,-44]);line(g,cream,2,[s*24,-87],[s*34,-44],[s*30,-10]);if(type==='cafe')for(let i=0;i<3;i++)flower(g,s*(28+i*5),-72+i*16,5,F)}}
  break;}
 case 'boots':for(let i=0;i<2;i++){let x=-24+i*36;rect(g,x-12,-74,26,60,A,5);rect(g,x-13,-22,36,20,A,8);rect(g,x-13,-4,36,4,ink,2);rect(g,x-12,-75,26,10,F,3);}break;
 case 'hat':oval(g,0,-20,44,13,woodLight);oval(g,0,-35,25,23,woodLight);line(g,A,5,[-24,-26],[25,-26]);break;
 case 'birdhouse':case 'mail':case 'feeder':{shadow(g,22);rect(g,-5,-68,10,68,wood,2);if(type==='birdhouse'){rect(g,-29,-84,58,51,woodLight,4);poly(g,A,[-35,-83],[0,-105],[35,-83]);oval(g,0,-65,10,10,ink);line(g,wood,4,[-13,-41],[13,-41]);}else if(type==='mail'){rect(g,-33,-88,66,45,A,9);rect(g,10,-84,23,35,F,7);line(g,ink,3,[17,-72],[28,-72]);}else{oval(g,0,-54,34,9,wood);oval(g,0,-57,28,6,F);for(let i=0;i<6;i++)oval(g,-21+i*8,-59,2.5,2.5,ink);}break;}
 case 'rail':case 'trellis':case 'arch':{if(type==='arch'){line(g,wood,8,[-43,0],[-43,-56],[-27,-86],[0,-96],[27,-86],[43,-56],[43,0]);for(let i=0;i<7;i++)flower(g,-42+i*14,-52-Math.sin(i*Math.PI/6)*40,7,F);}else{for(const x of [-43,-15,15,43])rect(g,x-3,-74,7,74,wood,2);for(const y of [-58,-29])line(g,woodLight,7,[-44,y],[44,y]);if(type==='trellis')for(let i=0;i<5;i++)flower(g,-37+i*19,-52+Math.sin(i)*17,7,F);}break;}
 case 'books':for(let i=0;i<4;i++){rect(g,-34+i%2*7,-18-i*17,68-i%2*5,16,[A,T[0],F,wood][i],3);line(g,cream,2,[-24+i%2*7,-13-i*17],[22,-13-i*17])}break;
 case 'mittens':case 'apron':case 'scarf':case 'fan':{
  if(type==='fan'){poly(g,F,[-39,-75],[-22,-91],[0,-96],[23,-92],[39,-75],[0,-20]);for(let i=0;i<6;i++)line(g,woodLight,2,[0,-20],[-31+i*12,-82]);line(g,wood,7,[0,-24],[0,-2]);}
  else if(type==='apron'){poly(g,A,[-13,-88],[13,-88],[42,-13],[-42,-13]);arc(g,wood,3,0,-89,12,10,Math.PI,2*Math.PI);rect(g,-16,-50,32,22,F,4);flower(g,0,-39,7,cream);}
  else if(type==='scarf'){rect(g,-20,-91,24,86,A,5);rect(g,3,-69,24,57,F,5);for(let i=0;i<7;i++)line(g,cream,2,[-16,-84+i*11],[0,-84+i*11]);}
  else for(const x of [-23,23]){oval(g,x,-56,16,28,A);oval(g,x+(x<0?12:-12),-44,9,10,A);rect(g,x-15,-35,30,12,F,3);}break;}
 case 'cup':case 'glass':{shadow(g,25);if(type==='glass'){poly(g,'#b2d2d8',[-23,-72],[23,-72],[16,-4],[-16,-4]);poly(g,F,[-20,-48],[20,-48],[14,-7],[-14,-7]);for(let i=0;i<3;i++)rect(g,-12+i*9,-59+i%2*11,8,9,'#f7f2df99',2);line(g,A,3,[8,-29],[14,-88]);}else{oval(g,0,-3,32,6,cream);arc(g,A,8,26,-39,14,18,-1.4,1.4);rect(g,-27,-70,54,62,A,10);oval(g,0,-69,25,8,ink);oval(g,0,-69,19,5,'#b89561');line(g,'#f4eadb88',2,[-4,-79],[-8,-88],[-4,-99]);}break;}
 case 'plate':case 'fruit':case 'melon':{oval(g,0,-12,44,11,cream);if(type==='melon'){poly(g,'#648d55',[-36,-12],[0,-75],[36,-12]);poly(g,'#d8786e',[-30,-16],[0,-67],[30,-16]);for(let i=0;i<6;i++)oval(g,-18+rnd(i)*37,-25-rnd(i+4)*24,2,3,ink);}else for(let i=0;i<5;i++){let x=-30+i*15,y=-20-rnd(i+o.index)*15;oval(g,x,y,12,12,type==='fruit'?F:[F,cream,gold][i%3]);if(type==='fruit')oval(g,x+2,y-12,5,2,T[0],-.4);}break;}
 case 'sled':case 'boat':case 'wheelbarrow':case 'cart':{shadow(g,42);if(type==='boat'){poly(g,A,[-45,-24],[43,-24],[29,-2],[-28,-2]);line(g,wood,4,[0,-23],[0,-91]);poly(g,cream,[2,-89],[2,-30],[37,-30]);}
 else if(type==='sled'){line(g,wood,6,[-45,-5],[32,-5],[45,-14]);rect(g,-40,-40,78,11,A,3);for(const x of [-28,27])line(g,wood,5,[x,-29],[x,-5]);}
 else{oval(g,-23,-12,13,13,ink);oval(g,-23,-12,7,7,woodLight);poly(g,A,[-42,-56],[28,-56],[17,-24],[-29,-24]);line(g,wood,5,[17,-25],[48,-13]);for(let i=0;i<5;i++)oval(g,-32+i*13,-57-rnd(i)*15,10,10,F);if(type==='cart'){line(g,wood,4,[-34,-56],[-34,-90],[31,-90],[31,-56]);poly(g,F,[-42,-91],[39,-91],[45,-76],[-45,-76]);}}break;}
 case 'logs':case 'toolbox':case 'tools':case 'net':{shadow(g,32);if(type==='logs'){for(let i=0;i<5;i++){const x=-37+i%3*26,y=-13-Math.floor(i/3)*20;rect(g,x,y-10,31,19,wood,8);oval(g,x+3,y,8,9,woodLight);oval(g,x+3,y,4,5,wood);}}
 else if(type==='toolbox'){rect(g,-42,-51,84,47,A,5);arc(g,wood,5,0,-52,22,19,Math.PI,2*Math.PI);for(let i=0;i<3;i++)rect(g,-28+i*22,-76,9,40,wood,2);}
 else{for(let i=0;i<2;i++){let x=-23+i*39;line(g,wood,5,[x,-3],[x,-81]);if(type==='net'){oval(g,x,-85,16,14,'#f0e5d285');arc(g,A,4,x,-85,16,14,0,Math.PI*2);}else{poly(g,A,[x-13,-87],[x+13,-87],[x+7,-64],[x-7,-64]);}}}break;}
 case 'paperstar':case 'butterfly':case 'windchime':case 'bell':case 'moon':case 'fish':case 'kite':{
  if(type==='paperstar'){line(g,wood,2,[0,-98],[0,-72]);star(g,0,-44,32,F);star(g,0,-44,17,cream);}
  else if(type==='moon'){oval(g,0,-46,30,34,F);oval(g,13,-56,27,30,cream);}
  else if(type==='fish'){oval(g,-6,-46,33,19,A);poly(g,F,[20,-46],[44,-66],[44,-26]);oval(g,-25,-50,5,5,cream);oval(g,-26,-50,2,2,ink);for(let i=0;i<3;i++)arc(g,F,2,-8+i*10,-46,7,13,-Math.PI/2,Math.PI/2);}
  else if(type==='kite'){poly(g,A,[0,-91],[38,-54],[0,-17],[-38,-54]);line(g,cream,2,[0,-91],[0,-17]);line(g,cream,2,[-38,-54],[38,-54]);line(g,wood,2,[0,-17],[-8,-8],[3,0]);}
  else if(type==='butterfly'){for(const s of [-1,1]){oval(g,s*20,-56,20,25,F,s*.5);oval(g,s*17,-28,15,17,A,s*.5);}line(g,ink,4,[0,-24],[0,-73]);}
  else{line(g,wood,2,[0,-99],[0,-81]);if(type==='bell'){poly(g,gold,[-24,-35],[-14,-80],[14,-80],[24,-35]);oval(g,0,-34,24,6,woodLight);}else{oval(g,0,-63,23,19,'#bacad6');oval(g,0,-50,20,6,cream);line(g,wood,2,[0,-50],[0,-6]);rect(g,-9,-31,18,26,F,2);}}break;}
 case 'musicbox':rect(g,-40,-38,80,35,woodLight,8);rect(g,-37,-43,74,9,wood,3);flower(g,0,-57,15,F);line(g,wood,3,[0,-42],[0,-60]);break;
 case 'miniTrain':for(let i=0;i<3;i++){let x=-31+i*30;rect(g,x-12,-44,25,29,[A,T[0],F][i],5);rect(g,x-8,-38,16,9,cream,2);for(const a of [-7,7])oval(g,x+a,-13,6,6,ink);}line(g,wood,3,[-46,-6],[46,-6]);break;
 case 'daruma':oval(g,0,-39,30,38,A);oval(g,0,-43,22,23,cream);for(const x of [-9,9])oval(g,x,-43,4,5,ink);line(g,gold,3,[-12,-13],[12,-13]);break;
 case 'rabbit':case 'squirrel':case 'fox':case 'cat':case 'hedgehog':case 'frog':case 'bird':case 'mouse':case 'crab':case 'snowrabbit':animal(g,t,type);break;
 case 'stonepath':for(let i=0;i<3;i++){oval(g,-30+i*30,-10-i%2*16,15,7,woodLight);oval(g,-30+i*30,-13-i%2*16,12,4,cream);}break;
 case 'hut':shadow(g,42);rect(g,-35,-61,70,58,woodLight,5);poly(g,A,[-46,-60],[0,-97],[46,-60]);rect(g,-10,-32,20,29,wood,3);rect(g,14,-49,14,14,cream,2);break;
 case 'table':case 'kotatsu':case 'desk':{
  shadow(g,40);for(const x of [-31,29])rect(g,x,-45,7,44,wood,2);
  if(type==='kotatsu'){poly(g,A,[-36,-58],[36,-58],[47,-7],[-47,-7]);line(g,F,4,[-35,-22],[35,-22]);}
  oval(g,0,-58,43,8,woodLight);if(type==='desk'){rect(g,-22,-75,40,17,cream,2);line(g,ink,2,[-17,-70],[13,-70]);line(g,A,2,[18,-77],[28,-61]);}else{oval(g,0,-64,14,5,cream);oval(g,0,-67,9,4,F);}break;}
 case 'sign':rect(g,-5,-50,10,50,wood,2);rect(g,-41,-83,82,36,woodLight,7);flower(g,0,-65,13,F);break;
 case 'pond':case 'birdbath':case 'fountain':{
  shadow(g,44);if(type==='birdbath'||type==='fountain'){rect(g,-6,-52,12,52,woodLight,3);oval(g,0,-53,37,10,wood);oval(g,0,-56,33,7,'#a0c8d0');if(type==='fountain')for(let i=0;i<3;i++)arc(g,'#d5eef2',3,0,-58,10+i*8,33-i*6,Math.PI,2*Math.PI);}
  else{oval(g,0,-25,47,22,woodLight);oval(g,0,-28,42,17,'#95bcc4');if(season===0)oval(g,0,-29,37,14,'#dceaf0');else{oval(g,-16,-29,14,7,T[0]);flower(g,-15,-29,6,F);oval(g,20,-22,9,4,T[1]);}}break;}
 case 'tulips':{shadow(g,41);rect(g,-44,-19,88,18,woodLight,5);for(let i=0;i<5;i++){let x=-32+i*16,y=-58-rnd(i+o.index)*25;line(g,T[0],3,[x,-18],[x,y]);oval(g,x+5,y+18,11,4,T[1],-.5);poly(g,F,[x-11,y-10],[x-3,y-4],[x+5,y-11],[x+11,y-10],[x+9,y+8],[x-8,y+8]);}break;}
 case 'scarecrow':line(g,wood,5,[0,-3],[0,-87]);line(g,wood,5,[-34,-60],[34,-60]);rect(g,-18,-63,36,41,A,5);oval(g,0,-75,15,15,woodLight);oval(g,0,-88,27,6,wood);rect(g,-14,-99,28,13,wood,3);break;
 case 'globe':case 'vase':{if(type==='vase'){poly(g,A,[-13,-85],[13,-85],[29,-28],[21,-3],[-21,-3],[-29,-28]);oval(g,0,-84,13,4,ink);line(g,T[0],2,[0,-85],[-8,-100]);flower(g,-8,-96,7,F);}else{oval(g,0,-47,32,37,'#bedce2aa');oval(g,0,-47,29,32,'#d7ebe7aa');poly(g,T[1],[-24,-26],[-1,-60],[25,-26]);flower(g,0,-38,8,F);rect(g,-32,-12,64,10,wood,4);}break;}
 case 'pinwheel':{line(g,wood,5,[0,0],[0,-68]);for(let i=0;i<4;i++){let a=tm*.001+i*Math.PI/2;g.save();g.translate(0,-69);g.rotate(a);poly(g,[A,F,cream,T[0]][i],[0,0],[0,-32],[26,-15]);g.restore();}oval(g,0,-69,5,5,cream);break;}
 case 'lights':case 'paperlights':line(g,wood,2,[-49,-90],[-25,-75],[0,-72],[25,-75],[49,-90]);for(let i=0;i<6;i++){let x=-43+i*17,y=-81+Math.sin(i*Math.PI/5)*12;oval(g,x,y+10,type==='paperlights'?8:5,9,i%2?F:cream);}break;
 case 'smallfan':rect(g,-5,-37,10,34,wood,3);oval(g,0,-2,25,5,wood);oval(g,0,-63,29,29,'#c8d6d2');for(let i=0;i<3;i++){let a=tm*.003+i*Math.PI*2/3;oval(g,Math.cos(a)*10,-63+Math.sin(a)*10,14,7,A,a);}oval(g,0,-63,6,6,cream);break;
 case 'clock':rect(g,-28,-92,56,69,wood,10);oval(g,0,-63,22,22,cream);line(g,ink,2,[0,-63],[0,-77]);line(g,ink,2,[0,-63],[12,-59]);line(g,gold,2,[0,-26],[0,-6]);oval(g,Math.sin(tm*.003)*7,-8,6,7,gold);break;
 case 'village':for(let i=0;i<3;i++){let x=-29+i*29,y=-9-i%2*8;rect(g,x-12,y-29,24,29,woodLight,2);poly(g,[A,T[0],F][i],[x-16,y-29],[x,y-49],[x+16,y-29]);rect(g,x-3,y-16,8,10,cream,1);}break;
 case 'dolls':for(let i=0;i<2;i++){let x=-19+i*38;poly(g,i?F:A,[x,-57],[x-17,-2],[x+17,-2]);oval(g,x,-66,12,12,cream);oval(g,x,-78,12,5,ink);oval(g,x-3,-66,1.5,1.5,ink);oval(g,x+3,-66,1.5,1.5,ink);}break;
 case 'bed':rect(g,-45,-44,90,42,wood,6);rect(g,-46,-76,10,74,wood,4);rect(g,-34,-54,78,36,A,6);rect(g,-33,-57,28,18,cream,6);rect(g,-5,-52,48,33,F,6);for(let i=0;i<4;i++)line(g,A,2,[0+i*12,-48],[0+i*12,-24]);break;
 case 'pumpkin':shadow(g,32);for(const x of [-16,16,0])oval(g,x,-32,23,29,'#da9751');line(g,'#728456',5,[0,-57],[6,-76]);if(o.id==='yardlights'){poly(g,ink,[-20,-35],[-11,-46],[-3,-35]);poly(g,ink,[4,-35],[12,-46],[20,-35]);line(g,ink,4,[-14,-20],[0,-14],[14,-20]);}break;
 case 'teapot':case 'pitcher':{shadow(g,36);if(type==='pitcher'){poly(g,'#bcdde2',[-26,-70],[25,-70],[19,-3],[-19,-3]);poly(g,F,[-22,-40],[22,-40],[16,-6],[-16,-6]);arc(g,A,6,27,-43,15,20,-1.5,1.5);poly(g,'#bcdde2',[-26,-70],[-38,-80],[-16,-73]);}else{arc(g,A,7,30,-38,14,19,-1.6,1.6);oval(g,-2,-33,30,29,A);poly(g,A,[-26,-38],[-45,-57],[-47,-45],[-22,-16]);oval(g,0,-61,20,5,F);oval(g,0,-67,5,7,gold);flower(g,-2,-34,8,F);}break;}
 case 'camera':rect(g,-43,-61,86,53,A,8);rect(g,-31,-69,26,10,ink,3);rect(g,14,-55,20,10,cream,2);oval(g,0,-32,21,21,ink);oval(g,0,-32,14,14,'#8da6b3');oval(g,-5,-37,4,4,'#e5eee7');break;
 case 'binoculars':for(const x of [-22,22]){rect(g,x-16,-73,32,63,A,8);oval(g,x,-13,16,10,ink);oval(g,x,-14,10,6,'#92b1be');}rect(g,-10,-57,20,30,ink,3);break;
 case 'postcard':{rect(g,-43,-74,86,65,wood,3);rect(g,-39,-70,78,57,cream,2);rect(g,-35,-66,44,49,t.hill,1);poly(g,T[0],[-35,-17],[-23,-47],[-11,-30],[0,-51],[9,-17]);for(let i=0;i<4;i++)line(g,woodLight,2,[17,-48+i*7],[33,-48+i*7]);rect(g,23,-65,11,13,F,2);break;}
 case 'bottles':for(let i=0;i<3;i++){const x=-29+i*28,h=40+i%2*14;rect(g,x-11,-h,22,h,T[i%2],5);rect(g,x-8,-h-12,16,12,wood,2);rect(g,x-9,-h*.53,18,16,cream,2);oval(g,x,-h*.53+7,4,3,F);}break;
 case 'telescope':{line(g,wood,5,[0,-40],[-22,0]);line(g,wood,5,[0,-40],[23,0]);line(g,wood,5,[0,-40],[3,0]);g.save();g.translate(0,-44);g.rotate(-.46);rect(g,-37,-11,74,22,A,5);rect(g,27,-14,12,28,ink,3);rect(g,-41,-8,9,16,woodLight,2);g.restore();break;}
 case 'station':{shadow(g,46);rect(g,-39,-57,78,55,woodLight,3);poly(g,A,[-46,-57],[0,-88],[46,-57]);rect(g,-8,-34,16,32,wood,2);for(const x of [-29,22])rect(g,x,-39,11,16,cream,2);rect(g,-46,-9,92,7,wood,2);oval(g,0,-64,6,6,cream);break;}
 case 'bridge':{shadow(g,45);arc(g,wood,8,0,-3,43,36,Math.PI,2*Math.PI);for(let i=0;i<6;i++){let x=-39+i*16,y=-4-34*Math.sqrt(Math.max(0,1-(x/43)**2));line(g,woodLight,5,[x,y],[x,y-21]);}arc(g,A,3,0,-23,43,35,Math.PI,2*Math.PI);break;}
 case 'vane':line(g,ink,4,[0,0],[0,-86]);line(g,wood,3,[-33,-54],[33,-54]);poly(g,A,[28,-54],[12,-63],[12,-45]);oval(g,2,-74,15,9,T[0]);oval(g,14,-80,7,7,F);poly(g,A,[19,-80],[29,-76],[19,-74]);line(g,ink,3,[-12,-75],[-27,-87]);break;
 case 'mushrooms':shadow(g,39);for(let i=0;i<4;i++){const x=-30+i*20,y=-20-rnd(i+o.index)*22;rect(g,x-4,y,8,-y,cream,3);oval(g,x,y,13,8,i%2?A:F);for(let j=0;j<3;j++)oval(g,x-6+j*6,y-2,2,2,cream);}break;
 case 'umbrella':rect(g,-28,-30,56,28,woodLight,4);line(g,wood,4,[0,-14],[0,-86]);poly(g,A,[-40,-61],[-30,-76],[0,-92],[30,-76],[40,-61]);line(g,F,2,[0,-90],[0,-61]);break;
 case 'hamper':shadow(g,43);arc(g,wood,5,0,-40,31,30,Math.PI,2*Math.PI);rect(g,-40,-36,80,32,woodLight,5);rect(g,-43,-44,86,10,A,4);for(let i=0;i<5;i++)line(g,wood,2,[-35,-30+i*5],[35,-30+i*5]);line(g,gold,4,[-17,-43],[-17,-7]);line(g,gold,4,[17,-43],[17,-7]);break;
 case 'flock':{for(let i=0;i<4;i++){let x=-35+i*22,y=-64+Math.sin(i*2)*20,wing=3*Math.sin(tm*.005+i);line(g,T[0],3,[x-10,y-3+wing],[x,y+4],[x+10,y-3-wing]);}break;}
 case 'ghost':oval(g,0,-44,30,37,cream);poly(g,cream,[-30,-24],[-30,-2],[-15,-10],[0,-2],[15,-10],[30,-2],[30,-25]);oval(g,-9,-46,3,5,ink);oval(g,9,-46,3,5,ink);break;
 }
}
// Distinct layouts: grouped on the mantle / loft shelves, a usable floor, paths and beds in the garden.
// Seasonal permutations rotate objects within each zone without occupying the door or smoke path.
const positions={
 mantle:[[333,693,36,34],[377,693,36,36],[422,693,36,30],[466,693,36,34],[512,693,36,36],[556,693,36,34],[601,693,36,35],[648,693,36,36]],
 loft:[[337,649,38,39],[386,649,38,38],[429,649,38,35],[584,649,38,35],[632,649,38,39],[680,649,38,36]],
 wall:[[202,770,40,44],[255,770,40,42],[202,817,38,41],[255,817,38,40],[291,817,25,36]],
 floor:[[287,916,39,49],[197,925,31,33],[283,952,30,29]],
 seat:[[794,918,67,94]],seatTop:[[794,897,42,24]],rug:[[760,943,115,25]],table:[[709,918,52,52]],desk:[[853,918,40,56]],bed:[[609,609,102,45]],
 sill:[[743,798,26,27],[779,798,26,27],[815,798,26,27],[843,798,23,25]],
 windowShade:[[781,737,100,78]],windowHang:[[858,767,18,58]],
 threshold:[[990,946,76,17]],porch:[[910,806,33,35],[1070,813,34,35],[910,861,31,47],[1070,870,29,45]],
 extraShelf:[[365,570,35,34],[415,570,35,34],[669,565,38,33]],extraWall:[[302,650,30,33],[720,656,35,35]],ridge:[[1167,775,46,44],[1281,765,55,35],[1500,785,28,49]],leftExtras:[[17,907,27,30],[91,937,32,47],[35,993,37,31]],skyExtra:[[1391,611,82,35]],roof:[[1005,750,102,29]],path:[[1227,1016,98,16]],skyGarden:[[1460,665,58,78]],
 back:[[1140,858,50,65],[1204,850,52,58],[1270,842,53,63],[1338,850,58,69],[1411,840,54,68],[1483,860,50,61],[53,875,42,55]],
 garden:[[1140,910,44,42],[1209,910,45,49],[1278,903,48,44],[1347,914,48,55],[1418,907,50,50],[1489,917,46,45]],
 yard:[[1138,1000,44,44],[1201,972,49,45],[1323,990,54,55],[1390,978,48,48],[1460,1001,50,43],[1505,974,40,44]]
};
const grouped=new Map();for(const r of rows){const group=grouped.get(r[1])||[];group.push(r[0]);grouped.set(r[1],group)}
const slots=id=>{const z=byId.get(id)?.row[1];return z?positions[z]:null};
function slotFor(o,t){const group=grouped.get(o.zone),slots=positions[o.zone],idx=group.indexOf(o.id),offset=seasonGroup(t.key),n=slots.length;let k=(idx+offset)%n;if(group.length>n)throw Error('layout capacity '+o.zone);let [x,y,w,h]=slots[k];
 // The four major themes place the large seating furniture in distinct, usable arrangements.
 if(o.zone==='seat'&&offset===1){x=789;w=66;h=66;}
 if(o.zone==='seat'&&offset===2){x=797;w=61;h=87;}
 if(o.zone==='seat'&&offset===3){x=797;w=66;h=88;}
 if(o.zone==='seatTop'){x=offset===1?789:offset===0?794:797;y=offset===1?904:900;}
 if(o.zone==='table'&&offset===2){x=709;w=47;h=53;}
 if(o.zone==='desk'&&offset===3){x=853;h=50;}
 if(o.zone==='back'&&['arch','trellis','hut'].includes(o.type)){w=Math.min(61,w+9);h+=14;}
 if(o.zone==='yard'&&['cart','wheelbarrow','fountain','pond'].includes(o.type)){w=Math.min(63,w+9);h+=5;}
 if(o.zone==='garden'&&['snowrabbit','tulips','bigPlant','pumpkin','scarecrow'].includes(o.type)){w=Math.min(59,w+9);h+=7;}
 return [x,y,w,h]}
function paint(g,tm,t,owned,claimed,created){if(t.key==='christmas')return;
 // Shelves are functional only when at least one item uses them.
 const loft=grouped.get('loft');if(loft.some(id=>owned.has(id))){shelf(g,382,650,143);shelf(g,632,650,143);}
 if(owned.has('bed'))shelf(g,609,610,113);
 const ordered=['roof','ridge','back','extraShelf','loft','bed','extraWall','wall','windowShade','sill','windowHang','mantle','porch','garden','rug','threshold','table','desk','seat','seatTop','floor','leftExtras','yard','path','skyGarden','skyExtra'];
 const ex=grouped.get('extraShelf');if(ex.some(id=>owned.has(id))){shelf(g,391,571,104);shelf(g,669,566,44);}if(owned.has('herb-bottles'))shelf(g,302,651,34);if(owned.has('telescope'))shelf(g,720,657,39);
 for(const zone of ordered)for(const id of grouped.get(zone)||[]){if(!owned.has(id))continue;const o=objectFor(id,t);let [x,y,w,h]=slotFor(o,t);g.save();g.translate(x,y);g.scale(w/100,h/100);if(created===id)g.globalAlpha=.85;art(g,o,t,tm);g.restore();}
 // The special door rewards get their own three display spots and seasonal interpretations.
 if(claimed>=1){g.save();g.translate(701,763);g.scale(.22,.31);art(g,{type:'paperstar',id:'reward1',index:61},t,tm);g.restore();}
 if(claimed>=2){g.save();g.translate(56,915);g.scale(.42,.43);art(g,{type:['snowrabbit','rabbit','frog','hedgehog'][seasonGroup(t.key)],id:'reward2',index:62},t,tm);g.restore();}
 if(claimed>=3){g.save();g.translate(61,995);g.scale(.66,.78);art(g,{type:['miniPlant','tulips','fern','maple'][seasonGroup(t.key)],id:'reward3',index:63},t,tm);g.restore();}
}
function paintChristmasExtras(g,tm,owned){
 const t={key:'christmas',accent:'#ac5043',flower:'#f0cc82',tree:['#52785e','#85a48b'],hill:'#b4d3df'};
 const ex=grouped.get('extraShelf');if(ex.some(id=>owned.has(id))){shelf(g,391,571,104);shelf(g,669,566,44);}
 if(owned.has('herb-bottles'))shelf(g,302,651,34);if(owned.has('telescope'))shelf(g,742,676,37);
 const winterGround={'distant-station':[1310,858,34,35],'footbridge':[1382,947,46,27],'weather-vane':[1510,934,24,40],'telescope':[742,675,33,34]};
 for(const zone of ['ridge','extraShelf','extraWall','leftExtras','skyExtra'])for(const id of grouped.get(zone)||[]){if(!owned.has(id))continue;const o=objectFor(id,t);const [x,y,w,h]=winterGround[id]||slotFor(o,t);g.save();g.translate(x,y);g.scale(w/100,h/100);art(g,o,t,tm);g.restore();}
}
function validate(){for(const [zone,list] of grouped){if(!positions[zone]||positions[zone].length<list.length)throw Error(zone+': '+list.length+' > '+(positions[zone]?.length||0));}if(new Set(rows.map(r=>r[0])).size!==rows.length)throw Error('duplicate ID');return rows.length;}
if(typeof module!=='undefined'){module.exports={rows,objectFor,validate,seasonGroup,slotFor};return}
validate();globalThis.SeasonDecor={paint,paintChristmasExtras,objectFor,validate};
})();
