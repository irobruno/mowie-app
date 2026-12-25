/* Conteúdo do Mówię.
   # id | título | subtítulo          começa uma lição (as unidades começam com ##)
   - polonês = português              item que vira cartão
   > quem: polonês = português        fala do diálogo ("Eu" é o aluno)
   ! título :: explicação             nota de uso real                                  */
const LANGS = {};
{
const RAW = String.raw`
### A1
## Primeiros passos
# oi | Oi e tchau | Cumprimentar sem parecer um robô
- Cześć = Oi / Tchau (informal)
- Dzień dobry = Bom dia / Boa tarde
- Dobry wieczór = Boa noite (ao chegar)
- Do widzenia = Até logo (formal)
- Na razie = Até mais (informal)
- Co słychać? = E aí, novidades?
- Jak się masz? = Como você está?
- Wszystko w porządku = Está tudo certo
- Dobranoc = Boa noite (ao ir dormir)
- Miłego dnia! = Tenha um bom dia!
> Marek: Cześć! Co słychać? = Oi! E aí, novidades?
> Eu: Cześć! Wszystko w porządku, a u ciebie? = Oi! Tudo certo, e com você?
> Marek: Też dobrze. Idę do pracy. = Também bem. Estou indo para o trabalho.
> Eu: Ja też. Na razie! = Eu também. Até mais!
> Marek: Miłego dnia! = Tenha um bom dia!
! Cześć serve para tudo :: Use cześć com amigos e colegas, tanto para chegar quanto para sair. Em loja, repartição, ônibus ou com desconhecidos, a regra é dzień dobry ao entrar e do widzenia ao sair. Não cumprimentar soa grosseiro.
! Pergunta que espera resposta :: No Brasil, "tudo bem?" é quase um oi. Na Polônia, jak się masz? é uma pergunta de verdade e pode vir uma resposta sincera. Para algo leve, prefira co słychać?

# prosze | Proszę, a palavra-coringa | Pedir, agradecer e se desculpar
- Proszę = Por favor / Aqui está / De nada
- Dziękuję = Obrigado
- Dzięki = Valeu
- Nie ma za co = De nada, imagina
- Przepraszam = Desculpe / Com licença
- Sorki = Foi mal
- Tak = Sim
- Nie = Não
- Nie szkodzi = Não foi nada
- Jasne = Claro
> Eu: Przepraszam, czy to miejsce jest wolne? = Com licença, este lugar está livre?
> Pani: Tak, proszę. = Sim, por favor.
> Eu: Dziękuję bardzo. = Muito obrigado.
> Pani: Nie ma za co. = De nada.
! Proszę tem quatro vidas :: Proszę é "por favor", "de nada", "aqui está" (ao entregar algo) e "pode entrar". Com tom de pergunta, proszę? vira "como disse?".
! Dzięki ou dziękuję? :: Dzięki é o "valeu" entre colegas. Com atendente, chefe ou pessoa mais velha, use dziękuję.

# ja | Quem sou eu | Nome, país e o verbo ser
- Mam na imię... = Meu nome é...
- Jak masz na imię? = Qual é o seu nome?
- Miło mi = Prazer
- Jestem z Brazylii = Sou do Brasil
- Jestem Brazylijczykiem = Sou brasileiro
- Skąd jesteś? = De onde você é?
- Mieszkam w Polsce = Moro na Polônia
- Pracuję w magazynie = Trabalho em um armazém
- Uczę się polskiego = Estou aprendendo polonês
- Jestem tu nowy = Sou novo aqui
> Ola: Cześć, jestem Ola. Jak masz na imię? = Oi, sou a Ola. Qual é o seu nome?
> Eu: Mam na imię Bruno. Miło mi. = Meu nome é Bruno. Prazer.
> Ola: Skąd jesteś? = De onde você é?
> Eu: Jestem z Brazylii, ale mieszkam w Polsce. = Sou do Brasil, mas moro na Polônia.
> Ola: Super! Dobrze mówisz po polsku. = Que legal! Você fala bem polonês.
> Eu: Dzięki, uczę się polskiego. = Valeu, estou aprendendo polonês.
! O "eu" some :: O verbo já mostra quem fala: jestem é "eu sou". Dizer ja jestem só faz sentido para dar ênfase, como "eu é que sou".
! Homem e mulher :: As formas do app estão no masculino. Uma mulher diz jestem Brazylijką e jestem tu nowa.

# niewiem | Não entendi | As frases que salvam conversas
- Nie rozumiem = Não entendo
- Nie wiem = Não sei
- Czy może pan powtórzyć? = O senhor pode repetir?
- Proszę mówić wolniej = Fale mais devagar, por favor
- Co to znaczy? = O que isso significa?
- Jak to się mówi po polsku? = Como se diz isso em polonês?
- Słabo mówię po polsku = Falo pouco polonês
- Czy mówi pani po angielsku? = A senhora fala inglês?
- Proszę to napisać = Escreva isso, por favor
- Już rozumiem = Agora entendi
> Pan: Poproszę dowód albo paszport. = Seu documento ou passaporte, por favor.
> Eu: Przepraszam, nie rozumiem. = Desculpe, não entendo.
> Pan: Dokument. Paszport. = Documento. Passaporte.
> Eu: Aha, już rozumiem. Proszę. = Ah, agora entendi. Aqui está.
> Pan: Dziękuję, wszystko w porządku. = Obrigado, está tudo certo.
! Pan e pani :: Com desconhecidos adultos, o polonês usa pan (senhor) e pani (senhora) com o verbo na terceira pessoa. É o "você" educado do dia a dia e não soa antiquado. Só passe para ty quando a pessoa propuser.

# liczby | Números e preços | Do zero ao caixa
- jeden = um
- dwa = dois
- trzy = três
- cztery = quatro
- pięć = cinco
- sześć = seis
- siedem = sete
- osiem = oito
- dziewięć = nove
- dziesięć = dez
- dwadzieścia = vinte
- sto = cem
- Ile to kosztuje? = Quanto custa isso?
- To za drogo = É caro demais
> Eu: Dzień dobry, ile to kosztuje? = Bom dia, quanto custa isso?
> Pani: Dwadzieścia pięć złotych. = Vinte e cinco zlótis.
> Eu: A ten mniejszy? = E este menor?
> Pani: Dziewięć złotych. = Nove zlótis.
> Eu: To poproszę ten mniejszy. = Então quero este menor, por favor.
! A moeda muda de forma :: 1 złoty, 2 a 4 złote, 5 em diante złotych. No caixa você vai ouvir quase sempre złotych. Os centavos são grosze ou groszy.
! Formando os números :: 11 a 19 terminam em -naście (piętnaście, 15). De 50 a 90, em -dziesiąt (pięćdziesiąt, 50). Vinte e cinco é direto: dwadzieścia pięć, sem "e".

## Dia a dia
# sklep | No mercado | Żabka, Biedronka e a pergunta da sacola
- Poproszę... = Eu queria... / Me dá... (educado)
- chleb = pão
- mleko = leite
- ser = queijo
- woda = água
- mięso = carne
- jajka = ovos
- torba = sacola
- paragon = nota fiscal, cupom
- Płacę kartą = Pago com cartão
- Płacę gotówką = Pago em dinheiro
- Czy jest...? = Tem...?
> Kasjerka: Dzień dobry. Czy potrzebna torba? = Bom dia. Precisa de sacola?
> Eu: Nie, dziękuję, mam swoją. = Não, obrigado, tenho a minha.
> Kasjerka: Ma pan aplikację? = O senhor tem o aplicativo?
> Eu: Nie mam. Płacę kartą. = Não tenho. Pago com cartão.
> Kasjerka: Proszę zbliżyć kartę. Paragon? = Aproxime o cartão, por favor. Quer a nota?
> Eu: Nie trzeba, dziękuję. = Não precisa, obrigado.
! Dziękuję pode ser "não" :: Quando oferecem algo e você responde só dziękuję, o polonês pode entender como "não, obrigado". Se você quer, diga tak, poproszę.
! Domingo sem comércio :: Na maioria dos domingos, os grandes mercados fecham por lei. Procure por niedziela handlowa, o domingo em que o comércio abre. Muitas lojas Żabka são exceção.

# jedzenie | Café e comida | Pedir, comer e pagar a conta
- kawa = café
- herbata = chá
- piwo = cerveja
- obiad = almoço, refeição principal
- śniadanie = café da manhã
- zupa = sopa
- kurczak = frango
- ziemniaki = batatas
- Poproszę kawę z mlekiem = Um café com leite, por favor
- Na miejscu czy na wynos? = Para comer aqui ou para levar?
- Poproszę rachunek = A conta, por favor
- Smacznego! = Bom apetite!
- Jestem głodny = Estou com fome
> Kelner: Dzień dobry, co podać? = Bom dia, o que vai querer?
> Eu: Poproszę zupę i kurczaka z ziemniakami. = Quero uma sopa e frango com batatas, por favor.
> Kelner: Coś do picia? = Algo para beber?
> Eu: Wodę niegazowaną, proszę. = Água sem gás, por favor.
> Kelner: Smacznego! = Bom apetite!
> Eu: Dziękuję. Poproszę rachunek. = Obrigado. A conta, por favor.
! Kawa vira kawę :: Quando a coisa é o alvo da ação (pedir, comprar, querer), palavras femininas em -a ganham -ę: kawa → poproszę kawę, woda → wodę. É o caso acusativo, o mais útil para começar.
! Bar mleczny :: O bar mleczny é um refeitório popular e barato, com comida caseira. Você pede no balcão, paga antes e devolve a louça.

# czas | Horas e dias | Marcar e não se atrasar
- Która godzina? = Que horas são?
- dzisiaj = hoje
- jutro = amanhã
- wczoraj = ontem
- rano = de manhã
- wieczorem = à noite
- poniedziałek = segunda-feira
- piątek = sexta-feira
- weekend = fim de semana
- teraz = agora
- później = mais tarde
- O której? = A que horas?
- Spóźnię się = Vou me atrasar
> Szef: Jutro zaczynamy o szóstej rano. = Amanhã começamos às seis da manhã.
> Eu: O której? O szóstej? = A que horas? Às seis?
> Szef: Tak, punktualnie o szóstej. = Sim, às seis em ponto.
> Eu: Dobrze, będę. A w piątek? = Certo, estarei lá. E na sexta?
> Szef: W piątek też rano. = Na sexta também de manhã.
! Horas são ordinais :: Em polonês se diz "à sexta": o szóstej (6h), o siódmej (7h), o ósmej (8h), o dziewiątej (9h), o dziesiątej (10h).
! Pegadinha do wpół :: Wpół do ósmej é "meia para as oito", ou seja, 7h30, e não 8h30. Na dúvida, confirme em números: siódma trzydzieści?

# bus | Ônibus, bonde e trem | Ir e vir pela cidade
- przystanek = ponto de ônibus
- autobus = ônibus
- tramwaj = bonde
- pociąg = trem
- dworzec = estação, rodoviária
- bilet = passagem, bilhete
- bilet ulgowy = passagem com desconto
- Gdzie jest przystanek? = Onde fica o ponto?
- Czy ten autobus jedzie do centrum? = Este ônibus vai para o centro?
- Muszę się przesiąść = Preciso fazer baldeação
- opóźniony = atrasado
> Eu: Przepraszam, czy ten autobus jedzie do centrum? = Com licença, este ônibus vai para o centro?
> Pan: Nie, musi pan jechać tramwajem. = Não, o senhor precisa ir de bonde.
> Eu: Gdzie jest przystanek? = Onde fica o ponto?
> Pan: Tam, po drugiej stronie ulicy. = Ali, do outro lado da rua.
> Eu: Dziękuję bardzo! = Muito obrigado!
! Valide o bilhete :: Em muitas cidades, comprar não basta: é preciso validar (skasować bilet) na maquininha ao entrar. O fiscal é o kontroler, e a multa se chama mandat.
! Iść e jechać :: Ir a pé é iść (idę). Ir de veículo é jechać (jadę). Dizer idę do Krakowa sugere que você vai caminhando.

# droga | Onde fica? | Achar o caminho
- Gdzie jest...? = Onde fica...?
- w lewo = à esquerda
- w prawo = à direita
- prosto = em frente
- tutaj = aqui
- tam = lá
- blisko = perto
- daleko = longe
- ulica = rua
- na rogu = na esquina
- Zgubiłem się = Eu me perdi
- toaleta = banheiro
> Eu: Przepraszam, gdzie jest apteka? = Com licença, onde fica a farmácia?
> Pani: Proszę iść prosto i potem w lewo. = Siga em frente e depois à esquerda.
> Eu: Czy to daleko? = É longe?
> Pani: Nie, blisko. Pięć minut. = Não, é perto. Cinco minutos.
> Eu: Super, dziękuję pani. = Ótimo, obrigado, senhora.
! Prosto, não "pronto" :: Prosto é "em frente". Já prosty é "simples" ou "reto".

## No trabalho
# pierwszy | Primeiro dia | Chegar, se apresentar, perguntar
- praca = trabalho
- szef = chefe
- kolega = colega
- umowa = contrato
- To mój pierwszy dzień = É o meu primeiro dia
- Gdzie jest szatnia? = Onde fica o vestiário?
- Co mam robić? = O que eu devo fazer?
- Czy możesz mi pokazać? = Você pode me mostrar?
- Tak dobrze? = Assim está bom?
- Zaraz wracam = Já volto
- Gotowe! = Pronto, feito!
> Eu: Dzień dobry, to mój pierwszy dzień. = Bom dia, é o meu primeiro dia.
> Kierownik: Witamy! Tu jest szatnia. = Bem-vindo! Aqui é o vestiário.
> Eu: Dziękuję. Co mam robić? = Obrigado. O que eu devo fazer?
> Kierownik: Najpierw szkolenie, potem linia trzecia. = Primeiro o treinamento, depois a linha três.
> Eu: Dobrze. Czy możesz mi pokazać? = Certo. Você pode me mostrar?
! Com o chefe, observe :: Em fábrica e armazém é comum todos se tratarem por ty (você). Em escritório e repartição, comece com pan ou pani e espere a outra pessoa propor o ty.

# polecenia | Instruções no galpão | Entender ordens de primeira
- Weź to = Pegue isto
- Podnieś = Levante
- Połóż tutaj = Coloque aqui (deitado)
- Postaw tam = Coloque lá (em pé)
- Chodź tutaj = Venha aqui
- Poczekaj chwilę = Espere um pouco
- Uważaj! = Cuidado!
- Szybciej = Mais rápido
- paczka = pacote
- karton = caixa de papelão
- paleta = palete
- wózek = carrinho
- ciężki = pesado
> Brygadzista: Weź ten karton i postaw tam. = Pegue esta caixa e coloque ali.
> Eu: Ten duży? = Esta grande?
> Brygadzista: Tak. Uważaj, jest ciężki! = Sim. Cuidado, é pesada!
> Eu: Dobra. Gdzie jest wózek? = Beleza. Onde está o carrinho?
> Brygadzista: Tam, obok palety. = Ali, ao lado do palete.
> Eu: Gotowe! Co teraz? = Pronto! E agora?
! O imperativo é normal :: Weź, daj, chodź parecem secos, mas são o jeito comum de falar no trabalho. Para suavizar, os poloneses acrescentam proszę ou transformam em pergunta: możesz mi pomóc?
! Położyć e postawić :: O polonês separa colocar deitado (położyć) de colocar em pé (postawić). Uma folha você połóż, uma garrafa você postaw.

# zmiana | Turno, pausa e salário | Horário, folga e dinheiro
- zmiana = turno
- przerwa = pausa, intervalo
- nadgodziny = horas extras
- wypłata = pagamento, salário
- urlop = férias
- wolne = folga
- nocka = turno da noite (coloquial)
- grafik = escala de trabalho
- O której jest przerwa? = A que horas é a pausa?
- Kiedy jest wypłata? = Quando sai o pagamento?
- Czy mogę wziąć wolne? = Posso tirar folga?
- Ile na godzinę? = Quanto por hora?
> Eu: O której jest przerwa? = A que horas é a pausa?
> Kasia: O dziesiątej, piętnaście minut. = Às dez, quinze minutos.
> Eu: A kiedy jest wypłata? = E quando sai o pagamento?
> Kasia: Dziesiątego. Masz nockę w tym tygodniu? = No dia dez. Você tem turno da noite esta semana?
> Eu: Tak, i chcę wziąć nadgodziny. = Sim, e quero fazer horas extras.
> Kasia: Pogadaj z szefem. = Fala com o chefe.
! Brutto e netto :: Salário anunciado costuma ser brutto (bruto). Pergunte ile na rękę?, literalmente "quanto na mão", para saber o líquido.
! Tipos de contrato :: Umowa o pracę é o vínculo mais completo, com férias pagas. Umowa zlecenie é mais flexível e em geral com menos direitos. Peça sempre uma cópia e leia antes de assinar.

# problem | Deu problema | Avisar, pedir ajuda, faltar
- Mam problem = Estou com um problema
- Pomóż mi = Me ajude
- Nie działa = Não funciona
- zepsuty = quebrado
- maszyna = máquina
- Zatrzymaj! = Pare (a máquina)!
- Boli mnie ręka = Meu braço está doendo
- Jestem chory = Estou doente
- Nie przyjdę dzisiaj = Não vou hoje
- rękawice = luvas
- wyjście ewakuacyjne = saída de emergência
> Eu: Szefie, mam problem. Maszyna nie działa. = Chefe, estou com um problema. A máquina não funciona.
> Szef: Co się stało? = O que aconteceu?
> Eu: Nie wiem, chyba jest zepsuta. = Não sei, acho que está quebrada.
> Szef: Nie dotykaj, zaraz przyjdę. = Não mexa, já vou aí.
> Eu: Dobrze, czekam. = Certo, estou esperando.
! L4, o atestado :: L4 (el cztery) é como todos chamam o atestado médico. Se ficar doente, avise o chefe e diga jestem na L4 quando o médico emitir.
! BHP :: BHP (be-ha-pe) é segurança do trabalho. Szkolenie BHP é o treinamento obrigatório do começo.

## Casa e documentos
# pokoj | Alugar um quarto | Visitar, perguntar e fechar
- mieszkanie = apartamento
- pokój = quarto
- łazienka = banheiro (de casa)
- kuchnia = cozinha
- łóżko = cama
- czynsz = aluguel, taxa mensal
- kaucja = caução
- właściciel = proprietário
- współlokator = colega de casa
- Szukam pokoju = Procuro um quarto
- Czy pokój jest wolny? = O quarto está disponível?
- Ile za miesiąc? = Quanto por mês?
> Eu: Dzień dobry, szukam pokoju. Czy pokój jest wolny? = Bom dia, procuro um quarto. O quarto está disponível?
> Właścicielka: Tak, jest wolny od pierwszego. = Sim, está livre a partir do dia primeiro.
> Eu: Ile za miesiąc? = Quanto por mês?
> Właścicielka: Tysiąc dwieście plus media. = Mil e duzentos mais as contas.
> Eu: A kaucja? = E a caução?
> Właścicielka: Jeden miesiąc. = Um mês.
! Media não é imprensa :: Em anúncio de aluguel, media são as contas de água, luz, gás e internet. Pergunte czy media są w cenie? (as contas estão no preço?).
! Peça o contrato :: Exija umowa najmu (contrato de aluguel) e visite antes de pagar a kaucja. Golpe com pagamento adiantado é comum em qualquer país.

# dom | Coisas da casa | Convivência e consertos
- klucz = chave
- drzwi = porta
- okno = janela
- pralka = máquina de lavar
- lodówka = geladeira
- ogrzewanie = aquecimento
- śmieci = lixo
- sprzątać = limpar, arrumar
- Zimno mi = Estou com frio
- Nie ma ciepłej wody = Não tem água quente
- Cicho, proszę = Silêncio, por favor
> Eu: Dzień dobry, nie ma ciepłej wody. = Bom dia, não tem água quente.
> Właściciel: Od kiedy? = Desde quando?
> Eu: Od wczoraj. I ogrzewanie nie działa. = Desde ontem. E o aquecimento não funciona.
> Właściciel: Dobrze, przyjdę wieczorem. = Certo, vou aí à noite.
> Eu: Dziękuję, bo zimno mi. = Obrigado, porque estou com frio.
! Nie ma + genitivo :: Nie ma é "não tem". O que falta muda de forma: jest woda (tem água) → nie ma wody (não tem água); jest chleb → nie ma chleba.
! Cisza nocna :: Das 22h às 6h vale, em geral, a cisza nocna, o silêncio noturno dos prédios. Os vizinhos levam a sério.

# urzad | Na repartição | PESEL, formulários e filas
- urząd = repartição pública
- dokument = documento
- wniosek = requerimento
- podpis = assinatura
- imię = nome
- nazwisko = sobrenome
- karta pobytu = cartão de residência
- zezwolenie na pracę = autorização de trabalho
- Chcę złożyć wniosek = Quero dar entrada no requerimento
- Potrzebuję numeru PESEL = Preciso do número PESEL
- Jakie dokumenty są potrzebne? = Quais documentos são necessários?
- Gdzie mam podpisać? = Onde devo assinar?
> Eu: Dzień dobry, potrzebuję numeru PESEL. = Bom dia, preciso do número PESEL.
> Urzędniczka: Ma pan paszport i umowę? = O senhor tem o passaporte e o contrato?
> Eu: Tak, proszę. Gdzie mam podpisać? = Sim, aqui estão. Onde devo assinar?
> Urzędniczka: Tutaj. Proszę wpisać imię i nazwisko. = Aqui. Escreva nome e sobrenome.
> Eu: Czy to wszystko? = Isso é tudo?
> Urzędniczka: Tak, proszę czekać. = Sim, aguarde, por favor.
! PESEL :: PESEL é o número de identificação da Polônia, parecido com o nosso CPF. Ele é usado em banco, saúde, impostos e contratos.
! Imię e nazwisko :: Nos formulários, imię é só o primeiro nome e nazwisko é o sobrenome. Trocar os dois é o erro clássico.

# bank | Banco, chip e internet | Contas e contratos
- konto = conta
- karta = cartão
- przelew = transferência
- hasło = senha
- telefon = telefone
- numer telefonu = número de telefone
- doładowanie = recarga
- ładowarka = carregador
- Chcę otworzyć konto = Quero abrir uma conta
- Jakie jest hasło do wifi? = Qual é a senha do wi-fi?
- Nie mam zasięgu = Estou sem sinal
> Eu: Dzień dobry, chcę otworzyć konto. = Bom dia, quero abrir uma conta.
> Doradca: Oczywiście. Poproszę paszport. = Claro. Seu passaporte, por favor.
> Eu: Proszę. Czy potrzebny jest PESEL? = Aqui está. É preciso ter PESEL?
> Doradca: Tak, i numer telefonu. = Sim, e o número de telefone.
> Eu: Dobrze, mam polski numer. = Certo, tenho um número polonês.
! BLIK :: BLIK é o "Pix polonês": um código de 6 dígitos gerado no app do banco para pagar, sacar ou transferir pelo telefone. Você vai ouvir mogę blikiem? (posso pagar com BLIK?).

## Gente e vida social
# rodzina | Família e gostos | Conversa de intervalo
- rodzina = família
- brat = irmão
- siostra = irmã
- dziewczyna = namorada, garota
- przyjaciel = amigo próximo
- Lubię muzykę = Gosto de música
- Nie lubię zimna = Não gosto de frio
- Co lubisz robić? = O que você gosta de fazer?
- Lubię grać w piłkę = Gosto de jogar bola
- Masz rodzeństwo? = Você tem irmãos?
- Tęsknię za domem = Sinto saudade de casa
> Tomek: Co lubisz robić po pracy? = O que você gosta de fazer depois do trabalho?
> Eu: Lubię grać w piłkę i słuchać muzyki. = Gosto de jogar bola e ouvir música.
> Tomek: Ja też! Masz tu rodzinę? = Eu também! Você tem família aqui?
> Eu: Nie, rodzina jest w Brazylii. = Não, a família está no Brasil.
> Tomek: Tęsknisz? = Sente saudade?
> Eu: Tak, ale lubię Polskę. = Sim, mas gosto da Polônia.
! Lubię muda na negação :: Lubię muzykę (acusativo), mas nie lubię muzyki (genitivo). Com "não", o objeto troca de forma. Isso vale para quase todo verbo.
! Kolega não é amigo íntimo :: Kolega é colega ou conhecido. Przyjaciel é amigo de verdade. Os poloneses usam essa palavra com cuidado.

# wyjscie | Sair com a galera | Convidar, aceitar e recusar
- Idziemy na piwo? = Vamos tomar uma cerveja?
- Masz czas? = Você tem tempo?
- Chętnie! = Com prazer!
- Nie mogę dzisiaj = Hoje não posso
- Może jutro? = Que tal amanhã?
- Gdzie się spotkamy? = Onde a gente se encontra?
- Na zdrowie! = Saúde!
- Fajnie = Legal
- Zależy = Depende
- Ja stawiam = Eu pago (a rodada)
> Kuba: Hej, idziemy na piwo? = Ei, vamos tomar uma cerveja?
> Eu: Nie mogę dzisiaj. Może jutro? = Hoje não posso. Que tal amanhã?
> Kuba: Spoko. Gdzie się spotkamy? = Beleza. Onde a gente se encontra?
> Eu: Przy dworcu, o siódmej? = Perto da estação, às sete?
> Kuba: Super. Ja stawiam! = Ótimo. Eu pago!
> Eu: Chętnie! = Com prazer!
! Na zdrowie, não "nostrovia" :: O brinde polonês é na zdrowie. Depois de um espirro também se diz na zdrowie, e olhar nos olhos ao brindar é de bom-tom.
! Beber na rua dá multa :: Consumir álcool em espaço público é, em geral, proibido e rende mandat (multa).

# wczoraj | Ontem e amanhã | Passado e futuro sem sofrer
- Byłem w pracy = Eu estava no trabalho
- Co robiłeś? = O que você fez? / estava fazendo?
- Pracowałem wczoraj = Trabalhei ontem
- Kupiłem telefon = Comprei um telefone
- Byłem zmęczony = Eu estava cansado
- Będę jutro = Estarei (lá) amanhã
- Będę pracować = Vou trabalhar
- Zrobię to później = Vou fazer isso mais tarde
- W zeszłym tygodniu = Na semana passada
- W przyszłym miesiącu = No mês que vem
> Ania: Co robiłeś w weekend? = O que você fez no fim de semana?
> Eu: W sobotę pracowałem, a w niedzielę byłem w domu. = No sábado trabalhei e no domingo fiquei em casa.
> Ania: Byłeś zmęczony? = Você estava cansado?
> Eu: Trochę. A ty, co robiłaś? = Um pouco. E você, o que fez?
> Ania: Byłam w kinie. = Fui ao cinema.
! O passado tem gênero :: Homem: byłem, robiłem, kupiłem. Mulher: byłam, robiłam, kupiłam. Falando com um homem: byłeś. Com uma mulher: byłaś.
! Verbos em dupla :: Robić é o processo (fazer, estar fazendo) e zrobić é o resultado (fazer e terminar). Robiłem obiad: eu estava fazendo o almoço. Zrobiłem obiad: o almoço está pronto.

# slang | Polonês de verdade | O que os livros não ensinam
- Spoko = De boa, beleza
- Dobra = Tá bom, ok
- No = É, aham (sim informal!)
- Nara = Falou, tchau
- Masakra = Que horror, que caos
- Serio? = Sério?
- Nie ma sprawy = Sem problema
- Ogarniam = Tô dando conta / Já entendi
- kasa = grana (também: caixa da loja)
- Daj spokój = Deixa disso / Para com isso
- Luz = Relaxa, tranquilo
- Jak leci? = Como vão as coisas?
> Kuba: Siema! Jak leci? = E aí! Como vão as coisas?
> Eu: Spoko. A u ciebie? = De boa. E você?
> Kuba: Masakra, zero kasy przed wypłatą. = Um caos, zero grana antes do pagamento.
> Eu: Serio? Mogę ci pożyczyć. = Sério? Posso te emprestar.
> Kuba: Daj spokój, ogarniam. = Deixa disso, eu dou conta.
> Eu: Dobra. Nara! = Tá bom. Falou!
! No não é "não" :: A maior pegadinha para brasileiros: no em polonês coloquial quer dizer "é", "aham". Não é nie. Se alguém disser no, no, está concordando com você.
! Você vai ouvir "kurwa" :: É o palavrão mais comum do país, usado como vírgula por muita gente. Saiba reconhecer, mas evite usar: com chefe, cliente ou idoso pega muito mal.

# sms | Mensagens e abreviações | Ler o celular como um local
- Gdzie jesteś? = Onde você está?
- Będę za 10 minut = Chego em 10 minutos
- Już jadę = Já estou indo (de carro ou ônibus)
- Zadzwonię później = Ligo mais tarde
- Oddzwoń = Me liga de volta
- Daj znać = Me avisa
- Do jutra = Até amanhã
- nwm = não sei (nie wiem)
- zw = já volto (zaraz wracam)
- pozdrawiam = abraços, saudações
> Szef: Dzień dobry, gdzie jesteś? = Bom dia, onde você está?
> Eu: Już jadę, będę za 10 minut. = Já estou indo, chego em 10 minutos.
> Szef: OK. Daj znać, jak będziesz. = OK. Me avisa quando chegar.
> Eu: Jasne. Przepraszam za spóźnienie. = Claro. Desculpe pelo atraso.
> Szef: Nie ma sprawy. = Sem problema.
! Mensagem sem acento :: No celular, muita gente escreve sem os sinais: bede za 10 min, dzieki, prosze. O app aceita respostas assim, mas mostra a forma certa.

## Imprevistos
# lekarz | Médico e farmácia | Explicar o que dói
- lekarz = médico
- apteka = farmácia
- Boli mnie głowa = Estou com dor de cabeça
- Boli mnie brzuch = Estou com dor de barriga
- gorączka = febre
- kaszel = tosse
- lek = remédio
- recepta = receita médica
- Mam uczulenie na... = Tenho alergia a...
- Źle się czuję = Estou me sentindo mal
- ubezpieczenie = seguro
> Eu: Dzień dobry, źle się czuję. = Bom dia, estou me sentindo mal.
> Lekarka: Co panu dolega? = O que o senhor está sentindo?
> Eu: Boli mnie głowa i mam gorączkę. = Estou com dor de cabeça e febre.
> Lekarka: Od kiedy? = Desde quando?
> Eu: Od dwóch dni. = Há dois dias.
> Lekarka: Wypiszę receptę. = Vou emitir uma receita.
! Boli mnie :: A estrutura é "me dói": boli mnie ząb (dente), boli mnie noga (perna), bolą mnie plecy (costas, plural).
! E-recepta :: A receita é eletrônica. Você recebe um código de 4 dígitos e, na farmácia, informa esse código e o PESEL.

# pomoc | Emergência | Poucas palavras, muita clareza
- Pomocy! = Socorro!
- Proszę wezwać karetkę = Chame uma ambulância, por favor
- policja = polícia
- straż pożarna = bombeiros
- wypadek = acidente
- pożar = incêndio
- Ukradziono mi telefon = Roubaram meu telefone
- Zgubiłem paszport = Perdi o passaporte
- Jestem ranny = Estou ferido
- Potrzebuję pomocy = Preciso de ajuda
> Operator: Numer alarmowy 112, słucham. = Emergência 112, pois não.
> Eu: Potrzebuję pomocy, był wypadek. = Preciso de ajuda, houve um acidente.
> Operator: Gdzie pan jest? = Onde o senhor está?
> Eu: Ulica Długa pięć. = Rua Długa, cinco.
> Operator: Czy ktoś jest ranny? = Alguém está ferido?
> Eu: Tak, jedna osoba. Proszę wezwać karetkę. = Sim, uma pessoa. Chame uma ambulância, por favor.
! 112 :: O número único de emergência na Polônia e em toda a União Europeia é o 112. Se travar no polonês, diga só o essencial: endereço, wypadek, karetka. Você também pode pedir po angielsku.

# znaki | Placas e avisos | Ler a cidade
- Wejście = Entrada
- Wyjście = Saída
- Pchać = Empurre
- Ciągnąć = Puxe
- Otwarte = Aberto
- Zamknięte = Fechado
- Nieczynne = Fora de serviço / Fechado
- Zakaz palenia = Proibido fumar
- Promocja = Promoção
- Uwaga! = Atenção!
- Wstęp wzbroniony = Entrada proibida
- Awaria = Pane, defeito
> Eu: Przepraszam, winda nie działa? = Com licença, o elevador não funciona?
> Ochroniarz: Nieczynne, awaria. = Fora de serviço, pane.
> Eu: A gdzie jest wyjście? = E onde fica a saída?
> Ochroniarz: Prosto i w prawo. = Em frente e à direita.
> Eu: Dziękuję, do widzenia. = Obrigado, até logo.
! Banheiros sem letra :: Nas portas dos banheiros, o triângulo é o masculino (męski) e o círculo é o feminino (damski).
`;

/* frase com [certa/errada/errada] = tradução :: por quê */
const CASES = String.raw`
Poproszę kaw[ę/a/ą]. = Um café, por favor. :: Acusativo: o que você pede. Feminino em -a vira -ę.
Piję herbat[ę/a/y]. = Bebo chá. :: Acusativo: o alvo do verbo. Feminino em -a vira -ę.
Nie mam czas[u/owi/em]. = Não tenho tempo. :: Genitivo: depois de "nie mam". Czas vira czasu.
Nie ma wod[y/a/ę]. = Não tem água. :: Genitivo: o que falta. Woda vira wody.
Nie ma chleb[a/em/ie]. = Não tem pão. :: Genitivo: o que falta. Chleb vira chleba.
Kawa z mlek[iem/o/a]. = Café com leite. :: Instrumental: depois de "z" (com). Mleko vira mlekiem.
Herbata z cukr[em/u/owi]. = Chá com açúcar. :: Instrumental: depois de "z" (com). Cukier vira cukrem.
Herbata bez cukr[u/em/ze]. = Chá sem açúcar. :: Genitivo: depois de "bez" (sem). Cukier vira cukru.
Jadę do prac[y/a/ą]. = Vou para o trabalho. :: Genitivo: depois de "do" (para). Praca vira pracy.
Jadę do Warszaw[y/a/ę]. = Vou para Varsóvia. :: Genitivo: depois de "do". Warszawa vira Warszawy.
Mieszkam w Warszaw[ie/a/y]. = Moro em Varsóvia. :: Locativo: lugar com "w" (em). Warszawa vira Warszawie.
Mieszkam w Pols[ce/ka/kę]. = Moro na Polônia. :: Locativo: lugar com "w". Polska vira Polsce.
Jestem z Brazyli[i/a/ę]. = Sou do Brasil. :: Genitivo: origem com "z" (de). Brazylia vira Brazylii.
Jestem w dom[u/em/a]. = Estou em casa. :: Locativo: lugar com "w". Dom vira domu.
Pracuję w magazyn[ie/em/y]. = Trabalho em um armazém. :: Locativo: lugar com "w". Magazyn vira magazynie.
Płacę kart[ą/ę/a]. = Pago com cartão. :: Instrumental: o meio usado. Karta vira kartą.
Płacę gotówk[ą/a/i]. = Pago em dinheiro. :: Instrumental: o meio usado. Gotówka vira gotówką.
Jadę tramwaj[em/u/a]. = Vou de bonde. :: Instrumental: meio de transporte. Tramwaj vira tramwajem.
Jadę autobus[em/u/ie]. = Vou de ônibus. :: Instrumental: meio de transporte. Autobus vira autobusem.
Szukam pokoj[u/em/a]. = Procuro um quarto. :: Genitivo: "szukać" (procurar) pede genitivo. Pokój vira pokoju.
Szukam prac[y/ę/ą]. = Procuro trabalho. :: Genitivo: "szukać" pede genitivo. Praca vira pracy.
Potrzebuję pomoc[y/ą/e]. = Preciso de ajuda. :: Genitivo: "potrzebować" pede genitivo. Pomoc vira pomocy.
Słucham muzyk[i/ę/a]. = Ouço música. :: Genitivo: "słuchać" pede genitivo. Muzyka vira muzyki.
Lubię muzyk[ę/i/ą]. = Gosto de música. :: Acusativo: o alvo do verbo. Muzyka vira muzykę.
Nie lubię muzyk[i/ę/ą]. = Não gosto de música. :: Com a negação, o acusativo vira genitivo: muzyki.
Mam brat[a/em/u]. = Tenho um irmão. :: Acusativo de gente (masculino): brat vira brata.
Mam siostr[ę/a/y]. = Tenho uma irmã. :: Acusativo: feminino em -a vira -ę.
Rozmawiam z szef[em/a/owi]. = Converso com o chefe. :: Instrumental: depois de "z" (com). Szef vira szefem.
Jestem kierowc[ą/a/ę]. = Sou motorista. :: Instrumental: profissão depois de "ser". Kierowca vira kierowcą.
Kupuję mięs[o/a/em]. = Compro carne. :: Acusativo: palavras neutras em -o não mudam.
Karton jest na pale[cie/tę/ta]. = A caixa está no palete. :: Locativo: posição com "na" (sobre). Paleta vira palecie.
Spotkamy się przy dworc[u/em/a]. = A gente se encontra perto da estação. :: Locativo: depois de "przy" (junto a). Dworzec vira dworcu.
Idę na przerw[ę/ie/a]. = Vou para a pausa. :: Acusativo: movimento com "na". Przerwa vira przerwę.
Jestem na przerw[ie/ę/a]. = Estou na pausa. :: Locativo: estar em algum lugar com "na". Przerwa vira przerwie.
Uczę się polski[ego/m/emu]. = Aprendo polonês. :: Genitivo: "uczyć się" pede genitivo. Polski vira polskiego.
Tęsknię za rodzin[ą/ę/y]. = Sinto saudade da família. :: Instrumental: depois de "tęsknić za". Rodzina vira rodziną.
`;

/* pares mínimos: palavra=sentido | palavra=sentido | o que ouvir */
const PAIRS = `
być=ser | bić=bater | y fica entre o "i" e o "ê"; i é o nosso "i"
czy=será que | trzy=três | tr antes do som de "tch"
proszę=por favor | prosię=leitão | sz é "ch" grave; si é "ch" bem agudo, sorrindo
wieś=aldeia | wiesz=você sabe | ś agudo no fim; sz grave no fim
laska=bengala | łaska=favor, graça | l normal; ł é o nosso "u"
paczka=pacote | pączka=sonho (doce, como objeto) | ą soa "on"
kot=gato | kąt=canto | ą soa "on"
my=nós | mi=para mim | y entre "i" e "ê"
syn=filho | sen=sono | y é mais fechado que e
płaszcz=casaco | płacz=choro | szcz são dois sons: "ch" + "tch"
bułka=pãozinho | półka=prateleira | b vibra; p não
leć=voe! | lecz=mas (formal) | ć agudo; cz grave
nic=nada | nić=linha de costura | c é "ts"; ć é "tch" agudo
cześć=oi | część=parte | ę soa "en"
kasza=grãos cozidos | Kasia=nome de mulher | sz grave; si agudo
sale=salas | szale=cachecóis | s de "sapo"; sz de "chá"
dom=casa | dym=fumaça | o aberto; y fechado
lata=anos | łata=remendo | l normal; ł é "u"`;

/* letra | som para brasileiros | exemplo | tradução */
const SOUNDS = `
ł | "u" de "água" | mały | pequeno
w | "v" de "vaca" | woda | água
j | "i" de "pai" | ja | eu
c | "ts" de "tsunami" | noc | noite
cz | "tch" de "tchau", mais grave | czas | tempo
ć / ci | "tch" agudo, com a boca sorrindo | ciepło | calor
sz | "ch" de "chuva", mais grave | szef | chefe
ś / si | "ch" agudo, quase um assobio | siedem | sete
rz / ż | "j" de "janela" | rzeka | rio
ź / zi | "j" agudo, sorrindo | zimno | frio
dż | "dj" de "Djavan" | dżem | geleia
dź / dzi | "dj" agudo, como "dia" no Sudeste | dzień | dia
ch / h | "rr" suave de "carro" | chleb | pão
ń / ni | "nh" de "ninho" | koń | cavalo
y | entre o "i" e o "ê" | syn | filho
ó / u | "u" de "uva" | pokój | quarto
ą | "on" de "bom", nasal | są | (eles) são
ę | "en" nasal; no fim da palavra, quase só "e" | ręka | mão, braço
r | vibrado, como em "caro" | rok | ano`;

const GUIDE = [
 ['Os 7 casos em uma frase', `<p>A palavra muda o final conforme o papel dela na frase. Você não precisa decorar tabelas: grave uma frase-modelo para cada caso.</p>`,
  [['Caso','Quando','Modelo'],['Nominativo','Quem faz','<b>Kawa</b> jest dobra'],['Acusativo','O alvo da ação','Piję <b>kawę</b>'],['Genitivo','Falta, posse, do, bez, od','Nie ma <b>kawy</b>'],['Instrumental','Com, meio, profissão','Ciasto z <b>kawą</b>'],['Locativo','Lugar: w, na, o','Mówię o <b>kawie</b>'],['Dativo','Para quem','Daj to <b>bratu</b>'],['Vocativo','Chamar alguém','<b>Szefie</b>!']],
  'Comece por acusativo, genitivo e locativo: eles aparecem o tempo todo no mercado, no trabalho e na rua.'],
 ['Gênero em dois segundos', `<p>Olhe a última letra da palavra no dicionário.</p>`,
  [['Termina em','Gênero','Exemplo'],['consoante','masculino','ten <b>dom</b>'],['-a','feminino','ta <b>praca</b>'],['-o, -e, -ę, -um','neutro','to <b>mleko</b>']],
  'Exceções úteis: kolega e kierowca terminam em -a, mas são masculinos; noc e sól terminam em consoante, mas são femininas.'],
 ['Być, ser e estar', `<p>Um verbo só para ser e estar.</p>`,
  [['Pessoa','Presente','Passado (homem)'],['eu','jestem','byłem'],['você','jesteś','byłeś'],['ele / o senhor','jest','był'],['nós','jesteśmy','byliśmy'],['vocês','jesteście','byliście'],['eles','są','byli']], ''],
 ['Mieć, chcieć, móc, musieć', `<p>Ter, querer, poder e precisar resolvem a maior parte das conversas.</p>`,
  [['','eu','você','ele, senhor'],['mieć','mam','masz','ma'],['chcieć','chcę','chcesz','chce'],['móc','mogę','możesz','może'],['musieć','muszę','musisz','musi']],
  'Padrão pronto: verbo + infinitivo. Muszę iść (preciso ir), mogę pomóc (posso ajudar), chcę kupić (quero comprar).'],
 ['Verbos em dupla (aspecto)', `<p>Quase todo verbo tem duas versões: processo e resultado.</p>`,
  [['Processo','Resultado','Sentido'],['robić','zrobić','fazer'],['kupować','kupić','comprar'],['pisać','napisać','escrever'],['płacić','zapłacić','pagar'],['brać','wziąć','pegar']],
  'Rotina e ações em andamento usam o processo. Uma ação única e terminada usa o resultado.'],
 ['O que não existe em polonês', `<p>Não há artigos: <i>dom</i> é "casa", "a casa" ou "uma casa". A ordem das palavras é flexível, porque o final já mostra quem faz o quê. Para perguntar, basta colocar <i>czy</i> na frente: <i>Masz czas</i> vira <i>Czy masz czas?</i></p>`, null, ''],
 ['Onde cai a força da palavra', `<p>Quase sempre na penúltima sílaba: <i>dzię-KU-ję</i>, <i>PRA-ca</i>. Por isso, quando a palavra ganha um final, a força anda: <i>pra-CO-wać</i>, mas <i>pra-co-WA-łem</i>.</p>`, null, ''],
];

const IMMERSE = [
 ['Easy Polish','YouTube','Entrevistas de rua com legenda em polonês e inglês. É o polonês que as pessoas falam de verdade.','easy polish'],
 ['Po Cudzemu','YouTube','Explicações claras de gramática e pronúncia, com exemplos do cotidiano.','po cudzemu learn polish'],
 ['1670','Série','Comédia satírica polonesa. Boa para ouvir ritmo e humor, com legenda.','1670 serial zwiastun'],
 ['Wielka woda','Série','Drama sobre a enchente de Wrocław em 1997. Bom para treinar com legenda em polonês.','wielka woda serial zwiastun'],
 ['Podcast Real Polish','Podcast','Histórias em polonês simples, faladas devagar. Ótimo para o caminho do trabalho.','real polish podcast'],
];

const SCENES = [
 ['Na loja Żabka','caixa de uma loja Żabka; o aluno compra pão, água e paga'],
 ['Primeiro dia na fábrica','supervisor de linha recebendo um funcionário novo'],
 ['Ver um quarto','proprietária mostrando um quarto para alugar'],
 ['Na repartição','atendente do urząd; o aluno precisa de PESEL'],
 ['Colega no intervalo','colega de trabalho simpático puxando conversa no intervalo, com linguagem coloquial'],
 ['Na farmácia','farmacêutica atendendo um cliente resfriado, sem dar orientação médica real'],
];

const LESSONS = [], UNITS = [];
let lv = '';
for (const line of (RAW + PL2).split('\n')) {
  const t = line.trim(); if (!t) continue;
  const L = LESSONS[LESSONS.length - 1];
  if (t.startsWith('### ')) lv = t.slice(4);
  else if (t.startsWith('## ')) UNITS.push({ t: t.slice(3), l: [], lv });
  else if (t.startsWith('# ')) { const [id, ti, s, cov] = t.slice(2).split(' | '); const n = { id, t: ti, s, cov, lv, items: [], dlg: [], tips: [] }; LESSONS.push(n); UNITS[UNITS.length - 1].l.push(n); }
  else if (t.startsWith('- ')) { const i = t.indexOf(' = '); L.items.push({ pl: t.slice(2, i), pt: t.slice(i + 3) }); }
  else if (t.startsWith('> ')) { const c = t.indexOf(': '), i = t.indexOf(' = '); L.dlg.push({ w: t.slice(2, c), pl: t.slice(c + 2, i), pt: t.slice(i + 3) }); }
  else if (t.startsWith('! ')) { const [a, b] = t.slice(2).split(' :: '); L.tips.push([a, b]); }
}
const CASEQ = CASES.trim().split('\n').map(l => {
  const [a, why] = l.split(' :: '), [s, pt] = a.split(' = '), m = s.match(/^(.*)\[(.+?)\](.*)$/), o = m[2].split('/');
  return { pre: m[1], post: m[3], ok: o[0], opts: o, pt, why, full: m[1] + o[0] + m[3], c: 'k:' + m[1] + o[0] };
});
const PAIRQ = PAIRS.trim().split('\n').map(l => { const [a, b, h] = l.split(' | '); return { a: a.split('='), b: b.split('='), h }; });
const SOUNDQ = SOUNDS.trim().split('\n').map(l => l.split(' | '));
LANGS.pl = {
  LESSONS, UNITS, CASEQ, PAIRQ, SOUNDQ, GUIDE, IMMERSE, SCENES, PRON: null,
  LN: { nome: 'polonês', Nome: 'Polonês', tts: 'pl-PL', cl: 'pl', re: /^pl/i, letras: 'żłęąśćńó', keys: 'ąćęłńóśźż', teste: 'Dzień dobry, uczę się polskiego.', ola: 'Cześć!', oi: 'Zaczynamy?', oi2: 'Vamos começar? Três respostas e sua semana fica pronta.', win: ['Świetnie!', 'Dobra robota!', 'Do przodu!'], tip: 'Como se usa na Polônia', diario: 'O que veio do Busuu, vídeo ou filme', src: ['Busuu', 'YouTube', 'Filme ou série', 'Podcast', 'Música', 'Conversa', 'Livro', 'Outro'], ex: 'chleb = pão\nNie ma sprawy = sem problema', niveis: [[0, 'Do zero'], [5, 'Já sei cumprimentar e contar'], [10, 'Já me viro no dia a dia'], [30, 'Já tenho o A1'], [60, 'Já tenho o A2']], gram: 'Finais das palavras', casos: ['Finais', 'Kawa ou kawę?', '–ę'], sons: ['Sons parecidos', 'Diferencie sz, si, cz, ć', 'sz ś'], aluno: 'brasileiros que vão morar e trabalhar na Polônia', ordem: 'O polonês aceita outras ordens, mas esta é a mais natural aqui.', grafia: ' Atenção aos sinais da grafia polonesa.' }
};
}
