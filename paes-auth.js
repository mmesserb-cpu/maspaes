(function(){
  var SUPABASE_URL = "https://tchvvhxznaumcdizsffz.supabase.co";
  var SUPABASE_KEY = "sb_publishable_UU5sLuhP2sPduknGicKHSQ_2uvxS5rx";
  var VERSION_TERMINOS = "v1-2026";
  var PENDING_KEY = "paes-pending-consent-v1";

  var sb = (window.supabase && window.supabase.createClient)
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

  var currentUser = null;
  var currentProfile = null;
  var loadHandlers = [];
  var pracLoadHandlers = [];
  var lastFocused = null;
  var onModalKey = null;

  function esc(s){
    return String(s).replace(/[&<>"]/g,function(c){
      return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];
    });
  }

  function injectStyles(){
    if(document.getElementById("paes-auth-css")) return;
    var st = document.createElement("style");
    st.id = "paes-auth-css";
    st.textContent = [
      ".paes-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;background:var(--surface);border:1.5px solid var(--line);border-radius:6px;padding:10px 14px;margin:0 0 18px;font-size:.9rem}",
      ".paes-bar-info{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
      ".paes-bar-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
      ".paes-btn-sm{font:inherit;font-size:.85rem;font-weight:600;padding:7px 12px;border:1.5px solid var(--ink);border-radius:4px;cursor:pointer;background:var(--ink);color:var(--bg);text-decoration:none}",
      ".paes-btn-sm.sec{background:transparent;color:var(--ink)}",
      ".paes-btn-sm.danger{border-color:#c0392b;color:#c0392b;background:transparent}",
      ".paes-modal-back{position:fixed;inset:0;background:rgba(12,16,28,.65);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999}",
      ".paes-modal{background:var(--surface);color:var(--ink);border:2px solid var(--ink);border-radius:8px;box-shadow:6px 6px 0 var(--ink);max-width:460px;width:100%;padding:20px;max-height:90vh;overflow:auto}",
      ".paes-modal h3{margin:0 0 8px;font-size:1.3rem}",
      ".paes-modal .paes-tabs{display:flex;gap:6px;margin:12px 0 14px}",
      ".paes-modal .paes-tabs button{flex:1;font:inherit;font-weight:600;padding:8px;border:1.5px solid var(--ink);background:transparent;color:var(--ink);border-radius:4px;cursor:pointer}",
      ".paes-modal .paes-tabs button[aria-selected=true]{background:var(--ink);color:var(--bg)}",
      ".paes-modal input[type=email]{width:100%;font:inherit;color:var(--ink);background:var(--bg);border:1.5px solid var(--line);border-radius:4px;padding:10px;margin:6px 0 12px}",
      ".paes-chk{display:flex;gap:10px;align-items:flex-start;margin:10px 0;font-size:.88rem;font-weight:400;cursor:pointer}",
      ".paes-chk input{width:18px;height:18px;margin-top:2px;flex:none;accent-color:var(--estudio)}",
      ".paes-msg{font-size:.88rem;margin:10px 0 0;min-height:1.2em}",
      ".paes-msg.ok{color:var(--ok)}.paes-msg.err{color:#c0392b}",
      ".paes-row-end{display:flex;justify-content:flex-end;gap:8px;margin-top:16px;flex-wrap:wrap}"
    ].join("");
    document.head.appendChild(st);
  }

  function getHost(){
    var main = document.querySelector("main") || document.body;
    var bar = document.getElementById("paes-auth-bar");
    if(!bar){
      bar = document.createElement("div");
      bar.id = "paes-auth-bar";
      bar.className = "paes-bar";
      var first = main.firstElementChild;
      if(first && first.tagName === "HEADER"){
        first.insertAdjacentElement("afterend", bar);
      } else {
        main.insertBefore(bar, first);
      }
    }
    return bar;
  }

  var THEME_KEY = "paes-theme";

  function isDarkNow(){
    var t = document.documentElement.getAttribute("data-theme");
    if(t === "dark") return true;
    if(t === "light") return false;
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  function applySavedTheme(){
    try{
      var saved = localStorage.getItem(THEME_KEY);
      if(saved === "dark" || saved === "light"){
        document.documentElement.setAttribute("data-theme", saved);
      }
    }catch(e){}
  }

  function toggleTheme(){
    var next = isDarkNow() ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try{ localStorage.setItem(THEME_KEY, next); }catch(e){}
    renderBar();
  }

  function themeBtnHtml(){
    var dark = isDarkNow();
    return '<button type="button" class="paes-btn-sm sec" id="paes-theme-btn" aria-label="Cambiar tema visual">'+(dark ? "☀ Claro" : "🌙 Oscuro")+'</button>';
  }

  applySavedTheme();

  function renderBar(){
    var bar = getHost();
    if(!sb){
      bar.innerHTML = '<div class="paes-bar-info"><span class="small">Modo local (sin conexión a la nube).</span></div><div class="paes-bar-actions">'+themeBtnHtml()+'<a class="paes-btn-sm sec" href="privacidad.html">Privacidad</a></div>';
      document.getElementById("paes-theme-btn").onclick = toggleTheme;
      return;
    }
    if(currentUser){
      bar.innerHTML =
        '<div class="paes-bar-info"><span>Conectado: <b>'+esc(currentUser.email)+'</b></span><span class="small">· Progreso sincronizado</span></div>'+
        '<div class="paes-bar-actions">'+
          themeBtnHtml()+
          '<button type="button" class="paes-btn-sm sec" id="paes-prefs-btn">Mis datos y correos</button>'+
          '<button type="button" class="paes-btn-sm sec" id="paes-logout-btn">Cerrar sesión</button>'+
        '</div>';
      document.getElementById("paes-theme-btn").onclick = toggleTheme;
      document.getElementById("paes-prefs-btn").onclick = openPrefsModal;
      document.getElementById("paes-logout-btn").onclick = async function(){
        await sb.auth.signOut();
        currentUser = null;
        currentProfile = null;
        renderBar();
      };
    } else {
      bar.innerHTML =
        '<div class="paes-bar-info"><span>Guarda tu avance en la nube con tu correo</span></div>'+
        '<div class="paes-bar-actions">'+
          themeBtnHtml()+
          '<a class="paes-btn-sm sec" href="privacidad.html">Términos y Privacidad</a>'+
          '<button type="button" class="paes-btn-sm" id="paes-login-btn">Iniciar sesión / Crear cuenta</button>'+
        '</div>';
      document.getElementById("paes-theme-btn").onclick = toggleTheme;
      document.getElementById("paes-login-btn").onclick = openAuthModal;
    }
  }

  function closeModal(){
    var m = document.getElementById("paes-modal-back");
    if(m) m.remove();
    if(onModalKey){
      document.removeEventListener("keydown", onModalKey);
      onModalKey = null;
    }
    if(lastFocused && typeof lastFocused.focus === "function"){
      lastFocused.focus();
      lastFocused = null;
    }
  }

  function bindModalClose(back, initialFocusEl){
    onModalKey = function(e){
      if(e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onModalKey);
    back.onclick = function(e){ if(e.target === back) closeModal(); };
    if(initialFocusEl && typeof initialFocusEl.focus === "function"){
      setTimeout(function(){ initialFocusEl.focus(); }, 0);
    }
  }

  function openAuthModal(){
    lastFocused = document.activeElement;
    closeModal();
    var mode = "signup";
    var back = document.createElement("div");
    back.id = "paes-modal-back";
    back.className = "paes-modal-back";
    back.innerHTML =
      '<div class="paes-modal" role="dialog" aria-modal="true" aria-labelledby="paes-m-title">'+
        '<h3 id="paes-m-title">Accede con tu correo</h3>'+
        '<p class="small" style="margin:0">Te enviaremos un enlace seguro de un solo uso para entrar sin contraseña.</p>'+
        '<div class="paes-tabs">'+
          '<button type="button" data-mode="signup" aria-selected="true">Crear cuenta</button>'+
          '<button type="button" data-mode="login" aria-selected="false">Ya tengo cuenta</button>'+
        '</div>'+
        '<form id="paes-auth-form">'+
          '<label for="paes-email">Correo electrónico</label>'+
          '<input id="paes-email" type="email" required placeholder="tu@correo.cl" autocomplete="email">'+
          '<div id="paes-consents">'+
            '<label class="paes-chk"><input type="checkbox" id="paes-c-terms"><span>Acepto los <a href="privacidad.html" target="_blank" rel="noopener">Términos y Condiciones y la Política de Privacidad</a> para guardar mi diagnóstico y plan de estudio (obligatorio).</span></label>'+
            '<label class="paes-chk"><input type="checkbox" id="paes-c-mail"><span>Quiero recibir correos informativos sobre la PAES y novedades de Plan PAES (opcional; puedes darte de baja cuando quieras).</span></label>'+
          '</div>'+
          '<p class="paes-msg" id="paes-auth-msg" role="alert"></p>'+
          '<div class="paes-row-end">'+
            '<button type="button" class="paes-btn-sm sec" id="paes-close-btn">Cancelar</button>'+
            '<button type="submit" class="paes-btn-sm" id="paes-submit-btn">Enviar enlace de acceso</button>'+
          '</div>'+
        '</form>'+
      '</div>';
    document.body.appendChild(back);

    bindModalClose(back, document.getElementById("paes-email"));
    document.getElementById("paes-close-btn").onclick = closeModal;

    var tabBtns = back.querySelectorAll(".paes-tabs button");
    tabBtns.forEach(function(b){
      b.onclick = function(){
        mode = b.dataset.mode;
        tabBtns.forEach(function(x){ x.setAttribute("aria-selected", x === b ? "true" : "false"); });
        document.getElementById("paes-consents").hidden = (mode === "login");
        document.getElementById("paes-auth-msg").textContent = "";
      };
    });

    document.getElementById("paes-auth-form").onsubmit = async function(e){
      e.preventDefault();
      var email = document.getElementById("paes-email").value.trim();
      var msg = document.getElementById("paes-auth-msg");
      msg.className = "paes-msg";
      if(!email){ msg.className = "paes-msg err"; msg.textContent = "Ingresa un correo válido."; return; }
      if(mode === "signup"){
        var okTerms = document.getElementById("paes-c-terms").checked;
        if(!okTerms){
          msg.className = "paes-msg err";
          msg.textContent = "Debes aceptar los Términos y la Política de Privacidad para crear tu cuenta.";
          return;
        }
        var okMail = document.getElementById("paes-c-mail").checked;
        try{
          localStorage.setItem(PENDING_KEY, JSON.stringify({
            acepto_terminos_at: new Date().toISOString(),
            version_terminos: VERSION_TERMINOS,
            acepta_correos: !!okMail,
            acepta_correos_at: okMail ? new Date().toISOString() : null
          }));
        }catch(err){}
      }
      var btn = document.getElementById("paes-submit-btn");
      btn.disabled = true;
      msg.textContent = "Enviando enlace...";
      var redirect = window.location.href.split("#")[0];
      var res = await sb.auth.signInWithOtp({
        email: email,
        options: { emailRedirectTo: redirect }
      });
      btn.disabled = false;
      if(res.error){
        msg.className = "paes-msg err";
        msg.textContent = "No se pudo enviar el enlace: " + res.error.message;
      } else {
        msg.className = "paes-msg ok";
        msg.textContent = "¡Listo! Revisa tu correo (" + email + ") y abre el enlace para iniciar sesión.";
      }
    };
  }

  async function openPrefsModal(){
    lastFocused = document.activeElement;
    closeModal();
    if(!currentProfile && currentUser){
      var q = await sb.from("perfiles_paes").select("*").eq("id", currentUser.id).maybeSingle();
      if(q.data) currentProfile = q.data;
    }
    var acepta = currentProfile ? !!currentProfile.acepta_correos : false;
    var back = document.createElement("div");
    back.id = "paes-modal-back";
    back.className = "paes-modal-back";
    back.innerHTML =
      '<div class="paes-modal" role="dialog" aria-modal="true" aria-labelledby="paes-p-title">'+
        '<h3 id="paes-p-title">Mis datos y privacidad</h3>'+
        '<p class="small" style="margin:0 0 12px">Cuenta: <b>'+esc(currentUser.email)+'</b> · <a href="privacidad.html" target="_blank" rel="noopener">Ver Política de Privacidad</a></p>'+
        '<label class="paes-chk"><input type="checkbox" id="paes-pref-mail"'+(acepta?" checked":"")+'><span>Recibir correos informativos sobre la PAES y novedades de Plan PAES.</span></label>'+
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">'+
          '<button type="button" class="paes-btn-sm sec" id="paes-export-btn">Descargar mis datos (JSON)</button>'+
          '<button type="button" class="paes-btn-sm danger" id="paes-delete-btn">Eliminar mi cuenta y datos</button>'+
        '</div>'+
        '<p class="paes-msg" id="paes-pref-msg" role="alert"></p>'+
        '<div class="paes-row-end">'+
          '<button type="button" class="paes-btn-sm sec" id="paes-p-close">Cerrar</button>'+
          '<button type="button" class="paes-btn-sm" id="paes-p-save">Guardar preferencia</button>'+
        '</div>'+
      '</div>';
    document.body.appendChild(back);
    bindModalClose(back, document.getElementById("paes-pref-mail"));
    document.getElementById("paes-p-close").onclick = closeModal;

    document.getElementById("paes-p-save").onclick = async function(){
      var checked = document.getElementById("paes-pref-mail").checked;
      var msg = document.getElementById("paes-pref-msg");
      var up = await sb.from("perfiles_paes").upsert({
        id: currentUser.id,
        email: currentUser.email,
        acepto_terminos_at: (currentProfile && currentProfile.acepto_terminos_at) || new Date().toISOString(),
        version_terminos: VERSION_TERMINOS,
        acepta_correos: checked,
        acepta_correos_at: checked ? new Date().toISOString() : null
      });
      if(up.error){
        msg.className = "paes-msg err";
        msg.textContent = "Error al guardar: " + up.error.message;
      } else {
        currentProfile = Object.assign({}, currentProfile || {}, { acepta_correos: checked });
        msg.className = "paes-msg ok";
        msg.textContent = "Preferencia guardada.";
      }
    };

    document.getElementById("paes-export-btn").onclick = async function(){
      var msg = document.getElementById("paes-pref-msg");
      var p1 = await sb.from("perfiles_paes").select("*").eq("id", currentUser.id).maybeSingle();
      var p2 = await sb.from("progreso_paes").select("*").eq("user_id", currentUser.id);
      var blob = new Blob([JSON.stringify({ perfil: p1.data, progreso: p2.data || [] }, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "mis-datos-plan-paes.json";
      a.click();
      URL.revokeObjectURL(url);
      msg.className = "paes-msg ok";
      msg.textContent = "Descarga iniciada.";
    };

    document.getElementById("paes-delete-btn").onclick = async function(){
      if(!confirm("¿Seguro que deseas eliminar permanentemente tu cuenta, tu correo y todo tu progreso guardado? Esta acción no se puede deshacer.")) return;
      var msg = document.getElementById("paes-pref-msg");
      var res = await sb.rpc("eliminar_mi_cuenta");
      if(res.error){
        msg.className = "paes-msg err";
        msg.textContent = "No se pudo eliminar: " + res.error.message;
        return;
      }
      await sb.auth.signOut();
      currentUser = null;
      currentProfile = null;
      closeModal();
      renderBar();
    };
  }

  async function ensureProfile(user){
    if(!user || !sb) return;
    var pending = null;
    try{
      var raw = localStorage.getItem(PENDING_KEY);
      if(raw) pending = JSON.parse(raw);
    }catch(e){}
    var existing = await sb.from("perfiles_paes").select("*").eq("id", user.id).maybeSingle();
    if(existing.data && !pending){
      currentProfile = existing.data;
      return;
    }
    var payload = {
      id: user.id,
      email: user.email,
      acepto_terminos_at: (pending && pending.acepto_terminos_at) || (existing.data && existing.data.acepto_terminos_at) || new Date().toISOString(),
      version_terminos: (pending && pending.version_terminos) || VERSION_TERMINOS,
      acepta_correos: pending ? !!pending.acepta_correos : (existing.data ? !!existing.data.acepta_correos : false),
      acepta_correos_at: pending ? pending.acepta_correos_at : (existing.data ? existing.data.acepta_correos_at : null)
    };
    var up = await sb.from("perfiles_paes").upsert(payload).select().maybeSingle();
    if(!up.error){
      currentProfile = up.data || payload;
      try{ localStorage.removeItem(PENDING_KEY); }catch(e){}
    }
  }

  function getLocalPrac(testId){
    try{
      var r = localStorage.getItem("plan-paes-prac-" + testId);
      return r ? JSON.parse(r) : null;
    }catch(e){ return null; }
  }

  async function syncTestOnAuth(){
    var testId = window.PAES_TEST;
    if(!testId || !currentUser || !sb) return;
    var res = await sb.from("progreso_paes").select("datos").eq("user_id", currentUser.id).eq("prueba", testId).maybeSingle();
    if(res.data && res.data.datos && Object.keys(res.data.datos).length){
      loadHandlers.forEach(function(fn){ fn(res.data.datos); });
      if(res.data.datos.prac){
        pracLoadHandlers.forEach(function(fn){ fn(res.data.datos.prac); });
      }
    } else {
      var localData = window.PAES_GET_LOCAL ? window.PAES_GET_LOCAL() : {};
      var localPrac = getLocalPrac(testId);
      if((localData && (localData.S || localData.DG)) || (localPrac && localPrac.total)){
        var payload = Object.assign({}, localData || {});
        if(localPrac) payload.prac = localPrac;
        await saveProgress(testId, payload);
      }
    }
  }

  async function saveProgress(testId, datos){
    if(!sb || !currentUser || !testId) return;
    var payload = Object.assign({}, datos || {});
    if(!payload.prac){
      var localPrac = getLocalPrac(testId);
      if(localPrac) payload.prac = localPrac;
    }
    await sb.from("progreso_paes").upsert({
      user_id: currentUser.id,
      prueba: testId,
      datos: payload,
      updated_at: new Date().toISOString()
    });
  }

  async function savePrac(testId, pracStats){
    if(!sb || !currentUser || !testId) return;
    var localData = window.PAES_GET_LOCAL ? window.PAES_GET_LOCAL() : {};
    var payload = Object.assign({}, localData || {}, { prac: pracStats });
    await sb.from("progreso_paes").upsert({
      user_id: currentUser.id,
      prueba: testId,
      datos: payload,
      updated_at: new Date().toISOString()
    });
  }

  async function init(){
    injectStyles();
    renderBar();
    if(!sb) return;
    var sess = await sb.auth.getSession();
    if(sess.data && sess.data.session){
      currentUser = sess.data.session.user;
      renderBar();
      await ensureProfile(currentUser);
      await syncTestOnAuth();
    }
    sb.auth.onAuthStateChange(async function(event, session){
      var prevId = currentUser ? currentUser.id : null;
      currentUser = session ? session.user : null;
      renderBar();
      if(currentUser && currentUser.id !== prevId){
        await ensureProfile(currentUser);
        await syncTestOnAuth();
      }
    });
  }

  window.PAES_SYNC = {
    save: saveProgress,
    savePrac: savePrac,
    onLoad: function(fn){ loadHandlers.push(fn); },
    onLoadPrac: function(fn){ pracLoadHandlers.push(fn); }
  };

  if("serviceWorker" in navigator){
    window.addEventListener("load", function(){
      navigator.serviceWorker.register("./sw.js").catch(function(){});
    });
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
