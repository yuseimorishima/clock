/* Twelve separately art-directed miniature worlds; Christmas keeps its original image.
   The chimney opening, hearth, window, door and floor anchors remain usable in every world. */
(()=>{
'use strict';
const profiles={
 yearend:{style:'machiya',terrain:'town',roof:['#514f4b','#77756c','#353d3b'],timber:'#624831',walls:['#fae9c9','#d8b480'],floor:'#9b7652',trim:'#896247',stone:['#b5a28c','#d4c4af'],detail:'lattice',sky:'snow',motif:'年越し'},
 jan:{style:'farmhouse',terrain:'shrine',roof:['#4b6460','#85978a','#3e514c'],timber:'#62483a',walls:['#f8e8cb','#e1c796'],floor:'#bc9059',trim:'#946d48',stone:['#b4a491','#ddd0ba'],detail:'washi',sky:'snow',motif:'正月'},
 feb:{style:'chalet',terrain:'alps',roof:['#576e83','#8696aa','#3c5264'],timber:'#755842',walls:['#f2e1bc','#cfb498'],floor:'#b78b67',trim:'#8b664b',stone:['#b7a59e','#d9cdc4'],detail:'logs',sky:'snow',motif:'雪山'},
 mar:{style:'cottage',terrain:'orchard',roof:['#816359','#ad8871','#67483f'],timber:'#765340',walls:['#fff0c8','#edc7ab'],floor:'#ba895c',trim:'#9b7260',stone:['#b99780','#e2c8b1'],detail:'plaster',motif:'梅'},
 apr:{style:'tea',terrain:'cherry',roof:['#85706c','#b19a91','#5f4e48'],timber:'#76503b',walls:['#fff3df','#e9cbb4'],floor:'#a88c58',trim:'#b27c72',stone:['#b1988b','#e7d7c2'],detail:'washi',motif:'桜'},
 may:{style:'barn',terrain:'meadow',roof:['#6d8761','#9eaf78','#4d654c'],timber:'#735443',walls:['#fff2c7','#d6d6a5'],floor:'#b58c53',trim:'#71855b',stone:['#a99f80','#d8d0b4'],detail:'board',motif:'新緑'},
 jun:{style:'rain',terrain:'stream',roof:['#577989','#8fa8ac','#435f70'],timber:'#5b655b',walls:['#e9eee0','#c4d8ce'],floor:'#9d8870',trim:'#6b8193',stone:['#a2b0ad','#d4dcd4'],detail:'plaster',motif:'梅雨'},
 jul:{style:'pavilion',terrain:'bamboo',roof:['#4b7774','#8cb29b','#345c58'],timber:'#826445',walls:['#fff1ce','#d8dfae'],floor:'#b39a63',trim:'#687d59',stone:['#a8ab92','#dbe1c8'],detail:'bamboo',motif:'七夕'},
 aug:{style:'beach',terrain:'coast',roof:['#5189a6','#a2c5cf','#39657e'],timber:'#b08d62',walls:['#fff6d9','#efdca9'],floor:'#d0aa70',trim:'#548d9c',stone:['#c4bda6','#f0e3be'],detail:'board',motif:'夏休み'},
 sep:{style:'moonhouse',terrain:'pampas',roof:['#927954','#c6ae7b','#6b5a43'],timber:'#765b3e',walls:['#fff1cf','#e1cea2'],floor:'#b19b64',trim:'#a28b63',stone:['#b8aa92','#dcd2af'],detail:'washi',motif:'月見'},
 oct:{style:'gothic',terrain:'pumpkins',roof:['#654e52','#a27b77','#503b42'],timber:'#614736',walls:['#f2ddb2','#cfa76f'],floor:'#aa794b',trim:'#976342',stone:['#a79690','#cfc1aa'],detail:'brick',motif:'ハロウィン'},
 nov:{style:'mill',terrain:'maple',roof:['#835944','#b18a62','#5e3e35'],timber:'#654933',walls:['#f2d7aa','#d2a675'],floor:'#ab8054',trim:'#995f40',stone:['#ac9277','#d9baa0'],detail:'logs',motif:'紅葉'}
};
const R=n=>{let v=Math.sin(n*78.139+28.149)*43758.5453;return v-Math.floor(v)};
function path(g,d,f,s,w=1){let p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.stroke(p)}return p}
function line(g,c,w,...pts){g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()}
function oval(g,x,y,rx,ry,c,a=0){g.beginPath();g.ellipse(x,y,rx,ry,a,0,Math.PI*2);g.fillStyle=c;g.fill()}
function rect(g,x,y,w,h,c,r=0){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()}
function grad(g,x,y,x2,y2,...cs){let a=g.createLinearGradient(x,y,x2,y2);cs.forEach((c,i)=>a.addColorStop(i/(cs.length-1),c));return a}
function clip(g,d,fn){g.save();g.clip(new Path2D(d));fn();g.restore()}
function flower(g,x,y,r,c,center='#e9bc63',n=5){for(let i=0;i<n;i++){let a=i*6.283/n;oval(g,x+Math.cos(a)*r*.63,y+Math.sin(a)*r*.63,r*.53,r*.3,c,a)}oval(g,x,y,r*.27,r*.27,center)}
function conifer(g,x,y,h,snow=false,col='#58796c'){g.save();g.translate(x,y);g.scale(h/180,h/180);oval(g,0,2,53,9,'#4f4d4420');rect(g,-6,-45,12,45,'#816a50');for(let k=0;k<3;k++){let w=28+k*15,yy=-168+k*47;path(g,`M0 ${yy-17}Q${-w*.4} ${yy+20} ${-w} ${yy+55} Q0 ${yy+43} ${w} ${yy+55}Q${w*.4} ${yy+20} 0 ${yy-17}Z`,col);if(snow)path(g,`M0 ${yy-17}Q${-w*.4} ${yy+20} ${-w*.72} ${yy+36}Q0 ${yy+28} ${w*.76} ${yy+36}Q${w*.4} ${yy+20} 0 ${yy-17}Z`,'#f3f0eb');}g.restore()}
function broad(g,x,y,h,colors,seed,kind='round'){g.save();g.translate(x,y);g.scale(h/170,h/170);oval(g,0,3,50,8,'#78604426');path(g,'M-10 0Q-7 -62 7 -141H16Q6 -69 11 0Z','#80634e');
 for(let j=0;j<7;j++){let a=-3+j*.47;line(g,'#80634e',5,[2,-55-j*10],[Math.cos(a)*57,-114+Math.sin(a)*38])}
 for(let j=0;j<43;j++){let a=j*2.399,r=62*Math.sqrt(R(seed+j*2)),xx=Math.cos(a)*r,yy=-118+Math.sin(a)*r*.72;let c=colors[j%colors.length];if(kind==='bare'){if(j%3===0)flower(g,xx,yy,4,c,'#d6aa78');continue}if(kind==='maple'){path(g,`M${xx-12} ${yy+4}l-9 -12 13 2 8 -17 8 17 13 -2 -9 12 -12 8Z`,c)}else {oval(g,xx,yy,13+R(j)*12,9+R(j+40)*12,c);if(kind==='blossom'&&j%2===0)flower(g,xx,yy,6,'#ffe4de','#cf8d85');}}
 g.restore()}
function mountain(g,x,y,w,h,c,snow=false){path(g,`M${x-w} ${y}L${x-w*.45} ${y-h*.5} ${x} ${y-h} ${x+w*.39} ${y-h*.43} ${x+w} ${y}Z`,c);path(g,`M${x} ${y-h}L${x+w*.39} ${y-h*.43} ${x+w} ${y} ${x+w*.16} ${y}Z`,'#435a6220');if(snow)path(g,`M${x} ${y-h}L${x-w*.34} ${y-h*.61}l${w*.15} -12 ${w*.1} 17 ${w*.09} -22 ${w*.1} 15 ${w*.12} -16 ${w*.13} 12 ${w*.09} -6Z`,'#f7f2e8')}
function tuft(g,x,y,h,c,plume){for(let k=0;k<5;k++){let dx=(k-2)*h*.22;line(g,c,1.8,[x,y],[x+dx*.5,y-h*.45],[x+dx,y-h*(.75+R(x+k)*.25)]);if(plume)oval(g,x+dx,y-h*(.83+R(x+k)*.25),3,h*.18,plume,dx*.015)}}
function hill(g,t,d){path(g,d,t)}
function village(g,x,y,s,colors){g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<5;i++){let xx=i*35,yy=-R(i)*14;rect(g,xx,yy-28,24,29,colors[i%colors.length]);path(g,`M${xx-4} ${yy-28}l16 -17 16 17Z`,'#74645a');rect(g,xx+9,yy-16,5,8,'#f2d89e');}g.restore()}
function torii(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);for(let a of [-32,32]){rect(g,a-5,-92,10,92,'#a65342');rect(g,a-7,-9,14,9,'#59453c')}path(g,'M-54 -98Q0 -89 54 -98L51 -89Q0 -83 -51 -89Z','#624743');rect(g,-45,-81,90,6,'#b75f41');rect(g,-42,-63,84,5,'#a65342');g.restore()}
function field(g,x,y,w,h,c){path(g,`M${x} ${y}q${w*.46} -${h} ${w} 0l20 41h-${w+40}Z`,c)}
function terrain(g,t,p){g.fillStyle='#b3dbf8';g.fillRect(0,0,1536,1024);
 const s=p.terrain,winter=!!p.sky;
 if(s==='alps'){mountain(g,108,866,245,290,'#9cafc3',true);mountain(g,1311,864,300,310,'#a3b4c5',true);mountain(g,1510,863,220,233,'#b2bfca',true);}
 else if(s==='coast'){hill(g,'#a4d1cf','M0 765Q350 799 760 758T1536 771V1024H0Z');for(let i=0;i<14;i++){let y=795+i*10,x=1120+R(i)*340;line(g,'#e9f4d99c',2,[x,y],[x+30+R(i+4)*50,y-2]);}path(g,'M0 857Q650 902 1110 847Q1310 817 1536 847V1024H0Z','#e8d9a9');path(g,'M1135 814q56 0 76 -39q5 24 8 37Z','#f5f2df');
 path(g,'M1146 818h86l-15 8h-55Z','#a47d56');
 for(let i=0;i<4;i++)line(g,'#ebf6ebaa',2,[1130+i*29,835+i*4],[1210+i*24,833+i*4]);
 // distant lighthouse not a collectible, grounded on a small headland
 path(g,'M1398 821Q1466 790 1536 810V849H1398Z','#acb48f');path(g,'M1462 815l7 -90h18l9 90Z','#f6e8cc');rect(g,1467,748,22,14,'#bd7770');rect(g,1464,719,27,12,'#547780');path(g,'M1461 718l17 -14 17 14Z','#b86c65');rect(g,1471,730,15,15,'#f0cb7e');}
 else if(s==='town'){mountain(g,1385,861,190,165,'#acbeca',true);village(g,1165,842,1.5,['#b89b85','#c5b49a','#b2bcb8']);}
 else if(s==='shrine'){mountain(g,1440,833,200,182,'#99afaf',true);torii(g,1390,841,1.08);}
 else if(s==='stream'){hill(g,'#9fbeb4','M0 730Q180 701 450 788T1140 750T1536 768V1024H0Z');hill(g,'#a6c8bd','M0 816Q420 766 810 827T1536 807V1024H0Z');}
 else if(s==='pampas'){mountain(g,1405,845,246,164,'#b6b39b');oval(g,1352,520,40,40,'#f7e6ae');}
 else if(s==='pumpkins'){mountain(g,1346,849,280,226,'#bea48a');mountain(g,1526,860,140,185,'#a99b8f');}
 else if(s==='maple'){mountain(g,1310,850,320,206,'#ba9b82');mountain(g,1510,850,210,146,'#d4b497');}
 else if(s==='bamboo'){hill(g,'#a6c6ac','M0 785Q196 714 492 798T1000 786T1536 754V1024H0Z');}
 else if(s==='meadow'){hill(g,'#9ec2a0','M0 770Q248 698 511 805T992 777T1536 744V1024H0Z');field(g,1150,802,386,36,'#d2d59c');}
 else {hill(g,t.hill,'M0 814Q210 710 480 788T1010 770T1536 790V1024H0Z');}
 if(s!=='coast')hill(g,t.land[0],'M0 857Q312 811 600 853T1050 844T1536 852V1024H0Z');
 if(s==='bamboo'){for(let i=0;i<18;i++){let x=i<7?10+i*24:1250+(i-7)*28,h=112+R(i)*157,y=869+R(i+33)*22;line(g,i%2?'#698f64':'#497766',7,[x,y],[x+8,y-h]);for(let j=1;j<6;j++){let yy=y-h*j/6;line(g,'#b2ce95',1.6,[x-3+j,y-h*j/6],[x+7+j,yy]);for(let k=0;k<3;k++)oval(g,x+17+k*10,yy-k*6,17,3,'#779d6b',-.45);}}}
 else if(s==='cherry'||s==='orchard'||s==='maple'||s==='pumpkins'){let colors=s==='cherry'?['#ebadba','#f8ccd0','#dfa2ae']:s==='orchard'?['#edb3bf','#db929e','#f5d3c5']:s==='maple'?['#b75b42','#d98f4e','#e5ba68','#a65b43']:['#a36a4b','#c3905d','#e2b178'];let kind=s==='maple'?'maple':s==='pumpkins'?'bare':'blossom';broad(g,64,858,260,colors,4,kind);broad(g,1462,850,232,colors,99,kind);broad(g,1330,846,116,colors,21,kind);}
 else if(winter||s==='meadow'||s==='pampas'||s==='stream'){for(let i=0;i<6;i++){let x=i<2?30+i*65:1120+(i-2)*140;conifer(g,x,853+i%2*9,75+R(i+9)*105,winter,s==='alps'?'#5e7a86':t.tree[i%2]);}if(s==='meadow')broad(g,1490,852,180,['#68945e','#a7bf77','#82a765'],23);}
 hill(g,s==='coast'?'#ead9ac':t.land[1],'M0 910Q240 865 450 916T960 905T1536 907V1024H0Z');
 hill(g,s==='coast'?'#dbc894':t.land[2],'M0 975Q206 935 430 976T970 976T1536 963V1024H0Z');
 if(s==='stream'){path(g,'M1536 838Q1390 860 1360 884T1290 939Q1280 974 1235 1024H1430Q1415 973 1454 933T1536 883Z','#90b6bf');for(let i=0;i<12;i++){let y=879+i*10,x=1444-(y-879)*.68;line(g,'#deeee380',2,[x,y],[x+29,y-3]);}}
 // Footpaths lead from the door, with different materials in each scene.
 const road=s==='coast'?'#cdb285':winter?'#dfd8cc':s==='stream'?'#a99e8e':'#d7bd93';
 path(g,'M950 946Q1001 955 1094 972T1274 1024H1142Q1063 993 1014 980L932 953Z',road);
 for(let i=0;i<7;i++){let y=960+i*10,x=1002+i*26;oval(g,x,y,19+i*2,3+i*.4,winter?'#c8beb0':'#b9a184',.08)}
 for(let i=0;i<48;i++){let x=R(i+33)*1536,y=914+R(i+91)*108;if(x>100&&x<1106||x>1110&&i%3!==0)continue;
  if(winter){oval(g,x,y,6+R(i)*8,2,'#c3d3dd66');}
  else if(s==='coast'){oval(g,x,y,3+R(i)*5,2,'#f7e5c0');}
  else if(s==='pampas'){tuft(g,x,y,18+R(i)*35,'#8c865b','#e4d5a5');}
  else if(s==='maple'||s==='pumpkins'){oval(g,x,y,7,3,i%2?'#bd7748':'#b8563f',R(i)*3);}
  else {tuft(g,x,y,8+R(i)*10,t.tree[0]);if(i%2===0)flower(g,x,y-7,4,t.flower);}
 }
}
// Distinct house silhouettes. Hearth/mantle and entrance are fixed interactive anchors.
const roofs={
 machiya:'M79 712Q140 680 228 622L463 431Q495 398 526 377Q557 399 625 454L927 691Q998 716 1119 741L1108 765L912 720L526 419L108 743Z',
 farmhouse:'M79 722Q136 675 218 639L481 398Q524 353 570 398L940 705L1121 739L1112 759L923 731L524 432L110 750Z',
 chalet:'M80 727L473 369Q522 337 554 369L943 704L1128 738L1114 771L926 736L523 404L106 752Z',
 cottage:'M80 723Q160 660 239 603Q408 428 505 383Q531 367 551 384Q745 499 945 711L1121 739L1110 763L918 736Q721 516 526 426Q349 543 110 748Z',
 tea:'M80 714Q200 665 278 597Q426 461 526 396Q631 463 778 591Q850 656 948 701Q1030 719 1124 732L1110 755Q1008 745 917 731Q704 560 526 435Q336 568 106 743Z',
 barn:'M82 722L199 588L420 414L526 374L654 419L859 583L947 704L1121 741L1111 767L921 730L834 609L643 449L526 411L434 445L222 616L106 748Z',
 rain:'M75 719L237 613L464 415Q514 365 553 383L946 680L1127 735L1117 759L933 705L524 421L106 743Z',
 pavilion:'M73 714Q212 641 297 552L526 392L751 550Q843 641 950 700L1127 735L1110 756L930 724L526 432L106 743Z',
 beach:'M79 720L527 389L952 700L1127 741L1114 763L928 724L524 432L110 747Z',
 moonhouse:'M75 720Q209 647 298 568Q455 426 526 379Q630 439 745 549Q851 646 956 704L1121 739L1111 764L932 729L524 420L105 746Z',
 gothic:'M81 723L483 355L526 346L568 355L950 708L1124 740L1108 765L924 733L525 391L109 752Z',
 mill:'M80 722L174 627L450 408L523 370L599 408L888 639L948 705L1127 742L1114 764L927 730L866 659L524 410L194 648L107 749Z'
};
function walls(g,t,p,img){
 const house='M123 715L526 413L933 711L1089 750V928L1102 929V952L900 961L856 975H140L112 962V948H123Z';
 const interior='M175 713L526 441L880 708V914H175Z';
 oval(g,602,964,506,17,'#71614a28');
 path(g,house,grad(g,180,490,950,935,p.walls[0],p.walls[1]),p.timber,2);
 clip(g,interior,()=>{
  if(p.detail==='brick'){for(let y=461;y<925;y+=27){for(let x=159-(y%2)*20;x<897;x+=64){rect(g,x,y,60,23,y%3?'#d3ad88':'#cc9e7c',4);line(g,'#e7c6a690',1,[x+5,y+3],[x+50,y+3]);}}}
  else if(p.detail==='logs'){for(let y=455;y<926;y+=28){rect(g,150,y,765,26,grad(g,0,y,0,y+26,p.walls[0],p.walls[1]),8);line(g,'#98704d60',1,[150,y+24],[900,y+24]);}}
  else if(p.detail==='bamboo'){for(let x=169;x<899;x+=13){line(g,'#a2a5786b',2,[x,435],[x,923]);for(let y=470;y<920;y+=79)line(g,'#9c9b716b',1,[x-4,y],[x+7,y]);}}
  else if(p.detail==='washi'||p.detail==='lattice'){for(let x=180;x<900;x+=91){rect(g,x,445,4,480,p.trim);for(let y=465;y<920;y+=105)line(g,'#ab8a5a75',2,[x,y],[x+91,y]);}}
  else if(p.detail==='board'){for(let x=172;x<898;x+=34){line(g,p.trim+'55',1.6,[x,435],[x,924]);if(x%3)line(g,'#fff5dc55',1,[x+6,440],[x+6,925]);}}
  else {for(let i=0;i<350;i++){let x=165+R(i)*735,y=425+R(i+800)*500;oval(g,x,y,1+R(i+3)*2,.6,'#aa866719');}}
  // Lower wainscot gives the open room depth and a unique seasonal interior.
  rect(g,172,861,716,56,grad(g,0,861,0,917,p.walls[1],p.floor),1);
  rect(g,172,858,716,5,p.trim,1);
 });
 // Beams, floor and porch have realistic material direction.
 for(const [x,y,w,h] of [[127,714,43,232],[879,701,27,241],[1075,759,18,175]])rect(g,x,y,w,h,grad(g,x,0,x+w,0,p.timber,p.trim,p.timber),3);
 line(g,p.timber,16,[178,707],[526,444],[878,706]);
 if(['barn','gothic','mill','chalet'].includes(p.style)){
  line(g,p.timber,9,[526,451],[526,554]);line(g,p.timber,8,[370,553],[526,451],[674,553]);line(g,p.timber,11,[374,554],[674,554]);
 } else if(['tea','machiya','moonhouse','pavilion','farmhouse'].includes(p.style)){
  line(g,p.timber,7,[381,557],[664,557]);for(let x=421;x<=642;x+=35)line(g,p.trim,3,[x,554],[x,Math.max(477,445+Math.abs(x-526)*.7)]);
 } else {path(g,'M469 489Q525 444 581 489V552H469Z','#e5d3ae',p.trim,4);line(g,p.trim,4,[525,468],[525,551]);line(g,p.trim,4,[470,510],[581,510]);}
 path(g,'M170 916H878L900 940L1099 934V950L888 963L853 970H145L112 959Z',grad(g,0,916,0,970,p.floor,p.timber),p.timber,1);
 for(let i=0;i<5;i++)line(g,'#e8c89648',1.3,[146,923+i*8],[895,923+i*8]);
 for(let x=194;x<850;x+=110)line(g,'#5b49344a',1,[x,919],[x-22,966]);
 // Door and fireplace exactly match the animation geometry, but their surroundings are redrawn.
 // Rebuild the stonework around the real firebox using differing stone/brick masonry.
 const tower='M439 340H555V423L556 693H466V558L439 425Z';
 path(g,tower,p.stone[0],p.timber,1);
 clip(g,tower,()=>{let brick=p.detail==='brick'||p.style==='mill';for(let y=341;y<700;y+=26)for(let x=406-(Math.round(y/26)%2)*24;x<595;x+=48)rect(g,x,y,45,23,((Math.round(x/24)+Math.round(y/26))%4===0?p.stone[0]:p.stone[1]),brick?2:6);});
 // lower chimney masonry, original fire arch reused for pixel-perfect animated flame.
 rect(g,320,718,355,208,p.stone[0],8);
 clip(g,'M320 718H675V926H320Z',()=>{for(let y=719;y<907;y+=27){for(let x=323-(Math.round(y/27)%2)*23;x<675;x+=51)rect(g,x,y,47,23,p.stone[(Math.round(x+y)%3===0)?0:1],p.detail==='brick'?2:7);}});
 path(g,'M378 900V841Q378 746 500 746Q622 746 622 841V900Z','#4a2d19',p.timber,3);
 rect(g,309,904,374,22,p.stone[1],6);rect(g,307,694,380,30,grad(g,0,694,0,724,p.timber,p.trim,p.timber),6);
 // Visible cap remains the same secret-click target.
 rect(g,431,319,133,22,grad(g,0,319,0,341,p.timber,p.trim,p.timber),5);
 if(p.sky)path(g,'M434 320Q429 309 447 302Q470 292 500 302Q544 294 556 309L561 320Z','#f6f1e9');
 else rect(g,438,310,118,8,p.roof[2],4);
 // Window opening: actual anchor and panes remain intact for gifts.
 rect(g,717,681,132,121,p.timber,12);rect(g,725,691,115,102,p.trim,7);
 for(const [x,y,w,h] of [[732,697,45,43],[786,697,45,43],[732,751,45,39],[786,751,45,39]]){
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#b3dbf8';g.fillRect(x,y,w,h);path(g,`M${x} ${y+h-10}q${w*.45} -25 ${w} 0V${y+h}H${x}Z`,t.land[0]);g.restore();
 }
 rect(g,714,796,139,8,p.timber,3);
 if(['rain','beach','pavilion'].includes(p.style)){path(g,'M706 677H862L870 704H698Z',p.roof[0]);for(let i=0;i<6;i++)path(g,`M${709+i*25} 677h12l-1 27h-15Z`,p.walls[0]);rect(g,698,701,172,5,p.trim,2);}
 else if(['tea','machiya','moonhouse','farmhouse'].includes(p.style)){for(let x of [701,849]){rect(g,x,701,12,85,p.trim,2);for(let y=706;y<785;y+=12)line(g,p.walls[0],1,[x+2,y],[x+10,y]);}}
 else {for(let x of [698,850]){rect(g,x,700,16,88,p.roof[0],4);for(let y=710;y<781;y+=14)line(g,p.roof[1],2,[x+3,y],[x+13,y]);}}
 // Maintain the actual arched door. Decorative frame and porch are season-specific.
 rect(g,912,759,165,168,grad(g,0,758,0,927,p.walls[0],p.walls[1]));
 path(g,'M942 925V808Q942 766 991 766Q1041 766 1041 808V925Z',p.trim);
 path(g,'M949 923V807Q949 772 991 772Q1033 772 1033 807V923Z','#374f3e');
 path(g,'M955 922V808Q955 779 991 779Q1027 779 1027 808V922Z','#527057');
 for(let x=961;x<1025;x+=12)line(g,'#3e5d49',1,[x,803],[x,921]);
 path(g,'M964 851V815Q964 792 991 792Q1018 792 1018 815V851Z',null,'#405642',2);rect(g,965,866,51,43,'#49674e',4);oval(g,1022,858,5,5,'#edbf69');
 for(let i=0;i<3;i++)rect(g,911-i*5,925+i*11,177+i*10,10,i%2?p.trim:p.floor,2);
 // Roof is truly a new silhouette and material, not an overlay recolouring the old image.
 const rd=roofs[p.style];
 if(p.style==='gothic'||p.style==='chalet'){path(g,p.style==='gothic'?'M107 731L525 387L929 726L880 714L526 441L175 713Z':'M107 731L523 401L929 726L880 714L526 441L175 713Z',p.walls[0]);}
 path(g,rd,grad(g,80,376,1100,770,...p.roof),p.roof[2],3);
 clip(g,rd,()=>{
  let tile=['machiya','farmhouse','tea','moonhouse','pavilion'].includes(p.style);
  if(tile){for(let x=75;x<1150;x+=19){line(g,p.roof[2]+'99',2,[x,350],[x,785]);line(g,p.roof[1]+'99',2,[x+3,350],[x+3,785]);}}
  else if(p.style==='beach'||p.style==='rain'){for(let x=70;x<1140;x+=41){line(g,p.roof[2]+'88',2,[x,350],[x+190,790]);line(g,p.roof[1]+'bb',1,[x+4,350],[x+194,790]);}}
  else {for(let y=365;y<785;y+=14){line(g,p.roof[2]+'99',2,[60,y],[1140,y]);for(let x=70+(y%28)*2;x<1155;x+=41)line(g,p.roof[1]+'aa',1,[x,y],[x,y+14]);}}
 });
 if(p.sky){g.save();g.globalAlpha=.94;path(g,rd,'#f3f0e9');g.restore(); // snow cap with irregular edge follows the selected roof
  line(g,p.roof[2],8,[101,738],[524,419],[924,727],[1114,762]);
 } else {
  // Deep eaves with actual structural shadows, deliberately varied.
  if(['machiya','tea','moonhouse','pavilion'].includes(p.style)){line(g,p.timber,7,[96,734],[526,429],[928,728],[1113,754]);for(let x=915;x<1109;x+=18)oval(g,x,723+(x-915)*.17,8,5,p.roof[2]);}
  else if(p.style!=='barn')line(g,p.timber,6,[99,739],[524,p.style==='gothic'?391:427],[925,728],[1110,761]);
 }
 // A small secondary architectural element on the right side makes each cabin recognisable.
 if(p.style==='mill'){g.save();g.translate(1080,871);oval(g,0,0,48,48,'#987449');oval(g,0,0,41,41,'#d2ac75');for(let i=0;i<8;i++){let a=i*Math.PI/4;line(g,'#7b583f',5,[0,0],[Math.cos(a)*43,Math.sin(a)*43]);rect(g,Math.cos(a)*46-6,Math.sin(a)*46-5,12,10,'#b78f58',2);}oval(g,0,0,8,8,p.timber);g.restore();}
 if(p.style==='chalet'){for(let x=128;x<185;x+=13)line(g,p.walls[0],2,[x,748],[x,908]);}
 if(p.style==='barn'){path(g,'M904 733L984 690L1077 746Z',p.roof[0],p.roof[2],3);}
 if(p.style==='gothic'){path(g,'M910 759L991 702L1077 759Z',p.roof[0],p.roof[2],3);oval(g,991,739,12,12,p.walls[0]);line(g,p.trim,2,[991,729],[991,750]);}
 if(p.style==='beach'){for(let x=915;x<1087;x+=33)rect(g,x,749,5,13,p.walls[0],1);line(g,p.trim,3,[907,765],[1091,765]);}
 if(p.style==='rain'){line(g,p.roof[2],5,[1104,758],[1112,771],[1112,910],[1123,922]);}
}
// Permanent seasonal features leave collection slots and the green door free.
function features(g,t,p){const s=p.terrain;
 if(s==='shrine'||s==='town'){
  // The year-end visit begins with warm paper lanterns and a lit approach.
  if(s==='town'){for(let x of [914,1070]){line(g,'#7d5a3c',2,[x,755],[x,775]);oval(g,x,788,10,14,'#f4cf89');for(let j=0;j<4;j++)line(g,'#c27a52',1,[x-7,779+j*6],[x+7,779+j*6]);rect(g,x-9,773,18,4,'#80563e',2);rect(g,x-9,799,18,4,'#80563e',2);}}

  for(let side of [0,1]){let x=side?1072:912,y=929;oval(g,x,y,23,5,'#5a503d30');path(g,`M${x-23} ${y-30}h46l-7 30h-32Z`,'#b78d54');for(let j=0;j<3;j++){let xx=x-11+j*12,yy=y-62-j%2*13;rect(g,xx-5,yy,10,y-27-yy,'#70905b',2);oval(g,xx,yy,6,3,'#f1dfad',-.25);}for(let j=0;j<13;j++){let a=j*2.4;line(g,'#567453',2,[x,y-28],[x+Math.sin(a)*24,y-35-Math.abs(Math.cos(a))*20]);}}
  oval(g,991,765,17,12,'#b79158');oval(g,991,765,10,7,p.walls[1]);for(let a of [-1,1])path(g,`M${991+a*8} 770l${a*6} 7 -4 5 3 6 -9 -5 3 -6Z`,'#fff9e5');
 }
 if(s==='orchard'||s==='cherry'){for(let i=0;i<11;i++){let x=1170+i*28,y=964+Math.sin(i)*7;flower(g,x,y,7,i%2?'#f5c3ca':'#f3ddcf','#c58d69');}}
 if(s==='meadow'){for(let i=0;i<15;i++){let x=1158+i*23,y=946+R(i)*12;tuft(g,x,y,12,t.tree[0]);flower(g,x,y-12,5,i%3===0?'#fff4c2':'#e0bf54');}}
 if(s==='stream'){for(let i=0;i<5;i++){let x=1170+i*33,y=946+R(i)*7;oval(g,x,y-5,22,14,'#62866d');for(let j=0;j<12;j++)flower(g,x+(R(i*12+j)-.5)*34,y-15+(R(i+j+200)-.5)*22,3,j%2?'#a6b3d5':'#b8a0d6','#e3d6d0',4);}}
 if(s==='bamboo'){for(let i=0;i<4;i++){let x=1430+i*24,y=710+i*27;line(g,'#8e7d5b',1,[x,y-22],[x,y]);rect(g,x-5,y,10,24,['#e2b96f','#bf758e','#87b2bf','#e4e0bc'][i],1);}}
 if(s==='coast'){for(let i=0;i<7;i++){let x=1147+i*43,y=954;line(g,'#718a54',4,[x,y],[x,y-48-i%3*7]);oval(g,x+8,y-21,12,5,'#8aa064',-.4);flower(g,x,y-48-i%3*7,13,'#f3c348','#805837',10);}}
 if(s==='pampas'){for(let i=0;i<7;i++)tuft(g,1420+i*14,953,52+R(i)*35,'#9b8f60','#efe0ab');}
 if(s==='pumpkins'){for(let i=0;i<3;i++){let x=1127+i*34,y=947+i*3,r=13+i*2;oval(g,x,y,r,r*.71,'#b46a36');oval(g,x-4,y,r*.63,r*.73,'#de9045');oval(g,x+4,y,r*.63,r*.73,'#e5a353');line(g,'#65764c',3,[x,y-r*.65],[x+2,y-r]);}}
 if(s==='maple'){for(let i=0;i<15;i++){let x=1150+i*24,y=948+R(i)*10;oval(g,x,y,7,3,i%2?'#c58549':'#ad5e43',R(i));}}
}
function draw(g,t,img){const p=profiles[t.key];if(!p)return false;g.clearRect(0,0,1536,1024);terrain(g,t,p);walls(g,t,p,img);features(g,t,p);return true;}
if(typeof module!=='undefined'){module.exports={profiles,roofs};return;}
globalThis.SeasonArchitecture={draw,profiles,paintTerrain:(g,t)=>terrain(g,t,profiles[t.key]),paintFeatures:(g,t)=>features(g,t,profiles[t.key])};
})();
