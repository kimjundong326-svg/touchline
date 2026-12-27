/* =====================================================================
   터치라인 26/27 — 데이터 파일
   선수 이름·등번호·소속: 프리미어리그 공식 등번호 명단(2026년 9월 등록분)
   일정: 공식 발표 380경기 / 순위·득점: 16라운드 종료(2026년 12월 하순) 기준
   능력치(숫자)와 특징은 게임용으로 직접 매긴 값입니다. 마음껏 고치세요!

   생년월일: 판타지 프리미어리그 공개 데이터(일부는 어림값)
   선수 한 줄 형식:  등번호|한글 이름|영문 이름|포지션|능력치|특징|생년월일
   특징 글자:
     P=빠른 발  S=결정력  V=패스·시야  D=드리블  T=수비력  H=공중볼
     F=프리킥·코너  E=활동량  K=페널티킥 전담  L=리더십
   ===================================================================== */

const DATA_VER = "2026-12-26";

/* 구단 정보: 이름, 짧은 이름, 구장, 대표색(c1)·보조색(c2), 유니폼 색, 전술 성향, 예산(백만 파운드), 목표 순위 */
const CLUBS = {
  ARS:{n:"아스널",s:"아스널",st:"에미레이츠 스타디움",cap:60704,c1:"#c4122f",c2:"#ffffff",kit:"#d4152f",alt:"#f2e14c",f:"4-3-3",sty:"poss",prs:1,bud:55,tgt:1,tgtX:1,rep:92},
  AVL:{n:"애스턴 빌라",s:"빌라",st:"빌라 파크",cap:36887,c1:"#6b1137",c2:"#9ccbee",kit:"#7a1440",alt:"#ffffff",f:"4-2-3-1",sty:"poss",prs:1,bud:35,tgt:6,tgtX:6,rep:84},
  BOU:{n:"본머스",s:"본머스",st:"딘 코트",cap:12357,c1:"#a80f16",c2:"#f3c6c0",kit:"#c2161e",alt:"#ffffff",f:"4-2-3-1",sty:"counter",prs:1,bud:30,tgt:9,tgtX:10,rep:77},
  BRE:{n:"브렌트퍼드",s:"브렌트퍼드",st:"브렌트퍼드 커뮤니티 스타디움",cap:17250,c1:"#b8141c",c2:"#ffd166",kit:"#d8232b",alt:"#1f2a44",f:"4-2-3-1",sty:"wing",prs:0,bud:28,tgt:10,tgtX:8,rep:76},
  BHA:{n:"브라이턴",s:"브라이턴",st:"아멕스 스타디움",cap:32176,c1:"#0a4fa8",c2:"#ffd34d",kit:"#1c6bd6",alt:"#ffd34d",f:"4-2-3-1",sty:"poss",prs:1,bud:40,tgt:8,tgtX:4,rep:80},
  CHE:{n:"첼시",s:"첼시",st:"스탬퍼드 브리지",cap:40044,c1:"#143d8c",c2:"#f0c75e",kit:"#1d4fb8",alt:"#f4f4f4",f:"4-2-3-1",sty:"counter",prs:0,bud:60,tgt:4,tgtX:6,rep:88},
  COV:{n:"코번트리 시티",s:"코번트리",st:"코번트리 아레나",cap:32609,c1:"#7cc3ea",c2:"#12294b",kit:"#7cc3ea",alt:"#12294b",f:"4-2-3-1",sty:"wing",prs:0,bud:22,tgt:17,tgtX:17,rep:66},
  CRY:{n:"크리스털 팰리스",s:"팰리스",st:"셀허스트 파크",cap:25194,c1:"#1c3f8f",c2:"#f5676f",kit:"#2450b0",alt:"#f3e35a",f:"3-4-2-1",sty:"counter",prs:0,bud:35,tgt:11,tgtX:17,rep:77},
  EVE:{n:"에버턴",s:"에버턴",st:"힐 디킨슨 스타디움",cap:52769,c1:"#12349b",c2:"#ffffff",kit:"#1b48c9",alt:"#f5d9a8",f:"4-2-3-1",sty:"bal",prs:0,bud:32,tgt:11,tgtX:12,rep:77},
  FUL:{n:"풀럼",s:"풀럼",st:"크레이븐 코티지",cap:28107,c1:"#1b1b1d",c2:"#ff7a7e",kit:"#f7f7f7",alt:"#c4122f",f:"4-2-3-1",sty:"bal",prs:0,bud:28,tgt:13,tgtX:15,rep:75},
  HUL:{n:"헐 시티",s:"헐 시티",st:"MKM 스타디움",cap:24983,c1:"#f39a1f",c2:"#1a1a1a",kit:"#f39a1f",alt:"#f7f7f7",f:"4-2-3-1",sty:"counter",prs:0,bud:20,tgt:17,tgtX:14,rep:65},
  IPS:{n:"입스위치 타운",s:"입스위치",st:"포트먼 로드",cap:30056,c1:"#1b4aa0",c2:"#ffffff",kit:"#2b62d1",alt:"#f08a24",f:"4-4-2",sty:"counter",prs:-1,bud:22,tgt:17,tgtX:17,rep:66},
  LEE:{n:"리즈 유나이티드",s:"리즈",st:"엘런드 로드",cap:37633,c1:"#1d3f8a",c2:"#ffd23f",kit:"#fbfbfb",alt:"#1d3f8a",f:"3-4-2-1",sty:"wing",prs:1,bud:30,tgt:14,tgtX:8,rep:77},
  LIV:{n:"리버풀",s:"리버풀",st:"안필드",cap:61276,c1:"#a5061f",c2:"#f6d38b",kit:"#c40824",alt:"#f3f0e6",f:"4-2-3-1",sty:"bal",prs:1,bud:55,tgt:3,tgtX:4,rep:91},
  MCI:{n:"맨체스터 시티",s:"맨시티",st:"에티하드 스타디움",cap:61038,c1:"#74b6e4",c2:"#14294f",kit:"#74b6e4",alt:"#23262d",f:"4-2-3-1",sty:"poss",prs:1,bud:70,tgt:2,tgtX:2,rep:93},
  MUN:{n:"맨체스터 유나이티드",s:"맨유",st:"올드 트래퍼드",cap:74158,c1:"#c8201a",c2:"#ffe066",kit:"#d8261f",alt:"#f4f4f4",f:"4-2-3-1",sty:"bal",prs:1,bud:60,tgt:5,tgtX:14,rep:88},
  NEW:{n:"뉴캐슬 유나이티드",s:"뉴캐슬",st:"세인트 제임스 파크",cap:52729,c1:"#222224",c2:"#6fd3e0",kit:"#2a2a2d",alt:"#8fd3c4",f:"4-3-3",sty:"counter",prs:1,bud:45,tgt:7,tgtX:7,rep:83},
  NFO:{n:"노팅엄 포레스트",s:"노팅엄",st:"시티 그라운드",cap:31212,c1:"#b3101f",c2:"#ffffff",kit:"#d01528",alt:"#f7f7f7",f:"3-4-2-1",sty:"counter",prs:0,bud:35,tgt:11,tgtX:13,rep:78},
  SUN:{n:"선덜랜드",s:"선덜랜드",st:"스타디움 오브 라이트",cap:48095,c1:"#cf1b2b",c2:"#ffffff",kit:"#e0283a",alt:"#20304f",f:"4-3-3",sty:"bal",prs:0,bud:30,tgt:14,tgtX:16,rep:74},
  WHU:{n:"웨스트햄 유나이티드",s:"웨스트햄",st:"런던 스타디움",cap:62500,c1:"#6d1e36",c2:"#8fd0f5",kit:"#7a2440",alt:"#f4f4f4",f:"4-2-3-1",sty:"counter",prs:0,bud:35,tgt:14,tgtX:14,rep:74,d2:1},
  MID:{n:"미들즈브러",s:"미들즈브러",st:"리버사이드 스타디움",cap:34742,c1:"#b5121f",c2:"#ffffff",kit:"#d0202e",alt:"#1f2a44",f:"4-2-3-1",sty:"poss",prs:1,bud:22,tgt:17,tgtX:17,rep:66,d2:1},
  WOL:{n:"울버햄튼 원더러스",s:"울브스",st:"몰리뉴 스타디움",cap:31750,c1:"#f2b233",c2:"#1a1a1a",kit:"#f2b233",alt:"#23262d",f:"3-4-2-1",sty:"counter",prs:0,bud:28,tgt:17,tgtX:17,rep:70,d2:1},
  TOT:{n:"토트넘 홋스퍼",s:"토트넘",st:"토트넘 홋스퍼 스타디움",cap:62850,c1:"#16244f",c2:"#a9d4f5",kit:"#fafafa",alt:"#16244f",f:"4-2-3-1",sty:"counter",prs:1,bud:50,tgt:7,tgtX:8,rep:85}
};

/* 16라운드 종료 시점 실제 순위표: 승, 무, 패, 득점, 실점
   (BHA·AVL·BOU·NFO·EVE·COV·CRY는 득실차만 확인돼 득점·실점은 어림값. 화면에는 득실차만 나옵니다) */
const REAL_TABLE = {
  ARS:[11,4,1,28,14],MCI:[9,4,3,32,21],BHA:[9,3,4,34,13],LIV:[8,5,3,23,16],LEE:[7,6,3,22,12],
  BRE:[6,7,3,29,17],AVL:[6,7,3,29,23],NEW:[7,4,5,25,21],HUL:[6,6,4,22,16],CHE:[7,2,7,30,29],
  BOU:[6,5,5,23,23],TOT:[5,5,6,17,17],NFO:[4,6,6,17,21],EVE:[4,6,6,17,22],COV:[5,1,10,15,32],
  SUN:[3,5,8,14,25],FUL:[2,7,7,15,23],CRY:[3,3,10,16,32],IPS:[3,3,10,18,35],MUN:[2,5,9,21,35]
};

/* 16라운드까지 실제 득점(4골 이상)·도움(5개 이상) — "구단+등번호": 숫자 */
const REAL_GOALS = {MCI9:15,LEE9:10,AVL11:9,AVL47:8,NEW11:8,EVE11:7,MUN8:7,LIV9:7,HUL9:7,BOU9:6,BHA13:6,ARS29:6,CHE17:6,BOU16:6,MCI10:5,NFO19:5,CHE9:5,BRE23:5,CRY14:5,MUN19:5,ARS8:5,HUL10:4,EVE8:4,CHE22:4,BHA25:4,BHA19:4,TOT10:4,FUL9:4,NFO14:4,LEE19:4,CHE10:4,COV5:4,BRE7:4};
const REAL_ASSISTS = {AVL44:7,ARS41:6,LIV7:6,LIV29:5,BHA29:5,BOU9:5,MCI24:5,AVL7:5,CHE7:5,ARS4:5};

const SQUADS = {
ARS:`1|라야|David Raya|GK|88|L|1995-09-15
2|살리바|William Saliba|CB|88|TP|2001-03-24
3|모스케라|Cristhian Mosquera|CB/RB|79|T|2004-06-27
4|화이트|Ben White|RB/CB|82|V|1997-10-08
5|인카피에|Piero Hincapie|LB/CB|82|T|2002-01-09
6|가브리엘|Gabriel Magalhaes|CB|89|TH|1997-12-19
7|사카|Bukayo Saka|RW|88|DFKV|2001-09-05
8|외데고르|Martin Odegaard|AM/CM|86|VL|1998-12-17
10|에제|Eberechi Eze|AM/LW|84|DF|1998-06-29
12|J.팀버르|Jurrien Timber|RB/CB|85|TE|2001-06-17
13|케파|Kepa Arrizabalaga|GK|77||1994-10-03
14|요케레스|Viktor Gyokeres|ST|84|SP|1998-06-04
15|콘사|Ezri Konsa|CB/RB|82|T|1997-10-23
17|졸리스|Christos Tzolis|LW|81|DF|2002-01-30
20|마두에케|Noni Madueke|RW/LW|81|DP|2002-03-10
22|은와네리|Ethan Nwaneri|AM/RW|77|D|2007-03-21
23|메리노|Mikel Merino|CM/ST|82|H|1996-06-22
29|하베르츠|Kai Havertz|ST/AM|84|H|1999-06-11
30|멜리에|Illan Meslier|GK|72||2000-03-02
33|칼라피오리|Riccardo Calafiori|LB/CB|83|V|2002-05-19
36|수비멘디|Martin Zubimendi|DM/CM|85|VT|1999-02-02
39|기마랑이스|Bruno Guimaraes|CM/DM|87|VTE|1997-11-16
41|라이스|Declan Rice|CM/DM|90|FETV|1999-01-14
49|루이스스켈리|Myles Lewis-Skelly|LB/CM|80|D|2006-09-26
56|다우먼|Max Dowman|RW/AM|75|D|2009-12-31`,
AVL:`1|스즈키|Zion Suzuki|GK|80||2002-08-21
2|캐시|Matty Cash|RB|79|E|1997-08-07
3|린델뢰프|Victor Lindelof|CB|75||1994-07-17
4|하우드벨리스|Taylor Harwood-Bellis|CB|77|H|2002-01-30
5|밍스|Tyrone Mings|CB|75|H|1993-03-13
6|바클리|Ross Barkley|CM/AM|73||1993-12-05
7|맥긴|John McGinn|CM/RW|81|EL|1994-10-18
8|카마라|Boubacar Kamara|DM/CM|82|T|1999-11-23
10|부엔디아|Emiliano Buendia|AM/RW|78|V|1996-12-25
11|N.잭슨|Nicolas Jackson|ST|81|PS|2001-06-20
13|루제리|Matteo Ruggeri|LB|78|H|2002-07-11
14|파우 토레스|Pau Torres|CB|81|V|1997-01-16
17|가르나초|Alejandro Garnacho|LW/RW|79|PD|2004-07-01
18|에이브러햄|Tammy Abraham|ST|78|H|1997-10-02
19|음바예|Ibrahim Mbaye|RW/LW|75|P|2008-01-24
22|마트선|Ian Maatsen|LB/LW|79|P|2002-03-10
24|오나나|Amadou Onana|DM/CM|81|HT|2001-08-16
26|보하르더|Lamare Bogarde|DM/RB|75|T|2004-01-05
27|고레츠카|Leon Goretzka|CM|81|H|1995-02-06
29|완비사카|Aaron Wan-Bissaka|RB/LB|79|T|1997-11-26
35|주앙 고메스|Joao Gomes|CM/DM|81|TE|2001-02-12
39|마조|Brian Madjo|ST|68|H|2009-01-12
40|비조트|Marco Bizot|GK|75||1991-03-10
42|J.라이트|James Wright|GK|61||2004-12-02
44|만잠비|Johan Manzambi|CM/AM|82|VE|2005-10-14
45|로|Triston Rowe|RB|64||2006-10-02
47|알리송|Alysson|RW/LW|79|SP|2006-05-05
48|시세|Modou Keba Cisse|CB|65||2005-08-04
49|버로스|Bradley Burrowes|AM/LW|64||2008-03-04
53|헤밍스|George Hemmings|CM|64||2007-03-04`,
BOU:`1|페트로비치|Djordje Petrovic|GK|81||1999-10-08
2|아라우호|Julian Araujo|RB|75||2001-08-13
3|트뤼페르|Adrien Truffert|LB|80|EP|2001-11-20
4|L.쿡|Lewis Cook|DM/CM|79|VT|1997-02-03
5|힐|James Hill|CB/RB|77||2002-01-10
6|솔레르|Julio Soler|LB|73||2005-02-16
7|브룩스|David Brooks|RW/AM|77|D|1997-07-08
8|스콧|Alex Scott|CM/DM|82|VD|2003-08-21
9|에바니우송|Evanilson|ST|82|SE|1999-10-06
10|크리스티|Ryan Christie|CM/AM|78|E|1995-02-22
11|개넌도크|Ben Gannon-Doak|RW|76|P|2005-11-11
12|애덤스|Tyler Adams|DM|80|TE|1999-02-14
14|안토니우 실바|Antonio Silva|CB|81|T|2003-10-30
15|A.스미스|Adam Smith|RB|72|L|1991-04-29
16|태버니어|Marcus Tavernier|LW/CM|82|FSE|1999-03-22
17|포스터|Fraser Forster|GK|70||1988-03-17
18|디아키테|Bafode Diakite|CB/RB|78||2001-01-06
19|클라위버르트|Justin Kluivert|AM/LW|80|KS|1999-05-05
20|디 그레고리오|Michele Di Gregorio|GK|80||1997-07-27
21|아들리|Amine Adli|LW/RW|77|D|2000-05-10
22|크루피|Junior Kroupi|AM/ST|82|S|2006-06-23
24|후안루|Juanlu Sanchez|RB|78|P|2003-08-15
27|토트|Alex Toth|CM|76|E|2005-10-23
28|애런스|Max Aarons|RB|71||2000-01-04
29|제비슨|Daniel Jebbison|ST|71||2003-08-13
30|A.로드리게스|Alvaro Rodriguez|ST|76|H|2004-07-14
37|하얀|Rayan|RW/ST|79|DS|2006-08-03
44|밀로사블레비치|Veljko Milosavljevic|CB|78|T|2007-06-28`,
BRE:`1|켈러허|Caoimhin Kelleher|GK|82||1998-11-23
2|히키|Aaron Hickey|RB/LB|75||2002-06-10
3|헨리|Rico Henry|LB|78|P|1997-07-08
4|판덴베르흐|Sepp van den Berg|CB|79|H|2001-12-20
6|야르몰류크|Yehor Yarmoliuk|CM/DM|79|TE|2004-03-01
7|샤데|Kevin Schade|LW/ST|80|PH|2001-11-27
8|옌센|Mathias Jensen|CM|78|FV|1996-01-01
9|이고르 티아구|Igor Thiago|ST|84|SHK|2001-06-26
10|다실바|Josh Dasilva|CM/AM|72||1998-10-23
11|와타라|Dango Ouattara|RW/LW|81|PD|2002-02-11
12|발디마르손|Hakon Valdimarsson|GK|73||2001-10-13
13|C.윌슨|Callum Wilson|ST|74|S|1992-02-27
14|카르발류|Fabio Carvalho|AM/LW|75||2002-08-30
17|밀람보|Antoni Milambo|CM/AM|74||2005-04-03
18|M.상가레|Mamadou Sangare|CM/DM|79|E|2002-06-26
19|앤서니|Jaidon Anthony|LW|78|D|1999-12-01
20|아예르|Kristoffer Ajer|CB/RB|77||1998-04-17
22|콜린스|Nathan Collins|CB|81|HL|2001-04-30
23|루이스포터|Keane Lewis-Potter|LW/LB|80|ES|2001-02-22
24|담스고르|Mikkel Damsgaard|AM/LW|81|V|2000-07-03
25|디우프|El Hadji Malick Diouf|LB|79|FP|2004-12-29
27|야넬트|Vitaly Janelt|DM/CM|78|T|1998-05-10
31|밸컴|Ellery Balcombe|GK|67||1999-10-15
33|카요데|Michael Kayode|RB|80|FT|2004-07-10
36|김지수|Kim Ji-Soo|CB|70|T|2004-12-24
39|누네스|Gustavo Nunes|LW/RW|70|D|2005-11-20
44|슈스터|Jannik Schuster|CB|71||2006-05-16
48|프레드릭|Benjamin Fredrick|CB/RB|70||2005-05-28`,
BHA:`1|페르브뤼헌|Bart Verbruggen|GK|84|V|2002-08-18
3|하잠|Jaouen Hadjam|LB|75|P|2003-03-26
4|스트라위크|Pascal Struijk|CB|79|HK|1999-08-11
5|덩크|Lewis Dunk|CB|78|HL|1991-11-21
7|미토마|Kaoru Mitoma|LW|82|DP|1997-05-20
8|힌셜우드|Jack Hinshelwood|CM/RB|80|HE|2005-04-11
9|치마스|Stefanos Tzimas|ST|77|S|2006-01-06
10|뤼터|Georginio Rutter|AM/ST|80|D|2002-04-20
11|민테|Yankuba Minteh|RW/LW|82|PD|2004-07-22
12|P.데이비드|Promise David|ST|76|H|2001-07-03
13|그로스|Pascal Gross|CM/DM|82|FVK|1991-06-15
14|체마 안드레스|Chema Andres|DM|76|T|2005-04-25
15|오스만|Ibrahim Osman|LW/RW|74|P|2004-11-29
19|코스툴라스|Charalampos Kostoulas|ST/AM|79|S|2007-05-30
20|코스치냐|Costinha|RB|76||2000-03-26
21|보스칼리|Olivier Boscagli|CB|78|V|1997-11-18
22|코지어두베리|Amario Cozier-Duberry|RW|72||2005-05-29
23|스틸|Jason Steele|GK|70||1990-08-18
24|카디올루|Ferdi Kadioglu|LB/RB|82|DE|1999-10-07
25|디에고 고메스|Diego Gomez|CM/RW|82|ES|2003-03-27
26|아야리|Yasin Ayari|CM|81|EV|2003-10-06
27|비퍼르|Mats Wieffer|RB/DM|80|T|1999-11-16
28|퍼거슨|Evan Ferguson|ST|77|H|2004-10-19
29|더카위퍼르|Maxim De Cuyper|LB/LW|82|FV|2000-12-22
30|스보보다|Michael Svoboda|CB|75||1998-10-15
33|오라일리|Matt O'Riley|AM/CM|78|V|2000-11-21
35|얄쿠예|Malick Yalcouye|CM/DM|74|E|2005-11-18
36|요한나|Zadok Yohanna|RW/LW|73|P|2007-06-29
38|맥길|Tom McGill|GK|64||2000-03-25
39|아지즈|Femi Azeez|RW|74||2001-06-05
44|부슈코비치|Luka Vuskovic|CB|83|HST|2007-02-24
49|오리올라|Nehemiah Oriola|RW|65||2007-06-11`,
CHE:`1|E.마르티네스|Emiliano Martinez|GK|84|L|1992-09-02
2|팔레스트라|Marco Palestra|RB/RW|81|PD|2005-03-03
3|포파나|Wesley Fofana|CB|80|P|2000-12-17
4|바르코|Valentin Barco|LB/CM|80|V|2004-07-23
5|라크루아|Maxence Lacroix|CB|83|PT|2000-04-06
6|콜윌|Levi Colwill|CB/LB|82|V|2003-02-26
7|네투|Pedro Neto|RW/LW|83|PV|2000-03-09
9|주앙 페드루|Joao Pedro|ST/AM|85|SD|2001-09-26
10|파머|Cole Palmer|AM/RW|86|VSKF|2002-05-06
11|기튼스|Jamie Gittens|LW|77|DP|2004-08-08
14|J.헨더슨|Jordan Henderson|CM/DM|75|L|1990-06-17
17|로저스|Morgan Rogers|AM/LW|85|DS|2002-07-26
18|웰벡|Danny Welbeck|ST|78|S|1990-11-26
21|하토|Jorrel Hato|LB/CB|79|T|2006-03-07
22|에메가|Emmanuel Emegha|ST|79|PH|2003-02-03
23|켄다|Geovany Quenda|RW/LW|78|D|2007-04-30
24|R.제임스|Reece James|RB/DM|84|FTL|1999-12-08
25|카이세도|Moises Caicedo|DM/CM|87|TE|2001-11-02
27|귀스토|Malo Gusto|RB/LB|81|P|2003-05-19
28|샤먼로|Teddy Sharman-Lowe|GK|64||2003-03-30
29|차바리아|Pep Chavarria|LB|77||1998-04-10
30|안셀미노|Aaron Anselmino|CB|75||2005-04-29
34|아챔퐁|Josh Acheampong|CB/RB|76||2006-05-05
39|펜더르스|Mike Penders|GK|76||2005-07-31
41|이스테방|Estevao|RW/AM|83|DPS|2007-04-24
44|슬로니나|Gabriel Slonina|GK|68||2004-05-15
45|라비아|Romeo Lavia|DM/CM|79|D|2004-01-06`,
COV:`2|피녹|Ethan Pinnock|CB|75|H|1993-05-29
3|J.다실바|Jay Dasilva|LB|72||1998-04-22
4|B.토머스|Bobby Thomas|CB|74|H|2001-01-30
5|루도니|Jack Rudoni|AM/CM|77|FHS|2001-06-14
6|그라임스|Matt Grimes|CM/DM|75|VL|1995-07-15
7|사카모토|Tatsuhiro Sakamoto|RW|74|DE|1996-10-22
8|이렌치|Caleb Yirenkyi|CM/RB|74|E|2006-01-15
9|심스|Ellis Simms|ST|72|H|2001-01-05
10|메이슨클라크|Ephron Mason-Clark|LW|75|P|1999-08-25
11|H.라이트|Haji Wright|ST/LW|76|PS|1998-03-27
12|음푸니|Stephen Mfuni|CB/LB|67||2008-02-12
13|B.윌슨|Ben Wilson|GK|68||1992-08-09
14|아워니이|Taiwo Awoniyi|ST|76|H|1997-08-12
16|오니에카|Frank Onyeka|DM/CM|75|E|1998-01-01
18|차우나|Loum Tchaouna|RW/LW|75|P|2003-09-08
19|러시워스|Carl Rushworth|GK|76||2001-07-02
20|케슬러헤이든|Kaine Kesler-Hayden|RB/LB|71||2002-10-23
21|비드웰|Jake Bidwell|LB|68||1993-03-21
22|라티보디어|Joel Latibeaudiere|CB|70||2000-01-06
23|토머스아산테|Brandon Thomas-Asante|ST/LW|74|P|1998-12-29
24|아멘다|Aurele Amenda|CB|74|T|2003-07-31
25|벤틀리|Dan Bentley|GK|69||1993-07-13
26|울펜덴|Luke Woolfenden|CB|71||1998-10-21
27|판에베이크|Milan van Ewijk|RB|75|PE|2000-09-08
28|에클스|Josh Eccles|CM|71||2000-04-06
29|토르프|Victor Torp|CM|75|S|1999-07-30
34|그보호|Yann Gboho|AM/LW|75|D|2001-01-14
38|하머르|Gustavo Hamer|AM/CM|77|VF|1997-06-24
49|셰리프|Sidiki Cherif|ST|70||2006-12-15`,
CRY:`1|D.헨더슨|Dean Henderson|GK|82|L|1997-03-12
3|미첼|Tyrick Mitchell|LB|79|TE|1999-09-01
4|리아드|Chadi Riad|CB|75||2003-06-17
5|디사시|Axel Disasi|CB|77|H|1998-03-11
6|캉보|Jaydee Canvot|CB|76||2006-07-29
7|이스마일라 사르|Ismaila Sarr|RW/ST|82|PS|1998-02-25
8|레르마|Jefferson Lerma|DM/CB|77|T|1994-10-25
9|은케티아|Eddie Nketiah|ST|76|S|1999-05-30
10|피노|Yeremy Pino|AM/LW|80|DF|2002-10-20
11|맥닐|Dwight McNeil|LW|77|F|1999-11-22
12|고조|Zavier Gozo|RW|73|P|2007-03-22
14|마테타|Jean-Philippe Mateta|ST|82|SHK|1997-06-28
17|도미야스|Takehiro Tomiyasu|CB/RB|75|T|1998-11-05
18|가마다|Daichi Kamada|CM/AM|79|V|1996-08-05
19|W.휴스|Will Hughes|CM/DM|75||1995-04-17
20|워튼|Adam Wharton|CM/DM|84|V|2004-02-06
21|아하노르|Honest Ahanor|CB/LB|75||2008-02-23
22|스트란드 라르센|Jorgen Strand Larsen|ST|79|H|2000-02-06
23|Q.팀버르|Quinten Timber|CM|80|ET|2001-06-17
24|오소리오|Dario Osorio|RW/AM|75|D|2004-01-24
25|칼라일리|Anan Khalaili|RB/RW|77|P|2004-09-03
26|C.리처즈|Chris Richards|CB|80|T|2000-03-28
27|프란사|Matheus Franca|AM|72||2004-04-01
28|두쿠레|Cheick Doucoure|DM|76|T|2000-01-08
29|게상|Evann Guessand|ST/RW|76|P|2001-07-01
30|밍게사|Oscar Mingueza|RB/CB|79|V|1999-05-13
31|매슈스|Remi Matthews|GK|65||1994-02-10
33|칠웰|Ben Chilwell|LB/CB|73||1996-12-21
44|W.베니테스|Walter Benitez|GK|75||1993-01-19`,
EVE:`1|픽퍼드|Jordan Pickford|GK|84|L|1994-03-07
2|메이틀런드나일스|Ainsley Maitland-Niles|RB/CM|75||1997-08-29
4|브랜스웨이트|Jarrad Branthwaite|CB|83|TP|2002-06-27
5|킨|Michael Keane|CB|76|H|1993-01-11
6|타코우스키|James Tarkowski|CB|80|HL|1992-11-19
8|듀스버리홀|Kiernan Dewsbury-Hall|AM/CM|82|ES|1998-09-06
10|그릴리시|Jack Grealish|LW/AM|81|DV|1995-09-10
11|바리|Thierno Barry|ST|80|HS|2002-10-21
12|트래버스|Mark Travers|GK|72||1999-05-18
15|오브라이언|Jake O'Brien|RB/CB|79|H|2001-05-15
16|미콜렌코|Vitalii Mykolenko|LB|77|T|1999-05-29
19|T.조지|Tyrique George|LW|75|D|2006-02-04
20|디블링|Tyler Dibling|RW/AM|76|D|2006-02-17
22|B.존슨|Brennan Johnson|RW/ST|79|PS|2001-05-23
23|뇌르고르|Christian Norgaard|DM|78|TH|1994-03-10
24|알카라스|Charly Alcaraz|AM/CM|76||2002-11-30
30|해크니|Hayden Hackney|CM|78|V|2002-06-26
31|T.킹|Tom King|GK|62||1995-03-09
34|뢸|Merlin Rohl|CM/AM|77|P|2002-07-05
37|가너|James Garner|CM/RB|82|FTE|2001-03-13
45|H.암스트롱|Harrison Armstrong|CM|73||2007-01-19`,
FUL:`1|레노|Bernd Leno|GK|81||1992-03-04
2|테테|Kenny Tete|RB|77||1995-10-09
3|배시|Calvin Bassey|CB/LB|80|P|1999-12-31
4|쿠엔카|Jorge Cuenca|CB|75||1999-11-17
5|안데르센|Joachim Andersen|CB|80|VH|1996-05-31
6|리드|Harrison Reed|CM/DM|73||1995-01-27
7|곤살로 가르시아|Gonzalo Garcia|ST|79|HS|2004-03-24
8|C.팔라시오스|Cesar Palacios|AM|74||2004-11-11
9|무니스|Rodrigo Muniz|ST|78|HS|2001-05-04
10|케어니|Tom Cairney|CM|73|V|1991-01-20
11|케빈|Kevin|LW|78|D|2003-01-04
14|보브|Oscar Bobb|RW/AM|77|D|2003-07-12
15|H.라르손|Hugo Larsson|CM|78|E|2004-06-27
16|베르게|Sander Berge|DM/CM|79|T|1998-02-14
17|이워비|Alex Iwobi|CM/AM|81|VE|1996-05-03
18|쿠시아사레|Jonah Kusi-Asare|ST|70||2007-07-04
19|S.찰스|Shea Charles|DM/CM|76|T|2003-11-05
20|M.앙헬|Manuel Angel|CM|73||2004-03-15
21|카스타뉴|Timothy Castagne|RB|75||1995-12-05
22|아펜그루버|David Affengruber|CB|77|T|2001-03-19
23|르콩트|Benjamin Lecomte|GK|72||1991-04-26
24|조시 킹|Josh King|AM/CM|77|D|2007-01-03
30|세세뇽|Ryan Sessegnon|LB/LW|77|P|2000-05-18
32|스미스 로|Emile Smith Rowe|AM/LW|78|S|2000-07-28
33|A.로빈슨|Antonee Robinson|LB|80|PE|1997-08-08
36|보르토|Alex Borto|GK|60||2003-10-15
44|드 푸주롤|Luc De Fougerolles|CB|69||2005-10-12`,
HUL:`1|버틀런드|Jack Butland|GK|75||1993-03-10
2|코일|Lewie Coyle|RB|71|L|1995-10-15
3|자일스|Ryan Giles|LB|75|PF|2000-01-26
4|C.휴스|Charlie Hughes|CB|75|T|2003-10-16
5|모리타|Hidemasa Morita|CM/DM|77|EV|1995-05-10
6|아자이|Semi Ajayi|CB|72|H|1993-11-09
7|소르바 토머스|Sorba Thomas|RW/LW|75|F|1999-01-25
8|마타조|Eliot Matazo|CM/DM|73||2002-02-15
9|맥버니|Oliver McBurnie|ST|78|HSK|1996-06-04
10|벨루미|Mohamed Belloumi|RW/AM|77|D|2002-06-01
11|겔하르트|Joe Gelhardt|AM/ST|75|S|2002-05-04
12|D.필립스|Dillon Phillips|GK|65||1995-06-11
14|예르토달|Jens Hjerto-Dahl|CM|75|H|2005-10-31
15|이건|John Egan|CB|72|H|1992-10-20
17|맥네어|Paddy McNair|CB/RB|70||1995-04-27
18|노턴커피|Brooke Norton-Cuffy|RB|76|P|2004-01-12
19|촐라키스|Konstantinos Tzolakis|GK|79||2002-11-08
21|스트라우드|Elliot Stroud|LB/LW|73||2002-06-22
22|헤링턴|Lucas Herrington|CB|74|H|2007-09-05
23|타깃|Matt Targett|LB|72||1995-09-18
25|M.크룩스|Matt Crooks|CM/AM|72|H|1994-01-20
27|슬레이터|Regan Slater|CM|74|E|1999-09-11
28|안사|Ilyas Ansah|LW/ST|75|P|2004-11-08
29|구르나두아트|Lucas Gourna-Douath|DM|76|T|2003-08-05
32|N.멘디|Nobel Mendy|CB/LB|76||2004-09-03
33|외뮈르|Abdulkadir Omur|AM/RW|73|D|1999-06-25
42|이로에그부남|Tim Iroegbunam|CM/DM|76|E|2003-06-30
50|M.초|Mohamed-Ali Cho|RW/ST|73|P|2004-01-19`,
IPS:`1|A.파머|Alex Palmer|GK|73||1996-08-10
2|펄롱|Darnell Furlong|RB|72|H|1995-10-31
3|L.데이비스|Leif Davis|LB|77|FE|1999-12-31
4|키프레|Cedric Kipre|CB|72||1996-12-09
5|마투시와|Azor Matusiwa|DM/CM|75|TE|1998-04-28
6|디오프|Issa Diop|CB|74|H|1997-01-09
7|파타우|Abdul Fatawu|RW|76|PD|2004-03-08
8|에겔리|Sindre Egeli|RW|74||2006-06-21
9|플레밍|Zian Flemming|ST/AM|76|SH|1998-08-01
10|엔시소|Julio Enciso|AM/LW|77|DS|2004-01-23
11|필로진|Jaden Philogene|LW|76|DS|2002-02-08
12|플로렌티누|Florentino|DM|76|T|1999-08-19
14|J.테일러|Jack Taylor|CM|73||1998-06-23
19|에메르송|Emersonn|ST|74|P|2004-07-16
20|매커티어|Kasey McAteer|RW|73||2001-11-22
23|루키치|Sasa Lukic|CM/DM|76|E|1996-08-13
24|그리브스|Jacob Greaves|CB/LB|74||2000-09-12
25|E.팔라시오스|Exequiel Palacios|CM|78|V|1998-10-05
26|오셰이|Dara O'Shea|CB|75|L|1999-03-04
27|버튼|David Button|GK|62||1989-02-27
28|월턴|Christian Walton|GK|71||1995-11-09
29|악폼|Chuba Akpom|ST/AM|74|S|1995-10-09
32|M.누녜스|Marcelino Nunez|CM/AM|74|F|2000-03-01
33|메흐메티|Anis Mehmeti|LW/AM|74||2001-01-09
37|스헤르펀|Kjell Scherpen|GK|75||2000-01-23
38|마에다|Daizen Maeda|LW/ST|78|PE|1997-10-20
42|A.와타라|Abdoul Ouattara|RW|72|P|2005-10-22
47|J.클라크|Jack Clarke|LW|75|D|2000-11-23`,
LEE:`1|트래퍼드|James Trafford|GK|82||2002-10-10
2|보글|Jayden Bogle|RB|78|PE|2000-07-27
3|구드문드손|Gabriel Gudmundsson|LB|79|PE|1999-04-29
4|암파두|Ethan Ampadu|DM/CB|80|TL|2000-09-14
5|무하레모비치|Tarik Muharemovic|CB|80|VT|2003-02-28
6|로든|Joe Rodon|CB|79|H|1997-10-22
7|D.제임스|Daniel James|RW|77|P|1997-11-10
8|롱스태프|Sean Longstaff|CM|77|E|1997-10-30
9|칼버트르윈|Dominic Calvert-Lewin|ST|83|HSK|1997-03-16
10|H.윌슨|Harry Wilson|RW/AM|81|FS|1997-03-22
11|애런슨|Brenden Aaronson|AM/RW|78|E|2000-10-22
14|L.은메차|Lukas Nmecha|ST|76|S|1998-12-14
15|비욜|Jaka Bijol|CB|79|H|1999-02-05
16|체테러|Michael Zetterer|GK|74||1995-07-12
18|슈타흐|Anton Stach|CM/DM|81|FE|1998-11-15
19|오카포|Noah Okafor|LW/ST|80|DS|2000-05-24
21|케언스|Alex Cairns|GK|62||1993-01-04
22|다나카|Ao Tanaka|CM|78|V|1998-09-10
23|바호야|Jean-Matteo Bahoya|LW|75|P|2005-05-07
24|저스틴|James Justin|LB/RB|78||1998-02-23
26|바르|Melvin Bard|LB|76||2000-11-06
30|엘베디|Nico Elvedi|CB|77||1996-09-30
44|그루에프|Ilia Gruev|DM/CM|76||2000-05-06
48|머해디|Rory Mahady|GK|60||2006-06-30
50|A.크레스웰|Alfie Cresswell|CB|62||2007-07-15`,
LIV:`1|알리송 베케르|Alisson Becker|GK|87|L|1992-10-02
2|J.고메스|Joe Gomez|CB/RB|76||1997-05-23
3|엔도|Wataru Endo|DM|76|T|1993-02-09
4|판데이크|Virgil van Dijk|CB|86|HTL|1991-07-08
5|자케|Jeremy Jacquet|CB|80|T|2005-07-13
6|케르케즈|Milos Kerkez|LB|81|PE|2003-11-07
7|비르츠|Florian Wirtz|AM/LW|87|VD|2003-05-03
8|소보슬러이|Dominik Szoboszlai|CM/RB|86|FEV|2000-10-25
9|이사크|Alexander Isak|ST|88|SPD|1999-09-21
10|맥알리스터|Alexis Mac Allister|CM|84|V|1998-12-24
12|브래들리|Conor Bradley|RB|80|P|2003-07-09
14|키에사|Federico Chiesa|RW/LW|77|S|1997-10-25
15|레오니|Giovanni Leoni|CB|76|H|2006-12-21
18|학포|Cody Gakpo|LW/ST|82|S|1999-05-07
21|치미카스|Kostas Tsimikas|LB|75|F|1996-05-12
22|에키티케|Hugo Ekitike|ST/LW|85|DS|2002-06-20
23|V.무뇨스|Victor Munoz|RW/LW|79|P|2003-07-13
25|마마르다슈빌리|Giorgi Mamardashvili|GK|82||2000-09-29
28|우드먼|Freddie Woodman|GK|69||1997-03-04
29|바르콜라|Bradley Barcola|LW/RW|85|DPV|2002-09-02
30|프림퐁|Jeremie Frimpong|RB/RW|81|P|2000-12-10
33|R.아라우호|Ronald Araujo|CB/RB|83|THP|1999-03-07
38|흐라벤베르흐|Ryan Gravenberch|DM/CM|86|DT|2002-05-16
42|뇨니|Trey Nyoni|CM|72||2007-06-30
44|챔버스|Luke Chambers|LB|66||2004-06-24
52|마바야|Isaac Mabaya|RB|64||2004-09-22
53|매코널|James McConnell|CM|67||2004-09-13
56|야로시|Vitezslav Jaros|GK|69||2001-07-23
67|쿠마스|Lewis Koumas|LW|66||2005-09-19
73|은구모하|Rio Ngumoha|LW|77|DP|2008-08-29
76|댄스|Jayden Danns|ST|67||2006-01-16`,
MCI:`1|돈나룸마|Gianluigi Donnarumma|GK|89||1999-02-25
3|후벵 디아스|Ruben Dias|CB|86|TL|1997-05-14
5|E.앤더슨|Elliot Anderson|CM/DM|86|TEV|2002-11-06
6|게히|Marc Guehi|CB|86|TV|2000-07-13
7|은디아예|Iliman Ndiaye|LW/AM|83|DK|2000-03-06
8|코바치치|Mateo Kovacic|CM/DM|80|VD|1994-05-06
9|홀란|Erling Haaland|ST|93|SPHK|2000-07-21
10|셰르키|Rayan Cherki|AM/RW|87|VD|2003-08-17
11|도쿠|Jeremy Doku|LW/RW|86|DP|2002-05-27
13|베티넬리|Marcus Bettinelli|GK|65||1992-05-24
17|엔소 페르난데스|Enzo Fernandez|CM/AM|86|VF|2001-01-17
21|아이트누리|Rayan Ait-Nouri|LB|80|D|2001-06-06
22|비토르 헤이스|Vitor Reis|CB|77||2006-01-12
24|그바르디올|Josko Gvardiol|CB/LB|85|TP|2002-01-23
27|마테우스 누네스|Matheus Nunes|RB/CM|82|PE|1998-08-27
28|룰리|Geronimo Rulli|GK|77||1992-05-20
30|에체베리|Claudio Echeverri|AM|75|D|2006-01-02
32|부아디|Ayyoub Bouaddi|CM/DM|79|V|2007-10-02
33|N.오라일리|Nico O'Reilly|LB/CM|84|HS|2005-03-21
37|알랑|Allan|RW|73||2004-04-19
42|세메뇨|Antoine Semenyo|RW/LW|85|PSD|2000-01-07
45|후사노프|Abdukodir Khusanov|CB/RB|83|PT|2004-02-29
47|포든|Phil Foden|AM/RW|85|DS|2000-05-28
56|매커이두|Ryan McAidoo|LW|67||2008-06-24
61|브레이스웨이트|Kaden Braithwaite|CB|62||2008-02-08
82|R.루이스|Rico Lewis|RB/CM|78|V|2004-11-21`,
MUN:`1|라먼스|Senne Lammens|GK|82||2002-07-07
2|달로|Diogo Dalot|RB/LB|80|E|1999-03-18
3|마즈라위|Noussair Mazraoui|RB/CB|79|T|1997-11-14
4|더리흐트|Matthijs de Ligt|CB|82|HT|1999-08-12
5|매과이어|Harry Maguire|CB|80|H|1993-03-05
6|리산드로 마르티네스|Lisandro Martinez|CB|82|TV|1998-01-18
7|마운트|Mason Mount|AM/CM|79|E|1999-01-10
8|B.페르난데스|Bruno Fernandes|AM/CM|88|VFKL|1994-09-08
9|래시퍼드|Marcus Rashford|LW/ST|82|PSF|1997-10-31
10|쿠냐|Matheus Cunha|AM/ST|84|DS|1999-05-27
11|지르크제이|Joshua Zirkzee|ST/AM|77|V|2001-05-22
12|달로우|Karl Darlow|GK|69||1990-10-08
13|도르구|Patrick Dorgu|LB/LW|79|P|2004-10-26
15|요로|Leny Yoro|CB|80|P|2005-11-13
16|아마드|Amad Diallo|RW/AM|82|D|2002-07-11
17|안드레이 산투스|Andrey Santos|CM/DM|80|ES|2004-05-03
18|틸레만스|Youri Tielemans|CM|82|VF|1997-05-07
19|음뵈모|Bryan Mbeumo|RW/ST|85|SPF|1999-08-07
20|발레바|Carlos Baleba|DM/CM|82|TP|2004-01-03
22|히턴|Tom Heaton|GK|63||1986-04-15
23|쇼|Luke Shaw|LB/CB|78||1995-07-12
25|우가르테|Manuel Ugarte|DM|77|T|2001-04-11
26|헤븐|Ayden Heaven|CB|76||2006-09-22
30|셰슈코|Benjamin Sesko|ST|82|HPS|2003-05-31
31|레이시|Shea Lacey|RW|72|D|2007-04-14
37|마이누|Kobbie Mainoo|CM|82|DV|2005-04-19
38|J.플레처|Jack Fletcher|CM|67||2007-03-19
39|T.플레처|Tyler Fletcher|DM/CM|67||2007-03-19
41|애머스|Harry Amass|LB|70||2007-03-16`,
NEW:`1|포프|Nick Pope|GK|79||1992-04-19
2|리브라멘토|Tino Livramento|RB/LB|82|PE|2002-11-12
3|L.홀|Lewis Hall|LB|82|VF|2004-09-08
4|보트만|Sven Botman|CB|80|H|2000-01-12
5|셰르|Fabian Schar|CB|78|V|1991-12-20
6|니코 곤살레스|Nico Gonzalez|DM/CM|80|T|2002-01-03
7|조엘린통|Joelinton|CM/LW|81|EH|1996-08-14
8|밤바|Aladji Bamba|DM/CM|77|T|2006-07-14
9|위사|Yoane Wissa|ST|80|S|1996-09-03
10|오술라|William Osula|ST|77|P|2003-08-04
11|반스|Harvey Barnes|LW|83|SP|1997-12-09
12|티아우|Malick Thiaw|CB|82|HP|2001-08-08
14|스퇴르|Sean Steur|CM/AM|75|V|2008-01-11
17|B.투레|Bazoumana Toure|LW|78|PD|2006-03-02
19|엘랑가|Anthony Elanga|RW/LW|79|P|2002-04-27
20|페르난데스파르도|Matias Fernandez-Pardo|ST/LW|78|D|2005-02-03
21|호르니체크|Lukas Hornicek|GK|79||2002-07-13
23|J.머피|Jacob Murphy|RW|78|V|1995-02-24
24|자우앵|Ewen Jaouen|GK|73||2005-12-29
28|윌록|Joe Willock|CM|77|E|1999-08-20
29|길레스피|Mark Gillespie|GK|61||1992-03-27
33|번|Dan Burn|CB/LB|79|H|1992-05-09
37|데디치|Amar Dedic|RB|79|P|2002-08-18
41|J.램지|Jacob Ramsey|CM/LW|78|D|2001-05-28
51|샤하르|Leo Shahar|RB|65||2007-03-18
67|마일리|Lewis Miley|CM/RB|78|V|2006-05-01`,
NFO:`2|디오망드|Ousmane Diomande|CB|81|TP|2003-12-04
3|N.윌리엄스|Neco Williams|LB/RB|80|E|2001-04-13
4|모라투|Morato|CB/LB|76||2001-06-30
5|무릴루|Murillo|CB|82|TV|2002-07-04
6|I.상가레|Ibrahim Sangare|DM/CM|80|TH|1997-12-02
7|허드슨오도이|Callum Hudson-Odoi|LW|79|D|2000-11-07
8|도밍게스|Nicolas Dominguez|CM|77|E|1998-06-28
9|C.우드|Chris Wood|ST|78|HS|1991-12-07
10|깁스화이트|Morgan Gibbs-White|AM/CM|84|VSK|2000-01-27
11|이고르 제주스|Igor Jesus|ST|79|HE|2001-02-25
12|주앙 비토르|John Victor|GK|74||1996-02-13
14|은도예|Dan Ndoye|RW/LW|80|P|2000-10-25
15|칼리뮈앙도|Arnaud Kalimuendo|ST|76|S|2002-01-20
19|델랍|Liam Delap|ST|79|PH|2003-02-08
21|슐라거|Xaver Schlager|CM/DM|78|E|1997-09-28
22|예이츠|Ryan Yates|CM/DM|73|L|1997-11-21
23|자이르 쿠냐|Jair Cunha|CB|74|H|2005-03-07
24|맥아티|James McAtee|AM/RW|76|D|2002-10-18
25|네츠|Luca Netz|LB|74||2003-05-15
26|셀스|Matz Sels|GK|81||1992-02-26
27|D.무뇨스|Daniel Munoz|RB|82|ES|1996-05-26
31|밀렌코비치|Nikola Milenkovic|CB|82|H|1997-10-12
33|벤다|Steven Benda|GK|68||1998-10-01
34|아이나|Ola Aina|RB/LB|79|T|1996-10-08
37|사보나|Nicolo Savona|RB/CB|77||2003-03-19
44|Z.애벗|Zach Abbott|CB|68||2006-05-13`,
SUN:`4|단조|Kevin Danso|CB|79|T|1998-09-19
5|밸러드|Dan Ballard|CB|78|H|1999-09-22
6|메탈리|Dayann Methalie|LB|75||2006-02-15
7|탈비|Chemsdine Talbi|RW/LW|77|D|2005-05-09
8|A.브라운|Alan Browne|CM|70||1995-04-15
9|브로베이|Brian Brobbey|ST|80|H|2002-02-01
10|앙굴로|Nilson Angulo|LW|76|P|2003-06-19
11|릭|Chris Rigg|AM/CM|75||2007-06-18
12|뫼니에|Thomas Meunier|RB|74||1991-09-12
13|오나이언|Luke O'Nien|CB/CM|71|L|1994-11-21
14|먼들|Romaine Mundle|LW|73||2003-04-24
15|알데레테|Omar Alderete|CB|79|HT|1996-12-26
17|헤이닐두|Reinildo Mandava|LB/CB|76|T|1994-01-21
18|이지도르|Wilson Isidor|ST|77|P|2000-08-27
19|디아라|Habib Diarra|CM/RW|78|E|2004-01-03
20|무키엘레|Nordi Mukiele|RB/CB|80|T|1997-11-01
21|S.무어|Simon Moore|GK|62||1990-05-19
22|루프스|Robin Roefs|GK|83||2003-01-17
27|사디키|Noah Sadiki|CM/DM|79|E|2004-12-17
28|르 페|Enzo Le Fee|CM/AM|80|VFK|2000-02-03
31|엘보리|Melker Ellborg|GK|70||2003-05-22
32|흄|Trai Hume|RB/LB|78|TE|2002-03-18
34|자카|Granit Xhaka|CM/DM|82|VL|1992-09-27
37|타 비|Jocelin Ta Bi|RW|72||2005-02-09
39|M.포파나|Malick Fofana|LW/RW|79|PD|2005-03-31
57|투티에로프|Tymur Tutierov|LW/ST|64||2005-06-11`,
TOT:`3|A.로버트슨|Andy Robertson|LB|78|FL|1994-03-11
4|토신|Tosin Adarabioyo|CB|77|H|1997-09-24
5|세네시|Marcos Senesi|CB|81|V|1997-05-10
6|판헤커|Jan Paul van Hecke|CB|82|TV|2000-06-08
7|시몬스|Xavi Simons|AM/LW|83|DV|2003-04-21
8|갤러거|Conor Gallagher|CM|80|E|2000-02-06
10|매디슨|James Maddison|AM/CM|83|VFK|1996-11-23
11|텔|Mathys Tel|LW/ST|79|S|2005-04-27
13|우도기|Destiny Udogie|LB|80|P|2002-11-28
14|그레이|Archie Gray|CM/RB|79|T|2006-03-12
15|베리발|Lucas Bergvall|CM/AM|80|D|2006-02-02
16|토날리|Sandro Tonali|CM/DM|86|TEF|2000-05-08
17|사비뉴|Savio|LW/RW|80|DP|2004-04-10
18|M.페르난데스|Mateus Fernandes|CM|82|EV|2004-07-10
19|솔란케|Dominic Solanke|ST|80|H|1997-09-14
20|쿠두스|Mohammed Kudus|RW/AM|82|DP|2000-08-02
21|쿨루셉스키|Dejan Kulusevski|RW/AM|82|V|2000-04-25
22|마르무시|Omar Marmoush|ST/LW|83|SPF|1999-02-07
23|페드로 포로|Pedro Porro|RB|82|FV|1999-09-13
27|무드리크|Mykhailo Mudryk|LW|76|P|2001-01-05
28|오도베르|Wilson Odobert|LW/RW|77|D|2004-11-28
30|벤탕쿠르|Rodrigo Bentancur|DM/CM|80|T|1997-06-25
31|킨스키|Antonin Kinsky|GK|79||2003-03-13
33|B.데이비스|Ben Davies|CB/LB|71||1993-04-24
37|판더펜|Micky van de Ven|CB/LB|84|PT|2001-04-19
39|두브라브카|Martin Dubravka|GK|73||1989-01-15
40|오스틴|Brandon Austin|GK|64||1999-01-08
47|M.무어|Mikey Moore|LW/RW|75|D|2007-08-11
68|윌리엄스바넷|Luca Williams-Barnett|AM|67||2008-10-01`,
/* --- 2부에 있는 승격 후보 3팀 (2026년 9월 명단). 다음 시즌에 강등 팀과 자리를 바꿉니다. 생일은 나이로 어림한 값 --- */
WHU:`1|헤르만센|Mads Hermansen|GK|77|V|2000-07-11
23|아레올라|Alphonse Areola|GK|75||1993-02-27
49|헤릭|Finlay Herrick|GK|60||2006-01-15
2|워커피터스|Kyle Walker-Peters|RB/LB|75|D|1997-04-13
3|킬먼|Max Kilman|CB|76|H|1997-05-23
15|마브로파노스|Konstantinos Mavropanos|CB|76|H|1997-12-11
18|보이로|Adama Boiro|LB|74|P|2002-06-22
30|스칼스|Ollie Scarles|LB|71||2005-12-12
34|벨트만|Joel Veltman|RB/CB|73|T|1992-01-15
4|E.알바레스|Edson Alvarez|DM/CB|77|TH|1997-10-24
7|엥얼스|Arne Engels|CM|77|FK|2003-09-08
10|솔로몬|Manor Solomon|LW|76|D|1999-07-24
14|무카사|Divine Mukasa|AM/CM|72|D|2007-08-22
17|M.캉테|Mohamadou Kante|DM/CM|73|E|2005-09-10
27|마가사|Soungoutou Magassa|DM/CB|76|T|2003-10-08
28|소우체크|Tomas Soucek|CM/DM|76|H|1995-02-27
61|오포드|Lewis Orford|CM|65||2006-02-18
9|피루|Joel Piroe|ST/AM|75|S|1999-08-02
11|카스테야노스|Valentin Castellanos|ST|77|S|1998-10-03
19|파블루|Pablo Felipe|ST|74|H|2004-01-03
20|보언|Jarrod Bowen|RW/ST|82|SEL|1996-12-20
21|라마드리드|Keiber Lamadrid|LW/RW|70|P|2003-08-16
22|코르네|Maxwel Cornet|LW/ST|71||1996-09-27
35|에우스트뵈|Edvin Austbo|LW/RW|72|D|2005-05-01`,
MID:`1|비테크|Radek Vitek|GK|75||2003-10-24
31|브린|Sol Brynn|GK|69||2000-10-30
2|브리튼|Callum Brittain|RB|72|E|1998-03-12
3|바이럼|Sam Byram|LB/RB|69||1993-09-16
4|A.필립스|Ashley Phillips|CB|73|H|2005-06-26
5|A.존스|Alfie Jones|CB|72||1997-10-07
12|에일링|Luke Ayling|CB/RB|69|L|1991-08-25
17|아르프스텐|Max Arfsten|LB/LW|74|P|2001-04-19
25|에드먼슨|George Edmundson|CB|69|H|1997-08-15
29|말란다|Adilson Malanda|CB|74|PT|2001-10-29
30|보르헤스|Neto Borges|LB|71||1996-09-13
6|베르홀터|Sebastian Berhalter|DM/CM|74|FE|2001-05-10
8|맥그리|Riley McGree|AM/CM|73|V|1998-11-02
9|T.콘웨이|Tommy Conway|AM/ST|74|S|2002-08-06
10|A.모리스|Aidan Morris|DM/CM|76|TE|2001-11-16
14|피어트해리스|Myles Peart-Harris|RW/CM|71|D|2002-09-18
18|배런|Connor Barron|CM|73|E|2002-08-29
19|캐슬다인|Leo Castledine|AM/LW|72|D|2005-08-20
21|푸크슈타스|Rokas Puksta|CM|73|E|2004-08-25
7|랭크시어|Will Lankshear|ST|77|SH|2005-04-20
13|스트렐레츠|David Strelec|ST|75|S|2001-04-04
16|사르미엔토|Jeremy Sarmiento|LW/AM|73|D|2002-06-16
22|K.조지프|Kyle Joseph|ST|71|P|2001-09-10
46|B.헌트|Hunt|CB|60||2008-02-10
48|그리넙|Greenup|CM|60||2008-04-10`,
WOL:`1|조제 사|Jose Sa|GK|76||1993-01-17
13|비르지니아|Joao Virginia|GK|73||1999-10-10
26|러디|John Ruddy|GK|61||1986-10-24
2|트리피어|Kieran Trippier|RB|74|FVL|1990-09-19
3|우고 부에노|Hugo Bueno|LB|75|D|2002-09-18
4|올라군주|Olagunju|CB|62||2007-06-10
15|Y.모스케라|Yerson Mosquera|CB|75|P|2001-05-02
24|토티|Toti Gomes|CB/LB|76|H|1999-01-16
33|코난|Ghislain Konan|LB|72||1995-12-27
34|지가|Nasser Djiga|CB|73|T|2002-11-15
37|크레이치|Ladislav Krejci|CB/DM|77|HL|1999-04-20
38|차차우아|Jackson Tchatchoua|RB|74|P|2001-09-07
5|무네치|Marshall Munetsi|CM/DM|75|E|1996-06-22
7|안드레|Andre Trindade|DM/CM|79|TV|2001-07-16
8|조던 제임스|Jordan James|CM/DM|75|S|2004-07-02
20|T.도일|Tommy Doyle|CM|73|F|2001-10-17
21|호드리구 고메스|Rodrigo Gomes|RW/RB|75|P|2003-07-07
27|벨가르드|Jean-Ricner Bellegarde|AM/CM|75|D|1998-06-27
28|페르 로페스|Fer Lopez|AM|73|V|2004-05-24
36|M.마네|Mateus Mane|AM/LW|76|D|2007-09-16
9|히메네스|Raul Jimenez|ST|76|SHK|1991-05-05
10|A.암스트롱|Adam Armstrong|ST/LW|75|S|1997-02-10
11|B.트라오레|Bertrand Traore|RW|71||1995-09-06
14|니브|Neave|ST|60||2007-05-10
19|사이드|Rafiki Said|LW/RW|74|P|2000-03-15
23|치레와|Tawanda Chirewa|LW/AM|69|D|2003-10-11`
};

/* 라운드별 날짜와 경기 (홈-원정). 공식 발표 일정 기준 */
const ROUNDS = `2026-08-22 ARS-COV,HUL-MUN,EVE-CRY,IPS-SUN,NFO-LEE,BRE-TOT,BHA-AVL,MCI-BOU,NEW-LIV,FUL-CHE
2026-08-29 CRY-MCI,LIV-NFO,BOU-EVE,COV-HUL,TOT-NEW,CHE-BHA,LEE-BRE,SUN-FUL,MUN-IPS,AVL-ARS
2026-09-05 IPS-LIV,NEW-BOU,BRE-SUN,BHA-LEE,FUL-CRY,MCI-COV,NFO-TOT,HUL-AVL,EVE-MUN,ARS-CHE
2026-09-12 BOU-BRE,AVL-NFO,CHE-HUL,CRY-IPS,LIV-FUL,TOT-EVE,SUN-ARS,COV-BHA,MUN-MCI,LEE-NEW
2026-09-19 BRE-CHE,TOT-AVL,BHA-ARS,EVE-IPS,NEW-HUL,NFO-COV,BOU-LIV,LEE-CRY,MCI-SUN,FUL-MUN
2026-10-10 ARS-LEE,AVL-BRE,CHE-BOU,IPS-FUL,SUN-BHA,MUN-TOT,CRY-NFO,HUL-EVE,LIV-MCI,COV-NEW
2026-10-17 EVE-CHE,BRE-LIV,FUL-HUL,MCI-IPS,NEW-AVL,BOU-SUN,BHA-CRY,LEE-MUN,NFO-ARS,TOT-COV
2026-10-24 IPS-NFO,AVL-MCI,ARS-EVE,COV-FUL,LIV-BHA,CHE-TOT,CRY-NEW,HUL-BRE,MUN-BOU,SUN-LEE
2026-10-31 CHE-MUN,BOU-LEE,BRE-NFO,COV-SUN,HUL-IPS,MCI-BHA,TOT-CRY,AVL-FUL,LIV-ARS,NEW-EVE
2026-11-07 EVE-COV,LEE-TOT,ARS-HUL,FUL-NEW,NFO-MCI,BHA-BRE,CRY-LIV,IPS-BOU,SUN-CHE,MUN-AVL
2026-11-21 MCI-FUL,BOU-NFO,AVL-SUN,CHE-LEE,COV-CRY,TOT-IPS,NEW-ARS,HUL-BHA,LIV-MUN,BRE-EVE
2026-11-28 NFO-CHE,LEE-COV,MUN-BRE,IPS-AVL,EVE-LIV,BHA-NEW,CRY-HUL,FUL-BOU,SUN-TOT,ARS-MCI
2026-12-02 BOU-BHA,AVL-EVE,BRE-ARS,CHE-CRY,COV-IPS,HUL-NFO,LIV-SUN,MCI-LEE,NEW-MUN,TOT-FUL
2026-12-05 BOU-HUL,AVL-CRY,BRE-MCI,CHE-LIV,EVE-FUL,LEE-IPS,MUN-COV,NEW-SUN,NFO-BHA,TOT-ARS
2026-12-12 ARS-BOU,BHA-EVE,COV-AVL,CRY-MUN,FUL-BRE,HUL-TOT,IPS-NEW,LIV-LEE,MCI-CHE,SUN-NFO
2026-12-19 BOU-COV,ARS-MUN,BRE-NEW,BHA-IPS,CHE-AVL,LEE-FUL,LIV-TOT,MCI-HUL,NFO-EVE,SUN-CRY
2026-12-26 AVL-LEE,EVE-SUN,FUL-BHA,IPS-BRE,TOT-BOU,HUL-LIV,NEW-MCI,COV-CHE,MUN-NFO,CRY-ARS
2026-12-29 HUL-LEE,TOT-BHA,EVE-MCI,COV-BRE,CRY-BOU,FUL-ARS,MUN-SUN,NEW-NFO,AVL-LIV,IPS-CHE
2027-01-02 LEE-EVE,BHA-MUN,ARS-IPS,BRE-CRY,LIV-COV,NFO-FUL,SUN-HUL,BOU-AVL,CHE-NEW,MCI-TOT
2027-01-06 ARS-BRE,BHA-BOU,EVE-AVL,NFO-HUL,SUN-LIV,CRY-CHE,FUL-TOT,IPS-COV,LEE-MCI,MUN-NEW
2027-01-16 BOU-IPS,AVL-MUN,BRE-BHA,CHE-SUN,COV-EVE,HUL-ARS,LIV-CRY,MCI-NFO,NEW-FUL,TOT-LEE
2027-01-23 ARS-NEW,BHA-MCI,CRY-TOT,EVE-BRE,FUL-AVL,IPS-HUL,LEE-CHE,MUN-LIV,NFO-BOU,SUN-COV
2027-01-30 BOU-FUL,AVL-IPS,BRE-MUN,CHE-NFO,COV-LEE,HUL-CRY,LIV-EVE,MCI-ARS,NEW-BHA,TOT-SUN
2027-02-06 ARS-LIV,BHA-HUL,CRY-COV,EVE-NEW,FUL-MCI,IPS-TOT,LEE-BOU,MUN-CHE,NFO-BRE,SUN-AVL
2027-02-10 AVL-BOU,COV-LIV,CRY-BRE,EVE-LEE,FUL-NFO,HUL-SUN,IPS-ARS,MUN-BHA,NEW-CHE,TOT-MCI
2027-02-20 BOU-CRY,ARS-FUL,BRE-COV,BHA-TOT,CHE-IPS,LEE-AVL,LIV-HUL,MCI-NEW,NFO-MUN,SUN-EVE
2027-02-27 AVL-CHE,COV-BOU,CRY-SUN,EVE-NFO,FUL-LEE,HUL-MCI,IPS-BHA,MUN-ARS,NEW-BRE,TOT-LIV
2027-03-03 BOU-TOT,ARS-CRY,BRE-IPS,BHA-FUL,CHE-COV,LEE-HUL,LIV-AVL,MCI-EVE,NFO-NEW,SUN-MUN
2027-03-13 BOU-NEW,AVL-HUL,CHE-ARS,COV-MCI,CRY-FUL,LEE-BHA,LIV-IPS,MUN-EVE,SUN-BRE,TOT-NFO
2027-03-20 ARS-SUN,BRE-BOU,BHA-COV,EVE-TOT,FUL-LIV,HUL-CHE,IPS-CRY,MCI-MUN,NEW-LEE,NFO-AVL
2027-04-10 BOU-MCI,AVL-BHA,CHE-FUL,COV-ARS,CRY-EVE,LEE-NFO,LIV-NEW,MUN-HUL,SUN-IPS,TOT-BRE
2027-04-17 ARS-AVL,BRE-LEE,BHA-CHE,EVE-BOU,FUL-SUN,HUL-COV,IPS-MUN,MCI-CRY,NEW-TOT,NFO-LIV
2027-04-24 BOU-ARS,AVL-COV,BRE-FUL,CHE-MCI,EVE-BHA,LEE-LIV,MUN-CRY,NEW-IPS,NFO-SUN,TOT-HUL
2027-05-01 ARS-TOT,BHA-NFO,COV-MUN,CRY-AVL,FUL-EVE,HUL-BOU,IPS-LEE,LIV-CHE,MCI-BRE,SUN-NEW
2027-05-08 BOU-MUN,BRE-AVL,BHA-SUN,EVE-HUL,FUL-IPS,LEE-ARS,MCI-LIV,NEW-COV,NFO-CRY,TOT-CHE
2027-05-15 ARS-NFO,AVL-NEW,CHE-EVE,COV-TOT,CRY-BHA,HUL-FUL,IPS-MCI,LIV-BRE,MUN-LEE,SUN-BOU
2027-05-23 BOU-CHE,BRE-HUL,BHA-LIV,EVE-ARS,FUL-COV,LEE-SUN,MCI-AVL,NEW-CRY,NFO-IPS,TOT-MUN
2027-05-30 ARS-BHA,AVL-TOT,CHE-BRE,COV-NFO,CRY-LEE,HUL-NEW,IPS-EVE,LIV-BOU,MUN-FUL,SUN-MCI`
  .split("\n").map(l => ({ d: l.slice(0, 10), m: l.slice(11).split(",").map(x => x.split("-")) }));

/* ===== 컵 대회 자료 시작 ===== */
/* 해외 구단: 약자|이름|짧은 이름|나라|전력|유니폼|보조 유니폼|포메이션|공격 방식|압박. 전력은 게임용으로 매긴 값 */
const WORLD = `RMA|레알 마드리드|레알|ES|89|#fafafa|#2b2f77|4-3-3|counter|0
BAR|바르셀로나|바르사|ES|88|#a3123f|#f2d34a|4-2-3-1|poss|1
PSG|파리 생제르맹|파리|FR|89|#1b2f5b|#f5f5f5|4-3-3|poss|1
COM|코모|코모|IT|80|#2a5ea8|#f5f5f5|4-2-3-1|poss|1
BET|레알 베티스|베티스|ES|80|#1f8a4c|#22242a|4-2-3-1|wing|0
DOR|보루시아 도르트문트|도르트문트|DE|83|#f7d417|#23252b|3-4-2-1|wing|1
SCP|스포르팅 CP|스포르팅|PT|81|#1a7a4a|#f0e24a|3-4-2-1|wing|1
GAL|갈라타사라이|갈라타사라이|TR|80|#c0392b|#f5f5f5|4-2-3-1|wing|1
INT|인터 밀란|인터|IT|86|#1c4fa0|#f5f5f5|3-5-2|counter|0
POR|FC 포르투|포르투|PT|79|#2360b0|#f08a24|4-3-3|wing|1
BRU|클뤼프 브뤼허|브뤼허|BE|76|#2a62ad|#f5f5f5|4-3-3|wing|0
VIL|비야레알|비야레알|ES|81|#f4e04d|#1d2a4d|4-4-2|counter|0
FEN|페네르바흐체|페네르바흐체|TR|79|#1f2f63|#f3dc3c|4-2-3-1|wing|0
BAY|바이에른 뮌헨|바이에른|DE|88|#cf1f2e|#f5f5f5|4-2-3-1|poss|1
ATM|아틀레티코 마드리드|아틀레티코|ES|84|#c8312f|#1c2b52|4-4-2|counter|0
SHK|샤흐타르 도네츠크|샤흐타르|UA|74|#ef7d1a|#22242a|4-3-3|poss|0
LSK|LASK|LASK|AT|71|#22242a|#f5f5f5|3-4-2-1|counter|1
STU|슈투트가르트|슈투트가르트|DE|80|#f7f7f7|#c62430|4-2-3-1|poss|1
VIK|바이킹|바이킹|NO|70|#1b2c57|#f5f5f5|4-3-3|counter|0
NAP|나폴리|나폴리|IT|83|#3f9fdc|#f5f5f5|4-3-3|bal|0
RBL|RB 라이프치히|라이프치히|DE|81|#f7f7f7|#1f2c54|4-3-3|counter|1
LIL|릴|릴|FR|78|#c2202f|#f5f5f5|4-2-3-1|bal|0
BOD|보되/글림트|보되|NO|75|#f5df3a|#22242a|4-3-3|counter|1
ROM|AS 로마|로마|IT|82|#8c1c34|#f5f5f5|3-4-2-1|bal|1
LEN|RC 랑스|랑스|FR|78|#c92b2f|#f2d13c|3-4-2-1|counter|1
PSV|PSV 에인트호번|PSV|NL|77|#d3222f|#22242a|4-3-3|poss|1
SLP|슬라비아 프라하|슬라비아|CZ|74|#c9252f|#f5f5f5|3-4-2-1|wing|1
AEK|AEK 아테네|AEK|GR|73|#f3cf2f|#22242a|4-3-1-2|counter|1
FEY|페예노르트|페예노르트|NL|76|#cf2230|#22242a|4-3-3|poss|1
SAB|사바흐|사바흐|AZ|66|#2f6ab8|#f5f5f5|4-2-3-1|counter|-1
SLB|슬로반 브라티슬라바|브라티슬라바|SK|67|#5fb1e0|#22242a|4-3-3|counter|-1
JUV|유벤투스|유벤투스|IT|83|#f5f5f5|#22242a|3-4-2-1|bal|1
B04|바이어 레버쿠젠|레버쿠젠|DE|82|#d3242f|#22242a|3-4-2-1|poss|1
BEN|벤피카|벤피카|PT|81|#d1242e|#f5f5f5|4-2-3-1|wing|1
FER|페렌츠바로시|페렌츠바로시|HU|73|#1e8a4f|#f5f5f5|3-5-2|counter|0
NEC|NEC 네이메헌|네이메헌|NL|73|#c3272f|#1f6a3f|3-4-2-1|poss|1
USG|위니옹 생질루아즈|위니옹|BE|75|#f3d43c|#24478f|3-5-2|counter|1
AZA|AZ 알크마르|알크마르|NL|75|#cf2430|#f5f5f5|4-3-3|poss|1
OLY|올림피아코스|올림피아코스|GR|76|#c9232e|#f5f5f5|4-2-3-1|counter|1
HOF|호펜하임|호펜하임|DE|79|#2464ad|#f5f5f5|4-4-2|counter|1
BJK|베식타시|베식타시|TR|76|#22242a|#f5f5f5|4-2-3-1|wing|0
SAL|레드불 잘츠부르크|잘츠부르크|AT|74|#f7f7f7|#b8232f|4-3-1-2|counter|1
MIL|AC 밀란|밀란|IT|83|#b8202e|#f5f5f5|3-5-2|counter|0
AND|안데를레흐트|안데를레흐트|BE|73|#5b2d86|#f5f5f5|4-3-3|poss|0
PLZ|빅토리아 플젠|플젠|CZ|72|#c42a35|#24478f|4-2-3-1|counter|0
REN|스타드 렌|렌|FR|78|#c8262f|#f5f5f5|3-4-2-1|counter|1
LYO|올랭피크 리옹|리옹|FR|78|#f7f7f7|#1f2f63|4-2-3-1|poss|1
CEL|셀틱|셀틱|SC|74|#1b8a4b|#f3df4a|4-3-3|poss|1
RSO|레알 소시에다드|소시에다드|ES|79|#2c68b5|#22242a|4-3-3|poss|1
LEV|레프스키 소피아|레프스키|BG|68|#2a5cab|#f3d43c|4-2-3-1|counter|0
DZG|디나모 자그레브|자그레브|HR|73|#2457a6|#f5f5f5|4-2-3-1|bal|0
OMA|올랭피크 마르세유|마르세유|FR|80|#f7f7f7|#3aa0d8|4-2-3-1|poss|1
TOR|토렌스|토렌스|PT|66|#1f4f9a|#c9303a|4-3-3|counter|-1
CJE|첼레|첼레|SI|68|#f3d43c|#24478f|4-3-3|poss|0
OMO|오모니아|오모니아|CY|67|#1f8a4f|#f5f5f5|4-2-3-1|counter|0
OFI|OFI 크레타|OFI|GR|67|#22242a|#f5f5f5|4-2-3-1|counter|-1
JAG|야기엘로니아|야기엘로니아|PL|70|#f3d43c|#c9303a|4-2-3-1|poss|0
SPP|스파르타 프라하|스파르타|CZ|72|#8d1c30|#f3d43c|3-4-2-1|counter|1
HBS|하포엘 베르셰바|베르셰바|IL|68|#c9252f|#f5f5f5|4-2-3-1|counter|0
STG|슈투름 그라츠|그라츠|AT|71|#22242a|#f5f5f5|4-3-1-2|counter|1
LIO|릴레스트룀|릴레스트룀|NO|68|#f3d43c|#22242a|4-3-3|counter|0
CLT|셀타 비고|셀타|ES|78|#8fc6e8|#8a2340|3-4-2-1|poss|1
ARA|아라라트 아르메니아|아라라트|AM|62|#f5f5f5|#b8232f|4-3-3|counter|-1
LPO|레흐 포즈난|포즈난|PL|71|#2457a6|#f5f5f5|4-2-3-1|wing|1
MON|AS 모나코|모나코|FR|80|#d0242f|#f5f5f5|4-2-3-1|counter|1
SCF|프라이부르크|프라이부르크|DE|79|#c9252f|#f5f5f5|4-2-3-1|bal|0
ATA|아탈란타|아탈란타|IT|81|#1f4c94|#f5f5f5|3-4-2-1|wing|1
LUG|루가노|루가노|CH|70|#22242a|#f5f5f5|4-2-3-1|poss|0
STV|신트트라위던|신트트라위던|BE|71|#f3d43c|#24478f|4-2-3-1|poss|1
TRA|트라브존스포르|트라브존|TR|75|#7a1f3d|#4aa3d8|4-2-3-1|counter|0
TWE|트벤테|트벤테|NL|75|#c9252f|#f5f5f5|4-2-3-1|wing|1
NOR|노르셸란|노르셸란|DK|71|#d8322f|#f3d43c|4-3-3|poss|1
COP|FC 코펜하겐|코펜하겐|DK|74|#f7f7f7|#2457a6|4-3-3|bal|0
CZV|츠르베나 즈베즈다|즈베즈다|RS|74|#c9252f|#f5f5f5|4-2-3-1|counter|1
GNT|헨트|헨트|BE|73|#2a5cab|#f5f5f5|3-4-2-1|counter|1
PAO|파나티나이코스|파나티나이코스|GR|74|#1b7f45|#f5f5f5|4-3-3|bal|0
BRA|브라가|브라가|PT|78|#c9252f|#f5f5f5|3-4-2-1|poss|0
CRA|우니베르시타테아 크라이오바|크라이오바|RO|68|#2a5cab|#f5f5f5|3-5-2|counter|0
BRN|브란|브란|NO|70|#c9303a|#f5f5f5|4-3-3|poss|1
AJA|아약스|아약스|NL|77|#f5f5f5|#c9252f|4-3-3|poss|0
AGF|AGF 오르후스|오르후스|DK|71|#f7f7f7|#24478f|3-4-2-1|counter|0
FCM|미트윌란|미트윌란|DK|74|#22242a|#c9303a|4-3-1-2|wing|0
JAB|야블로네츠|야블로네츠|CZ|69|#2f8a4b|#f5f5f5|3-4-2-1|counter|0
EGN|에그나티아|에그나티아|AL|61|#2a5cab|#f3d43c|4-2-3-1|counter|-1
CSK|CSKA 소피아|CSKA|BG|68|#c9252f|#f5f5f5|4-3-3|wing|0
GET|헤타페|헤타페|ES|76|#2457a6|#c9303a|5-4-1|counter|0
HEA|하트 오브 미들로디언|하츠|SC|71|#7a1f3d|#f5f5f5|4-4-2|counter|1
MJA|미엘뷔|미엘뷔|SE|68|#f3d43c|#22242a|3-4-2-1|counter|0
HAJ|하이두크 스플리트|하이두크|HR|69|#f7f7f7|#2457a6|4-3-3|counter|0
RIG|리가 FC|리가|LV|62|#24478f|#f5f5f5|4-2-3-1|counter|0
KAI|카이라트|카이라트|KZ|65|#f3d43c|#22242a|4-2-3-1|counter|-1
IBE|이베리아 1999|이베리아|GE|61|#f5f5f5|#b8232f|4-3-3|poss|-1
IEC|인테르 데스칼데스|데스칼데스|AD|54|#2a5cab|#f3d43c|4-4-2|counter|-1
BOR|보라츠 바냐루카|보라츠|BA|62|#c9252f|#24478f|4-2-3-1|counter|-1
LRI|링컨 레드 임프스|레드 임프스|GI|57|#c9252f|#f5f5f5|4-4-2|counter|-1
THU|FC 툰|툰|CH|69|#c9252f|#f5f5f5|4-4-2|counter|1
KAU|카우노 잘기리스|잘기리스|LT|62|#1f8a4f|#f5f5f5|4-3-3|counter|-1
PAF|파포스|파포스|CY|71|#24478f|#f5f5f5|4-2-3-1|counter|0
KUP|쿠오피온 팔로세우라|KuPS|FI|62|#f3d43c|#22242a|4-3-3|counter|-1
ATH|아틀레틱 빌바오|빌바오|ES|80|#c9252f|#22242a|4-2-3-1|wing|1
SGE|아인트라흐트 프랑크푸르트|프랑크푸르트|DE|79|#22242a|#f5f5f5|4-2-3-1|counter|1
FIO|피오렌티나|피오렌티나|IT|78|#5b2d86|#f5f5f5|3-5-2|bal|0
LAZ|라치오|라치오|IT|79|#8fcdf0|#f3d43c|4-3-3|counter|0
BOL|볼로냐|볼로냐|IT|79|#a3202f|#1f2f63|4-2-3-1|poss|1
SEV|세비야|세비야|ES|77|#f7f7f7|#c9252f|4-2-3-1|wing|0
RAN|레인저스|레인저스|SC|73|#2457a6|#f5f5f5|4-3-3|wing|0
NIC|OGC 니스|니스|FR|76|#c9252f|#22242a|3-4-2-1|counter|0`;
/* 잉글랜드 하부 리그 구단: 약자|이름|짧은 이름|전력|유니폼|보조 유니폼 */
const LOWER = `WRE|렉섬|렉섬|69|#c9252f|#f5f5f5
WAT|왓퍼드|왓퍼드|69|#f3d43c|#22242a
GRI|그림즈비 타운|그림즈비|60|#f5f5f5|#22242a
REA|레딩|레딩|63|#2457a6|#f5f5f5
SHU|셰필드 유나이티드|셰필드U|70|#c9252f|#22242a
LIN|링컨 시티|링컨|65|#c9303a|#f5f5f5
PNE|프레스턴 노스 엔드|프레스턴|68|#f7f7f7|#1f2f63
BRC|브리스틀 시티|브리스틀|69|#c9252f|#f5f5f5
LUT|루턴 타운|루턴|65|#ef7d1a|#1f2f63
POM|포츠머스|포츠머스|67|#2457a6|#f5f5f5
SOU|사우샘프턴|사우샘프턴|71|#c9252f|#f3d43c
MLW|밀월|밀월|69|#1f2f63|#f5f5f5
LEY|레이턴 오리엔트|오리엔트|64|#c9252f|#f5f5f5
CHF|체스터필드|체스터필드|60|#2457a6|#f5f5f5
SHR|슈루즈버리 타운|슈루즈버리|59|#2a5cab|#f3b23c
BIR|버밍엄 시티|버밍엄|70|#2457a6|#f5f5f5
LEI|레스터 시티|레스터|68|#24478f|#f5f5f5
WIG|위건 애슬레틱|위건|63|#2a5cab|#f5f5f5
BLB|블랙번 로버스|블랙번|68|#2457a6|#c9303a
NWC|노리치 시티|노리치|70|#f3e03c|#1f8a4f
DER|더비 카운티|더비|69|#f7f7f7|#22242a
BNT|바넷|바넷|58|#f08a24|#22242a
YOR|요크 시티|요크|57|#c9252f|#24478f
BRW|배로|배로|55|#2457a6|#f5f5f5
BPL|블랙풀|블랙풀|63|#ef7d1a|#f5f5f5
QPR|퀸스 파크 레인저스|QPR|68|#2a62ad|#c9303a
MNS|맨스필드 타운|맨스필드|62|#f3c93c|#24478f
EXE|엑서터 시티|엑서터|61|#c9252f|#22242a
NPC|뉴포트 카운티|뉴포트|57|#f0a52a|#22242a
SWA|스완지 시티|스완지|70|#f7f7f7|#22242a
BFD|브래드퍼드 시티|브래드퍼드|64|#8a2340|#f0b33f
MKD|MK 돈스|MK 돈스|63|#f7f7f7|#22242a
CAR|카디프 시티|카디프|67|#2457a6|#f5f5f5
CHA|찰턴 애슬레틱|찰턴|68|#c9252f|#f5f5f5
ROT|로더럼 유나이티드|로더럼|62|#c9303a|#f5f5f5
CRE|크루 알렉산드라|크루|60|#c9252f|#f5f5f5
NOT|노츠 카운티|노츠|62|#22242a|#f5f5f5
WBA|웨스트 브로미치 앨비언|웨스트브롬|69|#1f2f63|#f5f5f5
STK|스토크 시티|스토크|69|#c9252f|#1f2f63
BTN|볼턴 원더러스|볼턴|66|#f7f7f7|#1f2f63
BUR|번리|번리|69|#7a1f3d|#f3d43c
SHW|셰필드 웬즈데이|셰필드W|65|#2457a6|#f3d43c
FLE|플리트우드 타운|플리트우드|59|#c9252f|#f5f5f5
CBU|케임브리지 유나이티드|케임브리지|62|#f0a52a|#22242a
STP|스톡포트 카운티|스톡포트|65|#2457a6|#f5f5f5
OXF|옥스퍼드 유나이티드|옥스퍼드|66|#f3d43c|#1f2f63
PET|피터버러 유나이티드|피터버러|63|#2457a6|#f5f5f5
PLY|플리머스 아가일|플리머스|63|#1f6a3f|#f5f5f5
HUD|허더즈필드 타운|허더즈필드|65|#4a90d8|#22242a
BNS|반즐리|반즐리|63|#c9252f|#f5f5f5`;
/* 이번 시즌 실제 자료 (2026년 12월 26일 기준). @가 붙은 약자는 위 두 목록의 구단 */
const REAL_FA3 = `BRE-HUL SUN-MID IPS-BOU NFO-LIV @WRE-@WAT LEE-CRY @GRI-@REA @SHU-@LIN WOL-EVE @PNE-WHU AVL-@BRC @LUT-@POM @SOU-@MLW @LEY-@CHF @SHR-@BIR @LEI-@WIG @BLB-NEW @NWC-@DER @BNT-@YOR COV-@BRW @BPL-@QPR @MNS-TOT @EXE-MCI @NPC-@SWA @BFD-ARS FUL-BHA @MKD-@CAR @CHA-@ROT @CRE-@NOT CHE-MUN @WBA-@STK @BTN-@BUR`;                                    // FA컵 3라운드 대진
const REAL_LC = { SF: "EVE-MCI LIV-CRY" };                        // 리그컵 4강 대진 (왼쪽이 1차전 홈)
const REAL_EU = {                                                 // 참가 팀과 6라운드까지의 승 무 패 득 실
  CL: `@RMA 6 0 0 22 10|@BAR 5 0 1 20 8|@PSG 4 2 0 23 8|@COM 4 1 1 20 6|@BET 4 1 1 10 6|@DOR 4 1 1 10 7|LIV 4 0 2 18 12|@SCP 3 2 1 10 6|ARS 3 2 1 11 8|AVL 3 1 2 13 8|MCI 3 1 2 15 11|@GAL 3 1 2 12 12|@INT 3 0 3 11 8|@POR 3 0 3 9 8|@BRU 3 0 3 12 12|@VIL 3 0 3 13 16|@FEN 2 3 1 9 13|@BAY 2 2 2 16 12|@ATM 2 2 2 7 6|MUN 2 2 2 11 11|@SHK 2 1 3 7 5|@LSK 2 1 3 12 12|@STU 2 1 3 7 7|@VIK 2 1 3 12 14|@NAP 2 1 3 10 14|@RBL 2 1 3 9 13|@LIL 2 1 3 7 11|@BOD 2 1 3 5 13|@ROM 1 3 2 12 10|@LEN 2 0 4 9 19|@PSV 1 2 3 5 10|@SLP 1 1 4 10 13|@AEK 1 1 4 8 15|@FEY 1 0 5 6 15|@SAB 1 0 5 7 18|@SLB 0 0 6 1 22`,
  EL: `@JUV 5 1 0 20 6|@B04 5 0 1 14 1|@BEN 5 0 1 19 8|BOU 5 0 1 15 6|@FER 4 1 1 12 5|@NEC 4 1 1 14 12|@USG 3 3 0 14 6|@AZA 4 0 2 12 6|@OLY 3 2 1 7 6|@HOF 3 1 2 13 8|@BJK 3 1 2 13 13|@SAL 3 1 2 6 8|CRY 2 3 1 13 9|@MIL 3 0 3 11 9|@AND 3 0 3 10 8|@PLZ 3 0 3 10 9|@REN 2 3 1 7 7|@LYO 2 3 1 8 9|@CEL 3 0 3 11 14|@RSO 2 2 2 13 8|@LEV 2 2 2 7 7|SUN 2 2 2 5 8|@DZG 2 1 3 6 8|@OMA 2 1 3 4 7|@TOR 2 0 4 10 14|@CJE 1 3 2 6 10|@OMO 2 0 4 9 14|@OFI 2 0 4 7 13|@JAG 1 2 3 7 10|@SPP 1 2 3 8 11|@CLT 1 1 4 6 10|@STG 1 1 4 4 11|@HBS 0 3 3 5 10|@LPO 1 0 5 5 14|@LIO 0 1 5 5 14|@ARA 0 1 5 4 21`,
  CO: `@MON 5 1 0 18 5|@SCF 5 0 1 11 7|@ATA 4 1 1 17 7|@LUG 4 1 1 14 7|@STV 4 1 1 8 3|BHA 3 3 0 12 3|@TRA 4 0 2 11 6|@TWE 4 0 2 10 5|@NOR 3 2 1 15 8|@COP 3 2 1 11 6|@CZV 3 2 1 10 8|@GNT 3 2 1 7 5|@PAO 3 1 2 13 9|@BRA 3 1 2 10 6|@CRA 3 1 2 9 9|@BRN 3 1 2 9 9|@AJA 3 0 3 14 7|@AGF 2 3 1 6 3|@FCM 2 2 2 8 8|@JAB 2 2 2 6 6|@EGN 2 2 2 9 10|@CSK 2 1 3 10 9|@GET 2 1 3 9 10|@HEA 2 1 3 7 9|@MJA 2 1 3 5 7|@HAJ 2 1 3 3 8|@RIG 1 3 2 10 11|@KAI 1 2 3 4 11|@IBE 1 1 4 3 7|@IEC 1 1 4 5 10|@BOR 1 1 4 6 12|@LRI 1 1 4 5 13|@THU 1 0 5 5 14|@KAU 1 0 5 5 19|@PAF 0 1 5 5 17|@KUP 0 1 5 4 20`
};
const REAL_EUFIX = {                                              // 잉글랜드 팀의 라운드별 상대 (H 홈, A 원정)
  CL: `ARS @NAP.A @LIL.H @BAY.A @SLP.A @DOR.H @RMA.H @BET.A @SAB.H
LIV @ATM.H @LSK.A @VIL.H @FEN.A @BRU.A @POR.H @INT.A @LEN.H
MCI @POR.A @PSG.H @AEK.H @RBL.A @NAP.H @BAR.A @LEN.A @SCP.H
AVL @BRU.A @FEN.H @VIK.H @BAR.A @GAL.A @PSG.H @DOR.H @SLP.A
MUN @SAB.H @ATM.A @COM.A @ROM.H @SCP.A @RBL.H @BAY.H @VIL.A`,
  EL: `BOU @RSO.A @STG.H @MIL.H @SPP.A @CLT.A @PLZ.H @LIO.A @HBS.H
CRY @LPO.H @LYO.A @BJK.A @HOF.H @RSO.H @JAG.A @SPP.H @SAL.A
SUN @AZA.H @TOR.A @LPO.A @DZG.H @JAG.H @MIL.A @AND.A @LEV.H`,
  CO: `BHA @KAU.H @JAB.A @GET.A @CRA.H @MON.H @PAO.A`
};
const REAL_MD78 = {                                               // 7·8라운드 전체 대진
  CL: [`@BOD-@ATM @GAL-@FEY @AEK-@ROM AVL-@DOR @INT-LIV @POR-@SLP @LIL-@SLB @RMA-@LSK @STU-@BRU @FEN-@VIL @SAB-@NAP @COM-@PSG MUN-@BAY @RBL-@SHK @LEN-MCI @BET-ARS @SCP-@BAR @VIK-@PSV`, `ARS-@SAB @ROM-@LIL @ATM-@FEN @DOR-@AEK @BRU-@BOD @BAY-@BET @BAR-@COM @SHK-@RMA @FEY-@RBL @LSK-@POR LIV-@LEN MCI-@SCP @PSG-@GAL @PSV-@STU @SLP-AVL @NAP-@VIK @VIL-MUN @SLB-@INT`],
  EL: [`@BJK-@USG @ARA-@CJE @FER-@JUV @JAG-@LYO @LIO-BOU @NEC-@BEN @OLY-@HOF @RSO-@PLZ @STG-@OFI @AZA-@DZG @B04-@SAL @CEL-@OMA CRY-@SPP @HBS-@CLT @LPO-@TOR @LEV-@MIL @AND-SUN @REN-@OMO`, `@MIL-@ARA @SPP-@REN BOU-@HBS @SAL-CRY @PLZ-@JAG @DZG-@STG @JUV-@RSO @CJE-@NEC @OFI-@LPO @OMA-@AND @LYO-@B04 @OMO-@BJK @USG-@CEL @CLT-@LIO @TOR-@OLY @BEN-@AZA SUN-@LEV @HOF-@FER`]
};
/* ===== 컵 대회 자료 끝 ===== */
/* ===== 해외 팀 실제 선수 시작 ===== */
/* 형식은 위 SQUADS와 같음: 등번호|한글 이름|영문 이름|포지션|능력치|특징|생년월일. 여기에 없는 해외 팀은 등번호 선수로 자동 생성 */
const XSQ = {
RMA:`1|쿠르투아|Thibaut Courtois|GK|90||1992-05-11
13|루닌|Andriy Lunin|GK|81||1999-02-11
12|알렉산더아널드|Trent Alexander-Arnold|RB|86|VF|1998-10-07
24|둠프리스|Denzel Dumfries|RB|85|PHE|1996-04-18
3|밀리탕|Éder Militão|CB|86|PH|1998-01-18
4|하위선|Dean Huijsen|CB|86|V|2005-04-14
16|코나테|Ibrahima Konaté|CB|87|PT|1999-05-25
22|뤼디거|Antonio Rüdiger|CB|84|TH|1993-03-03
2|아센시오|Raúl Asencio|CB|79|T|2003-02-13
17|쿠쿠레야|Marc Cucurella|LB|87|TE|1998-07-22
18|카레라스|Álvaro Carreras|LB|83|P|2003-03-23
23|멘디|Ferland Mendy|LB|80|PT|1995-06-08
14|추아메니|Aurélien Tchouaméni|DM|88|TH|2000-01-27
6|카마빙가|Eduardo Camavinga|CM/DM|85|E|2002-11-10
8|발베르데|Federico Valverde|CM/RB|90|EPL|1998-07-22
20|베르나르두 실바|Bernardo Silva|CM/RW|86|VDE|1994-08-10
5|벨링엄|Jude Bellingham|AM/CM|91|SE|2003-06-29
15|귈레르|Arda Güler|AM/CM/RW|87|VF|2005-02-25
27|피타르치|Thiago Pitarch|CM|75||2007-08-03
7|비니시우스|Vinícius Júnior|LW|91|PD|2000-07-12
11|호드리구|Rodrygo|RW/LW|85|PD|2001-01-09
21|브라힘 디아스|Brahim Díaz|RW/AM|83|D|1999-08-03
25|디오망데|Yan Diomande|RW/LW|85|PD|2006-11-14
10|음바페|Kylian Mbappé|ST/LW|93|PSK|1998-12-20
9|엔드릭|Endrick|ST|82|S|2006-07-21
19|에스피|Carlos Espí|ST|79|H|2005-07-24`,
BAR:`1|주안 가르시아|Joan Garcia|GK|88||2001-05-04
13|슈체스니|Wojciech Szczęsny|GK|80||1990-04-18
25|리바코비치|Dominik Livaković|GK|79||1995-01-09
2|칸셀루|João Cancelo|RB/LB|85|VD|1994-05-27
23|쿤데|Jules Koundé|RB/CB|86|T|1998-11-12
12|에스파르트|Xavi Espart|RB|76||2007-05-01
5|쿠바르시|Pau Cubarsí|CB|88|VT|2007-01-22
24|에리크 가르시아|Eric García|CB/DM/RB|84|V|2001-01-09
15|크리스텐센|Andreas Christensen|CB|82||1996-04-10
18|제라르 마르틴|Gerard Martín|CB/LB|81||2002-02-26
41|캄포스|Àlex Campos|CB|69||2008-03-01
3|발데|Alejandro Balde|LB|84|P|2003-10-18
16|로드리|Rodri|DM|90|VTL|1996-06-22
22|베르날|Marc Bernal|DM/CM|80|V|2007-05-26
21|더용|Frenkie de Jong|CM/DM|87|VD|1997-05-12
8|페드리|Pedri|CM/AM|91|V|2002-11-25
6|가비|Gavi|CM/AM|82|E|2004-08-05
4|파리냐스|Brian Fariñas|CM|73||2006-05-01
7|페르민|Fermín López|AM/LW|87|SE|2003-05-11
20|올모|Dani Olmo|AM/LW|86|SD|1998-05-07
10|야말|Lamine Yamal|RW|93|DV|2007-07-13
11|하피냐|Raphinha|LW/RW|91|SFE|1996-12-14
17|고든|Anthony Gordon|LW|85|PEK|2001-02-24
14|아데예미|Karim Adeyemi|LW/RW/ST|83|P|2002-01-18
9|제주스|Gabriel Jesus|ST|83|D|1997-04-03
19|바르드지|Roony Bardghji|RW|78||2005-11-15
29|압델카림|Hamza Abdelkarim|ST|71||2008-01-01`,
PSG:`39|사포노프|Matvey Safonov|GK|85||1999-02-25
30|슈발리에|Lucas Chevalier|GK|84||2001-11-06
16|롱고니|Alessandro Longoni|GK|67||2008-01-31
2|하키미|Achraf Hakimi|RB|91|PE|1998-11-04
5|마르키뉴스|Marquinhos|CB|87|VL|1994-05-14
51|파초|Willian Pacho|CB|88|TP|2001-10-16
6|자바르니|Illia Zabarnyi|CB|82|T|2002-09-01
4|베라우두|Lucas Beraldo|CB/DM/LB|80|V|2003-11-24
21|뤼카 에르난데스|Lucas Hernandez|LB/CB|82|T|1996-02-14
25|누누 멘데스|Nuno Mendes|LB|91|PT|2002-06-19
12|디뉴|Lucas Digne|LB|79|F|1993-07-20
17|비티냐|Vitinha|DM/CM|92|V|2000-02-13
87|주앙 네베스|João Neves|CM|89|ET|2004-09-27
33|자이르에메리|Warren Zaïre-Emery|CM/RB|86|E|2006-03-08
8|파비안 루이스|Fabián Ruiz|CM|86|V|1996-04-04
24|마율루|Senny Mayulu|CM/AM|81||2006-05-17
27|드로|Dro Fernández|AM/CM|77|D|2008-01-12
7|크바라츠헬리아|Khvicha Kvaratskhelia|LW|91|DS|2001-02-12
22|고츠|Mika Godts|LW|82|D|2005-06-07
47|은잔투|Quentin Ndjantou|LW/AM|73||2007-07-23
14|두에|Désiré Doué|RW/LW|89|D|2005-06-03
11|아클리우슈|Maghnes Akliouche|RW/AM|83|V|2002-02-25
10|뎀벨레|Ousmane Dembélé|ST/RW|91|PDK|1997-05-15
9|페란 토레스|Ferran Torres|ST/LW|83|S|2000-02-29`,
BAY:`40|우르비히|Jonas Urbig|GK|83||2003-08-08
1|노이어|Manuel Neuer|GK|82|L|1986-03-27
26|울라이히|Sven Ulreich|GK|73||1988-08-03
44|스타니시치|Josip Stanišić|RB/CB|84|T|2000-04-02
27|라이머|Konrad Laimer|RB/CM|86|ET|1997-05-27
23|보에|Sacha Boey|RB|78|P|2000-09-13
2|우파메카노|Dayot Upamecano|CB|88|PT|1998-10-27
4|요나탄 타|Jonathan Tah|CB|86|H|1996-02-11
3|김민재|Kim Min-jae|CB|85|PT|1996-11-15
21|이토|Hiroki Itō|CB/LB|80||1999-05-12
19|데이비스|Alphonso Davies|LB|85|P|2000-11-02
11|나타니엘 브라운|Nathaniel Brown|LB|84|P|2003-06-16
6|키미히|Joshua Kimmich|DM/RB|90|VEF|1995-02-08
45|파블로비치|Aleksandar Pavlović|CM/DM|86|V|2004-05-03
8|비쇼프|Tom Bischof|CM/LB|80|V|2005-06-28
39|은디아예|Bara Sapoko Ndiaye|CM|71||2007-12-01
10|무시알라|Jamal Musiala|AM/LW|88|D|2003-02-26
34|사이바리|Ismael Saibari|AM/CM|84|SE|2001-01-28
42|레나르트 카를|Lennart Karl|AM/RW|83|D|2008-02-22
17|올리세|Michael Olise|RW/AM|92|VDF|2001-12-12
14|루이스 디아스|Luis Díaz|LW|88|PD|1997-01-13
7|그나브리|Serge Gnabry|LW/RW|82|S|1995-07-14
36|코조에보라|Noah Codjo-Evora|RW/ST|70||2008-06-01
9|케인|Harry Kane|ST|92|SVK|1993-07-28`,
INT:`1|호셉 마르티네스|Josep Martínez|GK|82||1998-05-27
49|프로베델|Ivan Provedel|GK|80||1994-03-17
12|디젠나로|Raffaele Di Gennaro|GK|66||1993-10-03
25|아칸지|Manuel Akanji|CB|85|V|1995-07-19
31|비세크|Yann Aurel Bisseck|CB/RB|84|PH|2000-11-29
95|바스토니|Alessandro Bastoni|CB|89|VT|1999-04-13
6|스톤스|John Stones|CB/DM|81|V|1994-05-28
28|파바르|Benjamin Pavard|CB/RB|81|T|1996-03-28
32|디마르코|Federico Dimarco|LB|88|VF|1997-11-10
30|카를루스 아우구스투|Carlos Augusto|LB/CB|82|E|1999-01-07
99|스펜스|Djed Spence|RB/LB|82|P|2000-08-09
11|루이스 엔히키|Luis Henrique|RB/RW|80|PD|2001-12-14
20|찰하놀루|Hakan Çalhanoğlu|DM/CM|87|VFK|1994-02-08
5|스탄코비치|Aleksandar Stanković|DM/CM|82||2005-08-03
23|바렐라|Nicolò Barella|CM|88|EV|1997-02-07
8|수치치|Petar Sučić|CM/DM|83|V|2003-10-25
7|지엘린스키|Piotr Zieliński|CM/AM|83|V|1994-05-20
21|커티스 존스|Curtis Jones|CM/AM|82||2001-01-30
17|디우프|Andy Diouf|CM/RB|79|P|2003-05-17
22|미키타리안|Henrikh Mkhitaryan|CM/AM|77||1989-01-21
9|튀람|Marcus Thuram|ST|87|PH|1997-08-06
10|라우타로|Lautaro Martínez|ST|90|SL|1997-08-22
94|피오 에스포시토|Pio Esposito|ST|84|H|2005-06-28
14|보니|Ange-Yoan Bonny|ST|81||2003-10-25`,
ATM:`13|오블락|Jan Oblak|GK|88||1993-01-07
1|무소|Juan Musso|GK|78||1994-05-06
25|에스키벨|Salvi Esquivel|GK|65||2005-05-01
14|마르코스 요렌테|Marcos Llorente|RB/CM|85|PE|1995-01-30
18|푸빌|Marc Pubill|CB/RB|82|P|2003-06-20
17|한츠코|Dávid Hancko|CB/LB|84|T|1997-12-13
21|로메로|Cristian Romero|CB|86|TH|1998-04-27
24|르노르망|Robin Le Normand|CB|83|H|1996-11-11
27|도밍게스|Jorge Domínguez|CB|70||2009-01-01
22|그리말도|Álex Grimaldo|LB|86|VF|1995-09-20
30|다니 마르티네스|Dani Martínez|CB|70||2006-05-01
23|히울만|Morten Hjulmand|DM/CM|85|TL|1999-06-25
5|조니 카르도주|Johnny Cardoso|DM/CM|82||2001-09-20
8|바리오스|Pablo Barrios|CM|86|EV|2003-06-15
6|코케|Koke|CM/DM|80|VL|1992-01-08
4|로드리 멘도사|Rodri Mendoza|CM|79|V|2005-03-15
3|오베드 바르가스|Obed Vargas|CM/DM|75||2005-08-05
7|이강인|Lee Kang-in|RW/AM|83|VDF|2001-02-19
20|줄리아노 시메오네|Giuliano Simeone|RW|84|PE|2002-12-18
10|바에나|Álex Baena|LW/AM|85|VF|2001-07-20
11|루크먼|Ademola Lookman|LW/ST|84|PD|1997-10-20
16|아르나우 오르티스|Arnau Ortiz|LW|72||2001-10-30
19|훌리안 알바레스|Julián Álvarez|ST|90|SEK|2000-01-31
9|쇠를로트|Alexander Sørloth|ST|83|HS|1995-12-05
15|조너선 데이비드|Jonathan David|ST|83|S|2000-01-14`,
DOR:`1|코벨|Gregor Kobel|GK|87||1997-12-06
33|마이어|Alexander Meyer|GK|72||1991-04-13
30|드레베스|Patrick Drewes|GK|67||1993-02-04
3|안톤|Waldemar Anton|CB|83|T|1996-07-20
4|슐로터베크|Nico Schlotterbeck|CB|87|VT|1999-12-01
22|가두|Joane Gadou|CB|80|P|2007-01-17
5|벤세바이니|Ramy Bensebaini|CB/LB|81|H|1995-04-16
23|엠레 잔|Emre Can|CB/DM|77||1994-01-12
39|필리포 마네|Filippo Mané|CB|73||2005-03-08
49|레자니|Luca Reggiani|CB|70||2008-01-09
26|뤼에르손|Julian Ryerson|RB/LB|82|EF|1997-11-17
24|스벤손|Daniel Svensson|LB|82|E|2002-02-12
36|카우앙 프라치스|Kauã Prates|LB|73|P|2008-08-12
8|은메차|Felix Nmecha|CM/DM|85|S|2000-10-10
25|페이르만|Joey Veerman|DM/CM|81|VF|1998-11-19
7|조브 벨링엄|Jobe Bellingham|CM/DM|80|E|2005-09-23
20|자비처|Marcel Sabitzer|CM|80||1994-03-17
17|추쿠에메카|Carney Chukwuemeka|AM/CM|80|D|2003-10-20
45|콘스탄텔리아스|Giannis Konstantelias|AM/LW|81|DV|2003-03-05
19|카레차스|Konstantinos Karetsas|RW/AM|81|D|2007-11-19
14|바이어|Maximilian Beier|LW/ST|83|P|2002-10-17
21|파비우 실바|Fábio Silva|ST/LW|81|S|2002-07-19
9|기라시|Serhou Guirassy|ST|87|SHK|1996-03-12
40|이나시오|Samuele Inácio|ST/AM|74||2008-04-02
41|알베르트|Mathis Albert|LW|71||2009-05-21`,
SCP:`1|후이 실바|Rui Silva|GK|82||1994-02-07
41|칼라이|Diego Callai|GK|66||2004-07-18
22|프레스네다|Iván Fresneda|RB|79|P|2004-09-28
13|바이아니디스|Georgios Vagiannidis|RB|78|P|2001-09-12
25|이나시오|Gonçalo Inácio|CB|84|V|2001-08-25
6|데바스트|Zeno Debast|CB|81|V|2003-10-24
72|콰레스마|Eduardo Quaresma|CB/RB|79||2002-03-02
55|이브라히마 바|Ibrahima Ba|CB|75||2005-01-01
11|누누 산투스|Nuno Santos|LB/LW|77||1995-02-13
20|막시 아라우호|Maximiliano Araújo|LB/LW|83|E|2000-02-15
5|알티미라|Sergi Altimira|DM/CM|80||2001-08-25
4|실라스 아네르센|Silas Andersen|DM/CM|77||2004-06-07
77|둠비아|Issa Doumbia|CM|80|E|2003-08-29
8|주앙 시몽이스|João Simões|CM|77||2007-01-06
23|브라간사|Daniel Bragança|CM|79|V|1999-05-27
14|코초라시빌리|Giorgi Kochorashvili|CM/DM|77||1999-06-29
17|잘라자르|Rodrigo Zalazar|AM/CM/LW|82|SF|1999-08-12
31|루이스 길례르미|Luis Guilherme|RW/AM|78|D|2006-02-09
10|카타무|Geny Catamo|RW/LB|82|D|2001-01-26
19|이란쿤다|Nestory Irankunda|RW/LW|76|P|2006-02-09
58|플라비우 곤살베스|Flávio Gonçalves|LW|77||2007-06-01
28|데리|Jesse Derry|LW|74||2007-06-26
97|루이스 수아레스|Luis Suárez|ST|85|SK|1997-12-02
7|이오아니디스|Fotis Ioannidis|ST|81|H|2000-01-10
9|하파엘 넬|Rafael Nel|ST|72||2005-04-01`,
GAL:`1|차크르|Uğurcan Çakır|GK|83||1996-04-05
19|귀벤치|Günay Güvenç|GK|71||1991-06-25
24|잔카트 일마즈|Jankat Yılmaz|GK|63||2004-08-16
90|싱고|Wilfried Singo|RB/CB|82|PH|2000-12-25
7|샬로이|Roland Sallai|RB/RW|80|E|1997-05-22
6|다빈손 산체스|Davinson Sánchez|CB|82|P|1996-06-12
42|바르다크츠|Abdülkerim Bardakcı|CB|80|H|1994-09-07
3|비치아부|El Chadaille Bitshiabu|CB|76||2005-05-16
23|아이한|Kaan Ayhan|CB/DM|74||1994-11-10
4|야콥스|Ismail Jakobs|LB|79|P|1999-08-17
17|엘말르|Eren Elmalı|LB|78||2000-07-07
88|카라타시|Kazımcan Karataş|LB|70||2003-01-16
34|토레이라|Lucas Torreira|DM|82|TE|1996-02-11
99|레미나|Mario Lemina|DM/CM|79||1993-09-01
18|우고추쿠|Lesley Ugochukwu|DM/CM|77||2004-03-26
8|사라|Gabriel Sara|CM|82|VF|1999-06-26
20|귄도안|İlkay Gündoğan|CM/AM|80|V|1990-10-24
74|은야가|Renato Nhaga|CM|73||2007-03-27
83|바트라코프|Aleksey Batrakov|AM|83|SV|2005-06-09
10|자네|Leroy Sané|RW/LW|82|PD|1996-01-11
11|유누스 아크귄|Yunus Akgün|RW/LW|80|D|2000-07-07
27|하파엘 레앙|Rafael Leão|LW|86|PD|1999-06-10
53|바르쉬 일마즈|Barış Alper Yılmaz|LW/ST|82|PE|2000-05-23
45|오시멘|Victor Osimhen|ST|89|SHPK|1998-12-29
21|데니즈 귈|Deniz Gül|ST|76||2004-07-02`,
POR:`99|디오구 코스타|Diogo Costa|GK|87|V|1999-09-19
14|하무스|Cláudio Ramos|GK|74||1991-11-16
24|주앙 코스타|João Costa|GK|67||1996-02-02
20|알베르투 코스타|Alberto Costa|RB|79|P|2003-09-29
52|마르팀 페르난드스|Martim Fernandes|RB/LB|78||2006-01-18
5|베드나레크|Jan Bednarek|CB|81|H|1996-04-12
4|키비오르|Jakub Kiwior|CB/LB|81|V|2000-02-15
18|네우엔 페레스|Nehuén Pérez|CB|78||2000-06-24
21|프르피치|Dominik Prpić|CB|73||2004-05-19
74|프란시스쿠 모라|Francisco Moura|LB|78|E|1999-08-16
12|자이두|Zaidu Sanusi|LB|76|P|1997-06-13
33|소우자|Souza|LB|75||2006-06-16
22|바렐라|Alan Varela|DM|81|T|2001-07-04
13|로사리오|Pablo Rosario|DM/CB|78||1997-01-07
8|프로홀트|Victor Froholdt|CM|84|E|2006-02-24
10|가브리 베이가|Gabri Veiga|CM/AM|81|S|2002-05-27
16|황인범|Hwang In-beom|CM|79|V|1996-09-20
42|세코 포파나|Seko Fofana|CM|77||1995-05-07
7|윌리앙 고메스|William Gomes|RW|80|D|2006-03-02
11|페페|Pepê|RW/RB|80|E|1997-02-24
17|보르하 사인스|Borja Sainz|LW|80|D|2001-02-01
77|피에투셰프스키|Oskar Pietuszewski|LW|78|D|2008-05-20
37|가브리에우 멕|Gabriel Mec|LW|73||2008-04-11
9|사무|Samu Aghehowa|ST|84|SH|2004-05-05
19|안드레 실바|André Silva|ST|78||1995-11-06
29|히메네스|Santiago Giménez|ST|79|S|2001-04-18`,
VIL:`1|루이스 주니오르|Luiz Júnior|GK|81||2001-01-14
13|루벤 고메스|Rubén Gómez|GK|66||2002-01-15
15|모우리뇨|Santiago Mouriño|RB/CB|80|T|2002-02-13
3|프리먼|Alex Freeman|RB|77|P|2004-08-09
8|포이스|Juan Foyth|CB/RB|81||1998-01-12
12|헤나투 베이가|Renato Veiga|CB/LB|82|H|2003-07-29
2|로간 코스타|Logan Costa|CB|80|P|2001-04-01
6|파우 나바로|Pau Navarro|CB/RB|77||2005-04-22
20|카를로스 로메로|Carlos Romero|LB|80|P|2001-10-29
23|카르도나|Sergi Cardona|LB|79|E|1999-07-08
18|파페 게예|Pape Gueye|CM/DM|84|H|1999-01-24
14|코메사냐|Santi Comesaña|CM|81|E|1996-10-05
24|티아고 페르난데스|Thiago Fernández|CM/AM|75||2004-03-16
16|마시아|Carlos Maciá|CM|72||2005-05-01
28|디아타|Alassane Diatta|CM/DM|71||2005-01-01
10|몰레이로|Alberto Moleiro|LW/AM|84|D|2003-09-30
17|뷰캐넌|Tajon Buchanan|RW/LW|81|P|1999-02-08
19|니콜라 페페|Nicolas Pépé|RW|82|D|1995-05-29
11|아코마흐|Ilias Akhomach|RW|78|D|2004-04-16
27|카바네스|Pau Cabanes|RW|72||2005-02-17
9|미카우타제|Georges Mikautadze|ST|83|SD|2000-10-31
7|헤라르드 모레노|Gerard Moreno|ST|82|SV|1992-04-07
22|아요세 페레스|Ayoze Pérez|ST/AM|81|S|1993-07-29
21|올루와세이|Tani Oluwaseyi|ST|78|P|2000-05-15`,
COM:`1|뷔테즈|Jean Butez|GK|83||1995-06-08
97|로베르트 산체스|Robert Sánchez|GK|81||1997-11-18
22|비고리토|Mauro Vigorito|GK|61||1990-05-22
27|얀 코투|Yan Couto|RB|79|P|2002-06-03
28|스몰치치|Ivan Smolčić|RB/CB|77||2000-08-17
4|하코보 라몬|Jacobo Ramón|CB|81|H|2005-01-06
99|찰로바|Trevoh Chalobah|CB/RB|83|TP|1999-07-05
2|켐프|Marc-Oliver Kempf|CB|77|H|1995-01-28
53|캄브왈라|Willy Kambwala|CB/RB|76||2004-08-25
13|도세나|Alberto Dossena|CB|72||1998-10-13
18|골다니가|Edoardo Goldaniga|CB|71||1993-11-02
3|알렉스 바예|Álex Valle|LB|78||2004-04-25
16|카이키|Kaiki Bruno|LB|79|P|2003-03-08
5|페로네|Máximo Perrone|DM/CM|82|V|2003-01-07
21|리치|Samuele Ricci|DM/CM|80|V|2001-08-21
6|밀라|Luis Milla|CM/DM|81|V|1994-10-07
7|다쿠냐|Lucas Da Cunha|CM/AM/LW|82|V|2001-06-09
8|카케레|Maxence Caqueret|CM/DM|80|E|2000-02-15
15|라흐도|Adrian Lahdo|CM|69||2007-12-26
10|니코 파스|Nico Paz|AM/CM|88|SVD|2004-09-08
20|바투리나|Martin Baturina|AM/LW|82|D|2003-02-16
30|리베랄리|Mattia Liberali|AM/RW|73||2007-04-06
11|디아오|Assane Diao|RW/LW/ST|82|P|2005-09-07
17|헤수스 로드리게스|Jesús Rodríguez|LW/RW|80|D|2005-11-21
42|아다이|Jayden Addai|RW/LW|76|P|2005-08-26
9|두비카스|Anastasios Douvikas|ST|82|S|1999-08-02
90|모이스 켄|Moise Kean|ST|83|PS|2000-02-28`,
BET:`1|발레스|Álvaro Valles|GK|81||1997-07-25
13|디에고 콘데|Diego Conde|GK|79||1998-10-28
2|베예린|Héctor Bellerín|RB|79|P|1995-03-19
12|앙헬 오르티스|Ángel Ortiz|RB|75||2004-10-05
3|디에고 요렌테|Diego Llorente|CB|78||1993-08-16
4|나탕|Natan|CB|81|T|2001-02-06
5|바르트라|Marc Bartra|CB|78|V|1991-01-15
16|발렌틴 고메스|Valentín Gómez|CB/LB|79||2003-06-26
11|프란 가르시아|Fran García|LB|80|P|1999-08-14
23|피르포|Junior Firpo|LB|77||1996-08-22
6|파쿤도 베르날|Facundo Bernal|DM|79|T|2003-08-21
21|로카|Marc Roca|DM/CM|78||1996-11-26
18|데오사|Nelson Deossa|CM/DM|79||2000-02-06
15|피달고|Álvaro Fidalgo|CM|80|V|1997-04-09
8|포르날스|Pablo Fornals|CM/AM/LW|82|E|1996-02-22
20|로셀소|Giovani Lo Celso|AM/CM|81|V|1996-04-09
22|이스코|Isco|AM|83|VDF|1992-04-21
17|리켈메|Rodrigo Riquelme|LW/RW/AM|80|D|2000-04-02
14|로사다|Iker Losada|AM/ST|74||2001-08-01
7|안토니|Antony|RW|85|DS|2000-02-24
52|파블로 가르시아|Pablo García|RW|75||2006-05-31
24|루이발|Aitor Ruibal|RB/RW|77|E|1996-03-22
10|에잘줄리|Abde Ezzalzouli|LW|84|PD|2001-12-17
9|쿠초 에르난데스|Cucho Hernández|ST|82|S|1999-04-22
19|패럿|Troy Parrott|ST|81|S|2002-02-04`
};
/* ===== 해외 팀 실제 선수 끝 ===== */
/* ===== 2~4부 리그 ===== */
/* 2~4부 69개 구단: 리그|약자|전력|홈구장|전술|공격|압박|이름|짧은 이름|유니폼|원정 (이름이 없으면 LOWER의 정보를 쓴다) */
const EFLC = `2|BIR|74|세인트 앤드루스|4-4-2|bal|1
2|BLB|69|이우드 파크|4-2-3-1|counter|0
2|BTN|68|터프시트 커뮤니티 스타디움|4-4-2|counter|-1
2|BRC|68.5|애슈턴 게이트|4-3-3|bal|1
2|BUR|71|터프 무어|4-2-3-1|bal|1
2|CAR|69|카디프 시티 스타디움|4-4-2|counter|0
2|CHA|67.5|더 밸리|3-4-2-1|counter|-1
2|DER|68|프라이드 파크|3-5-2|wing|-1
2|LIN|67|LNER 스타디움|4-3-3|wing|1
2|MLW|69.5|더 덴|4-4-2|counter|-1
2|NWC|72|캐로 로드|3-5-2|poss|0
2|POM|70|프래턴 파크|4-3-3|poss|1
2|PNE|67|딥데일|4-4-2|bal|1
2|QPR|71.5|로프터스 로드|4-2-3-1|bal|-1
2|SHU|72|브래몰 레인|3-5-2|counter|-1
2|SOU|74|세인트 메리스|4-2-3-1|wing|0
2|STK|73|bet365 스타디움|4-4-2|poss|1
2|SWA|72.5|스완지닷컴 스타디움|4-4-2|wing|0
2|WAT|68.5|비커리지 로드|4-4-2|poss|1
2|WBA|73|더 호손스|3-5-2|poss|1
2|WRE|71|레이스코스 그라운드|3-4-2-1|poss|0
3|WIM|60|플라우 레인|4-4-2|bal|-1|윔블던|윔블던|#2a4fa3|#f3d43c
3|BNS|63|오크웰|3-4-2-1|bal|1
3|BPL|63|블룸필드 로드|3-5-2|poss|-1
3|BFD|64.5|밸리 퍼레이드|3-5-2|counter|-1
3|BRM|59|헤이스 레인|4-4-2|wing|-1|브롬리|브롬리|#22242a|#f5f5f5
3|BUA|61|피렐리 스타디움|4-3-3|poss|-1|버턴 앨비언|버턴|#f3d43c|#22242a
3|CBU|63|애비 스타디움|4-3-3|poss|1
3|DON|61|에코파워 스타디움|4-2-3-1|bal|-1|돈캐스터 로버스|돈캐스터|#c9252f|#f5f5f5
3|HUD|67|커클리스 스타디움|3-5-2|bal|-1
3|LEI|67.5|킹파워 스타디움|3-4-2-1|counter|1
3|LEY|63|브리즈번 로드|4-4-2|counter|-1
3|LUT|66|케닐워스 로드|4-4-2|bal|1
3|MNS|62|필드 밀|3-5-2|poss|0
3|MKD|63|스타디움 MK|4-3-3|poss|0
3|NOT|62|메도 레인|4-2-3-1|bal|0
3|OXF|66|카삼 스타디움|4-3-3|wing|-1
3|PET|62|런던 로드|4-3-3|bal|1
3|PLY|65|홈 파크|4-2-3-1|wing|1
3|REA|65|마데이스키 스타디움|4-4-2|poss|-1
3|SHW|64|힐즈버러|4-2-3-1|poss|1
3|STE|62|브로드홀 웨이|3-4-2-1|counter|1|스티버니지|스티버니지|#c9252f|#f5f5f5
3|STP|66|에질리 파크|4-4-2|bal|0
3|WIG|62|브릭 커뮤니티 스타디움|4-2-3-1|wing|-1
3|WYC|63|애덤스 파크|3-5-2|wing|-1|위컴 원더러스|위컴|#7db7e8|#1f2f63
4|ACC|58|크라운 그라운드|4-2-3-1|wing|0|애크링턴 스탠리|애크링턴|#c9252f|#f5f5f5
4|BNT|61|더 하이브|4-3-3|counter|-1
4|BRR|59|메모리얼 스타디움|4-2-3-1|poss|1|브리스틀 로버스|브리스틀R|#2f6fd0|#f5f5f5
4|CHT|58|와든 로드|4-2-3-1|bal|0|첼트넘 타운|첼트넘|#c9252f|#22242a
4|CHF|60|SMH 그룹 스타디움|4-2-3-1|wing|1
4|COL|58|콜체스터 커뮤니티 스타디움|3-5-2|counter|-1|콜체스터 유나이티드|콜체스터|#2457a6|#f5f5f5
4|CRW|57|브로드필드 스타디움|4-2-3-1|counter|1|크롤리 타운|크롤리|#c9252f|#f5f5f5
4|CRE|60|그레스티 로드|4-3-3|poss|1
4|EXE|59|세인트 제임스 파크|4-4-2|poss|0
4|FLE|59|하이버리 스타디움|3-5-2|bal|1
4|GIL|60|프리스트필드 스타디움|4-2-3-1|poss|0|길링엄|길링엄|#2457a6|#f5f5f5
4|GRI|60|블런델 파크|4-2-3-1|poss|0
4|NPC|57|로드니 퍼레이드|3-5-2|wing|-1
4|NTH|59|식스필즈 스타디움|4-3-3|poss|-1|노샘프턴 타운|노샘프턴|#7a2440|#f5f5f5
4|OLD|58|바운더리 파크|3-5-2|bal|0|올덤 애슬레틱|올덤|#2f6fd0|#f5f5f5
4|PVA|58|베일 파크|3-4-2-1|bal|-1|포트 베일|포트 베일|#f5f5f5|#22242a
4|RCD|57|스포틀랜드|4-4-2|bal|0|로치데일|로치데일|#2457a6|#22242a
4|ROT|59|뉴욕 스타디움|3-4-2-1|bal|1
4|SFD|61|무어 레인|4-2-3-1|wing|1|솔퍼드 시티|솔퍼드|#c9252f|#f5f5f5
4|SHR|58|뉴 메도|3-5-2|wing|-1
4|SWI|59|카운티 그라운드|4-4-2|wing|-1|스윈던 타운|스윈던|#c9252f|#f5f5f5
4|TRN|59|프렌턴 파크|4-3-3|counter|0|트랜미어 로버스|트랜미어|#f5f5f5|#2457a6
4|WAL|61|베스콧 스타디움|4-4-2|poss|-1|월솔|월솔|#c9252f|#22242a
4|YOR|59|요크 커뮤니티 스타디움|4-3-3|counter|0`;
/* 2~4부 선수 명단: EFL 공식 등록 명단(2026년 9월) 기준. 능력치는 게임용 값 */
const EFLS = {
BIR: `1|올솝|Ryan Allsop|GK|76||1992-06-17
2|오사이사무엘|Bright Osayi-Samuel|RB/RW|76|P|1997-12-31
3|코크런|Alex Cochrane|LB|70||2000-04-21
4|클라러|Christoph Klarer|CB/DM|72|T|2000-06-14
5|프라이|Dael Fry|CB|74|D|1997-08-30
6|노이만|Phil Neumann|CB|72||1997-07-08
7|비센테|Carlos Vicente|RW|76|DF|1999-04-23
8|버드|Max Bird|CM|71|P|2000-09-18
9|둑슈|Marvin Ducksch|ST/RW|78|SLK|1994-03-07
10|후지모토|Kanya Fujimoto|AM|73|V|1999-07-01
11|D.그레이|Demarai Gray|LW/ST|75|P|1996-06-28
12|바스케스|Luis Vázquez|ST/RW|70||2001-04-24
13|비들|James Beadle|GK|73||2004-07-16
14|이와타|Tomoki Iwata|DM|71|E|1997-04-07
15|실바|Pedro Silva|CB|64||2005-02-26
16|백승호|Seung-ho Paik|CM|70|V|1997-03-17
17|P.로버츠|Patrick Roberts|RW/ST|76||1997-02-05
18|스탠스필드|Jay Stansfield|ST/LW|75||2002-11-24
19|L.밀러|Liam Millar|LW|72|P|1999-09-27
22|가드너히크먼|Taylor Gardner-Hickman|RB|70|P|2001-12-30
23|룬|Kristoffer Lund|LB|69||2002-05-14
27|레어드|Ethan Laird|RB|70||2001-08-05
28|솔리스|Jhon Solis|DM|64||2004-10-03
31|메이오|Bradley Mayo|GK|64||2004-09-15
32|프리스케|August Priske|ST|64||2004-03-23
33|뷰캐넌|Lee Buchanan|LB|68||2001-03-07`,
BLB: `1|A.피어스|Aynsley Pears|GK|70||1998-04-23
2|알레비오수|Ryan Alebiosu|RB|63||2001-12-17
3|피커링|Harry Pickering|LB|70||1998-12-29
4|S.매클로플린|Sean McLoughlin|CB|68|T|1996-11-13
5|카터|Hayden Carter|CB|70||1999-12-17
6|와튼|Scott Wharton|CB|70|H|1997-10-03
7|아폴라얀|Oladapo Afolayan|RW|73|PLF|1997-09-11
8|모르시|Sam Morsy|CM|70|E|1991-09-10
9|오하시|Yuki Ohashi|ST|70|P|1996-07-27
10|모리시타|Ryoya Morishita|AM|71|VK|1997-04-11
11|더네베|Dion De Neve|LW/RW|64||2001-06-12
12|카르그보|Augustus Kargbo|ST|66|P|1999-08-24
13|B.토트|Balázs Tóth|GK|67||1997-09-04
14|개릿|Jake Garrett|DM|62||2003-03-10
16|포쇼|Adam Forshaw|CM|69|E|1991-10-08
17|예르겐센|Mathias Jørgensen|RW/ST|69|D|2000-09-20
18|구드욘센|Andri Gudjohnsen|ST|67|P|2002-01-29
19|A.도허티|Aodhan Doherty|LW|59||2006-05-03
20|바라지|Moussa Baradji|CM/DM|68||2000-11-20
21|캔트웰|Todd Cantwell|AM|71|V|1998-02-27
22|베유쿠|Gady Beyuku|RB|63||2005-11-23
23|히베이루|Yuri Ribeiro|LB|68||1997-01-24
24|몽고메리|Kristi Montgomery|CM|59||2004-05-31
27|페브리에|Jayden Fevrier|RW|62||2003-04-14
31|고더드|Felix Goddard|GK|64||2004-03-09
33|B.파월|Brandon Powell|LB|59||2005-10-17`,
BTN: `1|바주누|Gavin Bazunu|GK|72||2002-02-20
2|라라사발|Gaizka Larrazabal|RB/RW|69|P|1997-12-17
3|O.스칼스|Oliver Scarles|LB|68||2005-12-12
4|톨|Eoin Toal|CB|65|D|1999-02-15
5|B.데이비스|Ben Davies|CB|71|L|1995-08-11
6|파메워|Akin Famewo|CB|66||1998-11-09
7|동|Kyliane Dong|RW/LW|62||2004-09-27
8|시언|Josh Sheehan|CM|66|E|1995-03-30
9|R.하디|Ryan Hardie|ST|69|PK|1997-03-17
10|R.호드리게스|Rúben Rodrigues|AM|65|D|1996-08-02
11|일링주니어|Samuel Iling-Junior|LW/RW|72|F|2003-10-04
12|돌비|Sam Dalby|ST/RW|65|S|1999-12-07
13|보넘|Jack Bonham|GK|68||1993-09-14
14|L.스티븐슨|Luca Stephenson|DM|64||2003-09-17
15|브런트|Lewis Brunt|CB|64||2000-11-06
16|이토|Atsuki Ito|CM|65|E|1998-08-11
18|베어|Theo Bair|ST/LW|65|S|1999-08-27
19|J.넬슨|Jayden Nelson|LW/ST|67|V|2002-09-26
20|에르하혼|Ethan Erhahon|CM/AM|65|V|2001-05-09
23|M.콘웨이|Max Conway|LB|59||2003-09-05
26|포리노|Chris Forino|CB/RB|61||2000-04-26
28|X.시몬스|Xavier Simons|DM/CM|63||2003-02-20
29|T.게일|Thierry Gale|LW|63||2002-05-01
31|해링턴|David Harrington|GK|66||2000-07-01
32|매카티|John McAtee|ST/RW|63||1999-07-23
41|N.브룸|Nathan Broome|GK|58||2002-01-03`,
BRC: `1|B.콜린스|Brad Collins|GK|68||1997-02-18
2|G.태너|George Tanner|RB|68|V|1999-11-16
3|프링|Cameron Pring|LB|69|V|1998-01-22
4|앳킨슨|Rob Atkinson|CB/DM|67|H|1998-07-13
5|디키|Rob Dickie|CB|70||1996-03-03
6|L.맥널리|Luke McNally|CB/RB|69|T|1999-09-20
7|J.월리스|Jed Wallace|RW|70|V|1994-03-29
8|J.나이트|Jason Knight|CM/DM|70||2001-02-13
9|아데바요|Elijah Adebayo|ST|71|HLK|1998-01-07
10|트와인|Scott Twine|AM|70|F|1999-07-14
11|S.벨|Sam Bell|LW|64||2002-05-23
12|톨라이|Lorent Tolaj|ST/LW|59||2001-10-23
13|티클|Sam Tickle|GK|66||2002-03-31
14|랜델|Adam Randell|DM|67||2000-10-01
15|아일레|Noah Eile|CB/RB|66|H|2002-07-19
16|J.윌리엄스|Joe Williams|CM/DM|67|V|1996-12-08
17|호르바트|Tomi Horvat|RW|69|D|1999-03-24
18|D.밸러드|Dom Ballard|ST|61||2005-04-01
20|더케이르스마커르|Brian De Keersmaecker|CM|64||2000-06-08
21|그린우드|Sam Greenwood|AM|68||2002-01-26
23|카르디네스|Rio Cardines|LB|58||2006-07-01
24|야|Gibson Yah|CM|60||2003-09-27
26|에이사트|Lisav Eissat|CB|62||2005-01-13
27|히라카와|Yu Hirakawa|RW|63||2001-01-03
31|L.토머스|Lewis Thomas|GK|61||1997-09-20
32|예보아|Ephraim Yeboah|ST|58||2006-07-21`,
BUR: `1|바이스|Max Weiß|GK|68||2004-06-15
2|K.워커|Kyle Walker|RB/RW|75|L|1990-05-28
3|피레스|Lucas Pires|LB/LW|68|P|2001-03-24
4|엑달|Hjalmar Ekdal|CB/RB|68||1998-10-21
5|줄리우|Igor Julio|CB|73||1998-02-07
6|아흐메드호지치|Anel Ahmedhodzic|CB|72|H|1999-03-26
7|아제이|Enock Agyei|RW/ST|61||2005-01-13
8|하타테|Reo Hatate|CM|72|EF|1997-11-21
9|바디|Jamie Vardy|ST/RW|73|K|1987-01-11
10|아니발|Hannibal|AM/LW|70|V|2003-01-21
11|라르센|Jacob Bruun Larsen|LW|69|V|1998-09-19
12|브로야|Armando Broja|ST|70|H|2001-09-10
13|쿠데르|Grégoire Coudert|GK|64||1999-04-03
14|J.컬런|Josh Cullen|DM|71|E|1996-04-07
15|올레인|Max Alleyne|CB|61||2005-07-21
16|로랑|Josh Laurent|CM|68|V|1995-05-06
18|암두니|Zeki Amdouni|ST|70||2000-12-04
19|라마자니|Largie Ramazani|LW|69|V|2001-02-27
21|A.램지|Aaron Ramsey|AM|69|V|2003-01-21
22|C.로버츠|Connor Roberts|RB/RW|71|P|1995-09-23
27|손네|Oliver Sonne|RB|66||2000-11-10
28|라구베르|Ugo Raghouber|DM|67|E|2003-07-13
29|바넬|Jaydon Banel|LW|62||2004-10-19
30|아데우미|Oluwaseun Adewumi|AM|61||2005-02-23
32|운통지|Andréas Hountondji|ST|65||2002-07-11
36|삿파예프|Dastan Satpayev|ST|61||2008-08-12`,
CAR: `1|트롯|Nathan Trott|GK|70||1998-11-21
2|응|Perry Ng|RB|71|P|1996-06-24
3|베이건|Joel Bagan|LB|65|V|2001-09-03
4|오쇼|Gabriel Osho|CB|70||1998-08-14
5|비엘리크|Krystian Bielik|CB|71|TL|1998-01-04
6|C.챔버스|Calum Chambers|CB|70||1995-01-20
7|O.태너|Ollie Tanner|RW|67|V|2002-05-13
8|D.턴불|David Turnbull|CM|69|PF|1999-07-10
9|C.로빈슨|Callum Robinson|ST|70|K|1995-02-02
10|R.콜윌|Rubin Colwill|AM/LW|67|V|2002-04-27
11|C.윌록|Chris Willock|LW|69|D|1998-01-31
12|I.데이비스|Isaak Davies|ST|67|S|2001-09-25
13|타이러|Harry Tyrer|GK|66||2001-12-06
15|피시|Will Fish|CB|64||2003-02-17
16|A.로버트슨|Alex Robertson|CM|68|P|2003-04-17
18|살레흐|Yousef Salech|ST/RW|70|S|2002-01-17
19|T.냐쿠와|Tanatswa Nyakuhwa|LW/ST|59||2005-09-17
21|애슈퍼드|Cian Ashford|AM|66|V|2004-09-24
22|크파키오|Ronan Kpakio|RB/RW|59||2007-05-25
23|스캔런|Calum Scanlon|LB|65|E|2005-02-14
26|카추쿠냐|Thierry Katsukunya|CB/RB|61||2005-11-30
30|모일런|Jack Moylan|AM|63||2001-09-01
31|J.콜윌|Joel Colwill|AM|62||2004-10-27
32|J.윌슨|James Wilson|ST/RW|64||2007-03-06
35|D.롤러|Dylan Lawlor|CB/DM|59||2006-01-01
41|터너|Matthew Turner|GK|59||2002-03-27`,
CHA: `1|오콘쿼|Arthur Okonkwo|GK|69||2001-09-09
2|맥나마라|Danny McNamara|RB|68||1998-12-27
3|J.에드워즈|Josh Edwards|LB|64||2000-05-27
4|메시크|Ivan Mesik|CB|65|T|2001-06-01
5|A.벨|Amarii Bell|CB|69|D|1994-05-05
6|스킵|Oliver Skipp|DM|72|D|2000-09-16
7|앱터|Rob Apter|RW/LW|64|V|2003-04-23
8|캐리|Sonny Carey|CM|65|V|2001-01-20
9|K.그랜트|Karlan Grant|ST|71|SLK|1997-09-18
10|닙스|Harvey Knibbs|AM|64|V|1999-04-26
11|M.알리|Millenic Alli|LW|65|DF|2000-02-29
12|켈먼|Charlie Kelman|ST/LW|64||2001-11-02
13|T.브룩스|Tiernan Brooks|GK|65||2002-06-17
14|찰로바|Nathaniel Chalobah|DM|68|D|1994-12-12
15|빈던|Tyler Bindon|CB|64||2005-01-27
16|L.존스|Lloyd Jones|CB|64|H|1995-10-07
18|고덴|Matt Godden|ST/RW|71||1991-07-29
19|T.캠벨|Tyreece Campbell|LW|62||2003-09-14
22|랭킨코스텔로|Joe Rankin-Costello|RB/CB|67||1999-07-26
26|쿠메시오|Billy Koumetio|CB|62||2002-11-14
27|K.램지|Kayne Ramsay|RB|60||2000-10-10
28|코번트리|Conor Coventry|DM|66|E|2000-03-25
30|우마|Timothy Ouma|DM/CM|66||2004-06-10
31|매니언|Will Mannion|GK|65||1998-05-05
32|리번|Miles Leaburn|ST|62||2003-11-28
35|Z.미첼|Zach Mitchell|CB|58||2005-01-09`,
DER: `1|세테르스트룀|Jacob Widell Zetterström|GK|67||1998-07-11
2|M.존스턴|Max Johnston|RB|66|E|2003-12-26
3|C.테일러|Charlie Taylor|LB/CB|71|P|1993-09-18
4|M.클라크|Matt Clarke|CB/RB|68||1996-09-22
5|캐신|Eiran Cashin|CB/RB|69||2001-11-09
6|트래비스|Lewis Travis|DM|69|E|1997-10-16
7|빌비야|Filip Bilbija|RW|65|D|2000-04-24
8|모왓|Alex Mowatt|CM|70|EF|1995-02-13
9|C.모리스|Carlton Morris|ST/LW|72|HLK|1995-12-16
10|스모딕스|Sammie Szmodics|AM/CM|64||1995-09-24
11|블래킷테일러|Corey Blackett-Taylor|LW|61||1997-09-23
12|아제망|Patrick Agyemang|ST|66|H|2000-11-07
13|J.비커스|Josh Vickers|GK|60||1995-12-01
14|오조|David Ozoh|DM/CM|57||2005-05-06
15|랑오스|Sondre Langås|CB|65|D|2001-02-02
16|프라울로|Oscar Fraulo|CM|65|P|2003-12-06
17|헤지스|Ryan Hedges|RW/ST|65|D|1995-07-08
18|푸세이니|Mohammed Fuseini|ST|66||2002-05-16
20|B.클라크|Bobby Clark|CM|62||2005-02-07
22|니얌베|Ryan Nyambe|RB|62||1997-12-04
23|포사이스|Craig Forsyth|LB|62||1989-02-24
26|D.샌더슨|Dion Sanderson|CB|65|H|1999-12-15
27|J.워드|Joe Ward|RW|59||1995-08-22
32|브루스터|Rhian Brewster|ST|65||2000-04-01
36|마이스터|Henrik Meister|ST|63||2003-11-13
40|살베센|Lars-Jørgen Salvesen|ST|63||1996-02-19`,
LIN: `1|가우치|Joe Gauci|GK|69||2000-07-04
2|오예고케|Daniel Oyegoke|RB/RW|64||2003-01-03
3|엘더|Callum Elder|LB/CB|67|E|1995-01-27
4|코우비슈|Andrei Coubis|CB/DM|65|H|2003-09-29
5|S.브래들리|Sonny Bradley|CB/DM|67||1991-09-13
6|코나크|Yunus Konak|DM/CM|68||2006-01-10
7|오그베네|Chiedozie Ogbene|RW|72|VLF|1997-05-01
8|맥그랜들스|Conor McGrandles|CM|66||1995-09-24
9|올라오페|Isaac Olaofe|ST/RW|65|K|1999-11-21
11|리치|Adam Reach|LW/ST|69|P|1993-02-03
12|하우스|Ben House|ST|63||1999-07-05
13|위컨스|George Wickens|GK|67||2001-11-08
15|타울러|Ryley Towler|CB/RB|64||2002-05-06
16|T.베일리스|Tom Bayliss|CM|65|E|1999-04-06
17|해킷|Reeco Hackett|RW|63|V|1998-01-09
18|휘틀리|Ethan Wheatley|ST/LW|64|H|2006-01-20
19|엘레레웨|Ayo Elerewe|LW|64||2003-10-15
20|바르폴로메이예우|Ivan Varfolomeev|CM|64|E|2004-03-24
22|T.하머르|Tom Hamer|RB|62||1999-10-01
23|호노핸|Josh Honohan|LB|65||2001-03-11
26|파크스|Charlie Parks|CB/RB|57||2007-04-19
27|제프리스|Dom Jefferies|RW|61||2002-05-22
30|스트리트|Robert Street|ST|61||2001-09-26
32|드레이퍼|Freddie Draper|ST|62|H|2004-07-28
36|밀리아|Mason Melia|ST/RW|62||2007-09-22
40|라데포게드|Mikkel Ladefoged|ST|61||2003-06-09`,
MLW: `1|L.옌센|Lukas Jensen|GK|70||1999-03-18
2|R.레너드|Ryan Leonard|RB|68|E|1992-05-24
3|스터지|Zak Sturge|LB/LW|62||2004-06-15
4|D.배스|Danny Batth|CB|70||1990-09-21
5|J.쿠퍼|Jake Cooper|CB|73|TL|1995-02-03
6|더노러|Casper De Norre|DM|71|E|1997-02-07
7|에세|Romain Esse|RW|72|D|2005-05-13
8|컨들|Luke Cundle|CM|70|E|2002-04-26
9|다이크스|Lyndon Dykes|ST|70|PK|1995-10-07
10|세르베|Mathis Servais|AM|66||2004-11-23
11|다우티|Alfie Doughty|LW|73|F|1999-12-21
12|코번|Josh Coburn|ST|67|S|2002-12-06
13|크로컴|Max Crocombe|GK|69||1993-08-12
15|C.테일러|Caleb Taylor|CB|65||2003-01-14
16|크라마|Tristan Crama|CB|65||2001-11-08
17|사이크스|Mark Sykes|RW|70|D|1997-08-04
18|이바노비치|Mihailo Ivanovic|ST/LW|70||2004-11-29
19|K.리즈비|Kyrell Lisbie|LW|65||2003-12-01
20|마주사코|Derek Mazou-Sacko|CM/AM|64||2004-10-06
22|오세이투투|Jordi Osei-Tutu|RB/CB|65||1998-10-02
24|D.켈리|Daniel Kelly|CM/AM|63||2005-10-03
25|멧캐프|Jenson Metcalfe|CM|61||2004-09-06
26|배곳|Elkan Baggott|CB/RB|62||2002-10-23
27|네글리|Camiel Neghli|RW/LW|69|P|2001-11-06
31|마샬|Filip Marschall|GK|67||2003-04-24
32|아르콩트|Taïryk Arconte|ST/LW|64||2003-11-12`,
NWC: `1|코바체비치|Vladan Kovačević|GK|73|L|1998-04-11
2|J.스테이시|Jack Stacey|RB|72|E|1996-04-06
3|용와|Darlin Yongwa|LB/CB|71|P|2000-09-22
4|달링|Harry Darling|CB|72||1999-08-08
5|코르도바|José Córdoba|CB|72|T|2001-06-03
6|필드|Sam Field|DM|73|E|1998-05-08
7|무사바|Anthony Musaba|RW/ST|68||2000-12-06
8|매클레인|Kenny McLean|CM/AM|72|F|1992-01-08
9|크비스트고르덴|Mathias Kvistgaarden|ST/RW|75|SK|2002-04-15
10|슈바르타우|Oscar Schwartau|AM|66||2006-05-17
11|P.디알로|Papa Amadou Diallo|LW|70|P|2004-06-25
12|M.투레|Mohamed Touré|ST|66||2004-03-26
13|그림쇼|Daniel Grimshaw|GK|68||1998-01-16
14|토피치|Mirko Topić|DM|71||2001-02-05
15|B.알베스|Bruno Alves|CB|70||1991-04-16
16|A.브룩스|Andre Brooks|CM|69||2003-08-20
18|츠르나츠|Ante Crnac|ST|74||2003-12-17
20|슬리만|Anis Slimane|CM|69||2001-03-16
22|K.피셔|Kellen Fisher|RB/CB|67||2004-05-05
23|크리센|Ben Chrisene|LB|67||2004-01-12
24|마트손|Pelle Mattsson|CM|67|V|2001-08-04
25|마고마|Paris Maghoma|CM|66||2001-05-08
26|매컨빌|Ruairi McConville|CB|66||2005-05-01
31|안센|Caleb Ansen|GK|65||2005-09-18
32|마카마|Jovon Makama|ST|62||2004-02-02
41|레예스|Vicente Reyes|GK|65||2003-11-19`,
POM: `1|슈미트|Nicolas Schmid|GK|72||1997-02-22
2|데블린|Terry Devlin|RB|69|E|2003-11-06
3|메고마|Jayden Meghoma|LB|64||2006-06-28
4|아서|Benjamin Arthur|CB|67|H|2005-10-09
5|쇼너시|Conor Shaughnessy|CB|71||1996-06-30
6|풀|Regan Poole|CB|71||1998-06-18
7|A.카마라|Abu Kamara|RW/ST|72|F|2003-07-21
8|팩|Marlon Pack|CM|71||1991-03-25
9|C.비숍|Colby Bishop|ST|72|S|1996-11-04
10|스위프트|John Swift|AM|75|PLK|1995-06-23
11|카부마맥퀸|Ryan Kavuma-McQueen|LW/RW|64||2009-01-01
12|T.와딩엄|Thomas Waddingham|ST|63||2005-04-05
13|비엘리차|Daniel Bielica|GK|72||1999-04-30
14|I.모하메드|Iyad Mohamed|DM|68||2001-03-05
15|디아|Madiodio Dia|CB|66||2004-01-15
16|E.애덤스|Ebou Adams|CM|70|V|1996-01-15
17|세게치치|Adrian Segecic|RW|67|V|2004-06-01
18|밀로바노비치|Marko Milovanović|ST/LW|67|H|2003-08-04
20|셰인|Rocco Shein|CM|69||2003-07-14
21|O.베일리|Odin Bailey|AM|67||1999-12-08
22|스완슨|Zak Swanson|RB|69||2000-09-28
27|셰이드|Tyrese Shade|RW|65||2000-06-09
31|킬립|Ben Killip|GK|69||1995-11-24
37|우메치부에제|Franco Umeh-Chibueze|RW/ST|60||2005-01-26`,
PNE: `1|L.니컬스|Lee Nicholls|GK|69||1992-10-05
2|H.클라크|Harry Clarke|RB|66|E|2001-03-02
3|와일리|Caleb Wiley|LB|69||2004-12-22
4|A.휴스|Andrew Hughes|CB/DM|65||1992-06-05
5|스토리|Jordan Storey|CB|70|TL|1997-09-02
6|린지|Liam Lindsay|CB|69||1995-10-12
7|S.밀스|Stanley Mills|RW/ST|57||2003-10-25
8|A.매캔|Ali McCann|CM|66||1999-12-04
9|에라비|Jusef Erabi|ST|67|K|2003-06-08
10|더바인|Alfie Devine|AM|66|V|2004-08-01
11|뷔르흐조르흐|Delano Burgzorg|LW|67|PF|1998-11-07
12|케니|Johnny Kenny|ST|57||2003-06-06
13|이베르센|Daniel Iversen|GK|68||1997-07-19
15|L.깁슨|Lewis Gibson|CB|63|T|2000-07-19
16|J.톰프슨|Jordan Thompson|CM|64||1997-01-03
18|랭|Callum Lang|ST|67|P|1998-09-08
20|르루아|Léo Leroy|CM|63||2000-02-14
21|모런|Andrew Moran|AM/CM|66||2003-10-15
22|포츠|Brad Potts|RB|66|E|1994-07-03
23|부크체비치|Andrija Vukcevic|LB|63||1996-10-11
24|깁스|Liam Gibbs|CM|63||2002-12-16
27|발렌틴|Pol Valentín|RB|61||1997-02-21
30|오피아|Odeluga Offiah|RB|57||2002-10-26
31|K.넬슨|Kitt Nelson|AM/LW|57||2005-01-12
32|스노볼|Nathan Snowball|LB|57||2008-06-12
33|스몰|Thierry Small|LB|58||2004-08-01`,
QPR: `1|C.워드|Calum Ward|GK|69||2000-10-17
2|램프티|Tariq Lamptey|RB|75||2000-09-30
3|서킨|Dennis Cirkin|LB|73||2002-04-06
4|음벵게|Amadou Salif Mbengue|CB|68|D|2002-01-05
5|R.에드워즈|Ronnie Edwards|CB|71|T|2003-03-28
6|클라크솔터|Jake Clarke-Salter|CB|71||1997-09-22
7|포쿠|Kwame Poku|RW|69||2001-08-11
8|G.카마라|Glen Kamara|CM|76|PLF|1995-10-28
9|코네|Richard Kone|ST|68|H|2003-07-15
10|I.셰르|Ilias Chair|AM|74|K|1997-10-30
11|사이토|Koki Saito|LW/RW|72|P|2001-08-10
12|버렐|Rumarn Burrell|ST|66||2000-12-16
13|P.찰스|Pierce Charles|GK|66||2005-07-21
15|모리슨|Liam Morrison|CB|66||2003-04-07
16|마센|Nicolas Madsen|CM|72||2000-03-17
17|P.스미스|Paul Smyth|RW|69||1997-09-10
18|콜리|Rayan Kolli|ST/LW|67||2005-02-10
20|바란|Jonathan Varane|CM|70|E|2001-09-09
21|베일|Harvey Vale|AM/LW|70||2003-09-11
22|던|Jimmy Dunne|RB|74||1997-10-19
23|켐퍼|Boy Kemper|LB|70||1999-06-21
27|애덤슨|Kealey Adamson|RB|67||2003-02-17
30|살라몬|Matteo Salamon|LB|68||2004-02-06
32|A.로이드|Alfie Lloyd|ST|66||2003-04-30
33|에스케르지냐|Esquerdinha|LB|68|E|2006-02-28
36|오비크우|Justin Obikwu|ST|63||2004-05-06`,
SHU: `1|M.쿠퍼|Michael Cooper|GK|74||1999-10-08
2|M.도허티|Matt Doherty|RB|72||1992-01-16
3|H.버로스|Harrison Burrows|LB|72||2002-01-12
4|L.키칭|Liam Kitching|CB/DM|71|D|1999-09-25
5|맥기니스|Mark McGuinness|CB|71||2001-01-05
6|K.필립스|Kalvin Phillips|DM|76|L|1995-12-02
7|도너번|Romelle Donovan|RW|62||2006-11-30
8|로스웰|Joe Rothwell|CM/DM|69||1995-01-11
9|아유|Jordan Ayew|ST|75|K|1991-09-11
10|총|Tahith Chong|AM/LW|70|F|1999-12-04
12|디아스|Ben Brereton Díaz|ST|72||1999-04-18
13|A.데이비스|Adam Davies|GK|68||1992-07-17
14|차우두리|Hamza Choudhury|DM|71|E|1997-10-01
15|탕강가|Japhet Tanganga|CB/RB|69|T|1999-03-31
16|펙|Sydie Peck|CM|69||2004-09-13
18|뱀퍼드|Patrick Bamford|ST|72|H|1993-09-05
20|아블래스터|Oliver Arblaster|CM|64||2004-01-08
22|섀클턴|Jamie Shackleton|RB|65||1999-10-08
23|노링턴데이비스|Rhys Norrington-Davies|LB|67||1999-04-22
26|J.밥티스트|Jamal Baptiste|CB|62||2003-11-11
27|세리키|Femi Seriki|RB|62||2003-04-28
28|리데발트|Jaïro Riedewald|DM|69||1996-09-09
32|T.캐넌|Tom Cannon|ST|71|H|2002-12-28
33|매캘럼|Sam McCallum|LB/LW|66||2000-09-02
36|T.캠벨|Tyrese Campbell|ST|71||1999-12-28
40|오네|Ryan Oné|ST/RW|62||2006-06-26`,
SOU: `1|램즈데일|Aaron Ramsdale|GK|77|L|1998-05-14
2|뢰르슬레우|Mads Roerslev|RB|73||1999-06-24
3|매닝|Ryan Manning|LB/CB|73||1996-06-14
4|J.스티븐스|Jack Stephens|CB|71||1994-01-27
5|슐로터베크|Keven Schlotterbeck|CB|74|D|1997-04-28
6|다운스|Flynn Downes|DM|75|E|1999-01-20
7|펠로스|Tom Fellows|RW|73|D|2003-07-25
8|워드프라우스|James Ward-Prowse|CM|77|VF|1994-11-01
9|라린|Cyle Larin|ST|73|P|1995-04-17
10|아자즈|Finn Azaz|AM/LW|76|PK|2000-09-07
11|에도지|Samuel Edozie|LW|72|P|2003-01-28
13|페레츠|Daniel Peretz|GK|71||2000-07-10
15|N.우드|Nathan Wood|CB|70||2002-05-31
16|얀더|Caspar Jander|CM|66||2003-03-22
18|무바마|Divin Mubama|ST|70||2004-10-25
19|도빈|Lewis Dobbin|LW/ST|70||2003-01-03
20|J.존스|James Jones|CM|63||1996-02-13
21|마쓰키|Kuryu Matsuki|AM|70|V|2003-04-30
22|브리|James Bree|RB|72||1997-12-11
23|웰링통|Welington|LB|71||2001-02-19
24|브래그|Cameron Bragg|CM|63||2005-04-10
25|D.트라오레|Daouda Traoré|CM/DM|63||2006-07-22
26|산다|Joachim Kayi Sanda|CB|66||2006-11-29
29|시엔자|Leo Scienza|LW|68||1998-09-13
31|G.롱|George Long|GK|69||1993-11-05
39|J.로빈슨|Jay Robinson|LW/RW|63||2007-03-15`,
STK: `1|요한손|Viktor Johansson|GK|78|L|1998-09-14
2|B.존슨|Ben Johnson|RB/RW|74|E|2000-01-24
3|A.크레스웰|Aaron Cresswell|LB|76||1989-12-15
4|탈로비에로우|Maksym Talovierov|CB|65||2000-06-28
5|윌멋|Ben Wilmot|CB/RB|74||1999-11-04
6|B.깁슨|Ben Gibson|CB/RB|73||1993-01-15
7|만후프|Million Manhoef|RW/LW|70|V|2002-01-03
8|맥글린|Jack McGlynn|CM/AM|72||2003-07-07
9|허스트|George Hirst|ST|74|SK|1999-02-15
10|데버니|Justin Devenny|AM/CM|73|PF|2003-10-11
12|S.갤러거|Sam Gallagher|ST|71|S|1995-09-15
13|필딩|Frank Fielding|GK|71||1988-04-04
14|수마레|Djibril Soumaré|DM/CM|67||2003-01-07
15|그레이엄|Luke Graham|CB/RB|63||2004-02-11
16|리고|Tomas Rigo|CM|72|P|2002-07-03
17|L.시세|Lamine Cissé|RW|70|V|2003-02-15
18|보제니크|Róbert Boženík|ST|73||1999-11-18
20|B.피어슨|Ben Pearson|CM|70|E|1995-01-04
21|배준호|Jun-ho Bae|AM|70||2003-08-21
22|차마데우|Junior Tchamadeu|RB|65||2003-12-22
23|보카|Eric-Junior Bocat|LB|70||1999-07-16
24|잉겔손|Svante Ingelsson|CM|68||1998-06-14
25|갤브레이스|Ethan Galbraith|CM|64||2001-05-11
28|라왈|Bosun Lawal|DM|65||2003-05-30
31|그리피스|Josh Griffiths|GK|68||2001-09-05
33|봄비노|Luca Bombino|LB|63||2006-07-10`,
SWA: `1|비구루|Lawrence Vigouroux|GK|72||1993-11-19
2|키|Josh Key|RB/RW|69|P|1999-11-19
3|타이먼|Josh Tymon|LB|73|V|1999-05-22
4|웰시|Stephen Welsh|CB/RB|69||2000-01-19
5|카방고|Ben Cabango|CB|75|D|2000-05-30
6|세일트|Jenson Seelt|CB|70|D|2003-05-23
7|호나우지|Ronald|RW|69||2001-06-14
8|에우스타키우|Stephen Eustaquio|CM/AM|78|LF|1996-12-21
9|R.스튜어트|Ross Stewart|ST|76|PK|1996-07-11
11|엄지성|Ji-sung Eom|LW/ST|69||2002-05-09
12|비포트니크|Zan Vipotnik|ST|70||2002-03-18
13|A.피셔|Andy Fisher|GK|70||1998-02-12
15|리사|Filip Lissah|CB|67||2004-12-08
16|프랑쿠|Gonçalo Franco|CM/AM|72|V|2000-11-17
17|예오|Moussa Yeo|RW/LW|66||2004-09-21
18|아이다|Adam Idah|ST|75||2001-02-11
19|몽가|Jeremy Monga|LW|68||2009-07-10
20|풀턴|Jay Fulton|CM|71|V|1994-04-01
23|파렌치|Tiago Parente|LB|62||2006-06-12
24|스타메니치|Marko Stamenic|CM|71|E|2002-02-19
25|비델|Melker Widell|CM|69|E|2002-04-19
29|저스트|Elijah Just|LW/RW|67||2000-05-01
31|E.와츠|Evan Watts|GK|70||2000-11-10
32|웨일스|Bobby Wales|ST|63||2005-06-23
39|J.오포쿠|Joseph Opoku|LW|65||2005-08-08
41|파먼|Paul Farman|GK|68||1989-11-02`,
WAT: `1|바흐만|Daniel Bachmann|GK|71||1994-07-09
2|O.트라오레|Omar Traoré|RB|69|E|1998-02-04
3|제무라|Jordan Zemura|LB|70|V|1999-11-14
4|케벤|Kévin Keben|CB|63||2004-01-26
5|S.쿨리발리|Soumaïla Coulibaly|CB/DM|69|H|2003-10-14
6|폴록|Mattie Pollock|CB/DM|65|H|2001-09-28
7|마아마|Othmane Maamma|RW/LW|61||2005-10-06
8|파예로|Martín Payero|CM|70||1998-09-11
9|보아두|Myron Boadu|ST|70|HK|2001-01-14
11|마비디디|Stephy Mavididi|LW|71|LF|1998-05-31
12|브라보|Iker Bravo|ST/RW|65|H|2005-01-13
13|라발리아|Federico Ravaglia|GK|67||1999-11-11
14|키프리아누|Hector Kyprianou|DM/CM|63||2001-05-27
15|클래리지|James Clarridge|CB|63||2004-05-08
16|카옘베|Edo Kayembe|CM|69||1998-06-03
18|키에룸고르|Luca Kjerrumgaard|ST|65||2003-02-09
19|바|Kwadwo Baah|LW|67|V|2003-01-27
20|보베|Edoardo Bove|CM/AM|68|V|2002-05-16
22|은가키아|Jeremy Ngakia|RB|66||2000-09-07
23|볼라|Marc Bola|LB/LW|67||1997-12-09
26|믈라치치|Branimir Mlacic|CB|60||2007-03-12
31|S.워커|Sam Walker|GK|65||1991-10-02
32|바타|Rocco Vata|ST/LW|64||2005-04-18
36|세메두|Vivaldo Semedo|ST/RW|61||2005-01-28
40|J.그리브스|Jack Grieves|ST|60||2004-12-05
41|A.매리엇|Alfie Marriott|GK|64||2004-03-26`,
WBA: `1|올리어리|Max O'Leary|GK|76||1996-10-10
2|툰데|Kareem Tunde|RB|70|P|2001-02-13
3|타운센드|Conor Townsend|LB|74||1993-03-04
4|G.캠벨|George Campbell|CB|71||2001-06-22
5|메팜|Chris Mepham|CB/DM|77|L|1997-11-05
6|N.필립스|Nat Phillips|CB/RB|74||1997-03-21
8|뮈레|Felix Horn Myhre|CM|75|PF|1999-03-04
9|헤게뵈|Aune Heggebø|ST|74|SK|2001-07-29
11|M.존스턴|Mikey Johnston|LW|71||1999-04-19
12|B.스튜어트|Barney Stewart|ST|65||2004-04-07
13|잉그럼|Matt Ingram|GK|74||1993-12-18
14|콜리어|Toby Collyer|DM|74|D|2004-01-03
15|B.페레이라|Brayann Pereira|CB|71||2003-05-21
16|몰럼비|Jayson Molumby|CM|74||1999-08-06
18|은징굴라|Rabby Nzingoula|DM|72|T|2005-11-25
20|I.프라이스|Isaac Price|CM/DM|73||2003-09-26
22|A.윌리엄스|Alex Williams|RB|68||2005-01-02
23|스타일스|Callum Styles|LB|73|E|2000-03-27
24|바니|Tammer Bany|CM/DM|70|P|2003-10-20
25|디밍|Cole Deeming|CM|64||2007-01-19
26|J.모하메드|Jamal Mohammed|CB|65||2006-03-02
27|가우베스|Nolan Galves|RB/CB|68||2003-07-23
28|O.디아키테|Ousmane Diakité|DM|70|E|2000-07-25
31|J.월리스|Joe Wallis|GK|66||2005-06-07
32|J.모건|Jimmy-Jay Morgan|ST|63||2006-01-21
38|휘트웰|Harry Whitwell|CM|64||2005-11-16`,
WRE: `1|A.패터슨|Anthony Patterson|GK|76||2000-05-10
2|카보레|Issa Kaboré|RB|70||2001-05-12
3|에코미에|Jacques Ekomie|LB|65||2003-08-19
4|바이너|Zak Vyner|CB|72||1997-05-14
5|워럴|Joe Worrall|CB|73|DL|1997-01-10
6|C.도일|Callum Doyle|CB|72|H|2003-10-03
7|롱먼|Ryan Longman|RW/ST|69||2000-11-06
8|L.오브라이언|Lewis O'Brien|CM|72||1998-10-14
9|K.무어|Kieffer Moore|ST|71|H|1992-08-08
10|오헤어|Callum O'Hare|AM|71|K|1998-05-01
11|브로드헤드|Nathan Broadhead|LW|72|VF|1998-04-05
12|카다마르테리|Bailey Cadamarteri|ST/LW|63||2005-05-09
13|D.워드|Danny Ward|GK|72||1993-06-22
14|돕슨|George Dobson|DM|67||1997-11-15
15|하이엄|Dominic Hyam|CB/DM|71|H|1995-12-20
16|화이트먼|Ben Whiteman|CM/AM|71|E|1996-06-17
18|S.스미스|Sam Smith|ST/RW|68||1998-03-08
20|래스본|Ollie Rathbone|CM/DM|69||1996-10-10
21|윈더스|Josh Windass|AM/CM|68||1994-01-09
22|임레이|Danny Imray|RB|62||2003-07-27
24|M.제임스|Matty James|CM|68||1991-07-22
26|클레워스|Max Cleworth|CB/RB|67||2002-08-09
27|A.제임스|Aaron James|RB|61||2005-06-30`,
WIM: `1|J.맥도널|Joe McDonnell|GK|62||1994-05-19
2|이아돔|Andy Yiadom|RB|62||1991-12-02
3|세던|Steve Seddon|LB|59|V|1997-12-25
4|오군데레|Isaac Ogundere|CB/RB|57|T|2002-11-06
5|D.스위니|Dan Sweeney|CB|60||1994-04-25
6|R.존슨|Ryan Johnson|CB|58||1996-10-02
7|틸리|James Tilley|RW/LW|59||1998-06-13
8|메이콕|Callum Maycock|CM|58||1997-12-23
9|코닉|Harry Cornick|ST|63|LK|1995-04-09
10|Z.넬슨|Zack Nelson|AM|58|V|2005-04-21
11|이폴리트|Myles Hippolyte|LW|59|PF|1994-11-09
12|M.스티븐스|Matty Stevens|ST|57|S|1998-02-12
13|N.비숍|Nathan Bishop|GK|59||1999-10-15
14|O.해리슨|Ollie Harrison|DM|49||2007-08-07
15|시먼즈|Freddie Simmonds|CB|49||2008-03-09
16|A.스미스|Alistair Smith|CM/AM|57||1999-05-19
18|스토클리|Jayden Stockley|ST|62||1993-09-15
19|M.브라운|Marcus Browne|LW|56||1997-12-18
20|매코이스플랫|Delano McCoy-Splatt|CM|56|V|2004-10-11
22|S.세세뇽|Steven Sessegnon|RB/RW|57||2000-05-18
29|사수|Aron Sasu|LW|51||2005-03-05
31|버식|Josef Bursik|GK|57||2000-07-12
32|D.리처즈|Dujuan Richards|ST/RW|50||2005-11-10
36|맥닐리|Donnell McNeilly|ST|50||2005-10-30`,
BNS: `1|레이븐힐|Rogan Ravenhill|GK|65||1999-04-16
3|라르케슈|Ziyad Larkeche|LB|66|P|2002-09-19
4|오리어던|Connor O'Riordan|CB|62|H|2003-10-19
5|셰퍼드|Jack Shepherd|CB|63||2001-06-24
6|코넬|Luca Connell|DM|67|T|2001-04-20
7|노슬린|Tyrese Noslin|RW|64|P|2002-09-11
8|맥기언|Cameron McGeehan|CM|66|PLF|1995-04-06
9|B.투레|Ben Hamed Touré|ST|63|SK|2003-08-21
11|C.테일러|Clayton Taylor|LW|63|P|2004-03-01
12|클리어리|Reyes Cleary|ST/RW|63|H|2004-04-13
13|슬리커|Cieran Slicker|GK|64||2002-09-15
14|P.켈리|Patrick Kelly|DM|63||2004-10-02
15|I.스미스|Isaac Smith|CB|60|H|2005-07-26
16|S.게일|Sam Gale|CB/DM|60|D|2004-10-01
18|커크|Makenzie Kirk|ST|63||2004-02-06
19|잘로|Fábio Jaló|LW/RW|59||2005-11-18
20|블랜드|Jonathan Bland|CM/DM|58||2005-10-24
23|젠트|Georgie Gent|LB/CB|64|E|2003-09-23
24|요가나탄|Vimal Yoganathan|CM|56||2006-01-13
29|레넌|Charlie Lennon|LW/RW|56||2006-04-09
31|플래벌|Kieren Flavell|GK|60||2003-09-21
32|A.리처즈|Amani Richards|ST/RW|58||2004-11-16`,
BPL: `1|피콕패럴|Bailey Peacock-Farrell|GK|62||1996-10-29
2|J.윌리엄스|Jordan Williams|RB|61|E|1999-10-22
3|쿨슨|Hayden Coulson|LB|60||1998-06-17
4|얼|Josh Earl|CB|63||1998-10-24
5|이히에크웨|Michael Ihiekwe|CB|64|H|1992-11-20
6|클라크슨|Leighton Clarkson|DM|64||2001-10-19
7|볼러|Josh Bowler|RW|63||1999-03-05
8|A.모건|Albie Morgan|CM|59|V|2000-02-02
9|J.예이츠|Jerry Yates|ST/RW|69|HLK|1996-11-10
10|허니먼|George Honeyman|AM/CM|65|VF|1994-09-08
11|해밀턴|CJ Hamilton|LW/ST|60|V|1995-03-23
12|N.에니스|Niall Ennis|ST|61|S|1999-05-20
14|J.브라운|Jordan Brown|DM|60|E|2001-06-21
15|호스폴|Fraser Horsfall|CB|62|D|1996-11-12
16|O.케이시|Oliver Casey|CB|60||2000-12-19
17|니스카넨|Ilmari Niskanen|RW|62|V|1997-10-27
18|D.찰스|Dion Charles|ST|65||1995-10-07
20|K.앤더슨|Karoy Anderson|CM/DM|58||2004-10-01
22|라이언스|Andy Lyons|RB|58||2000-08-02
23|애슈워스|Zac Ashworth|LB|55||2002-09-06
32|D.테일러|Dale Taylor|ST|61||2003-12-12
33|먼로|Finley Munroe|LB|53||2005-02-08
36|블록섬|Tom Bloxham|ST|60|H|2003-11-02
40|와이트|Billy Whaite|ST|53||2008-01-19`,
BFD: `1|매크래컨|Jon McCracken|GK|62||2000-05-24
2|오키프|Corey O'Keeffe|RB|65||1998-06-05
3|투레이|Ibou Touray|LB|65|E|1994-12-24
4|C.코널리|Callum Connolly|CB|65|D|1997-09-23
5|H.매슈스|Hayden Matthews|CB|66|H|2004-06-19
6|페닝턴|Matthew Pennington|CB|65||1994-10-06
7|뇌프빌|Josh Neufville|RW/ST|61||2001-03-22
8|A.필립스|Adam Phillips|CM/DM|65|E|1998-01-15
9|K.잭슨|Kayden Jackson|ST/RW|66|SLK|1994-02-22
10|N.파월|Nick Powell|AM|65|F|1994-03-23
11|T.라이트|Tyreik Wright|LW|57||2001-09-22
12|비즐리|Jake Beesley|ST|62|H|1996-12-02
13|Z.하디|Zac Hadi|GK|54||2006-02-13
15|M.길레스피|Macaulay Gillesphey|CB/DM|64|D|1995-11-24
16|사르체비치|Antoni Sarcevic|CM|63|P|1992-03-13
18|S.험프리스|Stephen Humphrys|ST|64||1997-09-15
20|포인턴|Bobby Pointon|CM/AM|59||2004-01-04
21|랩슬리|George Lapslie|AM|62|V|1997-09-05
24|H.카트라이트|Henry Cartwright|CM|59||2004-12-11
25|K.모건|Kieran Morgan|CM|59||2006-03-17
26|볼드윈|Aden Baldwin|CB|60|H|1997-06-10
32|스완|Will Swan|ST|59||2000-10-26
35|웰치|Reece Welch|CB|60|D|2003-09-19
45|프랫|George Pratt|CB|58||2003-09-17`,
BRM: `1|S.조지|Shamal George|GK|58||1998-01-06
2|N.패튼|Nathan Patten|RB|55||2004-05-12
3|J.멘디|Jacob Mendy|LB/LW|56||1996-12-27
4|K.그랜트|Kamarl Grant|CB/RB|56|T|2003-01-04
5|소운미|Omar Sowunmi|CB|59||1995-11-07
6|R.테일러|Richard Taylor|CB/RB|57||2000-10-02
8|사빌|George Saville|CM|64|VLF|1993-06-01
9|치크|Michael Cheek|ST/LW|61||1991-08-13
10|화이틀리|Corey Whitely|AM/LW|62|PK|1991-07-11
11|M.밀러|Mickel Miller|LW/ST|60|D|1995-12-02
12|아데보예조|Victor Adeboyejo|ST|59|S|1998-01-12
13|G.에번스|George Evans|GK|56||2005-05-16
16|B.톰프슨|Ben Thompson|CM|60||1995-10-03
18|카밤바|Nicke Kabamba|ST|60||1993-02-01
19|M.피녹|Mitch Pinnock|LW|59|V|1994-12-12
20|콘테|Kamil Conteh|CM|57|E|2002-12-26
24|D.우드먼|Deon Woodman|CM|56|E|2003-05-15
25|혼데르마르크|William Hondermarck|CM|55||2000-11-21
29|J.존스|Jodi Jones|LW|58||1997-10-22
30|아이필|Marcus Ifill|LW|52||2003-11-02
31|J.테일러|James Taylor|GK|51||2006-07-11
32|스테피엔이우메네|Alex Stepien-Iwumene|CM|51||2005-04-16
33|T.브레넌|Tobias Brenan|CM/AM|50||2006-07-16
38|매키어넌|JJ McKiernan|CM|55||2002-01-18
39|아처|Ethon Archer|LW|55||2002-08-28`,
BUA: `1|아다이|Corey Addai|GK|62||1997-10-10
2|로프트하우스|Kyran Lofthouse|RB|57|V|2000-09-15
3|아머|Jack Armer|LB|61||2001-04-16
4|시빅|Toby Sibbick|CB/DM|62|D|1999-05-23
5|틸트|Curtis Tilt|CB/RB|63|H|1991-08-04
6|G.에번스|George Evans|DM|64||1994-12-13
8|콜라|Will Collar|CM|64|VLF|1997-02-03
9|아돔|Kain Adom|ST|58|K|2002-02-11
10|C.비커스|Caylan Vickers|AM/LW|58||2004-12-22
11|R.호드리게스|Raphael Borges Rodrigues|LW|60|V|2003-09-11
12|M.데니스|Matthew Dennis|ST|56||2002-04-15
13|두데크|Kamil Dudek|GK|59||2005-10-10
15|J.루이스|Joe Lewis|CB|61|T|1999-09-20
16|C.웹스터|Charlie Webster|CM/DM|60|P|2004-01-31
18|오마호니|Mark O'Mahony|ST|58|P|2005-01-14
19|매슈스루이스|Millar Matthews-Lewis|LW/RW|59|P|2004-10-02
20|차우케|Kgaogelo Chauke|CM|58|E|2003-01-08
26|아루비|Kingsley Arubi|CB|58||2003-04-10
30|F.델랍|Finn Delap|CB/RB|52||2005-06-10
35|아라우주|Harvey Araujo|CB|56||2004-09-03
45|스라하|Jason Sraha|CB/DM|56||2002-11-19`,
CBU: `1|J.이스트우드|Jake Eastwood|GK|63||1996-10-03
2|L.베넷|Liam Bennett|RB|63||2001-11-30
4|K.와츠|Kell Watts|CB|62|T|1999-11-03
5|바우어|Patrick Bauer|CB/RB|66|H|1992-10-28
6|음판주|Pelly Ruddock Mpanzu|DM/CM|68|L|1994-03-22
7|B.나이트|Ben Knight|RW|59|V|2002-06-14
8|목슨|Owen Moxon|CM|64|VF|1998-01-17
9|아하드메|Gassan Ahadme|ST/RW|64|SK|2000-11-17
10|G.매코널|Glenn McConnell|AM/CM|56||2005-04-26
11|카이카이|Sullay Kaikai|LW|64|D|1995-08-26
12|스테드|Callum Stead|ST|62|H|1999-10-30
14|D.볼|Dominic Ball|DM/CM|65||1995-08-02
15|Z.브래드쇼|Zak Bradshaw|CB/RB|57||2003-09-22
16|호들|George Hoddle|CM|61|V|2004-05-20
18|레이버리|Shayne Lavery|ST/LW|63|P|1998-12-08
19|방구라윌리엄스|Rae'es Bangura-Williams|LW|61||2004-05-31
22|S.매클로플린|Shane McLoughlin|RB|63|V|1997-03-01
26|헤퍼넌|Cathal Heffernan|CB|56||2005-04-27
27|S.커티스|Sam Curtis|RB|58||2005-12-01
29|히스|Isaac Heath|LW|61|P|2004-10-28
32|로프트|Ryan Loft|ST|62||1997-09-14
35|C.페리|Callum Perry|CB|55||2005-10-05
36|아페레|Louis Appéré|ST|61|P|1999-03-26`,
DON: `1|심킨|Tommy Simkin|GK|58||2004-12-08
2|스테리|Jamie Sterry|RB/RW|61||1995-11-21
3|허즈번드|James Husband|LB|64|P|1994-01-03
4|맥그래스|Jay McGrath|CB|58||2003-04-15
5|M.피어슨|Matty Pearson|CB/DM|66|L|1993-08-03
6|N.번|Neill Byrne|CB/DM|60||1993-02-02
7|아델라쿤|Hakeeb Adelakun|RW/ST|60|DF|1996-06-11
8|I.허친슨|Isaac Hutchinson|CM|60||2000-04-10
9|메이|Alfie May|ST|64|K|1993-07-02
10|T.오라일리|Tommi O'Reilly|AM|56|D|2003-12-15
11|아인데|Leon Ayinde|LW/ST|57|V|2004-06-10
12|핸런|Brandon Hanlan|ST|60|H|1997-05-31
13|오럼|Jake Oram|GK|52||2006-08-22
14|브로드벤트|George Broadbent|DM|58||2000-09-30
15|그리핸|Seán Grehan|CB|55||2004-01-08
16|O.베일리|Owen Bailey|CM|59|P|1999-01-30
18|J.콜린스|James Collins|ST/LW|63||1990-12-01
20|클리프턴|Harry Clifton|CM/AM|59||1998-06-12
22|J.토머스|Jordan Thomas|RB/RW|58|P|2001-01-02
23|J.시니어|Jack Senior|LB|60|V|1997-01-13
24|고츠|Robbie Gotts|CM/AM|58|P|1999-11-09
27|닉슨|Tom Nixon|RB|57|E|2002-07-20
28|D.로빈슨|Darren Robinson|DM|53||2004-12-29
32|오코롱쿼|Francis Okoronkwo|ST/LW|55||2004-09-18`,
HUD: `1|M.영|Matthew Young|GK|61||2006-11-24
2|구치|Lynden Gooch|RB|69|P|1995-12-24
3|로언|Sean Roughan|LB/CB|66|P|2003-03-14
4|C.험프리스|Cameron Humphreys|CB|67||1998-08-22
5|M.월리스|Murray Wallace|CB|70|DL|1993-01-10
6|왓모|Jack Whatmough|CB|70|D|1996-08-19
7|페르난드스|Derensili Sanches Fernandes|RW|65||2001-05-28
8|레드슨|Ryan Ledson|CM|69|EF|1997-08-19
9|A.플레처|Ashley Fletcher|ST/RW|66||1995-10-02
10|하니스|Marcus Harness|AM|69|PK|1996-02-24
11|스웨이|Jay Sway|LW|62||2003-06-15
12|J.테일러|Joe Taylor|ST|63||2002-11-18
13|헐|Francis Hurl|GK|57||2005-09-30
14|A.콜린스|Archie Collins|DM|66||1999-08-31
15|발커|Radinio Balker|CB/RB|66|T|1998-09-03
16|카수무|David Kasumu|CM|67||1999-10-05
18|라둘로비치|Bojan Radulović|ST|66|P|1999-12-29
19|바시르|Sahil Bashir|LW|57||2006-01-26
20|브라이얼리|Ethan Brierley|CM/AM|61||2003-11-23
22|뭄바|Bali Mumba|RB|69|E|2001-10-08
26|보왓|Ibane Bowat|CB|64||2002-09-15
27|쇠렌센|Lasse Sørensen|RB/RW|65||1999-10-21
28|보스트|Daniel Vost|DM|57||2006-04-17
30|브론크호르스트|Ilias Bronkhorst|RB|64|V|1997-05-15
35|J.로|Joe Low|CB/DM|61||2002-02-20`,
LEI: `1|A.매카시|Alex McCarthy|GK|68||1989-12-03
2|W.쿨리발리|Woyo Coulibaly|RB|66|E|1999-05-26
3|L.토머스|Luke Thomas|LB|67|V|2001-06-10
4|오콜리|Caleb Okoli|CB|68|T|2001-07-13
5|파스|Wout Faes|CB|70|DL|1998-04-03
6|런드스트럼|John Lundstram|DM/CM|69||1994-02-18
7|더코도바리드|Bobby De Cordova-Reid|RW|68|DF|1993-02-02
8|M.골딩|Michael Golding|CM|64|P|2006-05-23
9|채플린|Conor Chaplin|ST/RW|69|K|1997-02-16
10|K.도일|Kamari Doyle|AM|61||2005-08-01
11|T.왓슨|Tom Watson|LW|66|D|2006-04-08
12|L.컬런|Liam Cullen|ST/LW|67||1999-04-23
13|스톨라르치크|Jakub Stolarczyk|GK|63||2000-12-19
14|브레이브룩|Sammy Braybrooke|DM/CM|63||2004-03-12
15|수터|Harry Souttar|CB|68||1998-10-22
16|오호라|Warren O'Hora|CB/DM|64||1999-04-19
17|W.번스|Wes Burns|RW|68||1994-11-23
18|리스|Emil Riis|ST/RW|68|S|1998-06-24
21|W.알베스|Will Alves|AM|61||2005-05-04
22|J.조지프|Jayden Joseph|RB|59||2005-12-08
23|맥팔레인|Christian McFarlane|LB|63|E|2007-01-25
26|B.넬슨|Ben Nelson|CB|63||2004-03-18
30|L.브리그스|Logan Briggs|AM|59||2005-12-06
32|브리스트리치|Admir Bristric|ST|63||2003-04-28
33|M.알리|Mirsad Ali|LB/CB|58||2006-02-10`,
LEY: `1|백스터|Nathan Baxter|GK|62||1998-11-08
2|길크리스트|Alfie Gilchrist|RB|69|P|2003-11-28
3|J.모리스|James Morris|LB/LW|61|E|2001-11-23
4|에드먼즈그린|Rarmani Edmonds-Green|CB|60||1999-01-14
5|올로우|Joseph Olowu|CB/DM|61|H|1999-11-27
6|헤이든|Isaac Hayden|DM/CM|66|DL|1995-03-22
7|스프링잇|Tony Springett|RW|61|D|2002-09-22
8|엘미주니|Idris El Mizouni|CM|63|VF|2000-09-26
9|A.코널리|Aaron Connolly|ST/RW|66|K|2000-01-28
10|길버트|Alex Gilbert|AM|61|P|2001-12-28
11|오닐|Ollie O'Neill|LW|61|P|2003-01-08
12|카비아|Jaze Kabia|ST/LW|60|S|2000-08-07
13|N.필립스|Noah Phillips|GK|60||2004-12-07
14|M.크레이그|Michael Craig|DM/CM|61|T|2003-04-16
15|포러스터|Will Forrester|CB/DM|60|D|2001-06-29
16|웰런스|Charlie Wellens|CM|58||2002-12-05
18|스칼릿|Dane Scarlett|ST/LW|64||2004-03-24
19|아치볼드|Theo Archibald|LW|60|D|1998-03-05
20|Z.오비에로|Zech Obiero|CM|53||2005-01-18
21|D.미첼|Demetri Mitchell|AM|60|P|1997-01-11
22|클레어|Sean Clare|RB/RW|62||1996-09-18
26|치네두|Phillip Chinedu|CB|57||2006-10-05
27|F.스티븐스|Fin Stevens|RB|61|V|2003-04-10
29|도브라|Armando Dobra|LW/RW|59||2001-04-14
39|아캄리치|Yusuf Akhamrich|LW/ST|53||2005-09-05`,
LUT: `1|셰이|James Shea|GK|67||1991-06-16
2|애슈비|Harrison Ashby|RB|65|V|2001-11-14
3|J.존슨|Joe Johnson|LB|58||2006-02-21
4|네이스미스|Kal Naismith|CB/RB|65||1992-02-18
5|멩기|Teden Mengi|CB|68||2002-04-30
6|M.안데르센|Mads Andersen|CB/RB|68|HL|1997-12-27
7|I.존스|Isaiah Jones|RW|69|PF|1999-06-26
8|J.클라크|Jordan Clark|CM|68|V|1993-09-22
9|웰스|Nahki Wells|ST|67|K|1990-06-01
10|K.파머|Kasey Palmer|AM|65|D|1996-11-09
12|마셜|Callum Marshall|ST/LW|65|H|2004-11-28
13|킬리|Josh Keeley|GK|61||2003-05-17
14|오도핀|Hakeem Odoffin|DM/CM|64|D|1998-04-13
15|G.존스턴|George Johnston|CB/RB|64||1998-09-01
16|S.밥티스트|Shandon Baptiste|CM|67||1998-04-08
17|S.모리스|Shayden Morris|RW|64|V|2002-03-30
18|D.콜|Devante Cole|ST/LW|66|P|1995-05-10
20|L.월시|Liam Walsh|CM/DM|63||1997-09-15
24|고어|Daniel Gore|CM|63||2004-09-26
26|산달|Sverre Sandal|CB|59||2002-08-14
27|멘델이도우|Tudor Mendel-Idowu|RW/LW|57||2005-01-15
30|J.그보데|Joseph Gbodé|ST/RW|56||2005-04-08
32|돈리|Jamie Donley|ST|63||2005-01-03
36|T.와딩엄|Thomas Waddingham|ST|58||2005-04-05
40|코두아|Gideon Kodua|ST|57||2004-10-02`,
MNS: `1|L.로버츠|Liam Roberts|GK|65||1994-11-21
2|바워리|Jordan Bowery|RB|62|E|1991-07-02
3|S.매클로플린|Stephen McLaughlin|LB|62||1990-06-14
4|R.스위니|Ryan Sweeney|CB/RB|61||1997-04-15
5|오실라자|Adedeji Oshilaja|CB/DM|63|H|1993-03-02
6|카길|Baily Cargill|CB|61|D|1995-07-05
8|J.러셀|Jon Russell|CM|62|EF|2000-10-09
9|M.스미스|Michael Smith|ST|66|LK|1991-10-17
10|매리스|George Maris|AM/LW|60|V|1996-03-06
12|맥골드릭|David McGoldrick|ST|64|P|1987-11-29
13|A.누녜스|Anthony Núñez|GK|52||2005-10-14
15|블레이크트레이시|Frazer Blake-Tracy|CB|58||1995-09-10
16|L.리드|Louis Reed|CM|60||1997-07-25
18|T.로버츠|Tyler Roberts|ST/RW|66|S|1999-01-12
20|L.톰프슨|Liam Thompson|CM|59|P|2002-04-29
22|노일|Kyle Knoyle|RB|59||1996-09-24
23|도지슨|Owen Dodgson|LB|56||2003-03-19
24|헨드리|Regan Hendry|CM/AM|59|P|1998-01-21
25|모라이아웰시|Nathan Moriah-Welsh|CM|56||2002-03-18
26|O.테일러|Ollie Taylor|CB|53||2005-03-10
27|E.휴잇|Elliott Hewitt|RB|58|P|1994-05-30
30|볼턴|Luke Bolton|RB/RW|58||1999-10-07
32|에이킨스|Lucas Akins|ST|62|H|1989-02-25
36|오츠|Rhys Oates|ST/RW|58||1994-12-04
40|굿먼|Jack Goodman|ST/RW|52||2005-03-21`,
MKD: `1|맥길리브레이|Craig MacGillivray|GK|62||1993-01-12
2|G.존스|Gethin Jones|RB|60||1995-10-13
3|브라몰|Cohen Bramall|LB/LW|61||1996-04-02
4|엑피테타|Marvin Ekpiteta|CB|63||1995-08-26
5|C.넬슨|Curtis Nelson|CB/DM|65|D|1993-05-21
6|윈틀|Ryan Wintle|DM|67|L|1997-06-13
7|멘데스레잉|Nathaniel Méndez-Laing|RW/ST|64|F|1992-04-15
8|와일스|Ben Wiles|CM|64|P|1999-04-17
9|C.패터슨|Callum Paterson|ST|63|K|1994-10-13
10|길비|Alex Gilbey|AM|61||1994-12-09
11|실베라|Sam Silvera|LW|60|D|2000-10-25
12|놈베|Sam Nombe|ST|61|H|1998-10-22
13|W.데니스|Will Dennis|GK|58||2000-07-10
14|발라세르|Dan Barlaser|DM/CM|66|E|1997-01-18
15|구드|Charlie Goode|CB/RB|59|H|1995-08-03
16|J.샌더스|Jack Sanders|CB|57||1999-03-18
18|A.콜린스|Aaron Collins|ST|63|S|1997-05-27
20|마테테|Jay Matete|CM/AM|57||2001-02-11
21|크롤리|Dan Crowley|AM|60|D|1997-08-03
22|바넷|Ryan Barnett|RB/RW|60|V|1999-09-23
26|E.캠벨|Elijah Campbell|CB/RB|56||2004-08-02
31|S.스테이시|Sebastian Stacey|GK|53||2006-05-19
32|헵번머피|Rushian Hepburn-Murphy|ST/RW|59|S|1998-08-28
35|월러|Charlie Waller|CB|53||2005-03-11
45|트립|Callum Tripp|CB/DM|53||2006-08-28`,
NOT: `1|벨쇼|James Belshaw|GK|67|L|1990-10-12
2|기번스|James Gibbons|RB|60||1998-03-16
3|롱겔로|Rosaire Longelo|LB/CB|60||1999-10-20
4|은들로부|Lindokuhle Ndlovu|CB|60|D|2000-03-12
5|맥도널드|Rod McDonald|CB|62|D|1992-04-11
6|베도|Jacob Bedeau|CB/DM|62|H|1999-12-24
7|C.로버츠|Callum Roberts|RW/ST|60||1997-04-14
8|M.파머|Matt Palmer|CM/AM|62|PF|1995-02-27
9|아쿠아|Emile Acquah|ST|59|P|2000-07-08
10|O.쿠퍼|Oliver Cooper|AM/CM|68|DK|1999-12-14
11|쿠히아르|Maz Kouhyar|LW/ST|61|P|1997-09-30
12|D.카누|Daniel Kanu|ST|59|H|2004-11-14
14|D.캠벨|Dean Campbell|DM|60|T|2001-03-19
15|마카리|Lewis Macari|CB|60|H|2002-02-08
16|M.샌더스|Max Sanders|CM|61|P|1999-01-04
18|J.에번스|Jack Evans|DM/CM|60||2000-08-10
19|차룰라|Nick Tsaroulla|LW|61|V|1999-03-29
20|립시우크|Darius Lipsiuc|CM/DM|52||2005-09-16
21|무스타파|Hindolo Mustapha|AM|52||2006-07-29
23|새뮤얼스스미스|Ishé Samuels-Smith|LB/CB|57|P|2006-06-05
26|베이커|Matthew Baker|CB|59|H|2003-02-06
28|S.로버트슨|Scott Robertson|DM|58|E|2001-07-27
29|C.그랜트|Conor Grant|LW|60|V|2001-07-23
32|L.스미스|Luka Smyth|ST|52||2004-02-25
35|네스|Lucas Ness|CB/RB|55||2002-02-07`,
OXF: `1|S.이스트우드|Simon Eastwood|GK|70|L|1989-06-26
2|B.스펜서|Brodie Spencer|RB|65|E|2004-05-06
3|G.리|Greg Leigh|LB|64||1994-09-30
4|J.골딩|James Golding|CB|57||2004-08-10
5|헬리크|Michal Helik|CB|68|H|1995-09-09
6|C.브라운|Ciaron Brown|CB/RB|66||1998-01-14
7|구드럼|Tyler Goodrham|RW|67||2003-08-07
8|시블리|Louie Sibley|CM|66||2001-09-13
9|M.해리스|Mark Harris|ST/RW|66|K|1998-12-29
11|뎀벨레|Siriki Dembélé|LW|69|PF|1996-09-07
12|엘리엇휠러|Aidan Elliott-Wheeler|ST/RW|57||2006-08-31
13|커밍|Jamie Cumming|GK|64||1999-09-04
14|J.맥도널|Jamie McDonnell|DM|61||2004-02-16
16|브래너건|Cameron Brannagan|CM|65||1996-05-09
17|전진우|Jin-woo Jeon|RW|64|D|1999-09-09
18|오돈코|Gatlin O'Donkor|ST|61||2004-10-14
19|에마쿠|Aidomo Emakhu|LW/RW|64||2003-10-26
20|K.앤드루스|Kai Andrews|CM|59||2006-08-06
22|키오소|Peter Kioso|RB|65|V|1999-08-15
23|커리|Jack Currie|LB/CB|64|E|2001-12-16
24|무어하우스|Jack Moorhouse|CM/AM|56||2005-11-29
27|S.롱|Sam Long|RB/CB|63||1995-01-16
29|로스컨|Ruben Roosken|LW|63|D|2000-03-02
31|M.매리엇|Monty Marriott|GK|57||2006-04-28
37|L.린치|Luka Lynch|RW|56||2007-01-11`,
PET: `1|A.배스|Alex Bass|GK|64||1998-04-01
2|C.존스턴|Carl Johnston|RB/RW|59||2002-05-29
3|아데비시|Rio Adebisi|LB|61||2000-09-27
4|오카그부에|David Okagbue|CB/DM|59|H|2004-02-04
5|T.오코너|Thomas O'Connor|CB/DM|64|T|1999-04-21
6|S.휴스|Sam Hughes|CB/DM|63|H|1997-04-15
7|프리스|Declan Frith|RW|62||2002-05-16
8|L.켈리|Liam Kelly|CM|64|PLF|1995-11-22
9|H.레너드|Harry Leonard|ST|64|PK|2003-09-12
10|콘클라크|Chris Conn-Clarke|AM|61|V|2001-11-22
11|O.에드워즈|Owura Edwards|LW|59|V|2001-04-10
13|B.스미스|Bastian Smith|GK|54||2005-10-23
15|피니|Josh Feeney|CB/DM|59|H|2005-05-06
16|가빗|Matthew Garbett|CM/AM|62|P|2002-04-13
18|D.카마라|David Kamara|ST|52||2006-01-04
19|E.윌리엄스|Ethan Williams|LW|53||2005-11-14
20|B.우즈|Ben Woods|CM|59||2002-09-27
21|H.존스|Harrison Jones|AM|59|D|2004-12-25
22|도넬리|James Dornelly|RB/RW|57||2005-04-14
23|E.위어|Evan Weir|LB|59||2002-04-13
24|브레이디|Donay Obrien Brady|CM|58||2004-01-15
25|켈라|Brandon Khela|CM/DM|57|E|2005-01-19
26|G.네빗|George Nevett|CB|57||2006-02-14
33|H.밀스|Harley Mills|LB/CB|54||2005-11-03
38|J.앤드루스|Joe Andrews|CM/DM|52||2006-02-14`,
PLY: `1|M.쿠퍼|Murphy Cooper|GK|62||2001-12-27
2|J.에드워즈|Joe Edwards|RB/RW|67||1990-10-31
3|J.매켄지|Jack MacKenzie|LB|67|V|2000-04-07
4|로스|Mathias Ross|CB/RB|64|D|2001-01-15
5|플레게수엘로|Julio Pleguezuelo|CB|68|L|1997-01-26
6|하딩|Wes Harding|CB|67||1996-10-20
7|아메치|Xavier Amaechi|RW/LW|64|VF|2001-01-05
8|C.로버츠|Caleb Roberts|CM/AM|58||2005-10-24
9|W.에번스|Will Evans|ST|64||1997-07-01
10|바이두|Michael Baidoo|AM|69|DK|1999-05-14
11|R.커티스|Ronan Curtis|LW/ST|63||1996-03-29
12|페플|Aribim Pepple|ST|59||2002-12-25
13|스토러|James Storer|GK|61||2004-10-04
14|배킨슨|Tyreeq Bakinson|DM|63||1998-10-10
15|A.미첼|Alex Mitchell|CB|64|T|2001-10-07
16|하트리지|Alex Hartridge|CB/RB|63|D|1999-03-09
18|M.보아텡|Malachi Boateng|DM/CM|63|T|2002-07-05
19|이사카|Freddie Issaka|LW|58||2006-07-28
21|C.와츠|Caleb Watts|AM|60||2002-01-16
22|소리놀라|Matthew Sorinola|RB|65||2001-02-19
28|H.화이트|Harvey White|DM|62|D|2001-09-19
29|핀|Tegan Finn|LW|55||2008-03-17
30|이브라힘|Bradley Ibrahim|DM|62|E|2004-10-21
32|오세니|Owen Oseni|ST|59||2003-05-07`,
REA: `1|J.페레이라|Joel Pereira|GK|65||1996-06-28
3|H.로버츠|Haydon Roberts|LB|64|E|2002-05-10
4|고드윈말리페|Udoka Godwin-Malife|CB|63||2000-05-09
5|J.나이트|Josh Knight|CB|67|T|1997-09-07
6|프레이저|Liam Fraser|DM/CM|66|T|1998-02-13
7|레인|Paddy Lane|RW/ST|63||2001-02-18
8|윙|Lewis Wing|CM|67|F|1995-06-23
9|J.브라운|Jacob Brown|ST/RW|69|HLK|1998-04-10
10|어시|George Earthy|AM|66|D|2004-09-05
11|R.윌리엄스|Randell Williams|LW/ST|62||1996-12-30
12|J.리드|Jamie Reid|ST|65|S|1994-07-15
14|S.스펜서|Shay Spencer|DM|55||2003-11-09
15|매스터슨|Conor Masterson|CB/RB|62|H|1998-09-08
16|리놈호타|Andy Rinomhota|CM/DM|66|V|1997-04-21
18|J.매리엇|Jack Marriott|ST|68|H|1994-09-09
19|K.리즈비|Kyrece Lisbie|LW/ST|60||2003-11-24
20|새비지|Charlie Savage|CM|64||2003-05-02
21|키에레와|Daniel Kyerewaa|AM|62||2001-10-05
26|P.오코너|Paudie O'Connor|CB/DM|62|H|1997-07-14
30|스토크스|Josh Stokes|AM/CM|61||2004-04-29
31|A.카누|Abraham Kanu|CB/RB|55||2005-09-10
32|R.에번스|Reece Evans|ST|55||2005-09-25
35|도싯|Jeriel Dorsett|CB|61||2002-05-04
36|S.패튼|Sean Patton|ST|55||2006-07-25
45|B.워드|Benn Ward|CB|57||2003-10-31`,
SHW: `1|럼리|Joe Lumley|GK|62||1995-02-15
2|L.파머|Liam Palmer|RB|64|V|1991-09-19
3|M.로|Max Lowe|LB|66|PL|1997-05-11
4|버나드|Dishon Bernard|CB|64|H|2000-10-14
5|L.쿠퍼|Liam Cooper|CB|65||1991-08-30
6|B.미첼|Billy Mitchell|DM|65|E|2001-04-07
8|배넌|Barry Bannan|CM|65|PF|1989-12-01
9|J.로|Jamal Lowe|ST|65|K|1994-07-21
10|킬러던|Davis Keillor-Dunn|AM/CM|63||1997-11-02
11|배리|Louie Barry|LW/ST|64|D|2003-06-21
12|버스토|Mason Burstow|ST/LW|64|H|2003-08-04
13|메이너드브루어|Ashley Maynard-Brewer|GK|61||1999-06-25
15|산투스|Ricardo Santos|CB|63||1995-06-18
16|슬래터리|Callum Slattery|CM/DM|61|E|1999-02-08
18|알하마디|Ali Al-Hamadi|ST|64|P|2002-03-01
19|리옹골라|Jordi Liongola|LW|61|D|2000-05-17
20|푸시레|Sean Fusire|CM|54||2005-05-31
21|헤스키|Jaden Heskey|AM|54||2005-12-17
22|발레리|Yan Valery|RB/CB|63||1999-02-22
23|O.스칼스|Oliver Scarles|LB|65||2005-12-12
26|스빙컬스|Sil Swinkels|CB|57||2004-01-06
31|J.필립스|Jack Phillips|GK|54||2005-10-15
32|H.그레이|Harry Gray|ST/RW|55||2008-10-08
35|오테그바요|Gabriel Otegbayo|CB/RB|56||2005-02-11
36|J.베일리스|Joshua Bayliss|ST|54||2005-12-22`,
STE: `1|바든|Daniel Barden|GK|61||2001-01-02
2|제임스와일딘|Luther James-Wildin|RB/RW|62||1997-12-03
3|얼리|Saxon Earley|LB/CB|58|V|2002-10-11
4|K.케이시|Kaelan Casey|CB|62||2004-10-28
5|피어자니|Carl Piergianni|CB/DM|65||1992-05-03
6|호턴|Jordan Houghton|DM|66|L|1995-11-05
8|L.톰프슨|Louis Thompson|CM|63||1994-12-19
9|머게니스|Josh Magennis|ST/RW|64|K|1990-08-15
10|C.캠벨|Chem Campbell|AM|62|D|2002-12-30
11|J.로버츠|Jordan Roberts|LW|63|PF|1994-01-05
12|멜런|Michael Mellon|ST|58|H|2003-12-05
13|세트퍼드|Tommy Setford|GK|58||2006-03-13
14|T.테일러|Terry Taylor|DM/CM|59||2001-06-29
15|밴쿠턴|Terence Vancooten|CB|61|T|1997-12-29
16|프리스톤|Lewis Freestone|CB|59|D|1999-10-26
18|D.필립스|Daniel Phillips|DM/CM|59||2001-01-18
19|P.패터슨|Phoenix Patterson|LW|60||2000-09-01
20|J.나이트|Joe Knight|CM|53||2005-09-21
21|켐프|Dan Kemp|AM|61||1999-01-11
22|N.패튼|Nathan Patten|RB|58|E|2004-05-12
29|브로조|Ben Broggio|LW|52||2007-01-29
32|O.샌더슨|Oliver Sanderson|ST/LW|57||2003-12-30`,
STP: `1|애슈비해먼드|Luca Ashby-Hammond|GK|63||2001-03-25
2|데이크러스코글리|Josh Dacres-Cogley|RB|68||1996-03-12
3|에던|Tayo Edun|LB|64|V|1998-05-14
4|K.고든|Kyron Gordon|CB|62||2002-05-24
5|오코널|Eoghan O'Connell|CB|68||1995-08-13
6|파이|Ethan Pye|CB|64|T|2003-01-27
7|글로버|Ryan Glover|RW/ST|62||2000-11-09
8|오즈번|Ben Osborn|CM/DM|70|ELF|1994-08-05
9|우턴|Kyle Wootton|ST|67|PK|1996-10-11
10|H.우드|Harry Wood|AM|61||2002-08-02
11|다이아몬드|Jack Diamond|LW|64||2000-01-12
12|망드롱|Mikael Mandron|ST|66|P|1994-10-11
13|왓머프|Oliver Whatmuff|GK|61||2007-11-06
15|윌슨브라운|Tom Wilson-Brown|CB/RB|62||2004-10-05
16|노우드|Oliver Norwood|CM|69|E|1991-04-12
18|시디베|Adama Sidibeh|ST/LW|66|H|1998-06-25
19|E.에니스|Ethan Ennis|LW|61||2004-11-19
20|캠프스|Callum Camps|CM|66||1995-11-30
22|아디군|Jason Adigun|RB/RW|63|P|2003-09-15
24|베이트|Lewis Bate|CM|66|P|2002-10-28
25|피오리니|Lewis Fiorini|CM/AM|66|E|2002-05-17
26|조브|Mamadou Jobe|CB|59||2003-03-02
31|고스펠에제|Goodness Gospel-Eze|GK|56||2008-05-06
38|애슬스|Joe Astles|CM|62||2004-06-02`,
WIG: `1|휘트워스|Joe Whitworth|GK|61||2004-02-29
2|배럿|Connor Barrett|RB|60|E|2002-07-10
3|M.폭스|Morgan Fox|LB|66|EL|1993-09-21
4|칠로코아멀런|Jeremiah Chilokoa-Mullen|CB/DM|57||2004-06-17
5|F.번스|Finley Burns|CB/DM|63||2003-06-17
6|캐러거|James Carragher|CB|60||2002-11-11
7|맥매너먼|Callum McManaman|RW/ST|64|P|1991-04-25
8|파워|Max Power|CM|64|VF|1993-07-27
9|세이디|Christian Saydee|ST|61||2002-05-10
10|L.해리스|Luke Harris|AM|62|K|2005-03-04
11|머리|Fraser Murray|LW/RW|62||1999-05-07
13|J.테일러|James Taylor|GK|56||2006-07-11
14|C.그레이|Charlie Gray|DM|54||2006-02-22
16|J.위어|Jensen Weir|CM|61||2002-01-31
17|S.퍼킨스|Sonny Perkins|RW|63||2004-02-10
18|A.해리스|Archie Harris|ST/LW|60||2004-03-18
19|코스텔로|Dara Costelloe|LW|62|D|2002-12-11
20|트레빗|Ryan Trevitt|CM|61|E|2003-03-12
21|세|Chris Sze|AM/LW|59||2003-12-09
23|멜리시|Jon Mellish|LB|62|V|1997-09-19
24|R.월시|Reggie Walsh|CM/AM|53||2008-10-20
27|히긴스|Akeel Higgins|RW|56||2005-07-24
33|K.밀러|Kmarni Miller|LB|55||2005-11-09`,
WYC: `1|해저드|Conor Hazard|GK|62||1998-03-05
2|그리머|Jack Grimmer|RB|64|E|1994-01-25
3|하비|Daniel Harvie|LB|62|E|1998-07-14
4|D.케이시|Dan Casey|CB|62|T|1997-10-29
5|S.쿡|Steve Cook|CB|67|DL|1991-04-19
6|하겔스키에르|Anders Hagelskjær|CB|64|T|1997-02-16
7|오니에딘마|Fred Onyedinma|RW|61||1996-11-24
8|몰리|Aaron Morley|CM|64|F|2000-02-27
9|우드로|Cauley Woodrow|ST|66|K|1994-12-02
10|E.헨더슨|Ewan Henderson|AM/CM|62|P|2000-03-27
11|머더실|Malik Mothersille|LW/RW|59|V|2003-10-23
12|웨어럼|Jayden Wareham|ST|57||2003-05-13
13|와일드스미스|Joe Wildsmith|GK|62||1995-12-28
15|C.테일러|Connor Taylor|CB|62||2001-10-25
16|레이히|Luke Leahy|CM|64|E|1992-11-19
17|S.토머스|Silko Thomas|RW|57||2004-06-25
18|테즈겔|Emre Tezgel|ST|59||2005-09-19
20|스코언|Josh Scowen|CM|63|E|1993-03-28
21|키티르나|Armando Quitirna|AM|60|D|2000-04-25
22|파커|Sam Parker|RB/RW|54||2006-07-07
24|보이드먼스|Caolan Boyd-Munce|CM|60|E|2000-01-26
30|멀린스|Jamie Mullins|AM|58||2004-09-29`,
ACC: `1|몰든|Louie Moulden|GK|55||2002-01-06
2|러브|Donald Love|RB|60||1994-12-02
3|투톤다|David Tutonda|LB/CB|58||1995-10-11
4|D.매슈스|Devon Matthews|CB/DM|55||2000-01-04
5|로슨|Farrend Rawson|CB/DM|59||1996-07-11
6|S.코널리|Seamus Conneely|DM|62||1988-07-09
7|웨일리|Shaun Whalley|RW/LW|63|LF|1987-08-07
8|C.그랜트|Conor Grant|CM|58|V|1995-04-18
9|스톡턴|Cole Stockton|ST/RW|60|K|1994-03-13
10|A.헨더슨|Alex Henderson|AM|53||2004-09-25
12|무니|Kelsey Mooney|ST|56|S|1999-02-05
13|로저슨|James Rogerson|GK|49||2006-11-20
14|L.코일|Liam Coyle|DM|56|E|1999-12-06
15|J.앤더슨|Joe Anderson|CB/RB|55|T|2001-02-06
16|몰스|Stefan Mols|CM|56||1999-01-31
17|T.월턴|Tyler Walton|RW/LW|56||1998-09-23
18|C.브라운|Charlie Brown|ST|56||1999-09-23
20|볼런드|Aidan Borland|CM|48||2007-04-25
22|C.오브라이언|Connor O'Brien|RB|56|E|2004-07-12
23|워런|Charlie Warren|LB/LW|54|V|2004-01-15
26|T.무어|Tom Moore|CB|54||2002-06-01
27|케이츠비|Joel Catesby|RW|48||2006-11-28
32|J.우즈|Josh Woods|ST|55|H|2000-07-05
35|J.스미스|Josh Smith|CB|49||2005-09-17
36|케이턴|Charlie Caton|ST/RW|52||2002-11-25`,
BNT: `1|M.콕스|Matthew Cox|GK|64||2003-05-02
2|K.스미스|Kane Smith|RB|60|P|1996-06-07
3|켄록|Myles Kenlock|LB|60|P|1996-11-26
4|콜린지|Danny Collinge|CB|60||1998-04-09
5|W.라이트|Will Wright|CB|62|H|1997-06-12
6|콤리|Brandon Comley|DM|61||1995-11-18
7|I.카누|Idris Kanu|RW|59||1999-12-05
8|리브스|Jake Reeves|CM|64|LF|1993-05-30
9|치망가|Kabongo Tshimanga|ST|61|PK|1997-07-22
11|놀스|Tom Knowles|LW|60|P|1998-09-27
12|J.제임스|Jack James|ST|53||2005-12-02
15|N.타바레스|Nikola Tavares|CB|58||1999-01-17
16|오포보르|Nnamdi Ofoborh|CM/DM|61||1999-11-07
18|노엘윌리엄스|Isiah Noel-Williams|ST/RW|57|P|2004-09-20
20|레이킨|Charlie Lakin|CM|60||1999-05-08
23|M.윌리엄스|Mike Williams|LB/LW|56|P|2002-11-05
24|매스켈|Jack Maskell|CM/AM|57|E|2004-08-08
25|O.갤러거|Oisín Gallagher|CM/AM|55||2004-12-02
26|리왈라|Aaron Liwala|CB/RB|57|D|2004-02-10
35|A.시니어|Adam Senior|CB|57|D|2002-01-20
45|C.파쿼|Craig Farquhar|CB/RB|56||2003-05-21`,
BRR: `1|B.영|Brad Young|GK|56||2002-05-05
2|T.제임스|Tom James|RB|64|VL|1996-04-15
3|퍼링턴|Ben Purrington|LB/CB|60|E|1996-05-20
4|C.켈리|Ciaran Kelly|CB|58|H|1998-07-04
5|몰라|Clinton Mola|CB|58|H|2001-03-15
6|스몰우드|Richard Smallwood|DM|62|T|1990-12-29
7|포드|Shaqai Forde|RW|56||2004-05-05
8|더해빌런드|Ryan De Havilland|CM|57|P|2001-06-15
9|E.해리슨|Ellis Harrison|ST/LW|60||1994-01-29
10|에이치슨|Jack Aitchison|AM|60|DK|2000-03-05
11|캄와|Bobby Kamwa|LW/RW|55|P|2000-03-18
12|레익스|Mees Rijks|ST|59||2003-03-08
15|하보틀|Riley Harbottle|CB|57|T|2000-09-26
16|발머|Kofi Balmer|CB|57|D|2000-09-19
18|카베언|Fabrizio Cavegn|ST/RW|60|P|2002-08-28
19|듀즈버리|Ollie Dewsbury|LW/RW|49||2008-02-22
20|러셀데니|Reiss-Alexander Russell-Denny|CM/DM|49||2006-05-11
21|T.리|Tommy Leigh|AM|59|F|2000-04-13
22|사우섬헤일스|Macauley Southam-Hales|RB|58|P|1996-02-02
23|스파크스|Jack Sparkes|LB|60||2000-09-29
26|킬고어|Alfie Kilgour|CB|56|H|1998-05-18
32|퀴글리|Joe Quigley|ST|56||1996-12-10`,
CHT: `1|스탠웨이|Wyll Stanway|GK|56||2001-05-01
3|너스|George Nurse|LB/CB|57|P|1999-04-30
4|컨디|Robbie Cundy|CB|57|D|1997-05-30
5|J.윌슨|James Wilson|CB/RB|61||1989-02-26
6|P.스위니|Pierce Sweeney|CB|61|D|1994-09-11
7|R.브룸|Ryan Broom|RW|59|PF|1996-09-04
8|B.스티븐슨|Ben Stevenson|CM|57|P|1997-03-23
9|G.밀러|George Miller|ST|57||1998-08-11
10|바이만|Andreas Weimann|AM|64|LK|1991-08-05
11|시플리|Jordan Shipley|LW/RW|59||1997-09-26
12|비커스태프|Jake Bickerstaff|ST|55|S|2001-09-11
14|맥윌리엄스|Shaun McWilliams|DM/CM|58|T|1998-08-14
15|윌콕스|Freddy Willcox|CB|56|H|2004-10-20
16|톰킨슨|Jonathan Tomkinson|CB|55|H|2002-04-11
18|C.매캔|Charlie McCann|DM|56|E|2002-04-24
19|톰린슨|Joe Tomlinson|LW|57|P|2000-06-09
21|M.디알로|Mamadou Alpha Diallo|AM/CM|50||2007-04-18`,
CHF: `1|부트|Ryan Boot|GK|61||1994-11-09
2|허턴|Remeao Hutton|RB|58||1998-09-28
3|T.피어스|Tom Pearce|LB|60|E|1998-04-12
4|J.심프슨|Jack Simpson|CB|59|T|1996-12-18
5|맥패전|Kyle McFadzean|CB|62|T|1987-02-20
6|네일러|Tom Naylor|DM/CM|61|D|1991-06-28
7|마르칸데이|Dilan Markanday|RW/LW|57|P|2001-08-20
8|매케크런|George McEachran|CM/AM|58|E|2000-08-30
9|소티리우|Ruel Sotiriou|ST/LW|59||2000-08-24
10|랜들|Joel Randall|AM|61|PK|1999-10-29
11|코로마|Josh Koroma|LW|63|LF|1998-11-09
12|마시|Louie Marsh|ST|54||2004-07-02
13|헤밍|Zach Hemming|GK|57||2000-03-07
14|스터크|Ryan Stirk|DM|57|T|2000-09-25
15|폰드|Alfie Pond|CB|57|D|2004-03-01
16|C.쿡|Connor Cook|CB/DM|55||2003-10-05
18|보니스|Lee Bonis|ST|55|P|1999-08-03
19|더피|Dylan Duffy|LW|55|D|2002-11-28
20|브라이든|Fraser Bryden|CM|53||2003-02-14
21|맨더빌|Liam Mandeville|AM|59|D|1997-02-17
23|L.고든|Lewis Gordon|LB|56||2001-02-12
24|다이어|Kiano Dyer|CM/AM|49||2006-11-21
26|오월라비벨레우|Malik Owolabi-Belewu|CB/RB|54||2002-04-22`,
COL: `1|로투탈라|Timothee Lo-Tutala|GK|57||2003-02-13
2|R.헌트|Rob Hunt|RB|60||1995-07-07
3|이안돌로|Ellis Iandolo|LB|58||1997-08-22
4|터커|Jack Tucker|CB/RB|57|H|1999-11-12
5|래깃|Sean Raggett|CB|60||1994-01-25
6|디그비|Paul Digby|DM|60||1995-02-02
7|H.앤더슨|Harry Anderson|RW|58||1997-01-09
8|T.비숍|Teddy Bishop|CM|59|EF|1996-07-15
9|치워메|Leon Chiwome|ST/LW|57||2006-01-10
10|J.페인|Jack Payne|AM|63|DLK|1994-10-25
11|아칸데|Adrian Akande|LW|53||2003-10-22
12|쿠푸르|Jo Kuffour|ST|54||2002-07-14
14|J.윌리엄스|Jay Williams|DM|57|E|2000-10-04
15|테리|Frankie Terry|CB|54||2004-01-02
16|세사이|Moses Sesay|CM|48||2007-01-05
17|손|Oscar Thorn|RW/ST|54||2004-03-22
18|쿠아시|Kylian Kouassi|ST/RW|57||2003-06-18
22|빈센트영|Kane Vincent-Young|RB/CB|58||1996-03-15
23|J.리크|Jake Leake|LB|54||2003-03-06
28|B.페리|Ben Perry|DM|55|E|2004-12-01
32|J.윌리엄스|Jaden Williams|ST|54||2004-09-06
36|이히온비엔|Bradley Ihionvien|ST|54||2003-12-23`,
CRW: `1|만노네|Vito Mannone|GK|63|L|1988-03-02
2|므리쇼|Omari Mrisho|RB|50||2005-09-28
3|D.모건|Dylan Morgan|LB|54||2004-07-07
4|C.파쿼|Craig Farquhar|CB/RB|54||2003-05-21
5|오디마요|Akin Odimayo|CB|58||1999-11-28
6|바커|Charlie Barker|CB|57|D|2003-02-12
7|에비오웨이|Malcolm Ebiowei|RW|60|V|2003-09-04
8|J.러셀|Jon Russell|CM|60|EF|2000-10-09
9|오르시|Danilo Orsi|ST/RW|59|K|1996-04-19
11|D.페레이라|Dion Pereira|LW|57|P|1999-03-25
12|디비아세|Gianmarco Di Biase|ST|53||2005-11-26
13|미할스키|Nicholas Michalski|GK|53||2007-03-14
16|L.왓슨|Louie Watson|CM/DM|55|P|2001-06-07
17|K.고든|Kellan Gordon|RW/ST|56|D|1997-12-25
18|아데로주|Lopemi Aderoju|ST|55|S|2003-10-09
19|L.리처즈|Lewis Richards|LW|55|P|2001-10-15
20|아서스|Jude Arthurs|CM/DM|55|P|2001-06-13
24|J.로버트슨|Jude Robertson|CM|54|V|2003-08-19
25|페리자이|Justin Ferizaj|CM/AM|50||2005-01-13
27|아데예모|Ade Adeyemo|RW|56|V|1998-07-13
29|크라스니치|Klaudio Krasniqi|LW|55|V|2003-01-25
30|코티|Fate Kotey|RW|49||2007-09-28
37|듀크매케나|Stephen Duke-McKenna|RW|56|P|2000-08-17
39|O.카마라|Osman Kamara|LW/ST|49||2006-08-06`,
CRE: `1|I.롤러|Ian Lawlor|GK|62||1994-10-27
2|빌링턴|Lewis Billington|RB|57|P|2004-02-17
3|R.허친슨|Reece Hutchinson|LB|60|V|2000-04-14
4|오퍼드|Luke Offord|CB|60||1999-11-19
5|디미트리우|Mickey Demetriou|CB/RB|64|DL|1990-03-12
6|C.토머스|Conor Thomas|DM|61|D|1993-10-29
7|J.깁슨|Jordan Gibson|RW/ST|61|F|1998-02-26
8|태비너|Joel Tabiner|CM/DM|60|P|2003-11-30
9|마치|Josh March|ST|59|S|1997-03-18
10|랭케스터|Jack Lankester|AM/LW|60|K|2000-01-19
11|에이지어스|Calum Agius|LW/ST|54||2005-09-05
12|티보|Adrien Thibaut|ST|56|H|2004-05-14
13|부스|Tom Booth|GK|58||2004-08-02
14|런트|Owen Lunt|DM/CM|55||2004-09-02
15|유어|Kyle Ure|CB|56||2004-02-04
16|홀리체크|Matus Holicek|CM|58|P|2005-01-25
18|C.맥닐|Charlie McNeill|ST|58|P|2003-09-09
20|J.스티븐슨|Josh Stephenson|CM|56|E|2004-05-28
21|J.화이트|Joe White|AM|58||2002-10-01
22|댄시|Stan Dancey|RB|53||2007-03-08
24|L.무어|Luca Moore|CM|56|E|2004-12-02`,
EXE: `1|바이크로프트|Jack Bycroft|GK|59||2001-09-21
2|사무엘|Lakyle Samuel|RB|54||2006-05-06
3|하퍼|Vincent Harper|LB|58|V|2000-09-22
4|우드하우스|Luca Woodhouse|CB|56||2004-07-25
5|피츠워터|Jack Fitzwater|CB|60||1997-09-23
6|턴스|Ed Turns|CB|60||2002-10-18
7|G.에드워즈|Gwion Edwards|RW/LW|61|F|1993-03-01
8|도일헤이스|Jake Doyle-Hayes|CM|61||1998-12-30
9|로즈|Danny Rose|ST|61|LK|1993-12-10
10|R.콜|Reece Cole|AM/CM|59|V|1998-02-17
11|서덜랜드|Ethan Sutherland|LW/ST|54||2006-04-25
12|S.콕스|Sonny Cox|ST|59|S|2004-10-11
15|E.제임스|Ed James|CB/DM|56|D|2004-12-23
16|T.페리|Taylor Perry|CM|60|V|2001-07-15
17|올루와보리|Andrew Oluwabori|RW/LW|58||2001-09-30
18|J.고든|Josh Gordon|ST|60|P|1994-11-10
20|카이트|Harry Kite|CM/DM|58||2000-06-29
24|D.와츠|Daniel Watts|CM|55|V|2005-12-16
25|보르즈스|Pedro Borges|CM|55||2005-07-23
32|A.매슈스|Ajay Matthews|ST|54||2006-06-11`,
FLE: `1|J.린치|Jay Lynch|GK|62||1993-03-31
2|루니|Shaun Rooney|RB|58|V|1996-07-26
3|앤드루|Danny Andrew|LB|61|E|1990-12-23
4|R.베넷|Rhys Bennett|CB|57|T|2003-10-30
5|사스데이비스|Billy Sass-Davies|CB|57|D|2000-02-17
6|닐|Harrison Neal|DM/CM|57||2001-05-12
8|A.캐넌|Andy Cannon|CM|61|F|1996-03-14
9|C.에번스|Ched Evans|ST|63|LK|1988-12-28
12|L.매캔|Lewis McCann|ST|57||2001-06-07
13|프라디치|James Pradic|GK|53||2005-02-07
14|마웨네|Noah Mawene|DM/CM|56||2005-02-01
15|K.휴스|Kayden Hughes|CB/DM|56|H|2004-09-14
16|헬름|Mark Helm|CM/DM|58||2001-10-21
18|코클런|Ronan Coughlan|ST|59|H|1996-10-02
20|A.머피|Adam Murphy|CM/AM|55|P|2005-03-30
23|J.뎀프시|Jesse Dempsey|LB|55|V|2005-01-15
24|J.로버트슨|Josh Robertson|CM|55|E|2005-10-03
25|톰프슨소머스|Kane Thompson-Sommers|CM|55||2000-12-01
26|포터|Finley Potter|CB/RB|56|H|2004-06-20
32|J.토머스|Josh Thomas|ST|55||2002-09-24
33|배티|Jake Batty|LB|54||2005-04-05
36|루팔로비|Aaron Loupalo-Bi|ST|54||2005-11-07`,
GIL: `1|O.라이트|Oliver Wright|GK|59||2002-10-25
2|H.웹스터|Harry Webster|RB|54||2006-09-08
4|A.스미스|Andy Smith|CB|58||2001-09-11
5|L.고든|Liam Gordon|CB|63||1996-01-26
6|베클스|Omar Beckles|CB|63|T|1991-10-25
7|매클리어리|Garath McCleary|RW|64|DLF|1987-05-15
8|리틀|Armani Little|CM|61|V|1997-04-05
9|굿윈|Will Goodwin|ST|60|S|2002-05-07
10|댁|Bradley Dack|AM|62|K|1993-12-31
11|브로피|James Brophy|LW/RW|63|V|1994-07-25
13|홀텀|Taite Holtam|GK|56||2005-02-14
14|R.매켄지|Robbie McKenzie|DM|60|E|1998-09-25
15|S.타바레스|Samuel Tabares|CB|54||2006-09-13
16|프리먼|Nick Freeman|CM/DM|61|P|1995-11-07
17|K.해리스|Kadeem Harris|RW|62||1993-06-08
18|헤일|Ronan Hale|ST/RW|60|H|1998-09-08
20|맥매너스|Conor McManus|CM/AM|58|V|2003-02-02
24|안트위|Cameron Antwi|CM|58|V|2001-10-07
25|Z.오비에로|Zech Obiero|CM|56||2005-01-18
27|켄들|Sheldon Kendall|RW|53||2007-12-31
28|E.킹|Eli King|DM/CM|59||2002-12-23
30|콜먼|Ethan Coleman|DM|59||2000-01-28
31|월독|Harry Waldock|CM|54||2006-12-20
38|알바러스|Zane Albarus|CM|54||2006-03-09`,
GRI: `1|핌|Christy Pym|GK|62||1995-04-24
3|스톤턴|Reece Staunton|LB|58|E|2001-12-10
4|맥재닛|Cameron McJannett|CB|60||1998-09-06
5|러벨|Sam Lavelle|CB|60||1996-10-03
6|H.로저스|Harvey Rodgers|CB/RB|60|H|1996-10-20
7|아말루조르|Justin Amaluzor|RW|61||1996-10-17
8|셸턴|Mark Shelton|CM/AM|60|E|1996-09-12
9|A.쿡|Andy Cook|ST|64|HLK|1990-10-18
10|J.워커|Jamie Walker|AM/LW|64|F|1993-06-25
11|버넘|Charles Vernam|LW/ST|60|D|1996-10-08
12|J.앤드루스|Josh Andrews|ST|57||2001-10-16
14|투리|Geza Turi|DM/CM|58|T|2001-10-07
15|담|Doug Tharme|CB|59|D|1999-08-17
16|그린|Kieran Green|CM/DM|59|V|1997-06-30
18|J.폭스|Joey Foulkes|ST|58|S|2004-05-09
19|가드너|Cameron Gardner|LW|57||2004-08-15
21|F.카트라이트|Finlay Cartwright|AM|50||2007-02-28
23|J.스위니|Jayden Sweeney|LB/LW|58|E|2001-12-04
26|프루티|Edon Pruti|CB/DM|57|D|2002-01-22
32|핀치|Sonny Finch|ST/LW|53||2005-08-05
35|카추리|Maldini Kacurri|CB|57||2005-10-04
45|마이어스스미스|Alfie Myers-Smith|CB|51||2005-09-19`,
NPC: `1|J.라이트|Jordan Wright|GK|57||1999-02-27
2|노먼|Cameron Norman|RB|59||1995-10-12
3|제이컵|Matty Jacob|LB/CB|54|V|2001-06-03
4|C.에번스|Cameron Evans|CB/RB|54|H|2001-02-23
5|캐머런|Kyle Cameron|CB/RB|58||1997-01-15
6|M.스미스|Matt Smith|DM|58|T|1999-11-22
7|아두포쿠|Michael Adu-Poku|RW|48||2005-09-22
8|비긴스|Harrison Biggins|CM|57|VF|1996-03-15
9|도이지|Christian Doidge|ST|60|LK|1992-08-25
10|K.에번스|Kieron Evans|AM/CM|53|P|2001-12-19
11|자비스|Cole Jarvis|LW|53|V|2004-03-27
12|G.가너|Gerard Garner|ST|57|P|1998-11-02
15|C.브레넌|Ciaran Brennan|CB/RB|54|H|2000-05-05
16|디블리디아스|Matt Dibley-Dias|CM|56|V|2003-10-29
18|에테테|Kion Etete|ST|60||2001-11-28
19|궹궤|Shaquille Gwengwe|LW|52|P|2002-01-10
20|J.토머스|Joe Thomas|CM|53||2002-04-18
23|T.데이비스|Tom Davies|LB|50||2003-11-11
24|퓨|Harrison Pugh|CM|52|E|2003-02-20
26|젱킨스|Lee Jenkins|CB|54|T|2001-05-14
29|T.냐쿠와|Tanatswa Nyakuhwa|LW/ST|51||2005-09-17
32|Y.밤바|Yahaya Bamba|ST/LW|53||2002-05-11
35|사시|Dan Sassi|CB|53|T|2003-12-08
36|크롤|James Crole|ST|52||2004-02-22`,
NTH: `1|지콕|Zach Jeacock|GK|57||2001-05-08
2|도나시앵|Janoi Donacien|RB|60|P|1993-11-03
3|맥스웰|James Maxwell|LB|56|P|2001-12-09
4|C.매카시|Conor McCarthy|CB|55||1998-04-11
5|E.무어|Elliott Moore|CB|61|D|1997-03-16
6|거스리|Jon Guthrie|CB|61|T|1992-07-29
7|데일|Owen Dale|RW|60||1998-11-01
8|L.에번스|Lee Evans|CM|62|VLF|1994-07-24
9|N.오포쿠|Nathaniel Opoku|ST/LW|58|HK|2001-07-22
10|레모네이에번스|Connor Lemonheigh-Evans|AM|57|P|1997-01-24
12|워허스트|Matty Warhurst|ST|49||2006-09-25
14|L.쇼|Liam Shaw|DM/CM|57||2001-03-12
15|다이치|Max Dyche|CB|52||2003-02-22
16|포나|Tyrese Fornah|CM|60||1999-09-11
17|호스킨스|Sam Hoskins|RW|60||1993-02-04
18|손더스|Harvey Saunders|ST/RW|56|H|1997-07-20
20|휘트마시|Joe Obrien Whitmarsh|CM|54||2005-05-11
21|스와이어|Kamarai Swyer|AM|54||2002-12-04
22|J.버로스|Jack Burroughs|RB|58||2001-03-21
23|J.파월|Josh Powell|LB|49||2005-01-09
24|J.퍼킨스|Jack Perkins|CM|54||2003-10-26
27|리스트|Elliott List|RW|56|V|1997-05-12
30|웜리턴|Joe Wormleighton|RB|54|E|2003-10-16
31|S.챔버스|Sam Chambers|AM|52||2007-08-18
32|L.브리그스|Logan Briggs|AM|49||2005-12-06`,
OLD: `1|허드슨|Matthew Hudson|GK|57||1998-07-29
2|스콧모리스|Gus Scott-Morriss|RB/RW|55||1997-05-07
3|롭슨|Jamie Robson|LB|55|E|1997-12-19
4|몬테|Manny Monthe|CB|57|D|1995-01-26
5|대니얼스|Donervon Daniels|CB|58|H|1993-11-24
6|R.우즈|Ryan Woods|DM|63|EL|1993-12-13
7|파운미|Favour Fawunmi|RW|47||2006-04-26
8|T.펫|Tom Pett|CM|60|F|1991-12-03
9|폰도프|Mike Fondop|ST|59|PK|1993-11-27
11|호크스|Josh Hawkes|LW|55|D|1999-01-28
12|캐버나|Calum Kavanagh|ST|56||2003-09-05
14|아피아포슨|Keenan Appiah-Forson|DM/CM|54||2001-10-16
15|딜레이니|Ryan Delaney|CB|56||1996-09-06
16|노번|Oliver Norburn|CM|59||1992-10-26
18|E.네빗|Elliott Nevitt|ST/RW|58|P|1996-10-30
20|해먼드|Oliver Hammond|CM/DM|55|E|2002-11-13
23|서턴|Will Sutton|LB|54|E|2002-10-07
24|T.힐|Tom Hill|CM|54|E|2002-10-13
25|칠버스|Noah Chilvers|CM/DM|53||2001-02-22
32|드러먼드|Kane Drummond|ST|55||2000-12-01
38|K.페인|Kai Payne|CM/AM|53||2004-11-26`,
PVA: `1|마로시|Marko Marosi|GK|59||1993-10-23
2|가브리에우|Jordan Gabriel|RB/RW|59||1998-09-25
3|헤들리|Jaheim Headley|LB/LW|57|V|2001-09-24
4|맥가원|Aaron McGowan|CB/RB|57|H|1996-07-24
5|C.험프리스|Cameron Humphreys|CB|59||1998-08-22
6|크로스데일|Ryan Croasdale|DM|59|D|1994-09-26
7|아사모아|Maleace Asamoah|RW|52||2002-11-15
8|K.뎀프시|Kyle Dempsey|CM/AM|60||1995-09-17
9|워터스|Max Watters|ST/LW|56|SK|1999-03-23
11|에르난데스|Onel Hernández|LW|62|DLF|1993-02-01
12|C.홀|Connor Hall|ST/LW|53||1998-02-18
14|M.크레이그|Matthew Craig|DM|54||2003-04-16
15|문|Jasper Moon|CB|55|D|2000-11-24
16|G.홀|George Hall|CM|58|P|2004-07-15
18|웨인|Ben Waine|ST/RW|56||2001-06-11
19|쇼록|Jack Shorrock|LW|48||2007-04-28
20|개러티|Ben Garrity|CM|57||1997-02-21
22|존|Kyle John|RB|53||2001-02-13
23|L.고든|Liam Gordon|LB|57||1999-05-15
24|바이어스|George Byers|CM|57||1996-05-29
25|O.린치|Oliver Lynch|CM|51||2004-09-01
26|몬츠마|Lewis Montsma|CB|54||1998-04-25
32|T.심프슨|Tyreece Simpson|ST|53||2002-02-07
36|피게로아|Keyrol Figueroa|ST|48||2006-08-31
38|월터스|Rhys Walters|CM|50||2005-11-18`,
RCD: `1|래밍|Nils Ramming|GK|54||2007-03-28
2|아데바요롤링|Tobi Adebayo-Rowling|RB/CB|55|V|1996-11-16
3|빌롱고|Bryant Bilongo|LB|54||2001-09-15
4|셰링|Sam Sherring|CB|55|H|2000-05-08
5|이뱅크스랜델|Ethan Ebanks-Landell|CB|59|T|1992-12-16
6|L.매과이어|Laurence Maguire|CB|55||1997-02-08
7|J.스미스|Jonny Smith|RW/LW|57|P|1997-07-28
8|T.펫|Tom Pett|CM|60|F|1991-12-03
9|I.헨더슨|Ian Henderson|ST|63|HLK|1985-01-24
11|해넌트|Luke Hannant|LW/RW|57|V|1993-11-04
12|D.브라운|Dajaune Brown|ST|55|S|2005-10-16
14|이스트|Ryan East|DM/CM|54|T|1998-08-07
15|K.윌슨|Kaiden Wilson|CB|47||2005-09-02
16|아데코|Baba Adeeko|CM/DM|57|P|2003-04-03
17|헤이스|Cian Hayes|RW|56||2003-06-29
18|디세루웨|Emmanuel Dieseruvwe|ST|56|P|1995-02-20
19|미들턴|Glenn Middleton|LW/ST|56|P|2000-01-01
20|길모어|Harvey Gilmour|CM/DM|55||1998-12-15
22|모스|Dan Moss|RB|53|P|2000-11-04
23|베크위스|Sam Beckwith|LB/LW|53||2001-12-11
24|프랜시스|Ed Francis|CM/AM|54|E|1999-09-11
25|K.테일러|Kane Taylor|CM|47||2005-02-14
27|로드니|Devante Rodney|RW/ST|54||1998-05-19
29|실콧듀베리|Zain Silcott-Duberry|LW|52||2005-07-09
30|태스커|Charlie Tasker|RB/CB|50||2006-02-24`,
ROT: `1|캔|Ted Cann|GK|58||2000-12-27
2|래퍼티|Joe Rafferty|RB|64||1993-10-06
3|응그웨냐|Kieran Ngwenya|LB|58||2002-09-25
4|아데그보예가|Emmanuel Adegboyega|CB/RB|56|D|2003-09-26
5|알조프리|Sonny Aljofree|CB|58|D|2004-12-19
6|애슐리|Ossama Ashley|DM|59|T|2000-02-23
8|젤리스|Jamie Jellis|CM/AM|57|VF|2001-03-14
9|T.브래드쇼|Tom Bradshaw|ST|65|LK|1992-07-27
12|롤로스|Klaidi Lolos|ST|59||2000-10-06
13|아이스톤|Julian Eyestone|GK|56||2006-04-21
14|커버|Brandon Cover|DM/CM|57||2003-09-25
15|더글러스|Hamish Douglas|CB|52||2005-06-04
16|오스터필드|Josh Austerfield|CM|57|V|2001-11-02
18|멀린|Paul Mullin|ST/LW|64|P|1994-11-06
20|스펜스|Kian Spence|CM|56|V|2001-01-18
22|D.홀|Denzel Hall|RB|61|E|2001-05-22
23|부야부|Jili Buyabu|LB/CB|56|E|2003-08-09
24|피츠제럴드|Jayce Fitzgerald|CM|50||2007-05-09
26|덩컨|Harrison Duncan|CB|50||2008-05-31
27|네메인|Aaron Nemane|RB|58||1997-09-26
28|오투|Ewan Otoo|DM/CM|56|E|2002-05-13
30|칼레타|Marvin Kaleta|RB/CB|57|V|2004-09-14
32|F.타바레스|Fábio Tavares|ST/LW|58|P|2001-01-22
36|R.윌슨|Reece Wilson|ST|50||2006-11-20`,
SFD: `1|노리스|Will Norris|GK|63||1993-08-12
2|터턴|Ollie Turton|RB/CB|64|EL|1992-12-06
3|가벗|Luke Garbutt|LB|60|E|1993-05-21
4|앨런|Taylor Allen|CB|59||2000-06-16
5|에임슨|Will Aimson|CB/RB|61|D|1994-06-03
6|스카|Dan Scarr|CB|59||1994-12-24
7|몰리뉴|Luke Molyneux|RW/LW|61||1998-03-29
8|J.파월|Joe Powell|CM|62|VF|1998-10-30
9|랭스태프|Macaulay Langstaff|ST|63|K|1997-02-03
10|J.그랜트|Jorge Grant|AM|62||1994-12-19
11|오도|Abraham Odoh|LW|59||2000-08-07
13|마일스|Tom Myles|GK|50||2005-11-17
14|본즈|Elliot Bonds|DM/CM|58|E|2000-03-23
15|위레두|Brendan Wiredu|CB|59||1999-11-07
16|B.쿠퍼|Brandon Cooper|CB/RB|58|H|2000-01-14
18|우도|Daniel Udoh|ST/LW|60|P|1996-08-30
19|그레이던|Ryan Graydon|LW|56||1999-04-11
21|우드번|Ben Woodburn|AM/CM|60|P|1999-10-15
22|아심웨|Nathan Asiimwe|RB|54||2004-12-29
26|올루워|Adebola Oluwo|CB/RB|55||1999-10-14
27|세세이|Kallum Cesay|RB|54||2002-09-04
28|부처|Matt Butcher|DM|57||1997-05-14
29|은마이|Kelly Nmai|LW|54||2004-05-05
35|아웨|Zach Awe|CB|54||2004-01-09
45|카슨|Hayden Carson|CB|50||2006-02-19`,
SHR: `1|브룩|Will Brook|GK|56||2003-11-09
2|상|Tom Sang|RB|57||1999-06-29
3|소자|Lino Sousa|LB|60||2005-01-19
4|보일|Will Boyle|CB|58|H|1995-09-01
5|T.앤더슨|Tom Anderson|CB|60|T|1993-09-02
6|스터브스|Sam Stubbs|CB/DM|59|T|1998-11-20
8|J.프라이스|Jack Price|CM/DM|63|ELF|1992-12-19
9|데이비슨|Josh Davison|ST|57|K|1999-09-16
10|터너쿡|Jay Turner-Cooke|AM|55||2003-12-31
11|I.리|Isaac Lee|LW|55|V|2002-05-09
12|J.그보데|Joseph Gbodé|ST/RW|53||2005-04-08
13|프록터|Sam Proctor|GK|50||2006-12-21
15|W.그레이|Will Gray|CB|55||2002-08-22
16|M.골딩|Michael Golding|CM|59|P|2006-05-23
18|G.로이드|George Lloyd|ST|56||2000-02-11
20|잉글랜드|Isaac England|CM|55||2004-02-17
22|훌|Luca Hoole|RB/CB|56|P|2002-06-02
23|러플스|Josh Ruffles|LB|59|V|1993-10-23
24|I.플레처|Isaac Fletcher|CM|52||2002-06-01
26|C.스튜어트|Callum Stewart|CB|54|T|2002-06-06
27|주드보이드|Arkell Jude-Boyd|RB/RW|55||2002-10-10
30|펜들턴|Byron Pendleton|RB|49||2005-12-15
33|버코|Kevin Berkoe|LB|54|E|2001-07-05`,
SWI: `1|리플리|Connor Ripley|GK|62|L|1993-02-13
2|M.클라크|Mitch Clark|RB|58|P|1999-03-13
3|버틀러|Dan Butler|LB|60|V|1994-08-26
4|네그루|Stephan Negru|CB|54||2002-07-24
5|타파졸리|Ryan Tafazolli|CB|61|D|1991-09-28
6|마제코던미|Kaelan Majekodunmi|CB|54||2004-04-24
7|헝보|Joseph Hungbo|RW|58|P|2000-01-15
8|O.클라크|Ollie Clarke|CM|61|F|1992-06-29
9|O.파머|Ollie Palmer|ST|60|HK|1992-01-21
10|T.니컬스|Tom Nichols|AM|60||1993-08-28
12|드라이넌|Aaron Drinan|ST|56|H|1998-05-06
15|데바요|James Debayo|CB|49||2005-07-11
16|버추|Matty Virtue|CM|59||1997-05-02
17|스노던|Joe Snowdon|RW|54||2004-02-14
18|H.스미스|Harry Smith|ST|59|S|1995-05-18
20|톰슨|Jack Thomson|CM/AM|58||2000-01-20
21|글라첼|Paul Glatzel|AM|58|D|2001-02-20
22|맥그리거|Joel McGregor|RB|55||2002-11-10
23|커크먼|Billy Kirkman|LB/LW|54||2004-06-11
24|J.볼|James Ball|CM/DM|57||1995-12-01
25|미들마스|Ben Middlemas|CM|54||2004-12-13
26|마베테|Filozofe Mabete|CB/DM|49||2005-03-14
30|버터워스|Daniel Butterworth|AM|57|D|1999-09-14
32|해크퍼드|Antwoine Hackford|ST|55||2004-03-20
33|인우드|Sam Inwood|LB|49||2005-09-17`,
TRN: `1|맥기|Luke McGee|GK|58||1995-09-02
2|L.오코너|Lee O'Connor|RB|57|E|2000-07-28
3|브러프|Patrick Brough|LB|57||1996-02-20
4|N.스미스|Nathan Smith|CB/RB|59|H|1996-04-03
5|J.턴불|Jordan Turnbull|CB|61|T|1994-10-30
6|볼크스|Will Vaulks|DM|62||1993-09-13
7|인스|Tom Ince|RW|62|DLF|1992-01-30
8|핀리|Sam Finley|CM|59||1992-08-04
9|아이언사이드|Joe Ironside|ST|60|K|1993-10-16
10|휘터커|Charlie Whitaker|AM|53||2003-09-16
11|플랜트|James Plant|LW|55|V|2004-11-03
12|베이커리처드슨|Courtney Baker-Richardson|ST/LW|58||1995-12-05
15|포크너|Bobby Faulkner|CB/RB|54|D|2004-08-05
16|워링턴|Lewis Warrington|CM/DM|57|P|2002-10-10
18|제닝스|Connor Jennings|ST|59|S|1991-10-29
20|콘런|Tom Conlon|CM/AM|56||1996-02-03
22|J.시니어|Joel Senior|RB|56|P|1999-06-24
23|J.슬레이터|Jacob Slater|LB|55|E|2004-10-05
24|J.데이비스|Jordan Davies|CM|56|V|1998-08-18
25|O.스콧|Oli Scott|CM|54||2003-05-01
26|G.네빗|George Nevett|CB|54||2006-02-14
32|D.카마라|David Kamara|ST|49||2006-01-04
35|매커빌리|Jack McEvilly|CB|49||2006-09-28
36|오코로|Zane Okoro|ST/LW|48||2007-05-07
38|비버스|Charlie Veevers|CM|49||2005-02-13`,
WAL: `1|J.워드|Jed Ward|GK|59||2003-05-20
2|딕슨|Roman Dixon|RB/RW|60|P|2004-12-26
3|J.펄롱|James Furlong|LB/LW|61|V|2002-06-07
4|R.리크|Ryan Leak|CB|60|H|1998-02-28
5|J.코널리|James Connolly|CB|61|T|2001-11-02
6|H.윌리엄스|Harry Williams|CB|60|H|2002-08-15
7|아도마|Albert Adomah|RW|67|VLF|1987-12-13
8|슈프랑글러|Sven Sprangler|CM/AM|63|V|1995-03-27
9|댈러스|Andy Dallas|ST/LW|59||1999-07-22
10|A.에번스|Antony Evans|AM|66|DK|1998-09-23
12|소제|Tai Sodje|ST/RW|57|S|2003-09-20
14|크루|Charlie Crew|DM|55||2006-06-15
15|버크|Harrison Burke|CB|57|T|2002-03-17
16|패티슨|Alex Pattison|CM|62||1997-09-06
18|프레슬리|Aaron Pressley|ST/RW|58|S|2001-11-07
20|심퍼|Lewis Simper|CM|59||2001-09-03
22|아위|Elicha Ahui|RB/CB|59|V|2003-09-20
23|핸콕|Mason Hancock|LB|58||2003-05-14
24|R.스미스|Reece Smith|CM|58|V|2001-09-28
25|C.클라크|Courtney Clarke|CM|57|V|2003-04-20
26|스쿠라|Declan Skura|CB|54||2002-04-09
27|R.브라운|Rico Browne|RB/RW|58||2003-12-28
38|I.무어|Isaac Moore|CM/DM|51||2006-04-15`,
YOR: `1|A.맥널리|Alfie McNally|GK|56||2004-12-22
2|J.헌트|Jack Hunt|RB|62|V|1990-12-06
3|M.키칭|Mark Kitching|LB|60|P|1995-09-04
4|맥아서|Charlie McArthur|CB|53||2005-05-12
5|메들리|Zech Medley|CB|60|D|2000-07-09
6|패러|Ben Farrar|CB|55||2003-10-28
7|뉴비|Alex Newby|RW/ST|60|P|1995-11-21
8|뱅크스|Ollie Banks|CM|62|LF|1992-09-21
9|O.피어스|Ollie Pearce|ST|59|K|1995-08-02
11|J.그레이|Joe Grey|LW/RW|55||2003-05-04
12|맬컴|Jovan Malcolm|ST|54||2002-12-10
15|Z.존슨|Zak Johnson|CB/RB|50||2005-05-25
16|H.보아텡|Hiram Boateng|CM|59|V|1996-01-08
18|스톤스|Josh Stones|ST|55|S|2003-11-12
19|아킨예미|Afolabi Akinyemi|LW|55||2003-02-08
20|A.리드|Arthur Read|CM|59|V|1999-11-03
22|J.킹|Jeff King|RB/CB|60||1995-12-19
23|보이스|Harry Boyes|LB|56|P|2001-11-02
24|A.헌트|Alex Hunt|CM|56||2000-05-29
25|C.휴잇|Craig Hewitt|CM/DM|55|P|2003-06-19
27|팰로필드|Ryan Fallowfield|RB/RW|59||1996-01-03
30|펠릭스|Joe Felix|RB|57|V|1999-09-29
31|M.윌리엄스|Morgan Williams|CM|51||2004-12-11
38|F.매과이어|Francis Maguire|CM|54||2003-12-04`
};
/* 2~4부 실제 순위표 (2026년 11월 21일 무렵, 영어 위키백과). 승 무 패 득 실 */
const EFLT = {
2: "BIR 8 5 2 28 14|MID 8 5 2 30 19|STK 9 2 4 24 18|WOL 8 4 3 26 18|WBA 8 4 3 23 15|SWA 8 2 5 22 18|SOU 8 4 3 29 15|QPR 6 6 3 24 18|WHU 6 5 4 37 23|SHU 6 4 5 21 19|POM 6 4 5 20 18|NWC 7 0 8 32 24|BLB 6 3 6 22 23|CAR 4 6 5 27 27|WRE 4 6 5 18 20|MLW 5 3 7 23 27|BRC 5 3 7 16 24|BTN 5 2 8 20 29|CHA 4 5 6 13 23|WAT 4 3 8 13 23|LIN 4 3 8 15 26|BUR 1 7 7 22 31|DER 2 4 9 14 30|PNE 2 2 11 13 30",
3: "HUD 8 5 1 28 12|STP 8 2 4 26 14|OXF 7 5 1 22 11|LUT 7 3 4 27 21|PLY 7 2 5 21 19|REA 6 4 4 25 15|BFD 6 4 3 10 8|CBU 5 6 3 21 21|SHW 5 5 3 22 14|LEI 5 4 4 22 19|MNS 5 4 4 20 18|MKD 4 6 3 22 20|WYC 4 6 3 21 23|LEY 5 2 6 19 14|BUA 4 5 5 18 21|STE 4 4 4 17 13|NOT 3 5 4 13 14|WIM 3 4 6 9 21|BPL 3 3 6 17 21|DON 3 3 7 14 22|WIG 3 2 9 11 22|PET 2 4 7 11 23|BNS 2 3 7 12 22|BRM 2 3 8 13 33",
4: "SFD 10 1 3 25 15|BNT 7 5 1 28 18|WAL 5 7 1 21 12|CRE 5 7 2 17 17|CHT 6 3 5 23 25|GRI 5 5 4 24 18|YOR 5 5 4 24 21|GIL 5 5 4 20 19|ACC 4 7 3 23 17|CHF 5 4 5 24 21|TRN 4 7 3 19 17|EXE 5 4 5 11 9|SWI 5 4 5 15 17|NPC 4 6 4 20 17|SHR 5 3 6 17 22|FLE 4 5 5 18 18|BRR 5 1 8 17 23|OLD 4 3 7 15 19|PVA 4 3 5 10 14|RCD 4 3 7 17 26|NTH 3 5 5 9 10|ROT 2 6 6 18 25|COL 2 6 5 12 19|CRW 2 3 7 13 21"
};
/* 5부 이하 구단 (FA컵 1·2라운드 상대, 4부와 자리를 바꾸는 팀): 약자|이름|짧은 이름|전력|유니폼 */
const NONL = `@BRW|배로|배로|55|#2457a6
@NHA|해러게이트 타운|해러게이트|55|#f3d43c
@NCA|칼라일 유나이티드|칼라일|56|#2457a6
@NSO|사우스엔드 유나이티드|사우스엔드|55|#1f2f63
@NFG|포리스트 그린 로버스|포리스트 그린|55|#3fae5a
@NBW|보럼 우드|보럼 우드|54|#f5f5f5
@NSC|스컨소프 유나이티드|스컨소프|54|#7a2440
@NHP|하틀풀 유나이티드|하틀풀|54|#2f6fd0
@NHX|핼리팩스 타운|핼리팩스|53|#2457a6
@NEA|이스틀리|이스틀리|52|#2f6fd0
@NWO|워킹|워킹|52|#c9252f
@NAL|올트링엄|올트링엄|52|#c9252f
@NSM|솔리헐 무어스|솔리헐|52|#f3d43c
@NGA|게이츠헤드|게이츠헤드|51|#f5f5f5
@NSU|서턴 유나이티드|서턴|53|#f3a93c
@NTA|탬워스|탬워스|51|#c9252f
@NWE|웰드스톤|웰드스톤|51|#2f6fd0
@NYE|여빌 타운|여빌|52|#3fae5a
@NAD|올더숏 타운|올더숏|52|#c9252f
@NBR|브레인트리 타운|브레인트리|50|#f39a1f
@NBC|브래클리 타운|브래클리|50|#c9252f
@NBO|보스턴 유나이티드|보스턴|51|#f3a93c
@NMO|모어컴|모어컴|52|#c9252f
@NTR|트루로 시티|트루로|49|#f5f5f5
@NTQ|토키 유나이티드|토키|51|#f3d43c
@NMA|메이드스톤 유나이티드|메이드스톤|50|#f39a1f
@NDO|도킹 원더러스|도킹|49|#c9252f
@NWT|워딩|워딩|49|#c9252f
@NEB|에브스플리트 유나이티드|에브스플리트|50|#c9252f
@NCH|체스터|체스터|50|#2457a6
@NKL|킹스린 타운|킹스린|49|#2f6fd0
@NKI|키더민스터 해리어스|키더민스터|51|#c9252f`;
/* 2~4부 경기장 수용 인원과 2026/27 시즌 평균 관중 (2026년 12월 하순, Football Ground Guide 집계): 약자 수용 평균 */
const SEAT = `WHU 62500 60579|WOL 31700 29749|MID 34742 29599|SOU 32384 29103|DER 33597 27393|BIR 29409 27016|SHU 32125 26581|NWC 27244 25685|WBA 26688 24401|BTN 28723 24094|STK 30089 22868|BRC 27000 21435|CAR 33280 21418|POM 21100 20086|MLW 20146 19073|CHA 27111 18381|SWA 21088 18072|BUR 22546 17838|WAT 22200 17794|QPR 18439 16646|PNE 23408 16166|BLB 31367 14272|LIN 11400 10478|WRE 10771 10463|SHW 34835 30811|LEI 32262 28122|BFD 24840 19333|HUD 24121 15780|PLY 17900 15476|NOT 19841 12333|REA 24161 11082|BNS 23287 10975|LUT 12056 10945|MKD 30500 10841|OXF 12500 10263|BPL 17338 9594|STP 10852 9489|DON 15231 8991|WIG 25138 8558|PET 13511 8341|LEY 9271 8183|MNS 10022 8029|WIM 9300 7711|CBU 7937 7295|WYC 9558 5847|BRM 6100 4650|STE 7318 3769|BUA 6912 3563|BRR 12300 8783|YOR 8500 8011|ROT 12021 8003|SWI 15728 7520|CHF 10504 7482|GRI 9546 7332|OLD 13513 7241|PVA 16800 6935|TRN 16587 6905|WAL 11300 6040|EXE 8696 5641|CRE 10153 5609|GIL 11582 5549|NTH 7798 5490|SHR 9875 5199|NPC 11676 4723|COL 10105 4616|CHT 7066 4086|RCD 10249 4070|CRW 6134 4067|FLE 5327 2997|SFD 5108 2970|BNT 6500 2427|ACC 5450 1906`;
/* 나라: 약자|이름|국기|대륙(U 유럽, F 아프리카, C 북중미, S 남미, A 아시아, O 오세아니아)|대표팀에 뽑히는 데 필요한 능력 (게임용) */
const NATN = `ENG|잉글랜드|gbeng|U|82
SCO|스코틀랜드|gbsct|U|72
WAL|웨일스|gbwls|U|66
NIR|북아일랜드||U|64
IRL|아일랜드|IE|U|70
FRA|프랑스|FR|U|83
ESP|스페인|ES|U|83
GER|독일|DE|U|81
POR|포르투갈|PT|U|81
NED|네덜란드|NL|U|80
BEL|벨기에|BE|U|78
ITA|이탈리아|IT|U|79
CRO|크로아티아|HR|U|76
DEN|덴마크|DK|U|76
SUI|스위스|CH|U|75
AUT|오스트리아|AT|U|74
NOR|노르웨이|NO|U|75
SWE|스웨덴|SE|U|75
TUR|튀르키예|TR|U|75
SRB|세르비아|RS|U|74
POL|폴란드|PL|U|73
UKR|우크라이나|UA|U|74
GRE|그리스|GR|U|73
CZE|체코|CZ|U|73
SVK|슬로바키아|SK|U|70
SVN|슬로베니아|SI|U|71
HUN|헝가리|HU|U|71
ROU|루마니아|RO|U|71
ALB|알바니아|AL|U|70
BIH|보스니아|BA|U|70
GEO|조지아|GE|U|70
MNE|몬테네그로|ME|U|68
ISL|아이슬란드|IS|U|68
FIN|핀란드|FI|U|67
ISR|이스라엘|IL|U|69
BUL|불가리아|BG|U|67
CYP|키프로스|CY|U|63
KVX|코소보|XK|U|69
MKD|북마케도니아|MK|U|67
RUS|러시아|RU|N|73
EST|에스토니아|EE|U|61
MLT|몰타|MT|U|57
ARM|아르메니아|AM|U|65
KAZ|카자흐스탄|KZ|U|64
MAR|모로코|MA|F|78
SEN|세네갈|SN|F|77
CIV|코트디부아르|CI|F|77
NGA|나이지리아|NG|F|76
GHA|가나|GH|F|75
CMR|카메룬|CM|F|74
EGY|이집트|EG|F|73
ALG|알제리|DZ|F|75
TUN|튀니지|TN|F|69
MLI|말리|ML|F|73
COD|콩고민주공화국|CD|F|72
BFA|부르키나파소|BF|F|70
GUI|기니|GN|F|70
GAB|가봉|GA|F|68
GAM|감비아|GM|F|68
ANG|앙골라|AO|F|68
CPV|카보베르데|CV|F|67
RSA|남아프리카공화국|ZA|F|68
ZIM|짐바브웨|ZW|F|64
ZAM|잠비아|ZM|F|67
UGA|우간다|UG|F|64
KEN|케냐|KE|F|61
MOZ|모잠비크|MZ|F|66
GNB|기니비사우|GW|F|65
SLE|시에라리온|SL|F|64
COM|코모로|KM|F|65
BEN|베냉|BJ|F|67
TOG|토고|TG|F|66
CGO|콩고공화국|CG|F|66
BDI|부룬디|BI|F|61
MWI|말라위|MW|F|61
NAM|나미비아|NA|F|62
USA|미국|US|C|74
CAN|캐나다|CA|C|72
MEX|멕시코|MX|C|75
JAM|자메이카|JM|C|66
PAN|파나마|PA|C|69
CUW|퀴라소|CW|C|66
HAI|아이티|HT|C|66
TRI|트리니다드 토바고|TT|C|62
SUR|수리남|SR|C|66
GRN|그레나다|GD|C|58
GUY|가이아나|GY|C|58
SKN|세인트키츠 네비스|KN|C|56
LCA|세인트루시아|LC|C|54
MSR|몬트세랫|MS|C|52
ATG|앤티가 바부다|AG|C|54
BRB|바베이도스|BB|C|55
BER|버뮤다|BM|C|56
DOM|도미니카공화국|DO|C|62
GLP|과들루프|GP|C|61
GUA|과테말라|GT|C|62
CUB|쿠바|CU|C|60
BRA|브라질|BR|S|82
ARG|아르헨티나|AR|S|81
URU|우루과이|UY|S|77
COL|콜롬비아|CO|S|76
ECU|에콰도르|EC|S|76
PAR|파라과이|PY|S|74
CHI|칠레|CL|S|71
PER|페루|PE|S|70
VEN|베네수엘라|VE|S|71
KOR|대한민국|KR|A|70
JPN|일본|JP|A|74
AUS|호주|AU|A|67
IRQ|이라크|IQ|A|66
UZB|우즈베키스탄|UZ|A|69
IDN|인도네시아|ID|A|64
BAN|방글라데시|BD|A|55
AFG|아프가니스탄|AF|A|55
NZL|뉴질랜드|NZ|O|65
IRN|이란|IR|A|72
KSA|사우디아라비아|SA|A|67
CRC|코스타리카|CR|C|69`;
/* 선수 국적: 팀 약자 뒤에 등번호와 나라. 적지 않은 선수는 잉글랜드. *는 최근 성인 대표팀에서 3경기 이상 뛴 선수, -는 대표팀에서 은퇴한 선수 (공개 자료, 2025년 9월 기준) */
const NATP = `ARS 1ESP* 2FRA* 3ESP 5ECU 6BRA* 7ENG* 8NOR* 10ENG* 12NED* 13ESP 14SWE* 17GRE 20ENG* 23ESP* 29GER* 30FRA 33ITA* 36ESP* 39BRA 41ENG* 49ENG*|AVL 1JPN* 2POL* 3SWE* 7SCO* 8FRA 10ARG 11SEN* 13ITA 14ESP* 17ARG 19FRA 22NED 24BEL 26NED 27GER* 29COD 35BRA* 40NED 44SUI 47BRA 48SEN|BOU 1SRB* 2MEX* 3FRA 6ARG 7WAL* 9BRA 10SCO* 11SCO* 12USA* 14POR 18FRA 19NED* 20ITA 21MAR* 22FRA 24ESP 27HUN 29MEX 30URU 37BRA 44SRB|BRE 1IRL* 2SCO* 4NED 6UKR 7GER 8DEN 9BRA 11BFA* 12ISL* 14POR 17NED 18MLI* 20NOR* 22IRL* 24DEN* 25SEN* 27GER 33ITA 36KOR 39BRA 44AUT 48NGA|BHA 1NED 3ALG 4NED 7JPN* 9GRE 10FRA 11GAM* 12CAN 13GER* 14ESP 15GHA 19GRE 20POR 21FRA 24TUR* 25PAR 26SWE 27NED* 28IRL* 29BEL* 30AUT 33DEN* 35CIV 36NGA 38CAN 44CRO|CHE 1ARG* 2ITA 3FRA 4ARG 5FRA 6ENG* 7POR* 9BRA* 14ENG* 21NED 22NED 23POR 25ECU* 27FRA 29ESP 30ARG 39BEL 41BRA 44USA 45BEL|COV 2JAM* 3WAL 7JPN 8GHA 11USA* 14NGA* 16NGA 18FRA 22JAM 23GHA 24SUI 27NED 29DEN 34FRA 38NED 49FRA|CRY 1ENG* 4MAR 5FRA 6FRA 7SEN* 8COL* 10ESP 12USA 14FRA 17JPN 18JPN* 21ITA 22NOR* 23NED* 24CHI* 25ISR 26USA* 27BRA 28MLI 29CIV 30ESP* 44ARG|EVE 1ENG* 10ENG* 11FRA 12IRL 15IRL 16UKR* 22WAL* 23DEN* 24ARG 31WAL 34GER|FUL 1GER 2NED 3NGA* 4ESP 5DEN* 7ESP 8ESP 9BRA 10SCO 11BRA 14NOR* 15SWE 16NOR 17NGA* 18SWE 19NIR 20ESP 21BEL 22AUT 23FRA 33USA* 36USA 44CAN|HUL 5JPN* 6NGA* 7WAL* 8BEL 9SCO 10ALG 14NOR 15IRL 17NIR* 19GRE 21SWE 22AUS 28GER 29FRA 32SEN 33TUR 50FRA|IPS 4CIV 5NED 6FRA 7GHA* 8NOR 9NED 10PAR* 12POR 14IRL* 19BRA 20IRL* 23SRB 25ARG* 26IRL* 32CHI 33ALB 37NED 38JPN 42CIV|LEE 3SWE* 4WAL* 5BIH 6WAL* 7WAL* 10WAL* 11USA* 14GER 15SVN 16GER 18GER 19SUI 22JPN* 23FRA 26FRA 30SUI 44BUL* 48SCO|LIV 1BRA* 3JPN* 4NED* 5FRA 6HUN* 7GER 8HUN 9SWE* 10ARG 12NIR* 14ITA 15ITA 18NED* 21GRE* 22FRA 23ESP 25GEO* 29FRA 30NED 33URU* 38NED* 52ZIM 56CZE 67WAL*|MCI 1ITA* 3POR* 6ENG* 7SEN 8CRO* 9NOR* 10FRA 11BEL* 17ARG* 21ALG* 22BRA 24CRO* 27POR 28ARG* 30ARG 32MAR 37BRA 42GHA* 45UZB* 47ENG* 82ENG*|MUN 1BEL 2POR* 3MAR* 4NED* 6ARG* 8POR* 9ENG* 10BRA* 11NED* 12WAL* 13DEN* 15FRA 16CIV* 17BRA 18BEL* 19CMR* 20CMR* 25URU* 30SVN* 39SCO|NEW 1ENG* 4NED 5SUI- 6ESP 7BRA* 8FRA 9COD* 10DEN 12GER 14NED 17CIV 19SWE* 20ESP 21CZE 24FRA 33ENG* 37BIH|NFO 2CIV* 3WAL* 4BRA 5BRA 6CIV* 8ARG 9NZL* 10ENG* 11BRA* 12BRA 14SUI* 15FRA 21AUT* 23BRA 25GER 26BEL* 27COL* 31SRB* 33GER 34NGA* 37ITA|SUN 4AUT* 5NIR* 6FRA 7MAR 8IRL 9NED* 10ECU* 12BEL* 15PAR* 17MOZ* 18FRA 19SEN 20FRA 22NED 27COD* 28FRA 31SWE 32NIR 34SUI* 37CIV 39BEL* 57UKR|TOT 3SCO* 5ARG 6NED* 7NED 8ENG* 11FRA 13ITA* 15SWE* 16ITA* 17BRA* 18POR 19ENG* 20GHA* 21SWE* 22EGY* 23ESP* 27UKR* 28FRA 30URU* 31CZE 33WAL* 37NED* 39SVK*|WHU 1DEN 4MEX* 7BEL* 9NED 10ISR* 11ARG 15GRE* 17FRA 18ESP 19BRA 20ENG* 21VEN 22CIV 23FRA* 27FRA 28CZE* 34NED 35NOR|MID 1CZE 6USA 8AUS* 9SCO* 10USA* 13SVK* 14JAM 16ECU* 17USA 18SCO 21USA 22SCO 29FRA 30BRA|WOL 1POR* 2ENG- 3ESP 5ZIM* 7BRA 8WAL 9MEX* 11BFA* 13POR 15COL* 19COM* 21POR 23ZIM* 24POR 27HAI 28ESP 33CIV* 34BFA* 37CZE 38CMR|BIR 2NGA* 4AUT 6GER 7ESP 9GER 10JPN 11JAM* 12ARG 14JPN 15POR 16KOR* 19CAN* 23USA* 28COL 32DEN|BLB 4IRL 8EGY 9JPN 10JPN* 11BEL 12SLE* 13HUN 17DEN 18ISL* 19NIR 20FRA 22FRA 23POR 24SCO|BTN 1IRL* 2ESP 4NIR* 7FRA 8WAL* 9SCO 10POR 13IRL 16JPN 18CAN* 19CAN 20SCO 26LCA 29BRB 31IRL|BRC 6IRL 8IRL* 12SUI 15SWE 17SVN 20BEL 23TRI 24NED 26ISR 27JPN 31WAL 32ITA|BUR 1GER 2ENG* 3BRA 4SWE* 5BRA 6BIH 7BEL 8JPN 10TUN* 11DEN* 12ALB* 13FRA 14IRL* 18SUI 19BEL 22WAL* 27PER 28FRA 29NED 30AUT 32BEN* 36KAZ|CAR 3IRL 4NGA 5POL 8SCO 9IRL 10WAL* 12WAL 16AUS 18DEN 19WAL 21WAL 22WAL 26WAL 30IRL 31WAL 32SCO 35WAL 41WAL|CHA 2IRL 3SCO 4SVK 5JAM 7SCO 11IRL 12USA 13IRL 15NZL* 19JAM 26FRA 28IRL 30KEN|DER 1SWE 2SCO 5IRL 7GER 10IRL* 12USA* 15NOR 16DEN 17WAL 18GHA 22NAM 23SCO 36DEN 40NOR|LIN 1AUS* 3AUS 4ROU 6TUR 7IRL* 8SCO 12SCO 17LCA* 20UKR 23IRL 27WAL 36IRL 40DEN|MLW 1DEN 6BEL 9SCO* 10BEL 13NZL* 16FRA 17IRL* 18SRB 20FRA 24SCO 26IDN 27ALG 32GLP*|NWC 1BIH 3CMR* 5PAN 7NED 8SCO* 9DEN* 10DEN 11SEN 12AUS 14SRB* 15BRA 18CRO 20TUN* 24DEN 26NIR 41CHI|POM 1AUT 2NIR 5IRL 6WAL 12AUS 13POL 14COM* 15SEN 16GAM* 17AUS 18SRB 20EST* 27SKN* 37IRL|PNE 3USA 4WAL 6SCO 8NIR* 9SWE 11SUR 12IRL 13DEN 16NIR* 20FRA 21IRL* 23MNE* 27ESP|QPR 2GHA* 4SEN 7GHA 8FIN* 9CIV 10MAR 11JPN 12JAM* 13NIR 15SCO 16DEN 17NIR 18ALG 20FRA 22IRL 23NED 27AUS 33BRA 36TRI|SHU 2IRL* 5IRL 9GHA* 10CUW 12CHI* 13WAL* 14BAN 23WAL* 28NED 32IRL 40SCO|SOU 2DEN 3IRL 5GER 9CAN* 10IRL* 13ISR* 16GER 20SCO 21JPN 23BRA 24SCO 25FRA 26FRA 29BRA|STK 1SWE 4UKR 7NED 8USA 9SCO* 10NIR 14SEN 15SCO 16SVK 17FRA 18SVK 21KOR 22CMR 23FRA 24SWE 25NIR* 28IRL 33USA|SWA 1CHI 4SCO 5WAL* 6NED 7BRA 8CAN* 9SCO 11KOR* 12SVN* 16POR 17BFA 18IRL* 20SCO 23POR 24NZL* 25SWE 29NZL 31WAL 32SCO 39GHA|WAT 1AUT 2GER 3ZIM* 4CMR 5FRA 7MAR 8ARG 9NED 12ESP 13ITA 14CYP 16COD* 18DEN 19GER 20ITA 22COD 26CRO 32IRL 36POR|WBA 1IRL 2NGA 4USA 5WAL 8NOR* 9NOR 11IRL 15FRA 16IRL* 18FRA 20NIR* 22WAL* 23HUN* 24DEN 27FRA 28MLI 31NZL|WRE 2BFA* 3GAB* 4KEN 9WAL* 11WAL* 12JAM 13WAL* 15SCO|WIM 2GHA 11GRN* 20JAM 29NOR 32JAM|BNS 3FRA 4IRL 6IRL 7CUW 8NIR 9CIV 11AUS 13SCO 14NIR 18NIR 19POR 20WAL 24WAL|BPL 1NIR 11IRL 17FIN 18NIR 20JAM 22IRL 23WAL* 32NIR|BFD 1SCO 2IRL 3GAM 5AUS 11IRL|BRM 3GAM* 8NIR* 12NGA 18COD 20SLE 25CGO 29MLT 38NIR|BUA 1JAM 3SCO 4UGA 5JAM 11AUS 13POL 15WAL 18IRL 20RSA|CBU 5GER 6COD 9MAR 10IRL 11SLE* 18NIR 22IRL 26IRL 27IRL 36SCO|DON 4IRL 6IRL 11IRL 15IRL 18IRL 20WAL 28NIR|HUD 2USA 3IRL 5SCO 7NED 10IRL 12WAL 15SUR 18SRB 26SCO 27DEN 30NED|LEI 2MLI 4ITA 5BEL* 7JAM 12WAL* 13POL 15AUS* 16IRL 17WAL* 18DEN 30WAL 32BIH|LEY 6JAM* 7IRL 8TUN 9IRL 10IRL 11IRL 12IRL 14SCO 19SCO 20KEN 27WAL* 29ALB 39MAR|LUT 2SCO 4SCO 6DEN 7GUY* 9BER* 10JAM* 12NIR* 13IRL 15SCO 16GRN 18JAM 26NOR 32NIR 36AUS|MNS 2SKN 3IRL 4IRL 8JAM 12IRL- 13DOM 18WAL 24SCO 25GUY* 27WAL 32GRN*|MKD 1SCO 2AUS 7GUA* 9SCO 11AUS* 18WAL 45WAL|NOT 4RSA 6GRN 10WAL 11AFG 12SLE 14SCO 15SCO 19CYP 20IRL 21SLE 26WAL* 28SCO 29IRL 32AUS|OXF 2NIR 3JAM* 4IRL 5POL 6NIR* 7IRL 9WAL* 11SCO 14NIR 17KOR 19IRL 20WAL 22COD 24IRL 29NED|PET 2NIR 4IRL 5IRL 8IRL 10NIR 16NZL* 23IRL 26WAL 38WAL|PLY 3SCO 4DEN 5ESP 6JAM 9WAL 10GHA* 11IRL 12CAN 13IRL 19WAL 21AUS 32IRL|REA 1POR 6CAN 7NIR 9SCO 12NIR 15IRL 16ZIM 20WAL* 21GER 26IRL 31SLE 32NIR 35MSR 36IRL|SHW 2SCO 4JAM 5SCO 8SCO 9JAM 13AUS 15CPV 18IRQ* 19BDI 20ZIM 22TUN* 26NED 35IRL 36SCO|STE 1WAL 2ATG 8WAL 9NIR* 10WAL 12SCO 14WAL 15GUY* 18TRI*|STP 5IRL 12FRA 16NIR- 18GAM* 20NIR 25SCO 31NGA|WIG 3WAL 4SCO 6MLT 10WAL 11SCO 19IRL|WYC 1NIR* 2SCO 3SCO 4IRL 6DEN 7NGA 10SCO 11JAM 21GNB 22WAL 24NIR 30IRL|ACC 2SCO 3COD 6IRL 14NIR 16ESP 20SCO 22IRL 36WAL|BNT 6MSR 7SLE 12USA 15CRO 16NGA 25IRL 45NIR|BRR 2WAL 4IRL 9WAL 10SCO 11CMR 12NED 16NIR 18SUI 19WAL 22WAL 32IRL|CHT 5WAL 6IRL 7WAL 10AUT* 11IRL 12WAL 16USA 18NIR 21GUI|CHF 9CYP 11SLE 14WAL 18NIR 19IRL 20SCO 23SCO|COL 1FRA 11NGA 14SKN 22GRN*|CRW 1ITA 4NIR 8JAM 11ATG 12ITA 16IRL 19IRL 25IRL 27DEN 37GUY* 39SLE|CRE 1IRL 11WAL 16SVK|EXE 3KEN 6WAL* 7WAL 8IRL 11SCO 15WAL 24WAL 25POR|FLE 2SCO 5WAL 9WAL 12NIR 13WAL 18IRL 20NED 23IRL 32WAL|GIL 5SCO 6GRN 7JAM 18NIR 20IRL 25KEN 28WAL|GRI 1NIR 3IRL 5SCO 10SCO 14NOR 35ALB|NPC 4WAL 5SCO 6WAL 9WAL 10WAL 15IRL 16NZL 20WAL 23WAL* 24WAL 26WAL 29WAL 32FRA 36WAL|NTH 2LCA 3SCO 4IRL 8WAL 9GHA 10WAL 16SLE* 20IRL 22SCO 31SCO 32WAL|OLD 3SCO 4CMR 5MSR* 12IRL 15IRL 16GRN 20WAL 24WAL|PVA 1SVK 11CUB 14SCO 18NZL* 23GUY 24SCO 26NED 32SKN 36USA|RCD 1SWE 12JAM 16IRL 17IRL 19SCO|ROT 2IRL 3MWI 4IRL 9WAL 12GRE 13USA 14JAM 22NED 28SCO 30COD 32POR|SFD 14GUY 16WAL 18NGA 19IRL 21WAL 22UGA 27SLE 29NED|SHR 22WAL*|SWI 2WAL 4IRL 6AUS 12IRL 20SCO 21GER 26COD 33NIR|TRN 2IRL 6WAL 23IRL 24WAL 26WAL|WAL 3IRL 5WAL 7GHA 8AUT 9SCO 14WAL* 18SCO 27SKN|YOR 4SCO 24IRL 31WAL|@RMA 1BEL* 2ESP 3BRA 4ESP 6FRA* 7BRA* 8URU* 9BRA 10FRA* 11BRA* 12ENG* 13UKR* 14FRA* 15TUR 16FRA* 17ESP* 18ESP 19ESP 20POR* 21MAR* 22GER* 23FRA 24NED* 25CIV 27ESP|@BAR 1ESP 2POR* 3ESP 4ESP 5ESP* 6ESP* 7ESP* 8ESP* 9BRA 10ESP* 11BRA* 12ESP 13POL- 14GER* 15DEN* 16ESP* 17ENG* 18ESP 19SWE 20ESP* 21NED* 22ESP 23FRA* 24ESP 25CRO 29EGY 41ESP|@PSG 2MAR 4BRA* 5BRA 6UKR* 7GEO 8ESP* 9ESP* 10FRA* 11FRA 12FRA* 14FRA 16ITA 17POR* 21FRA 22BEL 24FRA 25POR 27ESP 30FRA 33FRA 39RUS* 47FRA 51ECU 87POR*|@BAY 1GER- 2FRA* 3KOR* 4GER* 6GER* 7GER* 8GER 9ENG* 10GER* 11GER 14COL* 17FRA* 19CAN* 21JPN* 23FRA 26GER 27AUT* 34MAR 36GER 39SEN 40GER 42GER 44CRO* 45GER*|@INT 1ESP 5SRB 6ENG* 7POL* 8CRO* 9FRA* 10ARG* 11BRA 12ITA 14FRA 17FRA 20TUR* 21ENG* 22ARM- 23ITA* 25SUI* 28FRA* 30BRA 31GER 32ITA* 49ITA 94ITA 95ITA*|@ATM 1ARG 3MEX 4ESP 5USA* 6ESP 7KOR* 8ESP 9NOR* 10ESP 11NGA* 13SVN* 14ESP 15CAN* 16ESP 17SVK* 18ESP 19ARG* 20ARG* 21ARG* 22ESP* 23DEN* 24ESP* 25ESP 27ESP 30ESP|@DOR 1SUI* 3GER* 4GER* 5ALG* 8GER* 9GUI* 14GER* 19GRE 20AUT* 21POR 22FRA 23GER 24SWE* 25NED 26NOR* 30GER 33GER 36BRA 39ITA 40ITA 41USA 45GRE 49ITA|@SCP 1POR 4DEN 5ESP 6BEL 7GRE 8POR 9POR 10MOZ 11POR 13GRE* 14GEO* 17URU 19AUS* 20URU* 22ESP 23POR 25POR* 31BRA 41BRA 55SEN 58POR 72POR 77ITA 97COL*|@GAL 1TUR* 3FRA 4SEN* 6COL* 7HUN* 8BRA 10GER* 11TUR* 17TUR 18FRA 19TUR 20GER- 21TUR* 23TUR 24TUR 27POR* 34URU* 42TUR* 45NGA 53TUR 74GNB 83RUS 88TUR 90CIV* 99GAB*|@POR 4POL* 5POL* 7BRA 8DEN 9ESP 10ESP 11BRA 12NGA 13DOM 14POR 16KOR* 17ESP 18ARG* 19POR 20POR 21CRO 22ARG 24POR 29MEX* 33BRA 37BRA 42CIV* 52POR 74POR 77POL 99POR*|@VIL 1BRA 2CPV 3USA* 6ESP 7ESP 8ARG* 9GEO* 10ESP 11MAR* 12POR* 13ESP 14ESP 15URU 16ESP 17CAN* 18SEN 19CIV* 20ESP 21CAN* 22ESP* 23ESP 24ARG 27ESP 28SEN|@COM 1FRA 2GER 3ESP 4ESP 5ARG 6ESP 7FRA 8FRA 9GRE* 10ARG* 11SEN 13ITA 15SWE 16BRA 17ESP 18ITA 20CRO 21ITA* 22ITA 27BRA 28CRO 30ITA 42NED 53FRA 90ITA* 97ESP*|@BET 1ESP 2ESP 3ESP 4BRA 5ESP 6URU 7BRA* 8ESP 9COL* 10MAR* 11ESP 12ESP 13ESP 14ESP 15ESP 16ARG 17ESP 18COL 19IRL* 20ARG* 21ESP 22ESP* 23DOM 24ESP 52ESP`;
if (typeof module !== "undefined") module.exports = { DATA_VER, CLUBS, REAL_TABLE, REAL_GOALS, REAL_ASSISTS, SQUADS, ROUNDS };
