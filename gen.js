/* Exercícios gerados na hora: combinam palavras e regras, então não acabam. */
const rnd = a => a[Math.random() * a.length | 0], cap = s => s[0].toUpperCase() + s.slice(1);
const T3 = s => s.trim().split('\n').map(l => l.split('|'));
/* nominativo|acusativo|genitivo|instrumental|português */
const NFOOD = T3(`
kawa|kawę|kawy|kawą|café
herbata|herbatę|herbaty|herbatą|chá
woda|wodę|wody|wodą|água
zupa|zupę|zupy|zupą|sopa
ryba|rybę|ryby|rybą|peixe
pizza|pizzę|pizzy|pizzą|pizza
sałata|sałatę|sałaty|sałatą|alface
ser|ser|sera|serem|queijo
chleb|chleb|chleba|chlebem|pão
kurczak|kurczaka|kurczaka|kurczakiem|frango
ryż|ryż|ryżu|ryżem|arroz
cukier|cukier|cukru|cukrem|açúcar
sok|sok|soku|sokiem|suco
mleko|mleko|mleka|mlekiem|leite
mięso|mięso|mięsa|mięsem|carne
piwo|piwo|piwa|piwem|cerveja
masło|masło|masła|masłem|manteiga
jajko|jajko|jajka|jajkiem|ovo`);
const NTHING = T3(`
telefon|telefon|telefonu|telefonem|telefone
samochód|samochód|samochodu|samochodem|carro
klucz|klucz|klucza|kluczem|chave
bilet|bilet|biletu|biletem|passagem
paszport|paszport|paszportu|paszportem|passaporte
rower|rower|roweru|rowerem|bicicleta
parasol|parasol|parasola|parasolem|guarda-chuva
pokój|pokój|pokoju|pokojem|quarto
praca|pracę|pracy|pracą|trabalho
torba|torbę|torby|torbą|sacola
kurtka|kurtkę|kurtki|kurtką|jaqueta
książka|książkę|książki|książką|livro
karta|kartę|karty|kartą|cartão
umowa|umowę|umowy|umową|contrato
mieszkanie|mieszkanie|mieszkania|mieszkaniem|apartamento
łóżko|łóżko|łóżka|łóżkiem|cama`);
/* nominativo|genitivo|locativo|para onde|onde */
const NPLACE = T3(`
sklep|sklepu|sklepie|para a loja|na loja
szkoła|szkoły|szkole|para a escola|na escola
bank|banku|banku|para o banco|no banco
apteka|apteki|aptece|para a farmácia|na farmácia
kino|kina|kinie|para o cinema|no cinema
szpital|szpitala|szpitalu|para o hospital|no hospital
biuro|biura|biurze|para o escritório|no escritório
fabryka|fabryki|fabryce|para a fábrica|na fábrica
magazyn|magazynu|magazynie|para o armazém|no armazém
miasto|miasta|mieście|para a cidade|na cidade
Kraków|Krakowa|Krakowie|para Cracóvia|em Cracóvia
Warszawa|Warszawy|Warszawie|para Varsóvia|em Varsóvia
Gdańsk|Gdańska|Gdańsku|para Gdańsk|em Gdańsk
Polska|Polski|Polsce|para a Polônia|na Polônia
hotel|hotelu|hotelu|para o hotel|no hotel`);
/* nominativo|instrumental|genitivo|português */
const NWITH = T3(`
brat|bratem|brata|com o irmão
siostra|siostrą|siostry|com a irmã
kolega|kolegą|kolegi|com o colega
szef|szefem|szefa|com o chefe
mama|mamą|mamy|com a mãe
sąsiad|sąsiadem|sąsiada|com o vizinho
lekarz|lekarzem|lekarza|com o médico
Ania|Anią|Ani|com a Ania
Tomek|Tomkiem|Tomka|com o Tomek`);
const NRIDE = T3(`
autobus|autobusem|autobusu|de ônibus
tramwaj|tramwajem|tramwaju|de bonde
pociąg|pociągiem|pociągu|de trem
taksówka|taksówką|taksówki|de táxi
rower|rowerem|roweru|de bicicleta
samochód|samochodem|samochodu|de carro`);
/* infinitivo|sentido|ja|ty|on|my|wy|oni|complemento */
const VPL = T3(`
mieszkać|morar|mieszkam|mieszkasz|mieszka|mieszkamy|mieszkacie|mieszkają|w Polsce
pracować|trabalhar|pracuję|pracujesz|pracuje|pracujemy|pracujecie|pracują|w fabryce
mówić|falar|mówię|mówisz|mówi|mówimy|mówicie|mówią|po polsku
robić|fazer|robię|robisz|robi|robimy|robicie|robią|obiad
jeść|comer|jem|jesz|je|jemy|jecie|jedzą|śniadanie
pić|beber|piję|pijesz|pije|pijemy|pijecie|piją|kawę
iść|ir a pé|idę|idziesz|idzie|idziemy|idziecie|idą|do sklepu
jechać|ir de veículo|jadę|jedziesz|jedzie|jedziemy|jedziecie|jadą|do pracy
mieć|ter|mam|masz|ma|mamy|macie|mają|czas
być|ser, estar|jestem|jesteś|jest|jesteśmy|jesteście|są|w domu
chcieć|querer|chcę|chcesz|chce|chcemy|chcecie|chcą|kupić chleb
móc|poder|mogę|możesz|może|możemy|możecie|mogą|pomóc
musieć|precisar|muszę|musisz|musi|musimy|musicie|muszą|już iść
lubić|gostar|lubię|lubisz|lubi|lubimy|lubicie|lubią|muzykę
czekać|esperar|czekam|czekasz|czeka|czekamy|czekacie|czekają|na autobus
czytać|ler|czytam|czytasz|czyta|czytamy|czytacie|czytają|książkę
kupować|comprar|kupuję|kupujesz|kupuje|kupujemy|kupujecie|kupują|chleb
gotować|cozinhar|gotuję|gotujesz|gotuje|gotujemy|gotujecie|gotują|zupę`);
const PPL = [['Ja', 'eu'], ['Ty', 'você'], ['On', 'ele'], ['My', 'nós'], ['Wy', 'vocês'], ['Oni', 'eles']];
const VPAST = { mieszkać: 'mieszka', pracować: 'pracowa', robić: 'robi', pić: 'pi', być: 'by', czekać: 'czeka', czytać: 'czyta', kupować: 'kupowa', gotować: 'gotowa' };
const gap = (pre, ok, others, post, pt, why) => { const o = shuf([...new Set(others)].filter(x => x !== ok)).slice(0, 2); return o.length < 2 ? null : { pre: pre + ' ', post, ok, opts: [ok, ...o], pt, why, full: pre + ' ' + ok + post, c: 'g:' + pre + ok }; };
const insP = n => /a$/.test(n[0]) ? n[0].slice(0, -1) + 'ą' : (x => x + (/[kg]$/.test(x) ? 'iem' : 'em'))(n[1].slice(0, -1));
const GPL = [
  () => { const n = rnd([...NFOOD, ...NTHING]), f = rnd([['Kupuję', 'Compro'], ['Lubię', 'Gosto de'], ['Mam', 'Tenho']]); return gap(f[0], n[1], n.slice(0, 4), '.', `${f[1]} ${n[4]}.`, `Acusativo: o alvo do verbo. ${cap(n[0])} ${n[0] === n[1] ? 'não muda aqui' : 'vira ' + n[1]}.`); },
  () => { const n = rnd([...NFOOD, ...NTHING]), f = rnd([['Nie mam', 'Não tenho'], ['Nie ma', 'Não tem'], ['Szukam', 'Procuro'], ['Potrzebuję', 'Preciso de']]); return gap(f[0], n[2], n.slice(0, 4), '.', `${f[1]} ${n[4]}.`, `Genitivo depois de "${f[0].toLowerCase()}": ${n[0]} vira ${n[2]}.`); },
  () => { const n = rnd(NFOOD.filter(x => /^(ser|masło|mięso|jajko|sałata|ryba|kurczak)$/.test(x[0]))); return gap('Jem chleb z', n[3], n.slice(0, 4), '.', `Como pão com ${n[4]}.`, `Instrumental depois de "z" (com): ${n[0]} vira ${n[3]}.`); },
  () => { const n = rnd(NPLACE); return gap(n[0] === n[0].toLowerCase() ? rnd(['Idę do', 'Jadę do']) : 'Jadę do', n[1], [...n.slice(0, 3), insP(n)], '.', `Vou ${n[3]}.`, `Genitivo depois de "do" (para): ${n[0]} vira ${n[1]}.`); },
  () => { const n = rnd(NPLACE); return gap(rnd(['Jestem w', 'Pracuję w', 'Byłem w']), n[2], [...n.slice(0, 3), insP(n)], '.', `Lugar: ${n[4]}.`, `Locativo: estar em um lugar. ${cap(n[0])} vira ${n[2]}.`); },
  () => { const n = rnd(NWITH); return gap(rnd(['Rozmawiam z', 'Mieszkam z', 'Idę z']), n[1], n.slice(0, 3), '.', `${cap(n[3])}.`, `Instrumental depois de "z" (com): ${n[0]} vira ${n[1]}.`); },
  () => { const n = rnd(NRIDE); return gap(rnd(['Jadę', 'Jedziemy', 'Wracam']), n[1], n.slice(0, 3), '.', `Transporte: ${n[3]}.`, `Instrumental mostra o meio: ${n[0]} vira ${n[1]}.`); }
];
const verbPL = () => { const v = rnd(VPL), i = Math.random() * 6 | 0, st = VPAST[v[0]], past = st && (isDone('wczoraj') || LV() !== 'A1') && Math.random() < .4, f = past ? ['łem', 'łeś', 'ł', 'liśmy', 'liście', 'li'].map(e => st + e) : v.slice(2, 8), p = PPL[i]; return gap((past ? 'Wczoraj ' + p[0].toLowerCase() : p[0]), f[i], f, ' ' + v[8] + '.', `${v[0]} (${v[1]}), ${p[1]}, ${past ? 'passado' : 'presente'}`, `Ja ${f[0]}, ty ${f[1]}, on ${f[2]}, my ${f[3]}, wy ${f[4]}, oni ${f[5]}.`); };

/* inglês: base|com s|passado|-ing|complementos */
const VEN = T3(`
work|works|worked|working|at a hotel;at night;on Saturdays
live|lives|lived|living|in London;near the park;with my parents
play|plays|played|playing|soccer;the guitar;video games
study|studies|studied|studying|English;at home;every day
watch|watches|watched|watching|TV;a movie;the news
like|likes|liked||coffee;this song;pizza
want|wants|wanted||a new car;some water;help
need|needs|needed||money;more time;a new phone
have|has|had||a dog;a problem;a meeting
go|goes|went|going|to school;to the gym;home early
eat|eats|ate|eating|breakfast;at work;fish
drink|drinks|drank|drinking|tea;a lot of water;coffee
speak|speaks|spoke|speaking|Spanish;with the boss;on the phone
buy|buys|bought|buying|bread;clothes online;a ticket
make|makes|made|making|dinner;coffee;mistakes
do|does|did|doing|the dishes;homework;exercise
read|reads|read|reading|a book;the news;in bed
write|writes|wrote|writing|emails;a letter;the report
sleep|sleeps|slept|sleeping|late;well;on the couch
drive|drives|drove|driving|to work;a bus;fast
cook|cooks|cooked|cooking|dinner;chicken;on Sundays
clean|cleans|cleaned|cleaning|the house;the kitchen;the car
help|helps|helped|helping|my mother;the neighbors;at home
call|calls|called|calling|the doctor;Ana;the hotel
travel|travels|traveled|traveling|by train;alone;to Europe
wait|waits|waited|waiting|for the bus;here;at the door`);
const SEN = [['I', 'I', 0], ['You', 'you', 1], ['He', 'he', 2], ['She', 'she', 2], ['We', 'we', 1], ['They', 'they', 1], ['My brother', 'my brother', 2], ['Ana', 'Ana', 2], ['The children', 'the children', 1], ['Tom and Ana', 'Tom and Ana', 1], ['My friends', 'my friends', 1], ['The teacher', 'the teacher', 2]];
const BE = ['am', 'are', 'is'], WAS = ['was', 'were', 'was'], ADJ = ['tired', 'happy', 'at home', 'at work', 'late', 'hungry', 'ready', 'busy', 'in the kitchen', 'from Brazil', 'married', 'sick'];
/* cada tempo dá três formas; "le" é a aula que libera */
const TEN = [
  { le: 'en1', n: 'to be no presente', w: 'I am; you, we, they are; he, she, it is.', f(s) { const a = rnd(ADJ), b = BE[s[2]]; return { a: [s[0], b, a], q: [cap(b), s[1], a], n: `${s[0]} ${b} not ${a}.`, o: BE }; } },
  { le: 'en8', n: 'simple present', w: 'He, she e it levam -s na afirmativa; na negativa e na pergunta, o does leva o -s.', f(s) { const v = rnd(VEN), c = rnd(v[4].split(';')), t = s[2] === 2, d = t ? 'does' : 'do'; return { a: [s[0], v[t ? 1 : 0], c], q: [cap(d), s[1], v[0] + ' ' + c], n: `${s[0]} ${d} not ${v[0]} ${c}.`, o: [v[0], v[1], 'is ' + v[0]], v: v[0] }; } },
  { le: 'en16', n: 'present continuous', w: 'To be + verbo com -ing.', f(s) { const v = rnd(VEN.filter(x => x[3])), c = rnd(v[4].split(';')).replace(/^(every day|on Saturdays|on Sundays)$/, 'now'), b = BE[s[2]]; return { a: [s[0], b + ' ' + v[3], c], q: [cap(b), s[1], v[3] + ' ' + c], n: `${s[0]} ${b} not ${v[3]} ${c}.`, o: [b + ' ' + v[3], v[3], b + ' ' + v[0]], v: v[0] }; } },
  { le: 'en19', n: 'to be no passado', w: 'I, he, she, it was; you, we, they were.', f(s) { const a = rnd(ADJ.slice(0, 9)), b = WAS[s[2]]; return { a: [s[0], b, a + ' yesterday'], q: [cap(b), s[1], a + ' yesterday'], n: `${s[0]} ${b} not ${a} yesterday.`, o: ['was', 'were', 'did'] }; } },
  { le: 'en22', n: 'simple past', w: 'Afirmativa: verbo no passado. Com did e didn\'t, o verbo volta à forma pura.', f(s) { const v = rnd(VEN), c = rnd(v[4].split(';')).replace(/^every day$/, 'a lot'), y = /on S/.test(c) ? '' : ' last week'; return { a: [s[0], v[2], c + y], q: ['Did', s[1], v[0] + ' ' + c + y], n: `${s[0]} did not ${v[0]} ${c}${y}.`, o: [v[2], v[1], 'was ' + v[0]], v: v[0] }; } },
  { le: 'en23', n: 'going to', w: 'To be + going to + verbo puro.', f(s) { const v = rnd(VEN), c = rnd(v[4].split(';')), b = BE[s[2]]; return { a: [s[0], `${b} going to ${v[0]}`, c], q: [cap(b), s[1], `going to ${v[0]} ${c}`], n: `${s[0]} ${b} not going to ${v[0]} ${c}.`, o: [`${b} going to ${v[0]}`, `going to ${v[0]}`, `${b} go to ${v[0]}`], v: v[0] }; } },
  { le: 'en24', n: 'futuro com will', w: 'Will não muda e vem com o verbo puro.', f(s) { const v = rnd(VEN), c = rnd(v[4].split(';')); return { a: [s[0], 'will ' + v[0], c], q: ['Will', s[1], v[0] + ' ' + c], n: `${s[0]} will not ${v[0]} ${c}.`, o: ['will ' + v[0], 'will to ' + v[0], 'will ' + v[1]], v: v[0] }; } }
];
/* tempos de cada pilar */
const PTEN = { p1: [0], p3: [1], p4: [1], p5: [2], p7: [3, 4], p8: [5, 6] };
const tenses = () => { const t = TEN.filter((x, i) => !i || isDone(x.le) || Object.keys(PTEN).some(p => PTEN[p].includes(i) && pilOk(p)) || LV() !== 'A1' && LEVELS.indexOf(LV()) > LEVELS.indexOf(lesson(x.le).lv)); return t; };
const genEN = (T = rnd(tenses())) => { const x = T.f(rnd(SEN)), o = [...new Set([x.a[1], ...x.o])]; return o.length < 3 ? null : { pre: x.a[0] + ' ', post: ' ' + x.a[2] + '.', ok: x.a[1], opts: [x.a[1], ...o.filter(y => y !== x.a[1]).slice(0, 2)], pt: `${cap(T.n)}${x.v ? ', verbo ' + x.v : ''}`, why: T.w, full: x.a.join(' ') + '.', c: 'g:' + T.le }; };
const genWR = (T = rnd(tenses())) => { const x = T.f(rnd(SEN)), k = rnd(['n', 'q']), A = x.a.join(' ') + '.'; return { k, q: A, a: [k === 'n' ? x.n : x.q.join(' ') + '?'], c: 'g:' + T.le + k }; };
const IRR = 'be was|become became|begin began|break broke|bring brought|build built|buy bought|catch caught|choose chose|come came|cut cut|do did|draw drew|drink drank|drive drove|eat ate|fall fell|feel felt|fight fought|find found|fly flew|forget forgot|get got|give gave|go went|grow grew|have had|hear heard|hold held|keep kept|know knew|leave left|lend lent|lose lost|make made|mean meant|meet met|pay paid|put put|read read|ride rode|ring rang|run ran|say said|see saw|sell sold|send sent|sing sang|sit sat|sleep slept|speak spoke|spend spent|stand stood|steal stole|swim swam|take took|teach taught|tell told|think thought|throw threw|understand understood|wake woke|wear wore|win won|write wrote'.split('|').map(x => x.split(' '));
const verbEN = () => { const [b, p] = rnd(IRR), reg = b + (b.endsWith('e') ? 'd' : 'ed'), o = [p, reg, ...shuf(IRR).slice(0, 3).map(x => x[1]), b].filter((x, i, a) => a.indexOf(x) === i && (x === p || !(p === b && x === b))); return { pre: 'Yesterday: ', post: '', ok: p, opts: [p, ...o.filter(x => x !== p).slice(0, 2)], pt: `Qual é o passado de ${b}?`, why: `${b}, ${p}`, full: `${b}, ${p}`, c: 'i:' + b }; };
const many = (n, f) => { const o = [], s = new Set(); for (let i = 0; i < n * 30 && o.length < n; i++) { const x = f(), k = x && (x.full || x.q + x.k); if (x && !s.has(k)) { s.add(k); o.push(x); } } return o; };

/* números por extenso, até 999 */
const N0 = { pl: ['zero jeden dwa trzy cztery pięć sześć siedem osiem dziewięć dziesięć jedenaście dwanaście trzynaście czternaście piętnaście szesnaście siedemnaście osiemnaście dziewiętnaście', '- - dwadzieścia trzydzieści czterdzieści pięćdziesiąt sześćdziesiąt siedemdziesiąt osiemdziesiąt dziewięćdziesiąt', '- sto dwieście trzysta czterysta pięćset sześćset siedemset osiemset dziewięćset'], en: ['zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen', '- - twenty thirty forty fifty sixty seventy eighty ninety'] };
function numText(n) { const [u, t, h] = N0[LG].map(x => x.split(' ')), two = m => m < 20 ? u[m] : t[m / 10 | 0] + (m % 10 ? (LG === 'pl' ? ' ' : '-') + u[m % 10] : ''), c = n / 100 | 0, r = n % 100; if (!c) return two(r); return LG === 'pl' ? h[c] + (r ? ' ' + two(r) : '') : u[c] + ' hundred' + (r ? ' and ' + two(r) : ''); }
function genNum() { const max = LV() === 'A1' ? 100 : 999, n = 1 + Math.random() * max | 0, near = [n + 10, n - 10, n + 1, n - 1, n < 20 && n > 12 ? (n - 10) * 10 : 0, n % 10 && n > 10 && n < 100 ? +String(n).split('').reverse().join('') : 0, n + 100].filter(x => x > 0 && x <= 999 && x !== n); return { n, t: numText(n), o: shuf([n, ...shuf([...new Set(near)]).slice(0, 3)]) }; }
