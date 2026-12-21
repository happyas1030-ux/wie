(() => {
  "use strict";
  let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n, a = self;
  a.onmessage = (n2) => {
    let a2 = n2.data;
    if (a2.type === "play") {
      let n3 = e.get(a2.handle);
      if (n3) l(a2.handle, n3);
      let s2 = performance.now(), d2 = Math.max(s2, t.get(a2.handle) ?? s2);
      t.delete(a2.handle), e.set(a2.handle, { duration: a2.duration, events: a2.events, repeat: a2.repeat, startedAt: d2, nextEvent: 0, lastScheduledAt: d2, cleanupAt: null, activeNotes: /* @__PURE__ */ new Set(), usedChannels: /* @__PURE__ */ new Set() });
    } else {
      let t2 = e.get(a2.handle);
      if (t2) l(a2.handle, t2);
    }
    s();
  };
  function s() {
    if (n !== void 0) clearTimeout(n), n = void 0;
    let l2 = performance.now(), c = l2 + 50;
    for (let [e2, n2] of t) if (n2 <= l2) t.delete(e2);
    for (let [t2, n2] of e) {
      if (n2.cleanupAt !== null) {
        if (n2.cleanupAt <= l2) e.delete(t2);
        continue;
      }
      for (; ; ) {
        let s2 = n2.events[n2.nextEvent];
        if (s2) {
          let e2 = n2.startedAt + s2[0];
          if (e2 > c) break;
          d(n2, s2), n2.lastScheduledAt = Math.max(n2.lastScheduledAt, e2), n2.nextEvent++, a.postMessage({ type: "event", handle: t2, deadline: performance.timeOrigin + e2, event: s2 });
          continue;
        }
        let i2 = n2.startedAt + n2.duration;
        if (i2 > c) break;
        n2.lastScheduledAt = Math.max(n2.lastScheduledAt, i2), o(t2, n2, i2, false);
        if (!n2.repeat || n2.duration === 0) {
          i2 <= l2 ? e.delete(t2) : n2.cleanupAt = i2;
          break;
        }
        n2.activeNotes.clear(), n2.usedChannels.clear(), n2.startedAt = Math.max(i2, l2), n2.nextEvent = 0, n2.lastScheduledAt = n2.startedAt;
      }
    }
    let i = 1 / 0;
    for (let t2 of e.values()) if (t2.cleanupAt !== null) i = Math.min(i, t2.cleanupAt - l2);
    else {
      let e2 = t2.events[t2.nextEvent], n2 = e2 ? t2.startedAt + e2[0] : t2.startedAt + t2.duration;
      i = Math.min(i, n2 - l2 - 50);
    }
    for (let e2 of t.values()) i = Math.min(i, e2 - l2);
    if (i !== 1 / 0) n = setTimeout(s, Math.max(0, i));
  }
  function l(n2, a2) {
    e.delete(n2);
    let s2 = Math.max(performance.now(), a2.lastScheduledAt) + 1;
    t.set(n2, s2), o(n2, a2, s2, true);
  }
  function d(e2, t2) {
    if (t2[1] !== "midi" || t2[2].length === 0) return;
    let n2 = t2[2][0];
    if (n2 < 128 || n2 >= 240) return;
    let a2 = n2 & 15;
    e2.usedChannels.add(a2);
    if (t2[2].length < 2) return;
    let s2 = a2 << 8 | t2[2][1];
    if ((n2 & 240) == 128 || (n2 & 240) == 144 && (t2[2][2] ?? 0) === 0) e2.activeNotes.delete(s2);
    else if ((n2 & 240) == 144) e2.activeNotes.add(s2);
  }
  function o(e2, t2, n2, s2) {
    let l2 = [...t2.activeNotes].map((e3) => [e3 >> 8, e3 & 255]);
    a.postMessage({ type: "cleanup", handle: e2, deadline: performance.timeOrigin + n2, channels: [...t2.usedChannels], notes: l2, immediate: s2 });
  }
})();
