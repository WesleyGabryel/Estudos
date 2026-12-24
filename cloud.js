/* Sincronização automática e login Google. O site continua funcional sem configuração. */
(() => {
  const config = window.ROTA_FIREBASE_CONFIG || {};
  const ready = ['apiKey','authDomain','projectId','appId'].every(k => !!config[k]);
  let auth, db, currentUser, lastSaved = '', busy = false, pending = false, timer;
  const status = document.createElement('div');
  status.id = 'cloud-status';
  status.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;font:12px system-ui;color:inherit';
  const show = (message, login = false) => {
    status.replaceChildren(document.createTextNode(message + ' '));
    if (login) {
      const btn = document.createElement('button');
      btn.textContent = currentUser ? 'Sair do Google' : 'Entrar com Google';
      btn.type = 'button';
      btn.style.cssText = 'cursor:pointer;border:1px solid #8094b4;border-radius:8px;padding:5px 9px;background:transparent;color:inherit';
      btn.onclick = async () => {
        try {
          if (currentUser) await auth.signOut();
          else await window.rotaCloudLogin();
        } catch (e) { show('Falha no login Google: ' + e.code, true); }
      };
      status.append(btn);
    }
  };
  document.querySelector('.top-right')?.prepend(status);
  if (!ready) { show('Nuvem: aguardando configuração'); return; }
  const boot = async () => {
    try {
      const base = 'https://www.gstatic.com/firebasejs/11.10.0/';
      const [{initializeApp}, a, f] = await Promise.all([
        import(base+'firebase-app.js'), import(base+'firebase-auth.js'), import(base+'firebase-firestore.js')
      ]);
      const app = initializeApp(config);
      const rawAuth = a.getAuth(app);
      auth = {signOut: () => a.signOut(rawAuth)};
      db = f.getFirestore(app);
      const ref = uid => f.doc(db,'users',uid,'progress','main');
      window.rotaCloudLogin = async () => {
        const provider = new a.GoogleAuthProvider();
        await a.signInWithPopup(rawAuth,provider);
      };
      const flush = async () => {
        if (!currentUser || busy) { pending = true; return; }
        const snapshot = JSON.stringify(state);
        if (snapshot === lastSaved) return;
        busy = true; show('Salvando na nuvem…',true);
        try {
          await f.setDoc(ref(currentUser.uid),{data:JSON.parse(snapshot),updatedAt:f.serverTimestamp()});
          lastSaved = snapshot; show('Salvo no Google ✓',true);
        } catch (e) { show('Falha ao salvar: ' + (e.code||'conexão'),true); }
        finally {
          busy = false;
          if (pending) { pending = false; if (JSON.stringify(state)!==lastSaved) schedule(); }
        }
      };
      const schedule = () => { clearTimeout(timer); timer=setTimeout(flush,900); };
      window.rotaCloudSave = schedule;
      a.onAuthStateChanged(rawAuth,async user => {
        currentUser = user;
        clearTimeout(timer);
        if (!user) { lastSaved=''; show('Nuvem desconectada · dados locais preservados',true); return; }
        show('Carregando progresso Google…',true);
        try {
          const snap = await f.getDoc(ref(user.uid));
          if (snap.exists() && snap.data().data) {
            // O progresso existente na nuvem tem prioridade ao entrar.
            const remote = snap.data().data;
            const local = state;
            const merged = {...structuredClone(initial),...remote};
            // Nunca reduzir XP ou apagar histórico local ao entrar no Google.
            merged.xp = Math.max(Number(local.xp)||0, Number(remote.xp)||0);
            const ids = new Set((remote.sessions||[]).map(x=>x.id));
            merged.sessions = [...(remote.sessions||[]),...(local.sessions||[]).filter(x=>!ids.has(x.id))];
            merged.errors = {...(remote.errors||{}),...(local.errors||{})};
            merged.flash = {...(remote.flash||{}),...(local.flash||{})};
            merged.reviews = {...(remote.reviews||{}),...(local.reviews||{})};
            state = merged;
            localStorage.setItem(key,JSON.stringify(state));
            lastSaved=JSON.stringify(remote);
            if (JSON.stringify(state)!==lastSaved) schedule();
            render();
          } else { lastSaved=''; schedule(); }
          show('Google conectado · sincronização automática',true);
        } catch(e) { show('Erro ao carregar nuvem: '+(e.code||'conexão'),true); }
      });
      show('Entre com Google para sincronizar',true);
      window.addEventListener('online',()=>{if(currentUser)schedule()});
    } catch(e) { show('Firebase indisponível: '+e.message); }
  };
  boot();
})();
