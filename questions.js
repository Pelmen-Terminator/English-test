// lvl: 1 — лёгкий, 2 — средний, 3 — сложный
const ALL_QUESTIONS = [];
const mix = a => [...a].sort(() => Math.random() - .5);
function add(lvl, q, right, wrong) {
    const w = [...new Set(wrong)].filter(v => v !== right).slice(0, 3);
    ALL_QUESTIONS.push({ n: ALL_QUESTIONS.length + 1, lvl, q, a: [right, ...w], c: 0 });
}
const rows = s => s.trim().split(/[;\n]/).map(r => r.trim().split(/[ =]/));

// Неправильные глаголы: инфинитив, Past Simple, Past Participle
const verbs = (lvl, s) => rows(s).forEach(([v, past, pp]) => {
    add(lvl, `Past Simple глагола «${v}»?`, past, [pp, v + 'ed', past + 'ed', v + 'en', v + 't', v + 's']);
    add(lvl, `Past Participle (третья форма) глагола «${v}»?`, pp, [past, v + 'ed', pp + 'ed', v + 'en', v + 't', v + 's']);
});
verbs(1, `go went gone;see saw seen;eat ate eaten;drink drank drunk;come came come;take took taken;give gave given;make made made;get got got;write wrote written;read read read;run ran run;swim swam swum;sing sang sung;speak spoke spoken;buy bought bought;find found found;have had had;do did done;say said said;sleep slept slept;sit sat sat;know knew known;think thought thought;put put put`);
verbs(2, `begin began begun;break broke broken;bring brought brought;build built built;catch caught caught;choose chose chosen;cut cut cut;draw drew drawn;drive drove driven;fall fell fallen;feel felt felt;fly flew flown;forget forgot forgotten;grow grew grown;hear heard heard;hold held held;keep kept kept;leave left left;lose lost lost;meet met met;pay paid paid;ride rode ridden;sell sold sold;send sent sent;stand stood stood;teach taught taught;tell told told;throw threw thrown;wear wore worn;win won won;understand understood understood`);
verbs(3, `arise arose arisen;bind bound bound;bite bit bitten;blow blew blown;breed bred bred;cling clung clung;creep crept crept;deal dealt dealt;dig dug dug;feed fed fed;fling flung flung;forbid forbade forbidden;forgive forgave forgiven;freeze froze frozen;grind ground ground;lay laid laid;seek sought sought;shake shook shaken;shrink shrank shrunk;slide slid slid;spin spun spun;steal stole stolen;sting stung stung;strike struck struck;swear swore sworn;tear tore torn;weep wept wept;withdraw withdrew withdrawn`);

// Правописание: перевод=верно,ошибки
const spell = (lvl, s) => s.split(';').forEach(r => { const [ru, list] = r.split('='); const [ok, ...bad] = list.split(','); add(lvl, `Как правильно пишется «${ru}»?`, ok, bad); });
spell(1, `друг=friend,freind,frend,friand;школа=school,shcool,scool,schol;потому что=because,becouse,becaus,becose;красивый=beautiful,beutiful,beatiful,beautifull;люди=people,peaple,pepole,poeple;семья=family,famly,familly,femily;вода=water,watter,woter,wather;дом=house,hous,howse,haus;завтра=tomorrow,tommorow,tomorow,tommorrow;всегда=always,allways,alwais,alweys;который=which,wich,whitch,whish;письмо=letter,leter,lettre,lattar;маленький=little,litle,littel,littl;мать=mother,mather,mothr,mozer;окно=window,windou,vindow,windoe`);
spell(2, `получать=receive,recieve,receve,receeve;верить=believe,beleive,belive,beleve;отдельный=separate,seperate,separete,saparate;определённо=definitely,definately,definitly,defenitely;необходимый=necessary,neccessary,necesary,neccesary;адрес=address,adress,addres,adres;начало=beginning,begining,beggining,beginnig;календарь=calendar,calender,calandar,callendar;правительство=government,goverment,governmant,govenment;окружающая среда=environment,enviroment,envirment,environmant;библиотека=library,libary,librery,liberry;среда=Wednesday,Wensday,Wednsday,Wedensday;февраль=February,Febuary,Feburary,Februery;интересный=interesting,intresting,interesing,interessting;успешный=successful,succesful,successfull,sucessful;язык=language,langauge,languge,lenguage`);
spell(3, `приспосабливать=accommodate,accomodate,acommodate,acomodate;смущать=embarrass,embarass,embaras,emberrass;происходить=occur,ocur,occure,ocurr;происшествие=occurrence,occurence,ocurrence,occurrance;совесть=conscience,concience,consience,conscence;ритм=rhythm,rythm,rhytm,rhythym;очередь=queue,queu,qeue,quee;расписание=schedule,shedule,schedual,scedule;привилегия=privilege,priviledge,privelege,privilige;независимый=independent,independant,indipendent,independet;сознательный=conscious,concious,consious,consciouss;знакомство=acquaintance,aquaintance,acquaintence,aquantance;преувеличивать=exaggerate,exagerate,exaggarate,exadgerate;парламент=parliament,parlament,parliment,parlaiment`);

// Формы слов: слово=верно,ошибки
const forms = (lvl, ask, s) => s.split(';').forEach(r => { const [w, list] = r.split('='); const [ok, ...bad] = list.split(','); add(lvl, ask(w), ok, bad); });
const plural = w => `Множественное число слова «${w}»?`;
forms(1, plural, `cat=cats,cates,caties,cat's;box=boxes,boxs,boxies,box's;city=cities,citys,cityes,citis;baby=babies,babys,babyes,babis;child=children,childs,childrens,childes;man=men,mans,mens,manes;woman=women,womans,womens,womanes;tooth=teeth,tooths,teeths,toothes;foot=feet,foots,feets,footes;mouse=mice,mouses,mices,mousies;bus=buses,bus,busies,bus's;day=days,daies,dayes,day's`);
forms(2, plural, `leaf=leaves,leafs,leafes,leavs;knife=knives,knifes,knifs,knive;wife=wives,wifes,wifs,wive;potato=potatoes,potatos,potatoies,potato's;tomato=tomatoes,tomatos,tomaties,tomato's;sheep=sheep,sheeps,sheepes,shep;goose=geese,gooses,geeses,goosen;photo=photos,photoes,photies,photo's`);
forms(3, plural, `criterion=criteria,criterions,criterias,criterii;analysis=analyses,analysises,analysi,analyzes;crisis=crises,crisises,crisi,crisese;phenomenon=phenomena,phenomenons,phenomenas,phenomeni`);
const comp = w => `Сравнительная степень слова «${w}»?`;
forms(1, comp, `big=bigger,biger,more big,biggest;small=smaller,more small,smallier,smallest;good=better,gooder,more good,best;bad=worse,badder,more bad,worst;hot=hotter,hoter,more hot,hottest;happy=happier,happyer,more happier,happiest;tall=taller,more taller,talier,tallest`);
forms(2, comp, `easy=easier,easyer,more easier,easiest;nice=nicer,niceer,more nicer,nicest;thin=thinner,thiner,more thinner,thinnest;expensive=more expensive,expensiver,most expensive,more expensiver;interesting=more interesting,interestinger,most interesting,more interestinger;little=less,littler more,more little,least;many=more,manier,most,more many`);
const ing = w => `Как правильно пишется форма -ing глагола «${w}»?`;
forms(1, ing, `run=running,runing,runeing,runnning;sit=sitting,siting,siteing,sittying;make=making,makeing,makking,makyng;write=writing,writting,writeing,wrieting;swim=swimming,swiming,swimeing,swimmming;read=reading,readding,readeing,readyng;play=playing,plaing,playying,plaiing`);
forms(2, ing, `lie=lying,lieing,liing,lyeing;die=dying,dieing,diing,dyeing;begin=beginning,begining,begineing,beginnning;open=opening,openning,openeing,opning;stop=stopping,stoping,stopeing,stoppeing;come=coming,comming,comeing,comyng;see=seeing,seing,seying,seeeing;travel=travelling,travelleing,travveling,travellling`);
const third = w => `3-е лицо ед. числа (he/she) глагола «${w}»?`;
forms(1, third, `go=goes,gos,gose,goies;do=does,dos,dose,doies;have=has,haves,hase,havs;study=studies,studys,studyes,studis;watch=watches,watchs,watchies,watch's;play=plays,plaies,playes,play's`);
// Пропуски: предложение|верно|ошибки
const gap = (lvl, s) => s.trim().split('\n').forEach(l => { const [q, ok, ...bad] = l.split('|'); add(lvl, `Заполните пропуск: ${q}`, ok, bad); });
gap(1, `I ___ a student.|am|is|are|be
She ___ my sister.|is|am|are|be
They ___ at home.|are|is|am|be
This is ___ apple.|an|a|some|many
He has ___ dog.|a|an|some|any
___ are you from?|Where|Who|What|Which
I ___ like fish.|don't|doesn't|isn't|aren't
___ she speak English?|Does|Do|Is|Are
There ___ two books on the table.|are|is|am|be
My birthday is ___ May.|in|on|at|to
See you ___ Monday.|on|in|at|by
The lesson starts ___ 9 o'clock.|at|in|on|to
Look! It ___ now.|is raining|rains|rain|rained
We ___ to school every day.|go|goes|going|gone
I can ___.|swim|to swim|swimming|swims
This is Tom. ___ is my friend.|He|Him|His|She
Give the book to ___.|me|I|my|mine
___ car is red.|Her|She|Hers|Herself
How ___ water do you need?|much|many|few|long
How ___ friends have you got?|many|much|little|long`);
gap(2, `I ___ him yesterday.|saw|have seen|see|seen
She has lived here ___ 2010.|since|for|from|during
We have known each other ___ ten years.|for|since|during|from
While I ___, the phone rang.|was cooking|cooked|am cooking|cook
I have ___ been to London.|never|ever not|no|not never
If it rains, we ___ at home.|will stay|would stay|stayed|stays
You ___ smoke here. It's forbidden.|mustn't|don't have to|needn't|might not
It's Sunday: you ___ get up early.|don't have to|mustn't|can't|shouldn't to
He is good ___ maths.|at|in|on|for
I'm interested ___ history.|in|on|at|for
She is afraid ___ spiders.|of|from|by|at
It depends ___ the weather.|on|of|from|in
I enjoy ___ books.|reading|to read|read|to reading
I want ___ home.|to go|going|go|to going
There isn't ___ milk left.|any|some|no|none
He speaks English very ___.|well|good|goodly|nice
This is the ___ film I've ever seen.|best|better|most good|goodest
The man ___ lives next door is a doctor.|who|which|whose|whom
___ Nile is in Africa.|The|A|An|—
I'm looking forward to ___ you.|seeing|see|saw|have seen`);
gap(3, `If I ___ rich, I would travel.|were|am|will be|would be
If I had known, I ___ you.|would have told|would tell|will tell|had told
By next June I ___ my studies.|will have finished|will finish|finish|have finished
She said she ___ tired.|was|is being|be|been
The bridge ___ built in 1890.|was|has|did|had
I wish I ___ how to fly.|knew|know|will know|would know
You'd better ___ now.|leave|to leave|leaving|left
I'd rather ___ tea.|have|to have|having|had
Hardly ___ arrived when it began to snow.|had we|we had|did we|we have
Not only ___ late, but he also forgot the keys.|was he|he was|he is|did he
He suggested ___ a taxi.|taking|to take|take|to taking
I'm not used to ___ up so early.|getting|get|got|have got
You ___ have told me! I was waiting.|should|must|can|had better
It's high time we ___ home.|went|go|will go|have gone
No sooner had he left ___ she called.|than|when|then|that
___ of the two answers is correct.|Neither|None|No|Nor
The news ___ very good.|is|are|were|have
Despite ___ tired, he kept working.|being|of being|he was|to be
I'll call you as soon as I ___.|arrive|will arrive|would arrive|arriving
She must ___ the bus; she isn't here.|have missed|miss|to miss|had missed`);

// Словарь: слово=перевод
const words = (lvl, s) => { const l = rows(s); l.forEach(([en, ru]) => add(lvl, `Как переводится слово «${en}»?`, ru, mix(l.map(x => x[1]).filter(x => x !== ru)))); };
words(1, `apple=яблоко;bread=хлеб;chair=стул;table=стол;street=улица;bird=птица;weather=погода;morning=утро;evening=вечер;kitchen=кухня;bridge=мост;river=река;cloud=облако;key=ключ;snow=снег`);
words(2, `journey=путешествие;advice=совет;knowledge=знание;health=здоровье;neighbour=сосед;weight=вес;height=высота;quiet=тихий;quite=довольно;borrow=занимать;lend=одалживать;arrive=прибывать;improve=улучшать;decide=решать;enough=достаточно`);
words(3, `reluctant=неохотный;thorough=тщательный;though=хотя;through=сквозь;thought=мысль;acknowledge=признавать;obsolete=устаревший;inevitable=неизбежный;ambiguous=двусмысленный;deliberate=намеренный;eventually=в конце концов;actually=на самом деле;sensible=благоразумный;sensitive=чувствительный`);
verbs(2, `beat beat beaten;become became become;fight fought fought;hide hid hidden;hit hit hit;hurt hurt hurt;lead led led;lend lent lent;mean meant meant;ring rang rung;rise rose risen;shoot shot shot;shut shut shut;sink sank sunk;spend spent spent`);
verbs(3, `bend bent bent;bleed bled bled;flee fled fled;let let let;stick stuck stuck;sweep swept swept;swing swung swung`);
words(1, `window=окно;garden=сад;sister=сестра;brother=брат;winter=зима;summer=лето;spring=весна;autumn=осень;milk=молоко;cheese=сыр;horse=лошадь;cow=корова;forest=лес;island=остров;mountain=гора;shoes=обувь;shirt=рубашка;clock=часы;money=деньги;friend=друг;teacher=учитель;doctor=врач;flower=цветок;rain=дождь;night=ночь;breakfast=завтрак;dinner=ужин`);
words(2, `luggage=багаж;receipt=чек;ticket=билет;salary=зарплата;customer=покупатель;neighbourhood=окрестности;ceiling=потолок;floor=пол;valley=долина;behaviour=поведение;success=успех;failure=неудача;freedom=свобода;danger=опасность;opportunity=возможность;experience=опыт;purpose=цель;relative=родственник;citizen=гражданин;average=средний;ancient=древний;polite=вежливый;rude=грубый;complain=жаловаться;avoid=избегать;suggest=предлагать;refuse=отказываться`);
words(3, `compulsory=обязательный;reliable=надёжный;vulnerable=уязвимый;subtle=тонкий, едва заметный;meticulous=дотошный;abundant=обильный;scarce=дефицитный;tedious=нудный;hinder=препятствовать;enhance=усиливать;undermine=подрывать;comprehend=постигать;endeavour=стремление;resilience=стойкость;nevertheless=тем не менее;whereas=тогда как;hence=следовательно;likewise=аналогично;gratitude=благодарность;grievance=обида;hypothesis=гипотеза;threshold=порог;drawback=недостаток;outcome=исход;household=домохозяйство;wilderness=дикая местность`);
