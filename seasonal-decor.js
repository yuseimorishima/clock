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
// Each monthly room has its own meaningful collection, rather than just a quarterly palette.
const monthObjects={
yearend:[
"大掃除の箒:broom","年越しの手ぬぐい:cloth","こたつ: kotatsu","雪夜の行灯:andon","藍染の敷物:tatami","歳末の薪束:logs","紙の雪結晶:paperstar","雪かき長靴:boots","格子の障子:shoji","野鳥の餌台:feeder","今年の思い出ノート:books","竹の垣根:rail","お掃除のはたき:broom","玄関のすのこ:deck","年越しそば:soba","薪運びのそり:sled","掃除道具箱:toolbox","みかんのお皿:fruit","門灯の行灯:andon","しめ縄:shimenawa","年越しのオルゴール:musicbox","干菓子の重箱:osechi","年越しの小さな鉄道:miniTrain","こたつ掛け:quilt","除夜の鐘:bell","福招きの猫:cat","年賀状の郵便箱:mail","松の盆栽:miniPlant","歳末の木の門:arch","雪うさぎ:snowrabbit"],
jan:[
"松竹梅の寄せ植え:kadomatsu","獅子舞の飾り:lion","座椅子:zaisu","正月提灯:paperlamp","畳の敷物:tatami","雪の鏡餅:kagamimochi","紅白の折り紙:flags","足袋:boots","障子窓:shoji","小鳥の初詣の鳥居:torii","百人一首:cards","竹垣:rail","羽子板:hagoita","玄関の竹すのこ:deck","甘酒の湯呑み:cup","凧の道具箱:kite","七福神の小箱:osechi","おせちの重箱:osechi","石灯籠:andon","水引のお飾り:shimenawa","こまの玩具:top","お雑煮椀:soba","初日の出の小鉄道:miniTrain","座布団:quilt","福鈴:bell","だるま:daruma","年賀状ポスト:mail","福寿草:miniPlant","鳥居:torii","白い招き猫:cat"],
feb:[
"毛糸のバスケット:knit","氷の結晶額:embroidery","暖かなアームチェア:armchair","氷のキャンドル:glasslamp","厚い羊毛ラグ:quilt","雪のペンギン:penguin","毛糸のつらら:mittens","スノーブーツ:boots","厚手のカーテン:drape","野鳥の巣箱:birdhouse","冬の星座図鑑:books","雪山の丸太柵:rail","手編みのミトン:mittens","毛織り玄関マット:mat","ホットチョコレート:cup","スノーシュー:sled","暖炉用の薪:logs","ハートチョコ:chocolate","氷のランタン:glasslamp","雪結晶:paperstar","雪山オルゴール:musicbox","クッキー缶:plate","雪国の登山列車:miniTrain","分厚い毛布:quilt","山小屋のカウベル:bell","雪のキツネ:fox","山小屋郵便箱:mail","白い水仙:miniPlant","雪のゲート:arch","雪の白ウサギ:snowrabbit"],
mar:[
"梅の盆栽:plum","桃色のひな飾り:dolls","小さな縁台:bench","ぼんぼり:bonbori","麻の敷物:floralrug","菜の花畑:tulips","桃の花の吊り飾り:flowerswag","花柄の草履:boots","桃色の障子:shoji","春を待つ巣箱:birdhouse","花の歳時記:books","菜園の支柱:trellis","ひな祭りの扇:fan","縁側のマット:mat","白桃茶:cup","苗運びの車:wheelbarrow","植木ばさみ:tools","ひなあられ:plate","ひな祭り灯:bonbori","桃の花の折り紙:paperstar","ひな人形のオルゴール:musicbox","ひし餅:hishimochi","梅林の電車:miniTrain","花模様の座布団:quilt","春風の呼び鈴:bell","お内裏様:dolls","桃色の郵便箱:mail","梅の鉢:plum","桃の花アーチ:arch","早春の小鳥:bird"],
apr:[
"桜の枝の花瓶:sakuraVase","押し花の額:flowerframe","花見の縁台:bench","花見ぼんぼり:bonbori","花見の敷物:floralrug","桜草の花壇:tulips","桜の花飾り:flowerswag","花見の籠:hamper","透かし格子の障子:shoji","ツバメの巣:birdhouse","桜の植物図鑑:books","桜の支柱:trellis","花柄巾着:cloth","桜模様の玄関マット:floralrug","桜茶:cup","花見のお弁当箱:hanami","竹の弁当籠:basket","花見団子:dango","桜の下の灯籠:bonbori","桜モビール:butterfly","桜のオルゴール:musicbox","桜もち:hanami","桜並木の列車:miniTrain","桜の座布団:quilt","小さな春風鈴:bell","桜の陶器:sakuraVase","桜色のポスト:mail","桜の鉢:plum","花見の門:arch","ツバメ:bird"],
may:[
"ハーブの寄せ植え:fern","新緑の押し葉額:leafframe","庭仕事ベンチ:bench","庭のランタン:lantern","草原のピクニックラグ:floralrug","チューリップ畑:tulips","鯉のぼりの旗:fish","園芸長靴:boots","格子のカフェカーテン:cafe","鳥の水浴び場:birdbath","植物の観察日記:books","家庭菜園の垣根:trellis","園芸エプロン:apron","編み草の敷物:mat","新茶:cup","苗の手押し車:wheelbarrow","園芸道具:toolbox","柏もち:kashiwa","庭園灯:lantern","折り紙かぶと:kabuto","鳥のオルゴール:musicbox","初夏の苺:fruit","牧場を走る列車:miniTrain","薄い膝掛け:quilt","風車:pinwheel","五月の兜:kabuto","緑のポスト:mail","すずらん:miniPlant","藤棚:arch","草原を走るウサギ:rabbit"],
jun:[
"紫陽花の鉢:hydrangea","雨粒のガラス額:globe","籐の雨休み椅子:wicker","硝子の雨灯:glasslamp","雨の日のラグ:mat","紫陽花の花壇:hydrangea","てるてる坊主:teruteru","長靴:boots","水滴模様カーテン:cafe","雨宿りの巣:birdhouse","雨音の絵本:books","川沿いの柵:rail","折りたたみ傘:umbrella","雨を落とすすのこ:deck","梅ソーダ:glass","小舟:boat","梅の収穫籠:basket","雨粒ゼリー:jelly","しずくの灯:glasslamp","てるてるモビール:teruteru","雨音オルゴール:musicbox","梅のシロップ:fruit","雨の小さな電車:miniTrain","雨宿りひざ掛け:quilt","雨の音の風鈴:windchime","カタツムリ:snail","雨色ポスト:mail","紫陽花小鉢:hydrangea","川の木橋:bridge","カエル:frog"],
jul:[
"七夕の笹飾り:tanabata","星の刺繍:embroidery","竹の椅子:wicker","七夕提灯:paperlamp","涼しい畳:tatami","笹の小径:tanabata","願い事の短冊:streamers","竹の草履:boots","竹すだれ:bambooShade","竹の水鉢:pond","天体観察ノート:books","竹柵:rail","団扇:fan","縁側すのこ:deck","冷たい麦茶:glass","天の川の小舟:boat","竹製の籠:basket","星型のゼリー:jelly","星の紙灯:paperlamp","星の吹き流し:paperstar","流れ星オルゴール:musicbox","七夕そうめん:soba","星空列車:miniTrain","涼しい座布団:quilt","竹の風鈴:windchime","織姫と彦星:dolls","短冊の郵便箱:mail","笹の鉢:tanabata","竹の門:arch","蛍の小瓶:globe"],
aug:[
"ひまわりの花束:sunflower","貝殻の額:shellframe","ビーチチェア:deckchair","ガラスのランタン:glasslamp","縁側の敷物:tatami","ミニひまわり畑:sunflower","夏祭りの提灯:paperlights","麦わら帽子:hat","白い日よけ:awning","水浴びの小鳥:birdbath","昆虫図鑑:books","浜辺の白い柵:rail","朝顔の団扇:fan","木のすのこ:deck","ラムネ:ramune","海辺のボート:boat","虫取り道具:net","かき氷:kakigori","夏祭りの屋台灯:paperlamp","風車:pinwheel","貝殻のオルゴール:musicbox","すいか:melon","海辺のローカル線:miniTrain","夏のクッション:quilt","硝子風鈴:windchime","カニ:crab","青い郵便箱:mail","朝顔鉢:morningglory","つる草のパーゴラ:arch","昼寝の猫:cat"],
sep:[
"すすきの花瓶:susuki","満月の額:moon","月を見る座椅子:zaisu","月見の行灯:andon","畳の敷物:tatami","すすきの野原:susuki","月と雁の飾り:leaves","布の履物:boots","月見の障子:shoji","野鳥の餌台:feeder","月の観察ノート:books","野原の竹柵:rail","月を描いた団扇:fan","秋草の玄関マット:mat","栗茶:cup","実りの手押し車:wheelbarrow","栗拾いの籠:basket","月見団子:dango","十五夜の灯籠:andon","お月さま:moon","月のオルゴール:musicbox","栗の甘露煮:fruit","月夜の鉄道:miniTrain","夜風の膝掛け:quilt","風の呼び鈴:bell","月のうさぎ:rabbit","月見の手紙箱:mail","秋の草花:miniPlant","すすきの門:arch","雁の置物:bird"],
oct:[
"大きなかぼちゃ:pumpkin","おばけの額:ghost","古いロッキングチェア:rocker","ジャック灯:jack","ハロウィンのラグ:quilt","かぼちゃ畑:pumpkin","コウモリのガーランド:bat","魔女のブーツ:boots","夜色のカーテン:drape","ハロウィンの巣箱:birdhouse","魔法の本:books","古い木柵:rail","魔女の帽子:witchhat","玄関のおばけマット:mat","かぼちゃラテ:cup","かぼちゃ荷車:wheelbarrow","お菓子の籠:basket","キャンディーセット:candy","かぼちゃの灯:jack","コウモリの吊り飾り:bat","不思議なオルゴール:musicbox","かぼちゃパイ:plate","おばけ列車:miniTrain","チェックの膝掛け:quilt","魔女の小鈴:bell","小さなおばけ:ghost","古いポスト:mail","赤い実の鉢:miniPlant","ハロウィンアーチ:arch","黒猫:cat"],
nov:[
"紅葉の盆栽:maple","紅葉の額:leafframe","木のロッキングチェア:rocker","落ち葉のランプ:lantern","木の実柄の敷物:quilt","きのこの森:mushrooms","紅葉の葉飾り:leaves","革の散歩靴:boots","紅葉柄のカーテン:drape","鳥の木の実台:feeder","秋の森の図鑑:books","古木の柵:rail","厚いマフラー:scarf","どんぐりの玄関敷物:mat","ほうじ茶:cup","りんご収穫車:wheelbarrow","木の実の籠:basket","栗まんじゅう:plate","木の実の灯籠:lantern","松ぼっくり飾り:pinecone","木の実オルゴール:musicbox","焼き栗:roastnuts","紅葉を走る山の列車:miniTrain","手編みの膝掛け:quilt","木の呼び鈴:bell","リスの木彫り:squirrel","木の郵便箱:mail","紅葉の鉢:maple","葡萄の門:arch","ハリネズミ:hedgehog"]
};
const monthRemainder={
yearend:"雪の飛び石:stonepath|大掃除の物置:hut|冬の松の鉢:miniPlant|雪の町の絵:landscape|年越しこたつ:kotatsu|蝋燭の灯:candle|雪かきスコップ:tools|紅白の旗:flags|迎春の木札:sign|みかんの籠:basket|冬鳥の餌台:feeder|白い雪うさぎ:snowrabbit|年越しの木小屋:hut|雪の風鈴:windchime|雪積もる小池:pond|年末の雪村瓶:globe|凧の風車:pinwheel|軒の小さな灯:lights|年越しそば屋台:cart|折り紙の星:paperstar|年末の振り子時計:clock|雪の町の模型:village|年賀状机:desk|夜空の星飾り:paperstar|雪の眠るキツネ:fox|雪かき道具:tools|ぞうきん:cloth|置き鏡餅:kagamimochi|年末の凧:kite|洗いたての布団:bed|温かい急須:teapot|思い出のカメラ:camera|年賀状:postcard|お掃除の小瓶:bottles|星空の望遠鏡:telescope|年末の駅舎:station|雪の橋:bridge|冬の風見鶏:vane|冬の実:mushrooms|長傘:umbrella|年越しの弁当籠:hamper|冬空の鳥:flock",
jan:"石畳の参道:stonepath|小さな祠:hut|松の鉢:miniPlant|初日の出の額:landscape|お正月のこたつ:kotatsu|正月の行灯:andon|羽根つき道具:hagoita|水引の短冊:streamers|迎春の木札:sign|福袋の籠:hamper|石の水鉢:birdbath|干支の白ウサギ:rabbit|初詣の茶店:hut|福の鈴:bell|庭の池:pond|初日の出の硝子玉:globe|こま:top|紅白の軒提灯:paperlights|甘酒屋台:cart|扇子:fan|初夢の時計:clock|神社の町模型:village|書き初め机:desk|白い鏡餅:kagamimochi|雪のキツネ:fox|凧の竹竿:kite|小さい達磨:daruma|獅子舞人形:lion|空の凧:kite|和の布団:bed|お屠蘇の急須:teapot|初詣カメラ:camera|初日の出の絵葉書:postcard|金平糖の瓶:bottles|初夢望遠鏡:telescope|初詣の駅:station|神社の太鼓橋:bridge|福鳥の風見鶏:vane|福寿草の花壇:tulips|和傘:umbrella|おせちの籠:hamper|初空の鶴:flock",
feb:"雪山の踏み石:stonepath|スキー小屋:hut|雪の水仙:miniPlant|雪山の絵:landscape|ココアの台:table|冬夜の蝋燭:candle|スノースコップ:tools|ハートの旗:flags|雪山の看板:sign|毛糸の籠:knit|冬鳥の餌台:feeder|雪だるまの小像:snowrabbit|雪山のロッジ:hut|氷のモビール:paperstar|凍った湖:pond|スノードーム:globe|雪風車:pinwheel|つららの灯:lights|ホットチョコ屋台:cart|雪星:paperstar|山小屋の鳩時計:clock|冬山の村模型:village|チョコ作りの机:desk|小さなチョコ箱:osechi|眠る雪キツネ:fox|スキー板:tools|毛糸の雪うさぎ:snowrabbit|豆まきの籠:basket|雪空の凧:kite|厚手の掛け布団:bed|ココアポット:teapot|雪景色カメラ:camera|雪山絵葉書:postcard|チョコの小瓶:bottles|星の望遠鏡:telescope|登山鉄道駅:station|雪の谷橋:bridge|山の風見鶏:vane|雪の白い実:mushrooms|冬の傘:umbrella|山小屋弁当:hamper|雪山の群鳥:flock",
mar:"梅花の飛び石:stonepath|苗の小屋:hut|桃の小鉢:plum|梅林の額:landscape|ひな壇の台:table|桃のぼんぼり:bonbori|苗の小スコップ:tools|桃の花ガーランド:flowerswag|ひな祭りの木札:sign|春の花摘み籠:basket|小鳥の餌皿:feeder|桃のウサギ:rabbit|花咲く小民家:hut|桃の風鈴:windchime|春の池:pond|梅のテラリウム:globe|桃風車:pinwheel|ぼんぼりの軒灯:paperlights|ひなあられ屋台:cart|桃の花吊り鉢:plum|春の花時計:clock|桃の町模型:village|絵手紙机:desk|ひし餅の模型:hishimochi|昼寝のウサギ:rabbit|園芸用支柱:tools|布の小雛:dolls|ひな人形:dolls|梅林の小鳥:bird|桃模様のベッド:bed|桃茶ポット:teapot|梅観察カメラ:camera|ひな祭り絵葉書:postcard|花の種瓶:bottles|野鳥の双眼鏡:binoculars|梅の駅舎:station|春の小橋:bridge|小鳥の風見鶏:vane|菜の花花壇:tulips|花の傘:umbrella|ひな祭り弁当:hanami|春の渡り鳥:flock",
apr:"桜の飛び石:stonepath|花見の東屋:hut|桜の小枝:sakuraVase|桜並木の額:landscape|花見テーブル:table|桜のキャンドル:candle|花見の熊手:tools|桜の花旗:flowerswag|桜の木札:sign|お花見籠:hamper|花びらの水鉢:birdbath|桜蝶:butterfly|桜の茶屋:hut|桜の花モビール:flowerswag|花びらの池:pond|桜の硝子瓶:globe|桜色風車:pinwheel|桜の軒灯:lights|団子屋台:cart|桜の花吊り鉢:miniPlant|桜花時計:clock|桜町の模型:village|花見スケッチ机:desk|小さな桜の花瓶:sakuraVase|草むらで寝る猫:cat|庭のつる支柱:tools|桜の布ウサギ:rabbit|三色団子:dango|桜空の燕:bird|桜色の寝具:bed|花びら茶器:teapot|花見カメラ:camera|桜の絵葉書:postcard|桜のシロップ瓶:bottles|花見双眼鏡:binoculars|桜並木駅:station|花見橋:bridge|燕の風見鶏:vane|桜草花壇:tulips|花びら日傘:umbrella|お花見弁当:hanami|燕たち:flock",
may:"新緑の石畳:stonepath|園芸温室:hut|すずらんの小鉢:miniPlant|牧場の絵:landscape|庭の茶テーブル:table|ハーブ灯:candle|花壇スコップ:tools|鯉のぼり旗:fish|庭の標識:sign|野菜の籠:basket|鳥の水浴び鉢:birdbath|小鳥の置物:bird|牧場の木小屋:hut|新緑の風鈴:windchime|庭の噴水:fountain|新芽の瓶:globe|緑の風車:pinwheel|若葉の軒灯:lights|新茶屋台:cart|藤の花の吊り鉢:miniPlant|緑の花時計:clock|牧場の模型:village|園芸作業机:desk|小さな兜:kabuto|日なたの猫:cat|菜園の支柱:tools|鯉の小物:fish|菖蒲の花瓶:miniPlant|鯉のぼり:fish|爽やかな寝具:bed|新茶の急須:teapot|花畑カメラ:camera|牧場絵葉書:postcard|ハーブの小瓶:bottles|野鳥双眼鏡:binoculars|牧場の駅:station|草原の橋:bridge|牧場の風見鶏:vane|すずらん花壇:tulips|草原の日傘:umbrella|ピクニック籠:hamper|草原の小鳥:flock",
jun:"雨の石畳:stonepath|雨宿り小屋:hut|紫陽花の小鉢:hydrangea|雨景色の絵:landscape|読書テーブル:table|しずくの硝子灯:glasslamp|折り畳み傘:umbrella|雨粒の青旗:flags|雨宿りの木札:sign|梅の籠:basket|小さな睡蓮池:pond|かたつむり:snail|水辺の小屋:hut|雫の風鈴:windchime|雨の噴水:fountain|雨粒のテラリウム:globe|水車:pinwheel|雨の軒灯:lights|梅ソーダ屋台:cart|てるてる飾り:teruteru|雨音時計:clock|雨の町の模型:village|読書机:desk|雨粒のガラス瓶:globe|雨宿りカエル:frog|雨の日道具:umbrella|小さなかたつむり:snail|梅のゼリー:jelly|雨上がりの小鳥:bird|涼しいベッド:bed|冷茶ポット:pitcher|雨景色カメラ:camera|紫陽花の絵葉書:postcard|梅シロップ:bottles|雨上がりの双眼鏡:binoculars|雨の駅舎:station|川の橋:bridge|雨の風見鶏:vane|湿った森のきのこ:mushrooms|透明傘:umbrella|雨の日ランチ:hamper|雨上がりの鳥:flock",
jul:"竹の小径:deck|七夕の東屋:hut|笹の小鉢:tanabata|天の川の絵:landscape|七夕テーブル:table|星の灯:paperlamp|竹の虫取り網:net|星祭りの旗:flags|七夕の木札:sign|竹の弁当籠:hamper|蛍の水鉢:pond|蛍の硝子瓶:globe|七夕の茶店:hut|硝子の星風鈴:windchime|天の川池:pond|星のテラリウム:globe|星風車:pinwheel|短冊の軒灯:paperlights|そうめん屋台:cart|星の吊り飾り:paperstar|七夕の時計:clock|星祭りの村模型:village|願いを書く机:desk|小さな星ゼリー:jelly|夏の小鳥:bird|竹の虫取り道具:net|小さな星:paperstar|彦星の小人形:dolls|星の凧:kite|夏の薄い寝具:bed|ガラスの麦茶器:pitcher|星祭りカメラ:camera|天の川絵葉書:postcard|星砂の瓶:bottles|天体望遠鏡:telescope|星空の駅:station|天の川橋:bridge|星の風見鶏:vane|笹の花壇:tanabata|竹の日傘:umbrella|七夕の竹弁当:hamper|夜空の小鳥:flock",
aug:"浜辺の木道:deck|海辺の日陰小屋:hut|朝顔の小鉢:morningglory|海景色の絵:landscape|浜辺の藤テーブル:table|海色のランタン:glasslamp|釣竿:net|夏祭り旗:flags|海辺の標識:sign|すいかの籠:melon|海鳥の水鉢:birdbath|浜辺のカニ:crab|海辺の白い家:hut|ガラス風鈴:windchime|海の小噴水:fountain|貝殻の瓶:globe|海風の風車:pinwheel|夏祭り提灯:paperlights|かき氷屋台:cart|小さな扇風機:smallfan|船の時計:clock|港町の模型:village|絵日記机:desk|貝殻のガラス飾り:shellframe|木陰の猫:cat|釣り道具:net|小さなカニ:crab|ラムネ瓶:ramune|海のカモメ:bird|夏の薄掛けベッド:bed|冷茶のピッチャー:pitcher|海カメラ:camera|海の絵葉書:postcard|ラムネの小瓶:bottles|船を見る望遠鏡:telescope|海辺の駅:station|海の桟橋:bridge|海鳥の風見鶏:vane|ひまわりの花壇:sunflower|ビーチパラソル:umbrella|海辺ランチ籠:hamper|カモメの群れ:flock",
sep:"月見の飛び石:stonepath|月見の東屋:hut|すすきの小鉢:susuki|十五夜の絵:landscape|月見の卓:table|月の行灯:andon|収穫の小熊手:tools|秋草の飾り:leaves|月見の木札:sign|栗の籠:basket|秋の鳥の餌台:feeder|月うさぎ:rabbit|月見の茶店:hut|月の吊り飾り:moon|月を映す池:pond|硝子の満月:globe|秋風車:pinwheel|十五夜の軒灯:paperlights|団子屋台:cart|すすきの小飾り:susuki|月の振り子時計:clock|月夜の村模型:village|俳句の机:desk|満月の硝子飾り:moon|草むらのウサギ:rabbit|栗拾いの道具:tools|月うさぎの人形:rabbit|小さな満月:moon|秋空の雁:bird|秋の寝具:bed|栗茶の急須:teapot|月見カメラ:camera|満月の絵葉書:postcard|栗の蜜瓶:bottles|月見望遠鏡:telescope|月夜の駅:station|月見橋:bridge|雁の風見鶏:vane|すすきの群生:susuki|秋雨の傘:umbrella|月見弁当:hamper|渡る雁:flock",
oct:"古い石畳:stonepath|魔女の小屋:hut|赤い実の小鉢:miniPlant|月夜の森の絵:landscape|魔女の小卓:table|かぼちゃキャンドル:jack|落ち葉の箒:broom|コウモリの旗:bat|かぼちゃの看板:sign|お菓子籠:candy|おばけの水鉢:pond|かぼちゃ頭:jack|お菓子の家:hut|コウモリ吊り飾り:bat|不思議な池:pond|おばけの硝子瓶:globe|魔女の風車:pinwheel|かぼちゃの軒灯:paperlights|お菓子の屋台:cart|魔女帽子:witchhat|不思議な時計:clock|ハロウィン街模型:village|魔法書を書く机:desk|小さいジャック灯:jack|木陰の黒猫:cat|古い箒:broom|ぬいぐるみ黒猫:cat|キャンディー:candy|コウモリ:bat|魔女のベッド:bed|かぼちゃポット:teapot|夜のカメラ:camera|ハロウィン絵葉書:postcard|魔法の小瓶:bottles|月夜の望遠鏡:telescope|おばけの駅:station|古い木橋:bridge|夜の風見鳥:vane|魔女のきのこ:mushrooms|魔女の日傘:umbrella|お菓子の箱:hamper|コウモリの群れ:flock",
nov:"落ち葉の飛び石:stonepath|栗の小屋:hut|紅葉の小鉢:maple|紅葉の山の絵:landscape|読書の木テーブル:table|琥珀の蝋燭:candle|落ち葉の熊手:tools|木の実の飾り:leaves|栗の木札:sign|りんごの籠:fruit|どんぐりの餌台:feeder|小さなリス:squirrel|森の木小屋:hut|木の葉の風鈴:windchime|落ち葉の池:pond|紅葉の硝子瓶:globe|紅葉の風車:pinwheel|琥珀の軒灯:lights|焼き栗屋台:cart|紅葉の吹き流し:leaves|森の鳩時計:clock|紅葉の山里模型:village|秋の読書机:desk|焼き栗のお皿:roastnuts|丸まるハリネズミ:hedgehog|薪割り道具:tools|木彫りのリス:squirrel|小さな松ぼっくり:pinecone|紅葉の凧:kite|厚い秋の寝具:bed|ほうじ茶の急須:teapot|紅葉カメラ:camera|紅葉の絵葉書:postcard|木の実のシロップ:bottles|紅葉観察双眼鏡:binoculars|紅葉山の駅:station|渓谷の橋:bridge|秋風の風見鶏:vane|森のきのこ:mushrooms|落ち葉の傘:umbrella|収穫の籠:hamper|秋の渡り鳥:flock"
};

const monthFull=Object.fromEntries(Object.entries(monthObjects).map(([key,first])=>[key,first.concat(monthRemainder[key].split("|"))]));
const monthlySignature=(id,t)=>{const i=byId.get(id)?.i;const arr=monthFull[t.key];return arr&&i<arr.length?arr[i]?.replace(': ',':'):null};

function objectFor(id,theme){
 const e=byId.get(id);if(!e)return null;
 const [name,type]=(monthlySignature(id,theme)||monthly[theme.key]?.[id]||e.row[2+seasonGroup(theme.key)]).split(':');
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
function pathKabuto(g,A,F){oval(g,0,-10,37,7,wood);oval(g,0,-28,30,29,A);poly(g,ink,[-33,-28],[33,-28],[40,-9],[-40,-9]);poly(g,gold,[-7,-50],[-30,-89],[-21,-50],[0,-29],[22,-51],[31,-89],[8,-50]);oval(g,0,-36,7,7,F)}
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
 case 'broom':{line(g,wood,5,[0,0],[17,-87]);poly(g,'#bc9760',[-17,-27],[17,-27],[29,-2],[-25,-2]);for(let k=0;k<8;k++)line(g,'#8b6c42',1,[-20+k*6,-3],[-11+k*3,-26]);break;}
 case 'cloth':{poly(g,A,[-35,-77],[32,-77],[32,-9],[-35,-9]);for(let y=-70;y<-12;y+=12)line(g,F,2,[-32,y],[29,y]);break;}
 case 'shoji':{rect(g,-48,-91,96,87,wood,4);rect(g,-44,-86,88,77,'#f6e6c5',1);for(let x=-25;x<46;x+=23)line(g,wood,2,[x,-86],[x,-9]);for(let y=-66;y<-11;y+=20)line(g,wood,2,[-44,y],[44,y]);break;}
 case 'soba':{oval(g,0,-11,39,9,'#8a563d');poly(g,'#875038',[-43,-39],[43,-39],[31,-8],[-31,-8]);oval(g,0,-40,43,13,'#5b4030');oval(g,0,-40,34,9,'#b99865');for(let i=0;i<7;i++)arc(g,'#ead2a0',2,-10+i*3,-40,16,5,0,Math.PI*2);line(g,wood,3,[-30,-62],[20,-32]);line(g,woodLight,3,[-25,-65],[25,-35]);break;}
 case 'osechi':{rect(g,-42,-58,84,53,'#7e443a',4);rect(g,-38,-55,76,7,gold,2);rect(g,-34,-50,68,39,'#4a392f',3);for(let i=0;i<6;i++){let x=-22+i%3*22,y=-43+Math.floor(i/3)*19;oval(g,x,y,9,7,['#dd9146','#f2e1b6','#8c9b62'][i%3]);}break;}
 case 'shimenawa':{oval(g,0,-49,37,30,'#c4a264');oval(g,0,-49,24,18,cream);for(let k=0;k<14;k++){let a=k*6.283/14;line(g,'#8f7049',2,[Math.cos(a)*26,-49+Math.sin(a)*21],[Math.cos(a+.24)*35,-49+Math.sin(a+.24)*28]);}for(let d of [-1,1])poly(g,cream,[d*14,-24],[d*24,-18],[d*17,-9],[d*25,0],[d*8,-7],[d*12,-15]);break;}
 case 'kadomatsu':{poly(g,woodLight,[-29,-28],[29,-28],[24,-3],[-24,-3]);for(let i=0;i<3;i++){let x=-15+i*15,y=-66-i%2*22;rect(g,x-6,y,12,-y-24,'#6d9458',2);oval(g,x,y,7,4,'#e9d9a4',-.4);}for(let i=0;i<9;i++)line(g,'#496d49',2,[0,-27],[(i-4)*7,-45-Math.abs(4-i)*3]);break;}
 case 'lion':{rect(g,-42,-66,84,54,'#bc5140',8);oval(g,0,-45,25,18,'#e3b65d');oval(g,-23,-60,13,13,'#f2e1c2');oval(g,23,-60,13,13,'#f2e1c2');oval(g,-23,-60,5,5,ink);oval(g,23,-60,5,5,ink);rect(g,-25,-27,50,16,cream,3);for(let i=0;i<5;i++)line(g,wood,1,[-16+i*8,-26],[-16+i*8,-12]);break;}
 case 'zaisu':{rect(g,-36,-81,72,53,A,13);rect(g,-43,-35,86,28,F,9);rect(g,-43,-13,86,8,wood,3);break;}
 case 'kagamimochi':{rect(g,-34,-5,68,6,wood,2);rect(g,-26,-16,52,12,woodLight,2);oval(g,0,-29,34,16,'#f1e7d2');oval(g,0,-50,25,13,'#fff3dc');oval(g,0,-67,10,10,'#e59c4c');oval(g,6,-76,8,3,'#6f9857',-.45);break;}
 case 'torii':{for(const x of [-30,30])rect(g,x-5,-85,10,85,'#a95243',2);rect(g,-43,-64,86,7,'#b76450',2);poly(g,ink,[-48,-96],[0,-89],[48,-96],[45,-84],[-45,-84]);rect(g,-43,-80,86,6,'#b75e48',2);break;}
 case 'cards':{for(let i=0;i<4;i++){g.save();g.translate(-27+i*17,-9);g.rotate((i-1.5)*.12);rect(g,-14,-50,28,47,cream,3);for(let j=0;j<4;j++)line(g,ink,1,[-7+j*4,-40],[-7+j*4,-24]);oval(g,0,-12,7,4,F);g.restore();}break;}
 case 'hagoita':{poly(g,woodLight,[-31,-91],[31,-91],[23,-25],[9,-19],[7,0],[-7,0],[-9,-19],[-23,-25]);flower(g,0,-61,17,A);flower(g,8,-37,10,F);break;}
 case 'top':{oval(g,0,-29,38,14,A);poly(g,F,[-38,-30],[38,-30],[0,-2]);rect(g,-4,-63,8,29,wood,2);oval(g,0,-30,25,5,cream);break;}
 case 'penguin':{oval(g,0,-43,29,43,'#63767d');oval(g,0,-32,20,29,cream);oval(g,-10,-59,3,4,ink);oval(g,10,-59,3,4,ink);poly(g,gold,[-5,-54],[5,-54],[0,-46]);for(let a of [-1,1])oval(g,a*15,-4,14,5,gold);break;}
 case 'chocolate':{for(let i=0;i<3;i++){let x=-26+i*26,y=-30-i%2*11;oval(g,x-6,y,10,10,'#985e43');oval(g,x+6,y,10,10,'#985e43');poly(g,'#985e43',[x-14,y],[x+14,y],[x,y+19]);line(g,'#deb28f',2,[x-8,y-3],[x+6,y+7]);}break;}
 case 'plum':case 'sakuraVase':{if(type==='plum'){pot(g,A);}else{oval(g,0,-22,22,22,'#d2c8b6');rect(g,-11,-51,22,24,'#d2c8b6',3);}for(let i=0;i<5;i++){let x=-32+i*16,y=-56-rnd(i+o.index)*29;line(g,wood,2,[0,-38],[x,y]);for(let j=0;j<3;j++)flower(g,x+(j-1)*8,y+j%2*7,8,j%2?F:'#efd0cb','#ca9d79');}break;}
 case 'bonbori':{line(g,wood,5,[0,0],[0,-63]);oval(g,0,-5,26,5,wood);oval(g,0,-68,29,28,'#f6d6c4');for(let i=0;i<5;i++)line(g,A,1.5,[-20+i*10,-87],[-20+i*10,-49]);rect(g,-24,-94,48,5,wood,2);rect(g,-24,-45,48,5,wood,2);break;}
 case 'hishimochi':{poly(g,'#779567',[-37,-20],[0,-34],[37,-20],[0,-5]);poly(g,cream,[-37,-30],[0,-44],[37,-30],[0,-15]);poly(g,'#e3a5ae',[-37,-40],[0,-54],[37,-40],[0,-25]);break;}
 case 'hanami':{rect(g,-42,-48,84,43,wood,5);rect(g,-36,-45,72,34,cream,2);for(let i=0;i<3;i++){oval(g,-22+i*22,-27,10,11,['#f5e1d3','#aaba88','#e6a9b6'][i]);}break;}
 case 'dango':{line(g,wood,3,[-29,-4],[28,-78]);for(let i=0;i<3;i++)oval(g,-14+i*15,-23-i*20,12,12,['#9fb980','#f5ead6','#e4afb6'][i]);break;}
 case 'kashiwa':{oval(g,0,-24,40,17,'#6f9667',-.24);oval(g,0,-32,22,15,cream);line(g,'#a4be8a',2,[-30,-14],[28,-35]);break;}
 case 'kabuto':{pathKabuto(g,A,F);break;}
 case 'hydrangea':{pot(g,woodLight);for(let i=0;i<4;i++){let x=-22+(i%2)*44,y=-54-Math.floor(i/2)*23;line(g,leaf,3,[0,-35],[x,y]);oval(g,x,y,21,16,'#688f77');for(let j=0;j<14;j++)flower(g,x+(rnd(i*14+j)-.5)*31,y+(rnd(i+j+70)-.5)*24,4,j%2?'#a6b0db':'#bba4d5',cream);}break;}
 case 'teruteru':{line(g,wood,1,[0,-98],[0,-81]);oval(g,0,-68,18,18,cream);poly(g,cream,[-10,-56],[10,-56],[29,-5],[-29,-5]);line(g,A,3,[-10,-50],[10,-50]);oval(g,-6,-69,2,2,ink);oval(g,6,-69,2,2,ink);break;}
 case 'jelly':{oval(g,0,-5,39,7,cream);poly(g,A,[-26,-44],[26,-44],[32,-8],[-32,-8]);oval(g,0,-44,26,9,F);oval(g,0,-44,14,4,cream);break;}
 case 'snail':{oval(g,0,-16,36,12,'#a7b987');oval(g,-6,-37,24,24,'#c6a170');arc(g,wood,3,-6,-37,15,15,0,Math.PI*1.8);oval(g,27,-26,11,11,'#acbc8a');line(g,leaf,2,[20,-36],[18,-50]);line(g,leaf,2,[32,-35],[37,-48]);break;}
 case 'tanabata':{line(g,'#6f975d',5,[0,-2],[9,-94]);for(let i=0;i<5;i++){let y=-23-i*15,x=i%2?26:-26;line(g,'#6f975d',2,[i,-20-i*15],[x,y-8]);oval(g,x,y-8,18,4,'#9ab97c',i%2?-.4:.4);rect(g,x-4,y,9,22,[A,F,'#d6b96c','#c98f9d'][i%4],1);}break;}
 case 'sunflower':{pot(g,woodLight);for(let i=0;i<3;i++){let x=-23+i*23,y=-61-i%2*17;line(g,leaf,4,[0,-38],[x,y]);oval(g,x+8,y+19,11,5,leaf,-.5);flower(g,x,y,17,'#eec44f','#835b36',10);}break;}
 case 'deckchair':{line(g,wood,6,[-36,0],[31,-78]);line(g,wood,6,[30,0],[-20,-48]);poly(g,A,[-25,-65],[31,-77],[8,-25],[-40,-21]);for(let k=0;k<4;k++)line(g,cream,3,[-22+k*12,-61-k*2],[-34+k*12,-25]);break;}
 case 'awning':{poly(g,A,[-45,-88],[45,-88],[50,-50],[-50,-50]);for(let i=0;i<5;i++)poly(g,cream,[-41+i*19,-88],[-32+i*19,-88],[-31+i*19,-50],[-41+i*19,-50]);break;}
 case 'ramune':{rect(g,-21,-61,42,59,'#8ab8c5',9);rect(g,-13,-83,26,24,'#a6d2d7',5);rect(g,-15,-87,30,7,'#e8e8dc',2);oval(g,0,-68,8,8,'#f2ece2');rect(g,-19,-38,38,21,cream,3);oval(g,0,-27,8,7,A);break;}
 case 'kakigori':{poly(g,A,[-38,-29],[38,-29],[18,-3],[-18,-3]);oval(g,0,-30,38,10,cream);oval(g,0,-48,31,26,'#f9eadc');for(let k=0;k<18;k++)oval(g,(rnd(k)-.5)*43,-45-rnd(k+9)*22,4,3,F);line(g,woodLight,2,[27,-30],[37,-76]);break;}
 case 'susuki':{pot(g,woodLight);for(let i=0;i<7;i++){let x=-29+i*10,y=-67-rnd(i+2)*22;line(g,'#9a885e',2,[0,-34],[x,y]);oval(g,x,y,4,15,'#e0cb94',i%2?.35:-.35);}break;}
 case 'jack':{oval(g,0,-35,39,31,'#b46936');oval(g,-12,-35,25,32,'#db9144');oval(g,12,-35,25,32,'#e5a34c');line(g,leaf,5,[0,-64],[5,-79]);poly(g,'#6b412f',[-20,-43],[-8,-57],[-2,-43]);poly(g,'#6b412f',[2,-43],[12,-57],[22,-43]);poly(g,'#6b412f',[-22,-28],[0,-17],[22,-28],[15,-11],[-16,-11]);break;}
 case 'bat':{poly(g,'#6b5366',[-45,-71],[-24,-59],[-9,-71],[0,-57],[9,-71],[24,-59],[45,-71],[37,-41],[20,-48],[13,-30],[0,-41],[-13,-30],[-20,-48],[-37,-41]);oval(g,0,-50,9,13,'#6b5366');for(let x of [-4,4])oval(g,x,-53,1.8,2,cream);break;}
 case 'witchhat':{oval(g,0,-9,44,10,'#534354');poly(g,'#695268',[-28,-12],[-12,-60],[15,-97],[9,-48],[27,-12]);rect(g,-27,-23,54,10,A,1);rect(g,-7,-25,14,13,gold,2);break;}
 case 'candy':{for(let i=0;i<4;i++){let x=-30+i*20,y=-21-i%2*20;oval(g,x,y,10,10,i%2?F:A);poly(g,cream,[x-8,y],[x-20,y-9],[x-20,y+9]);poly(g,cream,[x+8,y],[x+20,y-9],[x+20,y+9]);}break;}
 case 'pinecone':case 'roastnuts':{for(let i=0;i<3;i++){let x=-26+i*26,y=-22-i%2*14;oval(g,x,y,12,18,'#936444');for(let k=0;k<4;k++)line(g,'#c39566',2,[x-8,y-10+k*6],[x,y-5+k*6],[x+8,y-10+k*6]);}break;}

 case 'ghost':oval(g,0,-44,30,37,cream);poly(g,cream,[-30,-24],[-30,-2],[-15,-10],[0,-2],[15,-10],[30,-2],[30,-25]);oval(g,-9,-46,3,5,ink);oval(g,9,-46,3,5,ink);break;
 }
}
// Distinct layouts: grouped on the mantle / loft shelves, a usable floor, paths and beds in the garden.
// Seasonal permutations rotate objects within each zone without occupying the door or smoke path.
const positions={
 mantle:[[333,693,36,34],[377,693,36,36],[422,693,36,30],[466,693,36,34],[512,693,36,36],[556,693,36,34],[601,693,36,35],[648,693,36,36]],
 loft:[[337,649,38,39],[386,649,38,38],[429,649,38,35],[584,649,38,35],[632,649,38,39],[680,649,38,36]],
 wall:[[198,750,35,35],[242,750,38,37],[292,750,28,31],[215,792,39,37],[270,792,39,36]],
 floor:[[286,914,44,54],[198,935,40,38],[272,950,38,34]],
 seat:[[794,918,67,94]],seatTop:[[794,897,42,24]],rug:[[773,945,179,32]],table:[[709,918,52,52]],desk:[[853,918,40,56]],bed:[[609,609,102,45]],
 sill:[[743,798,26,27],[779,798,26,27],[815,798,26,27],[843,798,23,25]],
 windowShade:[[781,737,100,78]],windowHang:[[858,767,18,58]],
 threshold:[[990,946,76,17]],porch:[[910,806,33,35],[1070,813,34,35],[910,861,31,47],[1070,870,29,45]],
 extraShelf:[[365,570,35,34],[415,570,35,34],[669,565,38,33]],extraWall:[[302,650,30,33],[720,656,35,35]],ridge:[[1167,813,46,44],[1281,812,55,35],[1500,815,28,49]],leftExtras:[[17,907,27,30],[91,937,32,47],[35,993,37,31]],skyExtra:[[1391,611,82,35]],roof:[[1005,750,102,29]],path:[[1227,1016,98,16]],skyGarden:[[1460,665,58,78]],
 back:[[1140,858,50,65],[1204,850,52,58],[1270,842,53,63],[1338,850,58,69],[1411,840,54,68],[1483,860,50,61],[53,875,42,55]],
 garden:[[1140,910,44,42],[1209,910,45,49],[1278,903,48,44],[1347,914,48,55],[1418,907,50,50],[1489,917,46,45]],
 yard:[[1138,1000,44,44],[1201,972,49,45],[1323,990,54,55],[1390,978,48,48],[1460,1001,50,43],[1505,974,40,44]]
};
const grouped=new Map();for(const r of rows){const group=grouped.get(r[1])||[];group.push(r[0]);grouped.set(r[1],group)}
const slots=id=>{const z=byId.get(id)?.row[1];return z?positions[z]:null};
function slotFor(o,t){const group=grouped.get(o.zone),slots=positions[o.zone],idx=group.indexOf(o.id),offset=seasonGroup(t.key),n=slots.length;const monthlyOffset=["yearend","jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov"].indexOf(t.key);let k=(idx+Math.max(0,monthlyOffset))%n;if(group.length>n)throw Error('layout capacity '+o.zone);let [x,y,w,h]=slots[k];
 // The four major themes place the large seating furniture in distinct, usable arrangements.
 if(o.zone==='seat'&&offset===1){x=789;w=66;h=66;}
 if(o.zone==='seat'&&offset===2){x=797;w=61;h=87;}
 if(o.zone==='seat'&&offset===3){x=797;w=66;h=88;}
 if(o.zone==='seatTop'){x=offset===1?789:offset===0?794:797;y=offset===1?904:900;}
 if(o.zone==='table'&&offset===2){x=709;w=47;h=53;}
 if(o.zone==='desk'&&offset===3){x=853;h=50;}
 // Substantial focal furniture, like the Christmas tree and sofa.
 if(o.id==='tree'){x=235;y=914;w=115;h=128;if(['broom','knit','pumpkin'].includes(o.type)){w=90;h=108;}}
 if(o.id==='basket'){x=289;y=950;w=39;h=37;}
 if(o.id==='sock-mouse'){x=186;y=950;w=40;h=36;}
 if(o.zone==='seat'){x=789;y=916;w=133;h=['jan','sep'].includes(t.key)?100:128;}
 if(o.zone==='seatTop'){x=789;y=['jan','sep'].includes(t.key)?885:891;w=78;h=29;}
 if(o.zone==='table'){x=701;y=920;w=52;h=57;}
 if(o.zone==='desk'){x=867;y=920;w=36;h=57;}
 if(o.id==='bed'){x=609;y=610;w=108;h=56;}
 if(o.id==='snowman'&&['hydrangea','sunflower','susuki','pumpkin','mushrooms','tulips','snowrabbit','penguin','kagamimochi','tanabata'].includes(o.type)){w=57;h=72;}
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
 for(const zone of ordered)for(const id of grouped.get(zone)||[]){if(!owned.has(id))continue;const o=objectFor(id,t);let [x,y,w,h]=slotFor(o,t);g.save();g.translate(x,y);if(zone==='skyGarden'){g.translate(Math.sin(tm*.0015)*9,Math.sin(tm*.0012)*5);g.rotate(Math.sin(tm*.001)*.1)}if(zone==='windowHang'||o.type==='streamers'||o.type==='teruteru'){g.rotate(Math.sin(tm*.002+o.index)*.035)}g.scale(w/100,h/100);if(created===id)g.globalAlpha=.85;art(g,o,t,tm);g.restore();}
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
