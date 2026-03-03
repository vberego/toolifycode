(function(){
  const CAT={"password-generator.html":"Security","passphrase-generator.html":"Security","hash-generator.html":"Security","jwt-decoder.html":"Security","random-string.html":"Security","base64.html":"Converters","url-encoder.html":"Converters","html-entities.html":"Converters","csv-json.html":"Converters","yaml-json.html":"Converters","markdown-to-html.html":"Converters","number-base.html":"Converters","color-converter.html":"Converters","image-to-base64.html":"Converters","regex-tester.html":"Dev & Parsing","text-diff.html":"Dev & Parsing","url-parser.html":"Dev & Parsing","cron-parser.html":"Dev & Parsing","uuid-generator.html":"Dev & Parsing","timestamp-converter.html":"Dev & Parsing","ip-subnet-calculator.html":"Dev & Parsing","utm-builder.html":"Dev & Parsing","json-validator.html":"Dev & Parsing","code-formatter.html":"Dev & Parsing","case-converter.html":"Text Tools","slugify.html":"Text Tools","lorem-ipsum.html":"Text Tools","text-stats.html":"Text Tools"};
  const CLR={"Security":"#2563eb","Converters":"#16a34a","Dev & Parsing":"#9333ea","Text Tools":"#f59e0b","Other":"#9aa4c8"};
  const isHome=()=>{const f=(location.pathname.split('/').pop()||"index.html").toLowerCase();return f===""||f==="index.html";};
  function styles(){
    if(document.getElementById("tc-corner-style"))return;
    const s=document.createElement("style");
    s.id="tc-corner-style";
    s.textContent=`
      .tc-card-rel{position:relative}
      .tc-corner{position:absolute;top:10px;left:10px;padding:4px 8px;border-radius:10px;font-size:11px;font-weight:700;letter-spacing:.2px;background:rgba(20,24,43,.9);border:1px solid rgba(255,255,255,.16);box-shadow:0 2px 10px rgba(0,0,0,.25);color:#e8ecff;z-index:3;pointer-events:none}
      .tc-card-border{box-shadow:0 0 0 1px var(--tc-clr,rgba(255,255,255,.12)) inset}
      .tc-click{cursor:pointer}
      .tc-hide{display:none!important}
      .tc-card-rel h1,.tc-card-rel h2,.tc-card-rel h3,.tc-card-rel .title{margin-top:22px}
    `;
    document.head.appendChild(s);
  }
  function run(){
    styles();
    let cards=Array.from(document.querySelectorAll(".card, .tool-card, .tool, .feature"));
    if(!cards.length){
      const links=Array.from(document.querySelectorAll('a[href$=".html"]')).filter(a=>!/^(about|privacy|contact|diag|index|index_all)\.html$/i.test((a.getAttribute("href")||"").toLowerCase()));
      cards=links.map(a=>a.closest(".card, .tool-card, .tool, .feature")||a.parentElement);
    }
    cards.forEach(card=>{
      if(!card)return;
      const link=card.querySelector('a[href$=".html"]');
      if(!link)return;
      const href=(link.getAttribute("href")||"").split("?")[0].toLowerCase();
      const cat=CAT[href]||"Other";
      const color=CLR[cat]||CLR["Other"];
      if(/open\s*tool/i.test(link.textContent||"")) link.classList.add("tc-hide");
      if(/security|converters|dev|text/i.test(link.textContent||"")) link.textContent="Open Tool";
      card.classList.add("tc-card-rel","tc-card-border","tc-click");
      card.style.setProperty("--tc-clr",color);
      if(!card.querySelector(".tc-corner")){
        const tag=document.createElement("span");
        tag.className="tc-corner";tag.textContent=cat;tag.style.color=color;card.appendChild(tag);
      }
      const go=()=>{location.href=link.getAttribute("href");};
      card.addEventListener("click",e=>{if(e.target.closest("a"))return;go();});
      card.setAttribute("tabindex","0");
      card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go();}});
    });
  }
  if(isHome()){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();}
})();
