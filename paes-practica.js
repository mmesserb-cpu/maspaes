(function(){
  var B = window.PAES_BANCO;
  if(!B || !B.preguntas || !B.preguntas.length) return;

  var testId = window.PAES_TEST || B.id || "test";
  var PRAC_KEY = "plan-paes-prac-" + testId;
  var PACE_SEC = { cl: 138, m1: 129, m2: 153, his: 111, cie: 120 };
  var stats = loadStats();
  var sesion = null;
  var timerId = null;

  function esc(s){
    return String(s).replace(/[&<>"]/g,function(c){
      return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];
    });
  }

  function fmtTime(sec){
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function stopTimer(){
    if(timerId){
      clearInterval(timerId);
      timerId = null;
    }
  }

  function loadStats(){
    try{
      var r = localStorage.getItem(PRAC_KEY);
      var parsed = r ? JSON.parse(r) : null;
      if(parsed){
        parsed.ejes = parsed.ejes || {};
        parsed.wrong = parsed.wrong || {};
        return parsed;
      }
      return { total:0, ok:0, ejes:{}, wrong:{} };
    }catch(e){ return { total:0, ok:0, ejes:{}, wrong:{} }; }
  }

  function saveStats(){
    try{ localStorage.setItem(PRAC_KEY, JSON.stringify(stats)); }catch(e){}
    if(window.PAES_SYNC && window.PAES_SYNC.savePrac){
      window.PAES_SYNC.savePrac(testId, stats);
    }
  }

  function shuffle(arr){
    var a = arr.slice();
    for(var i=a.length-1;i>0;i--){
      var j = Math.floor(Math.random()*(i+1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function ensureUI(){
    var tabs = document.querySelector(".tabs");
    var pracBox = document.getElementById("v-prac");
    if(!tabs || !pracBox) return false;

    if(!tabs.querySelector('[data-v="prac"]')){
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.dataset.v = "prac";
      btn.setAttribute("aria-selected", "false");
      btn.textContent = "Práctica";
      tabs.appendChild(btn);
    }

    var origShow = window.show;
    if(typeof origShow === "function" && !origShow._pracPatched){
      window.show = function(v){
        origShow(v);
        var pb = document.getElementById("v-prac");
        if(pb) pb.hidden = (v !== "prac");
      };
      window.show._pracPatched = true;
    }
    return true;
  }

  function injectCSS(){
    if(document.getElementById("paes-prac-css")) return;
    var st = document.createElement("style");
    st.id = "paes-prac-css";
    st.textContent = [
      ".prac-top{background:var(--surface);border:2px solid var(--ink);border-radius:6px;padding:16px;box-shadow:4px 4px 0 var(--ink);margin-bottom:20px}",
      ".prac-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:10px}",
      ".prac-exp{margin-top:10px;padding:10px 12px;border-radius:4px;background:var(--bg);border-left:4px solid var(--estudio);font-size:.92rem}",
      ".prac-exp.bad{border-left-color:#c0392b}",
      ".prac-badge{display:inline-block;font-size:.75rem;font-weight:700;padding:2px 8px;border-radius:999px;border:1px solid var(--line);margin-right:6px;color:var(--mute)}",
      ".prac-score{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px}",
      ".prac-timer-bar{position:sticky;top:8px;z-index:20;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;background:var(--surface);border:2px solid var(--ink);border-radius:6px;padding:10px 14px;box-shadow:3px 3px 0 var(--ink);margin-bottom:16px}",
      ".prac-clock{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:1.2rem;font-weight:800;padding:3px 10px;border-radius:4px;background:var(--bg);border:1px solid var(--line)}",
      ".prac-clock.warn{background:#fdecea;color:#b02a1e;border-color:#c0392b}",
      ".prac-eje-list{margin:10px 0 0;padding-left:18px;font-size:.92rem}",
      ".prac-ejes{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px 14px;margin:12px 0 4px}",
      ".prac-eje-item{font-size:.82rem;display:flex;flex-direction:column;justify-content:space-between}",
      ".prac-eje-head{display:flex;justify-content:space-between;gap:6px;margin-bottom:3px}",
      ".q .txt{font-family:Georgia,\"Times New Roman\",serif;background:var(--bg);border-left:4px solid var(--ink);padding:10px 12px;margin:0 0 14px;line-height:1.6}"
    ].join("");
    document.head.appendChild(st);
  }

  function shuffleByPassage(list){
    var groups = [];
    var current = null;
    list.forEach(function(q){
      var key = q.txt || ("__single_" + groups.length);
      if(!current || current.key !== key){
        current = { key: key, items: [] };
        groups.push(current);
      }
      current.items.push(q);
    });
    var mixed = shuffle(groups);
    var out = [];
    mixed.forEach(function(g){
      g.items.forEach(function(q){ out.push(q); });
    });
    return out;
  }

  function renderHome(){
    var box = document.getElementById("v-prac");
    if(!box) return;
    var wrongCount = B.preguntas.filter(function(q, idx){ return stats.wrong && stats.wrong[idx]; }).length;
    var ejesOpts = '<option value="ALL">Todos los ejes ('+B.preguntas.length+' preguntas)</option>';
    if(wrongCount > 0){
      ejesOpts += '<option value="WRONG">Solo mis errores anteriores ('+wrongCount+')</option>';
    }
    Object.keys(B.ejes).forEach(function(k){
      var cnt = B.preguntas.filter(function(q){ return q.eje === k; }).length;
      ejesOpts += '<option value="'+esc(k)+'">'+esc(B.ejes[k])+' ('+cnt+')</option>';
    });
    var pct = stats.total ? Math.round(stats.ok*100/stats.total) : 0;

    var ejeBars = "";
    if(stats.total){
      var items = Object.keys(B.ejes).filter(function(k){
        return stats.ejes && stats.ejes[k] && stats.ejes[k].n > 0;
      }).map(function(k){
        var st = stats.ejes[k];
        var ep = Math.round(st.ok * 100 / st.n);
        return '<div class="prac-eje-item">'+
          '<div class="prac-eje-head"><span>'+esc(B.ejes[k])+'</span><span class="small">'+st.ok+'/'+st.n+' ('+ep+'%)</span></div>'+
          '<div class="bar" style="height:6px;margin:0"><i style="width:'+ep+'%"></i></div>'+
        '</div>';
      }).join("");
      if(items) ejeBars = '<div class="prac-ejes">'+items+'</div>';
    }

    box.innerHTML =
      '<h2>Banco de práctica y ensayo</h2>'+
      '<p class="small">Ejercita sin presión o activa el <b>modo ensayo cronometrado</b> con ritmo oficial PAES y corrección automática.</p>'+
      '<div class="prac-top">'+
        '<div class="prac-score">'+
          '<b>Historial en este dispositivo</b>'+
          '<span class="small">'+stats.ok+' correctas de '+stats.total+' respondidas ('+pct+'%)</span>'+
        '</div>'+
        '<div class="bar"><i style="width:'+pct+'%"></i></div>'+
        ejeBars+
        '<div class="prac-grid">'+
          '<div><label for="prac-eje">Eje temático</label><select id="prac-eje">'+ejesOpts+'</select></div>'+
          '<div><label for="prac-cant">Cantidad</label><select id="prac-cant"><option value="5">5 preguntas (rápida)</option><option value="10" selected>10 preguntas (mini-ensayo)</option><option value="20">20 preguntas (ensayo medio)</option><option value="ALL">Todas las del eje</option></select></div>'+
          '<div><label for="prac-modo">Modalidad</label><select id="prac-modo"><option value="libre">Práctica libre (sin tiempo)</option><option value="ensayo">Modo ensayo (ritmo PAES)</option><option value="rapido">Contrarreloj (1 min/preg)</option></select></div>'+
        '</div>'+
        '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:16px">'+
          '<button type="button" class="btn" id="prac-start" style="margin-top:0">Comenzar</button>'+
          (stats.total ? '<button type="button" class="x" id="prac-reset">Reiniciar historial</button>' : '')+
        '</div>'+
      '</div>'+
      '<div id="prac-area"></div>';

    document.getElementById("prac-start").onclick = function(){
      stopTimer();
      var eje = document.getElementById("prac-eje").value;
      var cant = document.getElementById("prac-cant").value;
      var modo = document.getElementById("prac-modo").value;
      var pool = eje === "ALL"
        ? B.preguntas.slice()
        : (eje === "WRONG"
          ? B.preguntas.filter(function(q, idx){ return stats.wrong && stats.wrong[idx]; })
          : B.preguntas.filter(function(q){ return q.eje === eje; }));
      if(!pool.length) return;
      if(B.mantenerOrden){
        pool = shuffleByPassage(pool);
      } else {
        pool = shuffle(pool);
      }
      if(cant !== "ALL"){
        pool = pool.slice(0, parseInt(cant, 10));
      }
      var secPerQ = modo === "ensayo" ? (PACE_SEC[testId] || 120) : (modo === "rapido" ? 60 : 0);
      var totalSec = secPerQ ? pool.length * secPerQ : 0;
      sesion = {
        list: pool,
        answers: {},
        checked: false,
        modo: modo,
        totalSec: totalSec,
        remSec: totalSec,
        startedAt: Date.now(),
        elapsedSec: 0,
        timedOut: false
      };
      renderSession();
      if(totalSec > 0){
        startTimer();
      }
    };

    var rst = document.getElementById("prac-reset");
    if(rst){
      rst.onclick = function(){
        if(!confirm("¿Seguro que deseas reiniciar tu historial de práctica en este dispositivo?")) return;
        stats = { total:0, ok:0, ejes:{}, wrong:{} };
        saveStats();
        renderHome();
      };
    }
  }

  function startTimer(){
    stopTimer();
    timerId = setInterval(function(){
      if(!sesion || sesion.checked){ stopTimer(); return; }
      sesion.remSec--;
      var clk = document.getElementById("prac-clock");
      if(clk){
        clk.textContent = fmtTime(sesion.remSec);
        if(sesion.remSec <= 60 || sesion.remSec <= sesion.totalSec * 0.2){
          clk.classList.add("warn");
        }
      }
      if(sesion.remSec <= 0){
        sesion.timedOut = true;
        gradeSession(true);
      }
    }, 1000);
  }

  function gradeSession(autoSubmit){
    if(!sesion || sesion.checked) return;
    var missing = sesion.list.length - Object.keys(sesion.answers).length;
    if(!autoSubmit && missing > 0){
      if(sesion.modo === "libre"){
        var msg = document.getElementById("prac-msg");
        if(msg) msg.textContent = "Te faltan " + missing + " preguntas por responder.";
        for(var i = 0; i < sesion.list.length; i++){
          if(sesion.answers[i] === undefined){
            var qEl = document.getElementById("pq-" + i);
            if(qEl) qEl.scrollIntoView({ behavior:"smooth", block:"center" });
            break;
          }
        }
        return;
      } else {
        if(!confirm("Te faltan " + missing + " preguntas por responder. ¿Deseas entregar el ensayo de todas formas?")) return;
      }
    }
    stopTimer();
    sesion.checked = true;
    sesion.elapsedSec = Math.round((Date.now() - sesion.startedAt) / 1000);

    if(!stats.wrong) stats.wrong = {};
    sesion.list.forEach(function(q, i){
      stats.total++;
      if(!stats.ejes[q.eje]) stats.ejes[q.eje] = { ok:0, n:0 };
      stats.ejes[q.eje].n++;
      var qIdx = B.preguntas.indexOf(q);
      if(sesion.answers[i] === q.c){
        stats.ok++;
        stats.ejes[q.eje].ok++;
        if(qIdx > -1) delete stats.wrong[qIdx];
      } else {
        if(qIdx > -1) stats.wrong[qIdx] = 1;
      }
    });
    saveStats();
    var saved = sesion;
    renderHome();
    sesion = saved;
    renderSession();
    var area = document.getElementById("prac-area");
    if(area) area.scrollIntoView({ behavior:"smooth" });
  }

  function updateAnsweredCount(){
    var el = document.getElementById("prac-ans-count");
    if(el && sesion){
      el.textContent = Object.keys(sesion.answers).length + " / " + sesion.list.length + " respondidas";
    }
  }

  function renderSession(){
    var area = document.getElementById("prac-area");
    if(!area || !sesion) return;
    var h = "";

    if(!sesion.checked && sesion.totalSec > 0){
      var warnCls = (sesion.remSec <= 60 || sesion.remSec <= sesion.totalSec * 0.2) ? " warn" : "";
      h += '<div class="prac-timer-bar">'+
        '<div><b>Modo ensayo</b> · <span class="small" id="prac-ans-count">'+Object.keys(sesion.answers).length+' / '+sesion.list.length+' respondidas</span></div>'+
        '<div style="display:flex;align-items:center;gap:10px">'+
          '<span class="prac-clock'+warnCls+'" id="prac-clock" aria-live="polite">'+fmtTime(sesion.remSec)+'</span>'+
          '<button type="button" class="x" id="prac-finish-now">Finalizar</button>'+
        '</div>'+
      '</div>';
    } else {
      h += '<div class="prac-score"><h3>Sesión actual ('+sesion.list.length+' preguntas)</h3></div>';
    }

    var lastTxt = null;
    sesion.list.forEach(function(q, idx){
      h += '<div class="q" id="pq-'+idx+'">';
      if(q.txt && q.txt !== lastTxt){
        h += '<div class="txt">'+esc(q.txt)+'</div>';
        lastTxt = q.txt;
      }
      h += '<div><span class="prac-badge">'+esc(B.ejes[q.eje] || q.eje)+'</span>'+(q.hab ? '<span class="prac-badge">'+esc(q.hab)+'</span>' : '')+'</div>';
      h += '<fieldset style="margin-top:8px"><legend>'+(idx+1)+'. '+esc(q.q)+'</legend>';
      q.o.forEach(function(opt, k){
        var chk = sesion.answers[idx] === k ? ' checked' : '';
        var dis = sesion.checked ? ' disabled' : '';
        h += '<label><input type="radio" name="pq_'+idx+'" value="'+k+'"'+chk+dis+'><span>'+esc(opt)+'</span></label>';
      });
      h += '</fieldset>';
      if(sesion.checked){
        var ans = sesion.answers[idx];
        var ok = ans === q.c;
        var omitted = ans === undefined;
        h += '<div class="prac-exp'+(ok ? '' : ' bad')+'">'+
          '<b>'+(ok ? 'Correcta' : (omitted ? 'Omitida — Respuesta correcta: ' : 'Incorrecta — Respuesta correcta: ')+esc(q.o[q.c]))+'</b><br>'+
          esc(q.exp || '')+
        '</div>';
      }
      h += '</div>';
    });

    if(!sesion.checked){
      var btnTxt = sesion.modo === "libre" ? "Corregir respuestas" : "Entregar y corregir ensayo";
      h += '<button type="button" class="btn" id="prac-check">'+btnTxt+'</button><p class="msg" id="prac-msg" role="alert"></p>';
    } else {
      var okCount = sesion.list.filter(function(q, i){ return sesion.answers[i] === q.c; }).length;
      var total = sesion.list.length;
      var pct = Math.round(okCount * 100 / total);
      var approxScore = Math.round(100 + (okCount / total) * 900);
      var byEje = {};
      sesion.list.forEach(function(q, i){
        if(!byEje[q.eje]) byEje[q.eje] = { ok:0, n:0 };
        byEje[q.eje].n++;
        if(sesion.answers[i] === q.c) byEje[q.eje].ok++;
      });
      var ejeItems = Object.keys(byEje).map(function(k){
        return '<li><b>'+esc(B.ejes[k] || k)+':</b> '+byEje[k].ok+' de '+byEje[k].n+' ('+Math.round(byEje[k].ok*100/byEje[k].n)+'%)</li>';
      }).join("");

      h += '<div class="prac-top">'+
        (sesion.timedOut ? '<p class="small" style="color:#b02a1e;font-weight:700;margin-top:0">Tiempo cumplido — ensayo corregido automáticamente.</p>' : '')+
        '<b>Resultado: '+okCount+' de '+total+' correctas ('+pct+'%)</b><br>'+
        '<span class="small">Puntaje referencial (escala 100–1000, orientativo): <b>'+approxScore+' pts</b> · Tiempo empleado: <b>'+fmtTime(sesion.elapsedSec)+'</b></span>'+
        '<ul class="prac-eje-list">'+ejeItems+'</ul>'+
        '<button type="button" class="btn" id="prac-again">Nueva práctica / ensayo</button>'+
      '</div>';
    }
    area.innerHTML = h;

    area.querySelectorAll('input[type="radio"]').forEach(function(inp){
      inp.onchange = function(){
        var idx = parseInt(this.name.split("_")[1], 10);
        sesion.answers[idx] = parseInt(this.value, 10);
        updateAnsweredCount();
      };
    });

    var chkBtn = document.getElementById("prac-check");
    if(chkBtn){
      chkBtn.onclick = function(){ gradeSession(false); };
    }

    var finBtn = document.getElementById("prac-finish-now");
    if(finBtn){
      finBtn.onclick = function(){ gradeSession(true); };
    }

    var againBtn = document.getElementById("prac-again");
    if(againBtn){
      againBtn.onclick = function(){
        stopTimer();
        sesion = null;
        renderHome();
      };
    }
  }

  function init(){
    if(!ensureUI()) return;
    injectCSS();
    renderHome();
    if(location.hash === "#prac" && typeof window.show === "function"){
      window.show("prac");
    }
    if(window.PAES_SYNC && window.PAES_SYNC.onLoadPrac){
      window.PAES_SYNC.onLoadPrac(function(cloudPrac){
        if(!cloudPrac) return;
        stats = cloudPrac;
        try{ localStorage.setItem(PRAC_KEY, JSON.stringify(stats)); }catch(e){}
        if(!sesion || sesion.checked) renderHome();
      });
    }
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
