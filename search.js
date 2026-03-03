(function(){

/* ===============================
   CATALOG
================================ */

const CATALOG = [
  {title:"Password Generator", href:"password-generator.html"},
  {title:"Passphrase Generator", href:"passphrase-generator.html"},
  {title:"Hash Generator", href:"hash-generator.html"},
  {title:"JWT Decoder", href:"jwt-decoder.html"},
  {title:"Random String", href:"random-string.html"},
  {title:"Base64 Encoder/Decoder", href:"base64.html"},
  {title:"URL Encoder/Decoder", href:"url-encoder.html"},
  {title:"HTML Entities", href:"html-entities.html"},
  {title:"CSV ⇄ JSON", href:"csv-json.html"},
  {title:"YAML ⇄ JSON", href:"yaml-json.html"},
  {title:"Markdown → HTML", href:"markdown-to-html.html"},
  {title:"Number Base Converter", href:"number-base.html"},
  {title:"Color Converter", href:"color-converter.html"},
  {title:"Image → Base64", href:"image-to-base64.html"},
  {title:"Regex Tester", href:"regex-tester.html"},
  {title:"Text Diff", href:"text-diff.html"},
  {title:"URL Parser", href:"url-parser.html"},
  {title:"Cron Parser", href:"cron-parser.html"},
  {title:"UUID Generator", href:"uuid-generator.html"},
  {title:"Timestamp Converter", href:"timestamp-converter.html"},
  {title:"IP Subnet Calculator", href:"ip-subnet-calculator.html"},
  {title:"UTM Builder", href:"utm-builder.html"},
  {title:"JSON Validator", href:"json-validator.html"},
  {title:"Code Formatter", href:"code-formatter.html"},
  {title:"Case Converter", href:"case-converter.html"},
  {title:"Slugify", href:"slugify.html"},
  {title:"Lorem Ipsum", href:"lorem-ipsum.html"},
  {title:"Text Stats", href:"text-stats.html"}
];

/* ===============================
   MOUNT
================================ */

const mount = document.getElementById("global-search");
if (!mount) return;

mount.innerHTML = `
<div class="tc-wrap">
  <input id="tcInput" type="search" placeholder="Search tools…  (press /)">
  <div id="tcList" class="tc-list"></div>
</div>
`;

const input = document.getElementById("tcInput");
const list  = document.getElementById("tcList");

/* ===============================
   PREMIUM STYLE
================================ */

const style = document.createElement("style");
style.innerHTML = `
.tc-wrap{position:relative;margin:14px 0}
.tc-wrap input{
  width:100%;
  padding:14px 16px;
  border-radius:14px;
  border:1px solid rgba(255,255,255,.15);
  background:rgba(20,24,43,.85);
  backdrop-filter: blur(12px);
  color:#fff;
  font-size:15px;
  transition:.25s;
}
.tc-wrap input:focus{
  outline:none;
  border-color:#3b82f6;
  box-shadow:0 0 0 2px rgba(59,130,246,.3);
}

.tc-list{
  position:absolute;
  top:100%;
  left:0;
  right:0;
  margin-top:8px;
  background:rgba(20,24,43,.92);
  backdrop-filter: blur(16px);
  border:1px solid rgba(255,255,255,.1);
  border-radius:14px;
  overflow:hidden;
  display:none;
  animation:fadeIn .15s ease;
  z-index:50;
}

.tc-list.show{display:block}

.tc-item{
  padding:12px 16px;
  cursor:pointer;
  transition:.2s;
}

.tc-item:hover{
  background:rgba(59,130,246,.15);
}

.tc-item.active{
  background:rgba(59,130,246,.25);
}

@keyframes fadeIn{
  from{opacity:0;transform:translateY(-4px)}
  to{opacity:1;transform:translateY(0)}
}
`;
document.head.appendChild(style);

/* ===============================
   FUZZY SEARCH
================================ */

function fuzzyMatch(str, query){
  str = str.toLowerCase();
  query = query.toLowerCase();
  let i = 0;
  for (let char of str){
    if (char === query[i]) i++;
  }
  return i === query.length;
}

function filter(q){
  q = q.trim();
  if (!q){
    list.classList.remove("show");
    return;
  }

  const results = CATALOG
    .filter(x => fuzzyMatch(x.title, q))
    .slice(0,10);

  if (!results.length){
    list.classList.remove("show");
    return;
  }

  list.innerHTML = results.map((x,i)=>`
    <div class="tc-item ${i===0?'active':''}" data-href="${x.href}">
      ${x.title}
    </div>
  `).join("");

  list.classList.add("show");
}

/* ===============================
   NAVIGATION
================================ */

function items(){
  return Array.from(document.querySelectorAll(".tc-item"));
}

function move(dir){
  const it = items();
  let index = it.findIndex(x=>x.classList.contains("active"));
  index = Math.max(0, Math.min(it.length-1, index+dir));
  it.forEach(x=>x.classList.remove("active"));
  it[index].classList.add("active");
  it[index].scrollIntoView({block:"nearest"});
}

function select(){
  const active = document.querySelector(".tc-item.active");
  if (active){
    window.location.href = active.dataset.href;
  }
}

/* ===============================
   EVENTS
================================ */

input.addEventListener("input", ()=>filter(input.value));

input.addEventListener("keydown", (e)=>{
  if (e.key==="ArrowDown"){ e.preventDefault(); move(1); }
  if (e.key==="ArrowUp"){ e.preventDefault(); move(-1); }
  if (e.key==="Enter"){ e.preventDefault(); select(); }
  if (e.key==="Escape"){ list.classList.remove("show"); }
});

list.addEventListener("click", (e)=>{
  const item = e.target.closest(".tc-item");
  if (!item) return;
  window.location.href = item.dataset.href;
});

document.addEventListener("click", (e)=>{
  if (!e.target.closest(".tc-wrap")){
    list.classList.remove("show");
  }
});

/* ===============================
   GLOBAL SHORTCUT "/"
================================ */

document.addEventListener("keydown",(e)=>{
  const tag = document.activeElement.tagName.toLowerCase();
  if (tag==="input"||tag==="textarea") return;
  if (e.key==="/"){
    e.preventDefault();
    input.focus();
  }
});

})();
