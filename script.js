// diff 1 = iconic (early rounds), 2 = medium, 3 = tricky (late rounds). Careers as of mid-2026; open-ended "–" rows may have changed since.
const POOL = [
{name:"Lionel Messi",diff:1,aliases:["messi","leo messi"],clubs:[["Newell's Old Boys Youth","2000–2003"],["FC Barcelona","2004–2021"],["Paris Saint-Germain","2021–2023"],["Inter Miami CF","2023–"]]},
{name:"Cristiano Ronaldo",diff:1,aliases:["cristiano","cr7"],clubs:[["Sporting CP","2002–2003"],["Manchester United","2003–2009"],["Real Madrid","2009–2018"],["Juventus","2018–2021"],["Manchester United","2021–2022"],["Al Nassr","2023–"]]},
{name:"Neymar Jr",diff:1,aliases:["neymar"],clubs:[["Santos FC","2009–2013"],["FC Barcelona","2013–2017"],["Paris Saint-Germain","2017–2023"],["Al Hilal","2023–2025"],["Santos FC","2025–"]]},
{name:"Kylian Mbappé",diff:1,aliases:["mbappe"],clubs:[["AS Monaco","2015–2017"],["Paris Saint-Germain","2017–2024"],["Real Madrid","2024–"]]},
{name:"Zlatan Ibrahimović",diff:1,aliases:["zlatan","ibrahimovic"],clubs:[["Malmö FF","1999–2001"],["Ajax","2001–2004"],["Juventus","2004–2006"],["Inter Milan","2006–2009"],["Barcelona","2009–2010"],["AC Milan","2010–2012"],["Paris Saint-Germain","2012–2016"],["Manchester United","2016–2018"],["LA Galaxy","2018–2019"],["AC Milan","2020–2023"]]},
{name:"Ronaldinho",diff:1,aliases:["ronaldinho gaucho"],clubs:[["Grêmio","1998–2001"],["Paris Saint-Germain","2001–2003"],["FC Barcelona","2003–2008"],["AC Milan","2008–2011"],["Flamengo","2011–2012"],["Atlético Mineiro","2012–2014"],["Querétaro","2014–2015"],["Fluminense","2015"]]},
{name:"David Beckham",diff:1,aliases:["beckham"],clubs:[["Manchester United","1992–2003"],["Preston North End (loan)","1995"],["Real Madrid","2003–2007"],["LA Galaxy","2007–2012"],["AC Milan (loan)","2009"],["AC Milan (loan)","2010"],["Paris Saint-Germain","2013"]]},
{name:"Thierry Henry",diff:1,aliases:["henry"],clubs:[["AS Monaco","1994–1999"],["Juventus","1999"],["Arsenal","1999–2007"],["FC Barcelona","2007–2010"],["New York Red Bulls","2010–2014"]]},
{name:"Erling Haaland",diff:1,aliases:["haaland"],clubs:[["Bryne FK","2016–2017"],["Molde FK","2017–2019"],["RB Salzburg","2019–2020"],["Borussia Dortmund","2020–2022"],["Manchester City","2022–"]]},
{name:"Robert Lewandowski",diff:1,aliases:["lewandowski"],clubs:[["Znicz Pruszków","2006–2008"],["Lech Poznań","2008–2010"],["Borussia Dortmund","2010–2014"],["Bayern Munich","2014–2022"],["FC Barcelona","2022–"]]},
{name:"Ronaldo Nazário",diff:1,aliases:["ronaldo nazario","r9","nazario","the phenomenon"],clubs:[["Cruzeiro","1993–1994"],["PSV Eindhoven","1994–1996"],["FC Barcelona","1996–1997"],["Inter Milan","1997–2002"],["Real Madrid","2002–2007"],["AC Milan","2007–2008"],["Corinthians","2009–2011"]]},

{name:"Wayne Rooney",diff:2,aliases:["rooney"],clubs:[["Everton","2002–2004"],["Manchester United","2004–2017"],["Everton","2017–2018"],["DC United","2018–2019"]]},
{name:"Didier Drogba",diff:2,aliases:["drogba"],clubs:[["Le Mans","1998–2002"],["Guingamp","2002–2003"],["Olympique de Marseille","2003–2004"],["Chelsea","2004–2012"],["Shanghai Shenhua","2012–2013"],["Galatasaray","2013–2014"],["Chelsea","2014–2015"],["Montreal Impact","2015–2016"],["Phoenix Rising","2017–2018"]]},
{name:"Andrés Iniesta",diff:2,aliases:["iniesta"],clubs:[["FC Barcelona","2002–2018"],["Vissel Kobe","2018–2023"],["Emirates Club","2023–2024"]]},
{name:"Luka Modrić",diff:2,aliases:["modric"],clubs:[["Dinamo Zagreb","2003–2008"],["Tottenham Hotspur","2008–2012"],["Real Madrid","2012–2025"],["AC Milan","2025–"]]},
{name:"Sergio Ramos",diff:2,aliases:["ramos"],clubs:[["Sevilla FC","2004–2005"],["Real Madrid","2005–2021"],["Paris Saint-Germain","2021–2023"],["Sevilla FC","2023–2024"],["CF Monterrey","2025–"]]},
{name:"Frank Lampard",diff:2,aliases:["lampard"],clubs:[["West Ham United","1995–2001"],["Chelsea","2001–2014"],["Manchester City","2014–2015"],["New York City FC","2015–2016"]]},
{name:"Xavi Hernández",diff:2,aliases:["xavi","xavi hernandez"],clubs:[["FC Barcelona","1998–2015"],["Al Sadd","2015–2019"]]},
{name:"Paolo Maldini",diff:2,aliases:["maldini"],clubs:[["AC Milan","1984–2009"]]},
{name:"Kaká",diff:2,aliases:["kaka"],clubs:[["São Paulo FC","2001–2003"],["AC Milan","2003–2009"],["Real Madrid","2009–2013"],["AC Milan","2013–2014"],["Orlando City","2014–2017"]]},
{name:"Jamie Vardy",diff:2,aliases:["vardy"],clubs:[["Stocksbridge Park Steels","2007–2010"],["Halifax Town","2010–2011"],["Fleetwood Town","2011–2012"],["Leicester City","2012–2025"],["Cremonese","2025–"]]},
{name:"Riyad Mahrez",diff:2,aliases:["mahrez"],clubs:[["Quimper","2009–2010"],["Le Havre","2010–2014"],["Leicester City","2014–2018"],["Manchester City","2018–2023"],["Al Ahli","2023–"]]},
{name:"N'Golo Kanté",diff:2,aliases:["kante"],clubs:[["US Suresnes","2007–2010"],["JA Drancy","2010–2011"],["Boulogne","2011–2013"],["SM Caen","2013–2015"],["Leicester City","2015–2016"],["Chelsea","2016–2023"],["Al Ittihad","2023–2025"],["Fenerbahçe","2025–"]]},
{name:"Harry Kane",diff:2,aliases:["kane"],clubs:[["Tottenham Hotspur","2009–2011"],["Leyton Orient (loan)","2011"],["Millwall (loan)","2012"],["Norwich City (loan)","2012–2013"],["Leicester City (loan)","2013"],["Tottenham Hotspur","2013–2023"],["Bayern Munich","2023–"]]},
{name:"Sadio Mané",diff:2,aliases:["mane"],clubs:[["Génération Foot","2009–2011"],["Metz","2011–2012"],["RB Salzburg","2012–2014"],["Southampton","2014–2016"],["Liverpool","2016–2022"],["Bayern Munich","2022–2023"],["Al Nassr","2023–"]]},
{name:"Thomas Müller",diff:2,aliases:["muller","thomas muller"],clubs:[["Bayern Munich","2008–2025"],["Vancouver Whitecaps FC","2025–"]]},

{name:"Steven Gerrard",diff:3,aliases:["gerrard"],clubs:[["Liverpool","1998–2015"],["LA Galaxy","2015–2016"]]},
{name:"Mesut Özil",diff:3,aliases:["ozil","mesut ozil"],clubs:[["Schalke 04","2006–2008"],["Werder Bremen","2008–2010"],["Real Madrid","2010–2013"],["Arsenal","2013–2021"],["Fenerbahçe","2021–2022"],["İstanbul Başakşehir","2022–2023"]]},
{name:"Michael Essien",diff:3,aliases:["essien"],clubs:[["Liberty Professionals","1999–2000"],["Bastia","2000–2003"],["Olympique Lyonnais","2003–2005"],["Chelsea","2005–2014"],["Real Madrid (loan)","2012–2013"],["AC Milan","2014–2015"],["Panathinaikos","2015–2017"],["Persib Bandung","2017"],["Sanfrecce Hiroshima","2017–2018"]]},
{name:"Ian Wright",diff:3,aliases:["wright"],clubs:[["Crystal Palace","1985–1991"],["Arsenal","1991–1998"],["West Ham United","1998–1999"],["Nottingham Forest","1999"],["Celtic","2000"],["Burnley","2000"]]},
{name:"Troy Deeney",diff:3,aliases:["deeney"],clubs:[["Chelmsford City","2006–2007"],["Walsall","2007–2010"],["Watford","2010–2021"],["Birmingham City","2021–2023"],["Forest Green Rovers","2023–2024"]]},
{name:"Michail Antonio",diff:3,aliases:["antonio"],clubs:[["Tooting & Mitcham","2007–2008"],["Reading","2008–2010"],["Sheffield Wednesday","2010–2012"],["Nottingham Forest","2012–2014"],["West Ham United","2015–2025"]]},
{name:"Charlie Austin",diff:3,aliases:["austin"],clubs:[["Kintbury Rangers","2005–2007"],["Poole Town","2007–2009"],["Swindon Town","2009–2011"],["Burnley","2011–2013"],["Queens Park Rangers","2013–2016"],["Southampton","2016–2019"],["West Bromwich Albion","2019–2021"],["Queens Park Rangers","2021–2022"]]},
{name:"Emiliano Martínez",diff:3,aliases:["martinez","emi martinez","dibu martinez","dibu"],clubs:[["Independiente","2007–2010"],["Arsenal","2010–2020"],["Oxford United (loan)","2012"],["Sheffield Wednesday (loan)","2012–2013"],["Rotherham United (loan)","2014"],["Wolverhampton Wanderers (loan)","2015"],["Getafe (loan)","2017–2018"],["Aston Villa","2020–"]]},
{name:"Rickie Lambert",diff:3,aliases:["lambert"],clubs:[["Blackpool","2001–2005"],["Stockport County","2005–2006"],["Rochdale","2006–2007"],["Bristol Rovers","2007–2009"],["Southampton","2009–2014"],["Liverpool","2014–2015"],["West Bromwich Albion","2015–2016"],["Cardiff City","2016–2017"]]}
];
const COMPLIMENTS=["Nice work — proper football brain!","Great guess — you know your transfers.","Sharp eye! That's a tough career path to place.","Well played — spot on.","Excellent — you clearly follow the game closely."];
const PLAN=[[1,3],[2,4],[3,3]]; // [difficulty, how many] → 10 rounds, easy to hard
const SESSION_LENGTH=PLAN.reduce((s,p)=>s+p[1],0), MAX_GUESSES=4;
let sessionOrder,roundNum,score,current,guessesLeft,over,wrongGuesses;
const $=id=>document.getElementById(id);
const ladderEl=$('ladder'),livesEl=$('livesCount'),roundLabelEl=$('roundLabel'),scoreLabelEl=$('scoreLabel'),statusEl=$('status'),complimentEl=$('compliment'),chipsEl=$('guessChips'),guessBtn=$('guessBtn'),guessInput=$('guessInput'),giveUpBtn=$('giveUpBtn'),nextBtn=$('nextBtn'),noteEl=$('note'),modal=$('congratsModal');
$('footer').textContent=`${POOL.length} career paths, ${SESSION_LENGTH} rounds per game, easiest first. Pick a name from the suggestions or type your own.`;
$('playerList').innerHTML=POOL.map(p=>p.name).sort((a,b)=>a.localeCompare(b)).map(n=>`<option value="${n}">`).join('');

function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function startSession(){
  sessionOrder=PLAN.flatMap(([d,n])=>shuffle(POOL.filter(p=>p.diff===d)).slice(0,n));
  roundNum=0;score=0;guessesLeft=MAX_GUESSES;modal.className='modalOverlay';nextRound();
}
function nextRound(){
  roundNum++;current=sessionOrder[roundNum-1];
  over=false;wrongGuesses=[];
  statusEl.className='status';statusEl.textContent='';
  complimentEl.className='compliment';complimentEl.textContent='';
  chipsEl.innerHTML='';noteEl.textContent='';guessInput.value='';
  guessInput.disabled=false;guessBtn.disabled=false;
  giveUpBtn.style.display='inline-block';nextBtn.style.display='none';
  roundLabelEl.textContent=`Player ${roundNum} of ${SESSION_LENGTH}`;
  scoreLabelEl.textContent=`Score: ${score}`;
  render();guessInput.focus();
}
function shownCount(){
  const n=current.clubs.length;
  if(over) return n;
  return n;
}
function render(){
  livesEl.textContent=guessesLeft;
  const k=shownCount();
  ladderEl.innerHTML=current.clubs.map((c,i)=>i<k
    ?`<li class="revealed"><span class="club">${c[0]}</span><span class="years">${c[1]}</span></li>`
    :`<li class="locked">Hidden club — wrong guess unlocks more</li>`).join('');
}
function normalize(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')}
function lev(a,b){
  const d=Array.from({length:a.length+1},(_,i)=>[i]);
  for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[a.length][b.length];
}
function isCorrect(guess){
  const g=normalize(guess);if(!g)return false;
  return [current.name,...current.aliases].some(t=>{
    const n=normalize(t);
    return n===g||(n.length>=6&&g.length>=6&&lev(n,g)<=1); // tolerate one typo on longer names
  });
}
function endGame(win){
  over=true;guessInput.disabled=true;guessBtn.disabled=true;giveUpBtn.style.display='none';noteEl.textContent='';
  render();
  statusEl.className='status show '+(win?'win':'lose');
  const used=wrongGuesses.length+1;
  statusEl.innerHTML=win?`<b>${current.name}</b> — correct! Solved in ${used} guess${used===1?'':'es'}.`:`${guessesLeft<=0?'Out of guesses. ':''}The answer was <b>${current.name}</b>.`;
  if(win){
    score++;scoreLabelEl.textContent=`Score: ${score}`;
    complimentEl.textContent=COMPLIMENTS[Math.floor(Math.random()*COMPLIMENTS.length)];
    complimentEl.className='compliment show';
  }
  nextBtn.style.display='inline-block';
  nextBtn.textContent=roundNum<SESSION_LENGTH&&guessesLeft>0?'Next player →':'See final score';
  nextBtn.focus();
}
function showCongrats(){
  $('congratsTitle').textContent=guessesLeft<=0?'Game over':score===SESSION_LENGTH?'Congratulations — perfect round!':'Congratulations!';
  $('congratsBody').textContent=(guessesLeft<=0?`You ran out of guesses on player ${roundNum}. `:'')+`You scored ${score} out of ${SESSION_LENGTH}. `+(score===SESSION_LENGTH?"Flawless — you know your football.":score>=SESSION_LENGTH*.7?"Strong showing out there.":score>=SESSION_LENGTH*.4?"Decent run — go again and beat it.":"Tough round — time for a rematch.");
  modal.className='modalOverlay show';
}
function submitGuess(){
  if(over)return;
  const val=guessInput.value.trim();if(!val)return;
  const g=normalize(val);
  noteEl.textContent='';
  if(g==='ronaldo'){noteEl.textContent="There are two famous Ronaldos. Be more specific — this one's free.";guessInput.value='';return}
  if(wrongGuesses.includes(g)){noteEl.textContent="You've already tried that one — no guess used.";guessInput.value='';return}
  if(isCorrect(val)){endGame(true);return}
  wrongGuesses.push(g);
  const chip=document.createElement('span');chip.className='chip';chip.textContent=val;chipsEl.appendChild(chip);
  guessInput.value='';guessesLeft--;
  if(guessesLeft<=0){endGame(false);return}
  render();
}
guessBtn.addEventListener('click',submitGuess);
guessInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submitGuess()}});
giveUpBtn.addEventListener('click',()=>{if(over)return;guessesLeft--;endGame(false)});
nextBtn.addEventListener('click',()=>roundNum<SESSION_LENGTH&&guessesLeft>0?nextRound():showCongrats());
$('playAgainBtn').addEventListener('click',startSession);
startSession();
