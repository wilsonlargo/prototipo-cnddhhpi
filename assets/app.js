// ---- Storage helpers ----
const store = {
  get(key, fallback = []) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  push(key, item) {
    const arr = store.get(key, []);
    arr.unshift(item);
    store.set(key, arr);
    return arr;
  },
  id(prefix="ID") {
    return `${prefix}-${Math.random().toString(16).slice(2,7).toUpperCase()}-${Date.now().toString().slice(-5)}`;
  }
};

// ---- Date helpers ----
function daysBetween(aISO, bISO){
  const a = new Date(aISO+"T00:00:00");
  const b = new Date(bISO+"T00:00:00");
  return Math.round((b-a)/(1000*60*60*24));
}
function todayISO(){ return new Date().toISOString().slice(0,10); }

// ---- Toast (Bootstrap) ----
function showToast(msg, type="info"){
  const wrap = document.getElementById("toastWrap") || (() => {
    const d = document.createElement("div");
    d.id = "toastWrap";
    d.className = "toast-container position-fixed bottom-0 end-0 p-3";
    document.body.appendChild(d);
    return d;
  })();

  const el = document.createElement("div");
  el.className = `toast align-items-center text-bg-${type} border-0`;
  el.role = "alert";
  el.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${msg}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>`;
  wrap.appendChild(el);
  const t = new bootstrap.Toast(el, { delay: 2200 });
  t.show();
  el.addEventListener("hidden.bs.toast", ()=> el.remove());
}
