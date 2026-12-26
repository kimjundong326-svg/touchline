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
if (typeof module !== "undefined") module.exports = { DATA_VER, CLUBS, REAL_TABLE, REAL_GOALS, REAL_ASSISTS, SQUADS, ROUNDS };
