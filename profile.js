(() => {
  const KEY = "joyplay_profiles";
  let data = JSON.parse(localStorage.getItem(KEY) || '{"active":null,"users":{}}');

  const panel = document.createElement("section");
  panel.style.cssText = "margin:20px 0;padding:20px;border:1px solid #9b7bff;border-radius:20px;background:#17132b;color:white;box-shadow:0 0 20px #9b7bff33";
  document.querySelector(".hero").after(panel);

  const save = () => localStorage.setItem(KEY, JSON.stringify(data));
  const user = () => data.users[data.active];

  function show() {
    const u = user();
    panel.innerHTML = u
      ? `<h2 style="color:#b99aff">👾 پروفایل JOYPLAY</h2>
         <p>سلام ${u.name}!</p>
         <p>⭐ امتیاز: ${u.score}</p>
         <p>🎮 تعداد بازی: ${u.played}</p>
         <button id="jpSwitch" class="btn alt">تغییر بازیکن</button>`
      : `<h2 style="color:#b99aff">✨ ساخت پروفایل</h2>
         <input id="jpName" maxlength="20" placeholder="نام مستعار"
         style="padding:12px;border-radius:10px;width:100%;margin:10px 0">
         <button id="jpCreate" class="btn">شروع بازی</button>`;
    const create = document.getElementById("jpCreate");
    if (create) create.onclick = () => {
      const name = document.getElementById("jpName").value.trim();
      if (!name) return alert("یک نام وارد کن");
      const id = name.toLowerCase();
      if (!data.users[id]) data.users[id] = {
        name, score: Number(localStorage.getItem("joyplay_score") || 0),
        played: Number(localStorage.getItem("joyplay_played") || 0)
      };
      data.active = id;
      save();
      show();
    };
    const change = document.getElementById("jpSwitch");
    if (change) change.onclick = () => {
      data.active = null;
      save();
      show();
    };
  }

  const oldPersist = persist;
  persist = function() {
    oldPersist();
    if (user()) {
      user().score = score;
      user().played = played;
      save();
    }
  };

  const oldEarn = earn;
  earn = function(n, msg) {
    oldEarn(n, msg);
    show();
  };

  show();
})();
