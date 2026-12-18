const _EMAIL = "anonymousgary42@gmail.com";
const _PASSWORD = "Btc@5050";
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let credits = 3000000;
let betRecords = [
  {name:"Royal Fortune",date:"Dec 15, 2026",bet:50,result:"Won",status:"Won"},
  {name:"Lucky Dice",date:"Dec 14, 2026",bet:25,result:"Lost",status:"Lost"},
  {name:"Blackjack",date:"Dec 13, 2026",bet:100,result:"Won",status:"Won"},
  {name:"Neon Nights",date:"Dec 12, 2026",bet:50,result:"Won",status:"Won"},
  {name:"Golden City vs River Town",date:"Dec 11, 2026",bet:75,result:"Lost",status:"Lost"}
];
let transactions = [
  {ref:"AFG--004821",type:"Game credit award",date:"Dec 15, 2026",amount:"+250,000 ",status:"Completed"},
  {ref:"AFG--004820",type:"Casino round",date:"Dec 15, 2026",amount:"−500,000 ",status:"Completed"},
  {ref:"AFG--004819",type:"Sports bet",date:"Dec 14, 2026",amount:"−250,000 ",status:"Completed"}
];
let currentGame = "slots";
let currentGameName = "Royal Fortune";
let toastTimer;

function toast(message){
  const el=$("#toast"); el.textContent=message; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
}
function showPage(page){
  $$(".page").forEach(p=>p.classList.remove("active"));
  const target=$("#page-"+page); if(target) target.classList.add("active");
  $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
  $("#pageCrumb").textContent=({overview:"Overview",casino:"Casino",sports:"Sportsbook",bets:"My bets",transactions:"Transactions",withdraw:"Withdrawal ",profile:"My profile",settings:"Settings",about:"About this "})[page]||"Overview";
  $("#sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
function addTransaction(type,amount,status="Completed"){
  const ref="AFG--"+Math.floor(100000+Math.random()*899999);
  transactions.unshift({ref,type,date:new Date().toLocaleDateString("en-US",{month:"short",day:"2-digit",year:"numeric"}),amount,status});
  renderTransactions(); renderRecent();
  return ref;
}
function renderTransactions(){
  $("#transactionTable").innerHTML=transactions.map(t=>`<tr><td class="table-muted">${t.ref}</td><td>${t.type}</td><td class="table-muted">${t.date}</td><td>${t.amount}</td><td><span class="status-badge ${t.status==="Processing"?"pending":""}">${t.status} · </span></td></tr>`).join("");
}
function renderBets(filter="all"){
  const list=filter==="all"?betRecords:betRecords.filter(b=>b.status===filter);
  $("#betTable").innerHTML=list.map(b=>`<tr><td>${b.name}</td><td class="table-muted">${b.date}</td><td>${b.bet} </td><td>${b.result==="Won"?"+":"−"}${b.result==="Won"?b.bet*1.8:b.bet} </td><td><span class="status-badge ${b.status==="Lost"?"lost":""}">${b.status}</span></td></tr>`).join("")||'<tr><td colspan="5">No matching  bets.</td></tr>';
  $("#totalBets").textContent=24+betRecords.length-5;
}
function renderRecent(){
  const items=transactions.slice(0,4);
  $("#recentActivity").innerHTML=items.map(t=>`<div class="activity-item"><div class="activity-symbol">${t.type.includes("withdraw")?"⇄":t.type.includes("Game")?"✧":"♠"}</div><div class="activity-copy"><b>${t.type}</b><small>${t.date} · ${t.ref}</small></div><div class="activity-amount">${t.amount}</div></div>`).join("");
}
function updateCredits(){
  ["casinoCredits","sportsCredits"].forEach(id=>{const el=$("#"+id);if(el)el.textContent=credits.toLocaleString();});
}
function login(){
  const email=$("#email").value.trim(), password=$("#password").value;
  if(email===_EMAIL && password===_PASSWORD){
    $("#loginScreen").classList.add("hidden"); $("#appShell").classList.remove("hidden");
    showPage("overview"); toast("Welcome to the , Carey."); return;
  }
  $("#loginError").textContent="Those  credentials don't match. Use the sample access details below.";
}
$("#loginForm").addEventListener("submit",e=>{e.preventDefault();login();});
$("#togglePassword").addEventListener("click",()=>{const p=$("#password");p.type=p.type==="password"?"text":"password";$("#togglePassword").textContent=p.type==="password"?"Show":"Hide";});
$("#copyCredentials").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(`${_EMAIL}\n${_PASSWORD}`);toast(" credentials copied.");}catch(e){toast("Email: "+_EMAIL+" · Password: "+_PASSWORD);}});
$("#logoutBtn").addEventListener("click",()=>{$("#appShell").classList.add("hidden");$("#loginScreen").classList.remove("hidden");$("#password").value=_PASSWORD;toast("You have logged out.");});
$$("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#notificationsBtn").addEventListener("click",()=>toast("You're all caught up."));
$$("[data-close]").forEach(b=>b.addEventListener("click",()=>$("#"+b.dataset.close).classList.add("hidden")));
$$(".category-tab").forEach(tab=>tab.addEventListener("click",()=>{
  $$(".category-tab").forEach(t=>t.classList.toggle("active",t===tab));
  $$(".game-card").forEach(card=>card.classList.toggle("hidden",tab.dataset.filter!=="all"&&card.dataset.category!==tab.dataset.filter));
}));
$("#betFilter").addEventListener("change",e=>renderBets(e.target.value));

function openGame(game){
  currentGame=game;
  currentGameName=game==="blackjack"?"Blackjack":game==="roulette"?"Gold Roulette":game==="dice"?"Lucky Dice":"Royal Fortune";
  $("#gameTitle").textContent=currentGameName;
  $("#gameDescription").textContent=game==="blackjack"?"Draw a card and see whether you beat the dealer.":game==="roulette"?"Pick a colour and let the  wheel spin.":game==="dice"?"Roll the dice and test your luck.":"Spin the reels using  credits.";
  $("#gameResult").textContent="Ready when you are.";
  $("#gameStage").innerHTML=game==="slots"?'<div class="game-reel">7</div><div class="game-reel">★</div><div class="game-reel">7</div>':game==="blackjack"?'<div class="game-reel">A♠</div><div class="game-reel">?</div>':game==="roulette"?'<div class="roulette-wheel">✦</div>': '<div class="game-reel">⚄</div><div class="game-reel">⚂</div>';
  $("#gameModal").classList.remove("hidden");
}
$$("[data-game]").forEach(b=>b.addEventListener("click",()=>openGame(b.dataset.game)));
$("#playGameBtn").addEventListener("click",()=>{
  const stake=Number($("#gameBet").value);
  if(stake>credits){$("#gameResult").textContent="Not enough  credits for this round.";return;}
  credits-=stake;
  const win=Math.random()>.48;
  const prize=win?Math.round(stake*(1.4+Math.random()*1.4)):0;
  credits+=prize;
  updateCredits();
  const outcome=win?`You won ${prize} !`:`No win this round. ${stake}  used.`;
  $("#gameResult").textContent=outcome;
  $("#gameStage").innerHTML=currentGame==="slots"?`<div class="game-reel">${["7","★","♛","♦"][Math.floor(Math.random()*4)]}</div><div class="game-reel">${["7","★","♛","♦"][Math.floor(Math.random()*4)]}</div><div class="game-reel">${["7","★","♛","♦"][Math.floor(Math.random()*4)]}</div>`:currentGame==="blackjack"?`<div class="game-reel">${Math.ceil(Math.random()*10)+1}♠</div><div class="game-reel">${Math.ceil(Math.random()*10)+1}♥</div>`:currentGame==="roulette"?`<div class="roulette-wheel">${["🔴","⚫","🟡"][Math.floor(Math.random()*3)]}</div>`:`<div class="game-reel">⚄</div><div class="game-reel">⚂</div>`;
  betRecords.unshift({name:currentGameName,date:"Today",bet:stake,result:win?"Won":"Lost",status:win?"Won":"Lost"});
  addTransaction("Casino round",`−${stake} `); renderBets($("#betFilter").value);
});
const walletAddress = document.getElementById("walletAddress").value.trim();
const network = document.getElementById("network").value;

if (!walletAddress || !network) {
    alert("Please enter your wallet address and select a network.");
    return;
}

// Display-only academic simulation.
alert(
    "Withdrawal submitted.\n\n" +
    "Network: " + network +
    "\nStatus: Processing"
);
const fixtures=[
  {home:"Golden City",away:"River Town",a:"GC",b:"RT",odds:["1.85","3.20","2.45"]},
  {home:"Northbridge FC",away:"Metro Stars",a:"NB",b:"MS",odds:["2.10","3.05","2.15"]},
  {home:"Coastal United",away:"Highland Rovers",a:"CU",b:"HR",odds:["1.95","3.40","2.30"]},
  {home:"Red Valley",away:"Silver Athletic",a:"RV",b:"SA",odds:["2.55","3.10","1.80"]}
];
$("#fixtureList").innerHTML=fixtures.map((f,i)=>`<div class="fixture"><div class="team"><span class="team-badge">${f.a}</span>${f.home}</div><div class="vs"><b>VS</b>Today · ${18+i}:30</div><div class="team"><span class="team-badge">${f.b}</span>${f.away}</div><div class="odds">${f.odds.map((o,j)=>`<button class="odd-btn" data-fixture="${i}" data-outcome="${["1","X","2"][j]}" data-odd="${o}">${["1","X","2"][j]} <b>${o}</b></button>`).join("")}</div></div>`).join("");
$("#fixtureList").addEventListener("click",e=>{
  const btn=e.target.closest("[data-fixture]");if(!btn)return;
  const stake=25;if(credits<stake){toast("Not enough  credits.");return;}
  credits-=stake;updateCredits();
  const f=fixtures[Number(btn.dataset.fixture)];
  betRecords.unshift({name:`${f.home} vs ${f.away} (${btn.dataset.outcome})`,date:"Today",bet:stake,result:"Pending",status:"Pending"});
  addTransaction("Sportsbook  bet",`−${stake} `);
  renderBets("all");toast(` bet placed at ${btn.dataset.odd}.`);
});
$("#withdrawForm").addEventListener("submit",e=>{
  e.preventDefault();
  const amount=Number($("#withdrawAmount").value);
  if(!Number.isFinite(amount)||amount<1||amount>credits){toast("Enter an amount within your  credit balance.");return;}
  credits-=amount;updateCredits();
  const ref=addTransaction("Withdrawal ",`−${amount} `,"Processing");
  $("#withdrawRef").textContent=ref;
  $("#noticeModal").classList.remove("hidden");
  $("#withdrawAmount").value="100";
});
renderTransactions();renderBets();renderRecent();updateCredits();
