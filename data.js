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

if (typeof module !== "undefined") module.exports = { DATA_VER, CLUBS, REAL_TABLE, REAL_GOALS, REAL_ASSISTS, SQUADS, ROUNDS };
