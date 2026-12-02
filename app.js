(() => {
  const cfg = window.PROJECT_CONFIG || {};
  const $ = id => document.getElementById(id);
  const talkStart = new Date(2026, 8, 20, 21, 30, 0); // local time: 20 Sep 2026, 21:30
  const photos = cfg.photos || [];
  const sessionId = sessionStorage.getItem("lisaSessionId") || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random());
  sessionStorage.setItem("lisaSessionId", sessionId);
  let pageIndex = 0;
  let pageBusy = false;
  let datingInterval = null;
  const isDemo = !!cfg.demoMode;

  const pages = [
    // Pages 1–6: Custom comedic & clock build-up
    { kind: "opening", text: "Helloooooo there" },
    { kind: "opening", text: "So like..." },
    { kind: "opening", text: "You know how we've been talking for a little over two months?" },
    { kind: "clock", text: "Well to be precise..." },
    {
      kind: "joke",
      text: "I would have sent this as a text, but apparently I have elected to become a stationery enthusiast... or I just wanted to make myself do a lot of work😭😭 Please bear with me.",
      subline: "Anyway. On with the matter at hand."
    },
    { kind: "opening", text: "*big sigh* Here we gooooo." },
    { kind: "salutation", title: "Dearest Lady Mhlauli," },

    // Letter broken into short, tension-paced mini-sentences
    {
      kind: "letter",
      paragraphs: [
        "It occurs to me that somewhere within the history of all that exists is a mutual friend who apparently decided she knew something before either of us did.",
        
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Whether she ought to be commended for her foresight or held accountable for my current predicament, I have yet to decide.",
        
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Perhaps both...",
        
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "What began as an ordinary conversation became something I have never quite managed to regard as ordinary ever again.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Had there been some grand revelation... some singular moment in which everything suddenly became clear... this letter would be far easier to write.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Instead, there was merely one conversation",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "followed by another",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "and another",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "until speaking to you became one of the most anticipated parts of my day.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "A rather unfortunate development.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "For before our acquaintance, I had been operating under the comfortable assumption that I possessed a respectable degree of self-command.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "That assumption has suffered considerably.",
      ]
    },    {
      kind: "letter",
      paragraphs: [
        "I have often attempted to determine precisely what exactly it is that you have done.",
      ]
    },    {
      kind: "letter",
      paragraphs: [
        "It would be much easier if I could identify a singular cause.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "One message.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "One moment.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "One conversation.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Instead, there is only",
        "You.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "The ease with which conversation finds us.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "The way silence never feels uncomfortable.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "The curious fact that I seem invariably to leave our conversations in a better mood than the one in which I entered them.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "You became familiar before you became expected.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Expected before you became missed.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "And missed before I possessed the good sense to recognise the danger in any of it.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "I kept expecting the feeling to lessen.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "It became quieter...",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Never smaller.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "I kept waiting for certainty to become reassuring.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Instead, it became alarming.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Because every reasonable thought I possessed seemed determined to arrive at the same destination.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "You.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "And... apparently I have developed a habit of keeping little things that remind me of you...",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "There is a small collection of seashells that can attest to this.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "They could have quite easily been left behind... yet somehow... for some reason... I find myself determined to bring them home... to you.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "I suspect you may be responsible for my increasingly questionable sense of priorities.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "When I first asked your thoughts regarding the possibility of something more between us, you furnished me with an answer that was thoughtful, mature, and entirely sensible.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "You advised patience.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "An admirable recommedation.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "A noble recommendation.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "A recommendation I would have refused from anyone else... for I have no patience for waiting... yet for you, I would have waited a lifetime.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "For whilst patience may be a virtue, I discovered it to be an intolerable occupation where you are concerned.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Nevertheless I waited.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Not because waiting was pleasant.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Not because I possessed any talent for it.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "But because you were worth considerably far more than my impatience.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "And somewhere amidst all that waiting, I arrived at a conclusion I have spent far too long attempting not to arrive at.",
      ]
    },

    // Korean confession with English translation subtitles underneath each line
    {
      kind: "korean",
      lines: [
        ["그래서 이제는 더 이상 모르는 척할 수 없습니다.", "So now I can no longer pretend otherwise."],
      ]
    },
    {
      kind: "korean",
      lines: [
        ["Lisa, 당신은 제가 예상했던 것보다 훨씬 더 특별한 사람이 되었습니다.", "Lisa, you have become far more special to me than I ever anticipated."],
      ]
    },
    {
      kind: "korean",
      lines: [
        ["당신과 이야기하는 것은 제 하루에서 가장 기다려지는 일이 되었고, 시간이 지날수록 저는 더 확신하게 되었습니다.", "Speaking with you has become one of the things I most look forward to each day, and with time I have only become more certain."]
      ]
    },
    {
      kind: "korean",
      lines: [
        ["그래서 이제 묻겠습니다.", "Therefore, I must ask:"],
      ]
    },
    {
      kind: "korean",
      lines: [
        ["제 여자친구가 되어줄 생각 있나요?", "Would you consider being my girlfriend?"],
      ]
    },
    {
      kind: "korean",
      lines: [
        ["당신을 '나의 사람'이라 부를 수 있는 기쁨을 제게 허락해 주시겠어요?", "Would you consider giving me the opportunity to call you mine?"]
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "I cannot promise perfection.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "I cannot promise flawless judgement.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "I most certainly cannot promise a sudden mastery of patience.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "What I can promise is sincerity...",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Consistency...",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Efort...",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "And perhaps one day... one night... we might find ourselves beneath one of those exquisite night skies... stargazing together...",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "No particular rush...",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "No grand arrangements...",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Just the stars overhead... a little time together... and the sort of company that makes even silence feel like enough.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "I think that would a rather lovely evening.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "I am annoyed by how often you occupy my thoughts...",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "I am irritated by how greatly I look forward to speaking with you...",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "I am thoroughly inconvenienced by the certainty with which I feel all of this...",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "And yet, were I afforded the opportunity to undo any of it, I should refuse without hesitation.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "For after all this time, every thought seems to arrive at the very same destination.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "You.",
      ]
    },
    {
      kind: "letter",
      paragraphs: [
        "Yours faithfully...",
        "KD♡"
      ]
    },
    // Final Proposal
    { kind: "proposal" }
  ];

  function elapsedParts(start, now) {
    let cursor = new Date(start), months = 0;
    while (true) {
      const n = new Date(cursor);
      n.setMonth(n.getMonth() + 1);
      if (n <= now) { cursor = n; months++; } else break;
    }
    let days = 0;
    while (true) {
      const n = new Date(cursor);
      n.setDate(n.getDate() + 1);
      if (n <= now) { cursor = n; days++; } else break;
    }
    let seconds = Math.max(0, Math.floor((now - cursor) / 1000));
    const hours = Math.floor(seconds / 3600); seconds %= 3600;
    const minutes = Math.floor(seconds / 60); seconds %= 60;
    return { months, days, hours, minutes, seconds };
  }

  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  function formatElapsed(start, now) {
    const p = elapsedParts(start, now);
    return [
      plural(p.months, "month"),
      plural(p.days, "day"),
      plural(p.hours, "hour"),
      plural(p.minutes, "minute"),
      plural(p.seconds, "second")
    ].join(" · ");
  }

  function tracker(event, extra = {}) {
    if (isDemo || !cfg.trackingEnabled || !cfg.trackerUrl) return;
    const data = { ...extra, event, sessionId, clientTimestamp: new Date().toISOString() };
    try {
      fetch(cfg.trackerUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(data),
        keepalive: true
      }).catch(() => {});
    } catch (_) {}
  }

  function updateClock() {
    const node = $("talkTimer");
    if (node) node.textContent = formatElapsed(talkStart, new Date());
  }
  setInterval(updateClock, 1000);

  if (isDemo) {
    const banner = document.createElement("div");
    banner.className = "demo-banner hand";
    banner.textContent = "FRIENDS' PREVIEW — this is a demo; answers are not saved or sent.";
    document.body.appendChild(banner);
    document.title = "Friends' Preview — Somewhere Between the Stars";
  }
  if (cfg.trackingEnabled && cfg.trackerUrl && !isDemo) {
    $("trackingDisclosure").hidden = false;
  }

  const captions = [
    "a little moment ♡",
    "proof of a good day",
    "kept in my camera roll",
    "you, being you",
    "one for the memories",
    "quite fond of this one",
    "same day, same smiles",
    "just because",
    "a favourite little moment",
    "one more for the collection"
  ];

  function photoMarkup(i, variant = "") {
    const src = photos[i] || "";
    const label = captions[i] || "a little moment ♡";
    const visual = src
      ? `<img src="${src}" alt="A candid photograph" loading="lazy" onerror="this.outerHTML='<div class=\\'photo-placeholder\\'><span>✿</span><small>photo ${String(i + 1).padStart(2, "0")}</small></div>'">`
      : `<div class="photo-placeholder"><span>✿</span><small>photo ${String(i + 1).padStart(2, "0")}</small></div>`;
    return `<figure class="polaroid ${variant}">${visual}</figure>`;
  }

  function decorFor(index) {
    // Spread all 10 photos gently across the book margins so text stays completely clear
    const placements = {
      2: [0],
      9: [1],
      25: [2],
      6: [3],
      20: [4],
      22: [5],
      12: [6],
      14: [7],
      16: [8],
      18: [9]
    };
    const ids = placements[index] || [];
    const variant = index % 4 === 0 ? "sticker sticker-1" : "sticker sticker-2";
    return (
      ids.map(n => photoMarkup(n, variant)).join("") +
      `<span class="pressed-flower flower-one">✿</span><span class="pressed-flower flower-two">✾</span><span class="tiny-star">✧</span>`
    );
  }

  function contentFor(p) {
    if (p.kind === "opening") {
      return `<div class="opening-copy"><p class="hand">${p.text}</p></div>`;
    }
    if (p.kind === "clock") {
      return `<div class="opening-copy"><p class="hand">${p.text}</p><div class="timer hand" id="talkTimer"></div></div>`;
    }
    if (p.kind === "joke") {
      return `<div class="opening-copy"><p class="hand">${p.text}</p><p class="hand subline">${p.subline}</p></div>`;
    }
    if (p.kind === "salutation") {
      return `<div class="opening-copy"><h2 class="hand salutation-solo">${p.title}</h2></div>`;
    }
    if (p.kind === "letter") {
      return `<div class="letter-copy hand">${p.paragraphs
        .map(s => {
          if (s === "Perhaps both...") return `<p class="emphasis">${s}</p>`;
          if (s === "A rather unfortunate development.") return `<p class="special-line">${s}</p>`;
          if (s === "One message.") return `<p class="special-line1">${s}</p>`;
          if (s === "One moment.") return `<p class="special-line1">${s}</p>`;
          if (s === "One conversation.") return `<p class="special-line1">${s}</p>`;
          if (s === "You.") return `<p class="emphasis">You.</p>`;
          if (s === "KD♡") return `<p><span class="signature">KD♡</span></p>`;
          return `<p>${s}</p>`;
        })
        .join("")}</div>`;
    }
    if (p.kind === "korean") {
      return `<div class="korean-copy">${p.lines
        .map(
          ([ko, en]) =>
            `<div class="translation-pair"><p class="hand korean">${ko}</p><p class="hand translation">${en}</p></div>`
        )
        .join("")}</div>`;
    }
    return `<div class="proposal-copy">
      <p class="hand proposal-small">and now, if I may…</p>
      <h2 class="hand">Lisa, would you do me the honour of being my girlfriend?</h2>
      <div class="choice-row">
        <button class="choice yes hand" id="yesButton"><span>✓</span> Yes</button>
        <button class="choice no hand" id="noButton"><span>✗</span> No</button>
      </div>
      <p class="hand choice-hint" id="choiceHint">A perfectly reasonable question, I think.</p>
      <div class="no-confirm" id="noConfirm" hidden>
        <p class="hand">Well, that's a plot twist. I shall endeavour to remain composed. Are you quite sure?</p>
        <button class="hand reconsider" id="reconsiderButton">Actually, let me reconsider ♡</button>
        <button class="hand confirm-no" id="confirmNoButton">Yes, I'm sure</button>
      </div>
    </div>`;
  }

  function render(index, animate = true) {
    const p = pages[index], page = $("page");
    if (animate) {
      page.classList.remove("turn-in");
      page.classList.add("turn-out");
    }
    const delay = animate ? 240 : 0;
    setTimeout(() => {
      $("pageContent").innerHTML = contentFor(p);
      $("pageDecor").innerHTML = decorFor(index);
      $("pageNumber").textContent = `${String(index + 1).padStart(2, "0")}  /  ${String(pages.length).padStart(2, "0")}`;
      $("progress").textContent = `${index + 1} / ${pages.length}`;
      $("prevButton").disabled = index === 0;
      $("nextButton").textContent = index === pages.length - 1 ? "The end" : "Next page →";
      $("nextButton").disabled = index === pages.length - 1;
      page.classList.remove("turn-out");
      page.classList.add("turn-in");
      updateClock();
      bindChoices();
      tracker("page_view", { page: index + 1 });
      pageBusy = false;
    }, delay);
  }

  function go(delta) {
    if (pageBusy) return;
    const target = pageIndex + delta;
    if (target < 0 || target >= pages.length) return;
    pageBusy = true;
    pageIndex = target;
    render(pageIndex, true);
  }

$("beginButton").addEventListener("click", () => {
    $("welcome").classList.add("fade-out");
    setTimeout(() => {
      $("welcome").hidden = true;
      $("stage").hidden = false;
      render(0, false);
      tracker("opened");
    }, 320);
  });

  const fsBtn = $("fullscreenButton");
  if (fsBtn) {
    const reqFs =
      document.documentElement.requestFullscreen ||
      document.documentElement.webkitRequestFullscreen ||
      document.documentElement.msRequestFullscreen;

    if (!reqFs) {
      fsBtn.hidden = true;
    } else {
      fsBtn.addEventListener("click", async () => {
        try {
          if (!document.fullscreenElement && !document.webkitFullscreenElement) {
            await reqFs.call(document.documentElement);
          }
        } catch (_) {}
        $("beginButton").click();
      });
    }
  }

  $("prevButton").addEventListener("click", () => go(-1));
  $("nextButton").addEventListener("click", () => go(1));

function playYesAnimation(durationMs = 2600) {
  const wrap = $("yesCelebration");
  if (!wrap) return Promise.resolve();
  wrap.innerHTML = "";
  wrap.hidden = false;

  const symbols = ["✿", "♡", "✧", "❀", "✦"];
  const count = 34;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "yes-spark hand";
    el.textContent = symbols[i % symbols.length];
    el.style.left = (Math.random() * 94 + 3) + "%";
    const dur = (1.8 + Math.random() * 1.2).toFixed(2) + "s";
    const drift = ((Math.random() - 0.5) * 140).toFixed(0) + "px";
    const rot = ((Math.random() - 0.5) * 70).toFixed(0) + "deg";
    el.style.setProperty("--dur", dur);
    el.style.setProperty("--drift", drift);
    el.style.setProperty("--rot", rot);
    el.style.animationDelay = (Math.random() * 0.65).toFixed(2) + "s";
    wrap.appendChild(el);
  }

  return new Promise(resolve => {
    setTimeout(() => {
      wrap.hidden = true;
      wrap.innerHTML = "";
      resolve();
    }, durationMs);
  });
}

async function startDating() {
  const stamp = new Date().toISOString();
  if (!isDemo) localStorage.setItem("lisaYesTimestamp", stamp);
  tracker("answer", { answer: "yes", yesTimestamp: stamp });

  await playYesAnimation(2600); // Change 2600 to make it longer/shorter (in ms)

  $("stage").hidden = true;
  $("answerScreen").hidden = false;
  $("answerTitle").textContent = isDemo ? "Demo: Yayyy!" : "Yayyy, Lisa!";
  $("answerCopy").textContent = isDemo
    ? "This is only a preview. No real timer or answer has been saved."
    : "You've just made me a rather happy woman.";
  $("datingClockWrap").hidden = false;
  $("answerPostscript").hidden = false;
  $("noFinal").hidden = true;

  const date = new Date(stamp);
  $("yesTimestamp").textContent = `Our little timer began: ${date.toLocaleString(undefined, {
    dateStyle: "long",
    timeStyle: "medium"
  })}${isDemo ? " (demo only)" : ""}`;

  const update = () => {
    $("datingTimer").textContent = formatElapsed(date, new Date());
  };
  update();
  if (datingInterval) clearInterval(datingInterval);
  datingInterval = setInterval(update, 1000);
}

function bindChoices() {
  const yes = $("yesButton");
  const no = $("noButton");
  const backToBook = $("backToBookButton");
  const confirmSureNo = $("confirmSureNoButton");
  const floodBack = $("floodBackButton");

  if (yes) yes.addEventListener("click", startDating);
  if (no) no.addEventListener("click", openNoScreenOne);
  if (backToBook) backToBook.addEventListener("click", returnFromNoToBook);
  if (confirmSureNo) confirmSureNo.addEventListener("click", openNoScreenTwo);
  if (floodBack) floodBack.addEventListener("click", returnFromNoToBook);
}
function spawnRain(containerId, count = 45) {
  const layer = $(containerId);
  if (!layer || layer.dataset.populated) return;
  layer.dataset.populated = "1";
  for (let i = 0; i < count; i++) {
    const drop = document.createElement("span");
    drop.className = "rain-drop";
    drop.style.left = (Math.random() * 100) + "%";
    drop.style.setProperty("--fall-dur", (0.75 + Math.random() * 0.85).toFixed(2) + "s");
    drop.style.animationDelay = (Math.random() * 1.5).toFixed(2) + "s";
    layer.appendChild(drop);
  }
}

function openNoScreenOne() {
  spawnRain("rainOne", 40);
  $("stage").hidden = true;
  $("noScreenTwo").hidden = true;
  $("noScreenOne").hidden = false;
  tracker("no_stage_1");
}

function openNoScreenTwo() {
  spawnRain("rainTwo", 75);
  $("noScreenOne").hidden = true;
  $("noScreenTwo").hidden = false;
  tracker("answer", { answer: "no_confirmed" });
}

function returnFromNoToBook() {
  $("noScreenOne").hidden = true;
  $("noScreenTwo").hidden = true;
  $("stage").hidden = false;
  tracker("reconsidered_from_no");
}

  const starRoot = $("stars");
  for (let i = 0; i < 55; i++) {
    const s = document.createElement("i");
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = Math.random() * 4 + "s";
    starRoot.appendChild(s);
  }
})();