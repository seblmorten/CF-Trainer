/* CF-Trainer som web-app: offline, opdateringsbesked og installationshjælp */
(function(){
  var css=".updbar,.insthint{position:fixed;left:12px;right:12px;bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:90;max-width:496px;margin:0 auto;background:#0F3D2E;color:#F6F4EF;border-radius:14px;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:12px;font:500 14.5px Inter,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.28)}"+
    ".updbar button,.insthint button.go{background:#C9E36B;color:#0F3D2E;border:0;border-radius:20px;padding:7px 15px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;flex:none}"+
    ".insthint button.x{background:none;border:0;color:#F6F4EF;font-size:20px;line-height:1;padding:4px 6px;cursor:pointer;flex:none}"+
    "body.ingame .updbar,body.ingame .insthint{bottom:calc(84px + env(safe-area-inset-bottom,0px))}"+
    "@media (min-width:900px){.updbar,.insthint{bottom:24px}}";
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  function bar(cls,html){var d=document.createElement("div");d.className=cls;d.setAttribute("role","status");d.innerHTML=html;document.body.appendChild(d);return d;}
  var standalone=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
  function seen(){try{return localStorage.getItem("cf-traener-hint")==="1";}catch(e){return false;}}
  function hide(){try{localStorage.setItem("cf-traener-hint","1");}catch(e){}}
  /* Installation: Android/Chrome får en knap, iPhone får en kort vejledning */
  var deferred=null,hint=null;
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;if(standalone||seen()||hint)return;
    hint=bar("insthint",'<span>Installér CF-Trainer som app</span><span><button class="go" type="button">Installér</button><button class="x" type="button" aria-label="Luk">×</button></span>');
    hint.querySelector(".go").onclick=function(){deferred.prompt();deferred.userChoice.finally(function(){hint.remove();hint=null;hide();});};
    hint.querySelector(".x").onclick=function(){hint.remove();hint=null;hide();};});
  if(!standalone&&!seen()&&/iphone|ipad|ipod/i.test(navigator.userAgent)){
    window.addEventListener("load",function(){hint=bar("insthint",'<span>Installér: tryk på Del-ikonet og vælg <b>Føj til hjemmeskærm</b>.</span><button class="x" type="button" aria-label="Luk">×</button>');
      hint.querySelector(".x").onclick=function(){hint.remove();hint=null;hide();};});}
  /* Opdateringer: ny version hentes i baggrunden, og appen spørger, før den skifter */
  if(!("serviceWorker" in navigator))return;
  var shown=null;
  function offer(reg){if(shown)return;shown=bar("updbar",'<span>Ny version er klar</span><button type="button">Opdater</button>');
    shown.querySelector("button").onclick=function(){try{if(typeof view!=="undefined"&&view.name==="game"&&typeof persistGS==="function")persistGS();}catch(e){}
      if(reg.waiting)reg.waiting.postMessage("skipWaiting");else location.reload();};}
  var reloading=false;
  navigator.serviceWorker.addEventListener("controllerchange",function(){if(reloading)return;reloading=true;location.reload();});
  window.addEventListener("load",function(){
    navigator.serviceWorker.register("sw.js").then(function(reg){
      if(reg.waiting&&navigator.serviceWorker.controller)offer(reg);
      reg.addEventListener("updatefound",function(){var w=reg.installing;if(!w)return;w.addEventListener("statechange",function(){if(w.state==="installed"&&navigator.serviceWorker.controller)offer(reg);});});
      document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")reg.update().catch(function(){});});
    }).catch(function(){});});
})();
