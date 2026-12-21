"use strict";
/*! For license information please see index1.0f99559b.js.LICENSE.txt */
(Array.isArray(self.webpackChunk) ? self.webpackChunk : self.webpackChunk = []).push([[812], { 233(e, s, n) {
  n.d(s, { yj: () => R, yv: () => me, $J: () => X, pj: () => P, aM: () => O, Hl: () => ye, Z5: () => ue, gQ: () => de, SH: () => Ee, Y2: () => Re, MB: () => Ae, D6: () => be, T1: () => Se, Rc: () => ae, QH: () => he, n9: () => xe });
  var i = Uint8Array, r = Uint16Array, a = Int32Array, o = new i([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]), l = new i([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]), c = new i([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), u = function(e2, t2) {
    var b2 = new r(31);
    for (var s2 = 0; s2 < 31; ++s2) b2[s2] = t2 += 1 << e2[s2 - 1];
    var n2 = new a(b2[30]);
    for (var s2 = 1; s2 < 30; ++s2) for (var i2 = b2[s2]; i2 < b2[s2 + 1]; ++i2) n2[i2] = i2 - b2[s2] << 5 | s2;
    return { b: b2, r: n2 };
  }, p = u(o, 2), d = p.b, h = p.r;
  d[28] = 258, h[258] = 28;
  var g = u(l, 0), A = g.b;
  g.r;
  var m = new r(32768);
  for (var f = 0; f < 32768; ++f) {
    var y = (f & 43690) >> 1 | (f & 21845) << 1;
    y = (y & 52428) >> 2 | (y & 13107) << 2, y = (y & 61680) >> 4 | (y & 3855) << 4, m[f] = ((y & 65280) >> 8 | (y & 255) << 8) >> 1;
  }
  var b = function(e2, t2, s2) {
    var n2 = e2.length, l2, i2 = 0, a2 = new r(t2);
    for (; i2 < n2; ++i2) if (e2[i2]) ++a2[e2[i2] - 1];
    var o2 = new r(t2);
    for (i2 = 1; i2 < t2; ++i2) o2[i2] = o2[i2 - 1] + a2[i2 - 1] << 1;
    if (s2) {
      l2 = new r(1 << t2);
      var c2 = 15 - t2;
      for (i2 = 0; i2 < n2; ++i2) if (e2[i2]) {
        var u2 = i2 << 4 | e2[i2], p2 = t2 - e2[i2], d2 = o2[e2[i2] - 1]++ << p2;
        for (var h2 = d2 | (1 << p2) - 1; d2 <= h2; ++d2) l2[m[d2] >> c2] = u2;
      }
    } else for (l2 = new r(n2), i2 = 0; i2 < n2; ++i2) if (e2[i2]) l2[i2] = m[o2[e2[i2] - 1]++] >> 15 - e2[i2];
    return l2;
  }, v = new i(288);
  for (var f = 0; f < 144; ++f) v[f] = 8;
  for (var f = 144; f < 256; ++f) v[f] = 9;
  for (var f = 256; f < 280; ++f) v[f] = 7;
  for (var f = 280; f < 288; ++f) v[f] = 8;
  var I = new i(32);
  for (var f = 0; f < 32; ++f) I[f] = 5;
  var C = b(v, 9, 1), k = b(I, 5, 1), w = function(e2) {
    for (var t2 = e2[0], s2 = 1; s2 < e2.length; ++s2) if (e2[s2] > t2) t2 = e2[s2];
    return t2;
  }, E = function(e2, t2, s2) {
    var n2 = t2 / 8 | 0;
    return (e2[n2] | e2[n2 + 1] << 8) >> (t2 & 7) & s2;
  }, B = function(e2, t2) {
    var s2 = t2 / 8 | 0;
    return (e2[s2] | e2[s2 + 1] << 8 | e2[s2 + 2] << 16) >> (t2 & 7);
  }, S = function(e2) {
    return (e2 + 7) / 8 | 0;
  }, _ = function(e2, t2, s2) {
    if (t2 == null || t2 < 0) t2 = 0;
    if (s2 == null || s2 > e2.length) s2 = e2.length;
    return new i(e2.subarray(t2, s2));
  }, ee = ["unexpected EOF", "invalid block type", "invalid length/literal", "invalid distance", "stream finished", "no stream handler", , "no callback", "invalid UTF-8 data", "extra field too long", "date not in range 1980-2099", "filename too long", "stream finishing", "invalid zip data"], x = function(e2, t2, s2) {
    var n2 = Error(t2 || ee[e2]);
    n2.code = e2;
    if (Error.captureStackTrace) Error.captureStackTrace(n2, x);
    if (!s2) throw n2;
    return n2;
  }, te = function(e2, t2, s2, n2) {
    var r2 = e2.length, a2 = n2 ? n2.length : 0;
    if (!r2 || t2.f && !t2.l) return s2 || new i(0);
    var u2 = !s2, p2 = u2 || t2.i != 2, h2 = t2.i;
    if (u2) s2 = new i(r2 * 3);
    var g2 = function(e3) {
      var t3 = s2.length;
      if (e3 > t3) {
        var n3 = new i(Math.max(t3 * 2, e3));
        n3.set(s2), s2 = n3;
      }
    }, m2 = t2.f || 0, f2 = t2.p || 0, y2 = t2.b || 0, v2 = t2.l, I2 = t2.d, ee2 = t2.m, te2 = t2.n, se2 = r2 * 8;
    do {
      if (!v2) {
        m2 = E(e2, f2, 1);
        var ne2 = E(e2, f2 + 1, 3);
        f2 += 3;
        if (!ne2) {
          var ie = S(f2) + 4, re2 = e2[ie - 4] | e2[ie - 3] << 8, ae2 = ie + re2;
          if (ae2 > r2) {
            if (h2) x(0);
            break;
          }
          if (p2) g2(y2 + re2);
          s2.set(e2.subarray(ie, ae2), y2), t2.b = y2 += re2, t2.p = f2 = ae2 * 8, t2.f = m2;
          continue;
        }
        if (ne2 == 1) v2 = C, I2 = k, ee2 = 9, te2 = 5;
        else if (ne2 == 2) {
          var Q2 = E(e2, f2, 31) + 257, oe2 = E(e2, f2 + 10, 15) + 4, le2 = Q2 + E(e2, f2 + 5, 31) + 1;
          f2 += 14;
          var ce2 = new i(le2), D2 = new i(19);
          for (var M2 = 0; M2 < oe2; ++M2) D2[c[M2]] = E(e2, f2 + M2 * 3, 7);
          f2 += oe2 * 3;
          var L2 = w(D2), ue2 = (1 << L2) - 1, pe2 = b(D2, L2, 1);
          for (var M2 = 0; M2 < le2; ) {
            var de2 = pe2[E(e2, f2, ue2)];
            f2 += de2 & 15;
            var ie = de2 >> 4;
            if (ie < 16) ce2[M2++] = ie;
            else {
              var he2 = 0, ge2 = 0;
              if (ie == 16) ge2 = 3 + E(e2, f2, 3), f2 += 2, he2 = ce2[M2 - 1];
              else if (ie == 17) ge2 = 3 + E(e2, f2, 7), f2 += 3;
              else if (ie == 18) ge2 = 11 + E(e2, f2, 127), f2 += 7;
              while (ge2--) ce2[M2++] = he2;
            }
          }
          var T2 = ce2.subarray(0, Q2), R2 = ce2.subarray(Q2);
          ee2 = w(T2), te2 = w(R2), v2 = b(T2, ee2, 1), I2 = b(R2, te2, 1);
        } else x(1);
        if (f2 > se2) {
          if (h2) x(0);
          break;
        }
      }
      if (p2) g2(y2 + 131072);
      for (var Ae2 = (1 << ee2) - 1, me2 = (1 << te2) - 1, X2 = f2; ; X2 = f2) {
        var he2 = v2[B(e2, f2) & Ae2], fe2 = he2 >> 4;
        f2 += he2 & 15;
        if (f2 > se2) {
          if (h2) x(0);
          break;
        }
        if (!he2) x(2);
        if (fe2 < 256) s2[y2++] = fe2;
        else if (fe2 == 256) {
          X2 = f2, v2 = null;
          break;
        } else {
          var P2 = fe2 - 254;
          if (fe2 > 264) {
            var M2 = fe2 - 257, ye2 = o[M2];
            P2 = E(e2, f2, (1 << ye2) - 1) + d[M2], f2 += ye2;
          }
          var O2 = I2[B(e2, f2) & me2], N2 = O2 >> 4;
          if (!O2) x(3);
          f2 += O2 & 15;
          var R2 = A[N2];
          if (N2 > 3) {
            var ye2 = l[N2];
            R2 += B(e2, f2) & (1 << ye2) - 1, f2 += ye2;
          }
          if (f2 > se2) {
            if (h2) x(0);
            break;
          }
          if (p2) g2(y2 + 131072);
          var be2 = y2 + P2;
          if (y2 < R2) {
            var F2 = a2 - R2, ve2 = Math.min(R2, be2);
            if (F2 + y2 < 0) x(3);
            for (; y2 < ve2; ++y2) s2[y2] = n2[F2 + y2];
          }
          for (; y2 < be2; ++y2) s2[y2] = s2[y2 - R2];
        }
      }
      t2.l = v2, t2.p = X2, t2.b = y2, t2.f = m2;
      if (v2) m2 = 1, t2.m = ee2, t2.d = I2, t2.n = te2;
    } while (!m2);
    return y2 != s2.length && u2 ? _(s2, 0, y2) : s2.subarray(0, y2);
  }, t = new i(0);
  function se(e2, t2) {
    return te(e2, { i: 2 }, t2 && t2.out, t2 && t2.dictionary);
  }
  var ne = typeof TextDecoder < "u" && new TextDecoder();
  try {
    ne.decode(t, { stream: true });
  } catch {
  }
  let re, ae = (e2) => {
    re = e2, globalThis.__wieMem = e2;
  }, Q = () => re().buffer, oe = (e2, t2) => {
    let s2 = new DataView(Q());
    return e2 < 0 || e2 + t2 > s2.byteLength ? NaN : t2 === 4 ? s2.getInt32(e2, true) : t2 === 2 ? s2.getUint16(e2, true) : s2.getUint8(e2);
  }, le = (e2, t2, s2) => {
    let n2 = new DataView(Q());
    if (e2 < 0 || e2 + t2 > n2.byteLength) return false;
    t2 === 4 ? n2.setInt32(e2, s2 | 0, true) : t2 === 2 ? n2.setUint16(e2, s2 & 65535, true) : n2.setUint8(e2, s2 & 255);
    return true;
  }, ce = (e2, t2) => t2 === 4 ? e2 | 0 : t2 === 2 ? e2 & 65535 : e2 & 255, D = { size: 4, active: false, truncated: false, addr: new Uint32Array(0), prev: new Int32Array(0), count: 0 }, M = (e2, t2 = 0) => {
    let s2 = D.size, n2 = ce(t2, s2), i2 = 0;
    for (let t3 = 0; t3 < D.count; t3++) {
      let r2 = D.addr[t3], a2 = oe(r2, s2), o2 = D.prev[t3];
      if (!Number.isNaN(a2) && (e2 === "inc" ? a2 > o2 : e2 === "dec" ? a2 < o2 : e2 === "changed" ? a2 !== o2 : e2 === "same" ? a2 === o2 : a2 === n2)) D.addr[i2] = r2, D.prev[i2] = a2, i2++;
    }
    D.count = i2, D.truncated = false;
  }, L = [], ue = () => {
    for (let e2 of L) if (e2.frozen) le(e2.addr, e2.size, e2.value);
  }, pe = false, de = () => pe, he = (e2) => {
    pe = e2;
  }, ge = async (e2, t2) => {
    let s2 = e2.slice(t2.offset, t2.offset + t2.csize);
    return t2.method === 0 ? s2 : se(s2);
  }, T = { map: /* @__PURE__ */ new Map(), archive: void 0, entries: /* @__PURE__ */ new Map(), decoded: /* @__PURE__ */ new Map(), handle: -1, path: "", source: void 0, gain: void 0, stopTimer: void 0, stopAt: 0 }, R = () => {
    try {
      return localStorage.getItem("cheat_bgm") !== "0";
    } catch {
      return true;
    }
  }, Ae = (e2) => {
    try {
      localStorage.setItem("cheat_bgm", e2 ? "1" : "0");
    } catch {
    }
    if (!e2) fe();
  }, me = () => T.map.size > 0;
  globalThis.__cheatDebug = { bgm: T, scan: D, saved: L };
  let X = async (e2) => {
    fe(), T.map.clear(), T.decoded.clear(), T.archive = e2;
    try {
      T.entries = ((e3) => {
        let t3 = /* @__PURE__ */ new Map(), s3 = new DataView(e3.buffer, e3.byteOffset, e3.byteLength), n2 = -1;
        for (let t4 = e3.length - 22; t4 >= Math.max(0, e3.length - 65557); t4--) if (s3.getUint32(t4, true) === 101010256) {
          n2 = t4;
          break;
        }
        if (n2 < 0) return t3;
        let i2 = s3.getUint32(n2 + 16, true), r2 = s3.getUint16(n2 + 10, true), a2 = new TextDecoder();
        for (let n3 = 0; n3 < r2 && i2 + 46 <= e3.length && s3.getUint32(i2, true) === 33639248; n3++) {
          let n4 = s3.getUint16(i2 + 10, true), r3 = s3.getUint32(i2 + 20, true), o2 = s3.getUint16(i2 + 28, true), l2 = s3.getUint16(i2 + 30, true), c2 = s3.getUint16(i2 + 32, true), u2 = s3.getUint32(i2 + 42, true), p2 = a2.decode(e3.subarray(i2 + 46, i2 + 46 + o2)), d2 = s3.getUint16(u2 + 26, true), h2 = s3.getUint16(u2 + 28, true);
          t3.set(p2, { name: p2, method: n4, offset: u2 + 30 + d2 + h2, csize: r3 }), i2 += 46 + o2 + l2 + c2;
        }
        return t3;
      })(e2);
      let t2 = T.entries.get("mp3bgm/map.txt");
      if (!t2) return;
      let s2 = new TextDecoder().decode(await ge(e2, t2));
      for (let e3 of s2.split(/\r?\n/)) {
        let t3 = e3.trim(), s3 = t3.indexOf("=");
        if (!t3 || t3.startsWith("#") || s3 < 0) continue;
        let n2 = parseInt(t3.slice(0, s3).trim(), 10);
        if (n2 > 0) T.map.set(n2, "mp3bgm/" + t3.slice(s3 + 1).trim());
      }
    } catch (e3) {
      console.warn("mp3bgm:", e3);
    }
  };
  function fe() {
    clearTimeout(T.stopTimer), T.stopTimer = void 0;
    try {
      T.source?.stop();
    } catch {
    }
    T.source = void 0, T.handle = -1, T.path = "";
  }
  let P = (e2, t2, s2, n2, i2) => {
    let r2 = n2 && R() ? T.map.get(i2) : void 0;
    if (!r2) {
      if (T.stopTimer && performance.now() - T.stopAt < 60) clearTimeout(T.stopTimer), T.stopTimer = void 0;
      return false;
    }
    clearTimeout(T.stopTimer), T.stopTimer = void 0;
    if (T.path === r2 && T.source) return T.handle = s2, true;
    fe(), T.handle = s2, T.path = r2;
    if (!T.gain || T.gain.context !== e2) T.gain = e2.createGain(), T.gain.gain.value = N, T.gain.connect(t2);
    ((e3, t3) => {
      let s3 = T.decoded.get(t3);
      if (!s3) s3 = (async () => {
        let s4 = T.entries.get(t3);
        if (!s4 || !T.archive) return null;
        let n3 = await ge(T.archive, s4);
        return e3.decodeAudioData(n3.buffer.slice(n3.byteOffset, n3.byteOffset + n3.byteLength));
      })().catch((e4) => (console.warn("mp3bgm decode:", e4), null)), T.decoded.set(t3, s3);
      return s3;
    })(e2, r2).then((t3) => {
      if (!t3 || T.path !== r2 || T.source) return;
      let s3 = e2.createBufferSource();
      s3.buffer = t3, s3.loop = true, s3.connect(T.gain), s3.start(), T.source = s3;
    });
    return true;
  }, ye = (e2) => e2 !== T.handle || !T.path ? false : (clearTimeout(T.stopTimer), T.stopAt = performance.now(), T.stopTimer = setTimeout(fe, 250), true), O = () => fe(), N = 1, be = (e2) => {
    N = e2;
    if (T.gain) T.gain.gain.value = e2;
  }, F = (e2, t2 = {}, ...s2) => {
    let n2 = document.createElement(e2), { cls: i2, ...r2 } = t2;
    if (i2) n2.className = i2;
    Object.assign(n2, r2);
    for (let e3 of s2) n2.append(e3);
    return n2;
  }, ve = (e2) => "0x" + e2.toString(16).toUpperCase(), Ie = (e2) => `${e2}\uBC14\uC774\uD2B8`, Ce = (e2) => {
    if (!(e2 = e2.trim().replace(/,/g, ""))) return;
    let t2 = e2.toLowerCase().startsWith("0x") ? parseInt(e2.slice(2), 16) : Number(e2);
    return Number.isFinite(t2) ? Math.trunc(t2) : void 0;
  }, ke = (e2) => {
    let t2 = F("div"), s2 = F("div", { cls: "cdlg" }, t2), n2 = () => {
      s2.remove(), e2?.();
    };
    s2.addEventListener("click", (e3) => {
      if (e3.target === s2) n2();
    }), document.body.append(s2);
    return { box: t2, close: n2 };
  }, we = "", Ee = () => Be(), Be = () => {
    pe = true;
    let { box: e2, close: t2 } = ke(() => {
      pe = false;
    }), s2 = F("div", { cls: "st" }), n2 = F("input", { type: "text", inputMode: "numeric", placeholder: "\uCC3E\uC744 \uAC12 (\uC608: 1500)", value: we }), i2 = F("button"), r2 = F("button"), a2 = F("div"), o2 = F("div"), l2 = [i2, r2], c2 = (e3) => {
      for (let e4 of l2) e4.disabled = true;
      s2.textContent = "\uAC80\uC0C9 \uC911...", setTimeout(() => {
        let t3 = D.count;
        try {
          e3();
        } catch (e4) {
          console.warn(e4);
        }
        for (let e4 of l2) e4.disabled = false;
        s2.textContent = "", h2(), s2.textContent += D.active ? `  (${t3 ? t3 + " \u2192 " : ""}${D.count}\uACF3)` : "";
      }, 30);
    };
    i2.onclick = () => {
      if (D.active) {
        s2.textContent = "\uD06C\uAE30\uB97C \uBC14\uAFB8\uB824\uBA74 \uBA3C\uC800 [\uC0C8\uB85C \uC2DC\uC791]\uC744 \uB204\uB974\uC138\uC694";
        return;
      }
      D.size = D.size === 4 ? 2 : D.size === 2 ? 1 : 4, h2();
    }, r2.onclick = () => {
      let e3 = Ce(n2.value);
      if (e3 === void 0) {
        s2.textContent = "\uC22B\uC790\uB97C \uC785\uB825\uD558\uC138\uC694";
        return;
      }
      we = n2.value, c2(() => D.active ? M("exact", e3) : ((e4) => {
        let t3 = D.size, s3 = ce(e4, t3), n3 = Q(), i3 = t3 === 4 ? new Int32Array(n3, 0, n3.byteLength >> 2) : t3 === 2 ? new Uint16Array(n3, 0, n3.byteLength >> 1) : new Uint8Array(n3), r3 = new Uint32Array(65536), a3 = new Int32Array(65536), o3 = 0, l3 = false, c3 = t3 === 4 ? 2 : +(t3 === 2);
        for (let e5 = 0; e5 < i3.length; e5++) if (i3[e5] === s3) {
          if (o3 === r3.length) {
            if (o3 >= 2e6) {
              l3 = true;
              break;
            }
            let e6 = new Uint32Array(Math.min(2e6, o3 * 2));
            e6.set(r3), r3 = e6;
            let t4 = new Int32Array(e6.length);
            t4.set(a3), a3 = t4;
          }
          r3[o3] = e5 << c3, a3[o3] = s3, o3++;
        }
        Object.assign(D, { active: true, truncated: l3, addr: r3, prev: a3, count: o3 });
      })(e3));
    };
    let u2 = (e3, t3) => {
      let n3 = F("button", { textContent: e3 });
      return n3.onclick = () => {
        !D.active ? s2.textContent = "\uBA3C\uC800 \uAC12\uC73C\uB85C [\uAC80\uC0C9]\uD558\uC138\uC694" : c2(() => M(t3));
      }, l2.push(n3), n3;
    }, p2 = F("button", { textContent: "\uC0C8\uB85C \uC2DC\uC791" });
    p2.onclick = () => {
      D.active = false, D.count = 0, D.truncated = false, h2();
    };
    let d2 = (e3, t3, s3) => {
      let n3 = ke(), i3 = oe(e3, t3), r3 = F("input", { type: "text", inputMode: "numeric", value: String(s3?.frozen ? s3.value : i3) }), a3 = F("input", { type: "text", placeholder: "\uC774\uB984 (\uC608: \uB3C8)", value: s3?.label ?? "" }), o3 = F("input", { type: "checkbox", checked: s3?.frozen ?? false }), l3 = F("button", { textContent: "\uC801\uC6A9" }), c3 = F("button", { textContent: "\uCDE8\uC18C" }), u3 = F("button", { textContent: "\uBAA9\uB85D\uC5D0\uC11C \uC0AD\uC81C" });
      l3.onclick = () => {
        let i4 = Ce(r3.value);
        if (i4 === void 0) return;
        le(e3, t3, i4);
        let l4 = s3 ?? { addr: e3, size: t3, value: i4, frozen: false, label: "" };
        l4.value = i4, l4.label = a3.value.trim(), l4.frozen = o3.checked;
        if (!s3) L.push(l4);
        n3.close(), h2();
      }, c3.onclick = n3.close, u3.onclick = () => {
        let e4 = L.indexOf(s3);
        if (e4 >= 0) L.splice(e4, 1);
        n3.close(), h2();
      }, n3.box.append(F("h2", { textContent: "\uAC12 \uBC14\uAFB8\uAE30" }), F("div", { cls: "small", textContent: `${ve(e3)} \xB7 ${Ie(t3)} \xB7 \uC9C0\uAE08 \uAC12 ${i3}` }), r3, a3, F("label", {}, o3, "\uAC12 \uACE0\uC815 (\uAC8C\uC784\uC774 \uBC14\uAFD4\uB3C4 \uACC4\uC18D \uC774 \uAC12\uC73C\uB85C)"), F("div", { cls: "row" }, l3, c3), ...s3 ? [u3] : []);
    }, h2 = () => {
      i2.textContent = "\uD06C\uAE30: " + Ie(D.size), r2.textContent = D.active ? "\uC774 \uAC12\uC73C\uB85C \uB2E4\uC2DC \uAC80\uC0C9" : "\uAC80\uC0C9";
      if (!s2.textContent || !s2.textContent.startsWith("\uAC80\uC0C9 \uC911")) s2.textContent = D.active ? `\uD6C4\uBCF4 ${D.count}\uACF3 \xB7 ${Ie(D.size)}${D.truncated ? " (\uB108\uBB34 \uB9CE\uC544 2000000\uACF3\uC5D0\uC11C \uBA48\uCDA4)" : ""}` : "\uAC12\uC744 \uB123\uACE0 [\uAC80\uC0C9]\uC744 \uB204\uB974\uC138\uC694";
      a2.replaceChildren();
      let e3 = Math.min(D.count, 100);
      for (let t3 = 0; t3 < e3; t3++) {
        let e4 = D.addr[t3], s3 = F("div", { cls: "hit", textContent: `${ve(e4)}   =  ${oe(e4, D.size)}` });
        s3.onclick = () => d2(e4, D.size, L.find((t4) => t4.addr === e4 && t4.size === D.size)), a2.append(s3);
      }
      if (D.count > e3) a2.append(F("div", { cls: "small", textContent: `\u2026 \uC678 ${D.count - e3}\uACF3 (\uAC12\uC744 \uBC14\uAFD4 \uAC00\uBA70 \uB354 \uC904\uC774\uC138\uC694)` }));
      if (D.active && D.count > 1 && D.count <= 200) {
        let e4 = F("button", { textContent: `\uD6C4\uBCF4 ${D.count}\uACF3 \uBAA8\uB450 \uAC19\uC740 \uAC12\uC73C\uB85C \uBC14\uAFB8\uAE30` });
        e4.onclick = () => {
          let e5 = ke(), t3 = F("input", { type: "text", inputMode: "numeric", placeholder: "\uC0C8 \uAC12" }), s3 = F("button", { textContent: "\uBC14\uAFB8\uAE30" });
          s3.onclick = () => {
            let s4 = Ce(t3.value);
            if (s4 !== void 0) for (let e6 = 0; e6 < D.count; e6++) le(D.addr[e6], D.size, s4);
            e5.close(), h2();
          };
          let n3 = F("button", { textContent: "\uCDE8\uC18C" });
          n3.onclick = e5.close, e5.box.append(F("h2", { textContent: "\uBAA8\uB450 \uBC14\uAFB8\uAE30" }), F("div", { cls: "small", textContent: "\uC5C9\uB6B1\uD55C \uACF3\uAE4C\uC9C0 \uBC14\uB00C\uBA74 \uAC8C\uC784\uC774 \uBA48\uCD9C \uC218 \uC788\uC5B4\uC694." }), t3, F("div", { cls: "row" }, s3, n3));
        }, a2.append(e4);
      }
      o2.replaceChildren();
      if (!L.length) o2.append(F("div", { cls: "small", textContent: "(\uC5C6\uC74C) \uD6C4\uBCF4\uB97C \uB20C\uB7EC \uC800\uC7A5\uD558\uAC70\uB098 \uACE0\uC815\uD558\uC138\uC694" }));
      for (let e4 of L) {
        let t3 = F("input", { type: "checkbox", checked: e4.frozen });
        t3.onchange = () => {
          if (t3.checked && !e4.frozen) e4.value = oe(e4.addr, e4.size);
          e4.frozen = t3.checked;
        };
        let s3 = F("div", { cls: "hit", textContent: `${e4.label ? e4.label + "  " : ""}${ve(e4.addr)} = ${oe(e4.addr, e4.size)} (${Ie(e4.size)})` });
        s3.onclick = () => d2(e4.addr, e4.size, e4);
        let n3 = F("label", {}, t3, "\uACE0\uC815");
        n3.style.flex = "none", o2.append(F("div", { cls: "row" }, s3, n3));
      }
    }, g2 = F("button", { textContent: "\uB2EB\uAE30" });
    g2.onclick = t2;
    let A2 = F("button", { textContent: "\uAC12 \uC0C8\uB85C\uACE0\uCE68" });
    A2.onclick = h2, e2.append(F("h2", { textContent: "\uCE58\uD2B8 (\uBA54\uBAA8\uB9AC \uAC80\uC0C9)" }), s2, F("div", { cls: "row" }, n2, i2), F("div", { cls: "row" }, r2, p2), F("div", { cls: "row" }, u2("\uCEE4\uC9D0", "inc"), u2("\uC791\uC544\uC9D0", "dec"), u2("\uBC14\uB01C", "changed"), u2("\uADF8\uB300\uB85C", "same")), F("div", { cls: "small", textContent: "\uC0AC\uC6A9\uBC95: \uAC8C\uC784 \uC18D \uC22B\uC790(\uB3C8, \uCCB4\uB825 \uB4F1)\uB97C \uB123\uACE0 [\uAC80\uC0C9] \u2192 \uB2EB\uACE0 \uAC8C\uC784\uC5D0\uC11C \uADF8 \uC22B\uC790\uB97C \uBC14\uAFBC \uB4A4 \uB2E4\uC2DC \uC5F4\uC5B4 \uC0C8 \uC22B\uC790\uB85C [\uAC80\uC0C9]. \uD6C4\uBCF4\uAC00 \uBA87 \uAC1C\uB85C \uC904\uBA74 \uB20C\uB7EC\uC11C \uAC12\uC744 \uBC14\uAFB8\uAC70\uB098 \uACE0\uC815\uD558\uC138\uC694. \uC548 \uCC3E\uC544\uC9C0\uBA74 \uD06C\uAE30\uB97C \uBC14\uAFD4 \uC0C8\uB85C \uC2DC\uC791\uD574 \uBCF4\uC138\uC694." }), F("h2", { textContent: "\uD6C4\uBCF4" }), a2, F("h2", { textContent: "\uC800\uC7A5\uD55C \uC8FC\uC18C" }), o2, F("div", { cls: "row" }, A2, g2)), h2();
  }, q = () => [], Se = (e2) => {
    q = e2;
  }, _e = (e2) => {
    let t2 = 8, s2 = Math.round(innerHeight * 0.3);
    try {
      let e3 = JSON.parse(localStorage.getItem("cheat_cpos") ?? "null");
      if (e3) t2 = e3.x * (innerWidth - 46), s2 = e3.y * (innerHeight - 46);
    } catch {
    }
    e2.style.left = Math.max(0, Math.min(innerWidth - 46, t2)) + "px", e2.style.top = Math.max(0, Math.min(innerHeight - 46, s2)) + "px";
  }, Qe, xe = (e2) => {
    if (!Qe) {
      document.head.append(F("style", { textContent: "\n#cbtn{position:fixed;z-index:50;width:46px;height:46px;border-radius:50%;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.5);\n color:#fff;font:700 20px system-ui;display:flex;align-items:center;justify-content:center;touch-action:none;user-select:none;-webkit-user-select:none;opacity:.8}\n.cdlg{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:16px}\n.cdlg>div{background:#1c1f26;color:#eef;border-radius:14px;max-width:480px;width:100%;max-height:90vh;overflow:auto;padding:16px;font:15px/1.45 system-ui}\n.cdlg h2{margin:0 0 10px;font-size:18px}.cdlg button{font:15px system-ui;min-height:44px;border-radius:10px;border:1px solid #3a4050;background:#2a2f3a;color:#eef;padding:6px 10px;margin:3px 0}\n.cdlg button:disabled{opacity:.45}.cdlg .row{display:flex;gap:6px}.cdlg .row>*{flex:1}.cdlg input{font:16px system-ui;min-height:44px;border-radius:10px;border:1px solid #3a4050;background:#11131a;color:#fff;padding:6px 10px;width:100%}\n.cdlg .menu button{display:block;width:100%;text-align:left}.cdlg .hit{font:14px ui-monospace,monospace;padding:10px 6px;border-bottom:1px solid #2c313c;cursor:pointer}\n.cdlg .small{font-size:12.5px;color:#aab}.cdlg .st{font-weight:600;margin-bottom:8px}.cdlg label{display:flex;gap:8px;align-items:center;margin:8px 0}\n.cdlg input[type=checkbox]{width:22px;height:22px;min-height:0}" }));
      let e3 = F("div", { id: "cbtn", textContent: "C" });
      e3.setAttribute("role", "button"), e3.setAttribute("aria-label", "C \uBA54\uB274");
      let t2 = 0, s2 = 0, n2 = 0, i2 = 0, r2 = false, a2 = -1;
      e3.addEventListener("pointerdown", (o3) => {
        a2 = o3.pointerId, e3.setPointerCapture(a2), t2 = o3.clientX, s2 = o3.clientY, n2 = e3.offsetLeft, i2 = e3.offsetTop, r2 = false, e3.style.opacity = "1", o3.preventDefault();
      }), e3.addEventListener("pointermove", (o3) => {
        if (o3.pointerId !== a2) return;
        let l2 = o3.clientX - t2, c2 = o3.clientY - s2;
        if (!r2 && Math.abs(l2) + Math.abs(c2) > 8) r2 = true;
        if (r2) e3.style.left = Math.max(0, Math.min(innerWidth - 46, n2 + l2)) + "px", e3.style.top = Math.max(0, Math.min(innerHeight - 46, i2 + c2)) + "px";
      });
      let o2 = (t3) => {
        if (t3.pointerId === a2) {
          a2 = -1, e3.style.opacity = ".8";
          if (r2) try {
            localStorage.setItem("cheat_cpos", JSON.stringify({ x: e3.offsetLeft / Math.max(1, innerWidth - 46), y: e3.offsetTop / Math.max(1, innerHeight - 46) }));
          } catch {
          }
          else if (t3.type === "pointerup") ((e4) => {
            pe = true;
            let { box: t4, close: s3 } = ke(() => {
              pe = false;
            }), n3 = F("div", { cls: "menu" }), i3 = (e5, t5) => {
              let i4 = F("button", { textContent: e5 });
              i4.onclick = () => {
                s3(), t5();
              }, n3.append(i4);
            };
            i3("\uCE58\uD2B8 \uBA54\uB274", Be);
            for (let e5 of q()) i3(e5.label, e5.action);
            i3(`\uBC30\uACBD\uC74C MP3 \uAD50\uCCB4: ${R() ? "\uCF1C\uC9D0" : "\uAEBC\uC9D0"}${me() ? "" : " (\uC774 \uAC8C\uC784\uC740 mp3bgm \uC5C6\uC74C)"}`, () => {
              try {
                localStorage.setItem("cheat_bgm", R() ? "0" : "1");
              } catch {
              }
              if (!R()) fe();
            }), i3("C \uBC84\uD2BC \uC704\uCE58 \uCD08\uAE30\uD654", () => {
              try {
                localStorage.removeItem("cheat_cpos");
              } catch {
              }
              _e(e4);
            }), t4.append(F("h2", { textContent: "C \uBA54\uB274" }), n3);
          })(e3);
        }
      };
      e3.addEventListener("pointerup", o2), e3.addEventListener("pointercancel", o2), addEventListener("resize", () => _e(e3)), document.body.append(e3), Qe = e3, _e(e3);
    }
    Qe.hidden = !e2;
  }, De = /* @__PURE__ */ new Set(["wie_app_library", "wie_arm_aot"]), Me = (e2) => {
    let t2 = "";
    for (let s2 = 0; s2 < e2.length; s2 += 32768) t2 += String.fromCharCode(...e2.subarray(s2, s2 + 32768));
    return btoa(t2);
  }, G = (e2) => Uint8Array.from(atob(e2), (e3) => e3.charCodeAt(0)), U = (e2) => e2 instanceof ArrayBuffer ? { $ab: Me(new Uint8Array(e2)) } : ArrayBuffer.isView(e2) ? { $u8: Me(new Uint8Array(e2.buffer, e2.byteOffset, e2.byteLength)) } : Array.isArray(e2) ? e2.map(U) : e2 && "object" == typeof e2 ? Object.fromEntries(Object.entries(e2).map(([e3, t2]) => [e3, U(t2)])) : e2, K = (e2) => Array.isArray(e2) ? e2.map(K) : e2 && "object" == typeof e2 ? "string" == typeof e2.$ab ? G(e2.$ab).buffer : "string" == typeof e2.$u8 ? G(e2.$u8) : Object.fromEntries(Object.entries(e2).map(([e3, t2]) => [e3, K(t2)])) : e2, Le = (e2) => new Promise((t2, s2) => {
    e2.onsuccess = () => t2(e2.result), e2.onerror = () => s2(e2.error);
  }), Te = (e2, t2, s2 = []) => new Promise((n2, i2) => {
    let r2 = t2 ? indexedDB.open(e2, t2) : indexedDB.open(e2);
    r2.onupgradeneeded = () => {
      for (let e3 of s2) if (!r2.result.objectStoreNames.contains(e3)) r2.result.createObjectStore(e3);
    }, r2.onsuccess = () => n2(r2.result), r2.onerror = () => i2(r2.error);
  }), Re = () => {
    let { box: e2, close: t2 } = ke(), s2 = F("textarea", { rows: 6, placeholder: "\uBC31\uC5C5 \uAE00\uC790\uAC00 \uC5EC\uAE30 \uB098\uC640\uC694 / \uBCF5\uC6D0\uD560 \uBC31\uC5C5\uC744 \uBD99\uC5EC\uB123\uC73C\uC138\uC694" });
    s2.style.cssText = "width:100%;font:12px ui-monospace,monospace;background:#11131a;color:#fff;border-radius:10px;border:1px solid #3a4050";
    let n2 = F("div", { cls: "small" }), i2 = F("button", { textContent: "\uBC31\uC5C5 \uB9CC\uB4E4\uAE30" }), r2 = F("button", { textContent: "\uBCF5\uC0AC" }), a2 = F("input", { type: "file", accept: ".txt,text/plain" }), o2 = F("button", { textContent: "\uBD99\uC5EC\uB123\uC740 \uBC31\uC5C5\uC73C\uB85C \uBCF5\uC6D0" }), l2 = F("button", { textContent: "\uB2EB\uAE30" });
    i2.onclick = async () => {
      n2.textContent = "\uB9CC\uB4DC\uB294 \uC911...";
      try {
        s2.value = await (async () => {
          let e3 = {};
          for (let t3 of await indexedDB.databases()) {
            if (!t3.name || De.has(t3.name) || !t3.name.startsWith("wie_")) continue;
            let s3 = await Te(t3.name), n3 = {};
            for (let e4 of Array.from(s3.objectStoreNames)) {
              let t4 = s3.transaction(e4, "readonly").objectStore(e4), i3 = await Le(t4.getAllKeys()), r3 = await Le(s3.transaction(e4, "readonly").objectStore(e4).getAll());
              n3[e4] = i3.map((e5, t5) => [U(e5), U(r3[t5])]);
            }
            e3[t3.name] = { version: s3.version, stores: n3 }, s3.close();
          }
          return "WIESAVE1:" + JSON.stringify(e3);
        })(), n2.textContent = `${s2.value.length.toLocaleString()}\uC790. [\uBCF5\uC0AC]\uD574\uC11C \uBA54\uBAA8 \uC571 \uB4F1\uC5D0 \uBCF4\uAD00\uD558\uC138\uC694.`;
      } catch (e3) {
        n2.textContent = "\uC2E4\uD328: " + e3;
      }
    }, r2.onclick = async () => {
      try {
        await navigator.clipboard.writeText(s2.value), n2.textContent = "\uBCF5\uC0AC\uD588\uC5B4\uC694";
      } catch {
        s2.select(), n2.textContent = "\uC790\uB3D9 \uBCF5\uC0AC\uAC00 \uB9C9\uD600 \uC788\uC5B4\uC694. \uAE00\uC790\uB97C \uAE38\uAC8C \uB20C\uB7EC \uC804\uCCB4 \uC120\uD0DD \uD6C4 \uBCF5\uC0AC\uD558\uC138\uC694.";
      }
    }, a2.onchange = async () => {
      let e3 = a2.files?.[0];
      if (e3) s2.value = await e3.text();
    }, o2.onclick = async () => {
      n2.textContent = "\uBCF5\uC6D0 \uC911...";
      try {
        let e3 = await (async (e4) => {
          if (!(e4 = e4.trim()).startsWith("WIESAVE1:")) throw Error("\uBC31\uC5C5 \uD615\uC2DD\uC774 \uC544\uB2C8\uC5D0\uC694");
          let t3 = JSON.parse(e4.slice(9)), s3 = 0;
          for (let [e5, n3] of Object.entries(t3)) {
            let t4 = await Te(e5);
            if (Object.keys(n3.stores).filter((e6) => !t4.objectStoreNames.contains(e6)).length) {
              let s4 = Math.max(t4.version + 1, n3.version);
              t4.close(), t4 = await Te(e5, s4, Object.keys(n3.stores));
            }
            for (let [e6, i3] of Object.entries(n3.stores)) {
              let n4 = t4.transaction(e6, "readwrite"), r3 = n4.objectStore(e6);
              for (let [e7, t5] of i3) r3.put(K(t5), K(e7)), s3++;
              await new Promise((e7, t5) => {
                n4.oncomplete = () => e7(), n4.onerror = () => t5(n4.error);
              });
            }
            t4.close();
          }
          return s3;
        })(s2.value);
        n2.textContent = `${e3}\uAC1C \uD56D\uBAA9\uC744 \uBCF5\uC6D0\uD588\uC5B4\uC694. \uAC8C\uC784\uC744 \uB2E4\uC2DC \uC2DC\uC791\uD558\uBA74 \uC801\uC6A9\uB3FC\uC694.`;
      } catch (e3) {
        n2.textContent = "\uC2E4\uD328: " + e3;
      }
    }, l2.onclick = t2, e2.append(F("h2", { textContent: "\uC138\uC774\uBE0C \uBC31\uC5C5 / \uBCF5\uC6D0" }), F("div", { cls: "small", textContent: "\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0 \uC800\uC7A5\uB41C \uBAA8\uB4E0 \uAC8C\uC784\uC758 \uC138\uC774\uBE0C\uB97C \uAE00\uC790\uB85C \uBC14\uAFD4 \uBCF4\uAD00\uD558\uAC70\uB098, \uADF8 \uAE00\uC790\uB85C \uB418\uB3CC\uB824\uC694. \uD30C\uC77C(.txt)\uC5D0\uC11C \uBD88\uB7EC\uC62C \uC218\uB3C4 \uC788\uC5B4\uC694." }), F("div", { cls: "row" }, i2, r2), s2, a2, o2, n2, l2);
  };
}, 870(e, t, s) {
  let n = { language: "system", midiVolume: 0.5, pcmVolume: 0.5, helpDismissed: false, welcomeSeen: false }, i = { get(e2) {
    try {
      let t2 = JSON.parse(localStorage.getItem(`wie_config_${e2}`) ?? "null");
      if (e2 === "language" && t2 !== "system" && t2 !== "ko" && t2 !== "en") return n[e2];
      if (typeof t2 == typeof n[e2] && ("number" != typeof t2 || t2 >= 0 && t2 <= 1)) return t2;
    } catch {
    }
    return n[e2];
  }, set(e2, t2) {
    localStorage.setItem(`wie_config_${e2}`, JSON.stringify(t2));
  } };
  s.d(t, ["i", 0, i]);
}, 78(e, t, s) {
  s.d(t, { JK: () => c, UK: () => p, cR: () => d, t: () => l });
  var n = s(870);
  let i = { pageTitle: "wie - \uD53C\uCC98\uD3F0 \uC571 \uC5D0\uBBAC\uB808\uC774\uD130 (WIPI/J2ME)", pageDescription: "\uC61B \uD55C\uAD6D \uD53C\uCC98\uD3F0\uC758 WIPI/J2ME \uC571\uC744 \uC6F9 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uBC14\uB85C \uC2E4\uD589\uD558\uB294 \uC5D0\uBBAC\uB808\uC774\uD130. \uC571\uC744 \uBE0C\uB77C\uC6B0\uC800\uC5D0 \uBCF4\uAD00\uD558\uACE0 \uBAA8\uBC14\uC77C\uACFC PC\uC5D0\uC11C \uC2E4\uD589\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", pageKeywords: "wie, WIPI, J2ME, \uD53C\uCC98\uD3F0, \uD53C\uCC98\uD3F0 \uC571, \uC5D0\uBBAC\uB808\uC774\uD130, \uBAA8\uBC14\uC77C \uC571, \uCD94\uC5B5\uC758 \uC571, \uD734\uB300\uD3F0 \uC5D0\uBBAC\uB808\uC774\uD130", socialTitle: "wie - \uD53C\uCC98\uD3F0 \uC571 \uC5D0\uBBAC\uB808\uC774\uD130", socialDescription: "\uC61B \uD55C\uAD6D \uD53C\uCC98\uD3F0\uC758 WIPI/J2ME \uC571\uC744 \uC6F9 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uBC14\uB85C \uC2E4\uD589\uD558\uB294 \uC5D0\uBBAC\uB808\uC774\uD130.", socialLocale: "ko_KR", library: "\uB77C\uC774\uBE0C\uB7EC\uB9AC", menu: "\uBA54\uB274", settings: "\uC124\uC815", help: "\uC870\uC791 \uB3C4\uC6C0\uB9D0", projectWebsite: "\uC6F9\uC0AC\uC774\uD2B8", libraryLoading: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uBD88\uB7EC\uC624\uB294 \uC911\uC785\uB2C8\uB2E4.", libraryPages: "\uB77C\uC774\uBE0C\uB7EC\uB9AC \uD398\uC774\uC9C0", advertisement: "\uAD11\uACE0", supportDevelopment: "\uAC1C\uBC1C\uC744 \uD6C4\uC6D0\uD574 \uC8FC\uC138\uC694", backToLibrary: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uB85C \uB3CC\uC544\uAC00\uAE30", preparing: "\uC2E4\uD589 \uC900\uBE44\uC911", keypad: "\uC571 \uD0A4\uD328\uB4DC", up: "\uC704", left: "\uC67C\uCABD", right: "\uC624\uB978\uCABD", down: "\uC544\uB798", leftSoftKey: "\uC67C\uCABD \uC18C\uD504\uD2B8\uD0A4", rightSoftKey: "\uC624\uB978\uCABD \uC18C\uD504\uD2B8\uD0A4", leftShift: "\uC67C\uCABD Shift", rightShift: "\uC624\uB978\uCABD Shift", close: "\uB2EB\uAE30", soundEffects: "\uD6A8\uACFC\uC74C", language: "\uC5B8\uC5B4", welcome: "wie\uC5D0 \uC624\uC2E0 \uAC83\uC744 \uD658\uC601\uD569\uB2C8\uB2E4", welcomeDescription: "wie\uB294 WIPI, J2ME \uB4F1 \uD53C\uCC98\uD3F0 \uC571\uC744 \uC774 \uAE30\uAE30\uC5D0\uC11C \uBCF4\uAD00\uD558\uACE0 \uC2E4\uD589\uD560 \uC218 \uC788\uB294 \uC5D0\uBBAC\uB808\uC774\uD130\uC785\uB2C8\uB2E4.", welcomeAdd: "WIPI ZIP \uB610\uB294 J2ME JAR \uD30C\uC77C\uC744 \uC120\uD0DD\uD569\uB2C8\uB2E4.", launchApp: "\uC571 \uC2E4\uD589", welcomeLaunch: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0\uC11C \uCD94\uAC00\uB41C \uC571 \uC544\uC774\uCF58\uC744 \uB204\uB985\uB2C8\uB2E4.", manageApps: "\uC571 \uAD00\uB9AC", welcomeManage: "\uC571 \uC774\uB984 \uC606 \uBA54\uB274\uC5D0\uC11C \uC571\uC774\uB098 \uC800\uC7A5 \uACF5\uAC04\uC744 \uC0AD\uC81C\uD569\uB2C8\uB2E4.", dismissWelcome: "\uB2EB\uACE0 \uB354 \uC774\uC0C1 \uBCF4\uC9C0 \uC54A\uAE30", chooseArchiveDescription: "WIPI ZIP \uB610\uB294 J2ME JAR \uD30C\uC77C\uC744 \uC120\uD0DD\uD558\uAC70\uB098 \uC774 \uCC3D\uC5D0 \uB04C\uC5B4\uB2E4 \uB193\uC73C\uC138\uC694. J2ME JAD \uD30C\uC77C\uC740 \uC774\uB984\uC774 \uAC19\uC740 JAR \uD30C\uC77C\uACFC \uD568\uAED8 \uC120\uD0DD\uD558\uC138\uC694.", chooseFile: "\uD30C\uC77C \uC120\uD0DD", deleteConfirmation: "\uC774 \uC571\uC744 \uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0\uC11C \uC0AD\uC81C\uD569\uB2C8\uB2E4.", deleteStorageConfirmation: "\uC774 \uC571\uC758 \uC800\uC7A5 \uB370\uC774\uD130\uAC00 \uC0AD\uC81C\uB429\uB2C8\uB2E4. \uC571\uC740 \uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0 \uADF8\uB300\uB85C \uB0A8\uC2B5\uB2C8\uB2E4.", cancel: "\uCDE8\uC18C", delete: "\uC0AD\uC81C", confirm: "\uD655\uC778", textInput: "\uBB38\uC790 \uC785\uB825", numbers123: "\uC22B\uC790 1, 2, 3", numbers456: "\uC22B\uC790 4, 5, 6", numbers789: "\uC22B\uC790 7, 8, 9", arrowKeys: "\uBC29\uD5A5\uD0A4", move: "\uC774\uB3D9", hideHelp: "\uB2E4\uC2DC \uBCF4\uC9C0 \uC54A\uAE30", restartRequired: "\uC624\uB958\uB85C \uC2E4\uD589\uC774 \uC911\uB2E8\uB418\uC5C8\uC2B5\uB2C8\uB2E4. wie \uC571\uC744 \uC644\uC804\uD788 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC2E4\uD589\uD574 \uC8FC\uC138\uC694.", emulatorStopped: "\uC5D0\uBBAC\uB808\uC774\uD130\uAC00 \uC911\uB2E8\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC2E4\uD589\uD558\uB824\uBA74 \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694.", libraryOpenFailed: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. {error}", settingsSaveFailed: "\uC124\uC815\uC744 \uC800\uC7A5\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. {error}", installAdditionalArchive: "\uCD94\uAC00 \uB370\uC774\uD130 \uC124\uCE58", additionalArchiveInstalled: "\uCD94\uAC00 \uB370\uC774\uD130\uB97C \uC124\uCE58\uD588\uC2B5\uB2C8\uB2E4.", installAdditionalArchiveFailed: "\uCD94\uAC00 \uB370\uC774\uD130\uB97C \uC124\uCE58\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. {error}", deleteApp: "\uC571 \uC0AD\uC81C", deleteStorage: "\uC800\uC7A5 \uACF5\uAC04 \uC0AD\uC81C", addApp: "\uC571 \uCD94\uAC00", libraryPage: "{page} / {count} \uD398\uC774\uC9C0", appMenu: "{title} \uBA54\uB274", goToPage: "{page} \uD398\uC774\uC9C0\uB85C \uC774\uB3D9", checkingFiles: "{count}\uAC1C \uC571 \uD30C\uC77C\uC744 \uD655\uC778\uD558\uB294 \uC911\uC785\uB2C8\uB2E4.", invalidArchive: "ZIP, JAR \uB610\uB294 JAD \uD30C\uC77C\uC774 \uC544\uB2D9\uB2C8\uB2E4.", jadWithoutJar: "\uC774\uB984\uC774 \uAC19\uC740 JAR \uD30C\uC77C\uC744 \uD568\uAED8 \uC120\uD0DD\uD574\uC57C \uD569\uB2C8\uB2E4.", appsAdded: "{count}\uAC1C \uC571\uC744 \uCD94\uAC00\uD588\uC2B5\uB2C8\uB2E4.", importFailures: "\uCD94\uAC00\uD558\uC9C0 \uBABB\uD55C \uD30C\uC77C: {files}", importFailed: "\uC571\uC744 \uCD94\uAC00\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. {error}", deleteFailed: "\uC571\uC744 \uC0AD\uC81C\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. {error}", deleteStorageFailed: "\uC800\uC7A5 \uACF5\uAC04\uC744 \uC0AD\uC81C\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. {error}", appAlreadyAdded: "\uC774\uBBF8 \uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0 \uCD94\uAC00\uB41C \uC571\uC785\uB2C8\uB2E4: {title}", appFileMissing: "\uC800\uC7A5\uB41C \uC571 \uD30C\uC77C\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4." }, r = { pageTitle: "wie - Feature Phone App Emulator (WIPI/J2ME)", pageDescription: "Run WIPI/J2ME apps from Korean feature phones directly in your browser. Keep apps in your browser and run them on mobile or desktop.", pageKeywords: "wie, WIPI, J2ME, feature phone, feature phone apps, emulator, mobile apps, retro apps, phone emulator", socialTitle: "wie - Feature Phone App Emulator", socialDescription: "Run WIPI/J2ME apps from Korean feature phones directly in your browser.", socialLocale: "en_US", library: "Library", menu: "Menu", settings: "Settings", help: "Controls", projectWebsite: "Website", libraryLoading: "Loading library.", libraryPages: "Library pages", advertisement: "Advertisement", supportDevelopment: "Support the development", backToLibrary: "Back to library", preparing: "Preparing to start", keypad: "App keypad", up: "Up", left: "Left", right: "Right", down: "Down", leftSoftKey: "Left soft key", rightSoftKey: "Right soft key", leftShift: "Left Shift", rightShift: "Right Shift", close: "Close", soundEffects: "Sound effects", language: "Language", welcome: "Welcome to wie", welcomeDescription: "wie is an emulator for storing and running feature phone apps such as WIPI and J2ME on this device.", welcomeAdd: "Choose WIPI ZIP or J2ME JAR files.", launchApp: "Run an app", welcomeLaunch: "Select an app icon in the library.", manageApps: "Manage apps", welcomeManage: "Use the menu next to an app\u2019s name to delete the app or its saved data.", dismissWelcome: "Close and don't show again", chooseArchiveDescription: "Choose WIPI ZIP or J2ME JAR files, or drag and drop them here. Choose a J2ME JAD file together with the JAR file of the same name.", chooseFile: "Choose files", deleteConfirmation: "This app will be deleted from the library.", deleteStorageConfirmation: "This app\u2019s saved data will be deleted. The app will stay in the library.", cancel: "Cancel", delete: "Delete", confirm: "Confirm", textInput: "Text input", numbers123: "Numbers 1, 2, 3", numbers456: "Numbers 4, 5, 6", numbers789: "Numbers 7, 8, 9", arrowKeys: "Arrow keys", move: "Move", hideHelp: "Don't show again", restartRequired: "An error stopped the app. Fully close wie and open it again.", emulatorStopped: "The emulator has stopped. Refresh the page to run it again.", libraryOpenFailed: "Could not open the library. {error}", settingsSaveFailed: "Could not save settings. {error}", installAdditionalArchive: "Install additional data", additionalArchiveInstalled: "Additional data installed.", installAdditionalArchiveFailed: "Could not install additional data. {error}", deleteApp: "Delete app", deleteStorage: "Delete storage", addApp: "Add app", libraryPage: "Page {page} of {count}", appMenu: "Menu for {title}", goToPage: "Go to page {page}", checkingFiles: "Checking app files: {count}.", invalidArchive: "Not a ZIP, JAR, or JAD file.", jadWithoutJar: "Choose the JAR file of the same name together.", appsAdded: "Apps added: {count}.", importFailures: "Files not added: {files}", importFailed: "Could not add apps. {error}", deleteFailed: "Could not delete the app. {error}", deleteStorageFailed: "Could not delete the app\u2019s storage. {error}", appAlreadyAdded: "This app is already in the library: {title}", appFileMissing: "The saved app file could not be found." }, a = "system", o = "en";
  function l(e2, t2 = {}) {
    return (o === "ko" ? i : r)[e2].replace(/\{(\w+)\}/g, (e3, s2) => Object.prototype.hasOwnProperty.call(t2, s2) ? String(t2[s2]) : e3);
  }
  function c() {
    return o;
  }
  function u() {
    let e2 = a === "system" ? /^ko(?:-|$)/i.test(navigator.language) ? "ko" : "en" : a, t2 = o !== e2;
    o = e2, document.documentElement.lang = o;
    for (let e3 of ["text", "title", "aria-label", "content"]) for (let t3 of document.querySelectorAll(`[data-i18n-${e3}]`)) {
      let s2 = t3.getAttribute(`data-i18n-${e3}`);
      e3 === "text" ? t3.textContent = l(s2) : t3.setAttribute(e3, l(s2));
    }
    if (t2) document.dispatchEvent(new Event("wie:languagechange"));
  }
  function p() {
    a = n.i.get("language"), u(), window.addEventListener("languagechange", u);
  }
  function d(e2) {
    n.i.set("language", e2), a = e2, u();
  }
}, 729(e, t, s) {
  var n = s(536), i = s(181), r = s(269);
  function a(e2) {
    let t2 = e2.protocol ? `${e2.protocol}:` : "", s2 = e2.port ? `:${e2.port}` : "";
    return `${t2}//${e2.host}${s2}${e2.path ? `/${e2.path}` : ""}/api/`;
  }
  function o(e2, t2, s2) {
    return t2 || `${`${a(e2)}${e2.projectId}/envelope/`}?${function(e3, t3) {
      let s3 = { sentry_version: "7" };
      if (e3.publicKey) s3.sentry_key = e3.publicKey;
      if (t3) s3.sentry_client = `${t3.name}/${t3.version}`;
      return new URLSearchParams(s3).toString();
    }(e2, s2)}`;
  }
  function l(e2, t2) {
    let s2 = (0, i.Vn)(e2);
    if (!s2) return "";
    let n2 = `${a(s2)}embed/error-page/`, r2 = `dsn=${(0, i.Bn)(s2)}`;
    for (let e3 in t2) {
      if (e3 === "dsn" || e3 === "onClose" || e3 === "onError") continue;
      if (e3 === "user") {
        let e4 = t2.user;
        if (!e4) continue;
        if (e4.name) r2 += `&name=${encodeURIComponent(e4.name)}`;
        if (e4.email) r2 += `&email=${encodeURIComponent(e4.email)}`;
      } else r2 += `&${encodeURIComponent(e3)}=${encodeURIComponent(t2[e3])}`;
    }
    return `${n2}?${r2}`;
  }
  let c = Symbol.for("SentryBufferFullError");
  function u(e2 = 100) {
    let t2 = /* @__PURE__ */ new Set();
    function s2(e3) {
      t2.delete(e3);
    }
    return { get $() {
      return Array.from(t2);
    }, add: function(n2) {
      if (!(t2.size < e2)) return (0, i.I)(c);
      let r2 = n2();
      return t2.add(r2), r2.then(() => s2(r2), () => s2(r2)), r2;
    }, drain: function(e3) {
      if (!t2.size) return (0, i.L)(true);
      let s3 = Promise.allSettled(Array.from(t2)).then(() => true);
      if (!e3) return s3;
      let n2 = [s3, new Promise((t3) => (0, i.Pt)(setTimeout(() => t3(false), e3)))];
      return Promise.race(n2);
    } };
  }
  let p = { userInfo: true, cookies: true, httpHeaders: { request: true, response: true }, httpBodies: ["incomingRequest", "outgoingRequest", "incomingResponse", "outgoingResponse"], urlQueryParams: true, graphQL: { document: true, variables: true }, genAI: { inputs: true, outputs: true }, mcp: { inputs: true, outputs: true }, databaseQueryData: true, queues: true, stackFrameVariables: true, frameContextLines: 5 }, d = "Not capturing exception because it's already been captured.", h = Symbol.for("SentryInternalError"), g = Symbol.for("SentryDoNotSendEventError"), A = Symbol.for("SentryClosedClient");
  function m(e2) {
    return { message: e2, [h]: true };
  }
  function f(e2) {
    return { message: e2, [g]: true };
  }
  function y(e2) {
    return (0, i.Zi)(e2) && h in e2;
  }
  function b(e2) {
    return (0, i.Zi)(e2) && g in e2;
  }
  var v = class {
    constructor(e2) {
      this._options = { attachStacktrace: true, ...e2, traceLifecycle: e2.traceLifecycle === "static" ? "static" : "stream" }, this._integrations = {}, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], this._promiseBuffer = u(e2.transportOptions?.bufferSize ?? 64), this._dataCollection = function(e3) {
        let t3 = e3.dataCollection ?? {};
        return { userInfo: t3.userInfo ?? p.userInfo, cookies: t3.cookies ?? p.cookies, httpHeaders: function(e4) {
          return e4 === void 0 ? { ...p.httpHeaders } : "boolean" == typeof e4 || "allow" in e4 || "deny" in e4 ? { request: e4, response: e4 } : { request: e4.request ?? p.httpHeaders.request, response: e4.response ?? p.httpHeaders.response };
        }(t3.httpHeaders), httpBodies: t3.httpBodies ?? p.httpBodies, urlQueryParams: t3.urlQueryParams ?? p.urlQueryParams, graphQL: { document: t3.graphQL?.document ?? p.graphQL.document, variables: t3.graphQL?.variables ?? p.graphQL.variables }, genAI: { inputs: t3.genAI?.inputs ?? p.genAI.inputs, outputs: t3.genAI?.outputs ?? p.genAI.outputs }, mcp: { inputs: t3.mcp?.inputs ?? p.mcp.inputs, outputs: t3.mcp?.outputs ?? p.mcp.outputs }, databaseQueryData: t3.databaseQueryData ?? p.databaseQueryData, queues: t3.queues ?? p.queues, stackFrameVariables: t3.stackFrameVariables ?? p.stackFrameVariables, frameContextLines: t3.frameContextLines ?? p.frameContextLines };
      }(e2), this._unhandledSessionStatus = "crashed", this._attachStacktraceIsDefault = e2.attachStacktrace === void 0, e2.dsn ? this._dsn = (0, i.Vn)(e2.dsn) : i.Oa && i.Sa.warn("No DSN provided, client will not send events.");
      let { beforeSendSpan: t2, traceLifecycle: s2 } = this._options;
      if (i.Oa && t2 && (0, i.Bt)(t2) !== (s2 === "static")) (0, i.xa)(() => {
        console.warn(`Ignoring \`beforeSendSpan\`: ${s2 === "static" ? "wrap it with" : "remove"} \`Sentry.withStaticSpan\` to use it with \`traceLifecycle: "${s2}"\`.`);
      });
      if (this._dsn) {
        let t3 = o(this._dsn, e2.tunnel, e2._metadata ? e2._metadata.sdk : void 0);
        this._transport = (0, i.Wt)(i.Oa ? "Failed to create the transport, client will not send events:" : "", () => e2.transport({ tunnel: this._options.tunnel, recordDroppedEvent: this.recordDroppedEvent.bind(this), ...e2.transportOptions, url: t3 }), () => {
        });
      }
    }
    captureException(e2, t2, s2) {
      let n2 = (0, i._i)();
      if ((0, i.pi)(e2)) return i.Oa && i.Sa.log(d), n2;
      let r2 = { event_id: n2, ...t2 };
      return this._process(() => this.eventFromException(e2, r2).then((e3) => this._captureEvent(e3, r2, s2)).then((e3) => e3), "error"), r2.event_id;
    }
    captureMessage(e2, t2, s2, n2) {
      let r2 = { event_id: (0, i._i)(), ...s2 }, a2 = (0, i.Qi)(e2) ? e2 : String(e2), o2 = (0, i.ea)(e2), l2 = o2 ? this.eventFromMessage(a2, t2, r2).then((e3) => {
        if (e3.exception && this._attachStacktraceIsDefault) e3.sdkProcessingMetadata = { ...e3.sdkProcessingMetadata, hasDefaultSyntheticStacktrace: true };
        return e3;
      }) : this.eventFromException(e2, r2);
      return this._process(() => l2.then((e3) => this._captureEvent(e3, r2, n2)), o2 ? "unknown" : "error"), r2.event_id;
    }
    captureEvent(e2, t2, s2) {
      let n2 = (0, i._i)();
      if (t2?.originalException && (0, i.pi)(t2.originalException)) return i.Oa && i.Sa.log(d), n2;
      let r2 = { event_id: n2, ...t2 }, a2 = e2.sdkProcessingMetadata || {}, o2 = a2.capturedSpanScope, l2 = a2.capturedSpanIsolationScope, c2 = (0, i.kt)(e2.type);
      return this._process(() => this._captureEvent(e2, r2, o2 || s2, l2), c2), r2.event_id;
    }
    captureSession(e2) {
      this.sendSession(e2), (0, i.ai)(e2, { init: false });
    }
    getDsn() {
      return this._dsn;
    }
    getOptions() {
      return this._options;
    }
    getDataCollectionOptions() {
      return this._dataCollection;
    }
    getSdkMetadata() {
      return this._options._metadata;
    }
    getTransport() {
      return this._transport;
    }
    async flush(e2) {
      let t2 = this._transport;
      this.emit("flush");
      if (!t2) return true;
      let s2 = await this._isClientDoneProcessing(e2);
      if (this._options.sendClientReports) this._flushOutcomes();
      let n2 = await t2.flush(e2);
      return s2 && n2;
    }
    async close(e2) {
      Object.defineProperty(this, A, { value: true });
      let t2 = await this.flush(e2);
      return this.getOptions().enabled = false, this.emit("close"), t2;
    }
    getEventProcessors() {
      return this._eventProcessors;
    }
    addEventProcessor(e2) {
      this._eventProcessors.push(e2);
    }
    init() {
      if (this._isEnabled() || this._options.integrations.some(({ name: e2 }) => e2.startsWith("Spotlight"))) this._setupIntegrations(), function(e2) {
        e2.traceLifecycle !== "stream" || !(e2.beforeSendTransaction || e2.ignoreTransactions?.length) || (0, i.xa)(() => {
          console.warn("[Sentry] `beforeSendTransaction` and `ignoreTransactions` are ignored with `traceLifecycle: 'stream'` (enabled by default). Use `beforeSendSpan` and `ignoreSpans` instead, or set `traceLifecycle: 'static'`.");
        });
      }(this._options);
    }
    getIntegrationByName(e2) {
      return this._integrations[e2];
    }
    getIntegrationNames() {
      return Object.keys(this._integrations);
    }
    addIntegration(e2) {
      let t2 = this._integrations[e2.name];
      if (!t2 && e2.beforeSetup) e2.beforeSetup(this);
      (0, i.sn)(this, e2, this._integrations);
      if (!t2) (0, i.nn)(this, [e2]);
    }
    sendEvent(e2, t2 = {}) {
      this.emit("beforeSendEvent", e2, t2);
      let s2 = function(e3, t3) {
        if (e3.type !== "transaction" || !e3.spans?.length || !e3.sdkProcessingMetadata?.hasGenAiSpans || (0, i.Ft)(t3)) return;
        let s3 = [], n3 = [];
        for (let t4 of e3.spans) t4.op?.startsWith("gen_ai.") ? s3.push((0, i.Rt)(t4)) : n3.push(t4);
        if (s3.length !== 0) {
          e3.spans = n3;
          return (0, i.gt)(s3, t3);
        }
      }(e2, this), n2 = function(e3, t3, s3, n3) {
        let r2 = (0, i.At)(s3), a2 = e3.type && e3.type !== "replay_event" ? e3.type : "event";
        !function(e4, t4) {
          if (!t4) return;
          let s4 = e4.sdk || {};
          e4.sdk = { ...s4, name: s4.name || t4.name, version: s4.version || t4.version, integrations: [...e4.sdk?.integrations || [], ...t4.integrations || []], packages: [...e4.sdk?.packages || [], ...t4.packages || []], settings: e4.sdk?.settings || t4.settings ? { ...e4.sdk?.settings, ...t4.settings } : void 0 };
        }(e3, s3?.sdk);
        let o2 = (0, i.Tt)(e3, r2, n3, t3);
        delete e3.sdkProcessingMetadata;
        return (0, i.wt)(o2, [[{ type: a2 }, e3]]);
      }(e2, this._dsn, this._options._metadata, this._options.tunnel);
      if (!(0, i.j)(t2)) for (let e3 of t2.attachments || []) n2 = (0, i.St)(n2, (0, i.Ct)(e3));
      if (s2) n2 = (0, i.St)(n2, s2);
      this.sendEnvelope(n2).then((t3) => this.emit("afterSendEvent", e2, t3));
    }
    sendSession(e2) {
      let { release: t2, environment: s2 = i.$t } = this._options;
      if ("aggregates" in e2) {
        let n3 = e2.attrs || {};
        if (!n3.release && !t2) {
          i.Oa && i.Sa.warn("Discarded session because of missing or non-string release");
          return;
        }
        n3.release = n3.release || t2, n3.environment = n3.environment || s2, e2.attrs = n3;
      } else {
        if (!e2.release && !t2) {
          i.Oa && i.Sa.warn("Discarded session because of missing or non-string release");
          return;
        }
        e2.release = e2.release || t2, e2.environment = e2.environment || s2;
      }
      this.emit("beforeSendSession", e2);
      let n2 = function(e3, t3, s3, n3) {
        let r2 = (0, i.At)(s3), a2 = { sent_at: new Date((0, i.Mi)()).toISOString(), ...r2 && { sdk: r2 }, ...!!n3 && t3 && { dsn: (0, i.Bn)(t3) } }, o2 = "aggregates" in e3 ? [{ type: "sessions" }, e3] : [{ type: "session" }, e3.toJSON()];
        return (0, i.wt)(a2, [o2]);
      }(e2, this._dsn, this._options._metadata, this._options.tunnel);
      this.sendEnvelope(n2);
    }
    recordDroppedEvent(e2, t2, s2 = 1) {
      if (this._options.sendClientReports) {
        let n2 = `${e2}:${t2}`;
        i.Oa && i.Sa.log(`Recording outcome: "${n2}"${s2 > 1 ? ` (${s2} times)` : ""}`), this._outcomes[n2] = (this._outcomes[n2] || 0) + s2;
      }
    }
    on(e2, t2) {
      let s2 = this._hooks[e2] = this._hooks[e2] || /* @__PURE__ */ new Set(), n2 = (...e3) => t2(...e3);
      s2.add(n2);
      return () => {
        s2.delete(n2);
      };
    }
    emit(e2, ...t2) {
      let s2 = this._hooks[e2];
      if (s2) s2.forEach((e3) => e3(...t2));
    }
    async sendEnvelope(e2) {
      this.emit("beforeEnvelope", e2);
      if (this._isEnabled() && this._transport) try {
        let t2 = await this._transport.send(e2);
        return this.emit("afterEnvelope", e2), t2;
      } catch (e3) {
        i.Oa && i.Sa.error("Error while sending envelope:", e3);
        return {};
      }
      i.Oa && i.Sa.error("Transport disabled");
      return {};
    }
    registerCleanup(e2) {
    }
    dispose() {
    }
    _setupIntegrations() {
      let { integrations: e2 } = this._options;
      this._integrations = (0, i.cn)(this, e2), (0, i.nn)(this, e2);
    }
    _updateSessions(e2, t2, s2) {
      let n2 = t2.getSession() || s2.getSession();
      if (n2) this._updateSessionFromEvent(n2, e2);
    }
    _canErrorChangeSessions(e2, t2, s2, n2) {
      return (s2.getSession() || n2.getSession())?.status === "ok";
    }
    _countSampledOutError(e2, t2, s2, n2) {
      return this._canErrorChangeSessions(e2, t2, s2, n2) ? this._applyFilters(e2, t2, s2, n2).then((e3) => {
        this._updateSessions(e3, s2, n2), this.recordDroppedEvent("sample_rate", "error");
      }) : (this.recordDroppedEvent("sample_rate", "error"), (0, i.L)());
    }
    _updateSessionFromEvent(e2, t2) {
      let s2 = t2.level === "fatal", n2 = false, r2 = t2.exception?.values;
      if (r2) {
        n2 = true, s2 = false;
        for (let e3 of r2) if (e3.mechanism?.handled === false) {
          s2 = true;
          break;
        }
      }
      let a2 = e2.status === "ok";
      if (a2 && e2.errors === 0 || a2 && s2) (0, i.ai)(e2, { ...s2 && { status: this._unhandledSessionStatus }, errors: e2.errors || Number(n2 || s2) }), this.captureSession(e2);
    }
    async _isClientDoneProcessing(e2) {
      let t2 = 0;
      while (!e2 || t2 < e2) {
        await new Promise((e3) => setTimeout(e3, 1));
        if (!this._numProcessing) return true;
        t2++;
      }
      return false;
    }
    _isEnabled() {
      return this.getOptions().enabled !== false && this._transport !== void 0;
    }
    _prepareEvent(e2, t2, s2, n2) {
      let r2 = this.getOptions(), a2 = this.getIntegrationNames();
      if (!t2.integrations && a2.length) t2.integrations = a2;
      this.emit("preprocessEvent", e2, t2);
      if (!e2.type) n2.setLastEventId(e2.event_id || t2.event_id);
      return (0, i.k)(r2, e2, t2, s2, this, n2).then((e3) => e3 === null ? e3 : (this.emit("postprocessEvent", e3, t2), e3.contexts = { trace: { ...e3.contexts?.trace, ...(0, i.Hr)(s2) }, ...e3.contexts }, e3.sdkProcessingMetadata = { dynamicSamplingContext: (0, i.Yt)(this, s2), ...e3.sdkProcessingMetadata }, e3));
    }
    _captureEvent(e2, t2 = {}, s2 = (0, i.Rr)(), n2 = (0, i.Vr)()) {
      if (i.Oa && I(e2)) i.Sa.log(`Captured error event \`${(0, i.A)(e2)[0] || "<unknown>"}\``);
      return this._processEvent(e2, t2, s2, n2).then((e3) => e3.event_id, (e3) => {
        if (i.Oa) b(e3) ? i.Sa.log(e3.message) : y(e3) ? i.Sa.warn(e3.message) : i.Sa.warn(e3);
      });
    }
    _processEvent(e2, t2, s2, n2) {
      let { sampleRate: r2 } = this.getOptions();
      return (function(e3, t3) {
        let s3 = t3 === void 0 ? void 0 : (0, i.Rn)(t3);
        return I(e3) && "number" == typeof s3 && (0, i.Ni)() > s3;
      }(e2, r2) ? this._countSampledOutError(e2, t2, s2, n2).then(() => {
        throw function(e3) {
          return f(`Discarding event because it's not included in the random sample (sampling rate = ${e3})`);
        }(r2);
      }) : this._applyFilters(e2, t2, s2, n2).then((i2) => {
        if (I(e2)) this._updateSessions(i2, s2, n2);
        return this.sendEvent(i2, t2), i2;
      })).then(null, (e3) => {
        if (b(e3) || y(e3)) throw e3;
        this.captureException(e3, { mechanism: { handled: false, type: "internal" }, data: { __sentry__: true }, originalException: e3 });
        throw m(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${e3}`);
      });
    }
    _applyFilters(e2, t2, s2, n2) {
      let a2 = this.getOptions(), o2 = C(e2), l2 = `before send for type \`${e2.type || "error"}\``, c2 = (0, i.kt)(e2.type), u2 = "before_send", p2 = 0, d2 = 0;
      return this._prepareEvent(e2, t2, s2, n2).then((e3) => {
        if (e3 === null) throw f("An event processor returned `null`, will not send event.");
        d2 = e3.spans?.length || 0;
        return (0, i.j)(t2) ? e3 : function(e4, t3, s3, n3) {
          let { beforeSend: o3, ignoreSpans: l3, beforeSendTransaction: c3 } = e4, u3 = (0, i.Bt)(e4.beforeSendSpan) && e4.beforeSendSpan, d3 = t3;
          if (I(d3) && o3) {
            let e5 = d3;
            return (0, i.Wt)(i.Oa ? "The `beforeSend` callback threw an error, dropping the event:" : "", () => o3(e5, s3), () => (n3("callback_error"), null));
          }
          if (C(d3)) {
            if (u3 || l3) {
              let e5 = function(e6) {
                let { trace_id: t4, parent_span_id, span_id: s4, status: n4, origin, data: i2, op, links } = e6.contexts?.trace ?? {};
                return { data: i2 ?? {}, description: e6.transaction, op, parent_span_id, span_id: s4 ?? "", start_timestamp: e6.start_timestamp ?? 0, status: n4 ?? "ok", timestamp: e6.timestamp, trace_id: t4 ?? "", origin, links, profile_id: i2?.[r.cbr], exclusive_time: i2?.[r.ltx], measurements: e6.measurements, is_segment: true };
              }(d3);
              if (l3?.length && (0, i.un)({ description: e5.description, op: e5.op, attributes: e5.data }, l3)) return n3("ignored"), null;
              if (u3) {
                let s4 = (0, i.zt)(e5, u3);
                d3 = (0, i.ni)(t3, { type: "transaction", timestamp: s4.timestamp, start_timestamp: s4.start_timestamp, transaction: s4.description, contexts: { trace: { trace_id: s4.trace_id, span_id: s4.span_id, parent_span_id: s4.parent_span_id, op: s4.op, status: s4.status, origin: s4.origin, links: s4.links, data: { ...s4.data, ...s4.profile_id && { [r.cbr]: s4.profile_id }, ...s4.exclusive_time && { [r.ltx]: s4.exclusive_time } } } }, measurements: s4.measurements });
              }
              if (d3.spans) {
                let e6 = [], t4 = d3.spans;
                for (let s4 of t4) if (l3?.length && (0, i.un)({ description: s4.description, op: s4.op, attributes: s4.data }, l3)) (0, i.ln)(t4, s4);
                else u3 ? e6.push((0, i.zt)(s4, u3)) : e6.push(s4);
                p2 = t4.length - e6.length, d3.spans = e6;
              }
            }
            if (c3) return (0, i.Wt)(i.Oa ? "The `beforeSendTransaction` callback threw an error, dropping the event:" : "", () => c3(d3, s3), () => (n3("callback_error"), null));
          }
          return d3;
        }(a2, e3, t2, (e4) => {
          u2 = e4;
        });
      }).then((t3) => {
        if (p2) this.recordDroppedEvent("ignored", "span", p2);
        if (!(0, i.$i)(t3) || t3 === null) {
          this.recordDroppedEvent(u2, c2);
          if (o2) this.recordDroppedEvent(u2, "span", 1 + d2 - p2);
          throw t3 !== null ? m(`${l2} must return \`null\` or a valid event.`) : f(`${u2 === "ignored" ? "Transaction matched `ignoreSpans`" : `${l2} ${u2 === "callback_error" ? "threw an error" : "returned `null`"}`}, will not send event.`);
        }
        if (o2) {
          let e3 = d2 - p2 - (t3.spans?.length || 0);
          if (e3 > 0) this.recordDroppedEvent("before_send", "span", e3);
        }
        let s3 = t3.transaction_info;
        if (o2 && s3 && t3.transaction !== e2.transaction) t3.transaction_info = { ...s3, source: "custom" };
        return t3;
      });
    }
    _process(e2, t2) {
      this._numProcessing++, this._promiseBuffer.add(e2).then((e3) => (this._numProcessing--, e3), (e3) => {
        this._numProcessing--;
        if (e3 === c) this.recordDroppedEvent("queue_overflow", t2);
        return e3;
      });
    }
    _clearOutcomes() {
      let e2 = this._outcomes;
      return this._outcomes = {}, Object.entries(e2).map(([e3, t2]) => {
        let [s2, n2] = e3.split(":");
        return { reason: s2, category: n2, quantity: t2 };
      });
    }
    _flushOutcomes() {
      i.Oa && i.Sa.log("Flushing outcomes...");
      let e2 = this._clearOutcomes();
      if (e2.length === 0) {
        i.Oa && i.Sa.log("No outcomes to send");
        return;
      }
      if (!this._dsn) {
        i.Oa && i.Sa.log("No dsn provided, will not send outcomes");
        return;
      }
      i.Oa && i.Sa.log("Sending outcomes:", e2);
      let t2 = function(e3, t3) {
        let n2 = [{ type: "client_report" }, { timestamp: (0, i.si)(), discarded_events: e3 }];
        return (0, i.wt)(t3 ? { dsn: t3 } : {}, [n2]);
      }(e2, this._options.tunnel && (0, i.Bn)(this._dsn));
      this.sendEnvelope(t2);
    }
  };
  function I(e2) {
    return e2.type === void 0;
  }
  function C(e2) {
    return e2.type === "transaction";
  }
  function k(e2, t2) {
    let s2 = e2.indexOf("="), n2 = s2 === -1 ? e2 : e2.slice(0, s2), r2 = function(e3) {
      try {
        return decodeURIComponent(e3.replace(/\+/g, " "));
      } catch {
      }
    }(n2);
    return r2 === void 0 || (0, i.z)(r2, t2) ? `${n2}=${i.B}` : e2;
  }
  function w(e2, t2) {
    if (!(!e2 || t2 === false)) return e2.split("&").map((e3) => k(e3, t2)).join("&");
  }
  function E(e2, t2) {
    if (!e2 || t2 === false) return;
    let s2 = e2.indexOf("?");
    return `${s2 === -1 ? "" : e2.slice(0, s2 + 1)}${(s2 === -1 ? e2 : e2.slice(s2 + 1)).split("&").map((e3) => e3.includes("=") ? k(e3, t2) : e3).join("&")}`;
  }
  function B(e2) {
    return (e2 ?? (0, i.Lr)())?.getDataCollectionOptions().urlQueryParams ?? true;
  }
  function S(e2, t2) {
    if (e2 !== void 0) return function(e3, t3) {
      let s2 = e3.indexOf("#"), n2 = s2 === -1 ? e3 : e3.slice(0, s2), i2 = s2 === -1 ? void 0 : e3.slice(s2 + 1), r2 = n2.indexOf("?"), a2 = n2;
      if (r2 !== -1) {
        let e4 = w(n2.slice(r2 + 1), t3);
        a2 = `${n2.slice(0, r2)}${e4 ? `?${e4}` : ""}`;
      }
      let o2 = i2 === void 0 ? void 0 : E(i2, t3);
      return o2 ? `${a2}#${o2}` : a2;
    }(e2, B(t2));
  }
  function _(e2) {
    return "isRelative" in e2;
  }
  function ee(e2, t2) {
    let s2 = !/^[^/?#]+:\/\//.test(e2) && !e2.startsWith("//"), n2 = t2 ?? (s2 ? "thismessage:/" : void 0);
    try {
      if ("canParse" in URL && !URL.canParse(e2, n2)) return;
      let t3 = new URL(e2, n2);
      if (s2) return { isRelative: s2, pathname: t3.pathname, search: t3.search, hash: t3.hash };
      if ("string" != typeof t3.host) return;
      return t3;
    } catch {
    }
  }
  function x(e2, t2 = true) {
    if (e2.startsWith("data:")) {
      let s2 = e2.match(/^data:([^;,]+)/), n2 = s2 ? s2[1] : "text/plain", i2 = e2.includes(";base64,"), r2 = e2.indexOf(","), a2 = "";
      if (t2 && r2 !== -1) {
        let t3 = e2.slice(r2 + 1);
        a2 = t3.length > 10 ? `${t3.slice(0, 10)}... [truncated]` : t3;
      }
      return `data:${n2}${i2 ? ",base64" : ""}${a2 ? `,${a2}` : ""}`;
    }
    return e2;
  }
  function te(e2) {
    let t2 = e2 ? (0, i.Vn)(e2) : (0, i.Lr)()?.getDsn();
    if (t2) return `/${function(e3) {
      let t3 = 2166136261, s2 = (0, i.Nt)(e3);
      for (let e4 = 0; e4 < s2.length; e4++) t3 ^= s2[e4], t3 = Math.imul(t3, 16777619);
      return (t3 >>> 0).toString(36);
    }((0, i.Bn)(t2))}`;
  }
  function se(e2) {
    let t2 = (e2?.startsWith("./") ? e2.slice(1) : e2 ?? "").replace(/\/$/, "");
    return !t2 || t2.startsWith("/") ? t2 : `/${t2}`;
  }
  let ne = "sentry-release", ie = 100;
  function re(e2, t2) {
    let s2 = (0, i.Lr)(), n2 = (0, i.Vr)();
    if (!s2) return;
    let { beforeBreadcrumb: r2 = null, maxBreadcrumbs: a2 = ie } = s2.getOptions();
    if (a2 <= 0) return;
    let o2 = { timestamp: (0, i.si)(), ...e2 }, l2 = r2 ? (0, i.Wt)(i.Oa ? "The `beforeBreadcrumb` callback threw an error, dropping the breadcrumb:" : "", () => (0, i.xa)(() => r2(o2, t2)), () => null) : o2;
    if (l2 !== null) {
      if (s2.emit) s2.emit("beforeAddBreadcrumb", l2, t2);
      n2.addBreadcrumb(l2, a2);
    }
  }
  let ae = "__sentry_fetch_stack__";
  function Q(e2) {
    let t2 = e2[ae];
    if ("string" == typeof t2) return t2;
  }
  let oe = "__sentry_fetch_url_host__";
  function le(e2) {
    let t2 = function(e3) {
      if ("string" == typeof e3) return e3;
      if (e3 == null) return "";
      if ((0, i.ea)(e3)) return String(e3);
      if ((0, i.$i)(e3) || Array.isArray(e3)) {
        let t3 = (0, i.Si)(e3, "");
        if (t3) return t3;
      }
      return (0, i.ki)(void 0, e3);
    }(e2.message), s2 = function(e3) {
      let t3 = (0, i.qi)(e3) ? e3[oe] : void 0;
      if ("string" == typeof t3) return t3;
    }(e2);
    return s2 ? `${t2} (${s2})` : t2;
  }
  let ce = i.Da;
  function D() {
    if (!("fetch" in ce)) return false;
    try {
      new Headers(), new Request("data:,"), new Response();
      return true;
    } catch {
      return false;
    }
  }
  function M(e2) {
    return e2 && /^function\s+\w+\(\)\s+\{\s+\[native code\]\s+\}$/.test(e2.toString());
  }
  function L(e2) {
    let t2 = (0, i.la)("fetch", e2);
    return (0, i.ua)("fetch", () => ue()), t2;
  }
  function ue(e2) {
    (0, i._t)() && !function() {
      if ("string" == typeof EdgeRuntime) return true;
      if (!D()) return false;
      if (M(ce.fetch)) return true;
      let e3 = false, t2 = ce.document;
      if (t2 && "function" == typeof t2.createElement) try {
        let s2 = t2.createElement("iframe");
        s2.hidden = true, t2.head.appendChild(s2);
        if (s2.contentWindow?.fetch) e3 = M(s2.contentWindow.fetch);
        t2.head.removeChild(s2);
      } catch (e4) {
        i.Oa && i.Sa.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", e4);
      }
      return e3;
    }() || (0, i.zi)(i.Da, "fetch", function(t2) {
      return new Proxy(t2, { apply(t3, s2, n2) {
        let r2 = Error(), { method, url } = function(e3) {
          if (e3.length === 0) return { method: "GET", url: "" };
          if (e3.length === 2) {
            let [t5, s3] = e3;
            return { url: de(t5), method: pe(s3, "method") ? String(s3.method).toUpperCase() : (0, i.na)(t5) && pe(t5, "method") ? String(t5.method).toUpperCase() : "GET" };
          }
          let t4 = e3[0];
          return { url: de(t4), method: pe(t4, "method") ? String(t4.method).toUpperCase() : "GET" };
        }(n2), a2 = { args: n2, fetchData: { method, url }, startTimestamp: (0, i.li)() * 1e3, virtualError: r2, headers: function(e3) {
          let [t4, s3] = e3;
          try {
            if ("object" == typeof s3 && s3 && "headers" in s3 && s3.headers) return new Headers(s3.headers);
            if ((0, i.na)(t4)) return new Headers(t4.headers);
          } catch {
          }
        }(n2) };
        if (!e2) (0, i.fa)("fetch", { ...a2 });
        return Reflect.apply(t3, i.Da, n2).then(async (t4) => (e2 ? e2(t4) : (0, i.fa)("fetch", { ...a2, endTimestamp: (0, i.li)() * 1e3, response: t4 }), t4), (e3) => {
          (0, i.fa)("fetch", { ...a2, endTimestamp: (0, i.li)() * 1e3, error: e3 });
          if ((0, i.qi)(e3) && e3.stack === void 0) !function(e4, t4) {
            (0, i.Fi)(e4, ae, t4);
          }(e3, r2.stack);
          else if ((0, i._t)() && M(t3) && (0, i.qi)(e3) && e3.name === "TypeError") (0, i.Fi)(e3, "__sentry_fetch_frame__", true);
          let s3 = (0, i.Lr)()?.getOptions().enhanceFetchErrorMessages ?? "always";
          if (s3 !== false && (0, i.qi)(e3) && e3.name === "TypeError" && (e3.message === "Failed to fetch" || e3.message === "Load failed" || e3.message === "NetworkError when attempting to fetch resource.")) try {
            let t4 = new URL(a2.fetchData.url, i.Da.location?.href).host;
            if (t4) s3 === "always" ? e3.message = `${e3.message} (${t4})` : (0, i.Fi)(e3, oe, t4);
          } catch {
          }
          throw e3;
        });
      } });
    });
  }
  function pe(e2, t2) {
    return (0, i.Zi)(e2) && !!e2[t2];
  }
  function de(e2) {
    return "string" == typeof e2 ? e2 : !e2 ? "" : pe(e2, "url") ? e2.url : e2.toString ? e2.toString() : "";
  }
  function he(e2) {
    if (e2 !== void 0) {
      if (e2 >= 400 && e2 < 500) return "warning";
      if (e2 >= 500) return "error";
    }
  }
  function ge(e2) {
    if ("aggregates" in e2) {
      if (e2.attrs?.ip_address === void 0) e2.attrs = { ...e2.attrs, ip_address: "{{auto}}" };
    } else if (e2.ipAddress === void 0) e2.ipAddress = "{{auto}}";
  }
  let T = /* @__PURE__ */ new WeakMap(), R = (0, i.rn)(() => ({ name: "FunctionToString", setupOnce() {
    let e2 = Function.prototype.toString, t2 = Function.prototype.call.bind(e2), s2 = Function.prototype.call.bind(Object.prototype.hasOwnProperty);
    try {
      Function.prototype.toString = function() {
        let e3;
        try {
          if (T.has((0, i.Lr)()) && s2(this, "__sentry_original__")) e3 = (0, i.Bi)(this);
        } catch {
        }
        return t2(e3 ?? this);
      };
    } catch {
    }
  }, setup(e2) {
    T.set(e2, true);
  } })), Ae = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/, /^Can't find variable: gmo$/, /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/, /can't redefine non-configurable property "solana"/, /vv\(\)\.getRestrictions is not a function/, /Can't find variable: _AutofillCallbackHandler/, /Object Not Found Matching Id:\d+, MethodName:simulateEvent/, /Java exception was raised during method invocation$/, /Java object is gone$/], me = (0, i.rn)((e2 = {}) => {
    let t2;
    return { name: "EventFilters", setup(s2) {
      t2 = fe(e2, s2.getOptions());
    }, processEvent(s2, n2, r2) {
      if (!t2) t2 = fe(e2, r2.getOptions());
      return function(e3, t3) {
        if (!e3.type) {
          if (function(e4, t4) {
            return t4?.length ? (0, i.A)(e4).some((e5) => (0, i.xi)(e5, t4)) : false;
          }(e3, t3.ignoreErrors)) return i.Oa && i.Sa.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${(0, i.mi)(e3)}`), true;
          if (function(e4) {
            return e4.exception?.values?.length ? !e4.message && !e4.exception.values.some((e5) => e5.stacktrace || e5.type && e5.type !== "Error" || e5.value) : false;
          }(e3)) return i.Oa && i.Sa.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${(0, i.mi)(e3)}`), true;
          if (function(e4, t4) {
            if (!t4?.length) return false;
            let s3 = P(e4);
            return !!s3 && (0, i.xi)(s3, t4);
          }(e3, t3.denyUrls)) return i.Oa && i.Sa.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${(0, i.mi)(e3)}.
Url: ${P(e3)}`), true;
          if (!function(e4, t4) {
            if (!t4?.length) return true;
            let s3 = P(e4);
            return !s3 || (0, i.xi)(s3, t4);
          }(e3, t3.allowUrls)) return i.Oa && i.Sa.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${(0, i.mi)(e3)}.
Url: ${P(e3)}`), true;
        } else if (e3.type === "transaction" && function(e4, t4) {
          if (!t4?.length) return false;
          let s3 = e4.transaction;
          return s3 ? (0, i.xi)(s3, t4) : false;
        }(e3, t3.ignoreTransactions)) return i.Oa && i.Sa.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${(0, i.mi)(e3)}`), true;
        return false;
      }(s2, t2) ? null : s2;
    } };
  });
  function fe(e2 = {}, t2 = {}) {
    return { allowUrls: [...e2.allowUrls || [], ...t2.allowUrls || []], denyUrls: [...e2.denyUrls || [], ...t2.denyUrls || []], ignoreErrors: [...e2.ignoreErrors || [], ...t2.ignoreErrors || [], ...e2.disableErrorDefaults ? [] : Ae], ignoreTransactions: [...e2.ignoreTransactions || [], ...t2.ignoreTransactions || []] };
  }
  function P(e2) {
    try {
      let t2 = [...e2.exception?.values ?? []].reverse().find((e3) => e3.mechanism?.parent_id === void 0 && e3.stacktrace?.frames?.length)?.stacktrace?.frames;
      return t2 ? function(e3 = []) {
        for (let t3 = e3.length - 1; t3 >= 0; t3--) {
          let s2 = e3[t3];
          if (s2 && s2.filename !== "<anonymous>" && s2.filename !== "[native code]") return s2.filename || null;
        }
        return null;
      }(t2) : null;
    } catch {
      return i.Oa && i.Sa.error(`Cannot extract url for event ${(0, i.mi)(e2)}`), null;
    }
  }
  function ye(e2, t2, s2, n2, r2, a2) {
    if (!r2.exception?.values || !a2 || !(0, i.qi)(a2.originalException)) return;
    let o2 = r2.exception.values.length > 0 ? r2.exception.values[r2.exception.values.length - 1] : void 0;
    if (o2) r2.exception.values = O(e2, t2, n2, a2.originalException, s2, r2.exception.values, o2, 0);
  }
  function O(e2, t2, s2, n2, r2, a2, o2, l2) {
    if (a2.length >= s2 + 1) return a2;
    let c2 = [...a2];
    if ((0, i.qi)(n2[r2])) {
      be(o2, l2, n2);
      let i2 = e2(t2, n2[r2]), a3 = c2.length;
      F(i2, r2, a3, l2), c2 = O(e2, t2, s2, n2[r2], r2, [i2, ...c2], i2, a3);
    }
    if (N(n2)) n2.errors.forEach((a3, u2) => {
      if (c2.length < s2 + 1 && (0, i.qi)(a3)) {
        be(o2, l2, n2);
        let i2 = e2(t2, a3), p2 = c2.length;
        F(i2, `errors[${u2}]`, p2, l2), c2 = O(e2, t2, s2, a3, r2, [i2, ...c2], i2, p2);
      }
    });
    if ("error" in n2 && "suppressed" in n2) ["error", "suppressed"].forEach((a3) => {
      let u2 = n2[a3];
      if (c2.length < s2 + 1 && (0, i.qi)(u2)) {
        be(o2, l2, n2);
        let i2 = e2(t2, u2), p2 = c2.length;
        F(i2, a3, p2, l2), c2 = O(e2, t2, s2, u2, r2, [i2, ...c2], i2, p2);
      }
    });
    return c2;
  }
  function N(e2) {
    return Array.isArray(e2.errors);
  }
  function be(e2, t2, s2) {
    e2.mechanism = { handled: true, type: "auto.core.linked_errors", ...N(s2) && { is_exception_group: true }, ...e2.mechanism, exception_id: t2 };
  }
  function F(e2, t2, s2, n2) {
    e2.mechanism = { handled: true, ...e2.mechanism, type: "chained", source: t2, exception_id: s2, parent_id: n2 };
  }
  let ve = /* @__PURE__ */ new Set([]);
  function Ie(e2) {
    let t2 = (0, i.la)("console", e2);
    return (0, i.ua)("console", ke), t2;
  }
  let Ce = /* @__PURE__ */ new Set();
  function ke() {
    "console" in i.Da && i.ba.forEach(function(e2) {
      if (Ce.has(e2) || !(e2 in i.Da.console)) return;
      Ce.add(e2), (0, i.zi)(i.Da.console, e2, function(t2) {
        return i.Ca[e2] = t2, function(...t3) {
          let s2 = t3[0], n2 = i.Ca[e2], r2 = ve.size && "string" == typeof s2 && (0, i.xi)(s2, ve);
          if (!r2) (0, i.fa)("console", { args: t3, level: e2 });
          if (!r2 || i.Oa && i.Sa.isEnabled()) n2?.apply(i.Da.console, t3);
        };
      });
    });
  }
  function we(e2) {
    return e2 === "warn" ? "warning" : ["fatal", "error", "warning", "log", "info", "debug"].includes(e2) ? e2 : "log";
  }
  let Ee = (0, i.rn)(() => {
    let e2 = [];
    return { name: "Dedupe", processEvent(t2) {
      if (t2.type) return t2;
      let s2 = function(e3) {
        let t3 = e3.exception?.values?.[0];
        try {
          let s3 = JSON.stringify([e3.fingerprint, (0, i.ha)(e3)?.map((e4) => [e4.filename, e4.lineno, e4.colno, e4.function])]);
          return [e3.message ? JSON.stringify(e3.message) + s3 : void 0, t3 ? JSON.stringify([t3.type, t3.value]) + s3 : void 0];
        } catch {
          return [];
        }
      }(t2);
      return function(e3, t3) {
        return e3.some((e4, s3) => e4 && e4 === t3[s3]);
      }(s2, e2) ? (i.Oa && i.Sa.warn("Event dropped due to being a duplicate of previously captured event."), null) : (e2 = s2, t2);
    } };
  }), Se = (0, i.rn)((e2 = {}) => {
    let t2 = new Set(e2.levels || i.ba);
    return { name: "Console", setup(s2) {
      let n2 = Ie(({ args: e3, level: n3 }) => {
        if (!((0, i.Lr)() !== s2 || !t2.has(n3))) !function(e4, t3) {
          let s3 = { category: "console", data: { arguments: t3, logger: "console" }, level: we(e4), message: _e(t3) };
          if (e4 === "assert") if (t3[0] === false) {
            let e5 = t3.slice(1);
            s3.message = e5.length > 0 ? `Assertion failed: ${_e(e5)}` : "Assertion failed", s3.data.arguments = e5;
          } else return;
          re(s3, { input: t3, level: e4 });
        }(n3, e3);
      });
      s2.registerCleanup(n2);
      if (e2.filter) {
        let t3 = function(e3) {
          for (let t4 of e3) ve.add(t4);
          return () => {
            for (let t4 of e3) ve.delete(t4);
          };
        }(e2.filter);
        s2.registerCleanup(t3);
      }
    } };
  });
  function _e(e2) {
    return "util" in i.Da && "function" == typeof i.Da.util.format ? i.Da.util.format(...e2) : (0, i.yi)(e2, " ");
  }
  let Qe = (0, i.rn)(() => ({ name: "ConversationId", setup(e2) {
    e2.on("spanStart", (e3) => {
      let t2 = (0, i.Rr)().getScopeData(), s2 = (0, i.Vr)().getScopeData(), n2 = t2.conversationId || s2.conversationId;
      if (n2) {
        let { op: t3, data: s3, description: a2 } = (0, i.Tn)(e3);
        if (!t3?.startsWith("gen_ai.") && !s3["ai.operationId"] && !a2?.startsWith("ai.")) return;
        e3.setAttribute(r.wKV, n2);
      }
    });
  } }));
  (class extends Error {
    constructor(e2, t2 = "warn") {
      super(e2), this.message = e2, this.logLevel = t2;
    }
  });
  let xe = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__, De = /* @__PURE__ */ new WeakMap();
  function Me(e2 = (0, i.Lr)()) {
    return e2 && De.get(e2);
  }
  function G(e2, t2) {
    let s2 = K(e2, t2), n2 = { type: function(e3) {
      let t3 = e3?.name;
      return !t3 && Te(e3) ? e3.message && Array.isArray(e3.message) && e3.message.length == 2 ? e3.message[0] : "WebAssembly.Exception" : t3;
    }(t2), value: function(e3) {
      let t3 = e3?.message;
      return Te(e3) ? Array.isArray(e3.message) && e3.message.length == 2 ? e3.message[1] : "wasm exception" : !t3 ? "No error message" : t3.error && "string" == typeof t3.error.message ? le(t3.error) : le(e3);
    }(t2) };
    if (s2.length) n2.stacktrace = { frames: s2 };
    if (n2.type === void 0 && n2.value === "") n2.value = "Unrecoverable error caught";
    return n2;
  }
  function U(e2, t2) {
    return { exception: { values: [G(e2, t2)] } };
  }
  function K(e2, t2) {
    let s2 = t2.stacktrace || t2.stack || "", n2 = s2 ? void 0 : Q(t2), i2 = function(e3) {
      return e3 && Le.test(e3.message) ? 1 : 0;
    }(t2), r2 = n2 ? 1 : function(e3) {
      return "number" == typeof e3.framesToPop ? e3.framesToPop : 0;
    }(t2);
    try {
      return e2(n2 || s2, i2, r2);
    } catch {
    }
    return [];
  }
  let Le = /Minified React error #\d+;/i;
  function Te(e2) {
    return typeof WebAssembly < "u" && WebAssembly.Exception !== void 0 ? e2 instanceof WebAssembly.Exception : false;
  }
  function Re(e2, t2, s2, n2, r2) {
    let a2;
    if ((0, i.Ji)(t2) && t2.error) return U(e2, t2.error);
    if ((0, i.Wi)(t2) || (0, i.Gi)(t2)) {
      if ("stack" in t2) {
        let r3 = (a2 = U(e2, t2)).exception?.values?.[0];
        if (n2 && s2 && r3 && !r3.stacktrace) {
          let t3 = K(e2, s2);
          if (t3.length) r3.stacktrace = { frames: t3 }, (0, i.di)(a2, { synthetic: true });
        }
      } else {
        let r3 = t2.name || ((0, i.Wi)(t2) ? "DOMError" : "DOMException"), o3 = t2.message ? `${r3}: ${t2.message}` : r3;
        a2 = Pe(e2, o3, s2, n2), (0, i.fi)(a2, o3);
      }
      return a2;
    }
    if ((0, i.qi)(t2)) return U(e2, t2);
    if ((0, i.$i)(t2) || (0, i.Yi)(t2)) return a2 = function(e3, t3, s3, n3) {
      let r3 = (0, i.Lr)()?.getOptions().normalizeDepth, a3 = Object.values(t3).find(i.qi), o3 = { __serialized__: (0, i.Ei)(t3, r3) };
      if (a3) return { exception: { values: [G(e3, a3)] }, extra: o3 };
      let l2 = { exception: { values: [{ type: (0, i.Yi)(t3) ? t3.constructor.name : n3 ? "UnhandledRejection" : "Error", value: function(e4, { isUnhandledRejection: t4 }) {
        let s4 = (0, i.Ri)(e4), n4 = t4 ? "promise rejection" : "exception";
        return (0, i.Ji)(e4) ? `Event \`ErrorEvent\` captured as ${n4} with message \`${e4.message}\`` : (0, i.Yi)(e4) ? `Event \`${function(e5) {
          try {
            let t5 = Object.getPrototypeOf(e5);
            return t5 ? t5.constructor.name : void 0;
          } catch {
          }
        }(e4)}\` (type=${e4.type}) captured as ${n4}` : `Object captured as ${n4} with keys: ${s4}`;
      }(t3, { isUnhandledRejection: n3 }) }] }, extra: o3 };
      if (s3) {
        let t4 = K(e3, s3);
        if (t4.length) l2.exception.values[0].stacktrace = { frames: t4 };
      }
      return l2;
    }(e2, t2, s2, r2), (0, i.di)(a2, { synthetic: true }), a2;
    let o2 = String(t2);
    return a2 = Pe(e2, o2, s2, n2), (0, i.fi)(a2, o2, void 0), (0, i.di)(a2, { synthetic: true }), a2;
  }
  function Pe(e2, t2, s2, n2) {
    let r2 = {};
    if (n2 && s2) {
      let n3 = K(e2, s2);
      if (n3.length) r2.exception = { values: [{ value: t2, stacktrace: { frames: n3 } }] };
      (0, i.di)(r2, { synthetic: true });
    }
    if ((0, i.Qi)(t2)) {
      let { __sentry_template_string__: e3, __sentry_template_values__: s3 } = t2;
      return r2.logentry = { message: e3, params: s3 }, r2;
    }
    return r2.message = t2, r2;
  }
  let z = i.Da;
  function Oe() {
    try {
      return z.document?.location.href ?? "";
    } catch {
      return "";
    }
  }
  let H = i.Da, Ne = 0, Fe = [];
  function qe(e2) {
    if (Ne > 0) return true;
    let t2 = e2 ? Fe.findIndex((t3) => t3.msg === e2.msg && t3.url === e2.url && t3.line === e2.line && t3.column === e2.column) : -1;
    return t2 !== -1 && (Fe.splice(t2, 1), true);
  }
  function Ge(e2, t2 = {}) {
    if ("function" != typeof e2) return e2;
    try {
      if (Object.prototype.hasOwnProperty.call(e2, "__sentry_wrapped__")) {
        let t3 = e2.__sentry_wrapped__;
        return "function" == typeof t3 ? t3 : e2;
      }
      if ((0, i.Bi)(e2)) return e2;
    } catch {
      return e2;
    }
    let s2 = function(...s3) {
      try {
        let n2 = s3.map((e3) => Ge(e3, t2));
        return e2.apply(this, n2);
      } catch (e3) {
        let n2 = Error();
        Ne++, setTimeout(() => {
          Ne--;
        }), (0, i.Kr)((r2) => {
          r2.addEventProcessor((e4) => {
            if (t2.mechanism) (0, i.fi)(e4, void 0, void 0), (0, i.di)(e4, t2.mechanism);
            return e4.extra = { ...e4.extra, arguments: s3 }, e4;
          }), (0, i.u)(e3, { sentryWrappedCatchSite: n2 });
        });
        throw e3;
      }
    };
    try {
      for (let t3 in e2) if (Object.prototype.hasOwnProperty.call(e2, t3)) s2[t3] = e2[t3];
    } catch {
    }
    (0, i.Vi)(s2, e2), (0, i.Fi)(e2, "__sentry_wrapped__", s2);
    try {
      if (Object.getOwnPropertyDescriptor(s2, "name").configurable) Object.defineProperty(s2, "name", { get: () => e2.name });
    } catch {
    }
    return s2;
  }
  function Ue(e2) {
    let t2 = Oe(), { referrer: s2 } = H.document || {}, { userAgent: n2 } = H.navigator || {};
    return { url: t2, headers: { ...s2 && { Referer: S(s2, e2) }, ...n2 && { "User-Agent": n2 } } };
  }
  let Ke = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__;
  function ze(e2) {
    let { tunnel: t2, dsn: s2, transportOptions: n2 } = e2;
    if (!t2) return { tunnel: t2, transportOptions: n2 };
    if ("string" == typeof t2) return { tunnel: t2, transportOptions: function(e3) {
      let t3 = ee(e3, H.location?.href);
      return t3 ? _(t3) || t3.origin === H.location?.origin : false;
    }(t2) ? He(n2) : n2 };
    let r2 = t2 === true ? {} : t2, a2 = s2 && (0, i.Vn)(s2), o2 = se(r2.path) || a2 && te(a2);
    if (!o2) return { tunnel: void 0, transportOptions: n2 };
    let l2 = `${se(r2.basePath)}${o2}${r2.trailingSlash ? "/" : ""}`;
    Ke && i.Sa.log(`Tunneling events to "${l2}"`);
    return { tunnel: l2, transportOptions: He(n2) };
  }
  function He(e2) {
    return { ...e2, headers: { "Content-Type": "application/x-sentry-envelope", ...e2?.headers } };
  }
  var Je = class extends v {
    constructor(e2) {
      let t2 = function(e3) {
        return { sendClientReports: true, parentSpanIsAlwaysRootSpan: true, ...e3, release: e3.release ?? ("string" == typeof __SENTRY_RELEASE__ ? __SENTRY_RELEASE__ : (H.document?.querySelector?.(`meta[name="${ne}"]`)?.getAttribute("content") || void 0) ?? H.SENTRY_RELEASE?.id) };
      }({ ...e2, ...ze(e2) });
      !function(e3, t3, s3 = [t3], n3 = "npm") {
        let r3 = (e3._metadata = e3._metadata || {}).sdk = e3._metadata.sdk || {};
        if (!r3.name) r3.name = `sentry.javascript.${t3}`, r3.packages = s3.map((e4) => ({ name: `${n3}:@sentry/${e4}`, version: i.Ea })), r3.version = i.Ea;
      }(t2, "browser", ["browser"], H.SENTRY_SDK_SOURCE || (0, i.bt)()), super(t2);
      if (t2.routeProvider) !function(e3, t3 = (0, i.Lr)()) {
        if (!t3) {
          xe && i.Sa.warn("Cannot set a route provider without a client.");
          return;
        }
        if (xe && Me(t3)) i.Sa.warn("A route provider is already registered for this client and will be replaced. Routes only the previous provider knows about will no longer resolve.");
        De.set(t3, e3);
      }(t2.routeProvider, this);
      this._unhandledSessionStatus = "unhandled";
      let { userInfo: s2 } = this.getDataCollectionOptions();
      if (t2._metadata?.sdk) t2._metadata.sdk.settings = { infer_ip: s2 ? "auto" : "never", ...t2._metadata.sdk.settings };
      let { sendClientReports: n2 } = this._options, r2 = () => {
        (0, i.li)();
      }, a2 = [[H.document, "visibilitychange", () => {
        r2();
        if (H.document.visibilityState === "hidden") {
          if (n2) this._flushOutcomes();
          queueMicrotask(() => {
            this.flush();
          });
        }
      }], [H.document, "freeze", r2], [H.document, "resume", r2], [H, "pagehide", r2], [H, "pageshow", r2]];
      a2.forEach(([e3, t3, s3]) => e3?.addEventListener?.(t3, s3)), this.on("close", () => a2.forEach(([e3, t3, s3]) => e3?.removeEventListener?.(t3, s3)));
      if (s2) this.on("beforeSendSession", ge);
    }
    eventFromException(e2, t2) {
      return function(e3, t3, s2, n2) {
        let r2 = Re(e3, t3, s2?.syntheticException || void 0, n2);
        (0, i.di)(r2), r2.level = "error";
        if (s2?.event_id) r2.event_id = s2.event_id;
        return (0, i.L)(r2);
      }(this._options.stackParser, e2, t2, this._options.attachStacktrace);
    }
    eventFromMessage(e2, t2 = "info", s2) {
      return function(e3, t3, s3 = "info", n2, r2) {
        let a2 = Pe(e3, t3, n2?.syntheticException || void 0, r2);
        a2.level = s3;
        if (n2?.event_id) a2.event_id = n2.event_id;
        return (0, i.L)(a2);
      }(this._options.stackParser, e2, t2, s2, this._options.attachStacktrace);
    }
    _prepareEvent(e2, t2, s2, n2) {
      return e2.platform = e2.platform || "javascript", super._prepareEvent(e2, t2, s2, n2);
    }
  };
  let Ve = 1e3, je, Ye, We;
  function $e(e2) {
    return "boolean" == typeof e2 ? e2 : !!e2?.capture;
  }
  function Ze() {
    if (!z.document) return;
    let e2 = i.fa.bind(null, "dom"), t2 = Xe(e2, true);
    z.document.addEventListener("click", t2, false), z.document.addEventListener("keypress", t2, false), ["EventTarget", "Node"].forEach((t3) => {
      let s2 = z[t3]?.prototype;
      if (s2?.hasOwnProperty?.("addEventListener")) (0, i.zi)(s2, "addEventListener", function(t4) {
        return function(s3, n2, i2) {
          if ((s3 === "click" || s3 == "keypress") && n2) try {
            let r2 = this.__sentry_instrumentation_handlers__ = this.__sentry_instrumentation_handlers__ || {}, a2 = r2[s3] = r2[s3] || { captureListeners: /* @__PURE__ */ new WeakSet(), bubbleListeners: /* @__PURE__ */ new WeakSet(), listenerCount: 0 }, o2 = $e(i2);
            if (!a2.handler) {
              let n3 = Xe(e2);
              a2.handler = n3, a2.capture = o2, t4.call(this, s3, n3, a2.capture);
            }
            let l2 = a2[o2 ? "captureListeners" : "bubbleListeners"];
            if (!l2.has(n2)) "object" == typeof i2 && (i2?.once || i2?.signal) ? a2.sticky = true : (l2.add(n2), a2.listenerCount++);
          } catch {
          }
          return t4.call(this, s3, n2, i2);
        };
      }), (0, i.zi)(s2, "removeEventListener", function(e3) {
        return function(t4, s3, n2) {
          if ((t4 === "click" || t4 == "keypress") && s3) try {
            let i2 = this.__sentry_instrumentation_handlers__ || {}, r2 = i2[t4];
            if (r2?.[$e(n2) ? "captureListeners" : "bubbleListeners"].delete(s3)) {
              if (!--r2.listenerCount && !r2.sticky) e3.call(this, t4, r2.handler, r2.capture), r2.handler = void 0, delete i2[t4];
              if (Object.keys(i2).length === 0) delete this.__sentry_instrumentation_handlers__;
            }
          } catch {
          }
          return e3.call(this, t4, s3, n2);
        };
      });
    });
  }
  function Xe(e2, t2 = false) {
    return (s2) => {
      if (!s2 || s2._sentryCaptured) return;
      let n2 = function(e3) {
        try {
          return e3.target;
        } catch {
          return null;
        }
      }(s2);
      if (function(e3, t3) {
        return e3 !== "keypress" ? false : !t3?.tagName ? true : !(t3.tagName === "INPUT" || t3.tagName === "TEXTAREA" || t3.isContentEditable);
      }(s2.type, n2)) return;
      (0, i.Fi)(s2, "_sentryCaptured", true);
      if (n2 && !n2._sentryId) (0, i.Fi)(n2, "_sentryId", (0, i._i)());
      let r2 = s2.type === "keypress" ? "input" : s2.type;
      if (!function(e3) {
        if (e3.type !== Ye) return false;
        try {
          if (!e3.target || e3.target._sentryId !== We) return false;
        } catch {
        }
        return true;
      }(s2)) e2({ event: s2, name: r2, global: t2 }), Ye = s2.type, We = n2 ? n2._sentryId : void 0;
      clearTimeout(je), je = z.setTimeout(() => {
        We = void 0, Ye = void 0;
      }, Ve);
    };
  }
  let et = "__sentry_xhr_v3__";
  function tt() {
    if (!z.XMLHttpRequest) return;
    let e2 = XMLHttpRequest.prototype;
    e2.open = new Proxy(e2.open, { apply(e3, t2, s2) {
      let n2 = Error(), r2 = (0, i.li)() * 1e3, a2 = (0, i.ra)(s2[0]) ? s2[0].toUpperCase() : void 0, o2 = function(e4) {
        if ((0, i.ra)(e4)) return e4;
        try {
          return e4.toString();
        } catch {
        }
      }(s2[1]);
      if (!a2 || o2 === void 0) return e3.apply(t2, s2);
      t2[et] = { method: a2, url: o2, request_headers: {} };
      if (a2 === "POST" && o2.match(/sentry_key/)) t2.__sentry_own_request__ = true;
      let l2 = () => {
        let e4 = t2[et];
        if (e4 && t2.readyState === 4) {
          try {
            e4.status_code = t2.status;
          } catch {
          }
          let s3 = { endTimestamp: (0, i.li)() * 1e3, startTimestamp: r2, xhr: t2, virtualError: n2 };
          (0, i.fa)("xhr", s3), n2 = void 0, t2.removeEventListener("readystatechange", l2);
        }
      };
      return "onreadystatechange" in t2 && "function" == typeof t2.onreadystatechange ? t2.onreadystatechange = new Proxy(t2.onreadystatechange, { apply(e4, t3, s3) {
        return l2(), e4.apply(t3, s3);
      } }) : t2.addEventListener("readystatechange", l2), t2.setRequestHeader = new Proxy(t2.setRequestHeader, { apply(e4, t3, s3) {
        let [n3, r3] = s3, a3 = t3[et];
        if (a3 && (0, i.ra)(n3) && (0, i.ra)(r3)) a3.request_headers[n3.toLowerCase()] = r3;
        return e4.apply(t3, s3);
      } }), e3.apply(t2, s2);
    } }), e2.send = new Proxy(e2.send, { apply(e3, t2, s2) {
      let n2 = t2[et];
      if (!n2) return e3.apply(t2, s2);
      if (s2[0] !== void 0) n2.body = s2[0];
      let r2 = { startTimestamp: (0, i.li)() * 1e3, xhr: t2 };
      return (0, i.fa)("xhr", r2), e3.apply(t2, s2);
    } });
  }
  let st;
  function nt(e2) {
    (0, i.la)("history", e2), (0, i.ua)("history", it);
  }
  function it() {
    z.addEventListener("popstate", () => {
      let e3 = z.location.href, t2 = st;
      st = e3, t2 === e3 || (0, i.fa)("history", { from: t2, to: e3 });
    });
    if (!("history" in z && !!z.history)) return;
    function e2(e3) {
      return function(...t2) {
        let s2 = t2.length > 2 ? t2[2] : void 0;
        if (s2) {
          let n2 = st, r2 = function(e4) {
            try {
              return new URL(e4, z.location.origin).toString();
            } catch {
              return e4;
            }
          }(String(s2));
          st = r2;
          if (n2 === r2) return e3.apply(this, t2);
          (0, i.fa)("history", { from: n2, to: r2 });
        }
        return e3.apply(this, t2);
      };
    }
    (0, i.zi)(z.history, "pushState", e2), (0, i.zi)(z.history, "replaceState", e2);
  }
  let rt = 80, at = {};
  try {
    if (typeof Node < "u") at.parentNode = Object.getOwnPropertyDescriptor(Node.prototype, "parentNode").get;
    if (typeof Element < "u") at.tagName = Object.getOwnPropertyDescriptor(Element.prototype, "tagName").get, at.id = Object.getOwnPropertyDescriptor(Element.prototype, "id").get, at.className = Object.getOwnPropertyDescriptor(Element.prototype, "className").get, at.getAttribute = Element.prototype.getAttribute;
    if (typeof HTMLElement < "u") at.dataset = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "dataset").get;
  } catch {
  }
  function ot(e2, t2, s2) {
    let n2 = at[t2];
    if (n2) try {
      return n2.call(e2, s2);
    } catch {
    }
    let i2 = e2[t2];
    return "function" == typeof i2 ? i2.call(e2, s2) : i2;
  }
  function lt(e2, t2 = {}) {
    if (!e2) return "<unknown>";
    try {
      let s2 = e2, n2 = [], i2 = 0, r2 = 0, a2, o2 = Array.isArray(t2) ? t2 : t2.keyAttrs, l2 = Array.isArray(t2) ? void 0 : t2.maskAttributeFn, c2 = !Array.isArray(t2) && t2.maxStringLength || rt;
      while (s2 && i2++ < 5 && !((a2 = ct(s2, o2, l2)) === "html" || i2 > 1 && r2 + n2.length * 3 + a2.length >= c2)) n2.push(a2), r2 += a2.length, s2 = ot(s2, "parentNode");
      return n2.reverse().join(" > ");
    } catch {
      return "<unknown>";
    }
  }
  function ct(e2, t2, s2) {
    let n2 = [], r2 = ot(e2, "tagName");
    if (!r2) return "";
    if (typeof HTMLElement < "u" && e2 instanceof HTMLElement) {
      let t3 = ot(e2, "dataset");
      if (t3) {
        if (t3.sentryComponent) return s2 ? s2("data-sentry-component", t3.sentryComponent, e2) : t3.sentryComponent;
        if (t3.sentryElement) return s2 ? s2("data-sentry-element", t3.sentryElement, e2) : t3.sentryElement;
      }
    }
    n2.push(r2.toLowerCase());
    let a2 = t2?.length ? t2.filter((t3) => ot(e2, "getAttribute", t3)).map((t3) => [t3, ot(e2, "getAttribute", t3)]) : null;
    if (a2?.length) a2.forEach(([t3, i2]) => {
      n2.push(`[${t3}="${s2 && i2 ? s2(t3, i2, e2) : i2}"]`);
    });
    else {
      let t3 = ot(e2, "id");
      if (t3) n2.push(`#${s2 ? s2("id", t3, e2) : t3}`);
      let r3 = ot(e2, "className");
      if (r3 && (0, i.ra)(r3)) {
        let t4 = (s2 ? s2("class", r3, e2) : r3).split(/\s+/);
        for (let e3 of t4) n2.push(`.${e3}`);
      }
    }
    for (let t3 of ["aria-label", "type", "name", "title", "alt"]) {
      let i2 = ot(e2, "getAttribute", t3);
      if (i2) n2.push(`[${t3}="${s2 ? s2(t3, i2, e2) : i2}"]`);
    }
    return n2.join("");
  }
  let ut = 1024, J = (0, i.rn)((e2 = {}) => {
    let t2 = { dom: true, fetch: true, history: true, sentry: true, xhr: true, ...e2 };
    return { name: "Breadcrumbs", setup(e3) {
      if (t2.dom) !function(e4) {
        (0, i.la)("dom", e4), (0, i.ua)("dom", Ze);
      }(/* @__PURE__ */ function(e4, t3) {
        return function(s2) {
          if ((0, i.Lr)() !== e4) return;
          let n2, r2, a2 = "object" == typeof t3 ? t3.serializeAttribute : void 0, o2 = "object" == typeof t3 ? t3.maskAttribute : void 0, l2 = "object" == typeof t3 && "number" == typeof t3.maxStringLength ? t3.maxStringLength : void 0;
          if (l2 && l2 > ut) Ke && i.Sa.warn(`\`dom.maxStringLength\` cannot exceed ${ut}, but a value of ${l2} was configured. Sentry will use ${ut} instead.`), l2 = ut;
          if ("string" == typeof a2) a2 = [a2];
          try {
            let e5 = s2.event, t4 = !!e5 && !!e5.target ? e5.target : e5;
            n2 = lt(t4, { keyAttrs: a2, maxStringLength: l2, maskAttributeFn: o2 }), r2 = function(e6, t5 = 5) {
              if (!i.Da.HTMLElement) return null;
              let s3 = e6;
              for (let e7 = 0; e7 < t5; e7++) {
                if (!s3) return null;
                if (s3 instanceof HTMLElement) {
                  if (s3.dataset.sentryComponent) return s3.dataset.sentryComponent;
                  if (s3.dataset.sentryElement) return s3.dataset.sentryElement;
                }
                s3 = s3.parentNode;
              }
              return null;
            }(t4);
          } catch {
            n2 = "<unknown>";
          }
          if (n2.length === 0) return;
          let c2 = { category: `ui.${s2.name}`, message: n2 };
          if (r2) c2.data = { "ui.component_name": r2 };
          re(c2, { event: s2.event, name: s2.name, global: s2.global });
        };
      }(e3, t2.dom));
      if (t2.xhr) !function(e4) {
        (0, i.la)("xhr", e4), (0, i.ua)("xhr", tt);
      }(/* @__PURE__ */ function(e4) {
        return function(t3) {
          if ((0, i.Lr)() !== e4) return;
          let { startTimestamp: s2, endTimestamp: n2 } = t3, r2 = t3.xhr[et];
          if (!s2 || !n2 || !r2) return;
          let { method, url: a2, status_code: o2, body: l2 } = r2, c2 = { method, url: dt(a2, e4), status_code: o2 }, u2 = { xhr: t3.xhr, input: l2, startTimestamp: s2, endTimestamp: n2 }, p2 = { category: "xhr", data: c2, type: "http", level: he(o2) };
          e4.emit("beforeOutgoingRequestBreadcrumb", p2, u2), re(p2, u2);
        };
      }(e3));
      if (t2.fetch) L(/* @__PURE__ */ function(e4) {
        return function(t3) {
          if ((0, i.Lr)() !== e4) return;
          let { startTimestamp, endTimestamp: s2 } = t3;
          if (!s2 || t3.fetchData.url.match(/sentry_key/) && t3.fetchData.method === "POST") return;
          if (t3.error) {
            let n2 = { data: t3.error, input: t3.args, startTimestamp, endTimestamp: s2 }, i2 = { category: "fetch", data: { ...t3.fetchData, url: dt(t3.fetchData.url, e4) }, level: "error", type: "http" };
            e4.emit("beforeOutgoingRequestBreadcrumb", i2, n2), re(i2, n2);
          } else {
            let n2 = t3.response, i2 = { ...t3.fetchData, url: dt(t3.fetchData.url, e4), status_code: n2?.status }, r2 = { input: t3.args, response: n2, startTimestamp, endTimestamp: s2 }, a2 = { category: "fetch", data: i2, type: "http", level: he(i2.status_code) };
            e4.emit("beforeOutgoingRequestBreadcrumb", a2, r2), re(a2, r2);
          }
        };
      }(e3));
      if (t2.history) nt(/* @__PURE__ */ function(e4) {
        return function(t3) {
          if ((0, i.Lr)() !== e4) return;
          let s2 = ee(H.location.href), n2 = t3.from && ee(t3.from) || s2, r2 = pt(ee(t3.to), s2) ?? t3.to;
          re({ category: "navigation", data: { from: S(pt(n2, s2) ?? t3.from), to: S(r2) } });
        };
      }(e3));
      if (t2.sentry) e3.on("beforeSendEvent", /* @__PURE__ */ function(e4) {
        return function(t3) {
          (0, i.Lr)() !== e4 || re({ category: `sentry.${t3.type === "transaction" ? "transaction" : "event"}`, event_id: t3.event_id, level: t3.level, message: (0, i.mi)(t3) }, { event: t3 });
        };
      }(e3));
    } };
  });
  function pt(e2, t2) {
    if (e2 && t2 && !_(e2) && !_(t2) && e2.origin === t2.origin) return `${e2.pathname}${e2.search}${e2.hash}`;
  }
  function dt(e2, t2) {
    let s2 = e2 === "" ? H.location?.href : void 0;
    return S(s2 ? s2.split("#")[0] ?? "" : e2, t2);
  }
  let ht = "EventTarget,Window,Node,ApplicationCache,AudioTrackList,BroadcastChannel,ChannelMergerNode,CryptoOperation,EventSource,FileReader,HTMLUnknownElement,IDBDatabase,IDBRequest,IDBTransaction,KeyOperation,MediaController,MessagePort,ModalWindow,Notification,SVGElementInstance,Screen,SharedWorker,TextTrack,TextTrackCue,TextTrackList,WebSocket,WebSocketWorker,Worker,XMLHttpRequest,XMLHttpRequestEventTarget,XMLHttpRequestUpload".split(","), gt = (0, i.rn)((e2 = {}) => {
    let t2 = { XMLHttpRequest: true, eventTarget: true, requestAnimationFrame: true, setInterval: true, setTimeout: true, unregisterOriginalCallbacks: false, ...e2 };
    return { name: "BrowserApiErrors", setupOnce() {
      if (t2.setTimeout) (0, i.zi)(H, "setTimeout", At);
      if (t2.setInterval) (0, i.zi)(H, "setInterval", At);
      if (t2.requestAnimationFrame) (0, i.zi)(H, "requestAnimationFrame", mt);
      if (t2.XMLHttpRequest && "XMLHttpRequest" in H) (0, i.zi)(XMLHttpRequest.prototype, "send", ft);
      let e3 = t2.eventTarget;
      if (e3) (Array.isArray(e3) ? e3 : ht).forEach((e4) => function(e5, t3) {
        let s2 = H[e5]?.prototype;
        if (s2?.hasOwnProperty?.("addEventListener")) (0, i.zi)(s2, "addEventListener", function(s3) {
          return function(n2, r2, a2) {
            try {
              if ("function" == typeof r2.handleEvent) r2.handleEvent = Ge(r2.handleEvent, { mechanism: { data: { handler: (0, i.ga)(r2), target: e5 }, handled: false, type: "auto.browser.browserapierrors.handleEvent" } });
            } catch {
            }
            if (t3.unregisterOriginalCallbacks) !function(e6, t4, s4) {
              if (e6 && "object" == typeof e6 && "removeEventListener" in e6 && "function" == typeof e6.removeEventListener) e6.removeEventListener(t4, s4);
            }(this, n2, r2);
            return s3.apply(this, [n2, Ge(r2, { mechanism: { data: { handler: (0, i.ga)(r2), target: e5 }, handled: false, type: "auto.browser.browserapierrors.addEventListener" } }), a2]);
          };
        }), (0, i.zi)(s2, "removeEventListener", function(e6) {
          return function(t4, s3, n2) {
            try {
              if (Object.prototype.hasOwnProperty.call(s3, "__sentry_wrapped__")) {
                let i2 = s3.__sentry_wrapped__;
                if (i2) e6.call(this, t4, i2, n2);
              }
            } catch {
            }
            return e6.call(this, t4, s3, n2);
          };
        });
      }(e4, t2));
    } };
  });
  function At(e2) {
    return function(...t2) {
      return t2[0] = Ge(t2[0], { mechanism: { handled: false, type: `auto.browser.browserapierrors.${(0, i.ga)(e2)}` } }), e2.apply(this, t2);
    };
  }
  function mt(e2) {
    return function(t2) {
      return e2.apply(this, [Ge(t2, { mechanism: { data: { handler: (0, i.ga)(e2) }, handled: false, type: "auto.browser.browserapierrors.requestAnimationFrame" } })]);
    };
  }
  function ft(e2) {
    return function(...t2) {
      return ["onload", "onerror", "onprogress", "onreadystatechange"].forEach((e3) => {
        if (e3 in this && "function" == typeof this[e3]) (0, i.zi)(this, e3, function(t3) {
          let s2 = { mechanism: { data: { handler: (0, i.ga)(t3) }, handled: false, type: `auto.browser.browserapierrors.xhr.${e3}` } }, n2 = (0, i.Bi)(t3);
          if (n2) s2.mechanism.data.handler = (0, i.ga)(n2);
          return Ge(t3, s2);
        });
      }), e2.apply(this, t2);
    };
  }
  function yt(e2, t2, s2) {
    if (z.document) z.addEventListener(e2, t2, s2);
  }
  function bt(e2, t2, s2) {
    if (z.document) z.removeEventListener(e2, t2, s2);
  }
  let It = (0, i.rn)((e2 = {}) => {
    let t2 = e2.lifecycle ?? "page";
    return { name: "BrowserSession", setupOnce() {
      if (H.document === void 0) {
        Ke && i.Sa.warn("Using the `browserSessionIntegration` in non-browser environments is not supported.");
        return;
      }
      (0, i.O)({ ignoreDuration: true });
      let e3 = false;
      ((e4) => {
        let t3 = z.requestIdleCallback || z.setTimeout;
        if (z.document?.visibilityState === "hidden") e4();
        else {
          let s3 = false, n3 = () => {
            if (!s3) e4(), s3 = true;
          };
          yt("visibilitychange", n3, { once: true, capture: true }), t3(() => {
            n3(), bt("visibilitychange", n3, { capture: true });
          });
        }
      })(() => {
        if (!e3) (0, i.f)(), e3 = true;
      });
      let s2 = (0, i.Vr)(), n2 = s2.getUser();
      s2.addScopeListener((t3) => {
        let s3 = t3.getUser();
        if (n2?.id !== s3?.id || n2?.ip_address !== s3?.ip_address) n2 = s3, e3 && (0, i.f)();
      });
      if (t2 === "route") nt(({ from: t3, to: s3 }) => {
        if (t3 !== s3) (0, i.O)({ ignoreDuration: true }), (0, i.f)(), e3 = true;
      });
    } };
  }), Ct = (0, i.rn)(() => ({ name: "CultureContext", preprocessEvent(e2) {
    let t2 = kt();
    if (t2) e2.contexts = { ...e2.contexts, culture: { ...t2, ...e2.contexts?.culture } };
  }, processSegmentSpan(e2) {
    let t2 = kt();
    if (t2) (0, i.Lt)(e2, { [r.sJ1]: t2.locale, [r.D5E]: t2.timezone, [r.Wg5]: t2.calendar });
  } }));
  function kt() {
    try {
      let e2 = H.Intl;
      if (!e2) return;
      let t2 = e2.DateTimeFormat().resolvedOptions();
      return { locale: t2.locale, timezone: t2.timeZone, calendar: t2.calendar };
    } catch {
    }
  }
  function wt(e2) {
    (0, i.fa)("error", function(e3) {
      if ((0, i.Ji)(e3)) {
        let { message: t2, filename: s2, lineno: n2, colno: i2, error } = e3;
        return { msg: t2, url: s2, line: n2, column: i2, error };
      }
      return { msg: e3 };
    }(e2));
  }
  function Et(e2) {
    (0, i.fa)("unhandledrejection", e2);
  }
  let Bt = (0, i.rn)((e2 = {}) => {
    let t2 = { onerror: true, onunhandledrejection: true, ...e2 };
    return { name: "GlobalHandlers", setupOnce() {
      Error.stackTraceLimit = 50;
    }, setup(e3) {
      if (t2.onerror) !function(e4) {
        !function(e5) {
          (0, i.la)("error", e5), (0, i.ua)("error", () => H.addEventListener?.("error", wt));
        }((t3) => {
          let { stackParser: s2, attachStacktrace: n2 } = _t();
          if ((0, i.Lr)() !== e4 || qe(t3)) return;
          let { msg: r2, url: a2, line: o2, column: l2, error: c2 } = t3, u2 = function(e5, t4, s3, n3) {
            let r3 = e5.exception = e5.exception || {}, a3 = r3.values = r3.values || [], o3 = a3[0] = a3[0] || {}, l3 = o3.stacktrace = o3.stacktrace || {}, c3 = l3.frames = l3.frames || [];
            if (c3.length === 0) c3.push({ colno: n3, lineno: s3, filename: function(e6) {
              if (!(0, i.ra)(e6) || e6.length === 0) return;
              return e6.startsWith("data:") ? `<${x(e6, false)}>` : e6;
            }(t4) ?? Oe(), function: "?", in_app: true });
            return e5;
          }(Re(s2, c2 || r2, void 0, n2, false), a2, o2, l2);
          u2.level = "error", (0, i.l)(u2, { originalException: c2, mechanism: { handled: false, type: "auto.browser.global_handlers.onerror" } });
        });
      }(e3), St("onerror");
      if (t2.onunhandledrejection) !function(e4) {
        !function(e5) {
          (0, i.la)("unhandledrejection", e5), (0, i.ua)("unhandledrejection", () => H.addEventListener?.("unhandledrejection", Et));
        }((t3) => {
          let { stackParser: s2, attachStacktrace: n2 } = _t();
          if ((0, i.Lr)() !== e4 || qe()) return;
          let r2 = function(e5) {
            if ((0, i.ea)(e5)) return e5;
            try {
              if ("reason" in e5) return e5.reason;
              if ("detail" in e5 && "reason" in e5.detail) return e5.detail.reason;
            } catch {
            }
            return e5;
          }(t3), a2 = (0, i.ea)(r2) ? { exception: { values: [{ type: "UnhandledRejection", value: `Non-Error promise rejection captured with value: ${String(r2)}` }] } } : Re(s2, r2, void 0, n2, true);
          a2.level = "error", (0, i.l)(a2, { originalException: r2, mechanism: { handled: false, type: "auto.browser.global_handlers.onunhandledrejection" } });
        });
      }(e3), St("onunhandledrejection");
    } };
  });
  function St(e2) {
    Ke && i.Sa.log(`Global Handler attached: ${e2}`);
  }
  function _t() {
    return (0, i.Lr)()?.getOptions() || { stackParser: () => [], attachStacktrace: false };
  }
  let Qt = (0, i.rn)(() => ({ name: "HttpContext", preprocessEvent(e2, t2, s2) {
    if (!H.navigator && !H.location && !H.document) return;
    let { url: n2, headers: r2 } = Ue(s2), a2 = s2.getDataCollectionOptions().httpHeaders.request, o2 = Object.entries(e2.request?.headers ?? {}).filter(([e3]) => !(e3 in r2)), l2 = { ...(0, i.R)(r2, a2), ...Object.fromEntries(o2) };
    e2.request = { url: S(n2, s2), ...e2.request, ...Object.keys(l2).length > 0 ? { headers: l2 } : { headers: void 0 } };
  }, processSpan(e2, t2) {
    if (!H.navigator && !H.location && !H.document) return;
    let s2 = Ue(t2), n2 = (0, i.R)(s2.headers, t2.getDataCollectionOptions().httpHeaders.request), a2 = n2.Referer, { hostname: o2, protocol: l2 } = H.location || {};
    (0, i.Lt)(e2, { [r.AKX]: n2["User-Agent"], [r.lab]: l2 === "file:" || o2 === "localhost" || o2 === "127.0.0.1" || o2 === "[::1]" || !!o2?.endsWith(".localhost"), ...e2.is_segment && { [r.aVR]: e2.attributes?.[r.kHP] !== "http.client" ? S(s2.url) : void 0, [`${r.HMV}.referer`]: a2 ? [a2] : void 0 } });
  } })), xt = (0, i.rn)((e2 = {}) => {
    let t2 = e2.limit || 5, s2 = e2.key || "cause";
    return { name: "LinkedErrors", preprocessEvent(e3, n2, i2) {
      ye(G, i2.getOptions().stackParser, s2, t2, e3, n2);
    } };
  });
  function Dt(e2, t2, s2, n2) {
    let i2 = { filename: e2, function: t2 === "<anonymous>" ? "?" : t2, in_app: true };
    if (s2 !== void 0) i2.lineno = s2;
    if (n2 !== void 0) i2.colno = n2;
    return i2;
  }
  let Mt = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i, Lt = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?![^(]*\) )(?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, Tt = /\((\S*)(?::(\d+))(?::(\d+))\)/, Rt = /at (.+?) ?\(data:(.+?),/, Pt = [30, (e2) => {
    let t2 = e2.match(Rt);
    if (t2) return { filename: `<data:${t2[2]}>`, function: t2[1] };
    let s2 = Mt.exec(e2);
    if (s2) {
      let [, e3, t3, n3] = s2;
      return Dt(e3, "?", +t3, +n3);
    }
    let n2 = Lt.exec(e2);
    if (n2) {
      if (n2[2]?.indexOf("eval") === 0) {
        let e4 = Tt.exec(n2[2]);
        if (e4) n2[2] = e4[1], n2[3] = e4[2], n2[4] = e4[3];
      }
      let [e3, t3] = Gt(n2[1] || "?", n2[2]);
      return Dt(t3, e3, n2[3] ? +n2[3] : void 0, n2[4] ? +n2[4] : void 0);
    }
  }], Ot = /^\s*(.*?)(?:\(([^()]*)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i, Nt = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, Ft = [50, (e2) => {
    let t2 = Ot.exec(e2);
    if (t2) {
      if (t2[3] && t2[3].indexOf(" > eval") > -1) {
        let e4 = Nt.exec(t2[3]);
        if (e4) t2[1] = t2[1] || "eval", t2[3] = e4[1], t2[4] = e4[2], t2[5] = "";
      }
      let e3 = t2[3], s2 = t2[1] || "?";
      return [s2, e3] = Gt(s2, e3), Dt(e3, s2, t2[4] ? +t2[4] : void 0, t2[5] ? +t2[5] : void 0);
    }
  }], qt = (0, i.ma)(...[Pt, Ft]), Gt = (e2, t2) => {
    let s2 = e2.indexOf("safari-extension") !== -1, n2 = e2.indexOf("safari-web-extension") !== -1;
    return s2 || n2 ? [e2.indexOf("@") !== -1 ? e2.split("@")[0] : "?", s2 ? `safari-extension:${t2}` : `safari-web-extension:${t2}`] : [e2, t2];
  }, Ut = {};
  function Kt(e2) {
    let t2 = Ut[e2];
    if (t2) return t2;
    let s2 = z[e2];
    if (M(s2)) return Ut[e2] = s2.bind(z);
    let n2 = z.document;
    if (n2 && "function" == typeof n2.createElement) try {
      let t3 = n2.createElement("iframe");
      t3.hidden = true, n2.head.appendChild(t3);
      let i2 = t3.contentWindow;
      if (i2?.[e2]) s2 = i2[e2];
      n2.head.removeChild(t3);
    } catch (t3) {
      xe && i.Sa.warn(`Could not create sandbox iframe for ${e2} check, bailing to window.${e2}: `, t3);
    }
    return s2 ? Ut[e2] = s2.bind(z) : s2;
  }
  let zt = 40;
  function Ht(e2, t2 = Kt("fetch")) {
    let n2 = 0, r2 = 0;
    return function(e3, t3, s2 = u(e3.bufferSize || 64)) {
      let n3 = {};
      function r3(t4, [s3, n4], r4) {
        let a3 = (0, i.Dt)(r4);
        if (r4 === "transaction") e3.recordDroppedEvent(t4, "span", (n4.spans?.length ?? 0) + 1);
        e3.recordDroppedEvent(t4, a3, "number" == typeof s3.item_count ? s3.item_count : 1);
      }
      function a2(e4) {
        let a3 = [];
        (0, i.Ot)(e4, (e5, t4) => {
          (function(e6, t5, s3 = (0, i.Mi)()) {
            return Math.max(e6[t5] || 0, e6.all || 0) > s3;
          })(n3, (0, i.Dt)(t4)) ? r3("ratelimit_backoff", e5, t4) : a3.push(e5);
        });
        if (a3.length === 0) return Promise.resolve({});
        let o2 = (0, i.wt)(e4[0], a3), l2 = (e5) => {
          if ((0, i.Et)(o2, ["client_report"])) {
            i.Oa && i.Sa.warn(`Dropping client report. Will not send outcomes (reason: ${e5}).`);
            return;
          }
          (0, i.Ot)(o2, (t4, s3) => {
            r3(e5, t4, s3);
          });
        }, u2 = () => t3({ body: (0, i.Mt)(o2) }).then((e5) => {
          n3 = function(e6, t4, s3 = (0, i.Mi)()) {
            let n4 = { ...e6 };
            return function({ statusCode: e7, headers: t5 }, s4, n5) {
              let r4 = t5?.["x-sentry-rate-limits"], a4 = t5?.["retry-after"];
              if (r4) for (let e8 of r4.trim().split(",")) {
                let [t6, i2, , , r5] = e8.split(":", 5), a5 = parseInt(t6, 10), o3 = (isNaN(a5) ? 60 : a5) * 1e3;
                if (i2) for (let e9 of i2.split(";")) if (e9 === "metric_bucket") {
                  if (!r5 || r5.split(";").includes("custom")) n5(e9, s4 + o3);
                } else n5(e9, s4 + o3);
                else n5("all", s4 + o3);
              }
              else if (a4) n5("all", s4 + function(e8, t6 = (0, i.Mi)()) {
                let s5 = parseInt(`${e8}`, 10);
                if (!isNaN(s5)) return s5 * 1e3;
                let n6 = Date.parse(`${e8}`);
                return isNaN(n6) ? 6e4 : n6 - t6;
              }(a4, s4));
              else if (e7 === 429) n5("all", s4 + 6e4);
            }(t4, s3, (e7, t5) => {
              n4[e7] = Math.max(n4[e7] || 0, t5);
            }), n4;
          }(n3, e5);
          if (e5.statusCode === 413) return i.Oa && i.Sa.error("Sentry responded with status code 413. Envelope was discarded due to exceeding size limits."), l2("send_error"), e5;
          if (i.Oa && e5.statusCode !== void 0 && (e5.statusCode < 200 || e5.statusCode >= 300)) i.Sa.warn(`Sentry responded with status code ${e5.statusCode} to sent event.`);
          return e5.statusCode !== void 0 && e5.statusCode >= 400 && e5.statusCode !== 429 ? (l2("send_error"), e5) : e5;
        }, (e5) => {
          l2("network_error"), i.Oa && i.Sa.error("Encountered error running transport request:", e5);
          throw e5;
        });
        return s2.add(u2).then((e5) => e5, (e5) => {
          if (e5 === c) return i.Oa && i.Sa.error("Skipped sending event because buffer is full."), l2("queue_overflow"), Promise.resolve({});
          throw e5;
        });
      }
      return { send: a2, flush: (e4) => s2.drain(e4) };
    }(e2, async function(s2) {
      let i2 = s2.body.length;
      n2 += i2, r2++;
      let a2 = { body: s2.body, method: "POST", referrerPolicy: "strict-origin", headers: e2.headers, keepalive: n2 <= 6e4 && r2 < 15, ...e2.fetchOptions };
      try {
        let s3 = await t2(e2.url, a2);
        return { statusCode: s3.status, headers: { "x-sentry-rate-limits": s3.headers.get("X-Sentry-Rate-Limits"), "retry-after": s3.headers.get("Retry-After") } };
      } catch (e3) {
        Ut.fetch = void 0;
        throw e3;
      } finally {
        n2 -= i2, r2--;
      }
    }, u(e2.bufferSize || zt));
  }
  let Jt = /^HTML(\w*)Element$/;
  function Vt(e2) {
    if (typeof window < "u" && e2 === window) return "[Window]";
    if (typeof document < "u" && e2 === document) return "[Document]";
    if (function(e3) {
      if (typeof Element > "u") return false;
      try {
        return e3 instanceof Element;
      } catch {
        return false;
      }
    }(e2)) {
      let t2 = function(e3) {
        let t3 = Object.getPrototypeOf(e3);
        return t3?.constructor ? t3.constructor.name : "null prototype";
      }(e2);
      if (Jt.test(t2)) return `[HTMLElement: ${lt(e2)}]`;
    }
  }
  let jt = "sentry-sdk";
  function Yt(e2) {
    if (!e2.startsWith(`blob:${z.origin}/`) && !function(e3) {
      let t2 = (0, i.Lr)()?.getDsn();
      return !!t2 && e3.startsWith(`${l(t2, {}).split("?")[0]}?`);
    }(e2) && !function(e3) {
      let t2 = new URL(`/${i.Ea}/`, (0, i.Lr)()?.getOptions()?.cdnBaseUrl || "https://browser.sentry-cdn.com").toString();
      return e3.startsWith(t2) && /^[a-z-]+\.min\.js$/.test(e3.slice(t2.length));
    }(e2)) throw TypeError(`Refusing to load ${e2} as a Sentry SDK script`);
    return e2;
  }
  function Wt() {
    try {
      let e2 = z.trustedTypes?.createPolicy(jt, { createScriptURL: Yt });
      if (e2) return e2;
    } catch (e2) {
      xe && i.Sa.warn(`Could not create the "${jt}" Trusted Types policy. Add it to your \`trusted-types\` CSP directive (with \`'allow-duplicates'\` if the policy is created more than once, e.g. by different SDK versions on the same page).`, e2);
    }
    return { createScriptURL: (e2) => e2 };
  }
  let $t = /* @__PURE__ */ new WeakMap(), Zt = false;
  function Xt(e2) {
    if (e2 instanceof ArrayBuffer) return e2;
    if (ArrayBuffer.isView(e2)) {
      let { buffer: t2 } = e2;
      return t2 instanceof ArrayBuffer ? t2 : void 0;
    }
  }
  function es(e2, t2) {
    try {
      let s2 = Xt(t2);
      if (s2 && e2.url && function(e3) {
        if (e3.headers.get("content-type")?.includes("application/wasm")) return true;
        let { url: t3 } = e3;
        return Boolean(t3 && /\.wasm(?:\?|#|$)/i.test(t3));
      }(e2)) $t.set(s2, e2.url);
    } catch {
    }
  }
  let ts = false;
  function ss(e2, t2, s2) {
    try {
      e2(t2, s2);
    } catch {
    }
  }
  function ns(e2, t2, s2) {
    try {
      let n2 = t2 instanceof WebAssembly.Module ? t2 : "module" in t2 ? t2.module : void 0, i2 = function(e3) {
        let t3 = Xt(e3);
        if (t3) return $t.get(t3);
      }(s2);
      if (n2 && i2) e2(n2, i2);
    } catch {
    }
  }
  function is(e2) {
    try {
      e2();
    } catch {
    }
  }
  function rs(e2) {
    let t2 = { offset: 0 }, s2 = as(e2, t2);
    if (s2 === void 0 || s2 === 0 || t2.offset + s2 !== e2.length) return null;
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(e2.subarray(t2.offset));
    } catch {
      return null;
    }
  }
  function as(e2, t2) {
    let s2 = 0, n2 = 0;
    while (t2.offset < e2.length) {
      let i2 = e2[t2.offset];
      t2.offset += 1;
      if (i2 === void 0 || n2 >= 35) return;
      s2 |= (i2 & 127) << n2;
      if (!(i2 & 128)) return s2 >>> 0;
      n2 += 7;
    }
  }
  let os = [];
  function ls(e2, t2) {
    let { buildId: s2, debugFile: n2, moduleName: i2 } = function(e3) {
      let t3 = WebAssembly.Module.customSections(e3, "build_id"), s3 = null, n3 = null, i3 = t3[0];
      if (i3) {
        let e4 = new Uint8Array(i3), t4 = e4.length === 17 && e4[0] === 16 ? e4.subarray(1) : e4;
        s3 = Array.from(t4).reduce((e5, t5) => e5 + t5.toString(16).padStart(2, "0"), "");
      }
      let r3 = WebAssembly.Module.customSections(e3, "external_debug_info")[0];
      if (r3) {
        let e4 = new Uint8Array(r3);
        n3 = new TextDecoder("utf-8").decode(e4);
      }
      let a3 = null;
      try {
        let t4 = WebAssembly.Module.customSections(e3, "name")[0];
        if (t4) a3 = function(e4) {
          try {
            return function(e5) {
              let t5 = { offset: 0 };
              while (t5.offset < e5.length) {
                let s4 = e5[t5.offset];
                t5.offset += 1;
                if (s4 === void 0) return null;
                let n4 = as(e5, t5);
                if (n4 === void 0 || t5.offset + n4 > e5.length) return null;
                let i4 = t5.offset;
                t5.offset += n4;
                if (s4 === 0) return rs(e5.subarray(i4, i4 + n4));
              }
              return null;
            }(function(e5) {
              return e5 instanceof ArrayBuffer ? new Uint8Array(e5) : new Uint8Array(e5.buffer, e5.byteOffset, e5.byteLength);
            }(e4));
          } catch {
            return null;
          }
        }(t4);
      } catch {
        a3 = null;
      }
      return { buildId: s3, debugFile: n3, moduleName: a3 };
    }(e2);
    if (!s2) return null;
    let r2 = ps(t2);
    if (r2 >= 0) os.splice(r2, 1);
    let a2 = null;
    if (n2) try {
      a2 = new URL(n2, t2).href;
    } catch {
    }
    let o2 = { type: "wasm", code_id: s2, code_file: t2, debug_file: a2, debug_id: `${s2.padEnd(32, "0").slice(0, 32)}0` };
    if (i2) o2.moduleName = i2;
    return os.push(o2), o2;
  }
  function cs() {
    return os;
  }
  function us(e2) {
    let { moduleName, ...t2 } = e2;
    return t2;
  }
  function ps(e2) {
    return os.findIndex((t2) => t2.type === "wasm" && t2.code_file === e2);
  }
  let ds = "_sentryBundlerPluginAppKey:", hs = i.Da, gs = (0, i.rn)((e2 = {}) => ({ name: "Wasm", setupOnce() {
    !function(e3) {
      is(() => function() {
        if (Zt || typeof Response > "u") return;
        Zt = true, (0, i.zi)(Response.prototype, "arrayBuffer", (e4) => function() {
          return e4.call(this).then((e5) => (es(this, e5), e5));
        }), (0, i.zi)(Response.prototype, "bytes", (e4) => function() {
          return e4.call(this).then((e5) => (es(this, e5), e5));
        });
      }()), is(() => function(e4) {
        if (ts) return;
        ts = true;
        let t2 = WebAssembly.instantiate;
        WebAssembly.instantiate = function(s3, ...n2) {
          return t2(s3, ...n2).then((t3) => (ns(e4, t3, s3), t3));
        };
        let s2 = WebAssembly.compile;
        WebAssembly.compile = function(t3, ...n2) {
          return s2(t3, ...n2).then((s3) => (ns(e4, s3, t3), s3));
        };
      }(e3)), is(() => function(e4) {
        if ("instantiateStreaming" in WebAssembly) {
          let t2 = WebAssembly.instantiateStreaming;
          WebAssembly.instantiateStreaming = function(s2, ...n2) {
            return Promise.resolve(s2).then((s3) => t2(s3, ...n2).then((t3) => {
              if (s3.url) ss(e4, t3.module, s3.url);
              return t3;
            }));
          };
        }
        if ("compileStreaming" in WebAssembly) {
          let t2 = WebAssembly.compileStreaming;
          WebAssembly.compileStreaming = function(s2, ...n2) {
            return Promise.resolve(s2).then((s3) => t2(s3, ...n2).then((t3) => {
              if (s3.url) ss(e4, t3, s3.url);
              return t3;
            }));
          };
        }
      }(e3));
    }(ls);
  }, processEvent(t2) {
    let s2 = false, n2 = t2.debug_meta?.images?.length || 0;
    if (t2.exception?.values) t2.exception.values.forEach((t3) => {
      if (t3.stacktrace?.frames) s2 = function(e3, t4, s3 = 0) {
        let n3 = false;
        return e3.forEach((e4) => {
          if (!e4.filename) return;
          let i2 = e4.filename.split("("), r2 = i2[i2.length - 1].match(As);
          if (!r2) r2 = e4.filename.match(As);
          if (r2) {
            let i3 = ps(r2[1]), a2 = function(e5) {
              return (hs._sentryWasmImages || []).findIndex((t5) => t5.type === "wasm" && t5.code_file === e5);
            }(r2[1]);
            e4.instruction_addr = r2[2], e4.filename = r2[1], e4.platform = "native";
            if (t4) e4.module_metadata = { ...e4.module_metadata, [`${ds}${t4}`]: true };
            if (i3 < 0 && a2 < 0) {
              let t5 = function(e5, t6, s4) {
                let n4 = function(e6) {
                  let t7 = e6.match(/^wasm:\/\/wasm\/(.+)$/i)?.[1];
                  if (!t7) return;
                  let s5 = t7.replace(/-[0-9a-fA-F]{6,16}$/, "");
                  if (s5 !== t7) return s5;
                }(e5);
                if (!n4) return;
                let i4 = [], r3 = (e6, t7) => {
                  e6.forEach((e7, s5) => {
                    if (e7.moduleName === n4) i4.push({ index: s5, worker: t7, codeFile: e7.code_file, debugId: e7.debug_id });
                  });
                };
                r3(t6, false), r3(s4, true);
                let a3 = i4[0];
                if (!(!a3 || i4.some((e6) => e6.debugId !== a3.debugId))) return { index: a3.index, worker: a3.worker, codeFile: a3.codeFile };
              }(r2[1], cs(), hs._sentryWasmImages || []);
              if (t5) e4.filename = t5.codeFile, t5.worker ? a2 = t5.index : i3 = t5.index;
            }
            if (i3 >= 0) e4.addr_mode = `rel:${s3 + i3}`, n3 = true;
            else if (a2 >= 0) e4.addr_mode = `rel:${s3 + cs().length + a2}`, n3 = true;
          }
        }), n3;
      }(t3.stacktrace.frames, e2.applicationKey, n2) || s2;
    });
    if (s2) {
      t2.debug_meta = t2.debug_meta || {};
      let e3 = cs().map(us), s3 = (hs._sentryWasmImages || []).map(us);
      t2.debug_meta.images = [...t2.debug_meta.images || [], ...e3, ...s3];
    }
    return t2;
  } })), As = /^(.*?):wasm-function\[\d+\]:(0x[a-fA-F0-9]+)$/, ms = location.href, fs = document.title, ys = ms, bs = (e2) => {
    try {
      let t2 = e2 === void 0 ? ms : new URL(`/games/${encodeURIComponent(e2)}`, ms).href;
      if (t2 === ys) return;
      let s2 = { page_location: t2, page_title: e2 ?? fs, page_referrer: ys };
      ys = t2, window.gtag?.("set", s2), window.gtag?.("event", "page_view", s2);
    } catch {
    }
  }, vs = [["path", { d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", { cx: "12", cy: "12", r: "3" }]], Is = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, Cs = ([e2, t2, s2]) => {
    let n2 = document.createElementNS("http://www.w3.org/2000/svg", e2);
    Object.keys(t2).forEach((e3) => {
      n2.setAttribute(e3, String(t2[e3]));
    });
    if (s2?.length) s2.forEach((e3) => {
      let t3 = Cs(e3);
      n2.appendChild(t3);
    });
    return n2;
  }, ks = (e2) => {
    if (!e2 || "object" != typeof e2) return false;
    for (let t2 in e2) if (Object.prototype.hasOwnProperty.call(e2, t2) && (t2.startsWith("aria-") || t2 === "role" || t2 === "title") && e2[t2] != null) return true;
    return false;
  }, ws = (e2) => "string" == typeof e2 ? e2.split(" ").filter(Boolean) : !e2 || !e2.class ? [] : e2.class && "string" == typeof e2.class ? e2.class.split(" ").filter(Boolean) : e2.class && Array.isArray(e2.class) ? e2.class.filter(Boolean) : [], Es = (e2, { nameAttr: t2, icons: s2, attrs: n2 }) => {
    let i2 = e2.getAttribute(t2);
    if (i2 == null) return;
    let r2 = s2[((e3) => {
      let t3 = ((e4) => {
        let t4 = "", s3 = false;
        for (let n3 of e4) {
          if (n3 === "-" || n3 === "_" || n3 <= " ") {
            s3 = t4.length > 0;
            continue;
          }
          t4.length === 0 ? t4 += n3.toLowerCase() : t4 += s3 ? n3.toUpperCase() : n3, s3 = false;
        }
        return t4;
      })(e3);
      return t3.charAt(0).toUpperCase() + t3.slice(1);
    })(i2)];
    if (!r2) return console.warn(`${e2.outerHTML} icon name was not found in the provided icons object.`);
    let a2 = Array.from(e2.attributes).reduce((e3, t3) => (e3[t3.name] = t3.value, e3), {}), o2 = ks(a2) || ks(n2) ? {} : { "aria-hidden": "true" }, l2 = { ...Is, "data-lucide": i2, ...o2, ...n2, ...a2 }, c2 = ws(a2), u2 = ws(n2), p2 = ((...e3) => {
      let t3 = /* @__PURE__ */ new Set();
      for (let s3 of e3) if ("string" == typeof s3) {
        for (let e4 of s3.split(/\s+/)) if (e4) t3.add(e4);
      }
      return [...t3].join(" ");
    })("lucide", `lucide-${i2}`, ...c2, ...u2);
    if (p2) Object.assign(l2, { class: p2 });
    let d2 = ((e3, t3 = {}) => {
      let s3 = { ...Is, ...t3 };
      return Cs(["svg", s3, e3]);
    })(r2, l2);
    return e2.parentNode?.replaceChild(d2, e2);
  }, Bs = ({ icons: icons2 = {}, nameAttr: e2 = "data-lucide", attrs = {}, root: t2 = document, inTemplates: s2 } = {}) => {
    if (!Object.values(icons2).length) throw Error("Please provide an icons object.\nIf you want to use all the icons you can import it like:\n `import { createIcons, icons } from 'lucide';\nlucide.createIcons({icons});`");
    if (t2 === void 0) throw Error("`createIcons()` only works in a browser environment.");
    Array.from(t2.querySelectorAll(`[${e2}]`)).forEach((t3) => Es(t3, { nameAttr: e2, icons: icons2, attrs }));
    if (s2) Array.from(t2.querySelectorAll("template")).forEach((t3) => Bs({ icons: icons2, nameAttr: e2, attrs, root: t3.content, inTemplates: s2 }));
    if (e2 === "data-lucide") {
      let e3 = t2.querySelectorAll("[icon-name]");
      if (e3.length > 0) console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"), Array.from(e3).forEach((e4) => Es(e4, { nameAttr: "icon-name", icons: icons2, attrs }));
    }
  };
  var Ss = s(760);
  let _s = { Digit1: "1", Digit2: "2", Digit3: "3", KeyQ: "4", KeyW: "5", KeyE: "6", KeyA: "7", KeyS: "8", KeyD: "9", KeyZ: "*", KeyX: "0", KeyC: "#", Backspace: "CLR", ArrowUp: "UP", ArrowLeft: "LEFT", ArrowRight: "RIGHT", ArrowDown: "DOWN", Enter: "OK", NumpadEnter: "OK", Space: "OK", ShiftLeft: "SOFT1", ShiftRight: "SOFT2" }, Qs = { ArrowDown: [["path", { d: "M12 5v14" }], ["path", { d: "m19 12-7 7-7-7" }]], ArrowLeft: [["path", { d: "m12 19-7-7 7-7" }], ["path", { d: "M19 12H5" }]], ArrowRight: [["path", { d: "M5 12h14" }], ["path", { d: "m12 5 7 7-7 7" }]], ArrowUp: [["path", { d: "m5 12 7-7 7 7" }], ["path", { d: "M12 19V5" }]], Minus: [["path", { d: "M5 12h14" }]], Settings: vs };
  var V = s(78);
  let X = [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]], icons = { CircleHelp: [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" }], ["path", { d: "M12 17h.01" }]], EllipsisVertical: [["circle", { cx: "12", cy: "12", r: "1" }], ["circle", { cx: "12", cy: "5", r: "1" }], ["circle", { cx: "12", cy: "19", r: "1" }]], Globe2: [["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54" }], ["path", { d: "M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" }], ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" }], ["circle", { cx: "12", cy: "12", r: "10" }]], Plus: [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]], Settings: vs, Trash2: [["path", { d: "M10 11v6" }], ["path", { d: "M14 11v6" }], ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }], ["path", { d: "M3 6h18" }], ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }]], Upload: [["path", { d: "M12 3v12" }], ["path", { d: "m17 8-5-5-5 5" }], ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }]], X };
  var xs = s(755);
  let Ds = [["path", { d: "m5 8 6 6" }], ["path", { d: "m4 14 6-6 2-3" }], ["path", { d: "M2 5h12" }], ["path", { d: "M7 2h1" }], ["path", { d: "m22 22-5-10-5 10" }], ["path", { d: "M14 18h6" }]], Ms = [["path", { d: "m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18" }], ["circle", { cx: "9", cy: "18", r: "4" }]], Ls = [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }], ["path", { d: "M16 9a5 5 0 0 1 0 6" }], ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" }]], Ts = { auto: "\uD654\uBA74 \uBAA8\uB4DC: \uC790\uB3D9", dark: "\uD654\uBA74 \uBAA8\uB4DC: \uB2E4\uD06C", light: "\uD654\uBA74 \uBAA8\uB4DC: \uB77C\uC774\uD2B8" }, Rs = { auto: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg>', dark: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>', light: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' }, Ps = () => {
    try {
      let e2 = localStorage.getItem("wie_theme");
      return e2 === "dark" || e2 === "light" ? e2 : "auto";
    } catch {
      return "auto";
    }
  }, Os = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null, Ns = () => {
    let e2 = Ps(), t2 = e2 === "dark" || e2 === "auto" && !!Os?.matches;
    document.documentElement.classList.toggle("dark", t2), document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t2 ? "#13151a" : "#f8fafc");
    let s2 = document.getElementById("theme-toggle");
    if (s2) s2.innerHTML = Rs[e2], s2.title = Ts[e2], s2.setAttribute("aria-label", Ts[e2]);
  }, Fs = () => {
    (0, V.UK)();
    (async () => {
      !function(e3 = {}) {
        let t3 = function(e4) {
          if (e4._metadata?.optionsSetByUser) return e4;
          let { integrations: t4 } = e4, s3 = { ...e4._metadata, optionsSetByUser: Object.keys(e4).filter((e5) => e5 !== "_metadata").sort() };
          if (Array.isArray(t4)) s3.integrationsSetByUser = function(e5) {
            return Array.from(new Set(e5));
          }(t4.map((e5) => e5.name));
          return { ...e4, _metadata: s3, ..."function" == typeof t4 && { integrations: (e5) => {
            let n3 = new Set(e5), i2 = t4(e5), r4 = Array.isArray(i2) ? i2 : [i2], a4 = /* @__PURE__ */ new Set(), o3 = /* @__PURE__ */ new Set();
            for (let e6 of r4) a4.add(e6.name), n3.has(e6) || e6.isDefaultInstance || o3.add(e6.name);
            let l2 = /* @__PURE__ */ new Set();
            for (let e6 of n3) if (!a4.has(e6.name)) l2.add(e6.name);
            s3.integrationsSetByUser = Array.from(o3);
            if (l2.size) s3.removedDefaultIntegrations = Array.from(l2).sort();
            return r4;
          } } };
        }(e3), s2 = !t3.skipBrowserExtensionCheck && function() {
          if (function() {
            if (H.window === void 0) return false;
            let e4 = H;
            if (e4.nw || !(e4.chrome || e4.browser)?.runtime?.id) return false;
            let t4 = Oe();
            return H !== H.top || !/^(?:chrome-extension|moz-extension|ms-browser-extension|safari-web-extension):\/\//.test(t4);
          }()) {
            if (Ke) (0, i.xa)(() => {
              console.error("[Sentry] You cannot use Sentry.init() in a browser extension, see: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/");
            });
            return true;
          }
          return false;
        }(), n2 = t3.defaultIntegrations ?? [me(), R(), Qe(), gt(), J(), Se(), Bt(), xt(), Ee(), Qt(), Ct(), It()], r3 = (0, i.an)({ integrations: t3.integrations, defaultIntegrations: n2 }), a3 = { ...t3, ...ze(t3), enabled: !s2 && t3.enabled, stackParser: (0, i.va)(t3.stackParser || qt), integrations: r3, transport: t3.transport || Ht };
        (0, i.Oi)(Vt), function(e4, t4) {
          if (t4.debug === true) i.Oa ? i.Sa.enable() : (0, i.xa)(() => {
            console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.");
          });
          {
            let e5 = (0, i.Lr)();
            if (e5 && !(A in e5)) (0, i.xa)(() => {
              console.warn("[Sentry] `Sentry.init()` was called more than once. The new client replaces the active client, but the active client is not closed, so state from both can mix. Call `Sentry.init()` only once, or call `await Sentry.close()` before you call it again.");
            });
          }
          (0, i.Rr)().update(t4.initialScope);
          let s3 = new e4(t4);
          return function(e5) {
            (0, i.Rr)().setClient(e5);
          }(s3), s3.init(), s3;
        }(Je, a3);
      }({ dsn: "", environment: "development", release: "local", integrations: [gs()], denyUrls: [/googlesyndication\.com/], ignoreErrors: ["Non-Error promise rejection captured with value: undefined", "Blocked a frame with origin", "Failed to fetch", "Load failed", "Response body loading was aborted", "ResizeObserver loop limit exceeded"] });
      let e2 = (0, n.Kw)(), t2 = await (async () => ((0, n.Kw)() ? await Promise.all([s.e(760), s.e(307)]).then(() => s(307)) : await Promise.all([s.e(515), s.e(760), s.e(579)]).then(() => s(579))).initializeWie())();
      document.documentElement.classList.add(t2.rendering === "native" ? "native" : "browser");
      let r2 = document.getElementById("player-output");
      if (t2.rendering === "canvas") {
        r2.className = "canvas-wrapper";
        let e3 = document.createElement("canvas");
        e3.id = "canvas", e3.width = 240, e3.height = 320, r2.prepend(e3);
      } else {
        r2.className = "native-preparation";
        let e3 = document.querySelector(".button-container p:nth-child(4)");
        e3.prepend(document.getElementById("back-to-library")), e3.append(document.getElementById("app-settings"));
      }
      if (e2) document.addEventListener("click", (e3) => {
        let t3 = e3.target instanceof Element ? e3.target.closest("a[data-external-link]") : null;
        if (t3) e3.preventDefault(), (0, n.lA)("plugin:opener|open_url", { url: t3.href }).catch(() => {
        });
      });
      let a2 = document.getElementById("library-view"), o2 = document.getElementById("player-view");
      {
        let e3 = document.querySelector(".library-header");
        if (e3 && !document.getElementById("theme-toggle")) {
          let t3 = document.createElement("button");
          t3.id = "theme-toggle", t3.type = "button", t3.className = "icon-button", t3.onclick = () => {
            let e4 = ["auto", "dark", "light"], t4 = e4[(e4.indexOf(Ps()) + 1) % 3];
            try {
              localStorage.setItem("wie_theme", t4);
            } catch {
            }
            Ns();
          }, e3.insertBefore(t3, e3.querySelector(".library-menu-wrap"));
        }
        Os?.addEventListener?.("change", Ns), Ns();
      }
      let c2 = await (async (e3) => {
        let t3 = document.getElementById("settings-dialog"), s2 = document.getElementById("volume-midi"), n2 = document.getElementById("volume-pcm"), i2 = document.querySelectorAll(".language-preference"), r3 = await e3.readSettings(), a3 = Promise.resolve(), o3 = { get(e4) {
          return r3[e4];
        }, set(t4, s3) {
          let n3 = a3.then(async () => {
            let n4 = { ...r3, [t4]: s3 };
            await e3.writeSettings(n4), r3 = n4;
          });
          return a3 = n3.catch(() => {
          }), n3;
        }, open() {
          t3.showModal();
        } };
        s2.value = String(r3.midiVolume * 100), n2.value = String(r3.pcmVolume * 100);
        for (let [e4, t4] of [[s2, "midiVolume"], [n2, "pcmVolume"]]) e4.addEventListener("input", () => {
          o3.set(t4, e4.valueAsNumber / 100).catch((s3) => {
            e4.value = String(r3[t4] * 100), window.alert((0, V.t)("settingsSaveFailed", { error: String(s3) }));
          });
        });
        for (let e4 of i2) e4.value = (0, V.JK)(), document.addEventListener("wie:languagechange", () => {
          e4.value = (0, V.JK)();
        }), e4.addEventListener("change", () => {
          try {
            (0, V.cR)(e4.value);
          } catch (t4) {
            e4.value = (0, V.JK)(), window.alert((0, V.t)("settingsSaveFailed", { error: String(t4) }));
          }
        });
        return Bs({ icons: { Languages: Ds, Music2: Ms, Volume2: Ls, X }, root: t3 }), o3;
      })(t2), u2 = false;
      window.addEventListener("pagehide", () => {
        u2 = true;
      }), window.addEventListener("pageshow", () => {
        u2 = false;
        if (!a2.hidden) bs();
      }), await (async (e3, t3, s2) => {
        let n2 = document.getElementById("library-view"), i2 = document.getElementById("library-pages"), r3 = document.getElementById("page-indicators"), a3 = document.getElementById("library-menu-toggle"), o3 = document.getElementById("library-menu"), l2 = document.getElementById("menu-add-app"), c3 = document.getElementById("app-menu"), u3 = document.getElementById("menu-install-additional-archive"), p2 = document.getElementById("menu-delete-app"), d2 = document.getElementById("menu-delete-storage"), h2 = document.getElementById("menu-settings"), g2 = document.getElementById("menu-help"), A2 = document.getElementById("import-dialog"), m2 = document.getElementById("choose-archive"), f2 = document.getElementById("archive-input"), y2 = document.getElementById("additional-archive-input"), b2 = document.getElementById("import-status"), v2 = document.getElementById("delete-dialog"), I2 = document.getElementById("delete-heading"), C2 = document.getElementById("delete-description"), k2 = document.getElementById("delete-app-title"), w2 = document.getElementById("confirm-delete"), E2 = document.getElementById("help-dialog"), B2 = document.getElementById("hide-help"), S2 = document.getElementById("welcome-dialog"), _2 = document.getElementById("dismiss-welcome");
        B2.checked = s2.get("helpDismissed");
        let ee2 = await e3.listApps(), x2, te2 = false, se2, ne2, ie2 = /* @__PURE__ */ new Set(), re2, ae2 = 0, Q2 = 0, oe2 = false, le2 = false, ce2 = 0, D2 = () => "", M2 = (e4) => {
          D2 = e4, b2.textContent = e4();
        }, L2 = () => {
          if (x2) x2.popup.classList.remove("visible"), x2.toggle.setAttribute("aria-expanded", "false"), x2 = void 0;
        }, ue2 = (e4, t4, s3) => {
          let n3 = x2?.toggle === t4;
          L2();
          if (!n3) {
            x2 = { popup: e4, toggle: t4, app: s3 }, e4.classList.add("visible"), t4.setAttribute("aria-expanded", "true");
            if (s3) {
              let s4 = t4.getBoundingClientRect(), { offsetWidth: n4, offsetHeight: i3 } = e4, r4 = Math.max(0, Math.min(s4.right - n4, window.innerWidth - n4)), a4 = s4.bottom + i3 <= window.innerHeight ? s4.bottom : Math.max(0, s4.top - i3);
              e4.style.left = `${r4}px`, e4.style.top = `${a4}px`;
            }
            e4.querySelector('[role="menuitem"]').focus({ preventScroll: true });
          }
        }, pe2 = () => {
          L2(), M2(() => ""), b2.classList.remove("error"), A2.showModal();
        }, de2 = () => {
          b2.textContent = D2();
          let e4 = i2.querySelectorAll(".library-page");
          e4.forEach((t5, s3) => {
            t5.setAttribute("aria-label", (0, V.t)("libraryPage", { page: s3 + 1, count: e4.length }));
          });
          let t4 = i2.querySelector(".add-app");
          t4.title = (0, V.t)("addApp"), t4.setAttribute("aria-label", (0, V.t)("addApp")), t4.querySelector(".app-title").textContent = (0, V.t)("addApp"), i2.querySelectorAll(".app-menu-toggle").forEach((e5, t5) => {
            e5.title = (0, V.t)("appMenu", { title: ee2[t5].title }), e5.setAttribute("aria-label", e5.title);
          }), Array.from(r3.children).forEach((e5, t5) => {
            e5.setAttribute("aria-label", (0, V.t)("goToPage", { page: t5 + 1 }));
          });
        }, he2 = (e4 = ce2) => {
          L2();
          for (let e5 of ie2) URL.revokeObjectURL(e5);
          ie2.clear(), i2.replaceChildren(), r3.replaceChildren();
          let s3 = [...ee2, void 0], a4 = Math.ceil(s3.length / 12);
          ce2 = Math.max(0, Math.min(e4, a4 - 1)), i2.classList.toggle("draggable", a4 > 1);
          for (let e5 = 0; e5 < a4; e5 += 1) {
            let n3 = document.createElement("section");
            n3.className = "library-page";
            for (let i3 of s3.slice(e5 * 12, (e5 + 1) * 12)) {
              if (!i3) {
                let e7 = document.createElement("button");
                e7.className = "app-entry add-app", e7.type = "button";
                let t4 = document.createElement("span");
                t4.className = "app-icon add-app-icon";
                let s5 = document.createElement("i");
                s5.dataset.lucide = "plus", t4.appendChild(s5);
                let i4 = document.createElement("span");
                i4.className = "app-title", e7.append(t4, i4), e7.addEventListener("click", pe2), n3.appendChild(e7);
                continue;
              }
              let e6 = document.createElement("div");
              e6.className = "app-entry";
              let s4 = document.createElement("button");
              s4.className = "app-launch", s4.type = "button", s4.title = i3.title;
              let r4 = document.createElement("span");
              r4.className = "app-icon";
              let a6 = Array.from(i3.title.trim())[0] ?? "?";
              if (i3.icon) {
                let e7 = URL.createObjectURL(i3.icon), t4 = document.createElement("img");
                ie2.add(e7), t4.alt = "", t4.draggable = false, t4.src = e7, t4.addEventListener("load", () => {
                  URL.revokeObjectURL(e7), ie2.delete(e7);
                }, { once: true }), t4.addEventListener("error", () => {
                  URL.revokeObjectURL(e7), ie2.delete(e7), r4.textContent = a6;
                }, { once: true }), r4.appendChild(t4);
              } else r4.textContent = a6;
              let o4 = document.createElement("span");
              o4.className = "app-title", o4.textContent = i3.title, s4.append(r4, o4), s4.addEventListener("click", async () => {
                if (!te2) {
                  te2 = true, s4.disabled = true;
                  try {
                    if (!B2.checked) E2.showModal(), await new Promise((e7) => E2.addEventListener("close", () => e7(), { once: true }));
                    await t3(i3);
                  } catch (e7) {
                    window.alert(String(e7));
                  } finally {
                    te2 = false, s4.disabled = false;
                  }
                }
              });
              let l3 = document.createElement("button");
              l3.className = "icon-button app-menu-toggle", l3.type = "button", l3.setAttribute("aria-haspopup", "menu"), l3.setAttribute("aria-expanded", "false"), l3.setAttribute("aria-controls", "app-menu");
              let u4 = document.createElement("i");
              u4.dataset.lucide = "ellipsis-vertical", l3.appendChild(u4), l3.addEventListener("click", () => ue2(c3, l3, i3)), e6.append(s4, l3), n3.appendChild(e6);
            }
            i2.appendChild(n3);
            let a5 = document.createElement("button");
            a5.className = "page-indicator", a5.type = "button", a5.classList.toggle("active", e5 === ce2), a5.addEventListener("click", () => {
              i2.scrollTo({ left: e5 * i2.firstElementChild.clientWidth, behavior: "smooth" });
            }), r3.appendChild(a5);
          }
          de2(), r3.hidden = a4 < 2, i2.scrollLeft = ce2 * i2.firstElementChild.clientWidth, Bs({ icons, root: n2 }), Bs({ icons, root: A2 }), Bs({ icons, root: v2 }), Bs({ icons, root: E2 }), Bs({ icons, root: S2 });
        };
        document.addEventListener("scroll", L2, { capture: true }), window.addEventListener("resize", L2), i2.addEventListener("scroll", () => {
          ce2 = Math.round(i2.scrollLeft / i2.firstElementChild.clientWidth);
          for (let [e4, t4] of Array.from(r3.children).entries()) t4.classList.toggle("active", e4 === ce2);
        }), i2.addEventListener("pointerdown", (e4) => {
          if (e4.pointerType !== "mouse" || e4.button !== 0 || i2.scrollWidth <= i2.clientWidth) return;
          re2 = e4.pointerId, ae2 = e4.clientX, Q2 = i2.scrollLeft, oe2 = false;
        }), window.addEventListener("pointermove", (e4) => {
          if (e4.pointerId !== re2) return;
          let t4 = e4.clientX - ae2;
          if (!oe2 && Math.abs(t4) < 6) return;
          if (!oe2) oe2 = true, i2.classList.add("dragging"), i2.setPointerCapture(e4.pointerId);
          e4.preventDefault(), i2.scrollLeft = Q2 - t4;
        });
        let ge2 = (e4) => {
          if (e4.pointerId === re2) {
            if (i2.hasPointerCapture(e4.pointerId)) i2.releasePointerCapture(e4.pointerId);
            i2.classList.remove("dragging"), re2 = void 0;
            if (oe2) {
              oe2 = false, le2 = true;
              let e5 = i2.firstElementChild.clientWidth, t4 = Math.round(i2.scrollLeft / e5);
              i2.scrollTo({ left: t4 * e5, behavior: "smooth" }), window.setTimeout(() => {
                le2 = false;
              });
            }
          }
        };
        window.addEventListener("pointerup", ge2), window.addEventListener("pointercancel", ge2), i2.addEventListener("click", (e4) => {
          if (le2) e4.preventDefault(), e4.stopPropagation(), le2 = false;
        }, { capture: true }), a3.addEventListener("click", () => ue2(o3, a3)), document.addEventListener("click", (e4) => {
          let t4 = e4.target;
          if (x2 && !x2.toggle.contains(t4) && (!x2.popup.contains(t4) || t4.closest('[role="menuitem"]'))) L2();
        }), document.addEventListener("keydown", (e4) => {
          if (e4.key === "Escape" && x2) x2.toggle.focus({ preventScroll: true }), L2();
        });
        let T2 = (e4) => {
          if (x2?.app) ne2 = { app: x2.app, storage: e4 }, x2.toggle.focus({ preventScroll: true }), L2(), k2.textContent = ne2.app.title, I2.textContent = (0, V.t)(e4 ? "deleteStorage" : "deleteApp"), C2.textContent = (0, V.t)(e4 ? "deleteStorageConfirmation" : "deleteConfirmation"), v2.showModal();
        };
        u3.addEventListener("click", () => {
          if (x2?.app) se2 = x2.app.id, x2.toggle.focus({ preventScroll: true }), L2(), y2.value = "", y2.click();
        }), y2.addEventListener("change", async () => {
          let t4 = y2.files?.[0];
          if (t4) try {
            await e3.installAdditionalArchive(se2, t4), window.alert((0, V.t)("additionalArchiveInstalled"));
          } catch (e4) {
            window.alert((0, V.t)("installAdditionalArchiveFailed", { error: String(e4) }));
          }
        }), p2.addEventListener("click", () => T2(false)), d2.addEventListener("click", () => T2(true)), l2.addEventListener("click", pe2), h2.addEventListener("click", () => {
          L2(), s2.open();
        }), g2.addEventListener("click", () => {
          L2(), E2.showModal();
        }), E2.addEventListener("close", () => {
          s2.set("helpDismissed", B2.checked).catch((e4) => {
            B2.checked = s2.get("helpDismissed"), window.alert((0, V.t)("settingsSaveFailed", { error: String(e4) }));
          });
        });
        let R2 = async (t4) => {
          if (t4.length === 0 || m2.disabled) return;
          m2.disabled = true, b2.classList.remove("error"), M2(() => (0, V.t)("checkingFiles", { count: t4.length }));
          try {
            let s3 = [], n3 = 0, i3 = (e4) => e4.name.slice(0, e4.name.lastIndexOf(".")).toLowerCase(), r4 = (e4) => e4.name.slice(e4.name.lastIndexOf(".")).toLowerCase(), a4 = new Set(t4.filter((e4) => r4(e4) === ".jad").map(i3)), o4 = new Map(t4.filter((e4) => r4(e4) === ".jar").map((e4) => [i3(e4), e4]));
            for (let l3 of t4) if (!(r4(l3) === ".jar" && a4.has(i3(l3)))) try {
              let t5 = l3;
              if (r4(l3) === ".jad") {
                let s4 = o4.get(i3(l3));
                if (!s4) throw Error((0, V.t)("jadWithoutJar"));
                t5 = new File([await e3.packJ2meSuite(l3, s4)], `${s4.name.slice(0, s4.name.lastIndexOf("."))}.zip`);
              } else if (r4(l3) !== ".zip" && r4(l3) !== ".jar") throw Error((0, V.t)("invalidArchive"));
              await e3.importApp(t5), n3 += 1;
            } catch (e4) {
              s3.push(`${l3.name}: ${e4 instanceof Error ? e4.message : String(e4)}`);
            }
            if (n3 > 0) ee2 = await e3.listApps(), he2(Math.floor(ee2.length / 12));
            s3.length === 0 ? A2.close() : (b2.classList.add("error"), M2(() => `${n3 > 0 ? `${(0, V.t)("appsAdded", { count: n3 })} ` : ""}${(0, V.t)("importFailures", { files: s3.join(" / ") })}`));
          } catch (e4) {
            b2.classList.add("error"), M2(() => (0, V.t)("importFailed", { error: String(e4) }));
          } finally {
            m2.disabled = false, f2.value = "";
          }
        };
        m2.addEventListener("click", () => f2.click()), f2.addEventListener("change", () => {
          R2(Array.from(f2.files ?? []));
        }), A2.addEventListener("dragover", (e4) => {
          if (e4.dataTransfer?.types.includes("Files")) e4.preventDefault(), e4.dataTransfer.dropEffect = m2.disabled ? "none" : "copy", m2.classList.toggle("drop-active", !m2.disabled);
        }), A2.addEventListener("dragleave", (e4) => {
          e4.relatedTarget instanceof Node && A2.contains(e4.relatedTarget) || m2.classList.remove("drop-active");
        }), A2.addEventListener("drop", (e4) => {
          e4.preventDefault(), m2.classList.remove("drop-active"), R2(Array.from(e4.dataTransfer?.files ?? []));
        }), A2.addEventListener("close", () => {
          m2.classList.remove("drop-active");
        }), w2.addEventListener("click", async () => {
          let { app: t4, storage: s3 } = ne2;
          w2.disabled = true;
          try {
            s3 ? await e3.deleteAppStorage(t4.id) : (await e3.deleteApp(t4.id), ee2 = await e3.listApps(), he2()), v2.close();
          } catch (e4) {
            window.alert((0, V.t)(s3 ? "deleteStorageFailed" : "deleteFailed", { error: String(e4) }));
          } finally {
            w2.disabled = false;
          }
        }), _2.addEventListener("click", async () => {
          try {
            await s2.set("welcomeSeen", true), S2.close();
          } catch (e4) {
            window.alert((0, V.t)("settingsSaveFailed", { error: String(e4) }));
          }
        }), document.addEventListener("wie:languagechange", de2), he2();
        if (!s2.get("welcomeSeen")) S2.showModal();
      })(t2, async (s2) => {
        let n2 = false, r3 = false;
        i.x("emulated_app", { id: s2.id, title: s2.title, filename: s2.filename }), a2.hidden = true, o2.hidden = false;
        try {
          if (n2 = await ((e3, t3) => new Promise((s3, n3) => {
            let i2 = document.getElementById("player-view"), r4 = document.getElementById("player-title"), a3 = document.getElementById("player-status"), o3 = document.getElementById("player-warning"), l2 = document.getElementById("back-to-library"), c3 = document.getElementById("app-settings"), u3 = document.getElementById("text-input-dialog"), p2 = i2.querySelectorAll("button[data-key]"), d2 = new AbortController(), h2 = /* @__PURE__ */ new Map(), g2, A2 = true, m2 = false, f2 = false, y2, b2;
            r4.textContent = t3.title, o3.hidden = true, Bs({ icons: Qs, root: i2 });
            let v2 = () => {
              let e4 = A2 || m2 || !g2 || f2;
              a3.hidden = !A2 || f2, i2.setAttribute("aria-busy", String(e4));
              for (let t4 of p2) t4.disabled = e4;
            }, I2 = async (e4, t4 = false) => {
              if (!f2) {
                f2 = true, (0, Ss.gq)(), clearTimeout(b2), d2.abort(), u3.close(), h2.clear(), v2();
                try {
                  await (await y2)?.stop(), e4 !== void 0 ? n3(e4) : s3(t4);
                } catch (i3) {
                  t4 ? s3(true) : n3(e4 ?? i3);
                } finally {
                  a3.hidden = true, o3.hidden = true, i2.removeAttribute("aria-busy");
                }
              }
            }, C2 = (e4, t4) => {
              if (!g2 || A2 || m2 || f2) return;
              let s4 = h2.get(e4);
              if (s4 !== t4) {
                if (s4) h2.delete(e4), [...h2.values()].includes(s4) || g2.key(s4, false).catch(I2);
                if (t4) {
                  let s5 = [...h2.values()].includes(t4);
                  h2.set(e4, t4), s5 || g2.key(t4, true).catch(I2);
                }
              }
            }, k2 = () => {
              h2.clear();
              if (g2 && !f2) g2.releaseKeys().catch(I2);
            };
            l2.addEventListener("click", () => {
              I2();
            }, { signal: d2.signal }), c3.addEventListener("click", () => {
              k2(), (0, Ss._K)(() => {
                I2();
              });
            }, { signal: d2.signal }), (0, Ss.pk)(t3.title), (0, Ss.c9)(() => {
              I2();
            }), window.addEventListener("blur", k2, { signal: d2.signal }), u3.addEventListener("focusin", k2, { signal: d2.signal }), window.addEventListener("pagehide", () => {
              I2();
            }, { signal: d2.signal }), document.addEventListener("visibilitychange", () => {
              if (document.hidden) k2();
            }, { signal: d2.signal });
            let w2 = /* @__PURE__ */ new Map();
            d2.signal.addEventListener("abort", () => {
              for (let e4 of w2.values()) clearInterval(e4);
              w2.clear();
            });
            for (let e4 of p2) {
              let t4 = e4.dataset.key;
              e4.addEventListener("pointerdown", (s5) => {
                s5.preventDefault(), e4.setPointerCapture(s5.pointerId);
                let n4 = `pointer:${s5.pointerId}`;
                C2(n4, t4);
                if ((0, Ss.Fd)(t4)) {
                  let e5 = true;
                  clearInterval(w2.get(n4)), w2.set(n4, setInterval(() => {
                    e5 = !e5, C2(n4, e5 ? t4 : void 0);
                  }, Math.max(30, (0, Ss.AI)() / 2)));
                }
              }, { signal: d2.signal });
              let s4 = (e5) => {
                e5.preventDefault();
                let t5 = `pointer:${e5.pointerId}`;
                clearInterval(w2.get(t5)), w2.delete(t5), C2(t5);
              };
              e4.addEventListener("pointerup", s4, { signal: d2.signal }), e4.addEventListener("pointercancel", s4, { signal: d2.signal }), e4.addEventListener("lostpointercapture", s4, { signal: d2.signal });
            }
            document.addEventListener("keydown", (e4) => {
              if (e4.target instanceof HTMLElement && e4.target.closest("dialog")) return;
              let t4 = _s[e4.code];
              if (t4) e4.preventDefault(), e4.repeat || C2(`keyboard:${e4.code}`, t4);
            }, { signal: d2.signal }), document.addEventListener("keyup", (e4) => {
              if (_s[e4.code]) e4.preventDefault(), C2(`keyboard:${e4.code}`);
            }, { signal: d2.signal }), v2(), (y2 = e3.startApp(t3.id, (e4) => {
              if (!f2) switch (e4.type) {
                case "ready":
                  if (A2) bs(t3.title);
                  A2 = false, v2();
                  break;
                case "suspended":
                  m2 = e4.suspended, h2.clear(), v2();
                  break;
                case "warning":
                  clearTimeout(b2), o3.textContent = e4.message, o3.hidden = false, b2 = setTimeout(() => {
                    o3.hidden = true;
                  }, 5e3);
                  break;
                case "stopped":
                  I2(void 0, e4.failed);
                  break;
                case "error":
                  I2(e4.cause ?? Error(e4.message));
              }
            })).then((e4) => {
              g2 = e4, v2();
            }).catch(I2);
          }))(t2, s2, c2)) window.alert((0, V.t)("restartRequired"));
        } catch (t3) {
          n2 = true;
          let s3 = xs.Gf ?? t3, a3 = xs.Gf !== void 0;
          r3 = a3 || (0, xs.Wf)(s3);
          let o3 = () => {
            window.alert(e2 ? (0, V.t)("restartRequired") : String(s3));
            if (r3 && !e2) window.location.reload();
          };
          i.g() ? function(e3 = {}) {
            let t4 = H.document, s4 = t4?.head || t4?.body;
            if (!s4) {
              Ke && i.Sa.error("[showReportDialog] Global document not defined");
              return;
            }
            let n3 = (0, i.Rr)(), r4 = (0, i.Lr)()?.getDsn();
            if (!r4) {
              Ke && i.Sa.error("[showReportDialog] DSN not configured");
              return;
            }
            let a4 = { ...e3, user: { ...n3.getUser(), ...e3.user }, eventId: e3.eventId || (0, i.v)() }, { onLoad: o4, onClose: c3, onError: u3 } = a4;
            if (!a4.eventId) {
              Ke && i.Sa.error("[showReportDialog] No event ID"), u3?.(Error("No event ID to show the report dialog for"));
              return;
            }
            let p2 = H.document.createElement("script");
            p2.async = true, p2.crossOrigin = "anonymous";
            try {
              p2.src = function(e4) {
                return (0, i.wa)("trustedTypesPolicy", Wt).createScriptURL(e4);
              }(l(r4, a4));
            } catch (e4) {
              Ke && i.Sa.error("[showReportDialog] Script URL was blocked", e4), u3?.(Error("Failed to load the report dialog script"));
              return;
            }
            if (o4) p2.onload = o4;
            if (u3) p2.onerror = () => {
              u3(Error("Failed to load the report dialog script"));
            };
            if (c3) {
              let e4 = (t5) => {
                if (t5.data === "__sentry_reportdialog_closed__") try {
                  c3();
                } finally {
                  H.removeEventListener("message", e4);
                }
              };
              H.addEventListener("message", e4), p2.addEventListener("error", () => {
                H.removeEventListener("message", e4);
              });
            }
            s4.appendChild(p2);
          }({ eventId: i.u(s3, { mechanism: { type: "wie", handled: !r3 }, captureContext: { tags: { error_kind: a3 ? "panic" : r3 ? "trap" : "handled" } } }), lang: (0, V.JK)(), onError: o3, ...e2 ? { subtitle: (0, V.t)("restartRequired") } : r3 ? { subtitle: (0, V.t)("emulatorStopped"), onClose: () => window.location.reload() } : {} }) : o3();
        } finally {
          i.x("emulated_app", null), i.Rr().setFingerprint([]);
          if (e2 && n2) {
            let e3 = document.getElementById("player-warning");
            e3.textContent = (0, V.t)("restartRequired"), e3.setAttribute("role", "alert"), e3.hidden = false, o2.querySelectorAll("button").forEach((e4) => {
              e4.disabled = true;
            });
          } else if (!r3) o2.hidden = true, a2.hidden = false, u2 || bs();
        }
      }, c2);
      try {
        let t3 = e2 ? await (0, n.lA)("initialize_advertising") : "sponsor";
        if (t3 === "sponsor") document.querySelector(".adsbygoogle").remove(), document.querySelector(".library-sponsor").hidden = false;
        else {
          document.querySelector(".library-sponsor").remove();
          if (t3 === "adsense-test") document.querySelector(".adsbygoogle").dataset.adtest = "on";
        }
      } catch (e3) {
        i.u(e3), console.error("Advertising initialization failed", e3), document.querySelector(".library-ad").remove();
      }
    })().then(() => {
      try {
        sessionStorage.removeItem("wie:asset-reload");
      } catch {
      }
    }).catch((e2) => {
      if (e2 instanceof Error && (e2.name === "ChunkLoadError" || e2 instanceof WebAssembly.CompileError)) try {
        if (!sessionStorage.getItem("wie:asset-reload")) {
          sessionStorage.setItem("wie:asset-reload", "1"), window.location.reload();
          return;
        }
      } catch {
      }
      i.u(e2), window.alert((0, n.Kw)() ? (0, V.t)("restartRequired") : (0, V.t)("libraryOpenFailed", { error: String(e2) })), console.error((0, V.t)("libraryOpenFailed", { error: String(e2) }), e2);
    });
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Fs) : Fs();
}, 906(e, t, s) {
  s.d(t, { Y$: () => bp, PK: () => fp, Kk: () => lp, B1: () => yp });
  var n = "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AGMbIgKgIgUgAyABIAChoCAAIAIgBaGgoKAgAqEiACAARAAAAAAAAAAAYRsFIAALRAAAAAAAABAAogsMAQsgB78iASAAoiABoAshAgsgDUEQaiQAIAILTgIBfwF+An9BACAAQjSIp0H/D3EiAUH/B0kNABpBAiABQbMISw0AGkEAQgFBswggAWuthiICQgF9IACDQgBSDQAaQQJBASAAIAKDUBsLC/UGAgd/CH4jAEEQayIEJAAgACkDuAYiCFAEQAJ/IAAoAiwiAUH//wNNBEAgACgCNAwBCyABQYCABGsiAiAAKAI0IgMgAiADSxsLIQMgACgCJCECIAAoAiAhBSAAQQA2AnggBSACayEGIAACfyABIANNBEAgAEEBNgJ4IAAoAigMAQsgAiADags2AiACQCAAIARBCGogBBATRQRAQn8hCCAAQn83A7gGIABBJDYCfCAAKAIsIQcMAQsgACgCICAAKAIkIgFrIQUCQCAEKQMAQgBSDQADQCAEKQMIIQggAEEANgJ4IAACfyAANQIsIAhXBEAgAEEBNgJ4IAAoAigMAQsgASAIp2oLNgIgIAAgBEEIaiAEEBNFDQEgACgCICAAKAIkIgFrIQUgBCkDAFANAAsLIABBADYCeAJ/IAAoAiwiByAFTQRAIABBATYCeCAAKAIoIgMMAQsgACgCKCEDIAAoAiQgBWoLIgJBBmoiASADSwRAIABBATYCeCACIQELAkAgASADTwRAIABBATYCeAwBCyAAIAFBAWoiAjYCICABMQAAIQkgAiEBCwJAIAEgA08EQCAAQQE2AngMAQsgACABQQFqIgI2AiAgATEAAEIIhiAJhCEJIAIhAQsCQCABIANPBEAgAEEBNgJ4DAELIAAgAUEBaiICNgIgIAExAABCEIYhCiACIQELAkAgASADTwRAIABBATYCeAwBCyAAIAFBAWoiAjYCICABMQAAQhiGIQsgAiEBCwJAIAEgA08EQCAAQQE2AngMAQsgACABQQFqIgI2AiAgATEAAEIghiEMIAIhAQsCQCABIANPBEAgAEEBNgJ4DAELIAAgAUEBaiICNgIgIAExAABCKIYhDSACIQELAkAgASADTwRAIABBATYCeAwBCyAAIAFBAWoiAjYCICABMQAAQjCGIQ4gAiEBC0J/IQggASADSQR+IAAgAUEBajYCICABMQAAQjiGBUIACyAJIAp8IAt8IAx8IA18IA58fCIJQn9RBEAgAEJ/NwO4BiAAQSQ2AnwMAQsgACAFrTcDUCAAIAk3A7gGIAQpAwghCCAAIAk3A2AgACAINwNYIAkhCAsgAEEANgJ4IAACfyAGIAdPBEAgAEEBNgJ4IAAoAigMAQsgACgCJCAGags2AiALIARBEGokACAIQgAgCEJ/UhsLnxMBHn8CQAJAIAAoAngNAEHMigEoAgAiA0EIdCEeIANBFnZB/AdxQZwDc0GQiAFqIR8gACgCICEDIAAoAighBQNAIAUgAyIETQRADAMLIAAgBEEBaiIDNgIgIAQtAABBzwBHDQAgACgCLCIRIAMgACgCJCIOayIPQRlrSQ0BIAMgBU8EQAwDCyAAIARBAmoiAzYCIAJAIAQtAAFB5wBHDQAgAyAFTwRADAQLIAAgBEEDaiIDNgIgIAQtAAJB5wBHDQAgAyAFTwRADAQLIAAgBEEEaiIDNgIgIAQtAANB0wBHDQACfyADIAVJIgZFBEAgAEEBNgJ4QQEMAQsgACAEQQVqIgM2AiAgBC0ABEULIQgCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIRAMAQsgACADQQFqIgQ2AiAgAy0AACEQIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIQsMAQsgACADQQFqIgQ2AiAgAy0AACELIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIRIMAQsgACADQQFqIgQ2AiAgAy0AACESIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIRMMAQsgACADQQFqIgQ2AiAgAy0AACETIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIQwMAQsgACADQQFqIgQ2AiAgAy0AACEMIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIRQMAQsgACADQQFqIgQ2AiAgAy0AACEUIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIRUMAQsgACADQQFqIgQ2AiAgAy0AACEVIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIRYMAQsgACADQQFqIgQ2AiAgAy0AACEWIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIRcMAQsgACADQQFqIgQ2AiAgAy0AACEXIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIRgMAQsgACADQQFqIgQ2AiAgAy0AACEYIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIRkMAQsgACADQQFqIgQ2AiAgAy0AACEZIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIRoMAQsgACADQQFqIgQ2AiAgAy0AACEaIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIRsMAQsgACADQQFqIgQ2AiAgAy0AACEbIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIRwMAQsgACADQQFqIgQ2AiAgAy0AACEcIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIR0MAQsgACADQQFqIgQ2AiAgAy0AACEdIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIQcMAQsgACADQQFqIgQ2AiAgAy0AACEHIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIQkMAQsgACADQQFqIgQ2AiAgAy0AACEJIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBkEAIQoMAQsgACADQQFqIgQ2AiAgAy0AACEKIAQhAwsCQCADIAVPBEAgAEEBNgJ4QQAhBgwBCyAAIANBAWoiBDYCICAKIAMtAABBCHRyIQogBCEDCwJAIAMgBU8EQCAAQQE2AnhBACEGDAELIAAgA0EBaiIENgIgIAogAy0AAEEQdHIhCiAEIQMLAkAgAyAFSQRAIAAgA0EBaiIENgIgIAQgBUkNAQsMBAsgAy0AACEgIAAgA0ECaiIENgIgIAZFDQIgCEUNACADLQABIg0gHygCACAecyIDQRZ2QfwHcUGcA3MoApCIASADQQh0cyIDQRZ2QfwHcUHMAnMoApCIASADQQh0cyIDQRZ2QfwHcSgCkIgBIANBCHRzIgNBGHYgEHNBAnQoApCIASADQQh0cyIDQRh2IAtzQQJ0KAKQiAEgA0EIdHMiA0EYdiASc0ECdCgCkIgBIANBCHRzIgNBGHYgE3NBAnQoApCIASADQQh0cyIDQRh2IAxzQQJ0KAKQiAEgA0EIdHMiA0EYdiAUc0ECdCgCkIgBIANBCHRzIgNBGHYgFXNBAnQoApCIASADQQh0cyIDQRh2IBZzQQJ0KAKQiAEgA0EIdHMiA0EYdiAXc0ECdCgCkIgBIANBCHRzIgNBGHYgGHNBAnQoApCIASADQQh0cyIDQRh2IBlzQQJ0KAKQiAEgA0EIdHMiA0EYdiAac0ECdCgCkIgBIANBCHRzIgNBGHYgG3NBAnQoApCIASADQQh0cyIDQRh2IBxzQQJ0KAKQiAEgA0EIdHMiA0EYdiAdc0ECdCgCkIgBIANBCHRzIgNBGHYgB3NBAnQoApCIASADQQh0cyIDQRh2IAlzQQJ0KAKQiAEgA0EIdHMiA0EWdkH8B3EoApCIASADQQh0cyIDQRZ2QfwHcSgCkIgBIANBCHRzIgNBFnZB/AdxKAKQiAEgA0EIdHMiA0EWdkH8B3EoApCIASADQQh0cyIDQRh2c0ECdCgCkIgBIANBCHRzIQdBACEIQQAhDCAEIQZBACELAkAgDUUNAANAIAghCQJAIAUgBk0EQEEBIQwgAEEBNgJ4QQAhAwwBCyAAIAZBAWoiBDYCICAGLQAAIQMgBCEGCyADIAdBGHZzQQJ0KAKQiAEgB0EIdHMhByADIAlqIQggC0EBaiILIA1HDQALAkAgCEUNACAMRQ0AQQAPCyAIRQ0AIANBAWtBACAJa0cEQCAIQQFxIQ0gCEF+cSEIQQAhAwNAAkAgBCAFTwRAIABBATYCeEEAIQYMAQsgACAEQQFqIgk2AiAgBC0AACEGIAkhBAsgBiAHQRh2c0ECdCgCkIgBIAdBCHRzIQcCQCAEIAVPBEAgAEEBNgJ4QQAhBgwBCyAAIARBAWoiCTYCICAELQAAIQYgCSEECyAGIAdBGHZzQQJ0KAKQiAEgB0EIdHMhByADQQJqIgMgCEcNAAsgDUUNAQsCfyAEIAVPBEAgAEEBNgJ4QQAMAQsgACAEQQFqNgIgIAQtAAALIAdBGHZzQQJ0KAKQiAEgB0EIdHMhBwsgByAKICBBGHRyRw0AIAEgACgCICAOa603AwAgAiAQQQJ2QQFxrTcDACAAQQA2AngCQCARIA9BAWsiAU0EQCAAQQE2AngMAQsgASAOaiEFCyAAIAU2AiBBAQ8LIABBADYCeCAPIBFJBEAgACAOIA9qIgM2AiAMAQsLIAAgBTYCICAAQQE2AngLQQAPCyAAQQE2AnhBAAvqCwIKfwd+IAAoAiAhAiAALQCdCwRAIAAgAiAAKAIka0EEa603AzgLAkAgACgCKCIDIAJNBEAgAEEBNgJ4IAIhAQwBCyAAIAJBAWoiATYCICACLQAARQ0AIABBHzYCfEEADwsCQCABIANPBEAgAEEBNgJ4DAELIAAgAUEBaiICNgIgIAEtAAAhBCACIQELIAAgBDoAmwsCQCABIANPBEAgAEEBNgJ4DAELIAAgAUEBaiICNgIgIAExAAAhCyACIQELAkAgASADTwRAIABBATYCeAwBCyAAIAFBAWoiAjYCICABMQAAQgiGIAuEIQsgAiEBCwJAIAEgA08EQCAAQQE2AngMAQsgACABQQFqIgI2AiAgATEAAEIQhiEMIAIhAQsCQCABIANPBEAgAEEBNgJ4DAELIAAgAUEBaiICNgIgIAExAABCGIYhDSACIQELAkAgASADTwRAIABBATYCeAwBCyAAIAFBAWoiAjYCICABMQAAQiCGIQ4gAiEBCwJAIAEgA08EQCAAQQE2AngMAQsgACABQQFqIgI2AiAgATEAAEIohiEPIAIhAQsCQCABIANPBEAgAEEBNgJ4DAELIAAgAUEBaiICNgIgIAExAABCMIYhECACIQELAkAgASADTwRAIABBATYCeAwBCyAAIAFBAWoiAjYCICABMQAAQjiGIREgAiEBCyALIAx8IA18IA58IA98IBB8IBF8IgtCgICAgICAgAJaBEAgAEEnNgJ8QQAPCwJAIAEgA08EQCAAQQE2AngMAQsgACABQQFqIgE2AiALAkAgASADTwRAIABBATYCeAwBCyAAIAFBAWoiATYCIAsCQCABIANPBEAgAEEBNgJ4DAELIAAgAUEBaiIBNgIgCwJAIAEgA08EQCAAQQE2AngMAQsgACABQQFqIgE2AiALAkAgASADTwRAIABBATYCeEEAIQQMAQsgACABQQFqIgI2AiAgAS0AACEEIAIhAQsCQCABIANPBEAgAEEBNgJ4DAELIAAgAUEBaiICNgIgIAEtAABBCHQgBHIhBCACIQELAkAgASADTwRAIABBATYCeAwBCyAAIAFBAWoiAjYCICABLQAAQRB0IARyIQQgAiEBCwJAIAEgA08EQCAAQQE2AngMAQsgACABQQFqIgI2AiAgAS0AAEEYdCAEciEEIAIhAQsgACAErTcDkAkCQCABIANPBEAgAEEBNgJ4DAELIAAgAUEBaiIBNgIgCwJAIAEgA08EQCAAQQE2AngMAQsgACABQQFqIgE2AiALAkAgASADTwRAIABBATYCeAwBCyAAIAFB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IAAgACgCrAsiAyABdjYCrAsgAiABayECIANBfyABdEF/c3EhAwwBC0G/C0GKDUHxCRAFAAsgACACNgKwCwsgAw8LQfoMQdMMQZ0IEAUAC2EBA38CQCABQfn///8Ha0GIgICAeEkNACABQQdqQfj///8HcSEBIAAoAmgiAwRAIAAoAnQiBCABSA0BIAQgAWsiASAAKAJwSA0BIAAgATYCdCABIANqDwsgARAJIQILIAILnwEBAX8gAEEATgR/IABB//8ATQRAIABBD00EQCAALADQYA8LIABB/wNNBEAgAEEFdiwA0GBBBWoPCyAAQQp2LADQYEEKag8LIABB////B00EQCAAQf//H00EQCAAQQ92LADQYEEPag8LIABBFHYsANBgQRRqDwsgAEH/////AU0EQCAAQRl2LADQYEEZag8LIABBHnYsANBgQR5qBUEACwsXACAAKAIAIgAgASgCACIBSyAAIAFJawsqAQF8IABB////AHG4IgGaIAEgAEEASBu2uyAAQRV2Qf8HcUGUBmsQB7YLFwAgAC8BACIAIAEvAQAiAUsgACABSWsL7w4DC38CfAF9AkAgACABQQJ0agJ/AkAgAkEBdCILQfz///8HayINQYiAgIB4TwRAIAtBBGpB+P///wdxIgUgACgCCGohCCAAKAJoIgkEQCAAKAJ0IgMgBWshCiAAKAJwIQQgAyAFSCIMDQIgBCAKSg0CIAAgBCAFaiIDNgJwIAQgCWoMAwsgACABQQJ0aiAFEAkiBzYC5AggACAFIAhqNgIIIAUQCSEGDAMLIAAgAUECdGpBADYC5AgMAgsgBCEDQQALIgc2AuQIIAAgBSAIajYCCCAMDQAgAyAKSg0AIAAgAyAFajYCcCADIAlqIQYLIAAgAUECdGoiCCAGNgLsCEEAIQUCQCACQfz///8Ha0GIgICAeEkNACAAIAJBBGpB+P///wdxIgMgACgCCGo2AgggACgCaCIJBEAgACgCdCIKIANIDQEgACgCcCIEIAogA2tKDQEgACADIARqNgJwIAQgCWohBQwBCyADEAkhBQsgCCAFNgL0CAJAAkACQCAHRQ0AIAZFDQAgBUUNACACQQJ1IghBAEoEQCACuCEOQQAhA0EAIQQDQCAHIANBAnQiCWogBEECdLhEGC1EVPshCUCiIA6jIg8QIrY4AgAgByADQQFyIgpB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BAoJCgoICQUGBwsgAiACKAIAIgFBBGo2AgAgACABKAIANgIADwsgAiACKAIAIgFBBGo2AgAgACABMgEANwMADwsgAiACKAIAIgFBBGo2AgAgACABMwEANwMADwsgAiACKAIAIgFBBGo2AgAgACABMAAANwMADwsgAiACKAIAIgFBBGo2AgAgACABMQAANwMADwsgAiACKAIAQQdqQXhxIgFBCGo2AgAgACABKwMAOQMADwsgACACED4LDwsgAiACKAIAIgFBBGo2AgAgACABNAIANwMADwsgAiACKAIAIgFBBGo2AgAgACABNQIANwMADwsgAiACKAIAQQdqQXhxIgFBCGo2AgAgACABKQMANwMAC4oBAgJ/AX4gAEKAgICAEFoEQANAIAFBAWsiASAAIgQgAEIKgCIAQvYBfnynQTByOgAAIARC/////58BVg0ACwsgAKchAiAAQgpaBEADQCABQQFrIgEgAiIDIAJBCm4iAkH2AWxqQTByOgAAIANB4wBLDQALCyACBEAgAUEBayIBIAJBMHI6AAALIAEL0AMCBH8BfiMAQYACayIGJAACQCACIANMDQAgBEGAwARxDQACQCACIANrIgNBgAIgA0GAAkkiBBsiCEUNACAGIAE6AAAgBiAIaiICQQFrIAE6AAAgCEEDSQ0AIAYgAToAAiAGIAE6AAEgAkEDayABOgAAIAJBAmsgAToAACAIQQdJDQAgBiABOgADIAJBBGsgAToAACAIQQlJDQAgBkEAIAZrQQNxIgJqIgcgAUH/AXFBgYKECGwiBTYCACAHIAggAmtBfHEiAWoiAkEEayAFNgIAIAFBCUkNACAHIAU2AgggByAFNgIEIAJBCGsgBTYCACACQQxrIAU2AgAgAUEZSQ0AIAcgBTYCGCAHIAU2AhQgByAFNgIQIAcgBTYCDCACQRBrIAU2AgAgAkEUayAFNgIAIAJBGGsgBTYCACACQRxrIAU2AgAgASAHQQRxQRhyIgFrIgJBIEkNACAFrUKBgICAEH4hCSABIAdqIQEDQCABIAk3AxggASAJNwMQIAEgCTcDCCABIAk3AwAgAUEgaiEBIAJBIGsiAkEfSw0ACwsgBEUEQANAIAAgBkGAAhA4IANBgAJrIgNB/wFLDQALCyAAIAYgAxA4CyAGQYACaiQAC7wXAxF/AXwDfiMAQbAEayIMJAAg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IAH8AiIGQcDsAGotAAAgDXI6AAAgASAGt6FEAAAAAAAAMECiIQECQCAHQQFqIgcgDEGQBGprQQFHDQAgAUQAAAAAAAAAAGEgCHENACAFQS46AAEgBUECaiEHCyABRAAAAAAAAAAAYg0AC0F/IQogA0H7////ByAPIBAgC2siCGprSg0AIABBICACIANBAmogByAMQZAEaiIGayINIA1BAmsgA0gbIA0gAxsiBSAIIA9BAnIiA2pqIgcgBBA8IAAgCSADEDggAEEwIAIgByAEQYCABHMQPCAAIAYgDRA4IABBMCAFIA1rQQBBABA8IAAgCyAIEDggAEEgIAIgByAEQYDAAHMQPCACIAcgAiAHShshCgsgDEGwBGokACAKC7IFAgZ+A38gASABKAIAQQdqQXhxIgFBEGo2AgAgACABKQMAIQIgASkDCCEGIwBBIGsiACQAIAZC////////P4MhAwJ+IAZCMIhC//8BgyIEpyIIQYH4AGtB/Q9NBEAgA0IEhiACQjyIhCEDIAhBgPgAa60hBAJAIAJC//////////8PgyICQoGAgICAgICACFoEQCADQgF8IQMMAQsgAkKAgICAgICAgAhSDQAgA0IBgyADfCEDC0IAIAMgA0L/////////B1YiARshAiABrSAEfAwBCwJAIAIgA4RQDQAgBEL//wFSDQAgA0IEhiACQjyIhEKAgICAgICABIQhAkL/DwwBCyAIQf6HAUsEQEIAIQJC/w8MAQtBgPgAQYH4ACAEUCIJGyIKIAhrIgFB8ABKBEBCACECQgAMAQsgAyADQoCAgICAgMAAhCAJGyEDQQAhCSAIIApHBEAgAiEEIAMhBQJAQYABIAFrIghBwABxBEAgAiAIQUBqrYYhBUIAIQQMAQsgCEUNACAFIAitIgeGIARBwAAgCGutiIQhBSAEIAeGIQQLIAAgBDcDECAAIAU3AxggACkDECAAKQMYhEIAUiEJCwJAIAFBwABxBEAgAyABQUBqrYghAkIAIQMMAQsgAUUNACADQcAAIAFrrYYgAiABrSIEiIQhAiADIASIIQMLIAAgAjcDACAAIAM3AwggACkDCEIEhiAAKQMAIgNCPIiEIQICQCAJrSADQv//////////D4OEIgNCgYCAgICAgIAIWgRAIAJCAXwhAgwBCyADQoCAgICAgICACFINACACQgGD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bHVkZV9pbl9zb3J0AGNvZGVib29rX2RlY29kZV9zdGFydABuZXh0X3NlZ21lbnQAZi0+YWxsb2MuYWxsb2NfYnVmZmVyX2xlbmd0aF9pbl9ieXRlcyA9PSBmLT50ZW1wX29mZnNldABjb2RlYm9va19kZWNvZGVfZGVpbnRlcmxlYXZlX3JlcGVhdABnZXRfYml0cwBmLT50ZW1wX29mZnNldCA9PSBmLT5hbGxvYy5hbGxvY19idWZmZXJfbGVuZ3RoX2luX2J5dGVzAGsgPT0gYy0+c29ydGVkX2VudHJpZXMAIWMtPnNwYXJzZSB8fCB6IDwgYy0+c29ydGVkX2VudHJpZXMAY29tcHV0ZV9jb2Rld29yZHMAc3RhcnRfZGVjb2RlcgBpbWRjdF9zdGVwM19pdGVyMF9sb29wAG5hbgBjb21wdXRlX3NvcnRlZF9odWZmbWFuAGYtPnZhbGlkX2JpdHMgPj0gbgB2b3JiaXNfZGVjb2RlX2luaXRpYWwAaW5mACFjLT5zcGFyc2UAYy0+c29ydGVkX2NvZGV3b3Jkc1t4XSA9PSBjb2RlAC9ob21lL3J1bm5lci93b3JrL3N0Yi12b3JiaXMvc3RiLXZvcmJpcy93YXNtL3N0Yl92b3JiaXMuYwBOQU4ASU5GAGxlbiAhPSBOT19DT0RFAHogPCAzMgBsZW5ba10gPCAzMgBmLT5ieXRlc19pbl9zZWcgPiAwAGMtPnNvcnRlZF9lbnRyaWVzID09IDAAZi0+Ynl0ZXNfaW5fc2VnID09IDAAYXZhaWxhYmxlW3ldID09IDAAKG4gJiAzKSA9PSAwAC4AKG51bGwpAEFzc2VydGlvbiBmYWlsZWQ6ICVzICglczogJXM6ICVkKQoAAAAA/oIrZUcVZ0AAAAAAAAA4QwAA+v5CLna/OjuevJr3DL29/f/////fPzxUVVVVVcU/kSsXz1VVpT8X0KRnERGBPwAAAAAAAMhC7zn6/kIu5j8kxIL/vb/OP7X0DNcIa6w/zFBG0quygz+EOk6b4NdVPwBBhg8LwhDwP26/iBpPO5s8NTP7qT327z9d3NicE2BxvGGAdz6a7O8/0WaHEHpekLyFf27oFePvPxP2ZzVS0ow8dIUV07DZ7z/6jvkjgM6LvN723Slr0O8/YcjmYU73YDzIm3UYRcfvP5nTM1vko5A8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", i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", vu, Iu, Cu, ku, wu, r = { env: { emscripten_notify_memory_growth: () => {
  } }, wasi_snapshot_preview1: { fd_close: () => 0, fd_write: () => 0, fd_seek: () => 0 } }, a = class e2 {
    static module;
    static exports;
    static ready = (async () => {
      try {
        let t2 = "function" == typeof globalThis.atob ? atob(n) : function(e3) {
          if ((e3 = e3.replaceAll(/[\t\n\f\r ]/g, "")).length % 4 == 1) throw Error("Invalid base64 string");
          let t3 = "", s3 = 0, n2 = 0;
          for (let r2 of e3) {
            if (r2 === "=") break;
            let e4 = i.indexOf(r2);
            if (e4 === -1) throw Error("Invalid base64 character");
            s3 = s3 << 6 | e4, n2 += 6, n2 >= 8 && (n2 -= 8, t3 += String.fromCharCode(s3 >> n2 & 255));
          }
          return t3;
        }(n), s2 = Uint8Array.from(t2, (e3) => e3.charCodeAt(0));
        e2.module = await WebAssembly.compile(s2), e2.exports = e2.createInstance();
      } catch (e3) {
        throw Error(`Failed to initialize the Vorbis decoder: ${e3 instanceof Error ? e3.message : String(e3)}`, { cause: e3 });
      }
    })();
    static decode(t2) {
      let s2 = e2.exports;
      if (s2 === void 0) throw Error("Vorbis decoder not ready");
      let n2 = t2 instanceof Uint8Array ? t2 : new Uint8Array(t2), i2 = s2.memory, r2 = s2.malloc(n2.byteLength);
      if (r2 === 0) throw Error("Failed to allocate WASM memory for Vorbis input");
      let a2 = false;
      try {
        new Uint8Array(i2.buffer, r2, n2.byteLength).set(n2);
        let t3 = 0;
        try {
          t3 = s2.vorbis_decode(r2, n2.byteLength);
        } catch (t4) {
          throw t4 instanceof WebAssembly.RuntimeError ? (a2 = true, e2.resetInstance(), Error("The Vorbis decoder crashed", { cause: t4 })) : t4;
        }
        if (t3 === 0) throw Error("Failed to decode Ogg Vorbis stream");
        try {
          let e3 = new DataView(i2.buffer), s3 = e3.getInt32(t3 + 0, true), n3 = e3.getInt32(t3 + 4, true), r3 = e3.getInt32(t3 + 8, true);
          if (s3 <= 0 || r3 <= 0 || n3 <= 0) throw Error("Invalid Vorbis decoder result");
          if (s3 > 2) throw Error(`Channel count of ${s3} is not supported`);
          let a3 = new Float32Array(i2.buffer, t3 + 12, s3 * r3), o2 = Array(s3);
          for (let e4 = 0; e4 < s3; e4++) {
            let t4 = new Float32Array(r3);
            for (let n4 = 0; n4 < r3; n4++) t4[n4] = a3[n4 * s3 + e4];
            o2[e4] = t4;
          }
          return { sampleRate: n3, channels: o2 };
        } finally {
          if (!a2) try {
            s2.vorbis_free(t3);
          } catch {
            a2 = true, e2.resetInstance();
          }
        }
      } finally {
        if (!a2) try {
          s2.free(r2);
        } catch {
          e2.resetInstance();
        }
      }
    }
    static createInstance() {
      let t2 = e2.module;
      if (t2 === void 0) throw Error("Vorbis decoder module is not initialized");
      let s2 = new WebAssembly.Instance(t2, r).exports;
      return s2._initialize?.(), s2;
    }
    static resetInstance() {
      try {
        e2.exports = e2.createInstance();
      } catch {
        e2.exports = void 0;
      }
    }
  };
  function o(e2, t2, s2 = 0) {
    let n2 = 0;
    for (let i2 = 0; i2 < t2; i2++) n2 = n2 << 8 | e2[s2 + i2];
    return n2 >>> 0;
  }
  function l(e2, t2) {
    let s2 = c(e2, t2, e2.currentIndex);
    return e2.currentIndex += t2, s2;
  }
  function c(e2, t2, s2 = 0) {
    let n2 = 0;
    for (let i2 = 0; i2 < t2; i2++) n2 |= e2[s2 + i2] << i2 * 8;
    return n2 >>> 0;
  }
  function u(e2, t2, s2) {
    for (let n2 = 0; n2 < s2; n2++) e2[e2.currentIndex++] = t2 >> n2 * 8 & 255;
  }
  function p(e2, t2) {
    e2[e2.currentIndex++] = t2 & 255, e2[e2.currentIndex++] = t2 >> 8;
  }
  function d(e2, t2) {
    u(e2, t2, 4);
  }
  function h(e2, t2) {
    let s2 = BigInt(t2);
    for (let t3 = 0n; t3 < 8n; t3++) e2[e2.currentIndex++] = Number(s2 >> t3 * 8n & 255n);
  }
  function g(e2, t2) {
    let s2 = t2 << 8 | e2;
    return s2 > 32767 ? s2 - 65536 : s2;
  }
  var A = class extends Uint8Array {
    currentIndex = 0;
    slice(e2, t2) {
      let s2 = super.slice(e2, t2);
      return s2.currentIndex = 0, s2;
    }
    subarray(e2, t2) {
      return super.subarray(e2, t2);
    }
  };
  function m(e2, t2 = e2.length, s2 = 0) {
    let n2 = "";
    for (let i2 = 0; i2 < t2; i2++) {
      let t3 = e2[s2 + i2];
      if (t3 === 0) return n2;
      n2 += String.fromCharCode(t3);
    }
    return n2;
  }
  function f(e2, t2) {
    let s2 = e2.currentIndex;
    return e2.currentIndex += t2, m(e2, t2, s2);
  }
  function y(e2, t2 = false) {
    let s2 = e2.length;
    if (t2) s2++;
    let n2 = new A(s2);
    return b(n2, e2), n2;
  }
  function b(e2, t2, s2 = 0) {
    if (s2 > 0 && t2.length > s2) t2 = t2.slice(0, s2);
    for (let s3 = 0; s3 < t2.length; s3++) {
      let n2 = t2.charCodeAt(s3);
      e2[e2.currentIndex++] = n2 > 255 ? 63 : n2;
    }
    if (s2 > t2.length) for (let n2 = 0; n2 < s2 - t2.length; n2++) e2[e2.currentIndex++] = 0;
    return e2;
  }
  function v(e2) {
    let t2 = 0;
    while (e2.currentIndex < e2.length) {
      let s2 = e2[e2.currentIndex++];
      t2 = t2 << 7 | s2 & 127;
      if (s2 >> 7 != 1) break;
    }
    return t2;
  }
  function I(e2) {
    let t2 = "";
    for (let s2 = 0; s2 < e2.length; s2++) {
      let n2 = e2[s2].toString(16).padStart(2, "0").toUpperCase();
      t2 += n2;
      if (s2 < e2.length - 1) t2 += " ";
    }
    return t2;
  }
  let C = { warn: "color: orange;", unrecognized: "color: red;", info: "color: aqua;", recognized: "color: lime", value: "color: yellow; background-color: black;" }, k = null;
  function w(e2) {
    switch (e2) {
      case "alaw":
        return "s16le";
      case "s32le":
      case "f64le":
        return "f32le";
      default:
        return e2;
    }
  }
  function E(e2) {
    for (let t2 = 0; t2 < e2.length; t2++) if (!Number.isFinite(e2[t2])) e2[t2] = 0;
  }
  function B(e2, t2, s2 = 1) {
    let n2 = k[t2], i2 = Math.floor(e2.length / (n2 * s2)), r2 = i2 * s2;
    if (n2 !== 3 && e2.byteOffset % n2 !== 0) e2 = new Uint8Array(e2);
    let { buffer: a2, byteOffset: o2 } = e2, l2 = Array();
    for (let n3 = 0; n3 < s2; n3++) {
      let c2 = new Float32Array(i2);
      l2.push(c2);
      switch (t2) {
        case "u8":
          for (let t3 = 0, r3 = n3; t3 < i2; t3++, r3 += s2) c2[t3] = (e2[r3] - 128) / 128;
          break;
        case "s16le": {
          let e3 = new Int16Array(a2, o2, r2);
          for (let t3 = 0, r3 = n3; t3 < i2; t3++, r3 += s2) c2[t3] = e3[r3] / 32768;
          break;
        }
        case "s24le":
          for (let t3 = 0, r3 = n3 * 3; t3 < i2; t3++, r3 += s2 * 3) c2[t3] = (e2[r3] << 8 | e2[r3 + 1] << 16 | e2[r3 + 2] << 24) / 2147483648;
          break;
        case "s32le": {
          let e3 = new Int32Array(a2, o2, r2);
          for (let t3 = 0, r3 = n3; t3 < i2; t3++, r3 += s2) c2[t3] = e3[r3] / 2147483648;
          break;
        }
        case "f32le":
        case "f64le": {
          let e3 = t2 === "f32le" ? new Float32Array(a2, o2, r2) : new Float64Array(a2, o2, r2);
          for (let t3 = 0, r3 = n3; t3 < i2; t3++, r3 += s2) c2[t3] = e3[r3];
          E(c2);
          break;
        }
        case "alaw":
          for (let t3 = 0, r3 = n3; t3 < i2; t3++, r3 += s2) {
            let s3 = (e2[r3] ^ 85) & 127, n4 = s3 >> 4, i3 = ((s3 & 15) << 4) + 8;
            if (n4 > 0) i3 = i3 + 256 << n4 - 1;
            c2[t3] = (e2[r3] > 127 ? i3 : -i3) / 32768;
          }
      }
    }
    return l2;
  }
  function S(e2, t2, s2 = new Uint8Array(e2.length * e2[0].length * k[t2]), n2 = 1) {
    let i2 = e2.length * k[t2];
    if (t2 === "u8") s2.fill(128);
    for (let [r2, a2] of e2.entries()) {
      let o2 = a2.subarray(0, e2[0].length), l2 = r2 * k[t2];
      switch (t2) {
        case "u8": {
          let e3 = n2 * 128;
          for (let t3 = 0; t3 < o2.length; t3++, l2 += i2) {
            let n3 = (Math.floor(o2[t3] * e3 + 0.5) || 0) + 128;
            if (n3 > 255) n3 = 255;
            else if (n3 < 0) n3 = 0;
            s2[l2] = n3;
          }
          break;
        }
        case "s16le": {
          let e3 = n2 * 32768;
          for (let t3 = 0; t3 < o2.length; t3++, l2 += i2) {
            let n3 = Math.floor(o2[t3] * e3 + 0.5);
            if (n3 > 32767) n3 = 32767;
            else if (n3 < -32768) n3 = -32768;
            s2[l2] = n3, s2[l2 + 1] = n3 >> 8;
          }
          break;
        }
        case "s24le": {
          let e3 = n2 * 8388608;
          for (let t3 = 0; t3 < o2.length; t3++, l2 += i2) {
            let n3 = Math.floor(o2[t3] * e3 + 0.5);
            if (n3 > 8388607) n3 = 8388607;
            else if (n3 < -8388608) n3 = -8388608;
            s2[l2] = n3, s2[l2 + 1] = n3 >> 8, s2[l2 + 2] = n3 >> 16;
          }
          break;
        }
        case "f32le": {
          let e3 = new DataView(s2.buffer, s2.byteOffset, s2.length);
          for (let t3 = 0; t3 < o2.length; t3++, l2 += i2) {
            let s3 = o2[t3] * n2;
            e3.setFloat32(l2, Number.isFinite(s3) ? s3 : 0, true);
          }
          break;
        }
      }
    }
    return s2;
  }
  let _ = 30;
  function ee(e2) {
    let t2 = 27 + e2[26];
    if (!(m(e2, 4) !== "OggS" || e2[t2] !== 1 || m(e2, 6, t2 + 1) !== "vorbis" || t2 + _ > e2.length)) return { channels: e2[t2 + 11], sampleRate: c(e2, 4, t2 + 12) };
  }
  function x(e2) {
    let t2 = ee(e2), s2 = Array(), n2 = 0, i2 = 0;
    while (m(e2, 4, i2) === "OggS") {
      if (e2[i2 + 5] & 2 && i2 > n2) {
        s2.push(e2.subarray(n2, i2)), n2 = i2;
        let r3 = ee(e2.subarray(i2));
        if (r3?.channels !== t2?.channels || r3?.sampleRate !== t2?.sampleRate) return s2;
      }
      let r2 = e2.subarray(i2 + 27, i2 + 27 + e2[i2 + 26]);
      i2 += 27 + r2.length;
      for (let e3 of r2) i2 += e3;
    }
    return s2.push(e2.subarray(n2)), s2;
  }
  function te(e2) {
    let t2 = 0, s2 = 0, n2 = 0, i2 = 0, r2 = 0, a2 = 0, o2 = e2[27 + e2[26] + 28];
    while (m(e2, 4, a2) === "OggS") {
      let l2 = c(e2, 4, a2 + 6), u2 = e2.subarray(a2 + 27, a2 + 27 + e2[a2 + 26]);
      a2 += 27 + u2.length;
      let p2 = 0;
      for (let t3 of u2) {
        r2 ||= a2, a2 += t3;
        if (t3 !== 255) {
          if (e2[r2] % 2 == 0) {
            let t4 = 1 << ((e2[r2] & 2) > 0 ? o2 >> 4 : o2 & 15);
            if (i2 > 0) p2 += (i2 + t4) / 4;
            i2 = t4;
          }
          r2 = 0;
        }
      }
      if (p2 !== 0) t2 = s2 + Math.min(p2, l2 - n2 >>> 0), s2 += p2, n2 = l2;
    }
    return Math.min(t2, n2);
  }
  a.ready;
  let se = 65533;
  function ne(e2, t2 = true) {
    let s2 = e2.indexOf(0), n2 = e2.subarray(0, s2 === -1 ? void 0 : s2), { text: i2, valid: r2 } = function(e3) {
      let t3 = "", s3 = true, n3 = 0;
      while (n3 < e3.length) {
        let i3 = e3[n3++];
        if (i3 < 128) {
          t3 += String.fromCodePoint(i3);
          continue;
        }
        let r3, a2, o2 = 128, l2 = 191;
        if (i3 >= 194 && i3 <= 223) r3 = 1, a2 = i3 & 31;
        else if (i3 >= 224 && i3 <= 239) {
          r3 = 2, a2 = i3 & 15;
          if (i3 === 224) o2 = 160;
          else if (i3 === 237) l2 = 159;
        } else if (i3 >= 240 && i3 <= 244) {
          r3 = 3, a2 = i3 & 7;
          if (i3 === 240) o2 = 144;
          else if (i3 === 244) l2 = 143;
        } else r3 = 0, a2 = se, s3 = false;
        while (r3 > 0) {
          let t4 = e3[n3];
          if (!(t4 >= o2 && t4 <= l2)) {
            a2 = se, s3 = false;
            break;
          }
          a2 = a2 << 6 | t4 & 63, o2 = 128, l2 = 191, n3++, r3--;
        }
        t3 += String.fromCodePoint(a2);
      }
      return { text: t3, valid: s3 };
    }(n2);
    return r2 || !t2 ? i2 : m(n2);
  }
  function ie(e2, t2 = 1 / 0) {
    let s2 = e2.slice(0, t2), n2 = y(s2);
    if (ne(n2) === s2) return n2;
    let i2 = re(e2), r2 = Math.min(i2.length, t2);
    while ((i2[r2] & 192) == 128) r2--;
    return i2.subarray(0, r2);
  }
  function re(e2) {
    let t2 = Array();
    for (let s2 of e2) {
      let e3 = s2.codePointAt(0);
      if (e3 >= 55296 && e3 <= 57343) e3 = se;
      e3 < 128 ? t2.push(e3) : e3 < 2048 ? t2.push(192 | e3 >> 6, 128 | e3 & 63) : e3 < 65536 ? t2.push(224 | e3 >> 12, 128 | e3 >> 6 & 63, 128 | e3 & 63) : t2.push(240 | e3 >> 18, 128 | e3 >> 12 & 63, 128 | e3 >> 6 & 63, 128 | e3 & 63);
    }
    return new Uint8Array(t2);
  }
  function ae(e2, t2) {
    return { ...t2, ...e2 };
  }
  var Q = class e2 {
    header;
    size;
    data;
    headerSize;
    constructor(e3, t2, s2, n2 = 8) {
      this.header = e3, this.size = t2, this.data = s2, this.headerSize = n2;
    }
    static read(t2, s2 = false, n2 = true) {
      let i2 = f(t2, 4), r2 = s2 ? function(e3) {
        let s3 = function(e4, t3, s4 = 0) {
          let n3 = 0n;
          for (let i3 = 0; i3 < t3; i3++) n3 |= BigInt(e4[s4 + i3] ?? 0) << BigInt(i3 * 8);
          return Number(n3);
        }(e3, 8, e3.currentIndex);
        return e3.currentIndex += 8, s3;
      }(t2) : l(t2, 4);
      if (i2 === "") r2 = 0;
      let a2 = n2 ? t2.subarray(t2.currentIndex, t2.currentIndex + r2) : new A(0);
      if (n2) t2.currentIndex += r2, r2 % 2 != 0 && t2.currentIndex++;
      return new e2(i2, r2, a2, s2 ? 12 : 8);
    }
    static write(e3, t2, s2 = false, n2 = false) {
      if (e3.length !== 4) throw Error(`Invalid header length: ${e3}`);
      let i2 = s2 ? 12 : 8, r2 = e3, a2 = t2.length, o2 = a2;
      if (n2) i2 += 4, o2 += 4, r2 = "LIST";
      let l2 = i2 + a2;
      if (l2 % 2 != 0) l2++;
      let c2 = new A(l2);
      b(c2, r2), s2 ? h(c2, o2) : d(c2, o2);
      if (n2) b(c2, e3);
      return c2.set(t2, i2), c2;
    }
    static getParts(e3, t2, s2 = false, n2 = false) {
      let i2 = e3, r2 = t2.reduce((e4, t3) => t3.length + e4, 0);
      if (n2) r2 += 4, i2 = "LIST";
      let a2;
      s2 ? h(a2 = new A(8), r2) : d(a2 = new A(4), r2);
      let o2 = [y(i2), a2];
      if (n2) o2.push(y(e3));
      for (let e4 of t2) o2.push(e4);
      if (r2 % 2 != 0) o2.push(new Uint8Array(1));
      return o2;
    }
    static writeParts(e3, t2, s2 = false, n2 = false) {
      let i2 = s2 ? 12 : 8, r2 = e3, a2 = t2.reduce((e4, t3) => t3.length + e4, 0), o2 = a2;
      if (n2) i2 += 4, o2 += 4, r2 = "LIST";
      let l2 = i2 + a2;
      if (l2 % 2 != 0) l2++;
      let c2 = new A(l2);
      b(c2, r2), s2 ? h(c2, o2) : d(c2, o2);
      if (n2) b(c2, e3);
      for (let e4 of t2) c2.set(e4, i2), i2 += e4.length;
      return c2;
    }
    static findListType(e3, t2) {
      return e3.find((e4) => e4.header !== "LIST" ? false : (e4.data.currentIndex = 4, m(e4.data, 4) === t2));
    }
  };
  let oe = null, le = 65534;
  function ce(e2) {
    return m(e2, 4) === "RIFF" && m(e2, 4, 8) === "WAVE";
  }
  function D(e2, t2) {
    let s2 = (t3) => /^(?=.{4}$)[\dA-Za-z]+ *$/.test(m(e2, 4, t3)), n2 = (t3) => t3 + 8 + c(e2, 4, t3 + 4) <= e2.length, i2 = Array();
    while (t2 + 8 <= e2.length) {
      if (e2[t2] === 0) {
        let s3 = c(e2, 4, t2 + 4);
        t2 += c(e2, 4, t2) === 0 && s3 > 0 && n2(t2) ? 8 + s3 : 1;
        continue;
      }
      let r2 = c(e2, 4, t2 + 4), a2 = t2 + 8 + r2;
      i2.push({ id: m(e2, 4, t2), data: e2.subarray(t2 + 8, a2) });
      if (r2 % 2 == 0) {
        t2 = a2;
        continue;
      }
      let o2 = s2(a2), l2 = s2(a2 + 1);
      t2 = !o2 || l2 && (n2(a2 + 1) || !n2(a2)) ? a2 + 1 : a2;
    }
    return i2;
  }
  function M(e2) {
    let t2 = e2.find((e3) => e3.id === "fmt ")?.data, s2 = e2.find((e3) => e3.id === "data")?.data, n2 = (e3) => ({ kind: "damaged", sampleRate: t2 && t2.length >= 8 ? c(t2, 4, 4) : void 0, error: e3 });
    if (!t2 || t2.length < 16 || !s2) return n2("The WAVE file has no complete fmt or data chunk.");
    let i2 = c(t2, 2, 2);
    if (i2 === 0) return n2("The WAVE file has no channels.");
    let r2 = c(t2, 2);
    if (r2 === le) {
      if (t2.length < 26) return n2("The WAVE file has an incomplete WAVE_FORMAT_EXTENSIBLE fmt chunk.");
      let e3 = new Uint8Array((r2 = c(t2, 2, 24)) === 1 ? 16 : 18);
      e3.set(t2.subarray(0, 16)), e3.set([r2 & 255, r2 >> 8]), t2 = e3;
    }
    let a2 = c(t2, 2, 14);
    return { kind: "wav", tag: r2, channels: i2, sampleRate: c(t2, 4, 4), bits: a2, blockAlign: c(t2, 2, 12), format: Object.keys(oe).find((e3) => oe[e3] === r2 && k[e3] * 8 === a2), fmt: t2, fact: e2.find((e3) => e3.id === "fact")?.data, data: s2 };
  }
  function L(e2, t2, s2) {
    if (e2 === 2) {
      let e3 = s2 - 7 * t2;
      return e3 < 0 ? 0 : 2 + Math.floor(e3 * 2 / t2);
    }
    let n2 = s2 - 4 * t2;
    return n2 < 0 ? 0 : 1 + Math.floor(n2 / (4 * t2)) * 8;
  }
  function ue(e2) {
    let { format: t2, channels: s2, data: n2, tag: i2, bits: r2, blockAlign: a2, fact: o2 } = e2;
    if (t2) return Math.floor(n2.length / (k[t2] * s2));
    let l2 = o2 && o2.length >= 4 ? c(o2, 4) : void 0, u2 = i2 === 2 || i2 === 17 && r2 === 4 ? L(i2, s2, a2) : 0;
    if (u2 === 0) return l2;
    let p2 = Math.floor(n2.length / a2) * u2 + L(i2, s2, n2.length % a2);
    return Math.min(p2, l2 ?? p2);
  }
  function pe(e2) {
    if (e2.kind === "damaged") throw Error(e2.error);
    if (!e2.format) throw Error(`Unsupported WAVE format ${e2.tag} with ${e2.bits} bits per sample.`);
  }
  function de(e2, t2, s2, n2) {
    let i2 = oe[e2], r2 = t2 * k[e2], a2 = i2 === 1, o2 = new A(a2 ? 16 : 18);
    p(o2, i2), p(o2, t2), d(o2, s2), d(o2, s2 * r2), p(o2, r2), p(o2, k[e2] * 8);
    let l2 = [Q.write("fmt ", o2)];
    if (!a2) {
      let e3 = new A(4);
      d(e3, n2), l2.push(Q.write("fact", e3));
    }
    return l2;
  }
  function he(e2, t2, s2, n2, i2, r2) {
    let a2 = de(t2, s2, n2, e2 / (s2 * k[t2])), o2 = a2.reduce((e3, t3) => e3 + t3.length, 0), l2 = 4 + o2 + 8 + e2 + e2 % 2 + i2;
    if (l2 > 4294967295) throw Error(`${r2} is too long for a WAV file.`);
    let c2 = new A(12 + o2 + 8);
    b(c2, "RIFF"), d(c2, l2), b(c2, "WAVE");
    for (let e3 of a2) c2.set(e3, c2.currentIndex), c2.currentIndex += e3.length;
    return b(c2, "data"), d(c2, e2), c2;
  }
  let ge = "The data is damaged or unsupported, or BasicSoundBank.ready wasn't awaited.", T = null;
  function R(e2) {
    let t2 = me(e2);
    switch (t2.kind) {
      case "points":
        return t2.format;
      case "wav":
        return t2.channels === 1 && t2.format ? t2.format : "other";
      case "vorbis":
        return t2.channels === 1 ? "vorbis" : "other";
      default:
        return "other";
    }
  }
  function Ae(e2) {
    if (!e2) return false;
    let t2 = R(e2);
    return t2 === "vorbis" || t2 === "alaw" || t2 === "other";
  }
  function me(e2) {
    if (e2 instanceof Int16Array) {
      let { buffer: t3, byteOffset: s2, byteLength: n2 } = e2;
      return { kind: "points", format: "s16le", channels: 1, data: new Uint8Array(t3, s2, n2) };
    }
    let t2 = T.get(e2);
    if (t2) return t2;
    if (ce(e2)) t2 = M(D(e2, 12));
    else {
      let s2 = ee(e2);
      t2 = s2 ? { kind: "vorbis", ...s2, data: e2 } : { kind: "other" };
    }
    return T.set(e2, t2), t2;
  }
  function X(e2) {
    let t2 = me(e2);
    switch (t2.kind) {
      case "points":
        return e2.length;
      case "wav":
        return ue(t2);
      case "vorbis":
        return function(e3) {
          let t3 = 0;
          for (let s2 of x(e3)) t3 += te(s2);
          return t3;
        }(t2.data);
    }
  }
  function fe(e2) {
    let t2 = me(e2);
    if (t2.kind === "points") return B(t2.data, "s16le");
    if (t2.kind === "wav" || t2.kind === "damaged") return pe(t2), B(t2.data, t2.format, t2.channels);
    let s2 = t2.kind === "vorbis" ? function(e3) {
      let t3 = x(e3), s3 = Array();
      for (let e4 of t3) try {
        let { channels: t4 } = (void 0).decode(e4);
        if (s3.length > 0 && t4.length !== s3[0].length) break;
        s3.push(t4);
      } catch {
        if (s3.length === 0) return;
        break;
      }
      let n2 = s3.map((e4, n3) => n3 < s3.length - 1 ? te(t3[n3]) : e4[0].length), i2 = s3.length === 1 ? s3[0] : s3[0].map((e4, t4) => {
        let i3 = new Float32Array(n2.reduce((e5, t5) => e5 + t5, 0)), r2 = 0;
        for (let [e5, a2] of s3.entries()) i3.set(a2[t4].subarray(0, n2[e5]), r2), r2 += n2[e5];
        return i3;
      });
      for (let e4 of i2) E(e4);
      return i2;
    }(t2.data) : void 0;
    if (!s2) throw Error("Invalid or unsupported compressed data.");
    return s2;
  }
  var P = class {
    static infoEnabled = false;
    static warnEnabled = true;
    static groupEnabled = false;
    static logFunctions = { info: console.info.bind(console), warn: console.warn.bind(console), group: console.group.bind(console), groupEnd: console.groupEnd.bind(console), groupCollapsed: console.groupCollapsed.bind(console) };
    static setLogLevel(e2, t2, s2) {
      this.infoEnabled = e2, this.warnEnabled = t2, this.groupEnabled = s2;
    }
    static info(...e2) {
      if (this.infoEnabled) this.logFunctions.info(...e2);
    }
    static warn(...e2) {
      if (this.warnEnabled) this.logFunctions.warn(...e2);
    }
    static group(...e2) {
      if (this.groupEnabled) this.logFunctions.group(...e2);
    }
    static groupCollapsed(...e2) {
      if (this.groupEnabled) this.logFunctions.groupCollapsed(...e2);
    }
    static groupEnd() {
      if (this.groupEnabled) this.logFunctions.groupEnd();
    }
    static unsupported(e2, t2, s2 = "") {
      if (this.infoEnabled) this.info(`%cUnsupported %c${e2}%c message: %c${I(t2)}%c. ${s2}`, C.warn, C.recognized, C.warn, C.unrecognized, C.warn);
    }
    static gmInfo(e2, t2, s2 = "") {
      if (this.infoEnabled) this.coolInfo(`General MIDI ${e2}`, t2, s2);
    }
    static gmFail(e2, t2) {
      if (this.infoEnabled) this.unsupported(`General MIDI ${e2}`, t2);
    }
    static gsInfo(e2, t2, s2 = "") {
      if (this.infoEnabled) this.coolInfo(`Roland GS ${e2}`, t2, s2);
    }
    static gsFail(e2, t2, s2 = "") {
      if (this.infoEnabled) this.unsupported(`Roland GS ${e2}`, t2, s2);
    }
    static xgInfo(e2, t2, s2 = "") {
      if (this.infoEnabled) this.coolInfo(`Yamaha XG ${e2}`, t2, s2);
    }
    static xgFail(e2, t2, s2 = "") {
      if (this.infoEnabled) this.unsupported(`Yamaha XG ${e2}`, t2, s2);
    }
    static coolInfo(e2, t2, s2 = "") {
      if (!this.infoEnabled) return;
      s2 ? this.info(`%c${e2}%c is now set to %c${t2}%c ${s2}.`, C.recognized, C.info, C.value, C.info) : this.info(`%c${e2}%c is now set to %c${t2}%c.`, C.recognized, C.info, C.value, C.info);
    }
  };
  let ye = { ConsoleColors: C, readBigEndian: o, readLittleEndian: c, readLittleEndianIndexed: l, readBinaryString: m, readBinaryStringIndexed: f, readVariableLengthQuantity: v }, O = { noteOff: 128, noteOn: 144, polyPressure: 160, controllerChange: 176, programChange: 192, channelPressure: 208, pitchWheel: 224, systemExclusive: 240, timecode: 241, songPosition: 242, songSelect: 243, tuneRequest: 246, systemExclusiveEscape: 247, clock: 248, start: 250, continue: 251, stop: 252, activeSensing: 254, reset: 255, sequenceNumber: 0, text: 1, copyright: 2, trackName: 3, instrumentName: 4, lyric: 5, marker: 6, cuePoint: 7, programName: 8, midiChannelPrefix: 32, midiPort: 33, endOfTrack: 47, setTempo: 81, smpteOffset: 84, timeSignature: 88, keySignature: 89, sequenceSpecific: 127 }, N = { bankSelect: 0, modulationWheel: 1, breathController: 2, undefinedCC3: 3, footController: 4, portamentoTime: 5, dataEntryMSB: 6, mainVolume: 7, balance: 8, undefinedCC9: 9, pan: 10, expression: 11, effectControl1: 12, effectControl2: 13, undefinedCC14: 14, undefinedCC15: 15, generalPurposeController1: 16, generalPurposeController2: 17, generalPurposeController3: 18, generalPurposeController4: 19, undefinedCC20: 20, undefinedCC21: 21, undefinedCC22: 22, undefinedCC23: 23, undefinedCC24: 24, undefinedCC25: 25, undefinedCC26: 26, undefinedCC27: 27, undefinedCC28: 28, undefinedCC29: 29, undefinedCC30: 30, undefinedCC31: 31, bankSelectLSB: 32, modulationWheelLSB: 33, breathControllerLSB: 34, undefinedCC3LSB: 35, footControllerLSB: 36, portamentoTimeLSB: 37, dataEntryLSB: 38, mainVolumeLSB: 39, balanceLSB: 40, undefinedCC9LSB: 41, panLSB: 42, expressionLSB: 43, effectControl1LSB: 44, effectControl2LSB: 45, undefinedCC14LSB: 46, undefinedCC15LSB: 47, generalPurposeController1LSB: 48, generalPurposeController2LSB: 49, generalPurposeController3LSB: 50, generalPurposeController4LSB: 51, undefinedCC20LSB: 52, undefinedCC21LSB: 53, undefinedCC22LSB: 54, undefinedCC23LSB: 55, undefinedCC24LSB: 56, undefinedCC25LSB: 57, undefinedCC26LSB: 58, undefinedCC27LSB: 59, undefinedCC28LSB: 60, undefinedCC29LSB: 61, undefinedCC30LSB: 62, undefinedCC31LSB: 63, sustainPedal: 64, portamentoOnOff: 65, sostenutoPedal: 66, softPedal: 67, legatoFootswitch: 68, hold2Pedal: 69, soundVariation: 70, filterResonance: 71, releaseTime: 72, attackTime: 73, brightness: 74, decayTime: 75, vibratoRate: 76, vibratoDepth: 77, vibratoDelay: 78, soundController10: 79, generalPurposeController5: 80, generalPurposeController6: 81, generalPurposeController7: 82, generalPurposeController8: 83, portamentoControl: 84, undefinedCC85: 85, undefinedCC86: 86, undefinedCC87: 87, undefinedCC88: 88, undefinedCC89: 89, undefinedCC90: 90, reverbDepth: 91, tremoloDepth: 92, chorusDepth: 93, variationDepth: 94, phaserDepth: 95, dataIncrement: 96, dataDecrement: 97, nonRegisteredParameterLSB: 98, nonRegisteredParameterMSB: 99, registeredParameterLSB: 100, registeredParameterMSB: 101, undefinedCC102: 102, undefinedCC103: 103, undefinedCC104: 104, undefinedCC105: 105, undefinedCC106: 106, undefinedCC107: 107, undefinedCC108: 108, undefinedCC109: 109, undefinedCC110: 110, undefinedCC111: 111, undefinedCC112: 112, undefinedCC113: 113, undefinedCC114: 114, undefinedCC115: 115, undefinedCC116: 116, undefinedCC117: 117, undefinedCC118: 118, undefinedCC119: 119, allSoundOff: 120, resetAllControllers: 121, localControlOnOff: 122, allNotesOff: 123, omniModeOff: 124, omniModeOn: 125, monoModeOn: 126, polyModeOn: 127, undefinedCC16LSB: 48, undefinedCC17LSB: 49, undefinedCC18LSB: 50, undefinedCC19LSB: 51, undefinedCC102LSB: 102, undefinedCC103LSB: 103, undefinedCC104LSB: 104, undefinedCC105LSB: 105, undefinedCC106LSB: 106, undefinedCC107LSB: 107, undefinedCC108LSB: 108, undefinedCC109LSB: 109, undefinedCC110LSB: 110, undefinedCC111LSB: 111, undefinedCC112LSB: 112, undefinedCC113LSB: 113, undefinedCC114LSB: 114, undefinedCC115LSB: 115, undefinedCC116LSB: 116, undefinedCC117LSB: 117, undefinedCC118LSB: 118, undefinedCC119LSB: 119 }, be = { partParameter: 1, drumPitch: 24, drumPitchFine: 25, drumLevel: 26, drumPan: 28, drumReverb: 29, drumChorus: 30, drumVariation: 31, awe32: 127, SF2: 120 }, F = { vibratoRate: 8, vibratoDepth: 9, vibratoDelay: 10, tvfCutoffFrequency: 32, tvfResonance: 33, envelopeAttackTime: 99, envelopeDecayTime: 100, envelopeReleaseTime: 102 };
  var ve = class e2 {
    ticks;
    statusByte;
    data;
    constructor(e3, t2, s2) {
      this.ticks = e3, this.statusByte = t2, this.data = s2;
    }
    static pitchWheel(t2, s2, n2) {
      return new e2(t2, O.pitchWheel | s2 % 16, new Uint8Array([n2 & 127, n2 >> 7 & 127]));
    }
    static channelPressure(t2, s2, n2) {
      return new e2(t2, O.channelPressure | s2 % 16, new Uint8Array([n2]));
    }
    static programChange(t2, s2, n2) {
      return new e2(t2, O.programChange | s2 % 16, new Uint8Array([n2]));
    }
    static controllerChange(t2, s2, n2, i2) {
      return new e2(t2, O.controllerChange | s2 % 16, new Uint8Array([n2, i2]));
    }
    static systemExclusive(t2, s2) {
      return new e2(t2, O.systemExclusive, new Uint8Array(s2));
    }
    static registeredParameter(t2, s2, n2, i2) {
      if (n2 > 16383 || n2 < 0 || i2 > 16383 || i2 < 0) throw Error("Parameter and value must be between 0 and 16383.");
      return [e2.controllerChange(t2, s2, N.registeredParameterMSB, n2 >> 7), e2.controllerChange(t2, s2, N.registeredParameterLSB, n2 & 127), e2.controllerChange(t2, s2, N.dataEntryMSB, i2 >> 7), e2.controllerChange(t2, s2, N.dataEntryLSB, i2 & 127)];
    }
    static nonRegisteredParameter(t2, s2, n2, i2) {
      if (n2 > 16383 || n2 < 0 || i2 > 16383 || i2 < 0) throw Error("Parameter and value must be between 0 and 16383.");
      return [e2.controllerChange(t2, s2, N.nonRegisteredParameterMSB, n2 >> 7), e2.controllerChange(t2, s2, N.nonRegisteredParameterLSB, n2 & 127), e2.controllerChange(t2, s2, N.dataEntryMSB, i2 >> 7), e2.controllerChange(t2, s2, N.dataEntryLSB, i2 & 127)];
    }
  };
  function Ie(e2) {
    return e2.toISOString().split(".")[0] + "Z";
  }
  let Ce = null;
  function ke(e2) {
    if ((e2 = e2.trim()).length === 0) return;
    let t2 = new Date(e2.replaceAll(/\b(\d+)(st|nd|rd|th)\b/g, "$1").replace(/\s+at\s+/i, " "));
    if (Number.isNaN(t2.getTime())) {
      let t3 = function(e3) {
        for (let t4 of Ce) {
          let s3 = e3;
          for (let [e4, n4] of t4.entries()) {
            let t5 = RegExp(e4, "gi");
            s3 = s3.replace(t5, n4);
          }
          let n3 = new Date(s3);
          if (!Number.isNaN(n3.getTime())) return n3;
        }
      }(e2);
      if (t3) return t3;
      let s2 = function(e3) {
        let t4 = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(e3);
        if (t4) {
          let e4 = Number.parseInt(t4[1]), s3 = Number.parseInt(t4[2]) - 1, n3 = new Date(Number.parseInt(t4[3]), s3, e4);
          if (!Number.isNaN(n3.getTime())) return n3;
        }
      }(e2);
      if (s2) return s2;
      let n2 = function(e3) {
        let t4 = /^(\d{1,2})\s{1,2}(\d{1,2})\s{1,2}(\d{2})$/.exec(e3);
        if (t4) {
          let e4 = t4[1], s3 = (Number.parseInt(t4[2]) + 1).toString(), n3 = t4[3], i3 = /* @__PURE__ */ new Date(`${s3}/${e4}/${n3}`);
          if (!Number.isNaN(i3.getTime())) return i3;
        }
      }(e2);
      if (n2) return n2;
      let i2 = function(e3) {
        let t4 = /\b\d{4}\b/.exec(e3);
        if (t4) return new Date(t4[0]);
      }(e2);
      if (i2) return i2;
      P.warn(`Invalid date: "${e2}".`);
      return;
    }
    return t2;
  }
  function we(e2) {
    if (!e2 || Number.isNaN(e2.getTime())) return;
    let t2 = e2.getUTCFullYear();
    if (!(t2 < 0 || t2 > 9999)) return Ie(e2);
  }
  function Ee(e2) {
    if (!/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}Z)?$/.test(e2)) return;
    let t2 = new Date(e2);
    return we(t2)?.startsWith(e2.replace("Z", "")) ? t2 : void 0;
  }
  `SPESSASYNTH_EMBEDDED_BANK_${Math.random()}_DO_NOT_DELETE`;
  var Be = class {
    static getDefaultBank(e2) {
      return e2 === "gm2" ? 121 : 0;
    }
    static getDrumBank(e2) {
      switch (e2) {
        default:
          throw Error(`${e2} doesn't have a bank MSB for drums.`);
        case "gm2":
          return 120;
        case "xg":
          return 127;
      }
    }
    static isXGDrum(e2) {
      return e2 === 120 || e2 === 127;
    }
    static isSystemXG(e2) {
      return e2 === "gm2" || e2 === "xg";
    }
    static addBankOffset(e2, t2, s2) {
      return this.isXGDrum(e2) && s2 ? e2 : Math.min(e2 + t2, 127);
    }
    static subtractBankOffset(e2, t2, s2) {
      return this.isXGDrum(e2) && s2 ? e2 : Math.max(0, e2 - t2);
    }
  };
  let q = Object.freeze({ invalid: -1, startAddrsOffset: 0, endAddrOffset: 1, startloopAddrsOffset: 2, endloopAddrsOffset: 3, startAddrsCoarseOffset: 4, modLfoToPitch: 5, vibLfoToPitch: 6, modEnvToPitch: 7, initialFilterFc: 8, initialFilterQ: 9, modLfoToFilterFc: 10, modEnvToFilterFc: 11, endAddrsCoarseOffset: 12, modLfoToVolume: 13, chorusEffectsSend: 15, reverbEffectsSend: 16, pan: 17, delayModLFO: 21, freqModLFO: 22, delayVibLFO: 23, freqVibLFO: 24, delayModEnv: 25, attackModEnv: 26, holdModEnv: 27, decayModEnv: 28, sustainModEnv: 29, releaseModEnv: 30, keyNumToModEnvHold: 31, keyNumToModEnvDecay: 32, delayVolEnv: 33, attackVolEnv: 34, holdVolEnv: 35, decayVolEnv: 36, sustainVolEnv: 37, releaseVolEnv: 38, keyNumToVolEnvHold: 39, keyNumToVolEnvDecay: 40, instrument: 41, keyRange: 43, velRange: 44, startloopAddrsCoarseOffset: 45, keyNum: 46, velocity: 47, initialAttenuation: 48, endloopAddrsCoarseOffset: 50, coarseTune: 51, fineTune: 52, sampleID: 53, sampleModes: 54, scaleTuning: 56, exclusiveClass: 57, overridingRootKey: 58, endOper: 60, filterType: 61, maxFilterFc: 62, filterQOffset: 63, vibLfoToFilterFc: 64, vibLfoToVolume: 65, modLfoToAmplitude: 66, vibLfoToAmplitude: 67, fadeModLFO: 68, fadeVibLFO: 69, modLfoWaveform: 70, vibLfoWaveform: 71, modLfoStartPhase: 72, vibLfoStartPhase: 73, modEnv2ToPitch: 74, modEnv2ToFilterFc: 75, delayModEnv2: 76, attackModEnv2: 77, holdModEnv2: 78, decayModEnv2: 79, sustainModEnv2: 80, releaseModEnv2: 81, keyNumToModEnv2Hold: 82, keyNumToModEnv2Decay: 83, decay2VolEnv: 84, sustain2VolEnv: 85, gain: 86, delayVoice: 87, ignoreNoteOff: 88, variationEffectsSend: 89, instrumentMSB: 90, sampleIDMSB: 91 }), Se = Math.max(...Object.values(q)), _e = Se + 1, Qe = /* @__PURE__ */ new Set([q.startAddrsOffset, q.endAddrOffset, q.startloopAddrsOffset, q.endloopAddrsOffset, q.startAddrsCoarseOffset, q.endAddrsCoarseOffset, q.startloopAddrsCoarseOffset, q.endloopAddrsCoarseOffset, q.keyNum, q.velocity, q.sampleModes, q.exclusiveClass, q.overridingRootKey, q.ignoreNoteOff, q.vibLfoWaveform, q.modLfoWaveform, q.filterType]), xe = [q.filterType, q.modLfoWaveform, q.vibLfoWaveform, q.ignoreNoteOff], De = Object.freeze({ [q.invalid]: { min: 0, max: 0, def: 0, nrpn: 0 }, [q.endOper]: { min: 0, max: 0, def: 0, nrpn: 0 }, [q.instrument]: { min: 0, max: 0, def: 0, nrpn: 0 }, [q.sampleID]: { min: 0, max: 0, def: 0, nrpn: 0 }, [q.instrumentMSB]: { min: 0, max: 65535, def: 0, nrpn: 0 }, [q.sampleIDMSB]: { min: 0, max: 65535, def: 0, nrpn: 0 }, [q.keyRange]: { min: 0, max: 0, def: 0, nrpn: 0 }, [q.velRange]: { min: 0, max: 0, def: 0, nrpn: 0 }, [q.startAddrsOffset]: { min: -32768, max: 32767, def: 0, nrpn: 1 }, [q.endAddrOffset]: { min: -32768, max: 32767, def: 0, nrpn: 1 }, [q.startloopAddrsOffset]: { min: -32768, max: 32767, def: 0, nrpn: 1 }, [q.endloopAddrsOffset]: { min: -32768, max: 32767, def: 0, nrpn: 1 }, [q.startAddrsCoarseOffset]: { min: -32768, max: 32767, def: 0, nrpn: 1 }, [q.modLfoToPitch]: { min: -12e3, max: 12e3, def: 0, nrpn: 2 }, [q.vibLfoToPitch]: { min: -12e3, max: 12e3, def: 0, nrpn: 2 }, [q.modEnvToPitch]: { min: -12e3, max: 12e3, def: 0, nrpn: 2 }, [q.initialFilterFc]: { min: 1500, max: 13500, def: 13500, nrpn: 2 }, [q.initialFilterQ]: { min: 0, max: 960, def: 0, nrpn: 1 }, [q.modLfoToFilterFc]: { min: -12e3, max: 12e3, def: 0, nrpn: 2 }, [q.modEnvToFilterFc]: { min: -12e3, max: 12e3, def: 0, nrpn: 2 }, [q.endAddrsCoarseOffset]: { min: -32768, max: 32767, def: 0, nrpn: 1 }, [q.modLfoToVolume]: { min: -960, max: 960, def: 0, nrpn: 1 }, [q.chorusEffectsSend]: { min: 0, max: 1e3, def: 0, nrpn: 1 }, [q.reverbEffectsSend]: { min: 0, max: 1e3, def: 0, nrpn: 1 }, [q.pan]: { min: -500, max: 500, def: 0, nrpn: 1 }, [q.delayModLFO]: { min: -32768, max: 5e3, def: -12e3, nrpn: 2 }, [q.freqModLFO]: { min: -16e3, max: 4500, def: 0, nrpn: 4 }, [q.delayVibLFO]: { min: -32768, max: 5e3, def: -12e3, nrpn: 2 }, [q.freqVibLFO]: { min: -16e3, max: 4500, def: 0, nrpn: 4 }, [q.delayModEnv]: { min: -32768, max: 5e3, def: -12e3, nrpn: 2 }, [q.attackModEnv]: { min: -32768, max: 8e3, def: -12e3, nrpn: 2 }, [q.holdModEnv]: { min: -32768, max: 5e3, def: -12e3, nrpn: 2 }, [q.decayModEnv]: { min: -12e3, max: 8e3, def: -12e3, nrpn: 2 }, [q.sustainModEnv]: { min: 0, max: 1e3, def: 0, nrpn: 1 }, [q.releaseModEnv]: { min: -12e3, max: 8e3, def: -12e3, nrpn: 2 }, [q.keyNumToModEnvHold]: { min: -1200, max: 1200, def: 0, nrpn: 1 }, [q.keyNumToModEnvDecay]: { min: -1200, max: 1200, def: 0, nrpn: 1 }, [q.delayVolEnv]: { min: -32768, max: 5e3, def: -12e3, nrpn: 2 }, [q.attackVolEnv]: { min: -32768, max: 8e3, def: -12e3, nrpn: 2 }, [q.holdVolEnv]: { min: -32768, max: 5e3, def: -12e3, nrpn: 2 }, [q.decayVolEnv]: { min: -12e3, max: 8e3, def: -12e3, nrpn: 2 }, [q.sustainVolEnv]: { min: 0, max: 1440, def: 0, nrpn: 1 }, [q.releaseVolEnv]: { min: -12e3, max: 8e3, def: -12e3, nrpn: 2 }, [q.keyNumToVolEnvHold]: { min: -1200, max: 1200, def: 0, nrpn: 1 }, [q.keyNumToVolEnvDecay]: { min: -1200, max: 1200, def: 0, nrpn: 1 }, [q.startloopAddrsCoarseOffset]: { min: -32768, max: 32767, def: 0, nrpn: 1 }, [q.keyNum]: { min: -1, max: 127, def: -1, nrpn: 1 }, [q.velocity]: { min: -1, max: 127, def: -1, nrpn: 1 }, [q.initialAttenuation]: { min: 0, max: 1440, def: 0, nrpn: 1 }, [q.endloopAddrsCoarseOffset]: { min: -32768, max: 32767, def: 0, nrpn: 1 }, [q.coarseTune]: { min: -120, max: 120, def: 0, nrpn: 1 }, [q.fineTune]: { min: -12700, max: 12700, def: 0, nrpn: 1 }, [q.scaleTuning]: { min: 0, max: 1200, def: 100, nrpn: 1 }, [q.exclusiveClass]: { min: 0, max: 32767, def: 0, nrpn: 0 }, [q.overridingRootKey]: { min: -1, max: 127, def: -1, nrpn: 0 }, [q.sampleModes]: { min: 0, max: 4, def: 0, nrpn: 0 }, [q.filterType]: { min: 0, max: 4, def: 0, nrpn: 0 }, [q.vibLfoToFilterFc]: { min: -12e3, max: 12e3, def: 0, nrpn: 2 }, [q.vibLfoToVolume]: { min: -960, max: 960, def: 0, nrpn: 1 }, [q.modLfoToAmplitude]: { min: -1e3, max: 1e3, def: 0, nrpn: 1 }, [q.vibLfoToAmplitude]: { min: -1e3, max: 1e3, def: 0, nrpn: 1 }, [q.gain]: { min: -1440, max: 1440, def: 0, nrpn: 1 }, [q.ignoreNoteOff]: { min: 0, max: 1, def: 0, nrpn: 0 }, [q.variationEffectsSend]: { min: 0, max: 1e3, def: 0, nrpn: 1 }, [q.delayVoice]: { min: -32768, max: 5e3, def: -32768, nrpn: 2 }, [q.fadeVibLFO]: { min: -32768, max: 5e3, def: -32768, nrpn: 2 }, [q.fadeModLFO]: { min: -32768, max: 5e3, def: -32768, nrpn: 2 }, [q.vibLfoWaveform]: { min: 0, max: 3, def: 0, nrpn: 0 }, [q.modLfoWaveform]: { min: 0, max: 3, def: 0, nrpn: 0 }, [q.vibLfoStartPhase]: { min: 0, max: 360, def: 0, nrpn: 1 }, [q.modLfoStartPhase]: { min: 0, max: 360, def: 0, nrpn: 1 }, [q.filterQOffset]: { min: -960, max: 960, def: 0, nrpn: 1 }, [q.maxFilterFc]: { min: 1500, max: 13500, def: 13500, nrpn: 2 }, [q.decay2VolEnv]: { min: -12e3, max: 8e3, def: -12e3, nrpn: 2 }, [q.sustain2VolEnv]: { min: -1440, max: 1440, def: 0, nrpn: 1 }, [q.delayModEnv2]: { min: -32768, max: 5e3, def: -32768, nrpn: 2 }, [q.attackModEnv2]: { min: -32768, max: 8e3, def: -32768, nrpn: 2 }, [q.holdModEnv2]: { min: -32768, max: 5e3, def: -32768, nrpn: 2 }, [q.decayModEnv2]: { min: -12e3, max: 8e3, def: -12e3, nrpn: 2 }, [q.sustainModEnv2]: { min: 0, max: 1e3, def: 0, nrpn: 1 }, [q.releaseModEnv2]: { min: -12e3, max: 8e3, def: -12e3, nrpn: 2 }, [q.keyNumToModEnv2Hold]: { min: -1200, max: 1200, def: 0, nrpn: 1 }, [q.keyNumToModEnv2Decay]: { min: -1200, max: 1200, def: 0, nrpn: 1 }, [q.modEnv2ToPitch]: { min: -12e3, max: 12e3, def: 0, nrpn: 2 }, [q.modEnv2ToFilterFc]: { min: -12e3, max: 12e3, def: 0, nrpn: 2 } }), Me = /* @__PURE__ */ new Set([q.keyRange, q.velRange, q.keyNum, q.velocity, q.instrument, q.sampleID, q.instrumentMSB, q.sampleIDMSB]), G = null, U = { noController: 0, noteOnVelocity: 2, noteOnKeyNum: 3, polyPressure: 10, channelPressure: 13, pitchWheel: 14, pitchWheelRange: 16, modulationDepthRange: 17, link: 127 }, K = { linear: 0, concave: 1, convex: 2, switch: 3, custom: 4 }, Le = null, Te = new Int16Array(128).fill(0), Re = (e2, t2) => Te[e2] = t2 << 7;
  Re(N.mainVolume, 100), Re(N.balance, 64), Re(N.expression, 127), Re(N.pan, 64), Re(N.filterResonance, 64), Re(N.releaseTime, 64), Re(N.attackTime, 64), Re(N.brightness, 64), Re(N.decayTime, 64), Re(N.vibratoRate, 64), Re(N.vibratoDepth, 64), Re(N.vibratoDelay, 64), Re(N.generalPurposeController6, 64), Re(N.generalPurposeController8, 64), Re(N.reverbDepth, 40), Re(N.registeredParameterLSB, 127), Re(N.registeredParameterMSB, 127), Re(N.nonRegisteredParameterLSB, 127), Re(N.nonRegisteredParameterMSB, 127);
  let Pe = new Int8Array(128).fill(127);
  Pe[35] = 0, Pe[36] = 0, N.modulationWheel, N.modulationWheelLSB, N.expression, N.expressionLSB, N.sustainPedal, N.portamentoOnOff, N.sostenutoPedal, N.softPedal, N.registeredParameterMSB, N.registeredParameterLSB, N.nonRegisteredParameterMSB, N.nonRegisteredParameterLSB, class {
    static DEFAULT_DATA = Array.from({ length: 128 }, (e2, t2) => ({ pitchCoarse: 0, pitchFine: 0, level: 120, assignGroup: 0, pan: 64, reverbSend: Pe[t2], chorusSend: 0, variationSend: 0, rxNoteOn: true, rxNoteOff: false }));
    static DEFAULT_USER_DATA = Array.from({ length: 128 }, (e2, t2) => ({ ...this.DEFAULT_DATA[t2], sourceNoteNumber: t2, sourceDrumSet: 2, program: 0 }));
    static copyInto(e2, t2) {
      t2.pitchCoarse = e2.pitchCoarse, t2.pitchFine = e2.pitchFine, t2.level = e2.level, t2.assignGroup = e2.assignGroup, t2.pan = e2.pan, t2.reverbSend = e2.reverbSend, t2.chorusSend = e2.chorusSend, t2.variationSend = e2.variationSend, t2.rxNoteOff = e2.rxNoteOff, t2.rxNoteOn = e2.rxNoteOn;
    }
    static isDefault(e2, t2) {
      let s2 = this.DEFAULT_DATA[t2];
      return e2.pitchCoarse === s2.pitchCoarse && e2.pitchFine === s2.pitchFine && e2.level === s2.level && e2.assignGroup === s2.assignGroup && e2.pan === s2.pan && e2.reverbSend === s2.reverbSend && e2.chorusSend === s2.chorusSend && e2.variationSend === s2.variationSend && e2.rxNoteOn === s2.rxNoteOn && e2.rxNoteOff === s2.rxNoteOff;
    }
    static isUserDefault(e2, t2) {
      let s2 = this.DEFAULT_USER_DATA[t2];
      return this.isDefault(e2, t2) && e2.sourceNoteNumber === t2 && e2.sourceDrumSet === s2.sourceDrumSet && e2.program === s2.program;
    }
    static copyIntoUser(e2, t2) {
      this.copyInto(e2, t2), t2.sourceDrumSet = e2.sourceDrumSet, t2.sourceNoteNumber = e2.sourceNoteNumber, t2.program = e2.program;
    }
  };
  var z = class e2 {
    static toMIDIString(e3) {
      return e3.isGMGSDrum ? `DRUM:${e3.bankMSB}:${e3.bankLSB}:${e3.program}` : `${e3.bankLSB}:${e3.bankMSB}:${e3.program}`;
    }
    static fromMIDIString(e3) {
      let t2 = e3.split(":");
      if (e3.startsWith("DRUM")) {
        if (t2.length !== 4 && t2.length !== 2) throw Error(`Invalid MIDI string: ${e3}`);
        let s2 = t2.length === 4;
        return { bankMSB: s2 ? Number.parseInt(t2[1]) : 0, bankLSB: s2 ? Number.parseInt(t2[2]) : 0, program: Number.parseInt(t2[t2.length - 1]), isGMGSDrum: true };
      }
      if (t2.length !== 3) throw Error(`Invalid MIDI string: ${e3}`);
      return { bankLSB: Number.parseInt(t2[0]), bankMSB: Number.parseInt(t2[1]), program: Number.parseInt(t2[2]), isGMGSDrum: false };
    }
    static toFullMIDIString(e3) {
      return `${this.toMIDIString(e3)} ${e3.isDrum ? "D" : "M"} ${e3.name}`;
    }
    static fromFullMIDIString(t2) {
      let s2 = t2.indexOf(" "), n2 = t2.indexOf(" ", s2 + 1);
      if (s2 === -1 || n2 === -1) throw Error(`Invalid named MIDI string: ${t2}`);
      let i2 = t2.slice(0, s2), r2 = t2.slice(s2 + 1, n2), a2 = t2.slice(Math.max(0, n2 + 1));
      return { ...e2.fromMIDIString(i2), isDrum: r2 === "D", name: a2 };
    }
    static matches(e3, t2) {
      return e3.isGMGSDrum || t2.isGMGSDrum ? e3.isGMGSDrum === t2.isGMGSDrum && e3.program === t2.program && e3.bankMSB === t2.bankMSB && e3.bankLSB === t2.bankLSB : e3.program === t2.program && e3.bankLSB === t2.bankLSB && e3.bankMSB === t2.bankMSB;
    }
    static compare(e3, t2) {
      return e3.isGMGSDrum && !t2.isGMGSDrum ? 1 : !e3.isGMGSDrum && t2.isGMGSDrum ? -1 : e3.program !== t2.program ? e3.program - t2.program : e3.bankMSB !== t2.bankMSB ? e3.bankMSB - t2.bankMSB : e3.bankLSB - t2.bankLSB;
    }
    static isXGDrum(e3) {
      return e3.isDrum && !e3.isGMGSDrum;
    }
    static selectPatch(t2, s2, n2, i2 = false) {
      if (t2.length === 0) throw Error("No presets!");
      if (s2.isGMGSDrum && Be.isSystemXG(n2)) s2 = { ...s2, isGMGSDrum: false, bankLSB: 0, bankMSB: Be.getDrumBank(n2) };
      let { isGMGSDrum: r2, bankLSB: a2, bankMSB: o2, program: l2 } = s2, c2 = Be.isSystemXG(n2), u2 = Be.isXGDrum(o2) && c2, p2 = u2 || i2 && n2 === "xg" && o2 === 126, d2 = t2.find((e3) => this.matches(e3, s2));
      if (d2 && (!u2 || u2 && this.isXGDrum(d2))) return d2;
      let h2 = (t3) => {
        P.info(`%cPreset %c${e2.toMIDIString(s2)}%c not found. (${n2}) Replaced with %c${this.toFullMIDIString(t3)}`, C.warn, C.unrecognized, C.warn, C.value);
      };
      if (r2) {
        let e3 = t2.find((e4) => e4.isGMGSDrum && e4.program === l2 && e4.bankLSB === a2) ?? t2.find((e4) => e4.isGMGSDrum && e4.program === l2);
        return e3 ? (h2(e3), e3) : (e3 = t2.find((e4) => e4.isDrum && e4.program === l2 && (l2 < 49 || e4.bankMSB === 120))) ? (h2(e3), e3) : (h2(e3 = this.getAnyDrums(t2, false)), e3);
      }
      if (p2) {
        let e3 = t2.find((e4) => e4.program === l2 && e4.isDrum && !e4.isGMGSDrum);
        return e3 ? (h2(e3), e3) : (e3 = t2.find((e4) => e4.isDrum && e4.program === l2)) && (e3.program < 49 || n2 === "gm2") ? (h2(e3), e3) : (h2(e3 = this.getAnyDrums(t2, true)), e3);
      }
      let g2 = t2.filter((e3) => e3.program === l2 && !e3.isDrum);
      if (g2.length === 0) return h2(t2[0]), t2[0];
      d2 = c2 ? (o2 === 0 && a2 !== 48 && a2 !== 64 && a2 !== 126 && !g2.some((e3) => e3.bankMSB === 0 && e3.bankLSB !== 0) ? g2.find((e3) => e3.bankMSB === a2 && e3.bankLSB === 0) : void 0) ?? (o2 === 64 || o2 === 126 ? g2.find((e3) => e3.bankMSB === o2 && e3.bankLSB === 0) : void 0) ?? g2.find((e3) => e3.bankMSB === Be.getDefaultBank(n2) && e3.bankLSB === 0) ?? g2.find((e3) => e3.bankMSB === 0 && e3.bankLSB === 0) : g2.find((e3) => e3.bankMSB === 0 && e3.bankLSB === a2);
      if (d2) return h2(d2), d2;
      if (d2 = c2 ? g2.find((e3) => e3.bankLSB === a2) : g2.find((e3) => e3.bankMSB === o2)) return h2(d2), d2;
      if (a2 !== 64 || !c2) {
        let e3 = Math.max(o2, a2);
        if (d2 = g2.find((t3) => t3.bankLSB === e3 || t3.bankMSB === e3)) return h2(d2), d2;
      }
      return h2(g2[0]), g2[0];
    }
    static getAnyDrums(e3, t2) {
      let s2 = t2 ? e3.find((e4) => this.isXGDrum(e4)) : e3.find((e4) => e4.isGMGSDrum);
      return s2 ? s2 : e3.find((e4) => e4.isDrum) ?? e3[0];
    }
  };
  let Oe = { sendLevelToReverb: 23, sendLevelToChorus: 24, sendLevelToDelay: 25, controlSource1: 27, controlDepth1: 28, controlSource2: 29, controlDepth2: 30, sendEQSwitch: 31 }, H = { lowFrequency: 0, lowGain: 1, highFrequency: 2, highGain: 3 };
  F.vibratoRate, N.vibratoRate, F.vibratoDepth, N.vibratoDepth, F.vibratoDelay, N.vibratoDelay, F.tvfCutoffFrequency, N.brightness, F.tvfResonance, N.filterResonance, F.envelopeAttackTime, N.attackTime, F.envelopeDecayTime, N.decayTime, F.envelopeReleaseTime, N.releaseTime;
  let Ne = { pitchCoarse: be.drumPitch, pitchFine: be.drumPitchFine, level: be.drumLevel, pan: be.drumPan, reverbSend: be.drumReverb, chorusSend: be.drumChorus, variationSend: be.drumVariation };
  new Map(Object.entries(Ne).map(([e2, t2]) => [t2, e2])), new Map(Object.entries(H).map(([e2, t2]) => [t2, e2])), new Map(Object.entries(Oe).map(([e2, t2]) => [t2, e2])), Object.freeze({ type: "Other" });
  var Fe = class e2 {
    name = "";
    port = 0;
    channels = /* @__PURE__ */ new Set();
    events = [];
    static copyFrom(t2) {
      let s2 = new e2();
      return s2.copyFrom(t2), s2;
    }
    copyFrom(e3) {
      this.name = e3.name, this.port = e3.port, this.channels = new Set(e3.channels), this.events = e3.events.map((e4) => new ve(e4.ticks, e4.statusByte, new A(e4.data)));
    }
    addEvents(e3, ...t2) {
      this.events.splice(e3, 0, ...t2);
    }
    deleteEvent(e3) {
      this.events.splice(e3, 1);
    }
    pushEvents(...e3) {
      this.events.push(...e3);
    }
  };
  let qe = new Int8Array(64);
  new Int8Array([98, -127, -43, 88, 102, 41, -65, -94, 125, 20, -71, -86, -70, -32, -16, -96, 17, 72, 107, -5, 116, -69, -62, -40, 10, -61, 65, 109, -18, -38, -13, -76, -23, 88, 21, -94, 8, 106, 21, -112, 6, 109, 20, -88, -30, 9, -127, 118, 42, -34, 89, -4, -51, -72, 21, -29, 112, 123, 84, -101, -92, 98, -54, -95]);
  for (let e2 = 0; e2 < 64; e2++) qe[e2] = Math.round(127 * Math.sin(e2 * Math.PI / 32));
  N.undefinedCC21, N.undefinedCC24, N.undefinedCC20, N.undefinedCC25, N.undefinedCC21LSB, N.undefinedCC26, N.undefinedCC22, N.undefinedCC27, N.undefinedCC23, N.undefinedCC28;
  function Ge(e2, t2) {
    let s2 = e2.getRawData(), n2 = s2 && me(s2), i2 = e2.sampleLength * k[t2];
    return (n2?.kind === "points" || n2?.kind === "wav" && n2.channels === 1) && n2.format === t2 && n2.data.length >= i2 ? n2.data.subarray(0, i2) : void 0;
  }
  function Ue(e2) {
    let t2 = e2.isDecoded, s2 = e2.getPlayableAudio();
    if (!t2) e2.releaseDecoded();
    return s2;
  }
  function Ke(e2, t2) {
    let s2 = Ge(e2, t2);
    if (s2) return { data: s2, format: t2, silent: false };
    let n2 = Ue(e2), i2 = w(t2);
    return { data: S([n2 ?? new Float32Array(1)], i2), format: i2, silent: n2 === void 0 };
  }
  function ze(e2, t2) {
    return (e2 >> t2 & 1) > 0;
  }
  function He(e2) {
    return +!!e2;
  }
  let Je = new Uint16Array(128);
  for (let e2 = 0; e2 < 128; e2++) Je[e2] = e2 <= 64 ? e2 * 128 : Math.round(8192 + 8192 * (e2 - 64) / 63);
  let Ve = new Uint16Array(16384);
  for (let e2 = 0; e2 < 16384; e2++) Ve[e2] = e2 <= 8192 ? e2 : Math.round(8192 + 8192 * (e2 - 8192) / 8191);
  let je = new Float32Array(16385), Ye = new Float32Array(16385);
  je[0] = 0, je[je.length - 1] = 1, Ye[0] = 0, Ye[Ye.length - 1] = 1;
  for (let e2 = 1; e2 < 16384; e2++) {
    let t2 = Math.min(1, -400 / 960 * Math.log(e2 / (je.length - 1)) / Math.LN10);
    Ye[e2] = 1 - t2, je[je.length - 1 - e2] = t2;
  }
  var We = class {
    type;
    tables = Array();
    constructor(e2) {
      this.type = e2;
    }
    static fromType(e2) {
      let t2 = st[e2];
      if (t2) return t2;
      let s2 = nt.get(e2);
      if (!s2) s2 = new tt(e2), nt.set(e2, s2);
      return s2;
    }
    isIdentical(e2) {
      return e2 === this || e2.type === this.type && this.type !== K.custom;
    }
    toString() {
      return Object.keys(K).find((e2) => K[e2] === this.type) ?? this.type.toString();
    }
    buildTables() {
      for (let e2 = 0; e2 < 4; e2++) {
        let t2 = !!(e2 & 2), s2 = !!(e2 & 1), n2 = new Float32Array(16385);
        for (let e3 = 0; e3 <= 16384; e3++) {
          let i2 = e3 / 16384;
          n2[e3] = this.evaluate(s2 ? 1 - i2 : i2, t2);
        }
        this.tables[e2] = n2;
      }
    }
  }, $e = class extends We {
    constructor() {
      super(K.linear), this.buildTables();
    }
    evaluate(e2, t2) {
      return t2 ? e2 * 2 - 1 : e2;
    }
  }, Ze = class extends We {
    constructor() {
      super(K.concave), this.buildTables();
    }
    evaluate(e2, t2) {
      if (t2 && (e2 = e2 * 2 - 1) < 0) return -je[Math.trunc(e2 * -16384)];
      return je[Math.trunc(e2 * 16384)];
    }
  }, Xe = class extends We {
    constructor() {
      super(K.convex), this.buildTables();
    }
    evaluate(e2, t2) {
      if (t2 && (e2 = e2 * 2 - 1) < 0) return -Ye[Math.trunc(e2 * -16384)];
      return Ye[Math.trunc(e2 * 16384)];
    }
  }, et = class extends We {
    constructor() {
      super(K.switch), this.buildTables();
    }
    evaluate(e2, t2) {
      return e2 = +(e2 >= 0.5), t2 ? e2 * 2 - 1 : e2;
    }
    buildTables() {
      for (let e2 = 0; e2 < 4; e2++) {
        let t2 = !!(e2 & 2), s2 = !!(e2 & 1), n2 = new Float32Array(16385);
        for (let e3 = 0; e3 <= 16384; e3++) {
          let i2 = e3 >= 8192 !== s2;
          n2[e3] = this.evaluate(+!!i2, t2);
        }
        this.tables[e2] = n2;
      }
    }
  }, tt = class extends We {
    constructor(e2) {
      super(e2), this.buildTables();
    }
    evaluate() {
      return 0;
    }
  };
  let st = [new $e(), new Ze(), new Xe(), new et()], nt = /* @__PURE__ */ new Map(), it, rt = /* @__PURE__ */ new WeakMap();
  var at = class e2 extends We {
    name;
    linkedTo = Array();
    data;
    constructor(t2, s2 = "") {
      super(K.custom), this.name = s2, it ? (this.data = it, it = void 0) : this.data = e2.pack(t2);
    }
    get useCount() {
      return this.linkedTo.length;
    }
    get points() {
      let e3 = rt.get(this);
      if (!e3) {
        let t2 = this.pointCount, s2 = Array(t2);
        for (let e4 = 0; e4 < t2; e4++) s2[e4] = Object.freeze({ x: this.data[33 + e4], y: this.data[33 + t2 + e4] });
        e3 = Object.freeze(s2), rt.set(this, e3);
      }
      return e3;
    }
    get pointCount() {
      return this.data.length - 33 >> 1;
    }
    static read(t2, s2, n2) {
      let i2 = new Uint16Array(33 + 2 * s2);
      for (let e3 = 0; e3 < s2; e3++) {
        let n3 = l(t2, 2), r2 = l(t2, 2);
        if (n3 > 16384 || r2 > 16384) throw Error(`Custom curve point ${e3} (${n3}, ${r2}) is out of range!`);
        i2[33 + e3] = n3, i2[33 + s2 + e3] = r2;
      }
      return e2.finishPacked(i2), e2.fromPacked(i2, n2);
    }
    static copyFrom(t2) {
      return e2.fromPacked(t2.data, t2.name);
    }
    static fromPacked(t2, s2) {
      return it = t2, new e2([], s2);
    }
    static pack(t2) {
      if (t2.length > 65535) throw Error(`A custom curve can have at most 65535 points, got ${t2.length}.`);
      let s2 = t2.length, n2 = new Uint16Array(33 + 2 * s2);
      for (let e3 = 0; e3 < s2; e3++) {
        let { x: x2, y: y2 } = t2[e3];
        if (!Number.isInteger(x2) || !Number.isInteger(y2) || x2 < 0 || x2 > 16384 || y2 < 0 || y2 > 16384) throw Error(`Custom curve point ${e3} (${x2}, ${y2}) is out of range.`);
        n2[33 + e3] = x2, n2[33 + s2 + e3] = y2;
      }
      return e2.finishPacked(n2), n2;
    }
    static finishPacked(e3) {
      let t2 = e3.length - 33 >> 1;
      if (t2 < 2) throw Error(`A custom curve needs at least 2 points, got ${t2}.`);
      for (let s3 = 1; s3 < t2; s3++) {
        let t3 = e3[33 + s3];
        if (t3 < e3[33 + s3 - 1]) throw Error(`Custom curve point ${s3} goes back in x (${e3[33 + s3 - 1]} to ${t3}).`);
      }
      let s2 = -1;
      for (let n2 = 0; n2 < 33; n2++) {
        let i2 = n2 * 512;
        while (s2 < t2 - 1 && e3[33 + s2 + 1] <= i2) s2++;
        e3[n2] = s2 + 1;
      }
    }
    linkTo(e3) {
      this.linkedTo.push(e3);
    }
    unlinkFrom(e3) {
      let t2 = this.linkedTo.indexOf(e3);
      t2 === -1 ? P.warn(`Cannot unlink ${"soundBankInfo" in e3 ? "the default modulators" : e3.name} from curve ${this.toString()}: not linked.`) : this.linkedTo.splice(t2, 1);
    }
    setPoints(t2) {
      this.data = e2.pack(t2), rt.delete(this);
    }
    isIdentical(t2) {
      if (t2 === this) return true;
      if (!(t2 instanceof e2)) return false;
      let s2 = this.data, n2 = t2.data;
      if (s2 === n2) return true;
      if (s2.length !== n2.length) return false;
      for (let e3 = 33; e3 < s2.length; e3++) if (s2[e3] !== n2[e3]) return false;
      return true;
    }
    getY(e3) {
      let t2 = this.data, s2 = t2.length - 33 >> 1, n2 = s2 - 1, i2 = 33 + s2, r2 = e3 >> 9, a2 = t2[r2] - 1, o2 = r2 < 32 ? t2[r2 + 1] - 1 : n2;
      while (a2 < o2) {
        let s3 = a2 + o2 + 1 >> 1;
        t2[33 + s3] <= e3 ? a2 = s3 : o2 = s3 - 1;
      }
      if (a2 < 0) return t2[i2];
      if (a2 === n2) return t2[i2 + n2];
      let l2 = t2[33 + a2], c2 = t2[i2 + a2];
      return c2 + (t2[i2 + a2 + 1] - c2) * (e3 - l2) / (t2[33 + a2 + 1] - l2);
    }
    getValue(e3, t2, s2) {
      let n2 = s2 ? 16384 - e3 : e3, i2 = this.getY(n2);
      return Math.fround(t2 ? (i2 - 8192) / 8192 : i2 / 16384);
    }
    toString() {
      return this.name || `Custom curve (${this.pointCount} points)`;
    }
    write(e3) {
      let t2 = this.pointCount;
      b(e3, this.name, 40), p(e3, t2);
      for (let s2 = 0; s2 < t2; s2++) p(e3, this.data[33 + s2]), p(e3, this.data[33 + t2 + s2]);
    }
    evaluate(e3, t2) {
      return this.getValue(Math.round(e3 * 16384), t2, false);
    }
  }, ot = class e2 {
    isBipolar;
    isNegative;
    index;
    isCC;
    user;
    storedCurve;
    constructor(e3 = U.noController, t2 = K.linear, s2 = false, n2 = false, i2 = false) {
      this.isBipolar = n2, this.isNegative = i2, this.index = e3, this.isCC = s2, this.storedCurve = "number" == typeof t2 ? We.fromType(t2) : t2;
    }
    get curve() {
      return this.storedCurve;
    }
    set curve(e3) {
      let t2 = this.user;
      if (t2) {
        if (this.storedCurve instanceof at) this.storedCurve.unlinkFrom(t2);
        if (e3 instanceof at) e3.linkTo(t2);
      }
      this.storedCurve = e3;
    }
    get curveType() {
      return this.curve.type;
    }
    set curveType(e3) {
      this.curve = We.fromType(e3);
    }
    get sourceName() {
      return this.isCC ? Object.keys(N).find((e3) => N[e3] === this.index) ?? this.index.toString() : Object.keys(U).find((e3) => U[e3] === this.index) ?? this.index.toString();
    }
    static fromSourceEnum(t2) {
      let s2 = ze(t2, 9), n2 = ze(t2, 8), i2 = ze(t2, 7), r2 = t2 & 127, a2 = t2 >> 10 & 63;
      return new e2(r2, a2, i2, s2, n2);
    }
    static copyFrom(t2) {
      let s2 = t2.curve;
      return new e2(t2.index, s2 instanceof at && Object.isFrozen(s2) ? at.copyFrom(s2) : s2, t2.isCC, t2.isBipolar, t2.isNegative);
    }
    toString() {
      return `${this.sourceName} ${this.curve.toString()} ${this.isBipolar ? "bipolar" : "unipolar"} ${this.isNegative ? "negative" : "positive"}`;
    }
    toSourceEnum() {
      return this.curveType << 10 | He(this.isBipolar) << 9 | He(this.isNegative) << 8 | He(this.isCC) << 7 | this.index;
    }
    isIdentical(e3) {
      return this.index === e3.index && this.isNegative === e3.isNegative && this.isCC === e3.isCC && this.isBipolar === e3.isBipolar && this.curve.isIdentical(e3.curve);
    }
    isController(e3) {
      return this.isCC && this.index === e3;
    }
    getValue(e3, t2, s2) {
      let n2;
      if (this.isCC) n2 = Je[e3.midiControllers[this.index] >> 7];
      else switch (this.index) {
        default:
          n2 = 16384;
          break;
        case U.noteOnVelocity:
          n2 = Je[s2.velocity];
          break;
        case U.noteOnKeyNum:
          n2 = Je[s2.targetKey];
          break;
        case U.polyPressure:
          n2 = Je[e3.polyPressures[s2.midiNote]];
          break;
        case U.channelPressure:
          n2 = Je[e3.midiParameters.pressure];
          break;
        case U.pitchWheel:
          n2 = Ve[t2];
          break;
        case U.pitchWheelRange:
          n2 = Ve[Math.min(16383, Math.floor(e3.midiParameters.pitchWheelRange * 128))];
          break;
        case U.modulationDepthRange:
          n2 = Ve[Math.min(16383, Math.round(e3.midiParameters.modulationDepth * 1.28) * 8)];
      }
      let i2 = this.storedCurve;
      return i2 instanceof at ? i2.getValue(n2, this.isBipolar, this.isNegative) : i2.tables[(this.isBipolar ? 2 : 0) | (this.isNegative ? 1 : 0)][n2];
    }
  };
  function lt(e2, t2, s2, n2, i2) {
    return new ot(i2, e2, n2, t2, s2).toSourceEnum();
  }
  let ct = lt(K.linear, true, false, true, N.filterResonance), ut = lt(K.switch, false, false, true, N.filterResonance);
  var J = class e2 {
    destination;
    transformAmount = 0;
    transformType = 0;
    primarySource;
    secondarySource;
    constructor(e3 = new ot(), t2 = new ot(), s2 = q.invalid, n2 = 0, i2 = 0) {
      this.primarySource = e3, this.secondarySource = t2, this.destination = s2, this.transformAmount = n2, this.transformType = i2;
    }
    get usesCustomCurve() {
      return this.primarySource.curveType === K.custom || this.secondarySource.curveType === K.custom;
    }
    get isMissingCurve() {
      return this.primarySource.curveType === K.custom && !(this.primarySource.curve instanceof at) || this.secondarySource.curveType === K.custom && !(this.secondarySource.curve instanceof at);
    }
    get destinationName() {
      return Object.keys(q).find((e3) => q[e3] === this.destination);
    }
    static isIdentical(e3, t2, s2 = false) {
      return e3.primarySource.isIdentical(t2.primarySource) && e3.secondarySource.isIdentical(t2.secondarySource) && e3.destination === t2.destination && e3.transformType === t2.transformType && (!s2 || e3.transformAmount === t2.transformAmount);
    }
    static getLatestOnly(t2) {
      return t2.filter((s2, n2) => !t2.some((t3, i2) => i2 > n2 && e2.isIdentical(s2, t3)));
    }
    static copyFrom(t2) {
      return new e2(ot.copyFrom(t2.primarySource), ot.copyFrom(t2.secondarySource), t2.destination, t2.transformAmount, t2.transformType);
    }
    static checkAddable(e3, t2 = []) {
      let s2 = /* @__PURE__ */ new Set();
      for (let n2 of e3) {
        if (Object.isFrozen(n2)) throw Error("The standard default modulators are for comparing only. Add copies of them instead, and the custom curves of the copies to the sound bank.");
        if (s2.has(n2) || !t2.includes(n2) && (n2.primarySource.user || n2.secondarySource.user)) throw Error(vt);
        s2.add(n2);
      }
    }
    linkCurves(e3) {
      if (this.primarySource.user || this.secondarySource.user) throw Error(vt);
      for (let t2 of [this.primarySource, this.secondarySource]) t2.user = e3, t2.curve instanceof at && t2.curve.linkTo(e3);
    }
    unlinkCurves() {
      for (let e3 of [this.primarySource, this.secondarySource]) {
        let t2 = e3.user;
        if (t2) {
          if (e3.curve instanceof at) e3.curve.unlinkFrom(t2);
          e3.user = void 0;
        }
      }
    }
    toString() {
      return `Source: ${this.primarySource.toString()}
Secondary source: ${this.secondarySource.toString()}
to: ${this.destinationName}
amount: ${this.transformAmount}` + (this.transformType === 2 ? "absolute value" : "");
    }
    write(e3, t2, s2 = false) {
      p(e3, this.primarySource.toSourceEnum()), p(e3, this.destination), p(e3, this.transformAmount), p(e3, this.secondarySource.toSourceEnum()), p(e3, s2 && this.usesCustomCurve ? this.transformType | 32768 : this.transformType);
      if (!t2) return;
      t2.mod++;
    }
    writeExtended(e3, t2) {
      let s2 = this.primarySource, n2 = this.secondarySource;
      d(e3, s2.curveType === K.custom ? t2(s2.curve) : 0), d(e3, n2.curveType === K.custom ? t2(n2.curve) : 0), d(e3, 0), d(e3, 0);
    }
    sumTransform(t2) {
      let s2 = e2.copyFrom(this);
      return s2.transformAmount += t2.transformAmount, s2;
    }
  };
  let pt = /* @__PURE__ */ new Set([U.noController, U.noteOnVelocity, U.noteOnKeyNum, U.polyPressure, U.channelPressure, U.pitchWheel, U.pitchWheelRange, U.modulationDepthRange]), dt = (e2) => e2.isCC ? e2.index === 0 || e2.index === 6 || e2.index === 32 || e2.index === 38 || e2.index >= 98 && e2.index <= 101 || e2.index >= 120 : !pt.has(e2.index);
  var ht = class extends J {
    constructor(e2, t2, s2, n2, i2) {
      super(ot.fromSourceEnum(e2), ot.fromSourceEnum(t2), s2, n2, i2);
      if (this.destination > Se || dt(this.primarySource) || dt(this.secondarySource)) this.destination = q.invalid;
    }
  };
  let gt = [new ht(lt(K.concave, false, true, false, U.noteOnVelocity), 0, q.initialAttenuation, 960, 0), new ht(129, U.modulationDepthRange, q.vibLfoToPitch, 1600, 0), new ht(lt(K.concave, false, true, true, N.mainVolume), 0, q.initialAttenuation, 960, 0), new ht(526, 16, q.fineTune, 12700, 0), new ht(650, 0, q.pan, 500, 0), new ht(lt(K.concave, false, true, true, N.expression), 0, q.initialAttenuation, 960, 0), new ht(219, 0, q.reverbEffectsSend, 1e3, 0), new ht(221, 0, q.chorusEffectsSend, 1e3, 0)], At = (e2, t2) => new at(t2.map(([e3, y2]) => ({ x: Je[e3], y: y2 })), e2), mt = At("Attack time", [[0, 0], [64, 8192], [69, 8192], [70, 8260], [72, 8453], [74, 8661], [77, 8988], [81, 9444], [87, 10149], [95, 11112], [105, 12337], [119, 14075], [127, 15074]]), ft = At("Decay and release time", [[0, 0], [64, 8192], [65, 8263], [66, 8290], [67, 8297], [110, 8297], [111, 8309], [113, 8387], [114, 8434], [115, 8488], [116, 8548], [117, 8618], [118, 8697], [119, 8789], [120, 8896], [121, 9023], [122, 9176], [123, 9363], [124, 9601], [125, 9919], [126, 10384], [127, 11205]]), yt = (e2, t2, s2) => new J(new ot(e2, t2, true, true), new ot(), s2, 9600), bt = [yt(N.attackTime, mt, q.attackVolEnv), yt(N.decayTime, ft, q.decayVolEnv), yt(N.releaseTime, ft, q.releaseVolEnv), new ht(lt(K.linear, true, false, true, N.brightness), 0, q.initialFilterFc, 4800, 0), new ht(ct, ut, q.filterQOffset, 250, 0), new ht(lt(K.switch, false, false, true, N.softPedal), 0, q.initialFilterFc, -1200, 0), new ht(222, 0, q.variationEffectsSend, 1e3, 0)], vt = "This modulator already belongs to a zone or to the default modulators. Add a copy instead.", It = Object.freeze([...gt, ...bt]);
  for (let e2 of It) Object.freeze(e2.primarySource.curve), Object.freeze(e2.secondarySource.curve), Object.freeze(e2.primarySource), Object.freeze(e2.secondarySource), Object.freeze(e2);
  function Ct(e2) {
    let t2 = /* @__PURE__ */ new Map(), s2 = (e3) => {
      let s3 = e3.curve;
      if (!(s3 instanceof at)) return ot.copyFrom(e3);
      let n2 = t2.get(s3);
      if (!n2) n2 = at.copyFrom(s3), t2.set(s3, n2);
      return new ot(e3.index, n2, e3.isCC, e3.isBipolar, e3.isNegative);
    };
    return { modulators: e2.map((e3) => new J(s2(e3.primarySource), s2(e3.secondarySource), e3.destination, e3.transformAmount, e3.transformType)), curves: [...t2.values()] };
  }
  function kt() {
    return Ct(It);
  }
  var wt = class {
    type;
    value = 0;
    constructor(e2, t2, s2 = true) {
      this.type = e2;
      if (t2 === void 0) throw Error("No value provided.");
      this.value = Math.round(t2);
      if (s2) {
        let t3 = De[e2];
        if (t3 !== void 0) this.value = Math.max(t3.min, Math.min(t3.max, this.value));
      }
    }
    write(e2) {
      p(e2, this.type), p(e2, this.value);
    }
    toString() {
      return `${Object.keys(q).find((e2) => q[e2] === this.type)}: ${this.value}`;
    }
  };
  let Et = 5, Bt = 0.4, St = () => new ht(ct, ut, q.filterQOffset, 0, 0);
  function _t(e2) {
    return e2.some((e3) => !Yt(e3) && e3.destination === q.initialFilterQ && e3.primarySource.isController(N.filterResonance) && e3.primarySource.curveType <= K.switch && e3.secondarySource.curveType <= K.switch);
  }
  function Qt(e2) {
    return e2.isController(N.attackTime) || e2.isController(N.decayTime) || e2.isController(N.releaseTime);
  }
  function xt(e2) {
    if (e2.transformType !== 0 || e2.secondarySource.toSourceEnum() !== 0) return false;
    let t2 = e2.primarySource.toSourceEnum();
    return t2 === 219 && e2.destination === q.reverbEffectsSend || t2 === 221 && e2.destination === q.chorusEffectsSend;
  }
  let Dt = 32;
  function Mt(e2) {
    return !e2.isCC && e2.index === U.modulationDepthRange;
  }
  function Lt(e2) {
    return e2.destination === q.modLfoToPitch || e2.destination === q.vibLfoToPitch;
  }
  function Tt(e2) {
    if (!e2.primarySource.isController(N.modulationWheel) || e2.secondarySource.toSourceEnum() !== 0 || !Lt(e2) || e2.transformAmount < -1023 || e2.transformAmount > 1023) return;
    e2.secondarySource.index = U.modulationDepthRange, e2.transformAmount *= Dt;
  }
  function Rt(e2) {
    if (Mt(e2.primarySource)) return;
    if (!Mt(e2.secondarySource)) return e2;
    if (!e2.primarySource.isController(N.modulationWheel) || !Lt(e2) || e2.secondarySource.toSourceEnum() !== U.modulationDepthRange) return;
    let t2 = J.copyFrom(e2);
    return t2.secondarySource.index = U.noController, t2.secondarySource.curveType = K.linear, t2.secondarySource.isBipolar = false, t2.secondarySource.isNegative = false, t2.transformAmount = Math.max(-1023, Math.min(1023, Math.round(e2.transformAmount / Dt))), t2;
  }
  function Pt(e2) {
    return e2 <= q.endOper;
  }
  function Ot(e2) {
    return e2.sampleRate !== 0;
  }
  function Nt(e2, t2 = false) {
    return !Yt(e2, t2) && e2.destination <= q.endOper && !e2.usesCustomCurve && Rt(e2) !== void 0;
  }
  function Ft(e2) {
    return Math.max(-32768, Math.min(1e3, e2 * Et));
  }
  function qt(e2) {
    return Math.round(e2 / Et);
  }
  function Gt(e2) {
    return Math.round(e2 * Bt);
  }
  function Ut(e2, t2 = false) {
    let s2 = Array();
    for (let n2 of e2) {
      if (!Nt(n2, t2)) continue;
      let e3 = Rt(n2) ?? n2, i2 = xt(e3) ? qt(e3.transformAmount) : e3.transformAmount;
      if (i2 === e3.transformAmount) s2.push(e3);
      else {
        let t3 = J.copyFrom(e3);
        t3.transformAmount = i2, s2.push(t3);
      }
    }
    return s2;
  }
  function Kt(e2) {
    let t2 = [...e2.defaultModulators];
    for (let e3 of It) {
      let s2 = t2.findIndex((t3) => J.isIdentical(e3, t3, true));
      if (s2 === -1) return true;
      t2.splice(s2, 1);
    }
    return t2.length > 0;
  }
  function zt(e2) {
    return e2.isGMGSDrum ? 128 : Math.max(0, Math.min(127, e2.bankMSB === 0 ? e2.bankLSB : e2.bankMSB));
  }
  function Ht(e2) {
    for (let t2 of e2) {
      Tt(t2);
      if (xt(t2)) t2.transformAmount = Ft(t2.transformAmount);
    }
  }
  function Jt(e2) {
    if (e2.length === 0) return { modulators: [], curves: [] };
    let t2 = kt(), s2 = e2.filter((e3) => !Yt(e3)), n2 = s2.some((e3) => Qt(e3.primarySource) || Qt(e3.secondarySource)), i2 = s2.some((e3) => e3.primarySource.isController(N.variationDepth) || e3.secondarySource.isController(N.variationDepth)), r2 = t2.modulators.filter((e3) => e3.destination === q.variationEffectsSend ? !i2 : !n2 && Qt(e3.primarySource));
    return { modulators: r2, curves: t2.curves.filter((e3) => r2.some((t3) => t3.primarySource.curve === e3 || t3.secondarySource.curve === e3)) };
  }
  function Vt(e2, t2, s2 = false) {
    let n2 = e2.filter((e3) => Nt(e3, s2));
    return { lost: e2.filter((e3) => {
      if (Yt(e3, s2)) return false;
      if (!Nt(e3, s2)) return !t2.some((t3) => J.isIdentical(t3, e3, true));
      if (!Mt(e3.secondarySource)) return false;
      let n3 = J.copyFrom(Rt(e3) ?? e3);
      Tt(n3);
      return !J.isIdentical(n3, e3, true);
    }), added: t2.filter((t3) => !e2.some((e3) => J.isIdentical(t3, e3, true))).length, changedSends: n2.filter((e3) => xt(e3) && Ft(qt(e3.transformAmount)) !== e3.transformAmount).length };
  }
  let jt = new Set(Object.values(q));
  jt.delete(q.invalid), jt.delete(q.endOper);
  function Yt(e2, t2 = false) {
    return !jt.has(e2.destination) || Me.has(e2.destination) || t2 && Qe.has(e2.destination) || e2.transformType !== Le.linear && e2.transformType !== Le.absolute || [e2.primarySource, e2.secondarySource].some((e3) => e3.curveType > K.custom || dt(e3));
  }
  let Wt = (e2) => `Sample decoding error in "${e2}". The data is damaged or unsupported, or BasicSoundBank.ready wasn't awaited.`, $t = (e2) => `Sample "${e2}" has no audio data. It was loaded without sample data or its data was released.`;
  var Zt = class {
    name;
    sampleRate;
    originalKey;
    pitchCorrection;
    linkedSample;
    sampleType;
    loopStart;
    loopEnd;
    linkedTo = [];
    rawData;
    audioData;
    length = 0;
    decodeFailed = false;
    constructor(e2, t2, s2, n2, i2, r2, a2) {
      this.name = e2, this.sampleRate = t2, this.originalKey = s2, this.pitchCorrection = n2, this.loopStart = r2, this.loopEnd = a2, this.sampleType = i2;
    }
    get hasData() {
      return this.audioData !== void 0 || this.rawData !== void 0;
    }
    get sampleLength() {
      return this.length;
    }
    get isLinked() {
      return this.sampleType === G.rightSample || this.sampleType === G.leftSample || this.sampleType === G.linkedSample;
    }
    get useCount() {
      return this.linkedTo.length;
    }
    get isDecoded() {
      return this.audioData !== void 0;
    }
    getRawData() {
      return this.rawData;
    }
    setRawData(e2, t2 = 0) {
      this.rawData = e2, this.audioData = void 0, this.length = e2 instanceof Int16Array ? e2.length : t2, this.decodeFailed = false;
    }
    releaseData() {
      this.audioData = void 0, this.rawData = void 0, this.decodeFailed = false;
    }
    releaseDecoded() {
      return this.audioData && this.rawData ? (this.audioData = void 0, true) : false;
    }
    resampleData(e2) {
      if (!(e2 > 0)) throw Error(`Invalid sample rate: ${e2}. It must be above 0.`);
      if (this.sampleRate === 0) return;
      let t2 = this.getPlayableAudio();
      if (!t2) return;
      let s2 = e2 / this.sampleRate, n2 = new Float32Array(Math.max(Math.min(1, t2.length), Math.floor(t2.length * s2)));
      for (let e3 = 0; e3 < n2.length; e3++) n2[e3] = t2[Math.floor(e3 * (1 / s2))];
      this.loopStart = Math.floor(this.loopStart * s2), this.loopEnd = Math.floor(this.loopEnd * s2), this.setAudioData(n2, e2);
    }
    setSampleType(e2) {
      if ((e2 & 32768) > 0) throw Error("ROM samples are not supported.");
      this.sampleType = e2;
      if (!this.isLinked) {
        if (this.linkedSample) this.linkedSample.linkedSample = void 0, this.linkedSample.sampleType = e2;
        this.linkedSample = void 0;
      }
    }
    unlinkSample() {
      this.setSampleType(G.monoSample);
    }
    setLinkedSample(e2, t2) {
      if (e2.linkedSample) throw Error(`${e2.name} is linked to ${e2.linkedSample.name}. Unlink it first.`);
      if (this === e2) throw Error(`${e2.name} cannot be linked to itself.`);
      if (t2 !== G.leftSample && t2 !== G.rightSample && t2 !== G.linkedSample) throw Error("Invalid sample type: " + t2);
      this.linkedSample = e2, e2.linkedSample = this;
      switch (t2) {
        case G.leftSample:
          this.setSampleType(G.leftSample), e2.setSampleType(G.rightSample);
          break;
        case G.rightSample:
          this.setSampleType(G.rightSample), e2.setSampleType(G.leftSample);
          break;
        case G.linkedSample:
          this.setSampleType(G.linkedSample), e2.setSampleType(G.linkedSample);
      }
    }
    linkTo(e2) {
      this.linkedTo.push(e2);
    }
    unlinkFrom(e2) {
      let t2 = this.linkedTo.indexOf(e2);
      t2 === -1 ? P.warn(`Cannot unlink ${e2.name} from ${this.name}: not linked.`) : this.linkedTo.splice(t2, 1);
    }
    getAudioData() {
      if (!this.hasData) throw Error($t(this.name));
      let e2 = this.getPlayableAudio();
      if (!e2) throw Error(Wt(this.name));
      return e2;
    }
    getPlayableAudio() {
      if (this.audioData || this.decodeFailed) return this.audioData;
      if (this.rawData) try {
        return this.audioData = function(e2, t2) {
          let s2 = me(e2);
          if ((s2.kind === "wav" || s2.kind === "vorbis") && s2.channels !== 1) throw Error(`Expected one channel, got ${s2.channels}.`);
          let [n2] = fe(e2);
          if (n2.length === t2) return n2;
          let i2 = new Float32Array(t2);
          return i2.set(n2.subarray(0, t2)), i2;
        }(this.rawData, this.length), this.audioData;
      } catch (e2) {
        P.warn(`${Wt(this.name)} Reason: ${e2.message}`);
      }
      else P.warn(`${$t(this.name)} It plays as silence.`);
      this.decodeFailed = true;
    }
    setAudioData(e2, t2) {
      this.rawData = void 0, this.audioData = e2, this.length = e2.length, this.sampleRate = t2, this.decodeFailed = false;
    }
  }, Xt = class extends class {
  } {
    constructor() {
      super("", 44100, 60, 0, G.monoSample, 0, 0);
    }
  };
  let es = 32768;
  var ts = class extends class {
  } {
    linkedSampleIndex;
    constructor(e2, t2, s2, n2, i2, r2, a2, o2) {
      super(e2, t2, s2, n2, r2, a2, o2), this.linkedSampleIndex = i2;
    }
    getLinkedSample(e2) {
      if (this.linkedSample || !this.isLinked) return;
      let t2 = e2[this.linkedSampleIndex];
      t2 ? t2.linkedSample ? (P.info(`%cInvalid linked sample for ${this.name}: ${t2.name} is already linked to ${t2.linkedSample.name}`, C.warn), this.unlinkSample()) : t2 === this ? (P.info(`%cInvalid linked sample for ${this.name}: linked to itself.`, C.warn), this.unlinkSample()) : e2[t2.linkedSampleIndex] === this ? this.setLinkedSample(t2, this.sampleType) : (P.info(`%cInvalid linked sample for ${this.name}: ${t2.name} doesn't link back to it.`, C.warn), this.unlinkSample()) : (P.info(`%cInvalid linked sample for ${this.name}. Setting to mono.`, C.warn), this.unlinkSample());
    }
  };
  function ss(e2, t2, s2, n2, i2) {
    let r2 = e2.currentIndex, a2 = f(e2, 20);
    if (i2 && a2.length === 20) a2 += m(i2, 20, r2);
    let o2 = l(e2, 4), u2 = l(e2, 4), p2 = l(e2, 4), d2 = l(e2, 4), h2 = l(e2, 4), g2 = e2[e2.currentIndex++];
    if (g2 > 127) g2 = 60;
    let y2 = function(e3) {
      return e3 > 127 ? e3 - 256 : e3;
    }(e2[e2.currentIndex++]), b2 = l(e2, 2), v2 = l(e2, 2), I2;
    if (i2) {
      b2 |= c(i2, 2, r2 + 42) << 16;
      if (n2) o2 += c(i2, 4, r2 + 20) * 4294967296, u2 += c(i2, 4, r2 + 24) * 4294967296, I2 = c(i2, 4, r2 + 36);
    }
    let C2 = !(t2 instanceof A), k2 = !n2 && !C2 && (v2 & 16) > 0;
    if (!n2 && !k2) p2 = Math.max(0, p2 - o2), d2 = Math.max(0, d2 - o2);
    let w2 = new ts(a2, h2, g2, y2, b2, v2 & ~(16 | (n2 ? es : 0)), p2, d2);
    if (h2 === 0) P.warn(`Sample ${a2} is invalid: Sample rate is 0 Hz.`);
    let E2;
    if (C2 || n2 || k2) E2 = t2.subarray(o2, u2);
    else {
      let { buffer: e3, byteOffset: s3, length: n3 } = t2;
      E2 = new Int16Array(e3, s3, Math.floor(n3 / 2)).subarray(o2, u2);
      let i3 = Math.max(0, u2 - o2);
      if (E2.length < i3 && !(v2 & 32768)) try {
        let e4 = new Int16Array(i3);
        e4.set(E2), E2 = e4;
      } catch {
        P.warn(`Sample ${a2} plays as silence: its ${i3} points don't fit in memory.`), E2 = new Int16Array(0);
      }
    }
    if (n2 && (o2 > u2 || u2 > t2.length)) P.warn(`Sample ${a2} is invalid: Data is not inside the smpl chunk.`), E2 = new Uint8Array(0), I2 = 0;
    if (s2.sampleData && s2.copySampleData) E2 = E2.slice();
    if (E2 instanceof Float32Array) w2.setAudioData(E2, h2);
    else if (E2 instanceof Int16Array) w2.setRawData(E2);
    else {
      let e3 = I2 ?? X(E2) ?? 0;
      if (s2.sampleData && E2.length > 0) {
        if (R(E2) === "other") P.warn(`Sample ${a2} plays as silence: Core can't play its data.`);
        else if (I2 === void 0 && e3 === 0) P.warn(`Sample ${a2} plays as silence: Its data has no sample points that core can read.`);
      }
      w2.setRawData(E2, e3);
    }
    if (!s2.sampleData) w2.releaseData();
    return w2;
  }
  var ns = class {
    velRange = { min: -1, max: 127 };
    keyRange = { min: -1, max: 127 };
    generators = [];
    storedModulators = Array();
    curveUser;
    get modulators() {
      return this.storedModulators;
    }
    get hasKeyRange() {
      return this.keyRange.min !== -1;
    }
    get hasVelRange() {
      return this.velRange.min !== -1;
    }
    get fineTuning() {
      let e2 = this.getGenerator(q.coarseTune, 0), t2 = this.getGenerator(q.fineTune, 0);
      return e2 * 100 + t2;
    }
    set fineTuning(e2) {
      let t2 = Math.trunc(e2 / 100), s2 = e2 % 100;
      this.setGenerator(q.coarseTune, t2), this.setGenerator(q.fineTune, s2);
    }
    addToGenerator(e2, t2, s2 = true) {
      let n2 = this.getGenerator(e2, De[e2].def);
      this.setGenerator(e2, t2 + n2, s2);
    }
    setGenerator(e2, t2, s2 = true) {
      switch (e2) {
        case q.sampleID:
        case q.sampleIDMSB:
          throw Error("Use setSample()");
        case q.instrument:
        case q.instrumentMSB:
          throw Error("Use setInstrument()");
        case q.velRange:
        case q.keyRange:
          throw Error("Set the range manually");
      }
      if (t2 === null) {
        this.generators = this.generators.filter((t3) => t3.type !== e2);
        return;
      }
      let n2 = this.generators.findIndex((t3) => t3.type === e2);
      n2 === -1 ? this.addGenerators(new wt(e2, t2, s2)) : this.generators[n2] = new wt(e2, t2, s2);
    }
    addGenerators(...e2) {
      for (let t2 of e2) switch (t2.type) {
        default:
          this.generators.push(t2);
          break;
        case q.invalid:
        case q.sampleID:
        case q.instrument:
        case q.sampleIDMSB:
        case q.instrumentMSB:
          break;
        case q.velRange:
          this.velRange.min = t2.value & 127, this.velRange.max = t2.value >> 8 & 127;
          break;
        case q.keyRange:
          this.keyRange.min = t2.value & 127, this.keyRange.max = t2.value >> 8 & 127;
      }
    }
    addModulators(...e2) {
      J.checkAddable(e2);
      if (this.curveUser) for (let t2 of e2) t2.linkCurves(this.curveUser);
      this.storedModulators.push(...e2);
    }
    deleteModulator(e2) {
      let t2 = this.storedModulators.indexOf(e2);
      return t2 !== -1 && (e2.unlinkCurves(), this.storedModulators.splice(t2, 1), true);
    }
    setModulators(e2) {
      J.checkAddable(e2, this.storedModulators);
      for (let e3 of this.storedModulators) e3.unlinkCurves();
      this.storedModulators = [], this.addModulators(...e2);
    }
    setCurveUser(e2) {
      this.curveUser = e2, this.linkCurves();
    }
    unlinkCurves() {
      for (let e2 of this.storedModulators) e2.unlinkCurves();
    }
    linkCurves() {
      let e2 = this.curveUser;
      if (!e2) return;
      for (let t2 of this.storedModulators) if (!t2.primarySource.user && !t2.secondarySource.user) t2.linkCurves(e2);
    }
    getGenerator(e2, t2) {
      return this.generators.find((t3) => t3.type === e2)?.value ?? t2;
    }
    copyFrom(e2) {
      this.generators = e2.generators.map((e3) => new wt(e3.type, e3.value, false)), this.setModulators(e2.modulators.map(J.copyFrom.bind(J))), this.velRange = { ...e2.velRange }, this.keyRange = { ...e2.keyRange };
    }
    getWriteGenerators(e2) {
      let t2 = this.generators.filter((e3) => e3.type !== q.sampleID && e3.type !== q.instrument && e3.type !== q.keyRange && e3.type !== q.velRange);
      if (!e2) throw Error("No bank provided! ");
      if (this.hasVelRange) t2.unshift(new wt(q.velRange, this.velRange.max << 8 | Math.max(this.velRange.min, 0), false));
      if (this.hasKeyRange) t2.unshift(new wt(q.keyRange, this.keyRange.max << 8 | Math.max(this.keyRange.min, 0), false));
      return t2;
    }
  };
  (class extends class {
  } {
    parent;
    child;
    linked;
    constructor(e2, t2, s2) {
      super(), this.parent = e2, this.child = t2, this.linked = s2, this.linkChild();
      if (s2) this.setCurveUser(e2);
    }
    linkChild() {
      if (this.linked) this.child.linkTo(this.parent);
    }
    unlinkChild() {
      if (this.linked) this.child.unlinkFrom(this.parent);
    }
    getWriteGenerators(e2) {
      let t2 = super.getWriteGenerators(e2), s2 = this.getChildList(e2).indexOf(this.child);
      if (s2 === -1) throw Error(`${this.child.name} does not exist in ${e2.soundBankInfo.name}! Cannot write the zone.`);
      if (s2 > 65535) t2.push(new wt(this.childMSBGenerator, s2 >>> 16, false));
      return t2.push(new wt(this.childGenerator, s2 & 65535, false)), t2;
    }
    setChild(e2) {
      this.unlinkChild(), this.child = e2, this.linkChild();
    }
  });
  var is = class extends class {
  } {
    useCount;
    childGenerator = q.sampleID;
    childMSBGenerator = q.sampleIDMSB;
    constructor(e2, t2, s2 = true) {
      super(e2, t2, s2), this.useCount = e2.useCount;
    }
    get parentInstrument() {
      return this.parent;
    }
    get sample() {
      return this.child;
    }
    set sample(e2) {
      this.setChild(e2);
    }
    getChildList(e2) {
      return e2.samples;
    }
  }, rs = class extends class {
  } {
    childGenerator = q.instrument;
    childMSBGenerator = q.instrumentMSB;
    constructor(e2, t2, s2 = true) {
      super(e2, t2, s2);
    }
    get parentPreset() {
      return this.parent;
    }
    get instrument() {
      return this.child;
    }
    set instrument(e2) {
      this.setChild(e2);
    }
    getChildList(e2) {
      return e2.instruments;
    }
  };
  let as = new Int16Array(_e);
  for (let e2 = 0; e2 < as.length; e2++) if (De[e2]) as[e2] = De[e2].def;
  function os(e2) {
    return !Qe.has(e2.destination);
  }
  var ls = class e2 {
    parentSoundBank;
    name = "";
    program = 0;
    bankMSB = 0;
    bankLSB = 0;
    isGMGSDrum = false;
    zones = [];
    globalZone;
    library = 0;
    genre = 0;
    morphology = 0;
    constructor(e3, t2 = new ns()) {
      this.parentSoundBank = e3, this.globalZone = t2, t2.setCurveUser(this);
    }
    get isDrum() {
      let e3 = this.parentSoundBank.isXGBank;
      return this.isGMGSDrum || e3 && Be.isXGDrum(this.bankMSB);
    }
    static isInRange(e3, t2) {
      return t2 >= e3.min && t2 <= e3.max;
    }
    static addUniqueModulators(e3, t2) {
      for (let s2 of t2) if (!e3.some((e4) => J.isIdentical(s2, e4))) e3.push(s2);
    }
    static subtractRanges(e3, t2) {
      return { min: Math.max(e3.min, t2.min), max: Math.min(e3.max, t2.max) };
    }
    delete() {
      for (let e3 of this.zones) e3.unlinkChild(), e3.unlinkCurves();
      this.globalZone.unlinkCurves();
    }
    restore() {
      for (let e3 of this.zones) e3.linkChild(), e3.linkCurves();
      this.globalZone.linkCurves();
    }
    deleteZone(e3) {
      let t2 = this.zones[e3];
      t2?.unlinkChild(), t2?.unlinkCurves(), this.zones.splice(e3, 1);
    }
    createZone(e3, t2 = true) {
      let s2 = new rs(this, e3, t2);
      return this.zones.push(s2), s2;
    }
    preload(e3, t2) {
      for (let s2 = e3; s2 < t2 + 1; s2++) for (let e4 = 0; e4 < 128; e4++) for (let t3 of this.getVoiceParameters(s2, e4)) t3.sample.getPlayableAudio();
    }
    matches(e3) {
      return z.matches(this, e3);
    }
    getVoiceParameters(t2, s2) {
      let n2 = Array(), i2 = this.parentSoundBank.effectiveDefaultModulators;
      for (let r2 of this.zones) {
        if (!e2.isInRange(r2.hasKeyRange ? r2.keyRange : this.globalZone.keyRange, t2) || !e2.isInRange(r2.hasVelRange ? r2.velRange : this.globalZone.velRange, s2)) continue;
        let a2 = r2.instrument;
        if (!a2 || a2.zones.length === 0) continue;
        let o2 = new Int16Array(_e);
        for (let e3 of this.globalZone.generators) Qe.has(e3.type) || (o2[e3.type] = e3.value);
        for (let e3 of r2.generators) Qe.has(e3.type) || (o2[e3.type] = e3.value);
        let l2 = J.getLatestOnly(r2.modulators.filter((e3) => os(e3)));
        e2.addUniqueModulators(l2, J.getLatestOnly(this.globalZone.modulators.filter((e3) => os(e3))));
        let c2 = J.getLatestOnly(a2.globalZone.modulators);
        for (let r3 of a2.zones) {
          if (!e2.isInRange(r3.hasKeyRange ? r3.keyRange : a2.globalZone.keyRange, t2) || !e2.isInRange(r3.hasVelRange ? r3.velRange : a2.globalZone.velRange, s2)) continue;
          let u2 = J.getLatestOnly(r3.modulators);
          e2.addUniqueModulators(u2, c2), e2.addUniqueModulators(u2, i2);
          for (let e3 of l2) {
            let t3 = u2.findIndex((t4) => J.isIdentical(e3, t4));
            t3 === -1 ? u2.push(e3) : u2[t3] = u2[t3].sumTransform(e3);
          }
          let p2 = new Int16Array(as);
          for (let e3 of a2.globalZone.generators) p2[e3.type] = e3.value;
          for (let e3 of r3.generators) p2[e3.type] = e3.value;
          for (let e3 = 0; e3 < p2.length; e3++) p2[e3] = Math.max(-32768, Math.min(32767, p2[e3] + o2[e3]));
          for (let e3 of xe) {
            let t3 = De[e3];
            if (p2[e3] < t3.min || p2[e3] > t3.max) p2[e3] = t3.def;
          }
          n2.push({ sample: r3.sample, generators: p2, modulators: u2 });
        }
      }
      return n2;
    }
    toMIDIString() {
      return z.toMIDIString(this);
    }
    toString() {
      return z.toFullMIDIString(this);
    }
    toFlattenedInstrument() {
      let t2 = (e3, t3) => {
        e3.push(...t3.filter((t4) => !e3.some((e4) => e4.type === t4.type)));
      }, s2 = (e3, t3) => {
        e3.push(...t3.filter((t4) => !e3.some((e4) => J.isIdentical(t4, e4))));
      }, n2 = new us();
      n2.name = this.name;
      let i2 = this.parentSoundBank.effectiveDefaultModulators, r2 = [], a2 = [], o2 = this.globalZone;
      r2.push(...o2.generators), a2.push(...J.getLatestOnly(o2.modulators.filter((e3) => os(e3))));
      let l2 = o2.keyRange, c2 = o2.velRange;
      for (let o3 of this.zones) {
        if (!o3.instrument) throw Error("No instrument in a preset zone.");
        let u2 = o3.keyRange;
        if (!o3.hasKeyRange) u2 = l2;
        let p2 = o3.velRange;
        if (!o3.hasVelRange) p2 = c2;
        let d2 = o3.generators.map((e3) => new wt(e3.type, e3.value, false));
        t2(d2, r2);
        let h2 = J.getLatestOnly(o3.modulators.filter((e3) => os(e3)));
        s2(h2, a2);
        let g2 = o3.instrument, A2 = g2.zones, m2 = [], f2 = [], y2 = g2.globalZone;
        m2.push(...y2.generators), f2.push(...J.getLatestOnly(y2.modulators));
        let b2 = y2.keyRange, v2 = y2.velRange;
        for (let r3 of A2) {
          if (!r3.sample) throw Error("No sample in an instrument zone.");
          let a3 = r3.keyRange;
          if (!r3.hasKeyRange) a3 = b2;
          let o4 = r3.velRange;
          if (!r3.hasVelRange) o4 = v2;
          a3 = e2.subtractRanges(a3, u2), o4 = e2.subtractRanges(o4, p2);
          if (a3.max < a3.min || o4.max < o4.min) continue;
          let l3 = r3.generators.map((e3) => new wt(e3.type, e3.value, false));
          t2(l3, m2);
          let c3 = J.getLatestOnly(r3.modulators);
          s2(c3, f2);
          let g3 = [...c3];
          for (let e3 of h2) {
            let t3 = g3.findIndex((t4) => J.isIdentical(e3, t4));
            if (t3 === -1) {
              let t4 = i2.find((t5) => J.isIdentical(e3, t5));
              g3.push(t4 ? t4.sumTransform(e3) : e3);
            } else g3[t3] = g3[t3].sumTransform(e3);
          }
          let A3 = l3.map((e3) => new wt(e3.type, e3.value));
          for (let e3 of d2) {
            if (e3.type === q.velRange || e3.type === q.keyRange || e3.type === q.instrument || e3.type === q.endOper || Qe.has(e3.type) || !Object.hasOwn(De, e3.type)) continue;
            let t3 = l3.findIndex((t4) => t4.type === e3.type);
            if (t3 === -1) {
              let t4 = De[e3.type].def + e3.value;
              A3.push(new wt(e3.type, t4));
            } else {
              let s3 = l3[t3].value + e3.value;
              A3[t3] = new wt(e3.type, s3);
            }
          }
          A3 = A3.filter((e3) => e3.type !== q.sampleID && e3.type !== q.keyRange && e3.type !== q.velRange && e3.type !== q.endOper && e3.type !== q.instrument && (!(e3.type in De) || e3.value !== De[e3.type].def));
          let y3 = n2.createZone(r3.sample, false);
          y3.keyRange = a3, y3.velRange = o4;
          if (y3.keyRange.min === 0 && y3.keyRange.max === 127) y3.keyRange.min = -1;
          if (y3.velRange.min === 0 && y3.velRange.max === 127) y3.velRange.min = -1;
          y3.addGenerators(...A3), y3.addModulators(...g3.map((e3) => J.copyFrom(e3)));
        }
      }
      return n2;
    }
    write(e3, t2, s2) {
      P.info(`%cWriting ${this.name}...`, C.info), b(e3.pdta, this.name.slice(0, 20), 20), b(e3.xdta, this.name.slice(20), 20), p(e3.pdta, this.program);
      let n2;
      if (s2 === "sfe") {
        n2 = Math.max(0, Math.min(127, this.bankMSB)) | Math.max(0, Math.min(127, this.bankLSB)) << 8;
        if (this.isGMGSDrum) n2 |= 128;
      } else n2 = zt(this);
      p(e3.pdta, n2), e3.xdta.currentIndex += 4, p(e3.pdta, t2 & 65535), p(e3.xdta, t2 >> 16), d(e3.pdta, this.library), d(e3.pdta, this.genre), d(e3.pdta, this.morphology), e3.xdta.currentIndex += 12;
    }
  };
  let cs = /* @__PURE__ */ new Set([q.velRange, q.keyRange, q.instrument, q.sampleID, q.exclusiveClass, q.endOper, q.sampleModes, q.startloopAddrsOffset, q.startloopAddrsCoarseOffset, q.endloopAddrsOffset, q.endloopAddrsCoarseOffset, q.startAddrsOffset, q.startAddrsCoarseOffset, q.endAddrOffset, q.endAddrsCoarseOffset, q.initialAttenuation, q.fineTune, q.coarseTune, q.keyNumToVolEnvHold, q.keyNumToVolEnvDecay, q.keyNumToModEnvHold, q.keyNumToModEnvDecay]);
  var us = class {
    name = "";
    zones = [];
    globalZone = new ns();
    linkedTo = [];
    constructor() {
      this.globalZone.setCurveUser(this);
    }
    get useCount() {
      return this.linkedTo.length;
    }
    createZone(e2, t2 = true) {
      let s2 = new is(this, e2, t2);
      return this.zones.push(s2), s2;
    }
    linkTo(e2) {
      this.linkedTo.push(e2);
      for (let e3 of this.zones) e3.useCount++;
    }
    unlinkFrom(e2) {
      let t2 = this.linkedTo.indexOf(e2);
      if (t2 === -1) {
        P.warn(`Cannot unlink ${e2.name} from ${this.name}: not linked.`);
        return;
      }
      this.linkedTo.splice(t2, 1);
      for (let e3 of this.zones) e3.useCount--;
    }
    deleteUnusedZones() {
      this.zones = this.zones.filter((e2) => {
        let t2 = e2.useCount > 0;
        if (!t2) e2.unlinkChild(), e2.unlinkCurves();
        return t2;
      });
    }
    delete() {
      if (this.useCount > 0) throw Error(`Cannot delete an instrument that is used by: ${this.linkedTo.map((e2) => e2.name).toString()}.`);
      for (let e2 of this.zones) e2.unlinkChild(), e2.unlinkCurves();
      this.globalZone.unlinkCurves();
    }
    restore() {
      for (let e2 of this.zones) e2.linkChild(), e2.linkCurves();
      this.globalZone.linkCurves();
    }
    deleteZone(e2, t2 = false) {
      let s2 = this.zones[e2];
      return --s2.useCount, s2.useCount < 1 || t2 ? (s2.unlinkChild(), s2.unlinkCurves(), this.zones.splice(e2, 1), true) : false;
    }
    globalize() {
      let e2 = this.globalZone;
      for (let t3 = 0; t3 <= q.overridingRootKey; t3++) {
        let s2 = t3;
        if (cs.has(s2)) continue;
        let n2 = De[s2];
        if (!n2) continue;
        let i2 = n2.def, r2;
        switch (s2) {
          default:
            break;
          case q.decayVolEnv:
            r2 = q.keyNumToVolEnvDecay;
            break;
          case q.holdVolEnv:
            r2 = q.keyNumToVolEnvHold;
            break;
          case q.decayModEnv:
            r2 = q.keyNumToModEnvDecay;
            break;
          case q.holdModEnv:
            r2 = q.keyNumToModEnvHold;
        }
        if (r2 !== void 0 && [e2, ...this.zones].some((e3) => e3.getGenerator(r2, void 0) !== void 0)) continue;
        let a2 = e2.getGenerator(s2, i2), o2 = this.zones.map((e3) => e3.getGenerator(s2, a2));
        if (o2.length === 0) continue;
        let l2 = /* @__PURE__ */ new Map(), c2 = o2[0], u2 = 0;
        for (let e3 of o2) {
          let t4 = (l2.get(e3) ?? 0) + 1;
          l2.set(e3, t4);
          if (t4 > u2) c2 = e3, u2 = t4;
        }
        e2.setGenerator(s2, c2 === i2 ? null : c2, false);
        for (let e3 = 0; e3 < this.zones.length; e3++) {
          let t4 = o2[e3];
          this.zones[e3].setGenerator(s2, t4 === c2 ? null : t4, false);
        }
      }
      let t2 = this.zones.length === 0 ? [] : this.zones[0].modulators.map((e3) => J.copyFrom(e3));
      for (let s2 of t2) {
        let t3 = true;
        for (let e3 of this.zones) if (t3 && !e3.modulators.find((e4) => J.isIdentical(e4, s2))) t3 = false;
        if (t3) {
          let t4 = e2.modulators.find((e3) => J.isIdentical(e3, s2));
          t4 ? t4.transformAmount = s2.transformAmount : e2.addModulators(J.copyFrom(s2));
          for (let e3 of this.zones) {
            let t5 = e3.modulators.find((e4) => J.isIdentical(e4, s2));
            if (t5 && t5.transformAmount === s2.transformAmount) e3.deleteModulator(t5);
          }
        }
      }
    }
    write(e2, t2) {
      P.info(`%cWriting ${this.name}...`, C.info), b(e2.pdta, this.name.slice(0, 20), 20), b(e2.xdta, this.name.slice(20), 20), p(e2.pdta, t2 & 65535), p(e2.xdta, t2 >>> 16);
    }
  };
  function ps(e2, t2, s2, n2, i2) {
    let r2 = n2 ? e2.presets : e2.instruments, a2 = n2 ? "pgen" : "igen", o2 = n2 ? "pmod" : "imod", l2 = n2 ? "pbag" : "ibag", c2 = n2 ? "phdr" : "inst", u2 = 0, d2 = Array(), h2 = 0, g2 = Array(), m2 = Array(), f2 = Array(), y2 = 0, v2 = Array(), I2 = (s3) => {
      d2.push(u2);
      let i3 = s3.getWriteGenerators(e2), r3 = s3.modulators;
      if (t2 === "sfe") r3 = r3.filter((e3) => !e3.isMissingCurve);
      else {
        if (i3.some((e3) => e3.type === q.instrumentMSB || e3.type === q.sampleIDMSB)) throw Error("A zone refers to an instrument or a sample above index 65535, which SF2 can't store. Write the bank as SFe.");
        i3 = i3.filter((e3) => Pt(e3.type)).map((e3) => function(e4) {
          return e4.type === q.initialAttenuation ? new wt(e4.type, Math.max(-32768, Math.min(32767, Math.round(e4.value / Bt))), false) : e4.type === q.sampleModes && (e4.value < 0 || e4.value > 3) ? new wt(e4.type, +(e4.value === 4), false) : e4;
        }(e3)), r3 = Ut(r3, n2);
      }
      u2 += i3.length, m2.push(...i3), g2.push(h2), h2 += r3.length, f2.push(...r3);
    };
    for (let e3 of r2) {
      v2.push(y2), I2(e3.globalZone);
      for (let t3 of e3.zones) I2(t3);
      y2 += e3.zones.length + 1;
    }
    m2.push(new wt(0, 0, false)), f2.push(new ht(0, 0, 0, 0, 0)), d2.push(u2), g2.push(h2), v2.push(y2);
    let C2 = new A(m2.length * 4);
    for (let e3 of m2) e3.write(C2);
    let k2 = new A(f2.length * 10);
    for (let e3 of f2) e3.write(k2, void 0, i2 !== void 0);
    let w2 = i2 === void 0 ? [] : f2.filter((e3) => e3.usesCustomCurve), E2 = w2.length > 0, B2 = new A(i2 === void 0 ? 10 : (w2.length + 1) * 16);
    if (i2) for (let e3 of w2) e3.writeExtended(B2, i2);
    let S2 = g2.length * 4, _2 = { pdta: new A(S2), xdta: new A(S2) };
    for (let [e3, t3] of g2.entries()) {
      let s3 = d2[e3];
      p(_2.pdta, s3 & 65535), p(_2.pdta, t3 & 65535), p(_2.xdta, s3 >> 16), p(_2.xdta, t3 >> 16);
    }
    let ee2 = (r2.length + 1) * (n2 ? 38 : 22), x2 = { pdta: new A(ee2), xdta: new A(ee2) };
    for (let [e3, s3] of r2.entries()) s3.write(x2, v2[e3], t2);
    n2 ? (b(x2.pdta, "EOP", 20), x2.pdta.currentIndex += 4, p(x2.pdta, y2 & 65535), x2.pdta.currentIndex += 12, b(x2.xdta, "", 20), x2.xdta.currentIndex += 4, p(x2.xdta, y2 >> 16), x2.xdta.currentIndex += 12) : (b(x2.pdta, "EOI", 20), p(x2.pdta, y2 & 65535), b(x2.xdta, "", 20), p(x2.xdta, y2 >> 16));
    let te2 = Math.max(u2, h2, y2) > 65535;
    return { writeXdta: E2 || te2, indexOverflow: te2, gen: { pdta: Q.write(a2, C2, s2), xdta: Q.write(a2, new A(4), s2) }, mod: { pdta: Q.write(o2, k2, s2), xdta: Q.write(o2, B2, s2) }, bag: { pdta: Q.write(l2, _2.pdta, s2), xdta: Q.write(l2, _2.xdta, s2) }, hdr: { pdta: Q.write(c2, x2.pdta, s2), xdta: Q.write(c2, x2.xdta, s2) } };
  }
  function ds(...e2) {
    P.groupCollapsed("%cSaving soundbank...", C.info);
    try {
      return function(e3, t2, s2, n2, i2, r2, a2) {
        let o2 = t2 === "sfe";
        P.info("%cWriting INFO...", C.info);
        let l2 = [], c2 = (e4, t3) => {
          if (t3 === void 0) return;
          let s3 = o2 ? re(t3) : ie(t3, e4 === "ICMT" ? 65535 : 255), n3 = new Uint8Array(s3.length + 2 - s3.length % 2);
          n3.set(s3), l2.push(...Q.getParts(e4, [n3], r2));
        }, h2 = e3.soundBankInfo;
        {
          let e4 = new A(4), s3 = o2 ? 4 : t2 === "sf3" ? 3 : 2;
          p(e4, s3), p(e4, s3 === 2 ? 4 : 0), l2.push(Q.write("ifil", e4, r2));
        }
        let g2 = h2.soundEngine && h2.soundEngine !== "SFe 4" ? h2.soundEngine : "EMU8000";
        c2("isng", o2 ? "SFe 4" : g2), c2("INAM", h2.name ?? "");
        if (!o2) c2("irom", h2.romInfo);
        if (h2.romVersion && !o2) {
          let e4 = new A(4);
          p(e4, h2.romVersion.major), p(e4, h2.romVersion.minor), l2.push(Q.write("iver", e4, r2));
        }
        c2("ICRD", we(h2.creationDate)), c2("IENG", h2.engineer), c2("IPRD", h2.product), c2("ICOP", h2.copyright), c2("ICMT", h2.subject ? (h2.comment ? h2.comment + "\n" : "") + h2.subject : h2.comment), c2("ISFT", s2);
        let m2 = n2 && (o2 || Kt(e3)), f2 = o2 ? e3.customCurves : [], v2;
        if (o2) {
          let e4 = /* @__PURE__ */ new Map();
          for (let [t3, s3] of f2.entries()) e4.set(s3, t3);
          v2 = (t3) => {
            let s3 = e4.get(t3);
            if (s3 === void 0) throw Error(`The custom curve "${t3.toString()}" is used by a modulator but is not in the bank's customCurves.`);
            return s3;
          };
        }
        if (m2) {
          let t3 = o2 ? e3.defaultModulators.filter((e4) => !e4.isMissingCurve) : Ut(e3.defaultModulators);
          P.info(`%cWriting %c${t3.length}%c default modulators...`, C.info, C.recognized, C.info);
          let s3 = new A(10 + t3.length * 10);
          for (let e4 of t3) e4.write(s3, void 0, o2);
          u(s3, 0, 10), l2.push(...Q.getParts("DMOD", [s3], r2));
          let n3 = t3.filter((e4) => e4.usesCustomCurve);
          if (v2 && n3.length > 0) {
            let e4 = new A((n3.length + 1) * 16);
            for (let t4 of n3) t4.writeExtended(e4, v2);
            l2.push(...Q.getParts("XMOD", [e4], r2));
          }
        }
        if (f2.length > 0) {
          P.info(`%cWriting %c${f2.length}%c custom curves...`, C.info, C.recognized, C.info);
          let e4 = new A(4 + f2.reduce((e5, t3) => e5 + 42 + t3.pointCount * 4, 0));
          d(e4, f2.length);
          for (let t3 of f2) t3.write(e4);
          l2.push(...Q.getParts("CURV", [e4], r2));
        }
        P.info("%cWriting instruments...", C.info);
        let I2 = ps(e3, t2, r2, false, v2);
        P.info("%cWriting presets...", C.info);
        let E2 = ps(e3, t2, r2, true, v2), B2 = new Map(e3.samples.map((e4, t3) => [e4, t3])), S2 = e3.samples.some((e4) => e4.linkedSample !== void 0 && (B2.get(e4.linkedSample) ?? 0) > 65535);
        if (!i2 && (I2.indexOverflow || E2.indexOverflow || S2)) throw Error("The bank has more zones, generators, modulators or samples than 16-bit indices allow. Enable writeExtendedLimits to write it.");
        P.info("%cWriting SDTA...", C.info);
        let { sdta: _2, addresses: ee2 } = function(e4, t3, s3, n3) {
          let i3 = e4.samples.map((s4, i4) => {
            let r4 = function(e5, t4) {
              let s5 = e5.getRawData(), n4 = t4 === "sfe";
              if (!n4 && !Ot(e5)) return { parts: [new Uint8Array(2)], length: 1, inBytes: false, silent: true };
              let i5 = (t5) => ({ parts: [t5], length: e5.sampleLength, inBytes: true, silent: false }), r5 = s5 instanceof Uint8Array ? R(s5) : void 0, a4 = n4 && r5 !== void 0 && r5 !== "vorbis" && r5 !== "other" && w(r5) !== r5 ? w(r5) : void 0;
              if (s5 instanceof Uint8Array && !a4 && (n4 || t4 === "sf3" && Ae(s5))) return i5(s5);
              let o4 = a4 ?? (!n4 || s5 instanceof Int16Array ? "s16le" : "f32le"), { data: l4, silent: c4 } = Ke(e5, o4);
              if (c4 && s5 instanceof Uint8Array && (t4 === "sf3" || a4)) return i5(s5);
              let u3 = l4.length / k[o4];
              return n4 ? { parts: [he(l4.length, o4, 1, e5.sampleRate, 0, `Sample "${e5.name}"`), l4], length: u3, inBytes: true, silent: c4 } : { parts: [l4], length: u3, inBytes: false, silent: c4 };
            }(s4, t3);
            return n3?.((i4 + 1) / e4.samples.length), P.info(`%cWrote sample %c${i4 + 1}. ${s4.name}%c of %c${e4.samples.length}.`, C.info, C.recognized, C.info, C.recognized), r4;
          }), r3 = [...e4.samples.keys()], a3 = [...r3.filter((e5) => !i3[e5].inBytes), ...r3.filter((e5) => i3[e5].inBytes)], o3 = [], l3 = Array(e4.samples.length), c3 = 0;
          for (let t4 of a3) {
            let { parts: s4, length, inBytes: n4, silent: r4 } = i3[t4], a4 = s4.reduce((e5, t5) => e5 + t5.length, 0);
            for (let e5 of s4) o3.push(e5);
            let u3 = n4 ? 1 : 2, p2 = c3 / u3, d2 = e4.samples[t4], [h3, g3] = (r4 ? [0, 0] : [d2.loopStart, d2.loopEnd]).map((e5) => Math.min(4294967295, Math.max(0, e5) + (n4 ? 0 : p2)));
            l3[t4] = { start: p2, end: (c3 + a4) / u3, inBytes: n4, length, silent: r4, loopStart: h3, loopEnd: g3 };
            let A2 = n4 ? a4 % 2 : 92;
            if (A2) o3.push(new Uint8Array(A2));
            c3 += a4 + A2;
          }
          let u2 = Q.getParts("smpl", o3, s3);
          return { sdta: Q.getParts("sdta", u2, s3, true), addresses: l3 };
        }(e3, t2, r2, a2);
        P.info("%cWriting PDTA...", C.info), P.info("%cWriting SHDR...", C.info);
        let x2 = function(e4, t3, s3, n3) {
          let i3 = 46 * (e4.samples.length + 1), r3 = new A(i3), a3 = new A(i3);
          for (let [n4, i4] of e4.samples.entries()) {
            b(r3, i4.name.slice(0, 20), 20), b(a3, i4.name.slice(20), 20);
            let { start: o3, end: l3, inBytes: c3, length: u2, silent: h3, loopStart: g3, loopEnd: A2 } = t3[n4];
            d(r3, o3), d(r3, l3), d(a3, Math.floor(o3 / 4294967296)), d(a3, Math.floor(l3 / 4294967296)), d(r3, g3), d(r3, A2);
            let m3 = i4.sampleRate;
            if (h3 && !s3) m3 = Ot(i4) ? Math.max(400, Math.min(5e4, m3)) : 44100;
            d(r3, m3), r3[r3.currentIndex++] = i4.originalKey, r3[r3.currentIndex++] = i4.pitchCorrection, a3.currentIndex += 8, d(a3, s3 ? u2 : 0), a3.currentIndex += 2;
            let f3 = i4.linkedSample ? e4.samples.indexOf(i4.linkedSample) : 0;
            p(r3, Math.max(0, f3) & 65535), p(a3, Math.max(0, f3) >> 16);
            let y2 = i4.sampleType;
            if (s3 && (y2 & 32768) > 0) y2 = G.monoSample;
            if (c3 && !s3) y2 |= 16;
            p(r3, y2), a3.currentIndex += 2;
          }
          b(r3, "EOS", 46);
          return { pdta: Q.write("shdr", r3, n3), xdta: Q.write("shdr", a3, n3) };
        }(e3, ee2, o2, r2), te2 = [E2.hdr, E2.bag, E2.mod, E2.gen, I2.hdr, I2.bag, I2.mod, I2.gen, x2], se2 = Q.getParts("pdta", te2.map((e4) => e4.pdta), r2, true);
        if (o2 || i2 && (I2.writeXdta || E2.writeXdta || S2 || e3.presets.some((e4) => e4.name.length > 20) || e3.instruments.some((e4) => e4.name.length > 20) || e3.samples.some((e4) => e4.name.length > 20))) P.info("%cWriting the xdta chunk...", C.info), l2.push(...Q.getParts("xdta", te2.map((e4) => e4.xdta), r2, true));
        let ne2 = Q.getParts("INFO", l2, r2, true);
        P.info("%cWriting the output file...", C.info);
        let ae2 = [y(o2 ? "SFe4" : "sfbk"), ...ne2, ..._2, ...se2], oe2 = ae2.reduce((e4, t3) => e4 + t3.length, 0);
        if (!r2 && oe2 > 4294967295) throw Error(o2 ? "The file is over 4 GB. Enable rf64 to write it." : "The file is over 4 GB, which SF2 can't store. Write it as SFe with rf64 enabled instead.");
        let le2 = Q.writeParts(r2 ? "RIFS" : "RIFF", ae2, r2);
        return P.info(`%cSaved successfully! Final file size: %c${le2.length}`, C.info, C.recognized), le2.buffer;
      }(...e2);
    } finally {
      P.groupEnd();
    }
  }
  var hs = class e2 extends class {
  } {
    gain = 0;
    unityNote = 60;
    fineTune = 0;
    loops = Array();
    fulOptions = 2;
    static copyFrom(t2) {
      let s2 = new e2();
      return s2.unityNote = t2.unityNote, s2.gain = t2.gain, s2.fineTune = t2.fineTune, s2.loops = t2.loops.map((e3) => ({ ...e3 })), s2.fulOptions = t2.fulOptions, s2;
    }
    static read(t2) {
      this.verifyHeader(t2, "wsmp");
      let s2 = new e2(), n2 = l(t2.data, 4);
      if (n2 !== 20) P.warn(`Wsmp cbSize mismatch: got ${n2}, expected 20.`);
      s2.unityNote = l(t2.data, 2), s2.fineTune = g(t2.data[t2.data.currentIndex++], t2.data[t2.data.currentIndex++]), s2.gain = l(t2.data, 4) | 0, s2.fulOptions = l(t2.data, 4);
      if (l(t2.data, 4) !== 0) {
        let e3 = l(t2.data, 4);
        if (e3 !== 16) P.warn(`CbSize for loop in wsmp mismatch. Expected 16, got ${e3}.`);
        let n3 = l(t2.data, 4), i2 = l(t2.data, 4), r2 = l(t2.data, 4);
        s2.loops.push({ loopStart: i2, loopLength: r2, loopType: n3 });
      }
      return s2;
    }
    static fromSFSample(t2) {
      let s2 = new e2();
      s2.unityNote = t2.originalKey, s2.fineTune = t2.pitchCorrection;
      let n2 = this.getLoop(t2.loopStart, t2.loopEnd, null.forward);
      if (n2) s2.loops.push(n2);
      return s2;
    }
    static fromSFZone(t2) {
      let s2 = new e2();
      s2.unityNote = t2.getGenerator(q.overridingRootKey, t2.sample.originalKey);
      if (t2.getGenerator(q.scaleTuning, 100) === 0 && t2.keyRange.max - t2.keyRange.min === 0) s2.unityNote = t2.keyRange.min;
      s2.fineTune = t2.fineTuning + t2.sample.pitchCorrection, s2.gain = -t2.getGenerator(q.initialAttenuation, 0) << 16;
      let n2 = t2.getGenerator(q.sampleModes, 0);
      if (n2 === 1 || n2 === 3 || n2 === 4) {
        let e3 = t2.sample.loopStart + t2.getGenerator(q.startloopAddrsOffset, 0) + t2.getGenerator(q.startloopAddrsCoarseOffset, 0) * 32768, i2 = t2.sample.loopEnd + t2.getGenerator(q.endloopAddrsOffset, 0) + t2.getGenerator(q.endloopAddrsCoarseOffset, 0) * 32768, r2;
        r2 = n2 === 3 ? 1 : 0;
        let a2 = this.getLoop(e3, i2, r2);
        if (a2) s2.loops.push(a2);
      }
      return s2;
    }
    static getLoop(e3, t2, s2) {
      let n2 = Math.max(0, e3), i2 = Math.max(0, t2);
      if (n2 === i2) return;
      return { loopType: s2, loopStart: Math.min(n2, i2), loopLength: Math.abs(i2 - n2) };
    }
    toSFZone(e3, t2) {
      let s2 = 0, n2 = this.loops[0];
      if (n2) s2 = n2.loopType === null.loopAndRelease ? 3 : 1;
      if (s2 !== 0) e3.setGenerator(q.sampleModes, s2);
      let i2 = -(this.gain >> 16);
      if (i2 !== 0) e3.setGenerator(q.initialAttenuation, i2);
      e3.fineTuning = this.fineTune - t2.pitchCorrection;
      if (this.unityNote !== t2.originalKey) e3.setGenerator(q.overridingRootKey, this.unityNote);
      if (n2) {
        let s3 = n2.loopStart - t2.loopStart, i3 = n2.loopStart + n2.loopLength - t2.loopEnd;
        if (s3 !== 0) {
          let t3 = s3 % 32768;
          e3.setGenerator(q.startloopAddrsOffset, t3);
          let n3 = Math.trunc(s3 / 32768);
          if (n3 !== 0) e3.setGenerator(q.startloopAddrsCoarseOffset, n3);
        }
        if (i3 !== 0) {
          let t3 = i3 % 32768;
          e3.setGenerator(q.endloopAddrsOffset, t3);
          let s4 = Math.trunc(i3 / 32768);
          if (s4 !== 0) e3.setGenerator(q.endloopAddrsCoarseOffset, s4);
        }
      }
    }
    write() {
      let e3 = new A(20 + this.loops.length * 16);
      d(e3, 20), p(e3, this.unityNote), p(e3, this.fineTune), d(e3, this.gain), d(e3, this.fulOptions), d(e3, this.loops.length);
      for (let t2 of this.loops) d(e3, 16), d(e3, t2.loopType), d(e3, t2.loopStart), d(e3, t2.loopLength);
      return Q.write("wsmp", e3);
    }
  };
  function gs(e2, t2) {
    let s2 = e2.fmt.slice(), n2 = new DataView(s2.buffer);
    n2.setUint32(4, t2, true);
    if (e2.sampleRate > 0) {
      let s3 = n2.getUint32(8, true) * t2 / e2.sampleRate;
      n2.setUint32(8, Math.min(4294967295, Math.round(s3)), true);
    }
    return { formatChunks: [Q.write("fmt ", s2), ...e2.fact ? [Q.write("fact", e2.fact)] : []], data: e2.data, silent: false };
  }
  var As = class e2 extends class {
  } {
    waveSample = new hs();
    name = "Unnamed sample";
    sampleRate = 44100;
    canLoop = true;
    chunks = Array();
    file;
    lengthWithoutData;
    static read(t2, s2 = true) {
      let n2 = this.verifyAndReadList(t2, "wave"), i2 = new e2(), r2 = Q.findListType(n2, "INFO");
      if (r2) {
        let e3 = Q.read(r2.data);
        while (e3.header !== "INAM" && r2.data.currentIndex < r2.data.length) e3 = Q.read(r2.data);
        if (e3.header === "INAM") i2.name = ne(e3.data).trim();
      }
      let a2 = n2.find((e3) => e3.header === "wsmp");
      if (a2) i2.waveSample = hs.read(a2);
      let o2;
      if (s2) {
        let e3 = Q.writeParts("RIFF", [y("WAVE"), t2.data.subarray(4)]);
        i2.file = e3, i2.chunks = [e3.subarray(12)], o2 = me(e3), R(e3) === "other" && P.warn(`Sample ${i2.name} plays as silence: Core can't play its wave.`);
      } else i2.lengthWithoutData = (o2 = M(D(t2.data, 4))).kind === "wav" ? ue(o2) ?? 0 : 0;
      if (o2.kind === "wav" || o2.kind === "damaged") i2.sampleRate = o2.sampleRate ?? i2.sampleRate;
      return i2;
    }
    static fromSFSample(t2) {
      let { formatChunks: s2, data: n2, silent: i2 } = this.getWave(t2), r2 = hs.fromSFSample(t2);
      if (i2) r2.loops.length = 0;
      let a2 = Q.writeParts("INAM", [ie(t2.name), new Uint8Array(1)]), o2 = new e2();
      return o2.chunks = [...s2, r2.write(), ...Q.getParts("data", [n2]), Q.write("INFO", a2, false, true)], o2.name = t2.name, o2.sampleRate = t2.sampleRate, o2.waveSample = r2, o2.canLoop = !i2, o2;
    }
    static getWave(e3) {
      let t2 = e3.getRawData(), s2 = t2 && me(t2), n2 = t2 && R(t2), i2 = s2?.kind === "wav" && (s2.tag === 1 ? s2.bits === 8 || s2.bits === 16 : s2.tag !== 3) ? s2 : void 0;
      if (i2 && n2 === "other") return gs(i2, e3.sampleRate);
      let r2 = Ke(e3, n2 === "u8" || n2 === "alaw" ? n2 : "s16le");
      return i2 && r2.silent ? gs(i2, e3.sampleRate) : { formatChunks: de(r2.format, 1, e3.sampleRate, r2.data.length / k[r2.format]), data: r2.data, silent: r2.silent };
    }
    toSFSample(e3) {
      let t2 = this.waveSample.unityNote, s2 = this.waveSample.fineTune, n2 = Math.trunc(s2 / 100);
      t2 += n2, s2 -= n2 * 100;
      let i2 = 0, r2 = 0, a2 = this.waveSample.loops[0];
      if (a2) i2 = a2.loopStart, r2 = a2.loopStart + a2.loopLength;
      let o2 = new Zt(this.name, this.sampleRate, t2, s2, G.monoSample, i2, r2);
      if (this.lengthWithoutData === void 0) {
        let e4 = this.file ?? Q.writeParts("RIFF", [y("WAVE"), ...this.chunks]);
        o2.setRawData(e4, X(e4) ?? 0);
      } else o2.setRawData(new Uint8Array(0), this.lengthWithoutData), o2.releaseData();
      e3.addSamples(o2);
    }
    write() {
      return P.info(`%cSaved %c${this.name}%c successfully!`, C.recognized, C.value, C.recognized), Q.getParts("wave", this.chunks, false, true);
    }
  }, ms = class e2 {
    source;
    transform;
    bipolar;
    invert;
    constructor(e3 = null.none, t2 = K.linear, s2 = false, n2 = false) {
      this.source = e3, this.transform = t2, this.bipolar = s2, this.invert = n2;
    }
    get sourceName() {
      return Object.keys(null).find((e3) => null[e3] === this.source) ?? this.source.toString();
    }
    get transformName() {
      return Object.keys(K).find((e3) => K[e3] === this.transform) ?? this.transform.toString();
    }
    static copyFrom(t2) {
      return new e2(t2.source, t2.transform, t2.bipolar, t2.invert);
    }
    static fromSFSource(t2) {
      let s2;
      if (t2.isCC) switch (t2.index) {
        case N.modulationWheel:
          s2 = null.modulationWheel;
          break;
        case N.mainVolume:
          s2 = null.volume;
          break;
        case N.pan:
          s2 = null.pan;
          break;
        case N.expression:
          s2 = null.expression;
          break;
        case N.chorusDepth:
          s2 = null.chorus;
          break;
        case N.reverbDepth:
          s2 = null.reverb;
      }
      else switch (t2.index) {
        case U.noController:
          s2 = null.none;
          break;
        case U.noteOnKeyNum:
          s2 = null.keyNum;
          break;
        case U.noteOnVelocity:
          s2 = null.velocity;
          break;
        case U.pitchWheel:
          s2 = null.pitchWheel;
          break;
        case U.pitchWheelRange:
          s2 = null.pitchWheelRange;
          break;
        case U.polyPressure:
          s2 = null.polyPressure;
          break;
        case U.channelPressure:
          s2 = null.channelPressure;
      }
      if (s2 === void 0 || t2.curveType === K.custom) return;
      return new e2(s2, t2.curveType, t2.isBipolar, t2.isNegative);
    }
    toString() {
      return `${this.sourceName} ${this.transformName} ${this.bipolar ? "bipolar" : "unipolar"} ${this.invert ? "inverted" : "positive"}`;
    }
    toTransformFlag() {
      return this.transform | (this.bipolar ? 1 : 0) << 4 | (this.invert ? 1 : 0) << 5;
    }
    toSFSource() {
      let e3, t2 = false;
      switch (this.source) {
        default:
        case null.modLfo:
        case null.vibratoLfo:
        case null.coarseTune:
        case null.fineTune:
        case null.modEnv:
          return;
        case null.keyNum:
          e3 = U.noteOnKeyNum;
          break;
        case null.none:
          e3 = U.noController;
          break;
        case null.modulationWheel:
          e3 = N.modulationWheel, t2 = true;
          break;
        case null.pan:
          e3 = N.pan, t2 = true;
          break;
        case null.reverb:
          e3 = N.reverbDepth, t2 = true;
          break;
        case null.chorus:
          e3 = N.chorusDepth, t2 = true;
          break;
        case null.expression:
          e3 = N.expression, t2 = true;
          break;
        case null.volume:
          e3 = N.mainVolume, t2 = true;
          break;
        case null.velocity:
          e3 = U.noteOnVelocity;
          break;
        case null.polyPressure:
          e3 = U.polyPressure;
          break;
        case null.channelPressure:
          e3 = U.channelPressure;
          break;
        case null.pitchWheel:
          e3 = U.pitchWheel;
          break;
        case null.pitchWheelRange:
          e3 = U.pitchWheelRange;
      }
      if (e3 === void 0) return;
      return new ot(e3, this.transform, t2, this.bipolar, this.invert);
    }
  };
  let fs = new ht(219, 0, q.reverbEffectsSend, 1e3, 0), ys = new ht(221, 0, q.chorusEffectsSend, 1e3, 0), bs = /* @__PURE__ */ new Set([q.sampleModes, q.initialAttenuation, q.keyRange, q.velRange, q.sampleID, q.fineTune, q.coarseTune, q.startAddrsOffset, q.startAddrsCoarseOffset, q.endAddrOffset, q.endAddrsCoarseOffset, q.startloopAddrsOffset, q.startloopAddrsCoarseOffset, q.endloopAddrsOffset, q.endloopAddrsCoarseOffset, q.overridingRootKey, q.exclusiveClass]);
  var vs = class e2 {
    source;
    control;
    destination;
    scale;
    transform;
    constructor(e3 = new ms(), t2 = new ms(), s2, n2, i2) {
      this.source = e3, this.control = t2, this.destination = s2, this.transform = n2, this.scale = i2;
    }
    get isStaticParameter() {
      return this.source.source === null.none && this.control.source === null.none;
    }
    get shortScale() {
      return this.scale >> 16;
    }
    get transformName() {
      return Object.keys(K).find((e3) => K[e3] === this.transform) ?? this.transform.toString();
    }
    get destinationName() {
      return Object.keys(null).find((e3) => null[e3] === this.destination) ?? this.destination.toString();
    }
    static read(t2) {
      let s2 = l(t2, 2), n2 = l(t2, 2), i2 = l(t2, 2), r2 = l(t2, 2), a2 = l(t2, 4) | 0, o2 = r2 & 15, c2 = new ms(n2, r2 >> 4 & 15, ze(r2, 8), ze(r2, 9)), u2 = new ms(s2, r2 >> 10 & 15, ze(r2, 14), ze(r2, 15));
      return new e2(u2, c2, i2, o2, a2);
    }
    static fromSFModulator(t2, s2) {
      let n2 = (e3) => {
        P.warn(`Failed converting SF modulator into DLS:
 ${t2.toString()} 
(${e3})`);
      }, i2 = Rt(t2);
      if (!i2) {
        n2("Modulation Depth Range is not supported");
        return;
      }
      if (i2.transformType !== 0) {
        n2("Absolute transform type is not supported");
        return;
      }
      if (J.isIdentical(i2, ys, true) || J.isIdentical(i2, fs, true) || i2.transformAmount === 0 && i2.destination === q.filterQOffset && i2.primarySource.isController(N.filterResonance)) return;
      let r2 = ms.fromSFSource(i2.primarySource);
      if (!r2) {
        n2("Invalid primary source");
        return;
      }
      let a2 = ms.fromSFSource(i2.secondarySource);
      if (!a2) {
        n2("Invalid secondary source");
        return;
      }
      let o2 = e2.fromSFDestination(i2.destination, i2.transformAmount, true);
      if (o2 === void 0) {
        n2("Invalid destination");
        return;
      }
      let l2 = i2.transformAmount, c2;
      if ("number" == typeof o2) c2 = o2;
      else {
        c2 = o2.destination, l2 = o2.amount;
        if (o2.source !== null.none) {
          if (a2.source !== null.none && r2.source !== null.none) {
            n2("Articulation generators with secondary source are not supported");
            return;
          }
          if (r2.source !== null.none) a2 = r2;
          r2 = new ms(o2.source, K.linear, o2.isBipolar);
        }
      }
      let u2 = new e2(r2, a2, c2, 0, l2 << 16);
      s2.connectionBlocks.push(u2);
    }
    static copyFrom(t2) {
      return new e2(ms.copyFrom(t2.source), ms.copyFrom(t2.control), t2.destination, t2.transform, t2.scale);
    }
    static fromSFGenerator(t2, s2) {
      if (bs.has(t2.type)) return;
      let n2 = e2.fromSFDestination(t2.type, t2.value);
      if (n2 === void 0) {
        P.warn(`Failed converting SF2 generator into DLS:
 ${t2.toString()} 
(Invalid type)`);
        return;
      }
      let i2 = new ms(), r2, a2 = t2.value;
      "number" == typeof n2 ? r2 = n2 : (r2 = n2.destination, a2 = n2.amount, i2.source = n2.source, i2.bipolar = n2.isBipolar), s2.connectionBlocks.push(new e2(i2, new ms(), r2, 0, a2 << 16));
    }
    static fromSFDestination(e3, t2, s2 = false) {
      switch (e3) {
        default:
          return;
        case q.initialAttenuation:
          return { destination: null.gain, amount: -t2, isBipolar: false, source: null.none };
        case q.fineTune:
          return null.pitch;
        case q.pan:
          return null.pan;
        case q.keyNum:
          return null.keyNum;
        case q.reverbEffectsSend:
          return null.reverbSend;
        case q.chorusEffectsSend:
          return null.chorusSend;
        case q.freqModLFO:
          return null.modLfoFreq;
        case q.delayModLFO:
          return null.modLfoDelay;
        case q.delayVibLFO:
          return null.vibLfoDelay;
        case q.freqVibLFO:
          return null.vibLfoFreq;
        case q.delayVolEnv:
          return null.volEnvDelay;
        case q.attackVolEnv:
          return null.volEnvAttack;
        case q.holdVolEnv:
          return null.volEnvHold;
        case q.decayVolEnv:
          return null.volEnvDecay;
        case q.sustainVolEnv:
          return { destination: null.volEnvSustain, amount: s2 ? -t2 : 1e3 - t2, isBipolar: false, source: null.none };
        case q.releaseVolEnv:
          return null.volEnvRelease;
        case q.delayModEnv:
          return null.modEnvDelay;
        case q.attackModEnv:
          return null.modEnvAttack;
        case q.holdModEnv:
          return null.modEnvHold;
        case q.decayModEnv:
          return null.modEnvDecay;
        case q.sustainModEnv:
          return { destination: null.modEnvSustain, amount: s2 ? -t2 : 1e3 - t2, isBipolar: false, source: null.none };
        case q.releaseModEnv:
          return null.modEnvRelease;
        case q.initialFilterFc:
          return null.filterCutoff;
        case q.initialFilterQ:
          return null.filterQ;
        case q.modEnvToFilterFc:
          return { source: null.modEnv, destination: null.filterCutoff, amount: t2, isBipolar: false };
        case q.modEnvToPitch:
          return { source: null.modEnv, destination: null.pitch, amount: t2, isBipolar: false };
        case q.modLfoToFilterFc:
          return { source: null.modLfo, destination: null.filterCutoff, amount: t2, isBipolar: true };
        case q.modLfoToVolume:
          return { source: null.modLfo, destination: null.gain, amount: t2, isBipolar: true };
        case q.modLfoToPitch:
          return { source: null.modLfo, destination: null.pitch, amount: t2, isBipolar: true };
        case q.vibLfoToPitch:
          return { source: null.vibratoLfo, destination: null.pitch, amount: t2, isBipolar: true };
        case q.keyNumToVolEnvHold:
          return { source: null.keyNum, destination: null.volEnvHold, amount: t2, isBipolar: true };
        case q.keyNumToVolEnvDecay:
          return { source: null.keyNum, destination: null.volEnvDecay, amount: t2, isBipolar: true };
        case q.keyNumToModEnvHold:
          return { source: null.keyNum, destination: null.modEnvHold, amount: t2, isBipolar: true };
        case q.keyNumToModEnvDecay:
          return { source: null.keyNum, destination: null.modEnvDecay, amount: t2, isBipolar: true };
        case q.scaleTuning:
          return { source: null.keyNum, destination: null.pitch, amount: t2 * 128, isBipolar: false };
      }
    }
    toString() {
      return `Source: ${this.source.toString()},
Control: ${this.control.toString()},
Scale: ${this.scale} >> 16 = ${this.shortScale},
Output transform: ${this.transformName}
Destination: ${this.destinationName}`;
    }
    write() {
      let e3 = new A(12);
      return p(e3, this.source.source), p(e3, this.control.source), p(e3, this.destination), p(e3, this.transform | this.control.toTransformFlag() << 4 | this.source.toTransformFlag() << 10), d(e3, this.scale), e3;
    }
    toSFGenerator(e3) {
      let t2 = this.destination, s2 = this.shortScale;
      switch (t2) {
        default:
          P.info(`%cFailed converting DLS articulator into SF generator: %c${this.toString()}%c
(invalid destination)`, C.warn, C.value, C.unrecognized);
          return;
        case null.keyNum:
          e3.setGenerator(q.keyNum, s2);
          break;
        case null.pan:
          e3.setGenerator(q.pan, s2);
          break;
        case null.gain:
          e3.addToGenerator(q.initialAttenuation, -s2);
          break;
        case null.filterCutoff:
          e3.setGenerator(q.initialFilterFc, s2);
          break;
        case null.filterQ:
          e3.setGenerator(q.initialFilterQ, s2);
          break;
        case null.modLfoFreq:
          e3.setGenerator(q.freqModLFO, s2);
          break;
        case null.modLfoDelay:
          e3.setGenerator(q.delayModLFO, s2);
          break;
        case null.vibLfoFreq:
          e3.setGenerator(q.freqVibLFO, s2);
          break;
        case null.vibLfoDelay:
          e3.setGenerator(q.delayVibLFO, s2);
          break;
        case null.volEnvDelay:
          e3.setGenerator(q.delayVolEnv, s2);
          break;
        case null.volEnvAttack:
          e3.setGenerator(q.attackVolEnv, s2);
          break;
        case null.volEnvHold:
          e3.setGenerator(q.holdVolEnv, s2);
          break;
        case null.volEnvDecay:
          e3.setGenerator(q.decayVolEnv, s2);
          break;
        case null.volEnvRelease:
          e3.setGenerator(q.releaseVolEnv, s2);
          break;
        case null.volEnvSustain:
          e3.setGenerator(q.sustainVolEnv, 1e3 - s2);
          break;
        case null.modEnvDelay:
          e3.setGenerator(q.delayModEnv, s2);
          break;
        case null.modEnvAttack:
          e3.setGenerator(q.attackModEnv, s2);
          break;
        case null.modEnvHold:
          e3.setGenerator(q.holdModEnv, s2);
          break;
        case null.modEnvDecay:
          e3.setGenerator(q.decayModEnv, s2);
          break;
        case null.modEnvRelease:
          e3.setGenerator(q.releaseModEnv, s2);
          break;
        case null.modEnvSustain:
          e3.setGenerator(q.sustainModEnv, 1e3 - s2);
          break;
        case null.reverbSend:
          e3.setGenerator(q.reverbEffectsSend, s2);
          break;
        case null.chorusSend:
          e3.setGenerator(q.chorusEffectsSend, s2);
          break;
        case null.pitch:
          e3.fineTuning += s2;
      }
    }
    toSFModulator(e3) {
      let t2 = this.shortScale, s2, n2, i2 = new ot(), r2 = this.toCombinedSFDestination();
      if (r2) {
        s2 = r2;
        let e4 = this.control.toSFSource();
        if (!e4) {
          this.failedConversion("Invalid control");
          return;
        }
        n2 = e4;
      } else {
        let e4 = this.toSFDestination();
        if (!e4) {
          this.failedConversion("Invalid destination");
          return;
        }
        "object" == typeof e4 ? (t2 = e4.newAmount, s2 = e4.gen) : s2 = e4;
        let r3 = this.source.toSFSource();
        if (!r3) {
          this.failedConversion("Invalid source");
          return;
        }
        n2 = r3;
        let a3 = this.control.toSFSource();
        if (!a3) {
          this.failedConversion("Invalid control");
          return;
        }
        i2 = a3;
      }
      if (this.transform !== K.linear && n2.curveType === K.linear) n2.curveType = this.transform;
      if (s2 === q.initialAttenuation) {
        if (this.source.source === null.velocity || this.source.source === null.volume || this.source.source === null.expression) n2.isNegative = true;
        t2 = Math.min(960, Math.max(-960, t2));
      }
      let a2 = new J(n2, i2, s2, t2, 0);
      if (r2) Tt(a2);
      e3.addModulators(a2);
    }
    toCombinedSFDestination() {
      let e3 = this.source.source, t2 = this.destination;
      if (e3 === null.vibratoLfo && t2 === null.pitch) return q.vibLfoToPitch;
      if (e3 === null.modLfo && t2 === null.pitch) return q.modLfoToPitch;
      if (e3 === null.modLfo && t2 === null.filterCutoff) return q.modLfoToFilterFc;
      if (e3 === null.modLfo && t2 === null.gain) return q.modLfoToVolume;
      if (e3 === null.modEnv && t2 === null.filterCutoff) return q.modEnvToFilterFc;
      if (e3 === null.modEnv && t2 === null.pitch) return q.modEnvToPitch;
    }
    failedConversion(e3) {
      P.info(`%cFailed converting DLS articulator into SF2:
 %c${this.toString()}%c
(${e3})`, C.warn, C.value, C.unrecognized);
    }
    toSFDestination() {
      let e3 = this.shortScale;
      switch (this.destination) {
        default:
        case null.none:
          return;
        case null.pan:
          return q.pan;
        case null.gain:
          return { gen: q.initialAttenuation, newAmount: -e3 };
        case null.pitch:
          return q.fineTune;
        case null.keyNum:
          return q.keyNum;
        case null.volEnvDelay:
          return q.delayVolEnv;
        case null.volEnvAttack:
          return q.attackVolEnv;
        case null.volEnvHold:
          return q.holdVolEnv;
        case null.volEnvDecay:
          return q.decayVolEnv;
        case null.volEnvSustain:
          return { gen: q.sustainVolEnv, newAmount: -e3 };
        case null.volEnvRelease:
          return q.releaseVolEnv;
        case null.modEnvDelay:
          return q.delayModEnv;
        case null.modEnvAttack:
          return q.attackModEnv;
        case null.modEnvHold:
          return q.holdModEnv;
        case null.modEnvDecay:
          return q.decayModEnv;
        case null.modEnvSustain:
          return { gen: q.sustainModEnv, newAmount: -e3 };
        case null.modEnvRelease:
          return q.releaseModEnv;
        case null.filterCutoff:
          return q.initialFilterFc;
        case null.filterQ:
          return q.initialFilterQ;
        case null.chorusSend:
          return q.chorusEffectsSend;
        case null.reverbSend:
          return q.reverbEffectsSend;
        case null.modLfoFreq:
          return q.freqModLFO;
        case null.modLfoDelay:
          return q.delayModLFO;
        case null.vibLfoFreq:
          return q.freqVibLFO;
        case null.vibLfoDelay:
          return q.delayVibLFO;
      }
    }
  }, Is = class extends class {
  } {
    connectionBlocks = Array();
    mode = "dls2";
    get length() {
      return this.connectionBlocks.length;
    }
    copyFrom(e2) {
      this.mode = e2.mode;
      for (let t2 of e2.connectionBlocks) this.connectionBlocks.push(vs.copyFrom(t2));
    }
    fromSFZone(e2) {
      this.mode = "dls2";
      let t2 = new ns();
      t2.copyFrom(e2);
      for (let e3 of t2.generators) {
        let s2;
        switch (e3.type) {
          default:
            continue;
          case q.keyNumToVolEnvDecay:
            s2 = q.decayVolEnv;
            break;
          case q.keyNumToVolEnvHold:
            s2 = q.holdVolEnv;
            break;
          case q.keyNumToModEnvDecay:
            s2 = q.decayModEnv;
            break;
          case q.keyNumToModEnvHold:
            s2 = q.holdModEnv;
        }
        let n2 = t2.getGenerator(s2, void 0), i2 = e3.value * -128;
        if (n2 === void 0) continue;
        let r2 = n2 - 60 / 128 * i2;
        t2.setGenerator(e3.type, i2, false), t2.setGenerator(s2, r2, false);
      }
      for (let e3 of t2.generators) vs.fromSFGenerator(e3, this);
      for (let e3 of t2.modulators) vs.fromSFModulator(e3, this);
    }
    read(e2) {
      let t2 = Q.findListType(e2, "lart"), s2 = Q.findListType(e2, "lar2");
      if (t2) {
        this.mode = "dls1";
        while (t2.data.currentIndex < t2.data.length) {
          let e3 = Q.read(t2.data);
          if (e3.header !== "art1" && e3.header !== "art2") continue;
          let s3 = e3.data, n2 = l(s3, 4);
          if (n2 !== 8) P.warn(`CbSize in articulation mismatch. Expected 8, got ${n2}`);
          let i2 = l(s3, 4);
          for (let e4 = 0; e4 < i2; e4++) this.connectionBlocks.push(vs.read(s3));
        }
      } else if (s2) {
        this.mode = "dls2";
        while (s2.data.currentIndex < s2.data.length) {
          let e3 = Q.read(s2.data);
          if (e3.header !== "art1" && e3.header !== "art2") continue;
          let t3 = e3.data, n2 = l(t3, 4);
          if (n2 !== 8) P.warn(`CbSize in articulation mismatch. Expected 8, got ${n2}`);
          let i2 = l(t3, 4);
          for (let e4 = 0; e4 < i2; e4++) this.connectionBlocks.push(vs.read(t3));
        }
      }
    }
    write() {
      let e2 = new A(8);
      d(e2, 8), d(e2, this.connectionBlocks.length);
      let t2 = this.connectionBlocks.map((e3) => e3.write()), s2 = Q.getParts(this.mode === "dls2" ? "art2" : "art1", [e2, ...t2]);
      return Q.getParts(this.mode === "dls2" ? "lar2" : "lart", s2, false, true);
    }
    toSFZone(e2) {
      let t2 = (t3, s2, n2, i2) => {
        let r2 = t3 / -128;
        e2.setGenerator(s2, r2);
        if (r2 <= 120) {
          let s3 = Math.round(60 / 128 * t3), r3 = this.connectionBlocks.find((e3) => e3.isStaticParameter && e3.destination === i2);
          if (r3) e2.setGenerator(n2, s3 + r3.shortScale);
        }
      };
      for (let t3 of this.connectionBlocks) {
        let s2 = t3.shortScale, n2 = t3.source.source, i2 = t3.control.source, r2 = t3.destination;
        if (t3.isStaticParameter) {
          t3.toSFGenerator(e2);
          continue;
        }
        if (i2 === null.none) if (n2 === null.keyNum) {
          if (r2 === null.pitch) {
            e2.setGenerator(q.scaleTuning, s2 / 128);
            continue;
          }
          if (r2 === null.modEnvHold || r2 === null.modEnvDecay || r2 === null.volEnvHold || r2 === null.volEnvDecay) continue;
        } else {
          let n3 = t3.toCombinedSFDestination();
          if (n3) {
            e2.setGenerator(n3, s2);
            continue;
          }
        }
        t3.toSFModulator(e2);
      }
      for (let e3 of this.connectionBlocks) {
        if (e3.source.source !== null.keyNum) continue;
        let s2 = e3.shortScale;
        switch (e3.destination) {
          default:
            break;
          case null.volEnvHold:
            t2(s2, q.keyNumToVolEnvHold, q.holdVolEnv, null.volEnvHold);
            break;
          case null.volEnvDecay:
            t2(s2, q.keyNumToVolEnvDecay, q.decayVolEnv, null.volEnvDecay);
            break;
          case null.modEnvHold:
            t2(s2, q.keyNumToModEnvHold, q.holdModEnv, null.modEnvHold);
            break;
          case null.modEnvDecay:
            t2(s2, q.keyNumToModEnvDecay, q.decayModEnv, null.modEnvDecay);
        }
      }
      if (this.mode === "dls1") {
        e2.setGenerator(q.delayVibLFO, e2.getGenerator(q.delayModLFO, null)), e2.setGenerator(q.freqVibLFO, e2.getGenerator(q.freqModLFO, null)), e2.setGenerator(q.vibLfoToPitch, e2.getGenerator(q.modLfoToPitch, null)), e2.setGenerator(q.modLfoToPitch, null);
        for (let t3 of e2.modulators) if (t3.destination === q.modLfoToPitch) t3.destination = q.vibLfoToPitch;
      }
    }
  }, Cs = class e2 {
    channel = 1;
    tableIndex;
    fusOptions = 0;
    phaseGroup = 0;
    constructor(e3) {
      this.tableIndex = e3;
    }
    static copyFrom(t2) {
      let s2 = new e2(t2.tableIndex);
      return s2.channel = t2.channel, s2.phaseGroup = t2.phaseGroup, s2.fusOptions = t2.fusOptions, s2;
    }
    static read(t2) {
      let s2 = l(t2.data, 2), n2 = l(t2.data, 2), i2 = l(t2.data, 4), r2 = l(t2.data, 4), a2 = new e2(r2);
      return a2.channel = i2, a2.fusOptions = s2, a2.phaseGroup = n2, a2;
    }
    static fromSFZone(t2, s2) {
      let n2 = t2.indexOf(s2.sample);
      if (n2 === -1) throw Error(`Wave link error: Sample ${s2.sample.name} does not exist in the sample list.`);
      let i2 = new e2(n2);
      switch (s2.sample.sampleType) {
        default:
        case G.leftSample:
        case G.monoSample:
          i2.channel = 1;
          break;
        case G.rightSample:
          i2.channel = 2;
      }
      return i2;
    }
    write() {
      let e3 = new A(12);
      return p(e3, this.fusOptions), p(e3, this.phaseGroup), d(e3, this.channel), d(e3, this.tableIndex), Q.write("wlnk", e3);
    }
  }, ks = class e2 extends class {
  } {
    articulation = new Is();
    keyRange = { min: 0, max: 127 };
    velRange = { min: 0, max: 127 };
    keyGroup = 0;
    fusOptions = 0;
    usLayer = 0;
    waveSample;
    waveLink;
    constructor(e3, t2) {
      super(), this.waveSample = t2, this.waveLink = e3;
    }
    static copyFrom(t2) {
      let s2 = new e2(Cs.copyFrom(t2.waveLink), hs.copyFrom(t2.waveSample));
      return s2.keyGroup = t2.keyGroup, s2.keyRange = { ...t2.keyRange }, s2.velRange = { ...t2.velRange }, s2.usLayer = t2.usLayer, s2.fusOptions = t2.fusOptions, s2.articulation.copyFrom(t2.articulation), s2;
    }
    static read(t2, s2) {
      let n2 = this.verifyAndReadList(s2, "rgn ", "rgn2"), i2 = n2.find((e3) => e3.header === "wsmp"), r2 = i2 ? hs.read(i2) : void 0, a2 = n2.find((e3) => e3.header === "wlnk");
      if (!a2) {
        P.warn("Invalid DLS region: missing 'wlnk' chunk! Discarding...");
        return;
      }
      let o2 = Cs.read(a2), c2 = n2.find((e3) => e3.header === "rgnh");
      if (!c2) {
        P.warn("Invalid DLS region: missing 'rgnh' chunk! Discarding...");
        return;
      }
      let u2 = t2[o2.tableIndex];
      if (!u2) e2.parsingError(`Invalid sample index: ${o2.tableIndex}. Samples available: ${t2.length}`);
      r2 ??= u2.waveSample;
      let p2 = new e2(o2, r2), d2 = l(c2.data, 2), h2 = l(c2.data, 2), g2 = l(c2.data, 2), A2 = l(c2.data, 2);
      if (g2 === 0 && A2 === 0) A2 = 127, g2 = 0;
      p2.keyRange.max = h2, p2.keyRange.min = d2, p2.velRange.max = A2, p2.velRange.min = g2, p2.fusOptions = l(c2.data, 2), p2.keyGroup = l(c2.data, 2);
      if (c2.data.length - c2.data.currentIndex >= 2) p2.usLayer = l(c2.data, 2);
      return p2.articulation.read(n2), p2;
    }
    static fromSFZone(t2, s2) {
      let n2 = hs.fromSFZone(t2), i2 = Cs.fromSFZone(s2, t2), r2 = new e2(i2, n2);
      return r2.keyRange.min = Math.max(t2.keyRange.min, 0), r2.keyRange.max = t2.keyRange.max, r2.velRange.min = Math.max(t2.velRange.min, 0), r2.velRange.max = t2.velRange.max, r2.keyGroup = t2.getGenerator(q.exclusiveClass, 0), r2.articulation.fromSFZone(t2), r2;
    }
    write() {
      let e3 = [this.writeHeader(), this.waveSample.write(), this.waveLink.write(), ...this.articulation.write()];
      return Q.getParts("rgn2", e3, false, true);
    }
    toSFZone(t2, s2, n2) {
      let i2 = s2[this.waveLink.tableIndex];
      if (!i2) e2.parsingError(`Invalid sample index: ${this.waveLink.tableIndex}`);
      let r2 = t2.createZone(i2);
      r2.keyRange = { ...this.keyRange }, r2.velRange = { ...this.velRange };
      if (this.keyRange.max === 127 && this.keyRange.min === 0) r2.keyRange.min = -1;
      if (this.velRange.max === 127 && this.velRange.min === 0) r2.velRange.min = -1;
      if (this.keyGroup !== 0) r2.setGenerator(q.exclusiveClass, this.keyGroup);
      return this.waveSample.toSFZone(r2, i2), (this.articulation.length > 0 || !n2 ? this.articulation : n2).toSFZone(r2), r2.generators = r2.generators.filter((e3) => e3.value !== De[e3.type].def), r2;
    }
    writeHeader() {
      let e3 = new A(14);
      return p(e3, Math.max(this.keyRange.min, 0)), p(e3, this.keyRange.max), p(e3, Math.max(this.velRange.min, 0)), p(e3, this.velRange.max), p(e3, this.fusOptions), p(e3, this.keyGroup), p(e3, this.usLayer), Q.write("rgnh", e3);
    }
  }, ws = class e2 extends class {
  } {
    articulation = new Is();
    regions = Array();
    name = "Unnamed";
    bankLSB = 0;
    bankMSB = 0;
    isGMGSDrum = false;
    program = 0;
    static copyFrom(t2) {
      let s2 = new e2();
      s2.name = t2.name, s2.isGMGSDrum = t2.isGMGSDrum, s2.bankMSB = t2.bankMSB, s2.bankLSB = t2.bankLSB, s2.program = t2.program, s2.articulation.copyFrom(t2.articulation);
      for (let e3 of t2.regions) s2.regions.push(ks.copyFrom(e3));
      return s2;
    }
    static read(t2, s2) {
      let n2 = this.verifyAndReadList(s2, "ins "), i2 = n2.find((e3) => e3.header === "insh");
      if (!i2) throw Error("No instrument header!");
      let r2 = ``, a2 = Q.findListType(n2, "INFO");
      if (a2) while (a2.data.currentIndex < a2.data.length) {
        let e3 = Q.read(a2.data);
        if (e3.header === "INAM") {
          r2 = ne(e3.data).trim();
          break;
        }
      }
      if (r2.length === 0) r2 = `Unnamed Instrument`;
      let o2 = new e2();
      o2.name = r2;
      let c2 = l(i2.data, 4), u2 = l(i2.data, 4);
      o2.program = l(i2.data, 4) & 127, o2.bankMSB = u2 >>> 8 & 127, o2.bankLSB = u2 & 127, o2.isGMGSDrum = u2 >>> 31 > 0, P.groupCollapsed(`%cParsing %c"${r2}"%c...`, C.info, C.recognized, C.info);
      try {
        let e3 = Q.findListType(n2, "lrgn");
        if (!e3) throw Error("No region list!");
        o2.articulation.read(n2);
        for (let s3 = 0; s3 < c2; s3++) {
          let s4 = Q.read(e3.data);
          this.verifyHeader(s4, "LIST");
          let n3 = f(s4.data, 4);
          if (n3 !== "rgn " && n3 !== "rgn2") this.parsingError(`Invalid DLS region! Expected "rgn " or "rgn2" got "${n3}"`);
          let i3 = ks.read(t2, s4);
          if (i3) o2.regions.push(i3);
        }
      } finally {
        P.groupEnd();
      }
      return o2;
    }
    static fromSFPreset(t2, s2) {
      let n2 = new e2();
      n2.name = t2.name, n2.bankLSB = t2.bankLSB, n2.bankMSB = t2.bankMSB, n2.program = t2.program, n2.isGMGSDrum = t2.isGMGSDrum, P.group(`%cConverting %c${t2.toString()}%c to DLS...`, C.info, C.value, C.info);
      try {
        let e3 = t2.toFlattenedInstrument();
        for (let t3 of e3.zones) n2.regions.push(ks.fromSFZone(t3, s2));
      } finally {
        P.groupEnd();
      }
      return n2;
    }
    write() {
      P.groupCollapsed(`%cWriting %c${this.name}%c...`, C.info, C.recognized, C.info);
      try {
        let e3 = [this.writeHeader()], t2 = this.regions.flatMap((e4) => e4.write());
        for (let s3 of Q.getParts("lrgn", t2, false, true)) e3.push(s3);
        if (this.articulation.length > 0) for (let t3 of this.articulation.write()) e3.push(t3);
        let s2 = Q.writeParts("INAM", [ie(this.name), new Uint8Array(1)]);
        return e3.push(Q.write("INFO", s2, false, true)), Q.writeParts("ins ", e3, false, true);
      } finally {
        P.groupEnd();
      }
    }
    toSFPreset(e3) {
      let t2 = new ls(e3);
      t2.name = this.name, t2.bankMSB = this.bankMSB, t2.bankLSB = this.bankLSB, t2.isGMGSDrum = this.isGMGSDrum, t2.program = this.program;
      let s2 = new us();
      s2.name = this.name, t2.createZone(s2);
      for (let t3 of this.regions) t3.toSFZone(s2, e3.samples, this.articulation);
      s2.globalize();
      if (!s2.globalZone.modulators.some((e4) => e4.destination === q.reverbEffectsSend)) s2.globalZone.addModulators(J.copyFrom(fs));
      if (!s2.globalZone.modulators.some((e4) => e4.destination === q.chorusEffectsSend)) s2.globalZone.addModulators(J.copyFrom(ys));
      s2.globalZone.generators = s2.globalZone.generators.filter((e4) => e4.value !== De[e4.type].def), e3.addPresets(t2), e3.addInstruments(s2);
    }
    writeHeader() {
      let e3 = new A(12);
      d(e3, this.regions.length);
      let t2 = (this.bankMSB & 127) << 8 | this.bankLSB & 127;
      if (this.isGMGSDrum) t2 |= 1 << 31;
      return d(e3, t2), d(e3, this.program & 127), Q.write("insh", e3);
    }
  }, Es = class e2 extends class {
  } {
    samples = Array();
    instruments = Array();
    soundBankInfo = { name: "Unnamed DLS sound bank", software: "SpessaSynth", soundEngine: "DLS Level 2.2", product: "SpessaSynth DLS", version: { major: 2, minor: 4 } };
    static read(t2, s2 = true) {
      if (!t2) throw Error("No data provided!");
      let n2 = new A(t2), i2 = Q.read(n2, false, false);
      this.verifyHeader(i2, "RIFF"), this.verifyText(f(n2, 4), "DLS ");
      let r2 = [];
      while (n2.currentIndex < n2.length) r2.push(Q.read(n2));
      let a2 = new e2(), o2 = Q.findListType(r2, "INFO");
      if (o2) while (o2.data.currentIndex < o2.data.length) {
        let e3 = Q.read(o2.data), t3 = e3.header, s3 = ne(e3.data);
        switch (t3) {
          case "INAM":
            a2.soundBankInfo.name = s3;
            break;
          case "ICRD":
            a2.soundBankInfo.creationDate = ke(s3);
            break;
          case "ICMT":
            a2.soundBankInfo.comment = s3;
            break;
          case "ISBJ":
            a2.soundBankInfo.subject = s3;
            break;
          case "ICOP":
            a2.soundBankInfo.copyright = s3;
            break;
          case "IENG":
            a2.soundBankInfo.engineer = s3;
            break;
          case "IPRD":
            a2.soundBankInfo.product = s3;
            break;
          case "ISFT":
            a2.soundBankInfo.software = s3;
        }
      }
      this.printInfo(a2);
      let c2 = r2.find((e3) => e3.header === "colh");
      if (!c2) this.parsingError("No colh chunk!");
      let u2 = l(c2.data, 4);
      P.info(`%cInstruments amount: %c${u2}`, C.info, C.recognized);
      let p2 = Q.findListType(r2, "wvpl");
      if (!p2) this.parsingError("No wvpl chunk!");
      let d2 = this.verifyAndReadList(p2, "wvpl");
      for (let e3 of d2) a2.samples.push(As.read(e3, s2));
      let h2 = Q.findListType(r2, "lins");
      if (!h2) this.parsingError("No lins chunk!");
      let g2 = this.verifyAndReadList(h2, "lins");
      P.groupCollapsed("%cLoading instruments...", C.info);
      if (g2.length !== u2) P.warn(`Colh reported invalid amount of instruments. Detected ${g2.length}, expected ${u2}`);
      try {
        for (let e3 of g2) a2.instruments.push(ws.read(a2.samples, e3));
      } finally {
        P.groupEnd();
      }
      let m2 = r2.find((e3) => e3.header === "pgal");
      if (m2) {
        P.info("%cFound the instrument aliasing chunk!", C.recognized);
        let e3 = m2.data;
        if (e3[0] !== 0 || e3[1] !== 1 || e3[2] !== 2 || e3[3] !== 3) e3.currentIndex += 4;
        let t3 = a2.instruments.find((e4) => Be.isXGDrum(e4.bankMSB) || e4.isGMGSDrum);
        if (!t3) return P.warn("MobileBAE aliasing chunk without a drum preset. Aborting!"), a2;
        let s3 = e3.slice(e3.currentIndex, e3.currentIndex + 128);
        e3.currentIndex += 128;
        for (let e4 = 0; e4 < 128; e4++) {
          let n3 = s3[e4];
          if (n3 === e4) continue;
          let i3 = t3.regions.find((e5) => e5.keyRange.max === n3 && e5.keyRange.min === n3);
          if (!i3) {
            P.warn(`Invalid drum alias ${e4} to ${n3}: region does not exist.`);
            continue;
          }
          let r3 = ks.copyFrom(i3);
          r3.keyRange.max = e4, r3.keyRange.min = e4;
          let a3 = new vs(new ms(null.none, 0, false, false), new ms(null.none, 0, false, false), null.keyNum, 0, n3 << 16);
          r3.articulation.connectionBlocks.push(a3), t3.regions.push(r3);
        }
        e3.currentIndex += 4;
        while (e3.currentIndex < e3.length) {
          let t4 = l(e3, 2), s4 = t4 & 127, n3 = t4 >> 7 & 127, i3 = e3[e3.currentIndex++], r3 = e3[e3.currentIndex++];
          if (r3 !== 0) P.warn(`Invalid alias byte. Expected 0, got ${r3}`);
          let o3 = l(e3, 2), c3 = o3 & 127, u3 = o3 >> 7 & 127, p3 = e3[e3.currentIndex++];
          if ((r3 = e3[e3.currentIndex++]) !== 0) P.warn(`Invalid alias header. Expected 0, got ${r3}`);
          let d3 = a2.instruments.find((e4) => e4.bankLSB === c3 && e4.bankMSB === u3 && e4.program === p3 && !e4.isGMGSDrum);
          if (!d3) {
            P.warn(`Invalid alias. Missing instrument: ${c3}:${u3}:${p3}`);
            continue;
          }
          let h3 = ws.copyFrom(d3);
          h3.bankMSB = n3, h3.bankLSB = s4, h3.program = i3, a2.instruments.push(h3);
        }
      }
      return P.info(`%cParsing finished! %c"${a2.soundBankInfo.name || "UNNAMED"}"%c has %c${a2.instruments.length}%c instruments and %c${a2.samples.length}%c samples.`, C.info, C.recognized, C.info, C.recognized, C.info, C.recognized, C.info), a2;
    }
    static fromSF(t2, s2) {
      P.info("%cConverting to DLS level 2...", C.info);
      let n2 = new e2();
      n2.soundBankInfo = { ...t2.soundBankInfo };
      for (let e3 = 0; e3 < t2.samples.length; e3++) {
        let i2 = t2.samples[e3];
        n2.samples.push(As.fromSFSample(i2)), s2?.((e3 + 1) / t2.samples.length);
      }
      for (let e3 of t2.presets) {
        let s3 = ws.fromSFPreset(e3, t2.samples);
        for (let { waveLink: e4, waveSample: t3 } of s3.regions) if (!n2.samples[e4.tableIndex].canLoop) t3.loops.length = 0;
        n2.instruments.push(s3);
      }
      return P.info("%cConversion complete!", C.recognized), n2;
    }
    static printInfo(e3) {
      for (let [t2, s2] of Object.entries(e3.soundBankInfo)) if (s2 !== void 0) "object" == typeof s2 && "major" in s2 ? P.info(`%c${t2}: %c"${s2.major}.${s2.minor}"`, C.info, C.recognized) : P.info(`%c${t2}: %c${s2.toLocaleString()}`, C.info, C.recognized);
    }
    write(e3 = null) {
      let t2 = ae(e3, null), s2 = new A(4);
      d(s2, this.instruments.length);
      let n2 = Q.write("colh", s2);
      P.info("%cWriting instruments...", C.info);
      let i2 = Q.getParts("lins", this.instruments.map((e4) => e4.write()), false, true);
      P.info("%cSuccess!", C.recognized), P.info("%cWriting WAVE samples...", C.info);
      let r2 = 0, a2 = [], o2 = [], l2 = 0;
      for (let e4 of this.samples) {
        let s3 = e4.write();
        l2++, t2.progressFunction?.(l2 / this.samples.length), P.info(`%cWrote sample %c${l2}. ${e4.name}%c of %c${this.samples.length}.`, C.info, C.recognized, C.info, C.recognized), a2.push(r2), r2 += s3.reduce((e5, t3) => e5 + t3.length, 0), o2.push(...s3);
      }
      let c2 = Q.getParts("wvpl", o2, false, true);
      P.info("%cSucceeded!", C.recognized);
      let u2 = new A(8 + 4 * a2.length);
      d(u2, 8), d(u2, a2.length);
      for (let e4 of a2) d(u2, e4);
      let p2 = Q.write("ptbl", u2), h2 = [], g2 = this.soundBankInfo, m2 = (e4, t3) => {
        t3 && h2.push(...Q.getParts(e4, [ie(t3), new Uint8Array(1)]));
      };
      m2("INAM", g2.name), m2("ICMT", g2.comment), m2("ICOP", g2.copyright), m2("ICRD", we(g2.creationDate)), m2("IENG", g2.engineer), m2("IPRD", g2.product), m2("ISFT", t2.software), m2("ISBJ", g2.subject), P.info("%cCombining everything...", C.info);
      let f2 = [y("DLS "), n2, ...i2, p2, ...c2, ...Q.getParts("INFO", h2, false, true)];
      if (f2.reduce((e4, t3) => e4 + t3.length, 0) > 4294967295) throw Error("The file is over 4 GB, which DLS can't store.");
      let b2 = Q.writeParts("RIFF", f2);
      return P.info("%cSaved successfully!", C.recognized), b2.buffer;
    }
    toSF() {
      P.info("%cConverting DLS to SF2...", C.info);
      let e3 = new Ss("dls");
      e3.soundBankInfo = { ...this.soundBankInfo, version: { major: 2, minor: 4 } };
      for (let t2 of this.samples) t2.toSFSample(e3);
      for (let t2 of this.instruments) t2.toSFPreset(e3);
      return e3.flush(), P.info("%cConversion complete!", C.recognized), e3;
    }
  }, Bs = class {
    created = { customCurves: Array(), samples: Array(), instruments: Array(), presets: Array() };
    bank;
    options;
    sampleClones = /* @__PURE__ */ new Map();
    curveClones = /* @__PURE__ */ new Map();
    instrumentClones = /* @__PURE__ */ new Map();
    takenNames = /* @__PURE__ */ new Map();
    constructor(e2, t2 = null) {
      this.bank = e2, this.options = ae(t2, null);
    }
    get ownReuse() {
      return this.options.reuseByName ? "name" : "none";
    }
    getClone(e2) {
      return e2 instanceof Zt ? this.sampleClones.get(e2) : e2 instanceof at ? this.curveClones.get(e2) : this.instrumentClones.get(e2);
    }
    cloneCustomCurve(e2) {
      return this.copyCurve(e2, this.ownReuse);
    }
    cloneCurvesOf(e2) {
      for (let t2 of e2) for (let e3 of [t2.primarySource, t2.secondarySource]) if (e3.curve instanceof at) e3.curve = this.copyCurve(e3.curve, this.options.reuseChildren);
    }
    cloneSample(e2) {
      return this.copySample(e2, this.ownReuse);
    }
    cloneInstrument(e2) {
      return this.copyInstrument(e2, this.ownReuse);
    }
    clonePreset(e2) {
      let t2 = [this.bank.presets, this.created.presets], s2 = this.findReused(e2, t2, this.ownReuse);
      if (s2) return s2;
      let n2 = new ls(this.bank);
      n2.name = this.getFreeName(e2.name, "presets", t2), n2.bankMSB = e2.bankMSB, n2.bankLSB = e2.bankLSB, n2.isGMGSDrum = e2.isGMGSDrum, n2.program = e2.program, n2.library = e2.library, n2.genre = e2.genre, n2.morphology = e2.morphology, n2.globalZone.copyFrom(e2.globalZone), this.cloneCurvesOf(n2.globalZone.modulators);
      for (let t3 of e2.zones) {
        let e3 = n2.createZone(this.copyInstrument(t3.instrument, this.options.reuseChildren));
        e3.copyFrom(t3), this.cloneCurvesOf(e3.modulators);
      }
      this.created.presets.push(n2);
      if (this.options.addToBank) this.bank.addPresets(n2);
      return n2;
    }
    copyInstrument(e2, t2) {
      let s2 = this.instrumentClones.get(e2);
      if (s2) return s2;
      let n2 = [this.bank.instruments, this.created.instruments], i2 = this.findReused(e2, n2, t2);
      if (i2) return i2;
      let r2 = new us();
      r2.name = this.getFreeName(e2.name, "instruments", n2), r2.globalZone.copyFrom(e2.globalZone), this.cloneCurvesOf(r2.globalZone.modulators);
      for (let t3 of e2.zones) {
        let e3 = r2.createZone(this.copySample(t3.sample, this.options.reuseChildren));
        e3.copyFrom(t3), this.cloneCurvesOf(e3.modulators);
      }
      this.instrumentClones.set(e2, r2), this.created.instruments.push(r2);
      if (this.options.addToBank) this.bank.addInstruments(r2);
      return r2;
    }
    copySample(e2, t2) {
      let s2 = this.sampleClones.get(e2);
      if (s2) return s2;
      let n2 = [this.bank.samples, this.created.samples], i2 = this.findReused(e2, n2, t2);
      if (i2) return i2;
      let r2 = new Zt(this.getFreeName(e2.name, "samples", n2), e2.sampleRate, e2.originalKey, e2.pitchCorrection, e2.sampleType, e2.loopStart, e2.loopEnd), a2 = e2.getRawData();
      if (e2.hasData && !a2) r2.setAudioData(e2.getAudioData(), e2.sampleRate);
      else if (a2 instanceof Int16Array) r2.setRawData(a2);
      else r2.setRawData(a2 ?? new Uint8Array(0), e2.sampleLength), a2 || r2.releaseData();
      this.sampleClones.set(e2, r2), this.created.samples.push(r2);
      if (this.options.addToBank) this.bank.addSamples(r2);
      let o2 = e2.linkedSample;
      if (o2) {
        let t3 = this.sampleClones.get(o2);
        t3 ? r2.setLinkedSample(t3, e2.sampleType) : this.copySample(o2, "none");
      }
      return r2;
    }
    copyCurve(e2, t2) {
      let s2 = this.curveClones.get(e2);
      if (s2) return s2;
      let n2 = [this.bank.customCurves, this.created.customCurves], i2;
      if (t2 === "name") for (let t3 of n2) {
        if (i2 = t3.find((t4) => t4.name === e2.name && t4.isIdentical(e2))) break;
      }
      else i2 = this.findReused(e2, n2, t2);
      if (i2) return i2;
      let r2 = at.copyFrom(e2);
      this.curveClones.set(e2, r2), this.created.customCurves.push(r2);
      if (this.options.addToBank) this.bank.customCurves.push(r2);
      return r2;
    }
    findReused(e2, t2, s2) {
      switch (s2) {
        case "none":
          return;
        case "identity":
          return t2.some((t3) => t3.includes(e2)) ? e2 : void 0;
        case "name":
          for (let s3 of t2) {
            let t3 = s3.find((t4) => t4.name === e2.name);
            if (t3) return t3;
          }
      }
    }
    getFreeName(e2, t2, s2) {
      let n2 = this.takenNames.get(t2);
      if (!n2) {
        n2 = /* @__PURE__ */ new Set();
        for (let e3 of s2) for (let t3 of e3) n2.add(t3.name);
        this.takenNames.set(t2, n2);
      }
      let i2 = e2;
      if (n2.has(e2)) {
        let t3 = e2.slice(0, 37), s3 = 1;
        while (n2.has(`${t3}-${s3}`)) s3++;
        i2 = `${t3}-${s3}`;
      }
      return n2.add(i2), i2;
    }
  }, Ss = class e2 {
    static ready = null;
    customCurves = [];
    soundBankInfo = { name: "Unnamed", creationDate: /* @__PURE__ */ new Date(), software: "SpessaSynth", soundEngine: "E-mu 10K2", version: { major: 2, minor: 4 } };
    presets = [];
    samples = [];
    instruments = [];
    bankType;
    storedDefaultModulators = Array();
    latestDefaultModulators;
    constructor(e3 = "sfe", t2 = true) {
      this.bankType = e3;
      if (t2) {
        let e4 = kt();
        this.customCurves.push(...e4.curves), this.defaultModulators = e4.modulators;
      }
    }
    get type() {
      return this.bankType;
    }
    get defaultModulators() {
      return this.storedDefaultModulators;
    }
    set defaultModulators(e3) {
      J.checkAddable(e3, this.storedDefaultModulators);
      for (let e4 of this.storedDefaultModulators) e4.unlinkCurves();
      this.storedDefaultModulators = [...e3];
      for (let e4 of this.storedDefaultModulators) e4.linkCurves(this);
      this.latestDefaultModulators = void 0;
    }
    get effectiveDefaultModulators() {
      return this.latestDefaultModulators ??= J.getLatestOnly(this.storedDefaultModulators), this.latestDefaultModulators;
    }
    _isXGBank = false;
    get isXGBank() {
      return this._isXGBank;
    }
    static mergeSoundBanks(...t2) {
      let s2 = t2[0];
      if (!s2) throw Error("No sound banks provided!");
      let n2 = [...s2.presets];
      for (let e3 of t2.slice(1)) for (let t3 of e3.presets) if (!n2.some((e4) => t3.matches(e4))) n2.push(t3);
      let i2 = new e2(s2.type, false);
      i2.addCustomCurveList(s2.customCurves.filter((e3) => e3.useCount === 0 || e3.linkedTo.some((e4) => e4 !== s2))), i2.addCompletePresets(n2), i2.soundBankInfo = { ...s2.soundBankInfo };
      let r2 = Ct(s2.defaultModulators);
      return i2.addCustomCurveList(r2.curves), i2.defaultModulators = r2.modulators, i2.flush(), i2;
    }
    static copyFrom(t2) {
      let s2 = new e2(t2.type, false), n2 = new Bs(s2, { reuseByName: false, reuseChildren: "none" });
      for (let e3 of t2.customCurves) n2.cloneCustomCurve(e3);
      for (let e3 of t2.presets) n2.clonePreset(e3);
      s2.soundBankInfo = { ...t2.soundBankInfo };
      let i2 = t2.defaultModulators.map((e3) => J.copyFrom(e3));
      return n2.cloneCurvesOf(i2), s2.defaultModulators = i2, s2.flush(), s2;
    }
    static getSampleSoundBankFile() {
      let t2 = new e2(), s2 = new Float32Array(128);
      for (let e3 = 0; e3 < 128; e3++) s2[e3] = e3 / 128 * 2 - 1;
      let n2 = new Xt();
      n2.name = "Saw", n2.originalKey = 65, n2.pitchCorrection = 20, n2.loopEnd = 128, n2.setAudioData(s2, 44100), t2.addSamples(n2);
      let i2 = new us();
      i2.name = "Saw Wave", i2.globalZone.addGenerators(new wt(q.initialAttenuation, 150), new wt(q.releaseVolEnv, -1e3), new wt(q.sampleModes, 1)), i2.createZone(n2), i2.createZone(n2).setGenerator(q.fineTune, -9), t2.addInstruments(i2);
      let r2 = new ls(t2);
      return r2.name = "Saw Wave", r2.createZone(i2), t2.addPresets(r2), t2.soundBankInfo.name = "SpessaSynth Sample Sound Bank", t2.flush(), t2.writeSF2();
    }
    clearDefaultModulatorCache() {
      this.latestDefaultModulators = void 0;
    }
    resetDefaultModulators() {
      let e3 = /* @__PURE__ */ new Set();
      _s(this.defaultModulators, e3), this.defaultModulators = [], this.customCurves = this.customCurves.filter((t3) => !e3.has(t3) || t3.useCount > 0);
      let t2 = kt();
      this.addCustomCurveList(t2.curves), this.defaultModulators = t2.modulators;
    }
    addCompletePresets(e3) {
      this.addElements(this.presets, e3);
      let t2 = [];
      for (let s3 of e3) for (let e4 of s3.zones) if (e4.instrument && !t2.includes(e4.instrument)) t2.push(e4.instrument);
      this.addElements(this.instruments, t2);
      let s2 = [];
      for (let e4 of t2) for (let t3 of e4.zones) if (t3.sample && !s2.includes(t3.sample)) s2.push(t3.sample);
      this.addElements(this.samples, s2);
      let n2 = /* @__PURE__ */ new Set();
      for (let s3 of [...e3, ...t2]) {
        _s(s3.globalZone.modulators, n2);
        for (let e4 of s3.zones) _s(e4.modulators, n2);
      }
      this.addCustomCurveList([...n2]);
    }
    addCustomCurves(...e3) {
      this.addCustomCurveList(e3);
    }
    addCustomCurveList(e3) {
      if (e3.length < 64) {
        for (let t3 of e3) if (!this.customCurves.includes(t3)) this.customCurves.push(t3);
        return;
      }
      let t2 = new Set(this.customCurves);
      for (let s2 of e3) if (!t2.has(s2)) t2.add(s2), this.customCurves.push(s2);
    }
    deleteCustomCurve(e3) {
      let t2 = this.customCurves.indexOf(e3);
      if (t2 === -1) throw Error(`The curve "${e3.toString()}" does not belong to this sound bank.`);
      if (e3.useCount > 0) throw Error(`The curve "${e3.toString()}" is still used by ${e3.useCount} modulator sources.`);
      this.customCurves.splice(t2, 1);
    }
    writeDLS(e3 = null) {
      let t2 = e3.progressFunction;
      P.groupCollapsed("%cSaving DLS...", C.info);
      try {
        return Es.fromSF(this, t2 ? (e4) => t2(e4 / 2) : void 0).write({ ...e3, progressFunction: t2 ? (e4) => t2(0.5 + e4 / 2) : void 0 });
      } finally {
        P.groupEnd();
      }
    }
    writeSF2(e3 = null) {
      return this.writeSoundFont("sf2", e3);
    }
    writeSF3(e3 = null) {
      return this.writeSoundFont("sf3", e3);
    }
    getSF2Losses() {
      return function(e3) {
        let t2 = new Set(e3.samples.filter((e4) => !Ot(e4) || !e4.hasData || !Ge(e4, "s16le") && Ue(e4) === void 0)), s2 = { generators: 0, alternatingLoops: 0, modulators: 0, defaultModulators: 0, customCurves: 0, addedModulators: 0, sendAmounts: 0, bankNumbers: 0, sampleFormats: e3.samples.filter((e4) => {
          let s3 = e4.getRawData(), n3 = s3 && R(s3);
          return n3 !== void 0 && n3 !== "vorbis" && n3 !== "other" && k[n3] > 2 && !t2.has(e4);
        }).length, silentSamples: t2.size }, n2 = Array(), i2 = Kt(e3);
        if (i2) {
          let t3 = e3.defaultModulators, i3 = Vt(t3, Jt(t3.filter((e4) => Nt(e4))).modulators);
          s2.defaultModulators = i3.lost.length, s2.addedModulators += i3.added, s2.sendAmounts += i3.changedSends, n2.push(...i3.lost);
        }
        let r2 = e3.presets.length;
        for (let [t3, a3] of [...e3.presets, ...e3.instruments].entries()) for (let e4 of [a3.globalZone, ...a3.zones]) {
          for (let t4 of e4.generators) if (t4.type === q.sampleModes) {
            if (t4.value === 4) s2.alternatingLoops++;
            else if (t4.value < 0 || t4.value > 3) s2.generators++;
          } else if (!Pt(t4.type)) s2.generators++;
          let a4 = !i2 && t3 >= r2 && _t(e4.modulators.filter((e5) => Nt(e5))) ? [St()] : [], o3 = Vt(e4.modulators, a4, t3 < r2);
          s2.modulators += o3.lost.length, s2.addedModulators += o3.added, s2.sendAmounts += o3.changedSends, n2.push(...o3.lost);
        }
        let a2 = new Set(n2), o2 = /* @__PURE__ */ new Set();
        for (let t3 of e3.defaultModulators) if (!a2.has(t3)) {
          for (let e4 of [t3.primarySource.curve, t3.secondarySource.curve]) if (e4 instanceof at) o2.add(e4);
        }
        return s2.customCurves = e3.customCurves.filter((e4) => !o2.has(e4)).length, s2.bankNumbers = e3.presets.filter((e4) => (e4.isGMGSDrum ? 0 : zt(e4)) !== e4.bankMSB || e4.bankLSB !== 0).length, s2;
      }(this);
    }
    writeSFe(e3 = null) {
      let t2 = ae(e3, null);
      return ds(this, "sfe", t2.software, true, true, t2.rf64, t2.progressFunction);
    }
    writeSoundFont(e3, t2) {
      let s2 = ae(t2, null);
      return ds(this, e3, s2.software, s2.writeDefaultModulators, s2.writeExtendedLimits, false, s2.progressFunction);
    }
    addPresets(...e3) {
      this.addPresetList(e3);
    }
    addPresetList(e3) {
      this.addElements(this.presets, e3);
    }
    addInstruments(...e3) {
      this.addInstrumentList(e3);
    }
    addInstrumentList(e3) {
      this.addElements(this.instruments, e3);
    }
    addSamples(...e3) {
      this.addSampleList(e3);
    }
    addSampleList(e3) {
      this.addElements(this.samples, e3);
    }
    cloneSample(e3, t2) {
      return new Bs(this, t2).cloneSample(e3);
    }
    cloneInstrument(e3, t2) {
      return new Bs(this, t2).cloneInstrument(e3);
    }
    clonePreset(e3, t2) {
      return new Bs(this, t2).clonePreset(e3);
    }
    flush(e3 = true) {
      this.latestDefaultModulators = void 0;
      if (e3) this.presets.sort(z.compare.bind(z));
      this.parseInternal();
    }
    trim(e3) {
      let t2 = (e4, t3) => {
        let s2 = 0;
        for (let n2 = 0; n2 < e4.zones.length; n2++) {
          let i2 = e4.zones[n2], r2 = i2.keyRange, a2 = i2.velRange, o2 = false;
          for (let [e5, s3] of t3) if (e5 >= r2.min && e5 <= r2.max && [...s3].some((e6) => e6 >= a2.min && e6 <= a2.max)) {
            o2 = true;
            break;
          }
          if (!o2) {
            P.info(`%c${i2.sample.name}%c removed from %c${e4.name}%c.`, C.recognized, C.info, C.recognized, C.info);
            if (e4.deleteZone(n2)) s2++, n2--, P.info(`%c${i2.sample.name}%c deleted`, C.recognized, C.info);
            if (i2.sample.useCount < 1) this.deleteSample(i2.sample);
          }
        }
        return s2;
      };
      P.groupCollapsed("%cTrimming sound bank...", C.info), P.info("Combinations to trim for:", e3);
      for (let s2 = 0; s2 < this.presets.length; s2++) {
        let n2 = this.presets[s2], i2 = e3.get(n2);
        if (i2 === void 0) P.info(`%cDeleting preset %c${n2.name}%c and its zones`, C.info, C.recognized, C.info), this.deletePreset(n2), s2--;
        else {
          P.groupCollapsed(`%cTrimming %c${n2.name}`, C.info, C.recognized), P.info(`Keys for ${n2.name}:`, i2);
          let e4 = 0;
          for (let s3 = 0; s3 < n2.zones.length; s3++) {
            let r2 = n2.zones[s3], a2 = r2.keyRange, o2 = r2.velRange, l2 = false;
            for (let [e5, s4] of i2) if (e5 >= a2.min && e5 <= a2.max && [...s4].some((e6) => e6 >= o2.min && e6 <= o2.max)) {
              l2 = true;
              let e6 = t2(r2.instrument, i2);
              P.info(`%cTrimmed off %c${e6}%c instrument zones from %c${r2.instrument.name}`, C.info, C.recognized, C.info, C.recognized);
              break;
            }
            if (!l2) {
              e4++, n2.deleteZone(s3);
              if (r2.instrument.useCount < 1) this.deleteInstrument(r2.instrument);
              s3--;
            }
          }
          P.info(`%cTrimmed off %c${e4}%c preset zones from %c${n2.name}`, C.info, C.recognized, C.info, C.recognized), P.groupEnd();
        }
      }
      this.removeUnusedElements(), P.info("%cSound bank modified!", C.recognized), P.groupEnd();
    }
    removeUnusedElements() {
      this.instruments = this.instruments.filter((e4) => {
        e4.deleteUnusedZones();
        let t2 = e4.useCount < 1;
        if (t2) e4.delete();
        return !t2;
      }), this.samples = this.samples.filter((e4) => {
        let t2 = e4.useCount < 1;
        if (t2) e4.unlinkSample();
        return !t2;
      });
      let e3 = /* @__PURE__ */ new Set();
      _s(this.defaultModulators, e3);
      for (let t2 of [...this.presets, ...this.instruments]) for (let s2 of [t2.globalZone, ...t2.zones]) _s(s2.modulators, e3);
      this.customCurves = this.customCurves.filter((t2) => e3.has(t2));
    }
    deleteInstrument(e3) {
      let t2 = this.instruments.indexOf(e3);
      if (t2 === -1) throw Error(`The instrument "${e3.name}" does not belong to this sound bank.`);
      e3.delete(), this.instruments.splice(t2, 1);
    }
    deletePreset(e3) {
      let t2 = this.presets.indexOf(e3);
      if (t2 === -1) throw Error(`The preset "${e3.name}" does not belong to this sound bank.`);
      e3.delete(), this.presets.splice(t2, 1);
    }
    deleteSample(e3) {
      let t2 = this.samples.indexOf(e3);
      if (t2 === -1) throw Error(`The sample "${e3.name}" does not belong to this sound bank.`);
      e3.unlinkSample(), this.samples.splice(t2, 1);
    }
    getPreset(e3, t2) {
      return z.selectPatch(this.presets, e3, t2);
    }
    destroySoundBank() {
      this.presets.length = 0, this.instruments.length = 0, this.samples.length = 0, this.defaultModulators = [], this.customCurves.length = 0;
    }
    addElements(e3, t2) {
      for (let s2 of t2) e3.push(s2);
    }
    parsingError(e3) {
      throw Error(`SF parsing error: ${e3} The file may be corrupted.`);
    }
    parseInternal() {
      this._isXGBank = false;
      let e3 = /* @__PURE__ */ new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 17, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 40, 41, 48, 56, 57, 58, 64, 65, 66, 126, 127]);
      for (let t2 of this.presets) if (Be.isXGDrum(t2.bankMSB)) {
        this._isXGBank = true;
        if (!e3.has(t2.program)) {
          this._isXGBank = false, P.info(`%cThis bank is not valid XG. Preset %c${t2.toString()}%c is not a valid XG drum. XG mode will use presets on bank 128.`, C.info, C.value, C.info);
          break;
        }
      }
    }
    printInfo() {
      for (let [e3, t2] of Object.entries(this.soundBankInfo)) if (t2 !== void 0) "object" == typeof t2 && "major" in t2 ? P.info(`%c${e3}: %c"${t2.major}.${t2.minor}"`, C.info, C.recognized) : P.info(`%c${e3}: %c${t2.toLocaleString()}`, C.info, C.recognized);
    }
  };
  function _s(e2, t2) {
    for (let s2 of e2) for (let e3 of [s2.primarySource.curve, s2.secondarySource.curve]) if (e3 instanceof at) t2.add(e3);
  }
  let Qs = { none: 0, forward: 1, pingPong: 2 };
  var V = class {
    rows;
    channels;
    data;
    constructor(e2, t2) {
      this.rows = e2, this.channels = t2, this.data = new Uint8Array(e2 * t2 * 5);
    }
    setCell(e2, t2, s2, n2, i2, r2, a2) {
      let o2 = (e2 * this.channels + t2) * 5;
      this.data[o2] = s2, this.data[o2 + 1] = n2, this.data[o2 + 2] = i2, this.data[o2 + 3] = r2, this.data[o2 + 4] = a2;
    }
    getCellOffset(e2, t2) {
      return (e2 * this.channels + t2) * 5;
    }
    getNote(e2) {
      return this.data[e2];
    }
    getInstrument(e2) {
      return this.data[e2 + 1];
    }
    getVolume(e2) {
      return this.data[e2 + 2];
    }
    getEffect(e2) {
      return this.data[e2 + 3];
    }
    getParam(e2) {
      return this.data[e2 + 4];
    }
  };
  function xs() {
    return { enabled: false, points: [], sustainPoint: -1, sustainStart: -1, loopStart: -1, loopEnd: -1 };
  }
  function Ds(e2, t2) {
    let s2 = e2.points;
    for (let e3 = 0; e3 < s2.length - 1; e3++) {
      let n2 = s2[e3], i2 = s2[e3 + 1];
      if (t2 < i2.tick) return t2 <= n2.tick || i2.tick === n2.tick ? n2.value : n2.value + (i2.value - n2.value) * (t2 - n2.tick) / (i2.tick - n2.tick);
    }
    return s2[s2.length - 1]?.value ?? 64;
  }
  function Ms(e2, t2) {
    return { name: e2, sampleMap: new Int16Array(120).fill(t2), volumeEnvelope: xs(), panningEnvelope: xs(), fadeout: 0 };
  }
  function Ls(e2) {
    return e2 > 7 ? e2 - 16 : e2;
  }
  function Ts(e2) {
    return /^\d+$/.test(e2) ? Number.parseInt(e2) : 0;
  }
  (class e2 extends class {
  } {
    formatName = "ProTracker MOD";
    rootKey = 48;
    static getChannelCount(e3) {
      if (e3.length < 1084) return 0;
      let t2 = m(e3, 4, 1080), s2 = null[t2];
      return s2 ? s2 : t2.endsWith("CHN") ? Ts(t2.slice(0, 1)) : t2.endsWith("CH") || t2.endsWith("CN") ? Ts(t2.slice(0, 2)) : t2.startsWith("TDZ") ? Ts(t2.slice(3)) : 0;
    }
    parse(t2) {
      this.channelCount = e2.getChannelCount(t2);
      if (this.channelCount < 1 || this.channelCount > 64) throw Error("Invalid MOD file: unknown channel count.");
      let s2 = m(t2, 4, 1080) === "FLT8", n2 = s2 ? 4 : this.channelCount;
      this.title = m(t2, 20, 0).trim(), this.setPreAmp(Math.min(128, Math.max(32, 256 / this.channelCount))), this.minPeriod = 452, this.maxPeriod = 3424;
      for (let e3 = 0; e3 < this.channelCount; e3++) this.channelPanning.push((e3 & 3) == 1 || (e3 & 3) == 2 ? 192 : 64);
      let i2 = Array(), r2 = Array();
      for (let e3 = 0; e3 < 31; e3++) {
        let s3 = 20 + e3 * 30, n3 = m(t2, 22, s3);
        r2.push(n3);
        let a3 = Ls(t2[s3 + 24] & 15);
        i2.push({ length: o(t2, 2, s3 + 22) * 2, loopStart: o(t2, 2, s3 + 26) * 2, loopLength: o(t2, 2, s3 + 28) * 2 }), this.samples.push({ name: n3, data: new Float32Array(0), loopType: Qs.none, loopStart: 0, loopEnd: 0, volume: Math.min(64, t2[s3 + 25]), panning: -1, finetune: a3, relativeNote: 0, middleCRate: 14187580 / 1712 * Math.pow(2, a3 / 96), vibratoType: 0, vibratoSweep: 0, vibratoDepth: 0, vibratoRate: 0 }), this.instruments.push(Ms(n3, e3));
      }
      this.comment = r2.join("\n").trim();
      let a2 = Math.min(128, t2[950]);
      if (t2[951] < a2) this.restartPosition = t2[951];
      let l2 = 0;
      for (let e3 = 0; e3 < 128; e3++) {
        let n3 = t2[952 + e3];
        if (e3 < a2) this.orders.push(s2 ? n3 >> 1 : n3);
        l2 = Math.max(l2, n3 + 1);
      }
      if (s2) l2++;
      let c2 = 1084;
      for (let e3 = 0; e3 < l2; e3++) {
        if (!s2 || e3 % 2 == 0) this.patterns.push(new V(64, this.channelCount));
        let i3 = this.patterns[this.patterns.length - 1], r3 = s2 ? e3 % 2 * 4 : 0;
        for (let e4 = 0; e4 < 64; e4++) for (let s3 = 0; s3 < n2; s3++) {
          let n3 = t2[c2++] ?? 0, a3 = t2[c2++] ?? 0, o2 = t2[c2++] ?? 0, l3 = t2[c2++] ?? 0, u2 = (n3 & 15) << 8 | a3, p2 = u2 > 0 ? 49 + Math.round(12 * Math.log2(428 / u2)) : 0;
          i3.setCell(e4, r3 + s3, Math.max(0, p2), n3 & 240 | o2 >> 4, 0, o2 & 15, l3);
        }
      }
      for (let [e3, s3] of i2.entries()) {
        let n3 = Math.min(s3.length, t2.length - c2);
        if (n3 <= 2) {
          c2 += s3.length;
          continue;
        }
        let i3 = new Float32Array(n3);
        for (let e4 = 0; e4 < n3; e4++) i3[e4] = (t2[c2 + e4] << 24 >> 24) / 128;
        c2 += s3.length;
        let r3 = this.samples[e3];
        r3.data = i3;
        if (s3.loopLength > 2 && s3.loopStart < n3) r3.loopType = Qs.forward, r3.loopStart = s3.loopStart, r3.loopEnd = Math.min(n3, s3.loopStart + s3.loopLength);
      }
    }
    noteToPeriod(e3, t2) {
      return 1712 * Math.pow(2, (49 - e3) / 12 - t2.finetune / 96);
    }
    periodToFrequency(e3) {
      return 14187580 / e3;
    }
    processRow(e3) {
      e3.vibratoDelta = 0;
      let t2 = e3.rowEffect, s2 = e3.rowParam;
      if (e3.rowInstrument) {
        let t3 = this.instruments[e3.rowInstrument - 1];
        if (t3) {
          e3.instrument = t3;
          let s3 = this.samples[e3.rowInstrument - 1];
          e3.volume = s3.volume, e3.finetune = s3.finetune;
        }
      }
      if (t2 === null.extended && s2 >> 4 === null.finetune) e3.finetune = Ls(s2 & 15);
      if (e3.rowNote !== 0 && !this.isNoteDelayed(e3)) this.playRowNote(e3);
      this.processRowEffect(e3, t2, s2);
    }
    processTick(e3) {
      this.processTickEffect(e3, e3.rowEffect, e3.rowParam);
    }
    isNoteDelayed(e3) {
      return e3.rowEffect === null.extended && e3.rowParam >> 4 === null.noteDelay && (e3.rowParam & 15) > 0;
    }
    playRowNote(e3) {
      let t2 = e3.rowEffect;
      if (t2 === null.tonePortamento || t2 === null.tonePortamentoVolumeSlide) {
        if (e3.sample) e3.targetPeriod = this.noteToPeriod(e3.rowNote, e3);
        return;
      }
      if (this.selectSample(e3, e3.rowNote)) this.triggerNote(e3, e3.rowNote);
    }
    processRowEffect(e3, t2, s2) {
      switch (t2) {
        default:
          break;
        case null.tonePortamento:
          if (s2) e3.tonePortamentoSpeed = s2 * 4;
          break;
        case null.vibrato:
          e3.setVibrato(s2);
          break;
        case null.tremolo:
          e3.setTremolo(s2);
          break;
        case null.panning:
          e3.panning = s2;
          break;
        case null.sampleOffset:
          e3.setSampleOffset(s2);
          break;
        case null.positionJump:
          this.setPositionJump(s2);
          break;
        case null.volume:
          e3.volume = Math.min(64, s2);
          break;
        case null.patternBreak:
          this.patternBreak(s2);
          break;
        case null.speed:
          s2 === 0 ? this.stopSong() : s2 < 32 ? this.setSpeed(s2) : this.setTempo(s2);
          break;
        case null.extended:
          this.processExtendedEffect(e3, s2 >> 4, s2 & 15);
      }
    }
    processExtendedEffect(e3, t2, s2) {
      switch (t2) {
        default:
          break;
        case null.finePortamentoUp:
          this.slidePeriod(e3, -s2 * 4);
          break;
        case null.finePortamentoDown:
          this.slidePeriod(e3, s2 * 4);
          break;
        case null.vibratoWaveform:
          e3.vibratoWaveform = s2;
          break;
        case null.patternLoop:
          this.patternLoop(e3, s2);
          break;
        case null.tremoloWaveform:
          e3.tremoloWaveform = s2;
          break;
        case null.panning:
          e3.panning = s2 * 17;
          break;
        case null.fineVolumeUp:
          e3.slideVolume(s2);
          break;
        case null.fineVolumeDown:
          e3.slideVolume(-s2);
          break;
        case null.noteCut:
          e3.noteCutTick = s2;
          break;
        case null.noteDelay:
          e3.noteDelayTick = s2;
          break;
        case null.patternDelay:
          this.setPatternDelay(s2);
      }
    }
    processTickEffect(e3, t2, s2) {
      switch (t2) {
        default:
          break;
        case null.arpeggio:
          if (s2) e3.setArpeggio(s2, this.tick % 3);
          break;
        case null.portamentoUp:
          this.slidePeriod(e3, -s2 * 4);
          break;
        case null.portamentoDown:
          this.slidePeriod(e3, s2 * 4);
          break;
        case null.tonePortamento:
          e3.tonePortamento();
          break;
        case null.vibrato:
          e3.vibrato(16, true);
          break;
        case null.tonePortamentoVolumeSlide:
          e3.tonePortamento(), this.volumeSlide(e3, s2);
          break;
        case null.vibratoVolumeSlide:
          e3.vibrato(16, true), this.volumeSlide(e3, s2);
          break;
        case null.tremolo:
          e3.tremolo(32);
          break;
        case null.volumeSlide:
          this.volumeSlide(e3, s2);
          break;
        case null.extended: {
          let t3 = s2 & 15;
          switch (s2 >> 4) {
            default:
              break;
            case null.retrigger:
              if (t3 && this.tick % t3 === 0) e3.trigger = true, e3.sampleOffset = 0;
              break;
            case null.noteDelay:
              if (this.tick === e3.noteDelayTick) this.playDelayedNote(e3);
          }
          break;
        }
      }
    }
    playDelayedNote(e3) {
      if (e3.rowNote !== 0) this.playRowNote(e3);
    }
    volumeSlide(e3, t2) {
      t2 >> 4 ? e3.slideVolume(t2 >> 4) : e3.slideVolume(-(t2 & 15));
    }
  });
  let Rs = 16, Ps = new Int8Array(256);
  for (let e2 = 0; e2 < 256; e2++) Ps[e2] = Math.round(64 * Math.sin(e2 * Math.PI / 128));
  function Os(e2, t2, s2) {
    let n2 = e2.points;
    t2++;
    if (e2.loopEnd >= 0 && t2 === n2[e2.loopEnd].tick && !(!s2 && e2.sustainPoint >= 0 && e2.sustainPoint === e2.loopEnd)) t2 = n2[e2.loopStart].tick;
    if (e2.sustainPoint >= 0 && s2) {
      if (t2 === n2[e2.sustainPoint].tick + 1) t2 = n2[e2.sustainPoint].tick;
    } else if (t2 > n2[n2.length - 1].tick) t2 = n2[n2.length - 1].tick;
    return t2;
  }
  function Ns(e2, t2, s2, n2) {
    let i2 = new Float32Array(s2), r2 = 0;
    for (let a2 = 0; a2 < s2; a2++) n2 ? (r2 = r2 + (e2[t2 + a2 * 2] | e2[t2 + a2 * 2 + 1] << 8) & 65535, i2[a2] = (r2 << 16 >> 16) / 32768) : (r2 = r2 + e2[t2 + a2] & 255, i2[a2] = (r2 << 24 >> 24) / 128);
    return i2;
  }
  function Fs(e2, t2, s2) {
    let n2 = new Float32Array(s2), i2 = 0;
    for (let r2 = 0; r2 < s2; r2++) {
      let s3 = e2[t2 + Rs + (r2 >> 1)], a2 = r2 & 1 ? s3 >> 4 : s3 & 15;
      i2 = i2 + e2[t2 + a2] & 255, n2[r2] = (i2 << 24 >> 24) / 128;
    }
    return n2;
  }
  function qs(e2, t2, s2) {
    let n2 = t2 + (s2 ? 177 : 129), i2 = Math.min(12, e2[t2 + (s2 ? 226 : 225)]), r2 = t2 + (s2 ? 230 : 227), a2 = e2[r2], o2 = e2[r2 + 1], l2 = e2[r2 + 2], u2 = e2[t2 + (s2 ? 234 : 233)], p2 = Array();
    for (let t3 = 0; t3 < i2; t3++) p2.push({ tick: c(e2, 2, n2 + t3 * 4), value: c(e2, 2, n2 + t3 * 4 + 2) });
    let d2 = !!(u2 & 4) && l2 < i2 && o2 <= l2, h2 = u2 & 2 && a2 < i2 ? a2 : -1;
    return { enabled: !!(u2 & 1) && i2 > 0, points: p2, sustainPoint: h2, sustainStart: h2, loopStart: d2 ? o2 : -1, loopEnd: d2 ? l2 : -1 };
  }
  (class extends class {
  } {
    formatName = "Fast Tracker 2 XM";
    linearFrequencies = false;
    static isXM(e2) {
      return m(e2, 17, 0) === "Extended Module: ";
    }
    parse(e2) {
      this.title = m(e2, 20, 17).trim(), this.madeWith = m(e2, 20, 38).trim();
      let t2 = c(e2, 2, 58);
      if (t2 < 260) throw Error(`Unsupported XM version: ${t2.toString(16)}. Only 1.04 is supported.`);
      let s2 = c(e2, 4, 60), n2 = c(e2, 2, 64);
      this.restartPosition = c(e2, 2, 66), this.channelCount = c(e2, 2, 68);
      let i2 = c(e2, 2, 70), r2 = c(e2, 2, 72);
      this.linearFrequencies = (c(e2, 2, 74) & 1) == 1, this.initialSpeed = c(e2, 2, 76) || 6, this.initialTempo = c(e2, 2, 78) || 125, this.setPreAmp(64), this.squareRootPanning = true;
      for (let t3 = 0; t3 < Math.min(256, n2); t3++) this.orders.push(e2[80 + t3]);
      for (let e3 = 0; e3 < this.channelCount; e3++) this.channelPanning.push(128);
      let a2 = 60 + s2;
      for (let t3 = 0; t3 < i2; t3++) {
        let t4 = c(e2, 4, a2), s3 = c(e2, 2, a2 + 5) || 64, n3 = c(e2, 2, a2 + 7);
        a2 += t4;
        let i3 = new V(s3, this.channelCount), r3 = a2 + n3;
        for (let t5 = 0; t5 < s3 && a2 < r3; t5++) for (let s4 = 0; s4 < this.channelCount && a2 < r3; s4++) {
          let n4 = 0, r4 = 0, o3 = 0, l2 = 0, c2 = 0, u2 = e2[a2++];
          if (u2 & 128) {
            if (u2 & 1) n4 = e2[a2++];
            if (u2 & 2) r4 = e2[a2++];
            if (u2 & 4) o3 = e2[a2++];
            if (u2 & 8) l2 = e2[a2++];
            if (u2 & 16) c2 = e2[a2++];
          } else n4 = u2, r4 = e2[a2++], o3 = e2[a2++], l2 = e2[a2++], c2 = e2[a2++];
          if (n4 === 97) n4 = 254;
          else if (n4 > 96) n4 = 0;
          i3.setCell(t5, s4, n4, r4, o3, l2, c2);
        }
        a2 = r3, this.patterns.push(i3);
      }
      let o2 = Array();
      for (let t3 = 0; t3 < r2; t3++) {
        let t4 = a2, s3 = c(e2, 4, a2), n3 = m(e2, 22, a2 + 4);
        o2.push(n3);
        let i3 = c(e2, 2, a2 + 27), r3 = { name: n3, sampleMap: new Int16Array(120).fill(-1), volumeEnvelope: xs(), panningEnvelope: xs(), fadeout: 0 };
        this.instruments.push(r3);
        if (i3 === 0) {
          a2 += s3;
          continue;
        }
        let l2 = c(e2, 4, a2 + 29), u2 = this.samples.length;
        for (let t5 = 0; t5 < 96; t5++) {
          let s4 = e2[a2 + 33 + t5];
          if (s4 < i3) r3.sampleMap[t5] = u2 + s4;
        }
        r3.volumeEnvelope = qs(e2, a2, false), r3.panningEnvelope = qs(e2, a2, true);
        let p2 = e2[a2 + 235], d2 = e2[a2 + 236], h2 = e2[a2 + 237], g2 = e2[a2 + 238];
        r3.fadeout = c(e2, 2, a2 + 239) * 2, a2 = t4 + s3;
        let A2 = Array(), f2 = n3.trim();
        for (let t5 = 0; t5 < i3; t5++) {
          let s4 = e2[a2 + 14], n4 = !!(s4 & 16), r4 = !!(s4 & 32), o3 = e2[a2 + 17] === 173 && !n4 && !r4, u3 = (n4 ? 2 : 1) * (r4 ? 2 : 1), y2 = c(e2, 4, a2), b2 = e2[a2 + 13] << 24 >> 24, v2 = e2[a2 + 16] << 24 >> 24;
          A2.push({ frames: Math.floor(y2 / u3), storedSize: o3 ? Rs + Math.ceil(y2 / 2) : y2, loopStart: Math.floor(c(e2, 4, a2 + 4) / u3), loopLength: Math.floor(c(e2, 4, a2 + 8) / u3), is16Bit: n4, isStereo: r4, isADPCM: o3, loopType: Math.min(2, s4 & 3) }), this.samples.push({ name: m(e2, 22, a2 + 18).trim() || (i3 > 1 && f2 ? `${f2} ${t5 + 1}` : f2), data: new Float32Array(0), loopType: Qs.none, loopStart: 0, loopEnd: 0, volume: Math.min(64, e2[a2 + 12]), panning: e2[a2 + 15], finetune: b2, relativeNote: v2, middleCRate: 8363 * Math.pow(2, (v2 + b2 / 128) / 12), vibratoType: p2, vibratoSweep: d2, vibratoDepth: h2, vibratoRate: g2 }), a2 += l2;
        }
        for (let [t5, s4] of A2.entries()) {
          let n4 = this.samples[u2 + t5], i4 = Math.max(0, Math.min(s4.storedSize, e2.length - a2)), r4;
          if (s4.isADPCM) r4 = Fs(e2, a2, Math.max(0, Math.min(s4.frames, (i4 - Rs) * 2)));
          else {
            let t6 = s4.is16Bit ? 2 : 1, n5 = Math.min(s4.frames, Math.floor(i4 / t6 / (s4.isStereo ? 2 : 1)));
            r4 = Ns(e2, a2, n5, s4.is16Bit);
            if (s4.isStereo) {
              let i5 = Ns(e2, a2 + s4.frames * t6, n5, s4.is16Bit);
              for (let e3 = 0; e3 < n5; e3++) r4[e3] = (r4[e3] + i5[e3]) / 2;
            }
          }
          let o3 = r4.length;
          a2 += s4.storedSize, n4.data = r4;
          let l3 = Math.min(o3, s4.loopStart + s4.loopLength);
          if (s4.loopType !== Qs.none && s4.loopLength > 0 && s4.loopStart < l3) n4.loopType = s4.loopType, n4.loopStart = s4.loopStart, n4.loopEnd = l3;
        }
      }
      this.comment = [this.readOpenMPTExtensions(e2, a2, r2), o2.join("\n").trim()].filter(Boolean).join("\n\n");
    }
    noteToPeriod(e2, t2) {
      let s2 = e2 - 1 + (t2.sample?.relativeNote ?? 0);
      return this.linearFrequencies ? 7680 - s2 * 64 - t2.finetune / 2 : 1712 * Math.pow(2, (48 - s2) / 12 - t2.finetune / 1536);
    }
    periodToFrequency(e2) {
      return this.linearFrequencies ? 8363 * Math.pow(2, (4608 - e2) / 768) : 14317456 / e2;
    }
    processRow(e2) {
      let t2 = e2.rowEffect, s2 = e2.rowVolume >> 4;
      if (!this.isNoteDelayed(e2)) this.playRowNote(e2);
      let n2 = e2.rowVolume & 15;
      switch (s2) {
        default:
          break;
        case null.fineSlideDown:
          e2.slideVolume(-n2);
          break;
        case null.fineSlideUp:
          e2.slideVolume(n2);
          break;
        case null.vibratoSpeed:
          if (n2) e2.vibratoSpeed = n2;
          break;
        case null.vibrato:
          if (n2) e2.vibratoDepth = n2;
          break;
        case null.panning:
          e2.panning = n2 << 4;
          break;
        case null.tonePortamento:
          if (n2) e2.tonePortamentoSpeed = (n2 << 4) * 4;
      }
      let i2 = e2.rowParam = this.applyMemory(e2, t2, e2.rowParam);
      switch (t2) {
        default:
          this.processRowEffect(e2, t2, i2);
          break;
        case null.globalVolume:
          this.globalVolume = Math.min(64, i2);
          break;
        case null.keyOff:
          if (i2 === 0) this.keyOff(e2);
          break;
        case null.envelopePosition:
          e2.volumeEnvelopeTick = i2, e2.panningEnvelopeTick = i2;
          break;
        case null.extraFinePortamento:
          if (i2 >> 4 == 1) this.slidePeriod(e2, -(i2 & 15));
          else if (i2 >> 4 == 2) this.slidePeriod(e2, i2 & 15);
      }
      t2 === null.vibrato || t2 === null.vibratoVolumeSlide || s2 === null.vibrato ? e2.vibrato(16, false) : e2.vibratoDelta = 0;
    }
    processTick(e2) {
      let t2 = e2.rowVolume & 15;
      switch (e2.rowVolume >> 4) {
        default:
          break;
        case null.slideDown:
          e2.slideVolume(-t2);
          break;
        case null.slideUp:
          e2.slideVolume(t2);
          break;
        case null.vibrato:
          e2.vibrato(16, true);
          break;
        case null.panningSlideLeft:
          e2.slidePanning(-t2);
          break;
        case null.panningSlideRight:
          e2.slidePanning(t2);
          break;
        case null.tonePortamento:
          e2.tonePortamento();
      }
      let s2 = e2.rowEffect, n2 = e2.rowParam;
      switch (s2) {
        default:
          this.processTickEffect(e2, s2, n2);
          break;
        case null.arpeggio:
          if (n2) {
            let t3 = this.speed - this.tick;
            e2.setArpeggio(n2, t3 > 16 ? 2 : t3 === 16 ? 0 : t3 % 3);
          }
          break;
        case null.globalVolumeSlide:
          this.globalVolume = Math.min(64, Math.max(0, this.globalVolume + (n2 >> 4 || -(n2 & 15))));
          break;
        case null.keyOff:
          if (this.tick === n2) this.keyOff(e2);
          break;
        case null.panningSlide:
          e2.slidePanning(n2 >> 4 || -(n2 & 15));
          break;
        case null.multiRetrigger:
          e2.multiRetrigger(n2);
          break;
        case null.tremor:
          e2.tremor(n2);
      }
    }
    playRowNote(e2) {
      let t2 = e2.rowNote, s2 = e2.rowInstrument;
      if (s2) e2.instrument = this.instruments[s2 - 1];
      let n2 = e2.rowEffect === null.tonePortamento || e2.rowEffect === null.tonePortamentoVolumeSlide || e2.rowVolume >> 4 === null.tonePortamento;
      if (t2 === 254) this.keyOff(e2);
      else if (t2 !== 0) if (n2 && e2.sample) e2.targetPeriod = this.noteToPeriod(t2, e2);
      else {
        let s3 = this.selectSample(e2, t2);
        if (s3) {
          let n3 = e2.rowParam;
          e2.finetune = e2.rowEffect === null.extended && n3 >> 4 === null.finetune ? ((n3 & 15) - 8) * 16 : s3.finetune, this.triggerNote(e2, t2);
        } else e2.stop = true;
      }
      if (s2 && e2.sample && t2 !== 254) {
        e2.volume = e2.sample.volume;
        if (e2.sample.panning >= 0) e2.panning = e2.sample.panning;
        e2.keyOn = true, e2.volumeEnvelopeTick = 0, e2.panningEnvelopeTick = 0, e2.fadeoutVolume = 1, e2.autoVibratoPosition = 0, e2.autoVibratoTicks = 0;
      }
      let i2 = e2.rowVolume;
      if (i2 >= 16 && i2 <= 80) e2.volume = i2 - 16;
    }
    updateChannel(e2) {
      let t2 = e2.instrument, s2 = e2.sample;
      if (!t2 || !s2) return;
      let n2 = t2.volumeEnvelope;
      if (n2.enabled) e2.envelopeVolume = Ds(n2, e2.volumeEnvelopeTick) / 64, e2.volumeEnvelopeTick = Os(n2, e2.volumeEnvelopeTick, e2.keyOn), e2.keyOn || (e2.fadeoutVolume = Math.max(0, e2.fadeoutVolume - t2.fadeout / 65536));
      else e2.envelopeVolume = 1;
      let i2 = t2.panningEnvelope;
      i2.enabled ? (e2.envelopePanning = Ds(i2, e2.panningEnvelopeTick), e2.panningEnvelopeTick = Os(i2, e2.panningEnvelopeTick, e2.keyOn)) : e2.envelopePanning = 32;
      if (s2.vibratoDepth > 0 && s2.vibratoRate > 0) {
        let t3 = s2.vibratoDepth;
        if (s2.vibratoSweep > 0 && e2.keyOn) t3 *= Math.min(1, ++e2.autoVibratoTicks / s2.vibratoSweep);
        let n3 = e2.autoVibratoPosition = e2.autoVibratoPosition + s2.vibratoRate & 255, i3;
        switch (s2.vibratoType) {
          default:
            i3 = -Ps[n3];
            break;
          case 1:
            i3 = n3 & 128 ? 64 : -64;
            break;
          case 2:
            i3 = (64 - (n3 >> 1) & 127) - 64;
            break;
          case 3:
            i3 = (64 + (n3 >> 1) & 127) - 64;
        }
        e2.autoVibratoDelta = i3 * t3 / 64;
      } else e2.autoVibratoDelta = 0;
    }
    playDelayedNote(e2) {
      this.playRowNote(e2);
    }
    readOpenMPTExtensions(e2, t2, s2) {
      let n2 = () => {
        let s3 = m(e2, 4, t2);
        return /^[\u0020-\u007E]{4}$/.test(s3) ? s3 : "";
      }, i2 = "";
      if (n2() === "text") {
        let s3 = c(e2, 4, t2 + 4);
        i2 = m(e2, s3, t2 + 8).replaceAll("\r", "\n").trim(), t2 += 8 + s3;
      }
      for (let s3 of ["MIDI", "PNAM", "CNAM"]) if (n2() === s3) t2 += 8 + c(e2, 4, t2 + 4);
      if (n2() === "XTPM") {
        t2 += 4;
        for (let i3 = n2(); i3 && i3 !== "STPM"; i3 = n2()) t2 += 6 + c(e2, 2, t2 + 4) * s2;
      }
      if (n2() === "STPM") {
        t2 += 4;
        for (let s3 = n2(); s3; s3 = n2()) {
          let n3 = c(e2, 2, t2 + 4);
          if (s3 === "AUTH") this.artist = m(e2, n3, t2 + 6).trim();
          t2 += 6 + n3;
        }
      }
      return i2;
    }
    keyOff(e2) {
      e2.keyOn = false;
      if (!e2.instrument?.volumeEnvelope.enabled) e2.volume = 0;
    }
    applyMemory(e2, t2, s2) {
      switch (t2) {
        default:
          return s2;
        case null.portamentoUp:
          return e2.portamentoUpMemory = s2 || e2.portamentoUpMemory;
        case null.portamentoDown:
          return e2.portamentoDownMemory = s2 || e2.portamentoDownMemory;
        case null.tonePortamentoVolumeSlide:
        case null.vibratoVolumeSlide:
        case null.volumeSlide:
          return e2.volumeSlideMemory = s2 || e2.volumeSlideMemory;
        case null.extended: {
          let t3 = s2 & 15;
          switch (s2 >> 4) {
            default:
              return s2;
            case null.finePortamentoUp:
              return s2 & 240 | (e2.finePortamentoUpMemory = t3 || e2.finePortamentoUpMemory);
            case null.finePortamentoDown:
              return s2 & 240 | (e2.finePortamentoDownMemory = t3 || e2.finePortamentoDownMemory);
            case null.fineVolumeUp:
              return s2 & 240 | (e2.fineVolumeUpMemory = t3 || e2.fineVolumeUpMemory);
            case null.fineVolumeDown:
              return s2 & 240 | (e2.fineVolumeDownMemory = t3 || e2.fineVolumeDownMemory);
          }
        }
        case null.globalVolumeSlide:
          return e2.globalVolumeSlideMemory = s2 || e2.globalVolumeSlideMemory;
        case null.panningSlide:
          return e2.panningSlideMemory = s2 || e2.panningSlideMemory;
        case null.multiRetrigger: {
          let t3 = e2.retriggerMemory;
          return e2.retriggerMemory = (s2 & 240 || t3 & 240) | (s2 & 15 || t3 & 15);
        }
        case null.tremor:
          return e2.tremorMemory = s2 || e2.tremorMemory;
        case null.extraFinePortamento: {
          let t3 = s2 & 15;
          return s2 >> 4 == 1 ? 16 | (e2.extraFinePortamentoUpMemory = t3 || e2.extraFinePortamentoUpMemory) : s2 >> 4 == 2 ? 32 | (e2.extraFinePortamentoDownMemory = t3 || e2.extraFinePortamentoDownMemory) : s2;
        }
      }
    }
  });
  let Gs = /* @__PURE__ */ new Set([4, 5, 6, 9, 10, 11, 12, 17, 18, 19]);
  function Us(e2, t2, s2, n2, i2) {
    if (n2) {
      let n3 = c(e2, 2, t2 + s2 * 2);
      return i2 ? (n3 << 16 >> 16) / 32768 : (n3 - 32768) / 32768;
    }
    let r2 = e2[t2 + s2];
    return i2 ? (r2 << 24 >> 24) / 128 : (r2 - 128) / 128;
  }
  (class extends class {
  } {
    formatName = "Scream Tracker 3 S3M";
    fastVolumeSlides = false;
    sharedMemory = Array();
    static isS3M(e2) {
      return e2.length > 96 && m(e2, 4, 44) === "SCRM";
    }
    parse(e2) {
      this.title = m(e2, 28, 0).trim();
      let t2 = c(e2, 2, 32), s2 = c(e2, 2, 34), n2 = c(e2, 2, 36), i2 = c(e2, 2, 38), r2 = c(e2, 2, 40), a2 = c(e2, 2, 42) === 1;
      this.fastVolumeSlides = !!(i2 & 64) || r2 === 4864, this.initialGlobalVolume = Math.min(64, e2[48]), this.initialSpeed = e2[49] || 6, this.initialTempo = e2[50] >= 32 ? e2[50] : 125;
      let o2 = !!(e2[51] & 128);
      this.minPeriod = 64, this.maxPeriod = 32767, this.ignoreInvalidBreaks = true;
      let l2 = 96 + t2, u2 = l2 + s2 * 2 + n2 * 2, p2 = e2[53] === 252, d2 = new Int8Array(32).fill(-1);
      for (let t3 = 0; t3 < 32; t3++) {
        let s3 = e2[64 + t3];
        if (s3 >= 16) continue;
        d2[t3] = this.channelCount++;
        let n3 = o2 ? s3 & 8 ? 204 : 51 : 128, i3 = e2[u2 + t3];
        if (p2 && i3 & 32) n3 = (i3 & 15) * 17;
        this.channelPanning.push(n3), this.sharedMemory.push(0);
      }
      this.setPreAmp(Math.min(48, Math.max(32, 256 / this.channelCount)));
      for (let s3 = 0; s3 < t2; s3++) {
        let t3 = e2[96 + s3];
        if (t3 === 255) break;
        this.orders.push(t3 === 254 ? -1 : t3);
      }
      let h2 = Array();
      for (let t3 = 0; t3 < s2; t3++) {
        let s3 = c(e2, 2, l2 + t3 * 2) * 16, n3 = m(e2, 28, s3 + 48);
        h2.push(n3);
        let i3 = c(e2, 4, s3 + 32) || 8363;
        this.samples.push({ name: n3, data: new Float32Array(0), loopType: Qs.none, loopStart: 0, loopEnd: 0, volume: Math.min(64, e2[s3 + 28]), panning: -1, finetune: i3, relativeNote: 0, middleCRate: i3, vibratoType: 0, vibratoSweep: 0, vibratoDepth: 0, vibratoRate: 0 }), this.instruments.push(Ms(n3, t3));
        if (e2[s3] !== 1) {
          if (e2[s3] > 1) P.warn(`AdLib instrument "${n3}" is not supported.`);
          continue;
        }
        if (e2[s3 + 30] !== 0) {
          P.warn(`Packed sample "${n3}" is not supported.`);
          continue;
        }
        let r3 = (e2[s3 + 13] << 16 | c(e2, 2, s3 + 14)) * 16, o3 = e2[s3 + 31], u3 = !!(o3 & 4), p3 = !!(o3 & 2), d3 = u3 ? 2 : 1, g2 = Math.max(0, Math.min(c(e2, 4, s3 + 16), Math.floor((e2.length - r3) / d3 / (p3 ? 2 : 1)))), A2 = new Float32Array(g2);
        for (let t4 = 0; t4 < g2; t4++) {
          let s4 = Us(e2, r3, t4, u3, a2);
          A2[t4] = p3 ? (s4 + Us(e2, r3, t4 + g2, u3, a2)) / 2 : s4;
        }
        let f2 = this.samples[t3];
        f2.data = A2;
        let y2 = c(e2, 4, s3 + 20), b2 = Math.min(g2, c(e2, 4, s3 + 24));
        if (o3 & 1 && y2 < b2) f2.loopType = Qs.forward, f2.loopStart = y2, f2.loopEnd = b2;
      }
      this.comment = h2.join("\n").trim();
      for (let t3 = 0; t3 < n2; t3++) {
        let n3 = new V(64, this.channelCount);
        this.patterns.push(n3);
        let i3 = c(e2, 2, l2 + s2 * 2 + t3 * 2) * 16;
        if (i3 === 0) continue;
        let r3 = i3 + c(e2, 2, i3), a3 = i3 + 2;
        for (let t4 = 0; t4 < 64 && a3 < r3; ) {
          let s3 = e2[a3++];
          if (s3 === 0) {
            t4++;
            continue;
          }
          let i4 = 0, r4 = 0, o3 = 0, l3 = 0, c2 = 0;
          if (s3 & 32) {
            let t5 = e2[a3++];
            r4 = e2[a3++];
            if (t5 === 254) i4 = 253;
            else if (t5 < 254) i4 = Math.min(120, (t5 >> 4) * 12 + (t5 & 15) + 1);
          }
          if (s3 & 64) o3 = Math.min(64, e2[a3++]) + 16;
          if (s3 & 128) l3 = e2[a3++], c2 = e2[a3++];
          let u3 = d2[s3 & 31];
          if (u3 >= 0) n3.setCell(t4, u3, i4, r4, o3, l3, c2);
        }
      }
    }
    noteToPeriod(e2, t2) {
      return 14317456 / t2.finetune * Math.pow(2, (49 - e2) / 12);
    }
    periodToFrequency(e2) {
      return 14317456 / e2;
    }
    processRow(e2) {
      let t2 = e2.rowEffect;
      e2.tremorMuted = false;
      if (Gs.has(t2)) e2.rowParam ? this.sharedMemory[e2.index] = e2.rowParam : e2.rowParam = this.sharedMemory[e2.index];
      let s2 = e2.rowParam;
      if (!(t2 === 19 && s2 >> 4 === null.noteDelay && (s2 & 15) > 0)) this.playRowNote(e2);
      switch (t2) {
        default:
          break;
        case 1:
          this.setSpeed(s2);
          break;
        case 2:
          this.setPositionJump(s2);
          break;
        case 3:
          this.patternBreak(s2);
          break;
        case 4:
          this.volumeSlide(e2, s2, true);
          break;
        case 5:
          this.finePortamento(e2, s2, 1);
          break;
        case 6:
          this.finePortamento(e2, s2, -1);
          break;
        case 7:
          if (s2) e2.tonePortamentoSpeed = s2 * 4;
          break;
        case 8:
          e2.setVibrato(s2, 4), e2.vibrato(64, false);
          break;
        case 21:
          e2.setVibrato(s2), e2.vibrato(64, false);
          break;
        case 11:
          e2.vibrato(64, false), this.volumeSlide(e2, s2, true);
          break;
        case 12:
          this.volumeSlide(e2, s2, true);
          break;
        case 15:
          e2.setSampleOffset(s2);
          break;
        case 18:
          e2.setTremolo(s2);
          break;
        case 20:
          this.setTempo(s2);
          break;
        case 22:
          if (s2 <= 64) this.globalVolume = s2;
          break;
        case 24:
          if (s2 <= 128) e2.panning = Math.min(255, s2 * 2);
          break;
        case 19:
          this.processExtendedEffect(e2, s2 >> 4, s2 & 15);
      }
      if (t2 !== 8 && t2 !== 21 && t2 !== 11) e2.vibratoDelta = 0;
    }
    processTick(e2) {
      let t2 = e2.rowParam;
      switch (e2.rowEffect) {
        default:
          break;
        case 4:
          this.volumeSlide(e2, t2, false);
          break;
        case 5:
          if (t2 < 224) this.slidePeriod(e2, t2 * 4);
          break;
        case 6:
          if (t2 < 224) this.slidePeriod(e2, -t2 * 4);
          break;
        case 7:
          e2.tonePortamento();
          break;
        case 8:
        case 21:
          e2.vibrato(64, true);
          break;
        case 9:
          e2.tremor(t2);
          break;
        case 10:
          e2.setArpeggio(t2, this.tick % 3);
          break;
        case 11:
          e2.vibrato(64, true), this.volumeSlide(e2, t2, false);
          break;
        case 12:
          e2.tonePortamento(), this.volumeSlide(e2, t2, false);
          break;
        case 17:
          e2.multiRetrigger(t2);
          break;
        case 18:
          e2.tremolo(64);
          break;
        case 19:
          if (t2 >> 4 === null.noteDelay && this.tick === e2.noteDelayTick) this.playRowNote(e2);
      }
    }
    playRowNote(e2) {
      let t2 = e2.rowInstrument;
      if (t2) {
        let s3 = this.instruments[t2 - 1];
        if (s3) {
          let n3 = this.samples[t2 - 1];
          e2.instrument = s3, e2.volume = n3.volume, e2.finetune = n3.finetune;
        }
      }
      let s2 = e2.rowParam;
      if (e2.rowEffect === 19 && s2 >> 4 === null.finetune) e2.finetune = null[s2 & 15];
      let n2 = e2.rowNote;
      if (n2 === 253) e2.stop = true;
      else if (n2 !== 0) {
        let t3 = e2.rowEffect;
        if ((t3 === 7 || t3 === 12) && e2.sample) e2.targetPeriod = this.noteToPeriod(n2, e2);
        else if (this.selectSample(e2, n2)) this.triggerNote(e2, n2);
      }
      if (e2.rowVolume) e2.volume = e2.rowVolume - 16;
    }
    processExtendedEffect(e2, t2, s2) {
      switch (t2) {
        default:
          break;
        case null.vibratoWaveform:
          e2.vibratoWaveform = s2;
          break;
        case null.tremoloWaveform:
          e2.tremoloWaveform = s2;
          break;
        case null.panning:
          e2.panning = s2 * 17;
          break;
        case null.patternLoop:
          this.patternLoop(e2, s2);
          break;
        case null.noteCut:
          if (s2) e2.noteCutTick = s2;
          break;
        case null.noteDelay:
          e2.noteDelayTick = s2;
          break;
        case null.patternDelay:
          this.setPatternDelay(s2);
      }
    }
    finePortamento(e2, t2, s2) {
      if (t2 >= 240) this.slidePeriod(e2, s2 * (t2 & 15) * 4);
      else if (t2 >= 224) this.slidePeriod(e2, s2 * (t2 & 15));
    }
    volumeSlide(e2, t2, s2) {
      let n2 = t2 >> 4, i2 = t2 & 15;
      if (i2 === 15 && n2) {
        if (s2) e2.slideVolume(n2);
      } else if (n2 === 15 && i2) {
        if (s2) e2.slideVolume(-i2);
      } else if (!s2 || this.fastVolumeSlides) e2.slideVolume(i2 ? -i2 : n2);
    }
  });
  var Ks = class extends class {
  } {
    channelVolume;
    instrumentVolume = 64;
    volumeSwing = 0;
    panningSwing = 0;
    cutoffSwing = 0;
    resonanceSwing = 0;
    fadeout = 0;
    note = 1;
    newNote = 1;
    lastNote = 0;
    newInstrument = 0;
    oldInstrument = 0;
    keyOff = true;
    noteFade = true;
    sustainLoop = false;
    reverse = false;
    surround = false;
    active = false;
    triggered = false;
    isFirstTick = false;
    newNoteAction = 0;
    volumeEnvelopeState = { position: 0, enabled: false };
    panningEnvelopeState = { position: 0, enabled: false };
    pitchEnvelopeState = { position: 0, enabled: false };
    previousKeyOff = false;
    restorePanning = 0;
    restoreCutoff = 0;
    restoreResonance = 0;
    portamentoTarget = 0;
    portamentoSlide = 0;
    portamentoActive = false;
    glissando = false;
    autoVibratoDepth = 0;
    autoVibratoPos = 0;
    outputFrequency = 0;
    vibratoActive = false;
    tremoloActive = false;
    vibratoType = 0;
    vibratoPos = 0;
    tremoloType = 0;
    tremoloPos = 0;
    panbrelloType = 0;
    panbrelloPos = 0;
    panbrelloSpeed = 0;
    panbrelloDepth = 0;
    panbrelloOffset = 0;
    panbrelloRandom = 0;
    arpeggioParam = 0;
    command = 0;
    tremorParam = 0;
    tremorCount = 0;
    retriggerParam = 1;
    retriggerCount = 0;
    cutoff = 127;
    resonance = 0;
    filterEnabled = false;
    filterCutoffValue = 127;
    activeMacro = 0;
    oldVolumeSlide = 0;
    oldFineVolume = 0;
    oldPortamento = 0;
    oldVolumeColumn = 0;
    oldChannelVolumeSlide = 0;
    oldPanningSlide = 0;
    oldGlobalVolumeSlide = 0;
    oldOffset = 0;
    oldHighOffset = 0;
    oldTempo = 0;
    oldExtended = 0;
    instrumentIndex = -1;
    constructor(e2, t2, s2) {
      super(e2, t2), this.channelVolume = s2, this.volume = 0;
    }
    get playing() {
      return this.sample !== void 0 && this.samplePosition !== 1 / 0;
    }
    resetEnvelopes() {
      this.volumeEnvelopeState.position = 0, this.panningEnvelopeState.position = 0, this.pitchEnvelopeState.position = 0;
    }
    clone() {
      let e2 = super.clone();
      return e2.volumeEnvelopeState = { ...this.volumeEnvelopeState }, e2.panningEnvelopeState = { ...this.panningEnvelopeState }, e2.pitchEnvelopeState = { ...this.pitchEnvelopeState }, e2;
    }
  };
  let zs = 32768, Hs = 16384, Js = 255;
  function Vs(e2, t2, s2, n2, i2) {
    let r2 = new Float32Array(s2), a2 = n2 ? 16 : 8, o2 = a2 + 1, l2 = n2 ? Hs : zs, u2 = 32 - a2, p2 = 1 / (1 << a2 - 1), d2 = t2, h2 = 0;
    while (h2 < s2 && d2 + 2 <= e2.length) {
      let t3 = Math.min(e2.length, d2 + 2 + c(e2, 2, d2)), g2 = (d2 + 2) * 8, A2 = t3 * 8, m2 = Math.min(l2, s2 - h2), f2 = o2, y2 = 0, b2 = 0, v2 = 0;
      while (v2 < m2 && !(g2 + f2 > A2)) {
        let t4 = 0;
        for (let s4 = 0; s4 < f2; s4++) t4 |= (e2[g2 >> 3] >> (g2 & 7) & 1) << s4, g2++;
        if (f2 < 7) {
          if (t4 === 1 << f2 - 1) {
            let t5 = n2 ? 4 : 3, s4 = 1;
            for (let n3 = 0; n3 < t5; n3++) s4 += (e2[g2 >> 3] >> (g2 & 7) & 1) << n3, g2++;
            f2 = s4 < f2 ? s4 : s4 + 1;
            continue;
          }
        } else if (f2 < o2) {
          let e3 = ((n2 ? 65535 : 255) >> o2 - f2) - (n2 ? 8 : 4);
          if (t4 > e3 && t4 <= e3 + (n2 ? 16 : 8)) {
            let s4 = t4 - e3;
            f2 = s4 < f2 ? s4 : s4 + 1;
            continue;
          }
        } else if (f2 === o2) {
          if (t4 & 1 << a2) {
            f2 = t4 + 1 & 255;
            continue;
          }
        } else break;
        if (f2 === 0) break;
        let s3 = Math.min(f2, a2);
        t4 = t4 << 32 - s3 >> 32 - s3, y2 = y2 + t4 << u2 >> u2, b2 = b2 + y2 << u2 >> u2, r2[h2++] = (i2 ? b2 : y2) * p2, v2++;
      }
      d2 = t3;
    }
    return { data: r2, end: d2 };
  }
  function js(e2, t2, s2, n2, i2, r2, a2) {
    let o2 = n2 ? 2 : 1, l2 = Math.max(0, Math.min(s2, Math.floor((e2.length - t2) / o2))), c2 = new Float32Array(s2), u2 = n2 ? 16 : 8, p2 = 32 - u2, d2 = 0;
    for (let s3 = 0; s3 < l2; s3++) {
      let o3;
      if (n2) {
        let n3 = t2 + s3 * 2;
        o3 = r2 ? e2[n3] << 8 | e2[n3 + 1] : e2[n3] | e2[n3 + 1] << 8;
      } else o3 = e2[t2 + s3];
      if (!i2) o3 ^= 1 << u2 - 1;
      o3 = o3 << p2 >> p2;
      if (a2) d2 = o3 = d2 + o3 << p2 >> p2;
      c2[s3] = o3 / (1 << u2 - 1);
    }
    return c2;
  }
  function Ys(e2, t2, s2, n2, i2) {
    let r2 = c(e2, 4, t2), a2 = Math.min(i2, c(e2, 4, t2 + 4)), o2 = !s2 || r2 >= a2 ? Qs.none : n2 ? Qs.pingPong : Qs.forward;
    return o2 === Qs.none ? { type: o2, start: 0, end: 0 } : { type: o2, start: r2, end: a2 };
  }
  function Ws(e2, t2, s2, n2) {
    let i2 = m(e2, 26, t2 + 20), r2 = c(e2, 4, t2 + 60) || 8363;
    r2 = Math.max(256, r2);
    let a2 = e2[t2 + 47], o2 = { name: i2, data: new Float32Array(0), loopType: Qs.none, loopStart: 0, loopEnd: 0, volume: Math.min(64, e2[t2 + 19]), globalVolume: Math.min(64, e2[t2 + 17]), panning: a2 & 128 ? Math.min(256, (a2 & 127) * 4) : -1, finetune: r2, relativeNote: 0, middleCRate: r2, vibratoType: e2[t2 + 79] & 7, vibratoSweep: e2[t2 + 78], vibratoDepth: e2[t2 + 77] & 127, vibratoRate: e2[t2 + 76] }, l2 = e2[t2 + 18], u2 = t2 + 80;
    if (u2 > e2.length || n2 && !(l2 & 1)) return { sample: o2, end: u2 };
    let p2 = e2[t2 + 46], d2 = !!(l2 & 2), h2 = !!(l2 & 4) && s2 >= 532, g2 = !!(l2 & 8), A2 = c(e2, 4, t2 + 48), f2 = c(e2, 4, t2 + 72);
    if (A2 === 0 || f2 >= e2.length) return { sample: o2, end: u2 };
    let y2 = Array(), b2;
    if (g2) {
      let t3 = !!(p2 & 4), s3 = f2;
      for (let n3 = 0; n3 < (h2 ? 2 : 1); n3++) {
        let n4 = Vs(e2, s3, Math.min(A2, (e2.length - s3) * 8), d2, t3);
        y2.push(n4.data), s3 = n4.end;
      }
      b2 = s3;
    } else if (!d2 && p2 === Js) y2.push(Fs(e2, f2, Math.max(0, Math.min(A2, (e2.length - f2 - 16) * 2)))), b2 = f2 + 16 + Math.ceil(A2 / 2);
    else {
      let t3 = (d2 ? 2 : 1) * A2, s3 = Math.min(A2, Math.floor((e2.length - f2) / (d2 ? 2 : 1)));
      for (let n3 = 0; n3 < (h2 ? 2 : 1); n3++) y2.push(js(e2, f2 + n3 * t3, s3, d2, !!(p2 & 1), !!(p2 & 2), !!(p2 & 4)));
      b2 = f2 + t3 * y2.length;
    }
    o2.data = y2[0];
    if (y2.length > 1) o2.rightData = y2[1];
    let v2 = o2.data.length, I2 = Ys(e2, t2 + 52, !!(l2 & 16), !!(l2 & 64), v2);
    o2.loopType = I2.type, o2.loopStart = I2.start, o2.loopEnd = I2.end;
    let C2 = Ys(e2, t2 + 64, !!(l2 & 32), !!(l2 & 128), v2);
    if (C2.type !== Qs.none) o2.sustainLoopType = C2.type, o2.sustainLoopStart = C2.start, o2.sustainLoopEnd = C2.end;
    return { sample: o2, end: Math.max(u2, b2) };
  }
  let j = null, $s = 25, Zs = new Int8Array(256);
  for (let e2 = 0; e2 < 256; e2++) Zs[e2] = Math.round(64 * Math.sin(e2 * Math.PI / 128));
  let Xs = { name: "", data: new Float32Array(0), loopType: Qs.none, loopStart: 0, loopEnd: 0, volume: 0, globalVolume: 0, panning: -1, finetune: 8363, relativeNote: 0, middleCRate: 8363, vibratoType: 0, vibratoSweep: 0, vibratoDepth: 0, vibratoRate: 0 }, en = 44100, tn = (e2) => e2 > 0 && e2 <= 120;
  function sn(e2) {
    let t2 = e2 - 1;
    return t2 < 0 ? [j.none, 0] : t2 <= 64 ? [j.volume, t2] : t2 <= 74 ? [j.fineVolumeUp, t2 - 65] : t2 <= 84 ? [j.fineVolumeDown, t2 - 75] : t2 <= 94 ? [j.volumeSlideUp, t2 - 85] : t2 <= 104 ? [j.volumeSlideDown, t2 - 95] : t2 <= 114 ? [j.portamentoDown, t2 - 105] : t2 <= 124 ? [j.portamentoUp, t2 - 115] : t2 >= 128 && t2 <= 192 ? [j.panning, t2 - 128] : t2 >= 193 && t2 <= 202 ? [j.tonePortamento, t2 - 193] : t2 >= 203 && t2 <= 212 ? [j.vibratoDepth, t2 - 203] : [j.none, 0];
  }
  function nn(e2, t2, s2, n2, i2, r2) {
    let a2 = e2.length - 1, o2 = !!(t2 & 2) && a2 >= 0, l2 = !!(t2 & 4) && a2 >= 0;
    s2 = Math.min(s2, a2), i2 = Math.min(i2, a2);
    return { enabled: !!(t2 & 1) && a2 >= 0, points: e2, sustainPoint: l2 ? Math.min(a2, Math.max(r2, i2)) : -1, sustainStart: l2 ? i2 : -1, loopStart: o2 ? s2 : -1, loopEnd: o2 ? Math.min(a2, Math.max(n2, s2)) : -1, carry: !!(t2 & 8) };
  }
  function rn(e2, t2, s2) {
    let n2 = e2[t2], i2 = Math.min($s, e2[t2 + 1]), r2 = Array();
    for (let n3 = 0; n3 < i2; n3++) {
      let i3 = e2[t2 + 6 + n3 * 3], a2 = c(e2, 2, t2 + 7 + n3 * 3), o2 = r2[n3 - 1];
      if (o2 && a2 < o2.tick && !(a2 & 65280)) {
        a2 |= o2.tick & 65280;
        if (a2 < o2.tick) a2 += 256;
      }
      r2.push({ value: Math.min(64, Math.max(0, s2 ? (i3 << 24 >> 24) + 32 : i3)), tick: a2 });
    }
    return nn(r2, n2, e2[t2 + 2], e2[t2 + 3], e2[t2 + 4], e2[t2 + 5]);
  }
  (class extends class {
  } {
    formatName = "Impulse Tracker IT";
    processRepeatedFirstTicks = true;
    jumpOverridesLoop = true;
    repeatPingPongEnd = true;
    linearPanLevel = true;
    linearSlides = false;
    oldEffects = false;
    compatibleGxx = false;
    instrumentMode = false;
    stereo = true;
    extendedFilterRange = false;
    retriggerStoppedSamples = false;
    tempoMode = 0;
    rowsPerBeat = 4;
    openMPTFilterMode = false;
    itInstruments = Array();
    itSamples = Array();
    channelVolumes = Array();
    channelSurround = Array();
    parameteredMacros = Array(16).fill("");
    fixedMacros = Array(128).fill("");
    randomState = 305419896;
    lastMovedVoice;
    static isIT(e2) {
      return e2.length > 192 && m(e2, 4, 0) === "IMPM";
    }
    parse(e2) {
      this.title = m(e2, 26, 4).trim(), this.restartPosition = 0;
      let t2 = c(e2, 2, 32), s2 = c(e2, 2, 34), n2 = c(e2, 2, 36), i2 = c(e2, 2, 38), r2 = c(e2, 2, 40), a2 = c(e2, 2, 42), o2 = c(e2, 2, 44), l2 = c(e2, 2, 46), u2 = c(e2, 4, 60);
      this.stereo = !!(o2 & 1), this.instrumentMode = !!(o2 & 4), this.linearSlides = !!(o2 & 8), this.oldEffects = !!(o2 & 16), this.compatibleGxx = !!(o2 & 32), this.extendedFilterRange = !!(o2 & 4096), this.initialGlobalVolume = Math.min(128, e2[48]) / 2;
      let p2 = Math.min(128, e2[49]);
      this.initialSpeed = e2[50] || 6, this.initialTempo = e2[51] >= 32 ? e2[51] : 125, this.madeWith = this.detectTracker(e2, r2, a2, u2);
      let d2 = !(r2 === 535 && a2 === 512 && u2 === 0) && r2 >= 256 && r2 <= 535 && (r2 < 519 || u2 !== 0);
      for (let s3 = 0; s3 < t2; s3++) {
        let t3 = e2[192 + s3];
        if (t3 === 255) break;
        this.orders.push(t3 === 254 || t3 >= i2 ? -1 : t3);
      }
      let h2 = 192 + t2, g2 = h2 + s2 * 4, A2 = g2 + n2 * 4;
      this.readMacros(e2, A2 + i2 * 4, o2, l2);
      let f2 = Array(), y2 = 0;
      for (let t3 = 0; t3 < n2; t3++) {
        let s3 = c(e2, 4, g2 + t3 * 4), n3 = { ...Xs, data: new Float32Array(0) };
        if (s3 > 0 && s3 < e2.length) {
          let t4 = Ws(e2, s3, r2, d2);
          n3 = t4.sample, y2 = Math.max(y2, t4.end);
        }
        this.itSamples.push(n3), this.samples.push(n3), f2.push(n3.name);
      }
      let b2 = Array();
      if (this.instrumentMode) for (let t3 = 0; t3 < s2; t3++) {
        let s3 = c(e2, 4, h2 + t3 * 4), n3 = s3 > 0 && s3 + 560 <= e2.length ? this.readInstrument(e2, s3, a2) : void 0;
        this.itInstruments.push(n3), b2.push(n3?.name ?? "");
      }
      let v2 = Array(), I2 = Array(64).fill(false);
      for (let t3 = 0; t3 < i2; t3++) {
        let s3 = c(e2, 4, A2 + t3 * 4), n3 = s3 > 0 && s3 + 8 <= e2.length ? c(e2, 2, s3 + 2) : 0;
        if (n3 < 1 || n3 > 1024) {
          v2.push(new V(64, 64));
          continue;
        }
        let i3 = new V(n3, 64);
        v2.push(i3), y2 = Math.max(y2, s3 + 8 + c(e2, 2, s3)), this.readPattern(e2, s3, i3, I2, r2);
      }
      let C2 = Array(), k2 = Array();
      for (let t3 = 0; t3 < 64; t3++) {
        if (!I2[t3]) continue;
        let s3 = e2[64 + t3];
        C2.push(t3), k2.push(s3 >= 128);
        let n3 = (s3 & 127) == 100;
        this.channelSurround.push(n3), this.channelPanning.push(n3 ? 128 : Math.min(256, (s3 & 127) * 4)), this.channelVolumes.push(Math.min(64, e2[128 + t3]));
      }
      this.channelCount = C2.length;
      for (let e3 of v2) {
        let t3 = new V(e3.rows, this.channelCount);
        for (let s3 = 0; s3 < e3.rows; s3++) for (let [n3, i3] of C2.entries()) {
          let r3 = e3.getCellOffset(s3, i3), a3 = k2[n3];
          t3.setCell(s3, n3, a3 ? 0 : e3.getNote(r3), a3 ? 0 : e3.getInstrument(r3), a3 ? 0 : e3.getVolume(r3), e3.getEffect(r3), e3.getParam(r3));
        }
        this.patterns.push(t3);
      }
      let w2 = (r2 & 61440) == 20480 && m(e2, 4, 60) === "OMPT" || a2 === 2184 || r2 === 2184 || r2 === 532 && a2 === 514 && u2 === 0 || r2 === 535 && a2 === 512 && u2 === 0, E2 = I2.lastIndexOf(true) + 1, B2 = this.readExtensions(e2, y2, this.instrumentMode ? s2 : 0), S2 = -1, _2 = m(e2, 4, 60) === "CHBI", ee2 = _2 ? p2 / 2 : p2;
      this.retriggerStoppedSamples = _2;
      if (B2) {
        w2 = true, S2 = B2.mixLevels;
        if (B2.samplePreAmp >= 0) ee2 = Math.min(2e3, B2.samplePreAmp);
        E2 = Math.max(E2, B2.channels);
      }
      if (S2 < 0) S2 = w2 ? null.original : null.compatible;
      let x2 = null[Math.min(31, Math.max(1, E2)) >> 1], te2 = 1;
      switch (S2) {
        default:
          break;
        case null.original:
          te2 = 64 / x2;
          break;
        case null.v117RC1:
          te2 = 8 / x2;
          break;
        case null.v117RC2:
          te2 = 128 / x2;
          break;
        case null.v117RC3:
          te2 = 2;
      }
      this.setPreAmp(Math.max(1, ee2 * te2 * Math.SQRT2 * 0.89));
      let se2 = "";
      if (l2 & 1) se2 = m(e2, c(e2, 2, 54), c(e2, 4, 56)).replaceAll("\r\n", "\n").replaceAll("\r", "\n").trim();
      let ne2 = (this.instrumentMode ? b2 : f2).join("\n").trim();
      this.comment = [se2, ne2].filter(Boolean).join("\n\n");
    }
    createChannel(e2, t2) {
      let s2 = new Ks(e2, t2, this.channelVolumes[e2] ?? 64);
      return s2.surround = this.channelSurround[e2] ?? false, s2;
    }
    noteToPeriod(e2, t2) {
      return t2.finetune * Math.pow(2, (e2 - 61) / 12);
    }
    periodToFrequency(e2) {
      return e2;
    }
    getFrequency(e2) {
      return e2.outputFrequency;
    }
    processRow(e2) {
      this.processEffects(e2);
    }
    processTick(e2) {
      this.processEffects(e2);
    }
    isVoiceFinished(e2) {
      if (super.isVoiceFinished(e2) || !e2.playing || e2.noteFade && e2.fadeout <= 0 || !e2.volume || !e2.channelVolume || !e2.instrumentVolume) return true;
      if (!e2.noteFade || e2.outputLevel >= 1e-3) return false;
      let t2 = e2.instrument?.volumeEnvelope, s2 = t2?.points ?? [];
      return !t2?.enabled || s2.length === 0 || t2.loopEnd < 0 && e2.volumeEnvelopeState.position - 1 >= s2[s2.length - 1].tick;
    }
    updateChannel(e2) {
      let t2 = this.tick === 0, s2 = e2.instrument, n2 = e2.playing && e2.period > 0, i2 = e2.volume * 4, r2 = e2.instrumentVolume, a2 = e2.panning, o2 = 1, l2 = 1, c2 = e2.period;
      e2.tremorMuted = false;
      if (n2) {
        r2 = Math.min(64, Math.max(0, r2 + e2.volumeSwing)), a2 = Math.min(256, Math.max(0, a2 + e2.panningSwing));
        if (e2.tremoloActive) {
          let s3 = this.getWaveform(e2.tremoloType, e2.tremoloPos);
          i2 += Math.trunc(s3 * e2.tremoloDepth / 32), t2 && this.oldEffects || (e2.tremoloPos = e2.tremoloPos + 4 * e2.tremoloSpeed & 255);
        }
        if (e2.command === null.tremor) {
          if (e2.tremorCount & 128) e2.tremorCount === 128 ? e2.tremorCount = e2.tremorParam >> 4 | 192 : e2.tremorCount === 192 ? e2.tremorCount = e2.tremorParam & 15 | 128 : e2.tremorCount--;
          if ((e2.tremorCount & 192) == 128) i2 = 0;
        }
        i2 = Math.min(256, Math.max(0, i2));
        if (s2) {
          this.incrementEnvelope(e2, e2.volumeEnvelopeState, s2.volumeEnvelope, true), this.incrementEnvelope(e2, e2.panningEnvelopeState, s2.panningEnvelope, false), this.incrementEnvelope(e2, e2.pitchEnvelopeState, s2.pitchEnvelope, false);
          let t3 = e2.volumeEnvelopeState;
          if ((t3.enabled || s2.volumeEnvelope.enabled) && t3.position > 0) o2 = Ds(s2.volumeEnvelope, t3.position - 1) / 64;
          if (e2.noteFade) {
            if (s2.fadeout) e2.fadeout = Math.max(0, e2.fadeout - s2.fadeout * 2), l2 = e2.fadeout / 65536;
            else if (!e2.fadeout) l2 = 0;
          }
          let n4 = e2.panningEnvelopeState;
          if ((n4.enabled || s2.panningEnvelope.enabled) && n4.position > 0) {
            let e3 = Ds(s2.panningEnvelope, n4.position - 1) - 32;
            a2 += e3 * (a2 >= 128 ? 256 - a2 : a2) / 32, a2 = Math.min(256, Math.max(0, a2));
          }
        } else if (e2.noteFade) e2.fadeout = 0, i2 = 0;
        if (e2.glissando && e2.portamentoActive && c2 > 0) {
          let t3 = Math.min(120, Math.max(1, Math.ceil(61 + 12 * Math.log2(c2 / e2.finetune) - 1e-6)));
          c2 = this.noteToPeriod(t3, e2);
        }
        if (e2.command === null.arpeggio && e2.arpeggioParam) {
          let t3 = this.rowTick % (this.speed + this.frameDelay) % 3, s3 = t3 === 1 ? e2.arpeggioParam >> 4 : t3 === 2 ? e2.arpeggioParam & 15 : 0;
          c2 *= Math.pow(2, s3 / 12);
        }
        let n3 = e2.panbrelloOffset;
        if (e2.rowEffect === null.panbrello) {
          n3 = this.getWaveform(e2.panbrelloType, e2.panbrelloPos);
          if (e2.panbrelloType === 3) {
            if (e2.panbrelloPos === 0 || e2.panbrelloPos >= e2.panbrelloSpeed) e2.panbrelloPos = 0, e2.panbrelloRandom = n3;
            e2.panbrelloPos = e2.panbrelloPos + 1 & 255, n3 = e2.panbrelloRandom;
          } else e2.panbrelloPos = e2.panbrelloPos + e2.panbrelloSpeed & 255;
          e2.panbrelloOffset = n3;
        }
        if (n3) a2 = Math.min(256, Math.max(0, a2 + Math.trunc((n3 * e2.panbrelloDepth + 2) / 8)));
      }
      if (e2.surround || !this.stereo) a2 = 128;
      if (e2.triggered) {
        let t3 = !this.openMPTFilterMode;
        if (s2) {
          if (s2.resonance >= 0) e2.resonance = s2.resonance, t3 = true;
          if (s2.cutoff >= 0) e2.cutoff = s2.cutoff, t3 = true;
        } else e2.volumeSwing = 0, e2.panningSwing = 0, e2.cutoffSwing = 0, e2.resonanceSwing = 0;
        if (t3) this.setupFilter(e2, 256);
      }
      if (!e2.background) this.processMacro(e2);
      if (n2 && s2) {
        let t3 = e2.pitchEnvelopeState;
        if ((t3.enabled || s2.pitchEnvelope.enabled) && s2.pitchEnvelope.points.length > 0) if (t3.position === 0) {
          if (s2.filterEnvelope) this.setupFilter(e2, 0);
        } else {
          let n3 = (Ds(s2.pitchEnvelope, t3.position - 1) - 32) * 8;
          s2.filterEnvelope ? this.setupFilter(e2, n3) : c2 *= Math.pow(2, Math.min(255, Math.max(-255, n3)) / 192);
        }
      }
      let [u2, p2] = sn(e2.rowVolume);
      if (u2 === j.vibratoDepth && (e2.rowEffect === null.vibrato || e2.rowEffect === null.vibratoVolumeSlide || e2.rowEffect === null.fineVibrato)) this.setVibrato(e2, p2, 4), c2 = this.applyVibrato(e2, c2, t2);
      c2 = this.applyVibrato(e2, c2, t2);
      let d2 = e2.sample;
      if (n2 && d2?.vibratoDepth && d2.vibratoRate) {
        let t3 = e2.autoVibratoPos & 255;
        e2.autoVibratoDepth = Math.min(d2.vibratoDepth * 256, e2.autoVibratoDepth + d2.vibratoSweep);
        let s3 = Math.trunc(e2.autoVibratoDepth / 256);
        e2.autoVibratoPos = e2.autoVibratoPos + d2.vibratoRate & 255;
        let n3;
        switch (d2.vibratoType) {
          default:
            n3 = Zs[t3];
            break;
          case 1:
            n3 = 64 - Math.trunc((t3 + 1) / 2);
            break;
          case 2:
            n3 = t3 < 128 ? 64 : 0;
            break;
          case 3:
            n3 = this.random7() - 64;
            break;
          case 4:
            n3 = Math.trunc((t3 + 1) / 2) - 64;
        }
        n3 = Math.trunc(n3 * s3 / 64), c2 *= Math.pow(2, n3 / 768);
      }
      e2.active = n2;
      if (e2.noteFade && e2.fadeout <= 0 && !e2.trigger) e2.samplePosition = 1 / 0;
      if (!n2 && !e2.trigger) {
        l2 = 0;
        if (e2.output && e2.output.activeKey !== -1) e2.stop = true;
      }
      e2.outputFrequency = n2 ? c2 : 0, e2.volumeDelta = i2 / 4 - e2.volume, e2.envelopeVolume = o2, e2.fadeoutVolume = l2, e2.volumeScale = e2.channelVolume / 64 * (r2 / 64), e2.outputPanning = a2;
      if (e2.filterEnabled) {
        let t3 = function(e3, t4, s3) {
          let n3 = en, i3 = Math.min(n3 / 2, Math.max(120, Math.min(2e4, 110 * Math.pow(2, 0.25 + e3 / (s3 ? 20 : 24))))), r3 = Math.pow(10, -t4 * 0.1875 / 20), a3, o3;
          if (s3) {
            let e4 = 2 * Math.PI * i3 / n3;
            a3 = Math.min(2, (1 - 2 * r3) * e4), a3 = (2 * r3 - a3) / e4, o3 = 1 / (e4 * e4);
          } else {
            let e4 = n3 / (2 * Math.PI * i3);
            a3 = r3 * e4 + r3 - 1, o3 = e4 * e4;
          }
          let l3 = -(a3 + 2 * o3) / (1 + a3 + o3), c3 = o3 / (1 + a3 + o3), u3 = (1 - c3) / (1 + c3), p3 = Math.acos(Math.min(1, Math.max(-1, -l3 * (1 + u3) / 2))), d3 = Math.sin(p3) / (2 * u3), h2 = p3 * n3 / (2 * Math.PI);
          return { cents: 1200 * Math.log2(Math.max(1, h2) / 8.176), centibels: Math.max(0, 30.1 + 200 * Math.log10(d3)) };
        }(e2.filterCutoffValue, e2.resonance, this.extendedFilterRange);
        e2.filterCutoff = t3.cents, e2.filterResonance = t3.centibels;
      } else e2.filterCutoff = 13500, e2.filterResonance = 0;
      e2.previousKeyOff = e2.keyOff;
    }
    getTickDuration() {
      switch (this.tempoMode) {
        default:
          return 2.5 / this.tempo;
        case 1:
          return 1 / this.tempo;
        case 2:
          return 60 / (this.tempo * this.speed * this.rowsPerBeat);
      }
    }
    readExtensions(e2, t2, s2) {
      let n2 = (t3) => {
        let s3 = m(e2, 4, t3);
        return s3[3] + s3[2] + s3[1] + s3[0];
      }, i2 = (t3) => {
        let s3 = false;
        for (let n3 = 0; n3 < 4; n3++) {
          let i3 = e2[t3 + n3];
          if (i3 >= 128) return false;
          s3 ||= !!(i3 & 96);
        }
        return s3;
      }, r2 = (t3, s3) => s3 > 0 ? c(e2, Math.min(4, s3), t3) : 0;
      if (m(e2, 4, t2) === "XTPM") {
        t2 += 4;
        while (t2 + 6 <= e2.length) {
          let a3 = n2(t2);
          if (a3 === "MPTS" || !i2(t2)) break;
          let o3 = c(e2, 2, t2 + 4);
          t2 += 6;
          for (let n3 = 0; n3 < s2; n3++) {
            let s3 = this.itInstruments[n3];
            if (s3 && t2 + o3 <= e2.length) this.readInstrumentExtension(s3, a3, r2(t2, o3));
            t2 += o3;
          }
        }
      }
      if (m(e2, 4, t2) !== "STPM") return;
      t2 += 4;
      let a2 = { mixLevels: -1, samplePreAmp: -1, channels: 0 }, o2 = this.initialTempo, l2 = 0;
      while (t2 + 7 <= e2.length && i2(t2)) {
        let s3 = n2(t2), i3 = c(e2, 2, t2 + 4);
        t2 += 6;
        if (t2 + i3 > e2.length) break;
        let u2 = r2(t2, i3);
        switch (s3) {
          default:
            break;
          case "DT..":
            o2 = u2;
            break;
          case "DTFR":
            l2 = u2;
            break;
          case "RPB.":
            this.rowsPerBeat = u2 || 4;
            break;
          case "TM..":
            this.tempoMode = u2 < 3 ? u2 : 0;
            break;
          case "PMM.":
            a2.mixLevels = u2 < 6 ? u2 : 0;
            break;
          case "SPA.":
            a2.samplePreAmp = u2;
            break;
          case "DGV.":
            this.initialGlobalVolume = Math.min(256, u2) / 4;
            break;
          case "RP..":
            this.restartPosition = u2;
            break;
          case "C...":
            a2.channels = u2;
            break;
          case "AUTH":
            this.artist = m(e2, i3, t2).trim();
        }
        t2 += i3;
      }
      return this.initialTempo = Math.min(this.tempoMode === 2 ? 1e3 : 255, Math.max(32, o2 + l2 / 1e4)), a2;
    }
    readInstrumentExtension(e2, t2, s2) {
      switch (t2) {
        default:
          break;
        case "FO..":
          e2.fadeout = s2;
          break;
        case "GV..":
          e2.globalVolume = Math.min(64, s2);
          break;
        case "P...":
          e2.panning = Math.min(256, s2);
          break;
        case "VS..":
          e2.volumeSwing = Math.min(100, s2);
          break;
        case "PS..":
          e2.panningSwing = Math.min(64, s2);
          break;
        case "CS..":
          e2.cutoffSwing = Math.min(64, s2);
          break;
        case "RS..":
          e2.resonanceSwing = Math.min(64, s2);
          break;
        case "NNA.":
          e2.newNoteAction = s2 & 3;
          break;
        case "DCT.":
          e2.duplicateCheckType = s2 & 3;
          break;
        case "DNA.":
          e2.duplicateCheckAction = s2 % 3;
          break;
        case "PPS.":
          e2.pitchPanSeparation = s2 << 24 >> 24;
          break;
        case "PPC.":
          e2.pitchPanCenter = Math.min(119, s2);
          break;
        case "IFC.":
          e2.cutoff = s2 & 128 ? s2 & 127 : -1;
          break;
        case "IFR.":
          e2.resonance = s2 & 128 ? s2 & 127 : -1;
      }
    }
    detectTracker(e2, t2, s2, n2) {
      if (m(e2, 4, 60) === "CHBI") return "ChibiTracker";
      switch (t2 >> 12) {
        default:
          return "";
        case 0:
          if (t2 === 535 && s2 === 512 && n2 === 0) return "ModPlug Tracker";
          if (t2 === 532 && s2 === 514) return "ModPlug Tracker";
          if (s2 > 532) return "Impulse Tracker 2.15";
          if (t2 >= 533 && t2 <= 535) return `Impulse Tracker 2.14p${["1-2", "3", "4-5"][t2 - 533]}`;
          return `Impulse Tracker ${t2 >> 8 & 15}.${(t2 & 255).toString(16).padStart(2, "0")}`;
        case 1:
          return "Schism Tracker";
        case 4:
          return "pyIT";
        case 5:
          return "OpenMPT";
        case 6:
          return "BeRoTracker";
        case 7:
          return "ITMCK";
        case 8:
          return "Tralala";
        case 12:
          return "ChickDune ChipTune Tracker";
        case 13:
          return "Dushin";
      }
    }
    readMacros(e2, t2, s2, n2) {
      this.parameteredMacros[0] = "F0F000z";
      for (let e3 = 0; e3 < 16; e3++) this.fixedMacros[e3] = `F0F001${(e3 * 8).toString(16).padStart(2, "0").toUpperCase()}`;
      if (!(s2 & 128) && !(n2 & 8)) return;
      if (n2 & 2) t2 += 2 + c(e2, 2, t2) * 8;
      t2 += 288;
      if (t2 + 4608 > e2.length) return;
      for (let s3 = 0; s3 < 16; s3++) this.parameteredMacros[s3] = m(e2, 32, t2 + s3 * 32);
      t2 += 512;
      for (let s3 = 0; s3 < 128; s3++) this.fixedMacros[s3] = m(e2, 32, t2 + s3 * 32);
    }
    readPattern(e2, t2, s2, n2, i2) {
      let r2 = Math.min(e2.length, t2 + 8 + c(e2, 2, t2)), a2 = new Uint8Array(64), o2 = new Uint8Array(64), l2 = new Uint8Array(64), u2 = new Uint8Array(64), p2 = new Uint8Array(64), d2 = new Uint8Array(64), h2 = t2 + 8;
      for (let t3 = 0; t3 < s2.rows && h2 < r2; ) {
        let r3 = e2[h2++];
        if (r3 === 0) {
          t3++;
          continue;
        }
        let c2 = r3 - 1 & 63;
        if (r3 & 128) a2[c2] = e2[h2++];
        let g2 = a2[c2], A2 = 0, m2 = 0, f2 = 0, y2 = 0, b2 = 0;
        if (g2 & 1) o2[c2] = e2[h2++];
        if (g2 & 2) l2[c2] = e2[h2++];
        if (g2 & 4) u2[c2] = e2[h2++];
        if (g2 & 8) p2[c2] = e2[h2++], d2[c2] = e2[h2++];
        if (g2 & 17) {
          let e3 = o2[c2];
          A2 = e3 < 120 ? e3 + 1 : e3 === 255 ? 254 : e3 === 254 ? 253 : 252;
        }
        if (g2 & 34) m2 = l2[c2];
        if (g2 & 68) f2 = u2[c2] + 1;
        if (g2 & 136) {
          y2 = p2[c2], b2 = d2[c2];
          if (y2 === null.extended && b2 >> 4 === null.highOffset && i2 < 512) y2 = 0;
          else if (y2 === null.globalVolume && b2 > 128 && i2 >= 4096 && i2 <= 4176) b2 = 128;
        }
        n2[c2] = true, s2.setCell(t3, c2, A2, m2, f2, y2, b2);
      }
    }
    readInstrument(e2, t2, s2) {
      let n2 = { name: m(e2, 26, t2 + 32), sampleMap: new Int16Array(120).fill(-1), noteMap: new Uint8Array(120), volumeEnvelope: xs(), panningEnvelope: xs(), pitchEnvelope: xs(), filterEnvelope: false, fadeout: 0, newNoteAction: null.cut, duplicateCheckType: 0, duplicateCheckAction: null.cut, globalVolume: 64, panning: -1, volumeSwing: 0, panningSwing: 0, cutoffSwing: 0, resonanceSwing: 0, pitchPanSeparation: 0, pitchPanCenter: 60, cutoff: -1, resonance: -1 };
      for (let s3 = 0; s3 < 120; s3++) {
        let i3 = e2[t2 + 64 + s3 * 2], r3 = e2[t2 + 65 + s3 * 2];
        n2.noteMap[s3] = i3 < 120 ? i3 : s3, n2.sampleMap[s3] = r3 > 0 ? r3 - 1 : -1;
      }
      if (m(e2, 4, t2) !== "IMPI") return n2;
      if (s2 >= 512) {
        n2.newNoteAction = e2[t2 + 17] & 3, n2.duplicateCheckType = e2[t2 + 18] & 3, n2.duplicateCheckAction = e2[t2 + 19] % 3, n2.fadeout = c(e2, 2, t2 + 20) << 5, n2.pitchPanSeparation = e2[t2 + 22] << 24 >> 24, n2.pitchPanCenter = Math.min(119, e2[t2 + 23]), n2.globalVolume = Math.min(64, e2[t2 + 24] >> 1);
        let s3 = e2[t2 + 25];
        if (!(s3 & 128)) {
          n2.panning = s3 * 4;
          if (n2.panning > 256) n2.panning = 128;
        }
        n2.volumeSwing = Math.min(100, e2[t2 + 26]), n2.panningSwing = Math.min(64, e2[t2 + 27]);
        let i3 = e2[t2 + 58], r3 = e2[t2 + 59];
        if (i3 & 128) n2.cutoff = i3 & 127;
        if (r3 & 128) n2.resonance = r3 & 127;
        return n2.volumeEnvelope = rn(e2, t2 + 304, false), n2.panningEnvelope = rn(e2, t2 + 386, true), n2.pitchEnvelope = rn(e2, t2 + 468, true), n2.filterEnvelope = !!(e2[t2 + 468] & 128), n2;
      }
      n2.fadeout = c(e2, 2, t2 + 24) << 6, n2.newNoteAction = e2[t2 + 26] & 3, n2.duplicateCheckType = e2[t2 + 27] ? 1 : 0;
      let i2 = Array();
      for (let s3 = 0; s3 < 25; s3++) {
        let n3 = e2[t2 + 504 + s3 * 2];
        if (n3 === 255) break;
        i2.push({ tick: n3, value: Math.min(64, e2[t2 + 505 + s3 * 2]) });
      }
      let r2 = e2[t2 + 17], a2 = [e2[t2 + 18], e2[t2 + 19]], o2 = [e2[t2 + 20], e2[t2 + 21]];
      return n2.volumeEnvelope = nn(i2, r2 & 1 | (Math.max(a2[0], a2[1]) < i2.length ? r2 & 2 : 0) | (Math.max(o2[0], o2[1]) < i2.length ? r2 & 4 : 0), a2[0], a2[1], o2[0], o2[1]), n2;
    }
    random7() {
      return this.randomByte() & 127;
    }
    randomInt8() {
      return this.randomByte() << 24 >> 24;
    }
    randomByte() {
      let e2 = this.randomState;
      return e2 ^= e2 << 13, e2 ^= e2 >>> 17, e2 ^= e2 << 5, this.randomState = e2 >>> 0, this.randomState >>> 8 & 255;
    }
    getWaveform(e2, t2) {
      t2 &= 255;
      switch (e2 & 3) {
        default:
          return Zs[t2];
        case 1:
          return 64 - Math.trunc((t2 + 1) / 2);
        case 2:
          return t2 < 128 ? 64 : 0;
        case 3:
          return this.random7() - 64;
      }
    }
    getSampleIndex(e2, t2) {
      return !this.instrumentMode ? t2 - 1 : tn(e2) ? this.itInstruments[t2 - 1]?.sampleMap[e2 - 1] ?? -1 : -1;
    }
    getSample(e2) {
      return this.itSamples[e2] ?? Xs;
    }
    getExtendedParameter(e2, t2, s2) {
      let n2 = this.currentPattern, i2 = t2, r2 = 0;
      for (let t3 = this.currentRow + 1; t3 < n2.rows && r2 < s2; t3++) {
        let s3 = n2.getCellOffset(t3, e2.index);
        if (n2.getEffect(s3) !== null.extendedParameter) break;
        i2 = i2 * 256 + n2.getParam(s3), r2++;
      }
      return { value: i2, count: r2 };
    }
    processEffects(e2) {
      let t2 = this.rowTick, s2 = this.tick === 0, n2 = this.speed + this.frameDelay, i2 = t2 % n2;
      if (t2 === 0) e2.vibratoActive = false, e2.tremoloActive = false, e2.command = 0;
      let r2 = e2.rowInstrument, a2 = e2.rowNote, [o2, l2] = sn(e2.rowVolume), c2 = l2, u2 = e2.rowEffect, p2 = e2.rowParam, d2 = u2 === null.tonePortamento || u2 === null.tonePortamentoVolumeSlide || o2 === j.tonePortamento, h2 = 0;
      e2.isFirstTick = s2;
      if (this.instrumentMode && r2 > 0) {
        let t3 = this.itInstruments[r2 - 1], s3 = a2 === 0 ? e2.newNote : a2;
        if (t3 && tn(s3) && t3.sampleMap[s3 - 1] < 0) {
          e2.newNote = s3, e2.lastNote = s3, e2.newInstrument = r2, e2.rowNote = 0, e2.rowInstrument = 0, e2.rowVolume = 0, e2.rowEffect = 0, e2.rowParam = 0;
          return;
        }
      }
      if (u2 === null.delayCut) h2 = p2 >> 4, this.noteCut(e2, h2 + (p2 & 15));
      else if (u2 === null.extended) {
        p2 ? e2.oldExtended = p2 : p2 = e2.oldExtended;
        if (p2 >> 4 === null.noteDelay) {
          if ((h2 = p2 & 15 || 1) >= n2) {
            if (r2) e2.newInstrument = r2;
            return;
          }
        } else if (s2 && p2 >> 4 === null.rowDelay) this.setRowDelay(p2 & 15);
      }
      let g2 = t2 === h2;
      if (h2 > 0 && i2 === h2) g2 = true;
      e2.isFirstTick = i2 === h2, e2.triggered = false;
      if (g2) {
        if (r2) e2.newInstrument = r2;
        if (this.instrumentMode && (a2 === 0 || tn(a2))) {
          let t4 = r2 || e2.oldInstrument;
          if (t4 && !this.itInstruments[t4 - 1]) a2 = 0, r2 = 0;
        }
        let t3 = a2 === 0 && r2 !== 0;
        if (this.instrumentMode && r2 && !tn(a2) && (d2 && this.compatibleGxx || !d2 && this.oldEffects)) e2.resetEnvelopes(), e2.fadeout = 65536;
        if (t3) {
          let t4 = !e2.active;
          if (this.instrumentMode) {
            if (e2.instrument !== this.itInstruments[r2 - 1] || t4) a2 = e2.note;
          } else if (e2.sample !== this.getSample(r2 - 1) || t4) a2 = e2.note;
        }
        if (a2 >= 252) {
          if (r2) {
            let t4 = this.getSampleIndex(e2.lastNote, r2);
            if (t4 >= 0) e2.volume = this.getSample(t4).volume;
          }
          if (!this.oldEffects) r2 = 0;
        }
        let s3 = e2.newNote;
        if (tn(a2)) {
          e2.newNote = a2, e2.lastNote = a2;
          if (!d2) this.checkNNA(e2, r2, a2, false);
          this.restorePanningAndFilter(e2);
        }
        if (r2) {
          let t4 = e2.sample;
          this.instrumentChange(e2, r2, d2, true, true);
          if (tn(a2)) e2.newInstrument = 0, t4 !== e2.sample && d2 && e2.playing && this.retrigger(e2, 0);
        }
        if (a2 !== 0) {
          if (!r2 && e2.newInstrument && tn(a2)) {
            if (tn(s3)) e2.newNote = s3;
            this.instrumentChange(e2, e2.newInstrument, d2, !e2.sample && !e2.instrument, true), e2.newNote = a2, e2.newInstrument = 0;
          }
          this.noteChange(e2, a2, d2, true);
        }
        if (o2 === j.volume) e2.volume = Math.min(64, c2);
        else if (o2 === j.panning) this.setPanning(e2, Math.min(64, c2) * 4);
      }
      if (e2.isFirstTick) {
        let t3 = u2 === null.tonePortamento || u2 === null.tonePortamentoVolumeSlide;
        if (t3) this.initTonePortamento(e2, u2 === null.tonePortamentoVolumeSlide ? 0 : p2);
        if (o2 === j.tonePortamento) this.initTonePortamento(e2, null[c2 & 15]);
        if (c2 && (o2 === j.portamentoUp || o2 === j.portamentoDown)) e2.oldPortamento = c2 << 2, t3 || this.compatibleGxx || (e2.portamentoSlide = c2 << 2);
        if (p2 && (u2 === null.portamentoUp || u2 === null.portamentoDown)) e2.oldPortamento = p2, this.compatibleGxx || (e2.portamentoSlide = p2);
      }
      if (o2 > j.panning && t2 >= h2) switch (o2) {
        default:
          break;
        case j.tonePortamento:
          this.tonePortamento(e2, null[c2 & 15]);
          break;
        case j.volumeSlideUp:
        case j.volumeSlideDown:
          if (c2 === 0) {
            if ((c2 = e2.oldVolumeColumn) === 0) break;
          } else e2.oldVolumeColumn = c2;
          this.volumeSlide(e2, o2 === j.volumeSlideUp ? c2 << 4 : c2, true);
          break;
        case j.fineVolumeUp:
          if (t2 === h2) this.fineVolume(e2, c2, 1, true);
          break;
        case j.fineVolumeDown:
          if (t2 === h2) this.fineVolume(e2, c2, -1, true);
          break;
        case j.vibratoDepth:
          this.setVibrato(e2, c2, 4);
          break;
        case j.portamentoUp:
          this.portamento(e2, c2 << 2, 1, true);
          break;
        case j.portamentoDown:
          this.portamento(e2, c2 << 2, -1, true);
      }
      switch (u2) {
        default:
          break;
        case null.speed:
          if (s2) this.setSpeed(p2);
          break;
        case null.positionJump:
          if (s2) this.setPositionJump(this.getExtendedParameter(e2, p2, 1).value);
          break;
        case null.patternBreak:
          if (s2) this.patternBreak(this.getExtendedParameter(e2, p2, 1).value, false);
          break;
        case null.volumeSlide:
          this.volumeSlide(e2, p2, false);
          break;
        case null.portamentoDown:
          this.portamento(e2, p2, -1, false);
          break;
        case null.portamentoUp:
          this.portamento(e2, p2, 1, false);
          break;
        case null.tonePortamento:
          this.tonePortamento(e2, p2);
          break;
        case null.tonePortamentoVolumeSlide:
          this.volumeSlide(e2, p2, false), this.tonePortamento(e2, 0);
          break;
        case null.vibrato:
          this.setVibrato(e2, p2, 4);
          break;
        case null.vibratoVolumeSlide:
          this.volumeSlide(e2, p2, false), this.setVibrato(e2, 0, 4);
          break;
        case null.fineVibrato:
          this.setVibrato(e2, p2, 1);
          break;
        case null.tremor:
          if (!s2) break;
          if (p2 && !this.oldEffects) {
            if (p2 & 240) p2 -= 16;
            if (p2 & 15) --p2;
          }
          e2.tremorCount |= 128, e2.command = null.tremor;
          if (p2) e2.tremorParam = p2;
          break;
        case null.arpeggio:
          if (t2) break;
          e2.command = null.arpeggio;
          if (p2) e2.arpeggioParam = p2;
          break;
        case null.channelVolume:
          if (s2 && p2 <= 64) e2.channelVolume = p2;
          break;
        case null.channelVolumeSlide:
          if (p2) e2.oldChannelVolumeSlide = p2;
          e2.channelVolume = Math.min(64, Math.max(0, e2.channelVolume + this.getSlideAmount(e2.oldChannelVolumeSlide, s2)));
          break;
        case null.sampleOffset:
          if (g2) this.sampleOffset(e2, p2);
          break;
        case null.panningSlide: {
          if (p2) e2.oldPanningSlide = p2;
          let t3 = -this.getSlideAmount(e2.oldPanningSlide, s2);
          if (t3) e2.panning = Math.min(256, Math.max(0, e2.panning + t3 * 4)), e2.restorePanning = 0;
          break;
        }
        case null.retrigger:
          if (p2) e2.retriggerParam = p2;
          this.retriggerNote(e2, e2.retriggerParam);
          break;
        case null.tremolo:
          if (p2 & 15) e2.tremoloDepth = (p2 & 15) << 2;
          if (p2 & 240) e2.tremoloSpeed = p2 >> 4;
          e2.tremoloActive = true;
          break;
        case null.extended:
          this.extendedEffect(e2, p2);
          break;
        case null.tempo:
          (p2 = this.getExtendedParameter(e2, p2, 1).value) ? e2.oldTempo = p2 : p2 = e2.oldTempo;
          if (p2 >= 32) {
            if (s2) this.tempo = Math.min(255, p2);
          } else if (!s2) {
            let e3 = p2 & 15;
            this.tempo = Math.min(255, Math.max(32, this.tempo + ((p2 & 240) == 16 ? e3 : -e3)));
          }
          break;
        case null.globalVolume:
          if (s2 && p2 <= 128) this.globalVolume = p2 / 2;
          break;
        case null.globalVolumeSlide:
          if (p2) e2.oldGlobalVolumeSlide = p2;
          this.globalVolume = Math.min(64, Math.max(0, this.globalVolume + this.getSlideAmount(e2.oldGlobalVolumeSlide, s2) / 2));
          break;
        case null.panning:
          if (s2) this.setPanning(e2, p2);
          break;
        case null.panbrello:
          if (p2 & 15) e2.panbrelloDepth = p2 & 15;
          if (p2 & 240) e2.panbrelloSpeed = p2 >> 4;
      }
      if (e2.rowInstrument) e2.oldInstrument = e2.rowInstrument;
    }
    getSlideAmount(e2, t2) {
      let s2 = e2 >> 4, n2 = e2 & 15;
      return n2 === 15 && s2 ? t2 ? s2 : 0 : s2 === 15 && n2 ? t2 ? -n2 : 0 : t2 ? 0 : s2 === 0 ? -n2 : n2 === 0 ? s2 : 0;
    }
    volumeSlide(e2, t2, s2) {
      if (!s2) t2 ? e2.oldVolumeSlide = t2 : t2 = e2.oldVolumeSlide;
      let n2 = e2.volume;
      if ((t2 & 15) == 15) {
        if (t2 & 240) {
          this.fineVolume(e2, t2 >> 4, 1, false);
          return;
        }
        if (e2.isFirstTick) n2 -= 15;
      } else if ((t2 & 240) == 240) {
        if (t2 & 15) {
          this.fineVolume(e2, t2 & 15, -1, false);
          return;
        }
        if (e2.isFirstTick) n2 += 15;
      }
      if (!e2.isFirstTick) if (t2 & 15) {
        if (!(t2 & 240)) n2 -= t2 & 15;
      } else n2 += t2 >> 4;
      e2.volume = Math.min(64, Math.max(0, n2));
    }
    fineVolume(e2, t2, s2, n2) {
      n2 ? t2 ? e2.oldVolumeColumn = t2 : t2 = e2.oldVolumeColumn : t2 ? e2.oldFineVolume = t2 : t2 = e2.oldFineVolume;
      if (e2.isFirstTick) e2.volume = Math.min(64, Math.max(0, e2.volume + s2 * t2));
    }
    setPanning(e2, t2) {
      e2.surround = false, e2.panning = t2, e2.restorePanning = 0, e2.panningSwing = 0, e2.panbrelloOffset = 0;
    }
    setVibrato(e2, t2, s2) {
      if (t2 & 15) e2.vibratoDepth = (t2 & 15) * s2;
      if (t2 & 240) e2.vibratoSpeed = t2 >> 4;
      e2.vibratoActive = true;
    }
    applyVibrato(e2, t2, s2) {
      if (!e2.vibratoActive) return t2;
      if (!s2 || !this.oldEffects) e2.vibratoPos = e2.vibratoPos + 4 * e2.vibratoSpeed & 255;
      let n2 = this.getWaveform(e2.vibratoType, e2.vibratoPos), i2 = 5;
      if (!this.oldEffects) i2 = 6, n2 = -n2;
      return n2 = Math.trunc(-n2 * e2.vibratoDepth / (1 << i2)), this.slideFrequency(e2, t2, n2);
    }
    slideFrequency(e2, t2, s2, n2 = false) {
      if (!t2 || !s2) return t2;
      if (this.linearSlides) {
        let e3 = Math.abs(s2);
        if (e3 >= 16) e3 = Math.trunc(e3 / 4) * 4;
        t2 *= Math.pow(2, Math.sign(s2) * e3 / 768);
      } else if (s2 < 0) t2 = 14317456 * t2 / (t2 * -s2 + 14317456);
      else {
        let i2 = 14317456 - t2 * s2;
        if (i2 <= 0) return n2 ? 2147483647 : (e2.fadeout = 0, e2.noteFade = true, 0);
        t2 = 14317456 * t2 / i2;
      }
      return Math.max(1, t2);
    }
    portamento(e2, t2, s2, n2) {
      t2 = e2.oldPortamento;
      if (!n2 && t2 >= 224) {
        if (t2 & 15 && e2.isFirstTick && e2.period) {
          let n3 = t2 & 15;
          e2.period = this.slideFrequency(e2, e2.period, s2 * ((t2 & 240) == 240 ? n3 * 4 : n3));
        }
        return;
      }
      if (!e2.isFirstTick) e2.period = this.slideFrequency(e2, e2.period, s2 * t2 * 4);
    }
    initTonePortamento(e2, t2) {
      if (!this.compatibleGxx) {
        if (t2 === 0) t2 = e2.oldPortamento;
        e2.oldPortamento = t2;
      }
      if (t2) e2.portamentoSlide = t2;
    }
    tonePortamento(e2, t2) {
      e2.portamentoActive = true;
      let s2 = e2.portamentoSlide * 4;
      if (e2.period && e2.portamentoTarget && !e2.isFirstTick) {
        if (!s2 && e2.rowEffect === null.tonePortamentoVolumeSlide) {
          if (e2.period > 1 && this.linearSlides) e2.period--;
          if (e2.period < e2.portamentoTarget) e2.period = e2.portamentoTarget;
        } else if (e2.period < e2.portamentoTarget) e2.period = Math.min(e2.portamentoTarget, this.slideFrequency(e2, e2.period, s2, true));
        else if (e2.period > e2.portamentoTarget) e2.period = Math.max(e2.portamentoTarget, this.slideFrequency(e2, e2.period, -s2, true));
      }
      if (e2.period === e2.portamentoTarget) e2.portamentoTarget = 0;
    }
    sampleOffset(e2, t2) {
      let s2 = this.getExtendedParameter(e2, t2, 2), n2;
      if (s2.count) n2 = s2.value;
      else (n2 = t2 << 8) ? e2.oldOffset = n2 : n2 = e2.oldOffset, n2 += e2.oldHighOffset * 65536;
      let i2 = e2.rowInstrument ? e2.newNote : e2.rowNote;
      if (!tn(i2) || !e2.sample || e2.instrument && e2.instrument.sampleMap[i2 - 1] < 0) return;
      let r2 = e2.sample, a2 = e2.sustainLoop ? r2.sustainLoopEnd ?? 0 : r2.loopEnd, o2 = (e2.sustainLoop ? r2.sustainLoopType : r2.loopType) !== Qs.none;
      if (n2 >= r2.data.length || o2 && n2 >= a2) n2 = this.oldEffects ? r2.data.length : 0;
      this.setSamplePosition(e2, n2);
    }
    setSamplePosition(e2, t2) {
      if (!e2.sample) return;
      let s2 = t2 >= e2.sample.data.length ? 1 / 0 : this.sampleBank.fromSource(e2.preset, t2, e2.reverse);
      e2.sampleOffset = s2;
      if (!e2.trigger && e2.playing) e2.trigger = true;
      if (e2.trigger) e2.samplePosition = s2 === 1 / 0 ? 0 : s2;
    }
    retrigger(e2, t2) {
      e2.trigger = true, e2.samplePosition = 0, this.setSamplePosition(e2, t2);
    }
    getVariant(e2) {
      if (e2.reverse) return null.reverse;
      let t2 = e2.sample;
      return t2?.sustainLoopType !== void 0 && t2.sustainLoopType !== Qs.none && !e2.sustainLoop ? null.release : null.normal;
    }
    updateVariant(e2) {
      if (e2.sampleIndex < 0 || !e2.sample || e2.sample === Xs) return;
      let t2 = this.sampleBank.getPreset(e2.sampleIndex, this.getVariant(e2));
      if (t2 === e2.preset) return;
      if (!e2.playing || e2.trigger) {
        e2.preset = t2;
        return;
      }
      let s2 = this.sampleBank.toSource(e2.preset, e2.samplePosition);
      e2.preset = t2, e2.sampleOffset = this.sampleBank.fromSource(t2, s2.position, e2.reverse), e2.samplePosition = e2.sampleOffset, e2.trigger = true;
    }
    keyOff(e2) {
      let t2 = !e2.keyOff;
      e2.keyOff = true;
      if (e2.instrument && !e2.volumeEnvelopeState.enabled) e2.noteFade = true;
      if (!e2.playing) return;
      if (e2.sustainLoop && e2.sample && t2) {
        e2.sustainLoop = false;
        if (e2.sample.loopType !== Qs.pingPong) e2.reverse = false;
        this.updateVariant(e2);
      }
      let s2 = e2.instrument;
      if (s2 && s2.volumeEnvelope.loopEnd >= 0 && s2.fadeout) e2.noteFade = true;
    }
    noteCut(e2, t2) {
      let s2 = this.rowTick;
      if (tn(e2.rowNote) && this.isTonePortamento(e2)) {
        let e3 = this.speed + this.frameDelay;
        if (s2 < e3) return;
        s2 %= e3;
      }
      if (s2 === t2) this.stopSample(e2), e2.active = false, e2.period = 0, e2.fadeout = 0, e2.noteFade = true;
    }
    isTonePortamento(e2) {
      return e2.rowEffect === null.tonePortamento || e2.rowEffect === null.tonePortamentoVolumeSlide || sn(e2.rowVolume)[0] === j.tonePortamento;
    }
    stopSample(e2) {
      if (e2.playing || e2.trigger) e2.stop = true;
      e2.trigger = false, e2.samplePosition = 1 / 0;
    }
    restorePanningAndFilter(e2) {
      if (e2.restorePanning > 0) {
        e2.panning = (e2.restorePanning & 32767) - 1;
        if (e2.restorePanning & 32768) e2.surround = true;
        e2.restorePanning = 0;
      }
      if (e2.restoreResonance > 0) e2.resonance = e2.restoreResonance - 1, e2.restoreResonance = 0;
      if (e2.restoreCutoff > 0) e2.cutoff = e2.restoreCutoff - 1, e2.restoreCutoff = 0;
    }
    applyInstrumentPanning(e2, t2, s2) {
      let n2 = t2?.panning ?? -1;
      if (s2 && s2.panning >= 0) n2 = s2.panning;
      if (n2 < 0) return;
      e2.restorePanning = e2.panning + 1 | (e2.surround ? 32768 : 0), e2.panning = n2, e2.surround = false;
    }
    instrumentChange(e2, t2, s2, n2, i2) {
      let r2 = this.instrumentMode ? this.itInstruments[t2 - 1] : void 0, a2 = this.instrumentMode ? -1 : t2 - 1, o2 = this.instrumentMode ? void 0 : this.getSample(a2), l2 = e2.instrumentVolume, c2 = e2.newNote;
      if (c2 === 0) return;
      if (r2 && tn(c2)) {
        if (r2.sampleMap[c2 - 1] < 0) {
          e2.instrument = r2, e2.instrumentIndex = t2 - 1;
          return;
        }
        a2 = r2.sampleMap[c2 - 1], o2 = this.getSample(a2);
      } else if (this.instrumentMode) {
        if (c2 >= 252) return;
        e2.instrument = void 0, e2.instrumentIndex = -1, e2.newInstrument = 0;
        return;
      }
      let u2 = r2 !== e2.instrument, p2 = e2.sample !== void 0 && o2 !== e2.sample, d2 = false;
      if (p2 && s2) {
        if (this.compatibleGxx && e2.active) o2 = e2.sample, a2 = e2.sampleIndex;
        if (!this.instrumentMode) e2.triggered = true;
      }
      if (this.instrumentMode && !u2 && p2 && e2.sample && !tn(e2.rowNote)) d2 = true;
      if (!e2.active) u2 = true;
      e2.instrument = r2, e2.instrumentIndex = r2 ? t2 - 1 : -1;
      if (n2) e2.volume = o2 ? o2.volume : 0;
      if (d2) return;
      e2.newInstrument = 0;
      if (r2 && u2) e2.newNoteAction = r2.newNoteAction;
      e2.instrumentVolume = Math.trunc((o2 ? o2.globalVolume : 64) * (r2?.globalVolume ?? 64) / 64);
      if (i2) {
        let n3 = t2 !== 0, i3 = !e2.playing || n3 && s2 && this.compatibleGxx || n3 && !s2 && (e2.noteFade || e2.keyOff) && this.oldEffects, a3 = !e2.fadeout || u2 || !tn(e2.rowNote);
        if (i3) {
          if (r2) if (a3) e2.resetEnvelopes();
          else {
            let t3 = s2 && this.compatibleGxx, n4 = this.lastMovedVoice, i4 = (e3, s3, n5) => {
              if (!e3.carry) s3.position = 0;
              else if (t3) s3.position = n5?.position ?? 0;
            };
            i4(r2.volumeEnvelope, e2.volumeEnvelopeState, n4?.volumeEnvelopeState), i4(r2.panningEnvelope, e2.panningEnvelopeState, n4?.panningEnvelopeState), i4(r2.pitchEnvelope, e2.pitchEnvelopeState, n4?.pitchEnvelopeState);
          }
        } else if (r2 && !r2.volumeEnvelope.enabled) e2.volumeEnvelopeState.position = 0;
      }
      if (!o2) {
        e2.sample = void 0, e2.sampleIndex = -1, e2.instrumentVolume = 0;
        return;
      }
      let h2 = e2.keyOff;
      if (s2 && o2 === e2.sample) {
        if (u2 && r2) e2.keyOff = false, e2.noteFade = false;
        if (e2.playing) return;
        e2.keyOff = false, e2.noteFade = false;
      } else {
        e2.keyOff = false, e2.noteFade = false;
        if (o2 !== e2.sample || u2) e2.reverse = false;
        if (r2) {
          e2.volumeEnvelopeState.enabled = r2.volumeEnvelope.enabled, e2.panningEnvelopeState.enabled = r2.panningEnvelope.enabled, e2.pitchEnvelopeState.enabled = r2.pitchEnvelope.enabled;
          if (r2.cutoff >= 0) e2.cutoff = r2.cutoff;
          if (r2.resonance >= 0) e2.resonance = r2.resonance;
        }
      }
      if (e2.rowNote === 254 && this.oldEffects && p2) {
        e2.instrumentVolume = l2, e2.volume = o2.volume;
        if (o2.panning >= 0) e2.restorePanning = e2.panning + 1, e2.panning = o2.panning;
        return;
      }
      let g2 = o2 !== e2.sample;
      e2.sample = o2, e2.sampleIndex = o2 === Xs ? -1 : a2, e2.sustainLoop = o2.sustainLoopType !== void 0 && o2.sustainLoopType !== Qs.none && (!s2 || r2 !== void 0 && !h2), e2.autoVibratoDepth = 0, e2.autoVibratoPos = 0, e2.finetune = o2.middleCRate, e2.portamentoTarget = 0, g2 && e2.playing && !e2.trigger ? (e2.preset = this.sampleBank.getPreset(e2.sampleIndex, this.getVariant(e2)), this.retrigger(e2, this.sampleBank.toSource(e2.preset, e2.samplePosition).position)) : this.updateVariant(e2);
    }
    noteChange(e2, t2, s2, n2) {
      if (t2 === 0) return;
      let i2 = t2, r2 = e2.sample, a2 = e2.sampleIndex, o2 = e2.instrument;
      if (o2 && tn(t2)) {
        let e3 = o2.sampleMap[t2 - 1];
        if (e3 < 0) return;
        a2 = e3, r2 = this.getSample(e3), t2 = o2.noteMap[t2 - 1] + 1;
      }
      if (!tn(t2)) {
        if (t2 === 254) {
          this.keyOff(e2);
          if (!s2 && this.oldEffects && e2.rowInstrument) e2.noteFade = false, e2.keyOff = false;
        } else if (this.instrumentMode) e2.noteFade = true;
        if (t2 === 253) e2.noteFade = true, e2.fadeout = 0, this.stopSample(e2), e2.active = false;
        e2.note = 0, e2.newNote = 0;
        return;
      }
      if (!s2 && r2) e2.finetune = r2.middleCRate;
      if (s2 && !e2.active) s2 = false;
      e2.note = i2, e2.newInstrument = 0;
      let l2 = this.noteToPeriod(t2, e2);
      e2.panbrelloOffset = 0, this.applyInstrumentPanning(e2, o2, r2);
      if (o2?.pitchPanSeparation) {
        if (!e2.restorePanning) e2.restorePanning = e2.panning + 1;
        e2.panning = Math.min(256, Math.max(0, e2.panning + Math.trunc((i2 - 1 - o2.pitchPanCenter) * o2.pitchPanSeparation / 2)));
      }
      if (n2 && !s2) {
        e2.volumeSwing = 0, e2.panningSwing = 0, e2.cutoffSwing = 0, e2.resonanceSwing = 0;
        if (o2) {
          e2.newNoteAction = o2.newNoteAction;
          if (!o2.volumeEnvelope.carry) e2.volumeEnvelopeState.position = 0;
          if (!o2.panningEnvelope.carry) e2.panningEnvelopeState.position = 0;
          if (!o2.pitchEnvelope.carry) e2.pitchEnvelopeState.position = 0;
          if (o2.volumeSwing) e2.volumeSwing = Math.trunc((Math.trunc(this.randomInt8() * o2.volumeSwing / 64) + 1) * e2.instrumentVolume / 199);
          if (o2.panningSwing) e2.panningSwing = Math.trunc(this.randomInt8() * o2.panningSwing * 4 / 128);
          if (o2.cutoffSwing) {
            let t3 = Math.trunc(o2.cutoffSwing * (this.randomInt8() + 1) / 128);
            e2.cutoffSwing = Math.trunc((t3 * e2.cutoff + 1) / 128), e2.restoreCutoff = e2.cutoff + 1;
          }
          if (o2.resonanceSwing) {
            let t3 = Math.trunc(o2.resonanceSwing * (this.randomInt8() + 1) / 128);
            e2.resonanceSwing = Math.trunc((t3 * e2.resonance + 1) / 128), e2.restoreResonance = e2.resonance + 1;
          }
        }
      }
      if (!r2) return;
      if (!s2 || !e2.period) e2.period = l2;
      e2.portamentoTarget = s2 ? l2 : 0;
      if (!s2 || !e2.playing) {
        e2.sample = r2, e2.sampleIndex = r2 === Xs ? -1 : a2, e2.sustainLoop = r2.sustainLoopType !== void 0 && r2.sustainLoopType !== Qs.none, e2.portamentoActive = false;
        if (e2.vibratoType < 4) e2.vibratoPos = 0;
        e2.preset = e2.sampleIndex < 0 ? -1 : this.sampleBank.getPreset(e2.sampleIndex, this.getVariant(e2)), e2.trigger = true, e2.stop = false, e2.samplePosition = 0, this.setSamplePosition(e2, e2.reverse ? Math.max(0, r2.data.length - 1) : 0);
      }
      if (!s2 || e2.noteFade && !e2.fadeout || this.compatibleGxx && e2.rowInstrument) {
        if (e2.noteFade && !e2.fadeout) e2.resetEnvelopes(), e2.noteFade = false, e2.fadeout = 65536;
        if (!s2 || !this.compatibleGxx || e2.rowInstrument) e2.noteFade = false, e2.fadeout = 65536;
      }
      if (!s2 || this.compatibleGxx && e2.rowInstrument) e2.keyOff = false;
      if (!s2) {
        e2.triggered = true, e2.filterEnabled = false;
        if (n2) e2.autoVibratoDepth = 0, e2.autoVibratoPos = 0;
      }
    }
    checkNNA(e2, t2, s2, n2) {
      if (!tn(s2)) return;
      if (!this.instrumentMode || n2) {
        if (e2.playing) this.stopSample(e2);
        return;
      }
      let i2 = e2.instrument;
      if (t2 > 0) i2 = this.itInstruments[t2 - 1];
      let r2 = e2.sample;
      if (i2) {
        let e3 = i2.sampleMap[s2 - 1];
        if (e3 < 0) return;
        r2 = this.getSample(e3);
      }
      let a2 = [e2, ...this.backgroundVoices.filter((t3) => t3.index === e2.index)];
      for (let e3 of a2) {
        let t3 = e3.instrument;
        if (!t3) continue;
        let n3 = false;
        switch (t3.duplicateCheckType) {
          default:
            break;
          case 1:
            n3 = e3.note === s2 && i2 === t3;
            break;
          case 2:
            n3 = r2 !== void 0 && r2 === e3.sample && i2 === t3;
            break;
          case 3:
            n3 = i2 === t3;
        }
        if (n3) {
          switch (t3.duplicateCheckAction) {
            default:
              this.keyOff(e3), e3.volume = 0;
              break;
            case 1:
              this.keyOff(e3);
              break;
            case 2:
              e3.noteFade = true;
          }
          if (!e3.volume) e3.fadeout = 0, e3.noteFade = true;
        }
      }
      if (!e2.active) return;
      if (e2.newNoteAction === null.cut) {
        this.stopSample(e2);
        return;
      }
      let o2 = this.moveToBackground(e2);
      e2.samplePosition = 1 / 0;
      if (!o2) return;
      o2.vibratoActive = false, o2.tremoloActive = false, o2.portamentoActive = false, o2.panbrelloOffset = 0, o2.command = 0, o2.triggered = false;
      if (e2.instrument === i2) this.lastMovedVoice = o2;
      switch (e2.newNoteAction) {
        default:
          break;
        case null.noteOff:
          this.keyOff(o2);
          break;
        case null.noteFade:
          o2.noteFade = true;
      }
      if (!o2.volume) o2.fadeout = 0, o2.noteFade = true;
    }
    retriggerNote(e2, t2) {
      let s2 = false;
      if (this.rowTick === 0 && e2.rowNote) e2.retriggerCount = t2 & 15;
      else if (!e2.retriggerCount || !--e2.retriggerCount) e2.retriggerCount = t2 & 15, s2 = true;
      if (!e2.playing && !this.retriggerStoppedSamples || !s2) return;
      let n2 = t2 >> 4, i2 = e2.volume * 4;
      if (n2) i2 = null[n2] ? Math.trunc(i2 * null[n2] / 16) : i2 + null[n2] * 4, i2 = Math.min(256, Math.max(0, i2));
      let r2 = e2.newNote, a2 = e2.period;
      if (tn(r2)) this.checkNNA(e2, 0, r2, true);
      this.noteChange(e2, r2, true, false), e2.volume = i2 / 4;
      if (this.instrumentMode) e2.rowNote = r2;
      else if (e2.rowNote === 0 && a2) e2.period = a2;
      this.retrigger(e2, 0);
    }
    extendedEffect(e2, t2) {
      let s2 = t2 & 15, n2 = this.tick === 0;
      switch (t2 >> 4) {
        default:
          break;
        case null.glissando:
          e2.glissando = s2 !== 0;
          break;
        case null.finetune:
          if (n2) {
            e2.finetune = null[s2];
            if (e2.period && tn(e2.note)) {
              let t3 = e2.instrument ? e2.instrument.noteMap[e2.note - 1] + 1 : e2.note;
              e2.period = this.noteToPeriod(t3, e2);
            }
          }
          break;
        case null.vibratoWaveform:
          e2.vibratoType = s2 < 4 ? s2 : 0;
          break;
        case null.tremoloWaveform:
          e2.tremoloType = s2 < 4 ? s2 : 0;
          break;
        case null.panbrelloWaveform:
          e2.panbrelloType = s2 < 4 ? s2 : 0, e2.panbrelloPos = 0;
          break;
        case null.fineRowDelay:
          if (n2 && this.rowTick === 0) this.frameDelay += s2;
          break;
        case null.instrumentControl:
          if (n2) this.instrumentControl(e2, s2);
          break;
        case null.panning:
          if (n2) this.setPanning(e2, Math.trunc((s2 * 256 + 8) / 15));
          break;
        case null.soundControl:
          if (n2) this.soundControl(e2, s2);
          break;
        case null.highOffset:
          if (n2) e2.oldHighOffset = s2;
          break;
        case null.patternLoop:
          if (n2) this.patternLoopIT(e2, s2);
          break;
        case null.noteCut:
          this.noteCut(e2, s2 || 1);
          break;
        case null.activeMacro:
          e2.activeMacro = s2;
      }
    }
    patternLoopIT(e2, t2) {
      if (t2 === 0) {
        e2.patternLoopRow = this.currentRow;
        return;
      }
      if (e2.patternLoopCount) {
        if (--e2.patternLoopCount === 0) {
          e2.patternLoopRow = this.currentRow + 1;
          return;
        }
      } else e2.patternLoopCount = t2;
      this.setPatternLoopTarget(e2.patternLoopRow), this.clearPositionJump();
    }
    instrumentControl(e2, t2) {
      switch (t2) {
        case 0:
        case 1:
        case 2:
          for (let s2 of this.backgroundVoices) if (s2.index === e2.index) if (t2 === 1) this.keyOff(s2);
          else {
            s2.noteFade = true;
            if (t2 === 0) s2.fadeout = 0;
          }
          break;
        case 3:
          e2.newNoteAction = null.cut;
          break;
        case 4:
          e2.newNoteAction = null.continue;
          break;
        case 5:
          e2.newNoteAction = null.noteOff;
          break;
        case 6:
          e2.newNoteAction = null.noteFade;
          break;
        case 7:
          e2.volumeEnvelopeState.enabled = false;
          break;
        case 8:
          e2.volumeEnvelopeState.enabled = true;
          break;
        case 9:
          e2.panningEnvelopeState.enabled = false;
          break;
        case 10:
          e2.panningEnvelopeState.enabled = true;
          break;
        case 11:
          e2.pitchEnvelopeState.enabled = false;
          break;
        case 12:
          e2.pitchEnvelopeState.enabled = true;
      }
    }
    soundControl(e2, t2) {
      switch (t2) {
        case 0:
          e2.surround = false;
          break;
        case 1:
          e2.surround = true, e2.panning = 128;
          break;
        case 12:
          this.openMPTFilterMode = false;
          break;
        case 13:
          this.openMPTFilterMode = true;
          break;
        case 14:
          if (e2.reverse) e2.reverse = false, this.updateVariant(e2);
          break;
        case 15: {
          if (e2.reverse || !e2.sample) break;
          let t3 = e2.sample, s2 = (e2.sustainLoop ? t3.sustainLoopType : t3.loopType) !== Qs.none, n2 = e2.trigger ? e2.sampleOffset === 0 : e2.samplePosition === 0;
          e2.reverse = true, n2 && (tn(e2.rowNote) || !s2) ? (e2.preset = this.sampleBank.getPreset(e2.sampleIndex, null.reverse), this.retrigger(e2, Math.max(0, t3.data.length - 1))) : this.updateVariant(e2);
        }
      }
    }
    incrementEnvelope(e2, t2, s2, n2) {
      let i2 = s2.points;
      if (!t2.enabled || i2.length === 0) return;
      let r2 = t2.position, a2, o2, l2 = false;
      if (s2.sustainPoint >= 0 && !e2.previousKeyOff) a2 = i2[s2.sustainStart].tick, o2 = i2[s2.sustainPoint].tick + 1;
      else if (s2.loopEnd >= 0) a2 = i2[s2.loopStart].tick, o2 = i2[s2.loopEnd].tick + 1;
      else {
        a2 = o2 = i2[i2.length - 1].tick;
        if (r2 > o2) l2 = true;
      }
      if (r2 >= o2) r2 = a2;
      if (n2 && l2) {
        e2.noteFade = true;
        if (i2[i2.length - 1].value === 0) e2.fadeout = 0;
      }
      t2.position = r2 + 1;
    }
    setupFilter(e2, t2) {
      let s2 = Math.min(127, Math.max(0, e2.cutoff + e2.cutoffSwing)), n2 = Math.min(127, Math.max(0, e2.resonance + e2.resonanceSwing));
      e2.cutoff = s2, e2.resonance = n2, e2.cutoffSwing = 0, e2.resonanceSwing = 0;
      let i2 = Math.trunc(s2 * (t2 + 256) / 256);
      if (n2 === 0 && i2 >= 254) {
        if (e2.triggered) e2.filterEnabled = false;
        return;
      }
      e2.filterEnabled = true, e2.filterCutoffValue = s2 * (t2 + 256) / 512;
    }
    getMacroVariable(e2, t2, s2) {
      let n2 = this.globalVolume * 4 * e2.channelVolume * e2.instrumentVolume;
      switch (t2) {
        default:
          return 0;
        case "z":
          return s2;
        case "n":
          return tn(e2.lastNote) ? e2.lastNote - 1 : 0;
        case "v": {
          let t3 = (e2.volume * 4 + e2.volumeSwing) * n2 / (1 << 20);
          return Math.min(127, Math.max(1, Math.trunc(t3 / 2)));
        }
        case "u": {
          let t3 = (e2.volume + e2.volumeDelta) * 4 * e2.envelopeVolume * e2.fadeoutVolume * n2 / (1 << 20);
          return Math.min(127, Math.max(1, Math.trunc(t3 / 2)));
        }
        case "x":
          return Math.min(127, Math.trunc(e2.panning / 2));
        case "y": {
          let t3 = e2.outputPanning >= 0 ? e2.outputPanning : e2.panning;
          return Math.min(127, Math.trunc(t3 / 2));
        }
        case "o":
          return e2.oldOffset >> 8 & 255;
        case "h":
          return e2.index & 127;
        case "m":
          return +!!e2.reverse;
      }
    }
    processMacro(e2) {
      let t2 = e2.rowEffect, s2 = t2 === null.smoothMidiMacro;
      if (!(t2 === null.midiMacro && this.tick === 0 || s2)) return;
      let n2 = e2.rowParam, i2 = n2 < 128 ? this.parameteredMacros[e2.activeMacro] : this.fixedMacros[n2 & 127], r2 = Array(), a2 = true;
      for (let t3 of i2) {
        let s3, i3 = true;
        if (t3 >= "0" && t3 <= "9") s3 = t3.charCodeAt(0) - 48;
        else if (t3 >= "A" && t3 <= "F") s3 = t3.charCodeAt(0) - 55;
        else if (t3 === "c") s3 = 0;
        else if ("znvuxyohmabp".includes(t3)) s3 = this.getMacroVariable(e2, t3, n2), i3 = false;
        else continue;
        if (i3) a2 ? r2.push(s3) : r2[r2.length - 1] = r2[r2.length - 1] << 4 | s3, a2 = !a2;
        else r2.push(s3), a2 = true;
      }
      for (let t3 = 0; t3 < r2.length; t3++) {
        let n3 = r2[t3];
        if (n3 === 250 || n3 === 252 || n3 === 255) {
          for (let e3 of this.channels) e3.cutoff = 127, e3.resonance = 0;
          continue;
        }
        if (n3 !== 240 || r2[t3 + 1] !== 240 || t3 + 3 >= r2.length) continue;
        let i3 = r2[t3 + 2], a3 = r2[t3 + 3];
        t3 += 3;
        if (a3 >= 128 || i3 > 1) continue;
        let o2 = i3 === 0 ? e2.cutoff : e2.resonance, l2 = a3;
        if (s2) {
          let e3 = this.rowTicks - this.rowTick;
          if (e3 > 1) l2 = Math.round(o2 + (a3 - o2) / e3);
        }
        i3 === 0 ? (e2.cutoff = l2, e2.restoreCutoff = 0) : (e2.resonance = l2, e2.restoreResonance = 0), this.setupFilter(e2, 256);
      }
    }
  });
  (class extends class {
  } {
    encoder = new TextEncoder();
    constructor(e2 = null) {
      super(), this.setRMIDInfo("midiEncoding", "utf-8");
      let t2 = ae(e2, null);
      if (t2.format === 2) throw Error("MIDI format 2 is not supported in the MIDI builder. Consider using format 1.");
      this.format = t2.format, this.timeDivision = t2.timeDivision, this.binaryName = this.encoder.encode(t2.name), this.addTrack(t2.name), this.setTempo(0, t2.initialTempo);
    }
    setTempo(e2, t2) {
      let s2 = new A(3);
      s2[0] = (t2 = 6e7 / t2) >> 16 & 255, s2[1] = t2 >> 8 & 255, s2[2] = t2 & 255, this.addEvent(e2, 0, O.setTempo, s2);
    }
    addTrack(e2, t2 = 0) {
      if (this.format === 0 && this.tracks.length > 0) throw Error("Can't add more tracks to MIDI format 0. Consider using format 1.");
      let s2 = new Fe();
      s2.name = e2, s2.port = t2, this.tracks.push(s2), this.addEvent(0, this.tracks.length - 1, O.trackName, this.encoder.encode(e2)), this.addEvent(0, this.tracks.length - 1, O.midiPort, [t2]);
    }
    addEvent(e2, t2, s2, n2) {
      if (!this.tracks[t2]) throw Error(`Track ${t2} does not exist. Add it via addTrack method.`);
      if (s2 >= O.noteOff && s2 < O.systemExclusive && this.format === 1 && t2 === 0) throw Error("Can't add voice messages to the conductor track (0) in format 1. Consider using format 0 using a different track.");
      this.tracks[t2].pushEvents(new ve(e2, s2, new A(n2)));
    }
    noteOn(e2, t2, s2, n2, i2) {
      s2 %= 16, n2 %= 128, i2 %= 128, this.addEvent(e2, t2, O.noteOn | s2, [n2, i2]);
    }
    noteOff(e2, t2, s2, n2, i2 = 64) {
      s2 %= 16, n2 %= 128, this.addEvent(e2, t2, O.noteOff | s2, [n2, i2]);
    }
    programChange(e2, t2, s2, n2) {
      s2 %= 16, n2 %= 128, this.addEvent(e2, t2, O.programChange | s2, [n2]);
    }
    controllerChange(e2, t2, s2, n2, i2) {
      s2 %= 16, n2 %= 128, i2 %= 128, this.addEvent(e2, t2, O.controllerChange | s2, [n2, i2]);
    }
    pitchWheel(e2, t2, s2, n2) {
      s2 %= 16, n2 %= 16384, this.addEvent(e2, t2, O.pitchWheel | s2, [n2 & 127, n2 >> 7 & 127]);
    }
    polyPressure(e2, t2, s2, n2, i2) {
      s2 %= 16, this.addEvent(e2, t2, O.polyPressure | s2, [n2 & 127, i2 & 127]);
    }
    channelPressure(e2, t2, s2, n2) {
      s2 %= 16, this.addEvent(e2, t2, O.channelPressure | s2, [n2 & 127]);
    }
    systemExclusive(e2, t2, s2) {
      this.addEvent(e2, t2, O.systemExclusive, s2);
    }
    registeredParameter(e2, t2, s2, n2, i2) {
      this.controllerChange(e2, t2, s2, N.registeredParameterMSB, n2 >> 7), this.controllerChange(e2, t2, s2, N.registeredParameterLSB, n2 & 127), this.controllerChange(e2, t2, s2, N.dataEntryMSB, i2 >> 7), this.controllerChange(e2, t2, s2, N.dataEntryLSB, i2 & 127);
    }
    nonRegisteredParameter(e2, t2, s2, n2, i2) {
      this.controllerChange(e2, t2, s2, N.nonRegisteredParameterMSB, n2 >> 7), this.controllerChange(e2, t2, s2, N.nonRegisteredParameterLSB, n2 & 127), this.controllerChange(e2, t2, s2, N.dataEntryMSB, i2 >> 7), this.controllerChange(e2, t2, s2, N.dataEntryLSB, i2 & 127);
    }
  });
  N.dataDecrement, N.dataIncrement, N.dataEntryMSB, N.dataEntryLSB, N.registeredParameterLSB, N.registeredParameterMSB, N.nonRegisteredParameterLSB, N.nonRegisteredParameterMSB, N.bankSelect, N.bankSelectLSB, N.resetAllControllers, N.monoModeOn, N.polyModeOn;
  function an(e2) {
    let t2 = 1, s2 = 1;
    for (let n2 = 1; n2 < 32; n2++) s2 *= (e2 / (2 * n2)) ** 2, t2 += s2;
    return t2;
  }
  function on(e2, t2) {
    return an(t2 * Math.sqrt(1 - e2 * e2)) / an(t2);
  }
  let ln = 16, cn = 1024, un = new Float32Array(16400);
  for (let e2 = 0; e2 <= cn; e2++) {
    let t2 = e2 * ln, s2 = 0;
    for (let n2 = 0; n2 < ln; n2++) {
      let i2 = n2 - 7 - e2 / cn, r2 = (i2 === 0 ? 1 : Math.sin(Math.PI * i2) / (Math.PI * i2)) * on(i2 / 8, 8);
      un[t2 + n2] = r2, s2 += r2;
    }
    for (let e3 = 0; e3 < ln; e3++) un[t2 + e3] /= s2;
  }
  function pn(e2) {
    return Math.round(e2 * cn) * ln;
  }
  var dn = class e2 {
    buffer;
    written = 0;
    cleared = 0;
    mask;
    constructor(t2, s2) {
      this.buffer = s2 ?? new Float32Array(e2.sizeFor(t2)), this.mask = this.buffer.length - 1;
    }
    static sizeFor(e3) {
      let t2 = 2;
      while (t2 < e3 + ln - 7 + 2) t2 *= 2;
      return t2;
    }
    get empty() {
      return this.written === this.cleared;
    }
    write(e3) {
      this.written = this.written + 1 & 1073741823, this.buffer[this.written & this.mask] = e3;
    }
    read(e3) {
      return this.buffer[this.written - e3 & this.mask];
    }
    readLinear(e3) {
      let t2 = Math.floor(e3), s2 = this.buffer[this.written - t2 & this.mask];
      return s2 + (this.buffer[this.written - t2 - 1 & this.mask] - s2) * (e3 - t2);
    }
    readSinc(e3) {
      let t2 = Math.floor(e3), s2 = e3 - t2;
      return s2 === 0 ? this.buffer[this.written - t2 & this.mask] : t2 < 7 ? this.readLagrange(e3) : this.readSincRow(t2 - 7, pn(s2));
    }
    readSincRow(e3, t2) {
      let s2 = this.written - e3, n2 = 0;
      for (let e4 = 0; e4 < ln; e4++) n2 += un[t2 + e4] * this.buffer[s2 - e4 & this.mask];
      return n2;
    }
    readLagrange(e3) {
      if (e3 <= 0) return this.buffer[this.written & this.mask];
      let t2 = Math.floor(e3);
      if (e3 - t2 === 0) return this.buffer[this.written - t2 & this.mask];
      let s2 = Math.max(0, t2 - 1), n2 = e3 - s2, i2 = this.written - s2, r2 = this.buffer[i2 & this.mask], a2 = this.buffer[i2 - 1 & this.mask], o2 = this.buffer[i2 - 2 & this.mask], l2 = this.buffer[i2 - 3 & this.mask];
      return -r2 * (n2 - 1) * (n2 - 2) * (n2 - 3) / 6 + a2 * n2 * (n2 - 2) * (n2 - 3) / 2 - o2 * n2 * (n2 - 1) * (n2 - 3) / 2 + l2 * n2 * (n2 - 1) * (n2 - 2) / 6;
    }
    clear() {
      this.buffer.fill(0), this.written = this.written + 2 & 1073741823, this.cleared = this.written;
    }
  };
  let hn = { none: 0, balance: 1, equalPower: 2 }, gn = { even: 0, longer: 1, shorter: 2 };
  function An(e2) {
    return e2 > 64 ? ((127 - e2) / 63) ** 2 : 1;
  }
  function mn(e2) {
    return e2 < 64 ? ((Math.max(1, e2) - 1) / 63) ** 2 : 1;
  }
  let fn = [0, 127];
  var yn = class {
    sampleRate;
    variation;
    parameters = new Int16Array(16);
    ranges = {};
    mixLaw = hn.none;
    dry = 0;
    wet = 1;
    insertionConnection = false;
    constructor(e2, t2, s2) {
      this.sampleRate = e2, this.variation = s2 === 2 || s2 === 3, t2.rewind();
    }
    reset() {
      this.parameters.set(this.defaults), this.clear(), this.apply();
    }
    setParameter(e2, t2) {
      if (e2 < 0 || e2 >= 16) return false;
      let [s2, n2] = this.ranges[e2] ?? fn, i2 = Math.max(s2, Math.min(n2, t2));
      return i2 !== this.parameters[e2] && (this.parameters[e2] = i2, this.apply(), true);
    }
    getSnapshot() {
      return this.parameters.slice();
    }
    process(e2, t2, s2, n2, i2, r2) {
      if (r2 !== this.insertionConnection) this.insertionConnection = r2, this.apply();
      this.render(e2, t2, s2, n2, i2);
    }
    apply() {
      let e2 = this.parameters[9], t2 = this.insertionConnection;
      this.dry = t2 ? function(e3, t3) {
        switch (e3) {
          case hn.balance:
            return An(t3);
          case hn.equalPower:
            return Math.cos(Math.PI / 2 * ((Math.max(1, t3) - 1) / 126));
          case hn.none:
            return 0;
        }
      }(this.mixLaw, e2) : 0, this.wet = t2 ? function(e3, t3) {
        switch (e3) {
          case hn.balance:
            return mn(t3);
          case hn.equalPower:
            return Math.sin(Math.PI / 2 * ((Math.max(1, t3) - 1) / 126));
          case hn.none:
            return 1;
        }
      }(this.mixLaw, e2) : 1, this.update();
    }
  }, bn = class extends yn {
    defaults = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      s2.fill(0, 0, i2), n2.fill(0, 0, i2);
    }
    clear() {
    }
    update() {
    }
  }, vn = class extends yn {
    defaults = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      for (let r2 = 0; r2 < i2; r2++) s2[r2] = e2[r2], n2[r2] = t2[r2];
    }
    clear() {
    }
    update() {
    }
  };
  function In(e2, t2) {
    return Math.tan(Math.PI * Math.min(e2, t2 * 0.49) / t2);
  }
  function Cn(e2, t2, s2) {
    let n2 = Math.tan(Math.PI * e2 / s2) * (s2 / t2);
    return Math.atan(n2) * t2 / Math.PI;
  }
  function kn(e2, t2) {
    let s2 = e2 / (2 - e2) * t2;
    return (1 - s2) / (1 + s2);
  }
  var Y = class {
    sampleRate;
    b0 = 1;
    b1 = 0;
    a1 = 0;
    x1 = 0;
    y1 = 0;
    constructor(e2) {
      this.sampleRate = e2;
    }
    setOff() {
      this.set(1, 0, 0);
    }
    setLowPass(e2, t2 = 1) {
      let s2 = In(e2, this.sampleRate), n2 = t2 * s2 / (1 + s2);
      this.set(n2, n2, (1 - s2) / (1 + s2));
    }
    setHighPass(e2, t2 = 1) {
      let s2 = In(e2, this.sampleRate), n2 = t2 / (1 + s2);
      this.set(n2, -n2, (1 - s2) / (1 + s2));
    }
    setDamp(e2, t2) {
      let s2 = 2 - Math.cos(2 * Math.PI * e2 / t2);
      this.setDampPole(s2 - Math.sqrt(s2 * s2 - 1), t2);
    }
    setDampPole(e2, t2) {
      let s2 = t2 / this.sampleRate, n2 = (1 - e2) / (1 + e2);
      this.setAnalog(n2, s2, n2 * s2);
    }
    setGain(e2) {
      this.set(e2, 0, 0);
    }
    setLowShelf(e2, t2) {
      let s2 = In(e2, this.sampleRate), n2 = 10 ** (t2 / 20);
      n2 >= 1 ? this.setAnalog(1, s2, s2 / n2) : this.setAnalog(1, s2 * n2, s2);
    }
    setHighShelf(e2, t2) {
      let s2 = In(e2, this.sampleRate), n2 = 10 ** (t2 / 20);
      n2 >= 1 ? this.setAnalog(n2, s2, s2 * n2) : this.setAnalog(n2, s2 / n2, s2);
    }
    setLowShelfPlateau(e2, t2) {
      let s2 = In(e2, this.sampleRate), n2 = 10 ** (t2 / 20);
      n2 >= 1 ? this.setAnalog(1, s2 * n2, s2) : this.setAnalog(1, s2, s2 / n2);
    }
    setHighShelfPlateau(e2, t2) {
      let s2 = In(e2, this.sampleRate), n2 = 10 ** (t2 / 20);
      n2 >= 1 ? this.setAnalog(n2, s2 / n2, s2) : this.setAnalog(n2, s2, s2 * n2);
    }
    setPoleZero(e2, t2, s2) {
      this.setAnalog(s2, In(e2, this.sampleRate), In(t2, this.sampleRate));
    }
    process(e2) {
      let t2 = this.b0 * e2 + this.b1 * this.x1 + this.a1 * this.y1;
      if (Math.abs(t2) < 1e-30) t2 = 0;
      return this.x1 = e2, this.y1 = t2, t2;
    }
    clear() {
      this.x1 = 0, this.y1 = 0;
    }
    setAnalog(e2, t2, s2) {
      this.set(e2 * (1 + t2) / (1 + s2), e2 * (t2 - 1) / (1 + s2), (1 - s2) / (1 + s2));
    }
    set(e2, t2, s2) {
      this.b0 = e2, this.b1 = t2, this.a1 = s2;
    }
  }, wn = class {
    sampleRate;
    a1 = 1;
    a2 = 0;
    a3 = 0;
    m0 = 1;
    m1 = 0;
    m2 = 0;
    s1 = 0;
    s2 = 0;
    k = 0;
    constructor(e2) {
      this.sampleRate = e2;
    }
    setOff() {
      this.m0 = 1, this.m1 = this.m2 = 0;
    }
    setAnalog(e2, t2, s2, n2, i2, r2) {
      let a2 = Math.sqrt(r2 / n2), o2 = i2 / (n2 * a2), l2 = e2 / n2, c2 = s2 / r2 - l2;
      if (o2 > this.k || c2 === 0) this.s1 *= this.k / o2;
      this.k = o2, this.setMix(a2, o2, l2, t2 / (n2 * a2) - l2 * o2, c2);
    }
    follow(e2) {
      this.a1 = e2.a1, this.a2 = e2.a2, this.a3 = e2.a3, this.m0 = e2.m0, this.m1 = e2.m1, this.m2 = e2.m2;
    }
    process(e2) {
      let { s1: t2, s2 } = this, n2 = e2 - s2, i2 = this.a1 * t2 + this.a2 * n2, r2 = s2 + this.a2 * t2 + this.a3 * n2, a2 = 2 * i2 - t2, o2 = 2 * r2 - s2;
      return this.s1 = Math.abs(a2) < 1e-30 ? 0 : a2, this.s2 = Math.abs(o2) < 1e-30 ? 0 : o2, this.m0 * e2 + this.m1 * i2 + this.m2 * r2;
    }
    clear() {
      this.s1 = 0, this.s2 = 0;
    }
    setPeaking(e2, t2, s2) {
      let n2 = 10 ** (s2 / 20);
      n2 >= 1 ? this.setPoleZero(e2, t2, e2, t2 / n2) : this.setPoleZero(e2, n2 * t2, e2, t2);
    }
    setPoleZero(e2, t2, s2, n2) {
      let i2 = this.prewarp(e2), r2 = s2 === e2 ? i2 : this.prewarp(s2);
      this.setAnalog(1, r2 / n2, r2 * r2, 1, i2 / t2, i2 * i2);
    }
    prewarp(e2) {
      return In(e2, this.sampleRate);
    }
    setMix(e2, t2, s2, n2, i2) {
      let r2 = 1 / (1 + e2 * (e2 + t2));
      this.a1 = r2, this.a2 = e2 * r2, this.a3 = e2 * e2 * r2, this.m0 = s2, this.m1 = n2, this.m2 = i2;
    }
  };
  let En = 44100, Bn = 18063, Sn = [20, 22, 25, 28, 32, 36, 40, 45, 50, 56, 63, 70, 80, 90, 100, 110, 125, 140, 160, 180, 200, 225, 250, 280, 315, 355, 400, 450, 500, 560, 630, 700, 800, 900, 1e3, 1100, 1200, 1400, 1600, 1800, 2e3, 2200, 2500, 2800, 3200, 3600, 4e3, 4500, 5e3, 5600, 6300, 7e3, 8e3, 9e3, 1e4, 11e3, 12e3, 14e3, 16e3, 18e3, 2e4];
  function _n(e2) {
    return Sn[Math.max(0, Math.min(Sn.length - 1, e2))];
  }
  function Qn(e2) {
    return Math.max(-12, Math.min(12, e2 - 64));
  }
  function xn(e2) {
    return Math.floor(e2 * Bn / 4096);
  }
  function Dn(e2) {
    return (e2 - 64) * 125 / 8192;
  }
  function Mn(e2) {
    return (e2 + 8) / 18;
  }
  function Ln(e2) {
    return (e2 / 127) ** 2;
  }
  let Tn = [[0, 0], [64, 64], [76, 88], [88, 136], [101, 240], [113, 432], [125, 816], [127, 944]], Rn = 22050 / 2 ** 19;
  function Pn(e2) {
    let t2 = Math.max(0, Math.min(127, e2));
    for (let e3 = 1; e3 < Tn.length; e3++) {
      let [s2, n2] = Tn[e3];
      if (t2 <= s2) {
        let [i2, r2] = Tn[e3 - 1];
        return (r2 + (n2 - r2) * (t2 - i2) / (s2 - i2)) * Rn;
      }
    }
    return Tn[Tn.length - 1][1] * Rn;
  }
  let On = [111, 122, 133, 144, 155, 171, 186, 202, 218, 233, 249, 265, 280, 296, 312, 328, 343, 359, 375, 390, 406, 422, 437, 453, 469, 484, 500];
  function Nn(e2) {
    let t2 = Math.max(0, Math.min(127, e2));
    return xn(t2 <= 100 ? t2 : On[t2 - 101]);
  }
  let Fn = Nn(127);
  function qn(e2) {
    return Math.floor(1024 * e2 / 127);
  }
  function Gn(e2) {
    return (e2 - 64) * 94 / 8192;
  }
  function Un(e2) {
    return 4 * (e2 >> 2);
  }
  function Kn(e2) {
    return Math.floor((5 * e2 >> 3) * 512 / 127);
  }
  function zn(e2) {
    return Math.floor((3 * e2 >> 3) * 512 / 127);
  }
  function Hn(e2) {
    return (e2 - 64) * 3 / 180;
  }
  let Jn = 2 ** -14;
  function Vn(e2) {
    let t2 = e2 / 127, s2 = t2 * t2;
    return Jn + (1 - Jn) * s2 * s2;
  }
  let jn = new Uint16Array([244, 256, 269, 282, 297, 312, 329, 346, 365, 385, 406, 429, 453, 478, 504, 533, 562, 593, 626, 661, 698, 736, 776, 818, 862, 908, 957, 1007, 1060, 1115, 1173, 1233, 1296, 1361, 1429, 1500, 1573, 1650, 1729, 1811, 1897, 1986, 2079, 2174, 2273, 2376, 2482, 2592, 2706, 2824, 2945, 3071, 3201, 3336, 3474, 3617, 3765, 3917, 4074, 4235, 4402, 4574, 4751, 4933, 5121, 5312, 5511, 5715, 5925, 6141, 6361, 6589, 6823, 7063, 7310, 7561, 7821, 8088, 8361, 8642, 8929, 9222, 9524, 9833, 10150, 10475, 10806, 11146, 11494, 11851, 12217, 12588, 12970, 13360, 13761, 14169, 14587, 15011, 15447, 15893, 16349, 16814, 17287, 17772, 18267, 18773, 19290, 19814, 20352, 20900, 21460, 22031, 22613, 23204, 23810, 24426, 25057, 25698, 26348, 27014, 27693, 28385, 29089, 29803, 30534, 31278, 32036, 32767]);
  function Yn(e2) {
    let t2 = Math.max(0, Math.min(127, e2)), s2 = Math.min(126, Math.floor(t2));
    return (jn[s2] + (jn[s2 + 1] - jn[s2]) * (t2 - s2)) / 32768;
  }
  function Wn(e2) {
    return xn(Math.round(1 + e2 * 1999 / 127));
  }
  function $n(e2) {
    return xn(Math.round(1 + e2 * 3999 / 127));
  }
  let Zn = [4e3, 5e3, 6300, 7e3, 8e3, 9e3, 1e4, 11e3, 16e3, 2e4];
  function Xn(e2, t2) {
    return Cn(Zn[Math.max(1, Math.min(10, e2)) - 1], t2, En);
  }
  let ei = [0.099, 0.103, 0.205, 0.307, 0.407, 0.498, 0.61, 0.689, 0.81, 0.915, 0.992, 1.12, 1.214, 1.317, 1.427, 1.486, 1.612, 1.678, 1.82, 1.895, 1.973, 2.14, 2.228, 2.32, 2.416, 2.515, 2.619, 2.728, 2.84, 2.957, 2.957, 3.08, 3.207, 3.339, 3.477, 3.477, 3.621, 3.771, 3.771, 3.926, 4.088, 4.088, 4.257, 4.257, 4.432, 4.432, 4.616, 4.807, 4.807, 5.004, 5.004, 5.426, 6.126, 6.642, 6.917, 7.499, 8.13, 8.463, 9.181, 9.557, 9.951, 11.236, 12.182, 13.204, 14.315, 14.911, 16.163, 16.826, 18.247, 18.996], ti = 24.707, si = 0.973, ni = [1, 17, 10, 7, 5, 8, 7, 7, 5, 5, 7, 6, 5, 5, 4, 6, 5, 6, 5, 5, 6, 5, 5, 5, 5, 5, 5, 5, 5, 4, 6, 5, 5, 5, 4, 5, 5, 4, 5, 5, 4, 4, 3, 3, 2, 3, 2, 1, 1, 2, 7, 6, 5, 5, 5, 5, 3, 3, 2, 4, 7, 6, 5, 5, 4, 3, 3, 2, 1, 0], ii = [0, -1, -17, -10, -7, -12, -10, -8, -7, -7, -9, -8, -7, -7, -6, -7, -7, -6, -6, -6, -7, -7, -7, -6, -6, -7, -7, -6, -6, -6, -6, -6, -6, -6, -6, -6, -6, -6, -6, -6, -7, -6, -6, -5, -6, -6, -6, -6, -4, -3, -1, -3, -5, -7, -6, -8, -7, -6, -5, -4, -4, -5, -6, -7, -6, -7, -7, -6, -2, -1];
  function ri(e2) {
    return ei[Math.max(0, Math.min(69, e2))];
  }
  function ai(e2, t2) {
    let s2 = Math.max(0, Math.min(69, e2)), n2 = t2 === gn.longer ? ni[s2] : t2 === gn.shorter ? ii[s2] : 0;
    return ei[s2] * si * Math.exp(n2 / ti);
  }
  let oi = [0, 2, 4, 7, 10, 15, 20, 30, 40, 80, 127], li = oi.map((e2) => e2 + 1), ci = [145, 232, 290, 377, 436, 523, 581, 668, 755, 813, 901, 959, 1046, 1133, 1191, 1279, 1337, 1424, 1511, 1569, 1656, 1715, 1802, 1889, 1947, 2034, 2094, 2180, 2267, 2325, 2412, 2500, 2558, 2645, 2732, 2790, 2877, 2965, 3023, 3110, 3197, 3255, 3343, 3430, 3517, 3575, 3662, 3750, 3808, 3895, 3982, 4069, 4127, 4215, 4302, 4389, 4476, 4534, 4622, 4709, 4797, 4883, 4970, 5029, 5116, 5203, 5290, 5377, 5465, 5552, 5639, 5726, 5813, 5872, 5959, 6046, 6133, 6220, 6308, 6395, 6511, 6598, 6686, 6773, 6860, 6947, 7034, 7122, 7238, 7325, 7412, 7500, 7587, 7703, 7790, 7877, 7994, 8081, 8168, 8284, 8374, 8488, 8575, 8691, 8779, 8895, 9011, 9098, 9215, 9331, 9418, 9534, 9651, 9767, 9883, 9970, 10087, 10203, 10319, 10436, 10581, 10697, 10814, 10930, 11046, 11191, 11308, 11453, 11569, 11715, 11831, 11976, 12093, 12238, 12383];
  function ui(e2) {
    let t2 = Math.max(0, Math.min(ci.length - 1, e2));
    return Math.floor(ci[t2] * Bn / 40960);
  }
  function pi(e2) {
    let t2 = Math.max(0, Math.min(ci.length - 1, e2));
    return Math.floor(Math.floor(ci[t2] / 2) * Bn / 40960);
  }
  let di = [1, 3, 4, 6, 7, 9, 10, 12, 14, 15, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 32, 34, 35, 37, 39, 40, 42, 43, 45, 46, 48, 50, 51, 53, 54, 56, 57, 59, 61, 62, 64, 65, 67, 68, 70];
  function hi(e2, t2) {
    let s2 = di[Math.max(0, Math.min(44, t2))];
    return Math.trunc(e2 * s2 / 10);
  }
  let gi = [-40, -30, -20, -12, -6, 0, 10, 20, 32, 45, 60];
  function Ai(e2) {
    return 0.5 * 10 ** (-3.1622 * Math.exp(-e2 / ti));
  }
  let mi = 704 / 32767, fi = 10;
  function yi(e2) {
    let t2 = mi + 0.9785149693288979 * e2 / 127;
    return t2 * t2;
  }
  function bi(e2) {
    return yi(Math.max(e2, fi)) / yi(e2);
  }
  function vi(e2) {
    return (255 - e2) / 128;
  }
  function Ii(e2, t2) {
    let s2 = { [e2]: [4, 40], [e2 + 1]: [52, 76], [e2 + 2]: [28, 58], [e2 + 3]: [52, 76] };
    if (t2 !== void 0) s2[t2] = [14, 54], s2[t2 + 1] = [52, 76], s2[t2 + 2] = [10, 120];
    return s2;
  }
  var Ci = class {
    lowLeft;
    highLeft;
    lowRight;
    highRight;
    midLeft;
    midRight;
    shelves;
    mid;
    constructor(e2, t2, s2) {
      this.shelves = t2, this.mid = s2 ?? -1, this.lowLeft = new Y(e2), this.highLeft = new Y(e2), this.lowRight = new Y(e2), this.highRight = new Y(e2), this.midLeft = s2 === void 0 ? null : new wn(e2), this.midRight = s2 === void 0 ? null : new wn(e2);
    }
    set(e2) {
      let t2 = this.shelves, s2 = _n(e2[t2]), n2 = Qn(e2[t2 + 1]), i2 = _n(e2[t2 + 2]), r2 = Qn(e2[t2 + 3]);
      this.lowLeft.setLowShelfPlateau(s2, n2), this.lowRight.setLowShelfPlateau(s2, n2), this.highLeft.setHighShelfPlateau(i2, r2), this.highRight.setHighShelfPlateau(i2, r2);
      let { midLeft: a2, midRight: o2, mid: l2 } = this;
      if (a2 === null || o2 === null) return;
      let c2 = Qn(e2[l2 + 1]);
      if (c2 === 0) {
        a2.setOff(), o2.setOff();
        return;
      }
      let u2 = _n(e2[l2]), p2 = e2[l2 + 2] / 10;
      a2.setPeaking(u2, p2, c2), o2.setPeaking(u2, p2, c2);
    }
    processLeft(e2) {
      let t2 = this.midLeft, s2 = t2 === null ? e2 : t2.process(e2);
      return this.highLeft.process(this.lowLeft.process(s2));
    }
    processRight(e2) {
      let t2 = this.midRight, s2 = t2 === null ? e2 : t2.process(e2);
      return this.highRight.process(this.lowRight.process(s2));
    }
    clear() {
      this.lowLeft.clear(), this.highLeft.clear(), this.lowRight.clear(), this.highRight.clear(), this.midLeft?.clear(), this.midRight?.clear();
    }
  }, ki = class extends yn {
    defaults = [28, 70, 46, 70, 0, 0, 0, 0, 0, 127, 34, 64, 10, 0, 0, 0];
    ranges = Ii(0);
    eq;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.eq = new Ci(e2, 0), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let r2 = this.eq;
      for (let a2 = 0; a2 < i2; a2++) s2[a2] = r2.processLeft(e2[a2]), n2[a2] = r2.processRight(t2[a2]);
    }
    clear() {
      this.eq.clear();
    }
    update() {
      this.eq.set(this.parameters);
    }
  }, wi = class {
    low1;
    low2;
    mid;
    high1;
    high2;
    constructor(e2) {
      this.low1 = new Y(e2), this.low2 = new Y(e2), this.mid = new wn(e2), this.high1 = new Y(e2), this.high2 = new Y(e2);
    }
    set(e2) {
      let t2 = _n(e2[5]), s2 = Qn(e2[0]) / 2, n2 = _n(e2[6]), i2 = Qn(e2[4]) / 2;
      this.low1.setLowShelfPlateau(t2, s2), this.low2.setLowShelfPlateau(t2, s2), this.mid.setPeaking(_n(e2[1]), e2[3] / 10, Qn(e2[2])), this.high1.setHighShelfPlateau(n2, i2), this.high2.setHighShelfPlateau(n2, i2);
    }
    process(e2) {
      let t2 = this.low2.process(this.low1.process(e2));
      return this.high2.process(this.high1.process(this.mid.process(t2)));
    }
    clear() {
      this.low1.clear(), this.low2.clear(), this.mid.clear(), this.high1.clear(), this.high2.clear();
    }
  }, Ei = class extends yn {
    defaults = [70, 34, 60, 10, 70, 28, 46, 0, 0, 127, 0, 0, 0, 0, 0, 0];
    ranges = { 0: [52, 76], 1: [14, 54], 2: [52, 76], 3: [10, 120], 4: [52, 76], 5: [8, 40], 6: [28, 58], 14: [0, 1] };
    left;
    right;
    stereo = false;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.left = new wi(e2), this.right = new wi(e2), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      if (this.stereo) {
        for (let r2 = 0; r2 < i2; r2++) s2[r2] = this.left.process(e2[r2]), n2[r2] = this.right.process(t2[r2]);
        return;
      }
      for (let r2 = 0; r2 < i2; r2++) {
        let i3 = this.left.process(0.5 * (e2[r2] + t2[r2]));
        s2[r2] = i3, n2[r2] = i3;
      }
    }
    clear() {
      this.left.clear(), this.right.clear();
    }
    update() {
      let e2 = this.parameters, t2 = e2[14] === 1;
      if (t2 && !this.stereo) this.right.clear();
      this.stereo = t2, this.left.set(e2), this.right.set(e2);
    }
  }, Bi = class {
    near;
    whole = true;
    at = 0;
    row = -1;
    eta = 0;
    delay = 0;
    state = 0;
    next = -1;
    constructor(e2 = false) {
      this.near = e2 ? new Si() : null;
    }
    set(e2) {
      this.next = -1, this.row = -1;
      let t2 = Math.floor(e2);
      this.whole = t2 === e2;
      if (this.whole) this.at = t2;
      else if (this.near) t2 >= 7 ? (this.at = t2 - 7, this.row = pn(e2 - t2)) : this.near.set(e2);
      else if (e2 < 0.25) this.whole = true, this.at = 0;
      else {
        this.delay = Math.max(0.5, e2), this.at = Math.floor(this.delay - 0.5);
        let t3 = this.delay - this.at;
        this.eta = (1 - t3) / (1 + t3);
      }
    }
    read(e2) {
      return this.whole ? e2.read(this.at) : this.row >= 0 ? e2.readSincRow(this.at, this.row) : this.readOther(e2);
    }
    readOther(e2) {
      if (this.near) return this.near.read(e2);
      if (e2.written !== this.next) this.state = e2.readLinear(this.delay + 1);
      this.next = e2.written + 1 & 1073741823;
      let t2 = e2.read(this.at + 1) + this.eta * (e2.read(this.at) - this.state);
      return this.state = Math.abs(t2) < 1e-30 ? 0 : t2, t2;
    }
  }, Si = class {
    first = 0;
    points = 0;
    weights = new Float64Array(8);
    set(e2) {
      let t2 = Math.floor(e2);
      t2 >= 3 ? (this.first = t2 - 3, this.points = 8) : t2 >= 1 ? (this.first = t2 - 1, this.points = 4) : (this.first = 0, this.points = 3);
      let s2 = Math.max(0, e2 - this.first);
      for (let e3 = 0; e3 < this.points; e3++) {
        let t3 = 1;
        for (let n2 = 0; n2 < this.points; n2++) if (n2 !== e3) t3 *= (s2 - n2) / (e3 - n2);
        this.weights[e3] = t3;
      }
    }
    read(e2) {
      let { first: t2, points: s2, weights: n2 } = this, i2 = 0;
      for (let r2 = 0; r2 < s2; r2++) i2 += n2[r2] * e2.read(t2 + r2);
      return i2;
    }
  }, _i = class {
    step;
    offset;
    base = 0;
    depth = 0;
    depth2 = 0;
    still = false;
    at = NaN;
    first;
    second;
    constructor(e2, t2, s2 = false) {
      this.step = e2, this.offset = t2, this.first = new Bi(s2), this.second = new Bi(s2);
    }
    set(e2, t2 = 0, s2 = 0) {
      this.base = e2, this.depth = t2, this.depth2 = s2, this.still = t2 === 0 && s2 === 0 && Number.isInteger(e2);
      if (this.still && e2 !== this.at) this.move(e2);
    }
    read(e2, t2 = 0, s2 = 0) {
      if (this.still) return this.first.read(e2);
      let n2 = this.base + this.depth * t2 + this.depth2 * s2, i2 = Math.floor(n2);
      if (i2 !== this.at) this.move(i2);
      let r2 = this.first.read(e2), a2 = n2 - i2;
      return a2 === 0 ? r2 : r2 + a2 * (this.second.read(e2) - r2);
    }
    move(e2) {
      let { at: t2, first: s2, second: n2 } = this;
      this.at = e2;
      let i2 = Math.max(0, e2 * this.step - this.offset), r2 = Math.max(0, (e2 + 1) * this.step - this.offset);
      e2 === t2 + 1 ? (this.first = n2, this.second = s2, s2.set(r2)) : e2 === t2 - 1 ? (this.first = n2, this.second = s2, n2.set(i2)) : (s2.set(i2), n2.set(r2));
    }
  }, Qi = class {
    line;
    current;
    previous;
    changing = false;
    waiting = false;
    seen = 0;
    gain = 1;
    step;
    constructor(e2, t2, s2, n2) {
      this.line = e2, this.step = 1 / (0.01 * t2), this.current = s2, this.previous = n2;
    }
    change() {
      if (this.line.empty) this.applyNow();
      else {
        if (!this.changing) this.seen = this.line.written;
        this.waiting = true, this.changing = true;
      }
    }
    applyNow() {
      this.waiting = false, this.changing = false, this.gain = 1, this.apply(this.current);
    }
    fade() {
      let { written: e2 } = this.line, t2 = e2 - this.seen & 1073741823;
      this.seen = e2;
      if (t2 > 1) return this.applyNow(), 1;
      if (this.gain === 1) {
        if (!this.waiting) return this.changing = false, 1;
        this.waiting = false;
        let e3 = this.previous;
        this.previous = this.current, this.current = e3, this.apply(e3), this.gain = 0;
      }
      let { gain: s2 } = this;
      return this.gain = Math.min(1, s2 + this.step), s2;
    }
  }, xi = class extends Qi {
    delay = 0;
    constructor(e2, t2, s2 = false) {
      super(e2, t2, new Bi(s2), new Bi(s2));
    }
    set(e2) {
      if (e2 === this.delay && !this.line.empty) return;
      this.delay = e2, this.change();
    }
    read() {
      return this.changing ? this.mix() : this.current.read(this.line);
    }
    apply(e2) {
      e2.set(this.delay);
    }
    mix() {
      let { line: e2 } = this, t2 = this.fade(), s2 = this.current.read(e2);
      if (t2 === 1) return s2;
      let n2 = this.previous.read(e2);
      return n2 + t2 * (s2 - n2);
    }
  }, Di = class extends Qi {
    base = 0;
    depth = 0;
    depth2 = 0;
    constructor(e2, t2, s2, n2, i2 = false) {
      let r2 = t2 / s2;
      super(e2, t2, new _i(r2, n2, i2), new _i(r2, n2, i2));
    }
    set(e2, t2 = 0, s2 = 0) {
      if (e2 === this.base && t2 === this.depth && s2 === this.depth2 && !this.line.empty) return;
      this.store(e2, t2, s2), this.change();
    }
    jump(e2, t2 = 0) {
      this.store(e2, t2, 0), this.applyNow();
    }
    read(e2 = 0, t2 = 0) {
      return this.changing ? this.mix(e2, t2) : this.current.read(this.line, e2, t2);
    }
    apply(e2) {
      e2.set(this.base, this.depth, this.depth2);
    }
    store(e2, t2, s2) {
      this.base = e2, this.depth = t2, this.depth2 = s2;
    }
    mix(e2, t2) {
      let { line: s2 } = this, n2 = this.fade(), i2 = this.current.read(s2, e2, t2);
      if (n2 === 1) return i2;
      let r2 = this.previous.read(s2, e2, t2);
      return r2 + n2 * (i2 - r2);
    }
  }, Mi = class {
    output;
    later;
    line;
    step;
    taps;
    laterReads;
    laterTaps;
    count;
    laterOn = true;
    constructor(e2, t2, s2, n2, i2 = {}) {
      let { later: r2 = [], bandLimited: a2 = [] } = i2, o2 = e2 / En;
      this.step = o2, this.line = t2.line(Math.ceil((n2 + (r2.length > 0 ? 1 : 0)) * o2) + 2);
      let l2 = (t3) => new xi(this.line, e2, "boolean" == typeof a2 ? a2 : a2.includes(t3));
      this.taps = Array.from({ length: s2 }, (e3, t3) => l2(t3)), this.laterReads = r2.map((e3) => l2(e3)), this.laterTaps = r2, this.count = s2, this.output = new Float64Array(s2), this.later = new Float64Array(r2.length);
    }
    setTap(e2, t2) {
      let s2 = Math.max(1, t2) * this.step - 1;
      this.taps[e2].set(s2);
      let { laterTaps: n2 } = this;
      for (let t3 = 0; t3 < n2.length; t3++) if (n2[t3] === e2) this.laterReads[t3].set(s2 + this.step);
    }
    setReadCount(e2) {
      this.count = e2;
    }
    setLaterReads(e2) {
      this.laterOn = e2;
    }
    read() {
      let { taps: e2, output: t2, count: s2 } = this;
      for (let n3 = 0; n3 < s2; n3++) t2[n3] = e2[n3].read();
      if (!this.laterOn) return;
      let { later: n2, laterReads: i2 } = this;
      for (let e3 = 0; e3 < n2.length; e3++) n2[e3] = i2[e3].read();
    }
    write(e2) {
      this.line.write(e2);
    }
    clear() {
      this.line.clear(), this.output.fill(0), this.later.fill(0);
    }
  };
  let Li = xn(14860), Ti = xn(7430), Ri = { 9: [1, 127], ...Ii(12) };
  function Pi(...e2) {
    return { later: e2, bandLimited: e2 };
  }
  var Oi = class extends yn {
    mixLaw = hn.balance;
    eq;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.eq = new Ci(e2, 12);
    }
    clear() {
      this.eq.clear();
    }
    update() {
      this.eq.set(this.parameters);
    }
  }, Ni = class extends Oi {
    defaults = [3333, 1667, 5e3, 5e3, 74, 100, 10, 0, 0, 32, 0, 60, 28, 64, 46, 64];
    ranges = { 0: [1, 14860], 1: [1, 14860], 2: [1, 14860], 3: [1, 14860], 4: [1, 127], 6: [1, 10], ...Ri };
    line;
    feedback = 0;
    centerLevel = 0;
    damp = 1;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.line = new Mi(e2, t2, 4, Li, Pi(3)), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, line: a2, dry: o2, wet: l2, damp: c2, feedback: u2, centerLevel: p2 } = this, { output: d2, later: h2 } = a2;
      for (let g2 = 0; g2 < i2; g2++) {
        let i3 = r2.processLeft(e2[g2]), A2 = r2.processRight(t2[g2]);
        a2.read();
        let m2 = d2[2] * p2, f2 = c2 * d2[3] + (1 - c2) * h2[0];
        a2.write(0.5 * (i3 + A2) + u2 * f2), s2[g2] = i3 * o2 + (d2[0] + m2) * l2, n2[g2] = A2 * o2 + (d2[1] + m2) * l2;
      }
    }
    clear() {
      super.clear(), this.line.clear();
    }
    update() {
      super.update();
      let e2 = this.parameters;
      for (let t2 = 0; t2 < 4; t2++) this.line.setTap(t2, xn(e2[t2]));
      this.feedback = Dn(e2[4]), this.centerLevel = Ln(e2[5]), this.damp = Mn(e2[6]), this.line.setLaterReads(this.damp !== 1);
    }
  }, Fi = class extends Oi {
    defaults = [2500, 3750, 3752, 3750, 87, 10, 0, 0, 0, 32, 0, 60, 28, 64, 46, 64];
    ranges = { 0: [1, 14860], 1: [1, 14860], 2: [1, 14860], 3: [1, 14860], 4: [1, 127], 5: [1, 10], ...Ri };
    line;
    feedback = 0;
    damp = 1;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.line = new Mi(e2, t2, 4, Li, Pi(2, 3)), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, line: a2, dry: o2, wet: l2, damp: c2 } = this, { output: u2, later: p2 } = a2, d2 = this.feedback / 2;
      for (let h2 = 0; h2 < i2; h2++) {
        let i3 = r2.processLeft(e2[h2]), g2 = r2.processRight(t2[h2]);
        a2.read();
        let A2 = c2 * (u2[2] + u2[3]) + (1 - c2) * (p2[0] + p2[1]);
        a2.write(0.5 * (i3 + g2) + d2 * A2), s2[h2] = i3 * o2 + u2[0] * l2, n2[h2] = g2 * o2 + u2[1] * l2;
      }
    }
    clear() {
      super.clear(), this.line.clear();
    }
    update() {
      super.update();
      let e2 = this.parameters;
      for (let t2 = 0; t2 < 4; t2++) this.line.setTap(t2, xn(e2[t2]));
      this.feedback = Dn(e2[4]), this.damp = Mn(e2[5]), this.line.setLaterReads(this.damp !== 1);
    }
  }, qi = class extends Oi {
    defaults = [1700, 80, 1780, 80, 10, 1700, 1780, 0, 0, 40, 0, 60, 28, 64, 46, 64];
    ranges = { 0: [1, 7430], 1: [1, 127], 2: [1, 7430], 3: [1, 127], 4: [1, 10], 5: [1, 7430], 6: [1, 7430], ...Ri };
    left;
    right;
    feedbackLeft = 0;
    feedbackRight = 0;
    delay2Level = 0;
    damp = 1;
    constructor(e2, t2, s2) {
      super(e2, t2, s2);
      let n2 = () => new Mi(e2, t2, 2, Ti, Pi(0));
      this.left = n2(), this.right = n2(), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, left: a2, right: o2, dry: l2, wet: c2, damp: u2, delay2Level: p2 } = this, d2 = a2.output, h2 = o2.output;
      for (let g2 = 0; g2 < i2; g2++) {
        let i3 = r2.processLeft(e2[g2]), A2 = r2.processRight(t2[g2]);
        a2.read(), o2.read();
        let m2 = u2 * d2[0] + (1 - u2) * a2.later[0], f2 = u2 * h2[0] + (1 - u2) * o2.later[0];
        a2.write(i3 + this.feedbackLeft * m2), o2.write(A2 + this.feedbackRight * f2), s2[g2] = i3 * l2 + (d2[0] + d2[1] * p2) * c2, n2[g2] = A2 * l2 + (h2[0] + h2[1] * p2) * c2;
      }
    }
    clear() {
      super.clear(), this.left.clear(), this.right.clear();
    }
    update() {
      super.update();
      let e2 = this.parameters;
      this.left.setTap(0, xn(e2[0])), this.left.setTap(1, xn(e2[5])), this.right.setTap(0, xn(e2[2])), this.right.setTap(1, xn(e2[6])), this.feedbackLeft = Dn(e2[1]), this.feedbackRight = Dn(e2[3]), this.damp = Mn(e2[4]), this.left.setLaterReads(this.damp !== 1), this.right.setLaterReads(this.damp !== 1), this.delay2Level = Ln(e2[7]);
      let t2 = this.delay2Level === 0 ? 1 : 2;
      this.left.setReadCount(t2), this.right.setReadCount(t2);
    }
  }, Gi = class extends Oi {
    defaults = [1700, 1750, 111, 1, 10, 0, 0, 0, 0, 32, 0, 60, 28, 64, 46, 64];
    ranges = { 0: [1, 7430], 1: [1, 7430], 2: [1, 127], 3: [0, 2], 4: [1, 10], ...Ri };
    toRight;
    toLeft;
    feedback = 0;
    inputSelect = 0;
    damp = 1;
    constructor(e2, t2, s2) {
      super(e2, t2, s2);
      let n2 = () => new Mi(e2, t2, 1, Ti, Pi(0));
      this.toRight = n2(), this.toLeft = n2(), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, toRight: a2, toLeft: o2, dry: l2, wet: c2, damp: u2, feedback: p2 } = this, { inputSelect: d2 } = this;
      for (let h2 = 0; h2 < i2; h2++) {
        let i3 = r2.processLeft(e2[h2]), g2 = r2.processRight(t2[h2]);
        a2.read(), o2.read();
        let A2 = a2.output[0], m2 = o2.output[0], f2 = 0.5 * (i3 + g2), y2 = d2 === 0 ? f2 : d2 === 2 ? i3 : 0, b2 = d2 === 1 ? f2 : d2 === 2 ? g2 : 0, v2 = u2 * m2 + (1 - u2) * o2.later[0], I2 = u2 * A2 + (1 - u2) * a2.later[0];
        a2.write(y2 + p2 * v2), o2.write(b2 + p2 * I2), s2[h2] = i3 * l2 + m2 * c2, n2[h2] = g2 * l2 + A2 * c2;
      }
    }
    clear() {
      super.clear(), this.toRight.clear(), this.toLeft.clear();
    }
    update() {
      super.update();
      let e2 = this.parameters;
      this.toRight.setTap(0, xn(e2[0])), this.toLeft.setTap(0, xn(e2[1])), this.feedback = Dn(e2[2]), this.inputSelect = e2[3], this.damp = Mn(e2[4]), this.toRight.setLaterReads(this.damp !== 1), this.toLeft.setLaterReads(this.damp !== 1);
    }
  }, Ui = class {
    first = 0;
    second = 0;
    taps = new Float64Array(31);
    input = new Float64Array(31);
    doubled = new Float64Array(31);
    constructor() {
      for (let e2 = 0; e2 < 31; e2++) {
        let t2 = (e2 - 15) / 2, s2 = t2 === 0 ? 1 : Math.sin(Math.PI * t2) / (Math.PI * t2);
        this.taps[e2] = 0.5 * s2 * on((e2 - 15) / 15, 8);
      }
    }
    up(e2) {
      let t2 = this.input;
      t2.copyWithin(1, 0), t2[0] = e2;
      let s2 = 0, n2 = 0;
      for (let e3 = 0; e3 < 31; e3 += 2) s2 += this.taps[e3] * t2[e3 >> 1];
      for (let e3 = 1; e3 < 31; e3 += 2) n2 += this.taps[e3] * t2[e3 >> 1];
      this.first = 2 * s2, this.second = 2 * n2;
    }
    down(e2, t2) {
      let s2 = this.doubled;
      s2.copyWithin(2, 0), s2[1] = e2, s2[0] = t2;
      let n2 = 0;
      for (let e3 = 0; e3 < 31; e3++) n2 += this.taps[e3] * s2[e3];
      return n2;
    }
    clear() {
      this.input.fill(0), this.doubled.fill(0);
    }
  }, Ki = class {
    latency;
    gain = 1;
    x1 = 1;
    x2 = 1;
    x3 = 1;
    x4 = 1;
    oversampler;
    constructor(e2) {
      this.oversampler = e2 < 44100 ? new Ui() : null, this.latency = this.oversampler ? 14.5 : 0;
    }
    set(e2, t2) {
      this.x1 = t2, this.x2 = t2 * t2, this.x3 = this.x2 * t2, this.x4 = this.x3 * t2, this.gain = e2 / ((1 + this.x1 + this.x2 + this.x3 + this.x4) / 5);
    }
    process(e2) {
      let t2 = this.gain * e2, s2 = this.oversampler;
      return s2 ? (s2.up(t2), s2.down(this.shape(s2.first), this.shape(s2.second))) : this.shape(t2);
    }
    clear() {
      this.oversampler?.clear();
    }
    shape(e2) {
      return 0.2 * (Math.max(-1, Math.min(1, e2)) + Math.max(-1, Math.min(1, e2 * this.x1)) + Math.max(-1, Math.min(1, e2 * this.x2)) + Math.max(-1, Math.min(1, e2 * this.x3)) + Math.max(-1, Math.min(1, e2 * this.x4)));
    }
  }, zi = class {
    shelf;
    mid;
    detector = 0;
    left = 0;
    right = 0;
    highPass;
    lowPass;
    stack;
    outputFilter;
    delayLeft;
    delayRight;
    dryLeft = new Bi(true);
    dryRight = new Bi(true);
    constructor(e2) {
      this.highPass = new Y(e2), this.lowPass = new Y(e2), this.stack = new Ki(e2), this.outputFilter = new wn(e2), this.shelf = new Y(e2), this.mid = new wn(e2);
      let t2 = this.stack.latency;
      this.delayLeft = t2 > 0 ? new dn(Math.ceil(t2) + 8) : null, this.delayRight = t2 > 0 ? new dn(Math.ceil(t2) + 8) : null, this.dryLeft.set(t2), this.dryRight.set(t2);
    }
    setDrive(e2, t2) {
      this.stack.set(e2, t2);
    }
    setVoicing(e2, t2) {
      e2.inputHighPass > 0 ? this.highPass.setHighPass(e2.inputHighPass) : this.highPass.setOff(), e2.inputLowPass > 0 ? this.lowPass.setLowPass(e2.inputLowPass) : this.lowPass.setOff();
      let s2 = this.outputFilter.prewarp(t2);
      this.outputFilter.setAnalog(0, 0, e2.outputGain * s2 * s2, 1, s2 / e2.outputQ, s2 * s2);
    }
    process(e2, t2) {
      let s2 = this.highPass.process(0.5 * (e2 + t2));
      this.detector = s2;
      let n2 = this.mid.process(this.shelf.process(this.outputFilter.process(this.stack.process(this.lowPass.process(s2))))), { delayLeft: i2, delayRight: r2 } = this;
      return i2 && r2 ? (i2.write(e2), r2.write(t2), this.left = this.dryLeft.read(i2), this.right = this.dryRight.read(r2)) : (this.left = e2, this.right = t2), n2;
    }
    clear() {
      this.highPass.clear(), this.lowPass.clear(), this.stack.clear(), this.outputFilter.clear(), this.shelf.clear(), this.mid.clear(), this.delayLeft?.clear(), this.delayRight?.clear(), this.detector = 0, this.left = 0, this.right = 0;
    }
  }, Hi = class {
    holdLength;
    release;
    attack;
    envelope = 0;
    hold = 0;
    gain = 0;
    constructor(e2) {
      this.holdLength = Math.round(0.032 * e2), this.release = 1 - 10 ** (-5.05 / e2), this.attack = 1 - Math.exp(-1 / (1e-3 * e2));
    }
    process(e2) {
      let t2 = Math.abs(e2);
      if (t2 >= this.envelope) this.envelope = t2, this.hold = this.holdLength;
      else if (this.hold > 0) this.hold--;
      else {
        this.envelope += (t2 - this.envelope) * this.release;
        if (this.envelope < 1e-30) this.envelope = 0;
      }
      let s2 = Math.max(0, Math.min(1, (this.envelope - 6095368972401694e-19) / 6936298812121293e-19));
      return this.gain = s2 > this.gain ? this.gain + (s2 - this.gain) * this.attack : s2, this.gain;
    }
    clear() {
      this.envelope = 0, this.hold = 0, this.gain = 0;
    }
  }, Ji = class extends yn {
    mixLaw = hn.equalPower;
    section;
    gate;
    gated;
    output = 0;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.section = new zi(e2), this.gate = new Hi(e2), this.gated = s2 === 3;
    }
    render(e2, t2, s2, n2, i2) {
      let { section: r2, gate: a2, dry: o2, output: l2, gated: c2 } = this;
      for (let u2 = 0; u2 < i2; u2++) {
        let i3 = r2.process(e2[u2], t2[u2]), p2 = (c2 ? a2.process(2 * r2.detector) : 1) * l2 * i3;
        s2[u2] = r2.left * o2 + p2, n2[u2] = r2.right * o2 + p2;
      }
    }
    clear() {
      this.section.clear(), this.gate.clear();
    }
    updateDrive(e2, t2, s2, n2, i2) {
      this.section.setDrive(4068 * yi(e2), vi(s2)), this.section.setVoicing(i2, _n(n2)), this.output = 0.0663 * Ln(t2) * bi(e2) * this.wet;
    }
  };
  let Vi = { 1: [4, 40], 2: [52, 76], 3: [34, 60], 6: [14, 54], 7: [52, 76], 8: [10, 120], 9: [1, 127] }, ji = { inputHighPass: 20, inputLowPass: 1e4, outputQ: 0.7, outputGain: 1 };
  var Yi = class extends Ji {
    ranges = Vi;
    update() {
      let e2 = this.parameters;
      this.updateDrive(e2[0], e2[4], e2[10], e2[3], this.voicing), this.section.shelf.setLowShelfPlateau(_n(e2[1]), Qn(e2[2])), this.section.mid.setPeaking(_n(e2[6]), e2[8] / 10, Qn(e2[7]));
    }
  }, Wi = class extends Yi {
    defaults = [40, 20, 72, 53, 48, 0, 43, 74, 10, 127, 120, 0, 0, 0, 0, 0];
    voicing = ji;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.reset();
    }
  }, $i = class extends Yi {
    defaults = [29, 24, 68, 45, 55, 0, 41, 72, 10, 127, 104, 0, 0, 0, 0, 0];
    voicing = { inputHighPass: 50, inputLowPass: 3200, outputQ: 0.7, outputGain: 1 };
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.reset();
    }
  };
  let Zi = [{ inputHighPass: 0, inputLowPass: 0, outputQ: 0.7, outputGain: 1, cabinet(e2, t2) {
    e2.setOff(), t2.setOff();
  } }, { inputHighPass: 355, inputLowPass: 5e3, outputQ: 1.5, outputGain: 10 ** -0.4, cabinet(e2, t2) {
    e2.setLowShelfPlateau(355, 12);
    let s2 = t2.prewarp(1600), n2 = 10 ** 0.3;
    t2.setAnalog(n2 * n2, 2 * n2 * s2, s2 * s2, 1, 2 * s2, s2 * s2);
  } }, { inputHighPass: 280, inputLowPass: 7e3, outputQ: 1.5, outputGain: 1, cabinet(e2, t2) {
    e2.setLowShelfPlateau(400, 5), t2.setPeaking(1e3, 1.9, -6);
  } }, { inputHighPass: 400, inputLowPass: 2200, outputQ: 0.7, outputGain: 1, cabinet(e2, t2) {
    e2.setLowShelfPlateau(110, 12), t2.setPeaking(2800, 2, 12);
  } }];
  var Xi = class extends Ji {
    defaults = [39, 1, 48, 55, 0, 0, 0, 0, 0, 127, 112, 0, 0, 0, 0, 0];
    ranges = { 1: [0, 3], 2: [34, 60], 9: [1, 127] };
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.reset();
    }
    update() {
      let e2 = this.parameters, t2 = Zi[e2[1]];
      this.updateDrive(e2[0], e2[3], e2[10], e2[2], t2), t2.cabinet(this.section.shelf, this.section.mid);
    }
  }, er = class {
    a;
    state = 0;
    constructor(e2) {
      this.a = kn(1, En / e2);
    }
    process(e2) {
      let t2 = this.state - this.a * e2, s2 = e2 + this.a * t2;
      return this.state = Math.abs(s2) < 1e-30 ? 0 : s2, t2;
    }
    clear() {
      this.state = 0;
    }
  }, sr = class {
    taps;
    stages = 0;
    maxStages;
    lagsBefore;
    lagsAfter;
    scale;
    lag;
    swept = 0;
    states;
    feedback = 0;
    constructor(e2, t2, s2, n2) {
      this.scale = En / e2, this.lag = kn(1, this.scale), this.maxStages = t2, this.lagsBefore = s2, this.lagsAfter = n2;
      let i2 = t2 + s2 + n2;
      this.taps = new Float64Array(i2), this.states = new Float64Array(i2);
    }
    setStages(e2) {
      let t2 = Math.max(0, Math.min(this.maxStages, e2));
      if (t2 === this.stages) return;
      let s2 = this.lagsBefore + Math.min(t2, this.stages);
      this.states.fill(0, s2), this.taps.fill(0, s2), this.stages = t2;
    }
    setFeedback(e2) {
      this.feedback = e2;
    }
    setCoefficient(e2) {
      this.swept = kn(e2, this.scale);
    }
    process(e2) {
      let { states: t2, taps: s2, feedback: n2, lag: i2, swept: r2 } = this, a2 = this.lagsBefore, o2 = a2 + this.stages, l2 = o2 + this.lagsAfter, c2 = 1, u2 = 0;
      for (let e3 = 0; e3 < l2; e3++) {
        let s3 = e3 >= a2 && e3 < o2 ? r2 : i2;
        c2 *= -s3, u2 = t2[e3] - s3 * u2;
      }
      let p2 = e2 + n2 * ((c2 * e2 + u2) / (1 - c2 * n2));
      for (let e3 = 0; e3 < l2; e3++) {
        let n3 = e3 >= a2 && e3 < o2 ? r2 : i2, l3 = t2[e3] - n3 * p2, c3 = p2 + n3 * l3;
        t2[e3] = Math.abs(c3) < 1e-30 ? 0 : c3, s2[e3] = l3, p2 = l3;
      }
      return p2;
    }
    clear() {
      this.states.fill(0), this.taps.fill(0);
    }
  };
  function nr(e2) {
    return 4 * e2 * (1 - Math.abs(e2));
  }
  function ir(e2) {
    return e2 >= 1 ? e2 - 2 : e2 < -1 ? e2 + 2 : e2;
  }
  function tr(e2) {
    let t2 = Math.abs(e2), s2 = Math.PI * (t2 > 0.5 ? 1 - t2 : t2), n2 = s2 * s2, i2 = 1 + n2 * (-1 / 2 + n2 * (1 / 24 + n2 * (-1 / 720 + n2 * (1 / 40320 + n2 * (-1 / 3628800 + n2 / 479001600)))));
    return t2 > 0.5 ? 0.5 + 0.5 * i2 : 0.5 - 0.5 * i2;
  }
  function rr(e2) {
    let t2 = 2 * Math.abs(e2) - 1;
    return 0.5 + 0.25 * t2 * (3 - t2 * t2);
  }
  var ar = class {
    phase = 0;
    sampleRate;
    increment = 0;
    constructor(e2) {
      this.sampleRate = e2;
    }
    setRate(e2) {
      this.increment = 2 * e2 / this.sampleRate;
    }
    process() {
      let e2 = this.phase + this.increment;
      if (e2 >= 1) e2 -= 2;
      return this.phase = e2, e2;
    }
    clear() {
      this.phase = 0;
    }
  }, or = class extends yn {
    mixLaw = hn.equalPower;
    eq;
    lfo;
    bottom = 0;
    span = 0;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.eq = new Ci(e2, 5), this.lfo = new ar(e2);
    }
    clear() {
      this.eq.clear(), this.lfo.phase = 0.5;
    }
    update() {
      let e2 = this.parameters;
      this.eq.set(e2), this.lfo.setRate(Pn(e2[0])), this.bottom = e2[2], this.span = (127 - e2[2]) * e2[1] / 127;
    }
  };
  let lr = { 3: [1, 127], 9: [1, 127], ...Ii(5) };
  var cr = class extends or {
    defaults = [8, 111, 74, 104, 0, 28, 64, 46, 64, 64, 6, 1, 64, 0, 0, 0];
    ranges = { ...lr, 10: [4, 12], 11: [0, 1] };
    chain;
    leftLag;
    stereo = true;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.chain = new sr(e2, 12, 1, 1), this.leftLag = new er(e2), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, chain: a2, leftLag: o2, lfo: l2, bottom: c2, span: u2, dry: p2, wet: d2, stereo: h2 } = this, g2 = a2.taps, A2 = this.parameters[10] - 1;
      for (let m2 = 0; m2 < i2; m2++) {
        let i3 = r2.processLeft(e2[m2]), f2 = r2.processRight(t2[m2]);
        a2.setCoefficient(Vn(c2 + u2 * Math.abs(l2.process())));
        let y2 = a2.process(0.5 * (i3 + f2)), b2 = o2.process(g2[A2]);
        s2[m2] = i3 * p2 + (h2 ? b2 : y2) * d2, n2[m2] = f2 * p2 + (h2 ? -y2 : y2) * d2;
      }
    }
    clear() {
      super.clear(), this.chain.clear(), this.leftLag.clear();
    }
    update() {
      super.update();
      let e2 = this.parameters;
      this.chain.setStages(e2[10]), this.chain.setFeedback(Dn(e2[3])), this.stereo = e2[11] === 1;
    }
  }, ur = class extends or {
    defaults = [8, 111, 74, 108, 0, 28, 64, 46, 64, 64, 5, 1, 4, 0, 0, 0];
    ranges = { ...lr, 10: [3, 6], 12: [4, 124] };
    left;
    right;
    rightBottom = 0;
    rightSpan = 0;
    shift = 0;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.left = new sr(e2, 6, 0, 1), this.right = new sr(e2, 6, 0, 1), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, left: a2, right: o2, lfo: l2, bottom: c2, span: u2, dry: p2, wet: d2, shift: h2 } = this, { rightBottom: g2, rightSpan: A2 } = this;
      for (let m2 = 0; m2 < i2; m2++) {
        let i3 = r2.processLeft(e2[m2]), f2 = r2.processRight(t2[m2]), y2 = Math.abs(l2.process()), b2 = y2 + h2;
        if (b2 < 0) b2 = -b2;
        else if (b2 > 1) b2 = 2 - b2;
        a2.setCoefficient(Vn(c2 + u2 * y2)), o2.setCoefficient(Vn(g2 + A2 * b2)), s2[m2] = i3 * p2 + a2.process(i3) * d2, n2[m2] = f2 * p2 + o2.process(f2) * d2;
      }
    }
    clear() {
      super.clear(), this.left.clear(), this.right.clear();
    }
    update() {
      super.update();
      let e2 = this.parameters, t2 = Dn(e2[3]);
      this.left.setStages(e2[10]), this.left.setFeedback(t2), this.right.setStages(e2[10]), this.right.setFeedback(t2), this.rightBottom = 0.93794 * e2[2], this.rightSpan = (127 - this.rightBottom) * e2[1] / 127, this.shift = (e2[12] - 64) / 60;
    }
  };
  let pr = 0.49 * Math.PI - 0.6;
  var dr = class extends class {
  } {
    referenceRate;
    constructor(e2, t2) {
      super(e2), this.referenceRate = t2;
    }
    setHighPass(e2, t2) {
      let { w: w2, resonance: s2, s2: n2 } = this.prototype(e2, t2);
      this.setAnalog(4 / n2, 0, 0, 1, w2 / s2, w2 * w2);
    }
    setLowPass(e2, t2) {
      let { w: w2, resonance: s2 } = this.prototype(e2, t2), n2 = this.prewarp(this.referenceRate / 4);
      this.setAnalog(-(w2 * w2) / (n2 * n2), 0, w2 * w2, 1, w2 / s2, w2 * w2);
    }
    prototype(e2, t2) {
      let s2 = 2 * Math.sin(Math.PI * e2 / this.referenceRate), n2 = s2 / t2, i2 = 4 - 2 * n2 - s2 * s2, r2 = s2 / Math.sqrt(i2);
      return { w: this.prewarp(this.referenceRate / Math.PI * Math.atan(r2)), resonance: s2 * Math.sqrt(i2) / (2 * n2), s2: i2 };
    }
  }, hr = class extends wn {
    scale;
    constructor(e2, t2) {
      super(e2), this.scale = t2 / e2;
    }
    set(e2, t2) {
      let s2 = 4 - 2 * e2 * t2 - e2 * e2, n2 = Math.sqrt(s2), i2 = e2 / n2;
      if (this.scale !== 1) {
        let e3 = Math.atan(i2) * this.scale;
        if (this.scale > 1 && e3 > 0.6) e3 = 0.6 + pr * Math.tanh((e3 - 0.6) / pr);
        i2 = Math.tan(e3);
      }
      let r2 = 2 * t2 / n2, a2 = 2 / n2, o2 = a2 * i2 / this.scale;
      this.setMix(i2, r2, o2, a2 - o2 * r2, -o2);
    }
  };
  let gr = { ...ji, inputHighPass: 23 }, Ar = [227, 6.4], mr = [2800, 1, 10];
  var fr = class extends or {
    defaults = [70, 56, 39, 25, 0, 28, 66, 46, 64, 127, 0, 0, 0, 0, 0, 0];
    ranges = { 3: [10, 120], 9: [1, 127], ...Ii(5) };
    filterLeft;
    filterRight;
    drive;
    driven = false;
    driveLevel = 0;
    damping = 1;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.filterLeft = new hr(e2, En), this.filterRight = new hr(e2, En), this.drive = new zi(e2), this.drive.setVoicing(gr, 9e3), this.drive.shelf.setLowShelfPlateau(...Ar), this.drive.mid.setPeaking(...mr), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, filterLeft: a2, filterRight: o2, lfo: l2, bottom: c2, span: u2, damping: p2 } = this, { drive: d2, driven: h2, driveLevel: g2, dry: A2, wet: m2 } = this;
      for (let f2 = 0; f2 < i2; f2++) {
        let i3 = r2.processLeft(e2[f2]), y2 = r2.processRight(t2[f2]), b2 = Yn(c2 + u2 * Math.abs(l2.process()));
        a2.set(b2, p2), o2.follow(a2);
        let v2 = i3 * A2 + a2.process(i3) * m2, I2 = y2 * A2 + o2.process(y2) * m2;
        if (h2) {
          let e3 = m2 * (g2 * d2.process(v2, I2));
          s2[f2] = d2.left * A2 + e3, n2[f2] = d2.right * A2 + e3;
        } else s2[f2] = v2, n2[f2] = I2;
      }
    }
    clear() {
      super.clear(), this.filterLeft.clear(), this.filterRight.clear(), this.drive.clear();
    }
    update() {
      super.update();
      let e2 = this.parameters;
      this.damping = 10 / e2[3];
      if (e2[10] > 0 && !this.driven) this.drive.clear();
      this.driven = e2[10] > 0;
      if (this.driven) this.drive.setDrive(4078 * yi(e2[10]), vi(120)), this.driveLevel = 955e-5 * bi(e2[10]);
    }
  }, yr = class {
    output;
    position;
    position2;
    line;
    taps;
    longest;
    constructor(e2, t2, s2, n2, i2 = false) {
      let r2 = e2 / En;
      this.longest = n2, this.line = t2.line(Math.ceil(Math.ceil(n2) * r2) + 2), this.taps = Array.from({ length: s2 }, () => new Di(this.line, e2, En, 1, i2)), this.output = new Float64Array(s2), this.position = new Float64Array(s2), this.position2 = new Float64Array(s2);
    }
    setTap(e2, t2, s2, n2 = 0) {
      let i2 = Math.max(1, t2);
      if (i2 + s2 + n2 > this.longest) throw Error(`A tap reaching ${i2 + s2 + n2} samples is longer than the line's ${this.longest}.`);
      this.taps[e2].set(i2, s2, n2);
    }
    read(e2) {
      let { taps: t2, output: s2, position: n2, position2: i2 } = this;
      for (let r2 = 0; r2 < e2; r2++) s2[r2] = t2[r2].read(n2[r2], i2[r2]);
    }
    write(e2) {
      this.line.write(e2);
    }
    clear() {
      this.line.clear(), this.output.fill(0);
    }
  };
  let br = 1 + Fn + qn(127) + 64, vr = { 2: [1, 127], 9: [1, 127], ...Ii(5, 10), 14: [0, 1] };
  var Ir = class extends yn {
    ranges = vr;
    mixLaw = hn.equalPower;
    eq;
    lfo;
    left;
    right;
    stereo = false;
    feedback = 0;
    chorusBlockLate;
    hasInputMode;
    constructor(e2, t2, s2, n2, i2, r2) {
      super(e2, t2, s2), this.hasInputMode = r2, this.chorusBlockLate = +!this.variation, this.eq = new Ci(e2, 5, this.variation ? 10 : void 0), this.lfo = new ar(e2), this.left = new yr(e2, t2, n2, br, true), this.right = new yr(e2, t2, i2, br, true);
    }
    clear() {
      this.eq.clear(), this.left.clear(), this.right.clear(), this.lfo.phase = 0.5;
    }
    update() {
      let e2 = this.parameters;
      this.eq.set(e2), this.lfo.setRate(Pn(e2[0]));
      let t2 = !this.hasInputMode || e2[14] === 1;
      if (t2 && !this.stereo) this.right.clear();
      this.stereo = t2, this.updateTaps(1 + Nn(e2[3]));
    }
  };
  let Cr = { ranges: vr, sweep: qn, feedback: Gn, level: 1.40625, hasInputMode: true, phaseDifference: false }, kr = { ranges: { 2: [1, 127], 9: [1, 127], ...Ii(5, 10), 13: [4, 124] }, sweep: function(e2) {
    return Math.floor(512 * e2 / 127);
  }, feedback: Dn, level: 1, hasInputMode: false, phaseDifference: true };
  var wr = class extends Ir {
    ranges;
    law;
    rightLead = 1;
    constructor(e2, t2, s2, n2) {
      super(e2, t2, s2, 2, 1, n2.hasInputMode), this.law = n2, this.ranges = n2.ranges;
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, left: a2, right: o2, lfo: l2, dry: c2, feedback: u2, rightLead: p2 } = this, { stereo: d2 } = this, h2 = this.wet * this.law.level, g2 = a2.output;
      for (let A2 = 0; A2 < i2; A2++) {
        let i3 = r2.processLeft(e2[A2]), m2 = r2.processRight(t2[A2]), f2 = l2.process(), y2 = Math.abs(f2), b2 = Math.abs(ir(f2 + p2)), v2, I2;
        d2 ? (a2.position[0] = y2, o2.position[0] = b2, a2.read(1), o2.read(1), v2 = g2[0], I2 = o2.output[0], a2.write(i3 + u2 * v2), o2.write(m2 + u2 * I2)) : (a2.position[0] = y2, a2.position[1] = b2, a2.read(2), v2 = g2[0], I2 = g2[1], a2.write(0.5 * (i3 + m2) + u2 * v2)), s2[A2] = i3 * c2 + v2 * h2, n2[A2] = m2 * c2 + I2 * h2;
      }
    }
    updateTaps(e2) {
      let t2 = this.parameters, { law: s2 } = this, n2 = s2.sweep(t2[1]);
      this.left.setTap(0, e2, n2), this.left.setTap(1, e2 + this.chorusBlockLate, n2), this.right.setTap(0, e2 + this.chorusBlockLate, n2), this.feedback = s2.feedback(t2[2]), this.rightLead = s2.phaseDifference ? Hn(t2[13]) : 1;
    }
  }, Er = class extends wr {
    defaults = [6, 54, 77, 106, 0, 28, 64, 46, 64, 64, 46, 64, 10, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Cr), this.reset();
    }
  }, Br = class extends wr {
    defaults = [8, 63, 64, 30, 0, 28, 62, 42, 58, 64, 46, 64, 10, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Cr), this.reset();
    }
  }, Sr = class extends wr {
    defaults = [9, 32, 69, 104, 0, 28, 64, 46, 64, 64, 46, 64, 10, 0, 1, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Cr), this.reset();
    }
  }, _r = class extends wr {
    defaults = [9, 10, 64, 109, 0, 28, 64, 46, 64, 64, 46, 64, 10, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Cr), this.reset();
    }
  }, Qr = class extends wr {
    defaults = [26, 34, 67, 105, 0, 28, 64, 46, 64, 64, 46, 64, 10, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Cr), this.reset();
    }
  }, xr = class extends wr {
    defaults = [9, 34, 69, 105, 0, 28, 64, 46, 66, 64, 46, 64, 10, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Cr), this.reset();
    }
  }, Dr = class extends wr {
    defaults = [26, 29, 75, 102, 0, 28, 64, 46, 64, 64, 46, 64, 10, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Cr), this.reset();
    }
  }, Mr = class extends wr {
    defaults = [6, 43, 107, 111, 0, 28, 64, 46, 64, 64, 46, 64, 10, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Cr), this.reset();
    }
  }, Lr = class extends wr {
    defaults = [14, 14, 104, 2, 0, 28, 64, 46, 64, 96, 40, 64, 10, 4, 1, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, kr), this.reset();
    }
  }, Tr = class extends wr {
    defaults = [32, 17, 26, 2, 0, 28, 64, 46, 60, 96, 40, 64, 10, 4, 1, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, kr), this.reset();
    }
  }, Rr = class extends wr {
    defaults = [4, 109, 109, 2, 0, 28, 64, 46, 64, 127, 40, 64, 10, 4, 1, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, kr), this.reset();
    }
  }, Pr = class extends wr {
    defaults = [3, 21, 120, 1, 0, 28, 64, 46, 64, 96, 40, 64, 10, 4, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, kr), this.reset();
    }
  }, Or = class extends Ir {
    defaults = [4, 44, 64, 110, 0, 28, 64, 46, 66, 64, 46, 64, 10, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, 4, 2, true), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, left: a2, right: o2, lfo: l2, dry: c2, feedback: u2, stereo: p2 } = this, d2 = this.wet * 1.0467, h2 = a2.output, g2 = o2.output;
      for (let A2 = 0; A2 < i2; A2++) {
        let i3 = r2.processLeft(e2[A2]), m2 = r2.processRight(t2[A2]), f2 = l2.process(), y2 = ir(f2 + 2 / 3), b2 = ir(f2 - 2 / 3), v2 = Math.abs(y2), I2 = tr(ir(y2 + 1)), C2 = Math.abs(b2), k2 = tr(ir(b2 + 1)), w2, E2;
        p2 ? (a2.position[0] = v2, a2.position[1] = I2, o2.position[0] = C2, o2.position[1] = k2, a2.read(2), o2.read(2), w2 = h2[0] + h2[1], E2 = g2[0] + g2[1], a2.write(i3 + u2 * w2), o2.write(m2 + u2 * E2)) : (a2.position[0] = v2, a2.position[1] = I2, a2.position[2] = C2, a2.position[3] = k2, a2.read(4), w2 = h2[0] + h2[1], E2 = h2[2] + h2[3], a2.write(0.5 * (i3 + m2) + u2 * w2)), s2[A2] = i3 * c2 + w2 * d2, n2[A2] = m2 * c2 + E2 * d2;
      }
    }
    updateTaps(e2) {
      let t2 = this.parameters, s2 = Math.floor(657 * t2[1] / 127 + 0.09), n2 = Math.floor(185 * t2[1] / 128 + 0.46), i2 = s2 + 2 * n2;
      this.left.setTap(0, e2, i2), this.left.setTap(1, e2 - (this.variation ? 1 : 0) + n2, s2), this.left.setTap(2, e2, i2), this.left.setTap(3, e2 + n2, s2), this.right.setTap(0, e2, i2), this.right.setTap(1, e2 + n2, s2), this.feedback = Dn(t2[2]) / 2;
    }
  }, Nr = class extends Ir {
    constructor(e2, t2, s2) {
      super(e2, t2, s2, 3, 2, true);
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, left: a2, right: o2, lfo: l2, dry: c2, feedback: u2, stereo: p2 } = this, d2 = this.wet * 0.875, h2 = a2.output, g2 = o2.output, A2 = this.variation;
      for (let m2 = 0; m2 < i2; m2++) {
        let i3 = r2.processLeft(e2[m2]), f2 = r2.processRight(t2[m2]), y2 = l2.process(), b2 = ir(y2 + 2 / 3), v2 = ir(y2 - 2 / 3), I2 = A2 ? rr(y2) : tr(y2), C2 = A2 ? rr(b2) : tr(b2), k2 = A2 ? rr(v2) : tr(v2), w2, E2;
        p2 ? (a2.position[0] = I2, a2.position[1] = k2, o2.position[0] = C2, o2.position[1] = k2, a2.read(2), o2.read(2), w2 = h2[0] + h2[1], E2 = g2[0] + g2[1], a2.write(i3 + u2 * h2[0]), o2.write(f2 + u2 * g2[0])) : (a2.position[0] = I2, a2.position[1] = k2, a2.position[2] = C2, a2.read(3), w2 = h2[0] + h2[1], E2 = h2[2] + h2[1], a2.write(0.5 * (i3 + f2) + u2 * h2[0])), s2[m2] = i3 * c2 + w2 * d2, n2[m2] = f2 * c2 + E2 * d2;
      }
    }
    updateTaps(e2) {
      let t2 = this.parameters, s2 = qn(t2[1]);
      this.left.setTap(0, e2, s2), this.left.setTap(1, e2 + 64, s2), this.left.setTap(2, e2 + this.chorusBlockLate, s2), this.right.setTap(0, e2 + this.chorusBlockLate, s2), this.right.setTap(1, e2 + 64, s2), this.feedback = Gn(t2[2]);
    }
  }, Fr = class extends Nr {
    defaults = [12, 32, 64, 0, 0, 28, 64, 46, 64, 127, 40, 68, 10, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.reset();
    }
  }, qr = class extends Nr {
    defaults = [28, 18, 90, 2, 0, 28, 62, 42, 60, 84, 40, 68, 10, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.reset();
    }
  }, Gr = class extends Nr {
    defaults = [4, 63, 44, 2, 0, 28, 64, 46, 68, 127, 40, 68, 10, 0, 0, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.reset();
    }
  }, Ur = class extends Nr {
    defaults = [8, 29, 64, 0, 0, 28, 64, 51, 66, 127, 40, 68, 10, 0, 1, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.reset();
    }
  }, Kr = class extends yn {
    defaults = [12, 25, 16, 0, 0, 28, 64, 46, 64, 127, 46, 64, 10, 0, 0, 0];
    ranges = { 9: [1, 127], ...Ii(5, 10) };
    mixLaw = hn.equalPower;
    eq;
    line;
    slow;
    fast;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.eq = new Ci(e2, 5, 10), this.slow = new ar(e2), this.fast = new ar(e2), this.line = new yr(e2, t2, 3, 130 + Fn + Kn(127) + zn(127)), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, line: a2, slow: o2, fast: l2, dry: c2, wet: u2 } = this, { output: p2, position: d2, position2: h2 } = a2;
      for (let g2 = 0; g2 < i2; g2++) {
        let i3 = r2.processLeft(e2[g2]), A2 = r2.processRight(t2[g2]), m2 = o2.process(), f2 = l2.process();
        d2[0] = rr(m2), h2[0] = Math.abs(f2), d2[1] = rr(ir(m2 + 2 / 3)), h2[1] = Math.abs(ir(f2 + 2 / 3)), d2[2] = rr(ir(m2 - 2 / 3)), h2[2] = Math.abs(ir(f2 - 2 / 3)), a2.read(3), a2.write(0.5 * (i3 + A2)), s2[g2] = i3 * c2 + (p2[0] + p2[2]) * u2, n2[g2] = A2 * c2 + (p2[1] + p2[2]) * u2;
      }
    }
    clear() {
      this.eq.clear(), this.line.clear(), this.slow.phase = 0.5, this.fast.phase = 0.5;
    }
    update() {
      let e2 = this.parameters;
      this.eq.set(e2);
      let t2 = Pn(e2[0]);
      this.slow.setRate(t2), this.fast.setRate(8 * t2);
      let s2 = 2 + Nn(e2[2]), n2 = Kn(e2[1]), i2 = zn(e2[1]);
      this.line.setTap(0, s2, n2, i2), this.line.setTap(1, s2 + 128, n2, i2), this.line.setTap(2, s2 + 64, n2, i2);
    }
  }, zr = class extends yn {
    defaults = [81, 35, 0, 0, 0, 24, 60, 45, 54, 127, 33, 52, 30, 0, 0, 0];
    ranges = { 9: [1, 127], ...Ii(5, 10) };
    mixLaw = hn.equalPower;
    eq;
    line;
    lfo;
    double;
    amplitude = 0;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.eq = new Ci(e2, 5, 10), this.lfo = new ar(e2), this.double = new ar(e2), this.line = new yr(e2, t2, 4, 125), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, line: a2, lfo: o2, double: l2, dry: c2, amplitude: u2 } = this, { output: p2, position: d2 } = a2, h2 = this.wet * 1.40625;
      for (let g2 = 0; g2 < i2; g2++) {
        let i3 = r2.processLeft(e2[g2]), A2 = r2.processRight(t2[g2]), m2 = o2.process(), f2 = rr(m2), y2 = rr(ir(m2 + 2 / 3)), b2 = rr(ir(m2 - 2 / 3));
        d2[0] = f2, d2[1] = y2, d2[2] = b2, d2[3] = rr(ir(l2.process() + 0.5)), a2.read(4), a2.write(0.5 * (i3 + A2));
        let v2 = p2[2] * (1 - u2 * b2) + p2[3];
        s2[g2] = i3 * c2 + (p2[0] * (1 - u2 * f2) + v2) * h2, n2[g2] = A2 * c2 + (p2[1] * (1 - u2 * y2) + v2) * h2;
      }
    }
    clear() {
      this.eq.clear(), this.line.clear(), this.lfo.phase = 0.5, this.double.phase = 0.5;
    }
    update() {
      let e2 = this.parameters;
      this.eq.set(e2);
      let t2 = Pn(e2[0]);
      this.lfo.setRate(t2), this.double.setRate(2 * t2);
      let s2 = Un(e2[1]);
      for (let e3 = 0; e3 < 4; e3++) this.line.setTap(e3, 1, s2);
      this.amplitude = 0.5 * Math.min(4 * e2[1], 127) / 127;
    }
  };
  let Hr = 125;
  var Jr = class extends yn {
    defaults = [83, 56, 0, 0, 0, 28, 64, 46, 64, 127, 40, 64, 10, 64, 0, 0];
    ranges = { 9: [1, 127], ...Ii(5, 10), 13: [4, 124], 14: [0, 1] };
    eq;
    lfo;
    left;
    right;
    stereo = false;
    amplitude = 0;
    rightLead = 0;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.eq = new Ci(e2, 5, 10), this.lfo = new ar(e2), this.left = new yr(e2, t2, 2, Hr), this.right = new yr(e2, t2, 1, Hr), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, left: a2, right: o2, lfo: l2, amplitude: c2, rightLead: u2, stereo: p2 } = this, d2 = a2.output;
      for (let h2 = 0; h2 < i2; h2++) {
        let i3 = r2.processLeft(e2[h2]), g2 = r2.processRight(t2[h2]), A2 = l2.process(), m2 = rr(A2), f2 = rr(ir(A2 + u2)), y2, b2;
        p2 ? (a2.position[0] = m2, o2.position[0] = f2, a2.read(1), o2.read(1), a2.write(i3), o2.write(g2), y2 = d2[0], b2 = o2.output[0]) : (a2.position[0] = m2, a2.position[1] = f2, a2.read(2), a2.write(0.5 * (i3 + g2)), y2 = d2[0], b2 = d2[1]), s2[h2] = y2 * 1.40625 * (1 - c2 * m2), n2[h2] = b2 * 1.40625 * (1 - c2 * f2);
      }
    }
    clear() {
      this.eq.clear(), this.left.clear(), this.right.clear(), this.lfo.phase = 0.5;
    }
    update() {
      let e2 = this.parameters;
      this.eq.set(e2), this.lfo.setRate(Pn(e2[0])), this.amplitude = e2[1] / 127;
      let t2 = Un(e2[2]);
      this.left.setTap(0, 1, t2), this.left.setTap(1, 1, t2), this.right.setTap(0, 1, t2), this.rightLead = Hn(e2[13]);
      let s2 = e2[14] === 1;
      if (s2 && !this.stereo) this.right.clear();
      this.stereo = s2;
    }
  };
  function Vr(e2) {
    let t2 = 2 * tr(e2) - 1;
    return 0.5 + 0.25 * t2 * (3 - t2 * t2);
  }
  function jr(e2) {
    return Math.max(0, Math.min(1, 0.5 + 7.75 * (2 * tr(e2) - 1)));
  }
  let Yr = [[0, 1], [1 / 3, 0], [0, 1 / 3], [0.5, 0], [0, 0.5], [0, 1]];
  var Wr = class extends yn {
    defaults = [76, 80, 32, 5, 0, 28, 64, 46, 64, 127, 40, 64, 10, 0, 0, 0];
    ranges = { 3: [0, 5], 9: [1, 127], ...Ii(5, 10) };
    eq;
    lfo;
    line;
    amplitude = 0;
    leftLead = 0;
    rightLead = 1;
    hard = false;
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.eq = new Ci(e2, 5, 10), this.lfo = new ar(e2), this.line = new yr(e2, t2, 2, Hr), this.reset();
    }
    render(e2, t2, s2, n2, i2) {
      let { eq: r2, line: a2, lfo: o2, amplitude: l2, leftLead: c2, rightLead: u2, hard: p2 } = this, { output: d2, position: h2 } = a2;
      for (let g2 = 0; g2 < i2; g2++) {
        let i3 = r2.processLeft(e2[g2]), A2 = r2.processRight(t2[g2]), m2 = o2.process(), f2 = ir(m2 + c2), y2 = ir(m2 + u2), b2 = p2 ? jr(f2) : Vr(f2), v2 = p2 ? jr(y2) : Vr(y2);
        h2[0] = b2, h2[1] = v2, a2.read(2), a2.write(0.5 * (i3 + A2)), s2[g2] = d2[0] * (1 - l2 * b2), n2[g2] = d2[1] * (1 - l2 * v2);
      }
    }
    clear() {
      this.eq.clear(), this.line.clear(), this.lfo.phase = 0.5;
    }
    update() {
      let e2 = this.parameters;
      this.eq.set(e2), this.lfo.setRate(Pn(e2[0])), this.amplitude = e2[1] / 127;
      let t2 = e2[3], s2 = Yr[t2];
      this.leftLead = s2[0], this.rightLead = s2[1], this.hard = t2 === 5;
      let n2 = t2 === 3 || t2 === 4 ? Un(e2[2]) : 0;
      this.line.setTap(0, 1, n2), this.line.setTap(1, 1, n2);
    }
  }, $r = class {
    line;
    read;
    step;
    fadeStep;
    gain = 0;
    on = false;
    weight = -1;
    constructor(e2, t2, s2, n2 = false) {
      this.step = e2 / En, this.fadeStep = 1 / (0.01 * e2), this.line = t2.line(Math.ceil(s2 * this.step) + 2), this.read = new xi(this.line, e2, n2);
    }
    set(e2, t2, s2) {
      this.gain = t2;
      if (s2) {
        if (!this.on && this.weight === 0) this.line.clear();
        this.read.set(Math.max(1, e2) * this.step - 1);
      }
      this.on = s2;
    }
    process(e2) {
      return this.weight === 1 && this.on ? this.run(e2) : this.weight === 0 && !this.on ? e2 : this.fade(e2);
    }
    clear() {
      this.line.clear(), this.weight = -1;
    }
    run(e2) {
      let t2 = this.read.read(), s2 = e2 + this.gain * t2;
      if (Math.abs(s2) < 1e-30) s2 = 0;
      return this.line.write(s2), t2 - this.gain * s2;
    }
    fade(e2) {
      if (this.weight < 0) return this.weight = +!!this.on, this.on ? this.run(e2) : e2;
      let t2 = this.on ? this.fadeStep : -this.fadeStep;
      return this.weight = Math.max(0, Math.min(1, this.weight + t2)), e2 + this.weight * (this.run(e2) - e2);
    }
  };
  let Zr = { lines: [4570, 3920, 3295, 2894, 2254, 4103], taps: [3643, 2988, 2369, 1388, 919, 2167], input: [[1255, 0.658], [976, 0.7]], left: [[829, 0.711], [680, 0.709]], right: [[842, 0.707], [694, 0.704]] }, Xr = { lines: [2645, 2233, 1909, 1657, 1440, 2970], taps: [2337, 1939, 1644, 1053, 1175, 2607], input: [[485, 0.608], [603, 0.56]], left: [[212, 0.622], [327, 0.627]], right: [[224, 0.604], [321, 0.632]] }, ea = { lines: [3608, 3392, 3221, 2884, 2430, 3934], taps: [3216, 2533, 1994, 1391, 718, 3492], input: [[1466, 0.691], [1257, 0.712]], left: [[825, 0.676], [1063, 0.621]], right: [[847, 0.669], [1071, 0.619]] }, ta = { lines: [2080, 1656, 1206, 1080, 0, 1909], taps: [1155, 919, 695, 591, 0, 1103], input: [[753, 0.57], [589, 0.581]], left: [[253, 0.567], [380, 0.633]], right: [[249, 0.632], [385, 0.628]], deepLeft: [3, 2895] }, sa = { taps: [677, 1223, 1921, 2711], left: [0.15, 0.1335, 0.1275, 0.093], right: [0.15, 0.1335, 0.1275, 0.093] }, na = { taps: [661, 1223, 1466, 1921], left: [0.135, 0.12, 0.0675, 0.117], right: [0.135, 0.12, 0.0675, 0.117] }, ia = { taps: [617, 749, 0, 0], left: [0.096, 0.078, 0, 0], right: [0.096, 0, 0.084, 0] }, ra = { taps: [50, 154, 160, 199], left: [0.12, 0.147, 0, 0.096], right: [0.12, 0.147, 0.096, 0] }, aa = { taps: [771, 1036, 1609, 1874], left: [0.0954, 0, 0.1125, 0], right: [0.0954, 0.105, 0, 0.1275] }, oa = { taps: [2403, 2579, 3373, 3770], left: [0.0318, 0.0145, 0.0352, 0.0144], right: [0.0318, 0.0312, 0.0129, 0.0394] }, la = { taps: [1433, 1609, 2403, 2778], left: [0.0477, 0.0136, 0.055, 0.0112], right: [0.0477, 0.0507, 0.0147, 0.0634] }, tone = [100, 2], ca = [200, 2], ua = [250, 12], pa = [1e3, -2], da = ui(134), ha = Wn(63);
  var ga = class extends yn {
    ranges = { 0: [0, 69], 1: [0, 10], 2: [0, 63], 3: [0, 52], 4: [34, 60], 5: [0, 37], 6: [0, 73], 7: [0, 104], 8: [0, 30], 9: [1, 127], 10: [0, 63], 11: [0, 4], 12: [1, 127], 13: [1, 10], 14: [1, 127] };
    mixLaw = hn.balance;
    family;
    early;
    tone;
    room;
    highPassLeft;
    highPassRight;
    lowPassLeft;
    lowPassRight;
    toneFilter;
    preLeft;
    preRight;
    inputStages;
    leftStages;
    rightStages;
    lines;
    deepLine;
    damping;
    inputGains;
    familyLines;
    earlyLeft = new Float64Array(4);
    earlyRight = new Float64Array(4);
    feedback = 0;
    reverbLevel = 1;
    constructor(e2, t2, s2, n2, i2, { tone: r2, room: a2 } = {}) {
      super(e2, t2, s2), this.family = n2, this.early = i2, this.tone = r2, this.room = a2, this.highPassLeft = new Y(e2), this.highPassRight = new Y(e2), this.lowPassLeft = new Y(e2), this.lowPassRight = new Y(e2), this.toneFilter = new Y(e2);
      let o2 = ha + Math.max(...i2.taps) + oi[10], l2 = Math.max(2 * ha, o2), c2 = (s3) => new Mi(e2, t2, s3, l2, { bandLimited: [0] });
      this.variation ? (this.preLeft = c2(3), this.preRight = this.preLeft) : (this.preLeft = c2(5), this.preRight = c2(5));
      let u2 = (s3) => new $r(e2, t2, s3[0]);
      this.inputStages = n2.input.map((e3) => u2(e3)), this.leftStages = n2.left.map((e3) => u2(e3)), this.rightStages = n2.right.map((e3, t3) => u2([Math.max(e3[0], n2.left[t3][0]), e3[1]]));
      let p2 = Array();
      for (let e3 = 0; e3 < (this.variation ? 4 : 6); e3++) if (a2 || n2.lines[e3] > 0) p2.push(e3);
      this.familyLines = Int32Array.from(p2);
      let d2 = this.variation ? void 0 : n2.deepLeft;
      this.lines = p2.map((s3) => d2?.[0] === s3 ? new Mi(e2, t2, 4, d2[1]) : new Mi(e2, t2, 3, a2 ? da : n2.lines[s3])), this.deepLine = d2 ? this.lines[p2.indexOf(d2[0])] : void 0, this.damping = p2.map(() => new Y(e2)), this.inputGains = new Float64Array(p2.length);
    }
    render(e2, t2, s2, n2, i2) {
      this.variation ? this.renderMono(e2, t2, s2, n2, i2) : this.renderStereo(e2, t2, s2, n2, i2);
    }
    clear() {
      this.highPassLeft.clear(), this.highPassRight.clear(), this.lowPassLeft.clear(), this.lowPassRight.clear(), this.toneFilter.clear(), this.preLeft.clear(), this.preRight.clear();
      for (let e2 of this.inputStages) e2.clear();
      for (let e2 of this.leftStages) e2.clear();
      for (let e2 of this.rightStages) e2.clear();
      for (let e2 of this.lines) e2.clear();
      for (let e2 of this.damping) e2.clear();
    }
    update() {
      let e2 = this.parameters, { family: t2, early: s2, room: n2 } = this;
      this.highPassLeft.setHighPass(_n(e2[3])), this.highPassRight.setHighPass(_n(e2[3])), this.lowPassLeft.setLowPass(_n(e2[4])), this.lowPassRight.setLowPass(_n(e2[4])), this.tone ? this.toneFilter.setLowShelfPlateau(this.tone[0], this.tone[1]) : this.toneFilter.setOff();
      let i2 = oi[e2[1]], r2 = Wn(e2[2]), a2 = r2 + Wn(e2[10]);
      this.feedback = Dn(e2[14]);
      let o2 = An(e2[12]);
      this.reverbLevel = mn(e2[12]), this.preLeft.setTap(0, a2);
      if (this.variation) {
        this.preLeft.setTap(1, r2), this.preLeft.setTap(2, r2 + i2);
        let e3 = 2 * s2.left[0] * o2;
        this.earlyLeft[0] = e3, this.earlyRight[0] = e3;
      } else {
        this.preRight.setTap(0, a2);
        for (let e3 = 0; e3 < 4; e3++) {
          let t3 = (e3 & 1) == 1;
          this.preLeft.setTap(e3 + 1, r2 + s2.taps[e3] + (t3 ? i2 : 0)), this.preRight.setTap(e3 + 1, r2 + s2.taps[e3] + (t3 ? 0 : i2)), this.earlyLeft[e3] = s2.left[e3] * o2, this.earlyRight[e3] = s2.right[e3] * o2;
        }
      }
      let l2 = e2[11];
      for (let e3 = 0; e3 < 2; e3++) {
        let s3 = t2.input[e3], n3 = t2.left[e3], r3 = t2.right[e3];
        this.inputStages[e3].set(s3[0], s3[1], l2 >= 4 - e3), this.leftStages[e3].set(n3[0], n3[1], l2 >= 2 - e3), this.rightStages[e3].set(i2 === 0 ? n3[0] : r3[0], r3[1], l2 >= 2 - e3);
      }
      let c2 = Xn(e2[13], this.sampleRate);
      for (let s3 = 0; s3 < this.lines.length; s3++) {
        let r3 = this.familyLines[s3], a3, o3, l3;
        if (n2) {
          let t3 = this.roomDimension(r3), s4 = this.variation ? r3 === 3 : (r3 & 1) == 1, i3 = e2[5 + t3] + (s4 ? e2[8] : 0);
          a3 = ui(i3), o3 = pi(i3), l3 = ai(e2[0], n2.decays[t3]);
        } else a3 = t2.lines[r3], o3 = t2.taps[r3], l3 = ri(e2[0]);
        let u2 = 10 ** (-3 * (a3 / En) / l3);
        this.inputGains[s3] = 0.2041 * Math.sqrt(Math.max(0, 1 - u2 * u2)), this.damping[s3].setLowPass(c2, u2);
        let p2 = this.lines[s3];
        p2.setTap(0, a3);
        let d2 = (r3 & 1) == 1;
        p2.setTap(1, d2 ? o3 - i2 : o3), p2.setTap(2, d2 ? o3 : o3 - i2), p2 === this.deepLine && p2.setTap(3, t2.deepLeft[1]);
      }
    }
    roomDimension(e2) {
      return this.variation ? e2 === 3 ? this.room.wall : e2 : Math.floor(e2 / 2);
    }
    renderStereo(e2, t2, s2, n2, i2) {
      let { preLeft: r2, preRight: a2, lines: o2, damping: l2, inputGains: c2, earlyLeft: u2, earlyRight: p2, feedback: d2, deepLine: h2 } = this, [g2, A2] = this.inputStages, [m2, f2] = this.leftStages, [y2, b2] = this.rightStages, v2 = r2.output, I2 = a2.output, C2 = this.reverbLevel, k2 = o2.length;
      for (let w2 = 0; w2 < i2; w2++) {
        let i3 = this.lowPassLeft.process(this.highPassLeft.process(e2[w2])), E2 = this.lowPassRight.process(this.highPassRight.process(t2[w2]));
        r2.read(), a2.read(), r2.write(i3 + d2 * v2[0]), a2.write(E2 + d2 * I2[0]);
        let B2 = A2.process(g2.process(this.toneFilter.process(0.5 * (v2[0] + I2[0])))), S2 = 0, _2 = 0;
        for (let e3 = 0; e3 < k2; e3++) {
          let t3 = o2[e3];
          t3.read();
          let s3 = t3.output;
          t3.write(c2[e3] * B2 + l2[e3].process(s3[0])), S2 += s3[1], _2 += s3[2];
        }
        if (h2 !== void 0) S2 += h2.output[3];
        let ee2 = u2[0] * v2[1] + u2[1] * v2[2] + u2[2] * v2[3] + u2[3] * v2[4] + C2 * S2, x2 = p2[0] * I2[1] + p2[1] * I2[2] + p2[2] * I2[3] + p2[3] * I2[4] + C2 * _2;
        s2[w2] = f2.process(2 * m2.process(ee2)), n2[w2] = b2.process(2 * y2.process(x2));
      }
    }
    renderMono(e2, t2, s2, n2, i2) {
      let { preLeft: r2, lines: a2, damping: o2, inputGains: l2, feedback: c2, dry: u2, wet: p2 } = this, [d2, h2] = this.inputStages, [g2, A2] = this.leftStages, [m2, f2] = this.rightStages, y2 = r2.output, b2 = this.reverbLevel, v2 = this.earlyLeft[0], I2 = this.earlyRight[0], C2 = a2.length;
      for (let k2 = 0; k2 < i2; k2++) {
        let i3 = this.lowPassLeft.process(this.highPassLeft.process(0.5 * (e2[k2] + t2[k2])));
        r2.read(), r2.write(i3 + c2 * y2[0]);
        let w2 = h2.process(d2.process(this.toneFilter.process(1.1875 * y2[0]))), E2 = 0, B2 = 0;
        for (let e3 = 0; e3 < C2; e3++) {
          let t3 = a2[e3];
          t3.read();
          let s3 = t3.output;
          t3.write(l2[e3] * w2 + o2[e3].process(s3[0])), E2 += s3[1], B2 += s3[2];
        }
        let S2 = A2.process(2 * g2.process(v2 * y2[1] + b2 * E2)), _2 = f2.process(2 * m2.process(I2 * y2[2] + b2 * B2));
        s2[k2] = e2[k2] * u2 + S2 * p2, n2[k2] = t2[k2] * u2 + _2 * p2;
      }
    }
  }, Aa = class extends ga {
    defaults = [18, 10, 8, 13, 49, 0, 0, 0, 0, 40, 0, 4, 50, 8, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Zr, sa), this.reset();
    }
  }, ma = class extends ga {
    defaults = [25, 10, 28, 6, 46, 0, 0, 0, 0, 40, 13, 3, 74, 7, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Zr, sa, { tone }), this.reset();
    }
  }, fa = class extends ga {
    defaults = [18, 10, 8, 13, 49, 0, 0, 0, 0, 40, 0, 4, 50, 8, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Zr, sa), this.reset();
    }
  }, ya = class extends ga {
    defaults = [18, 10, 28, 6, 46, 0, 0, 0, 0, 40, 13, 3, 74, 7, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Zr, sa, { tone }), this.reset();
    }
  }, ba = class extends ga {
    defaults = [5, 10, 16, 4, 49, 0, 0, 0, 0, 40, 5, 3, 64, 8, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Xr, na, { tone }), this.reset();
    }
  }, va = class extends ga {
    defaults = [12, 10, 5, 4, 38, 0, 0, 0, 0, 40, 0, 4, 50, 8, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Xr, na, { tone: ca }), this.reset();
    }
  }, Ia = class extends ga {
    defaults = [9, 10, 47, 5, 36, 0, 0, 0, 0, 40, 0, 4, 60, 8, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Xr, na), this.reset();
    }
  }, Ca = class extends ga {
    defaults = [11, 10, 5, 4, 38, 0, 0, 0, 0, 40, 0, 4, 50, 8, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Xr, na, { tone: ca }), this.reset();
    }
  }, ka = class extends ga {
    defaults = [13, 10, 16, 4, 49, 0, 0, 0, 0, 40, 5, 3, 64, 8, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Xr, na, { tone }), this.reset();
    }
  }, wa = class extends ga {
    defaults = [15, 10, 47, 5, 36, 0, 0, 0, 0, 40, 0, 4, 60, 8, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Xr, na), this.reset();
    }
  }, Ea = class extends ga {
    defaults = [19, 10, 16, 7, 54, 0, 0, 0, 0, 40, 0, 3, 64, 6, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, ea, ia), this.reset();
    }
  }, Ba = class extends ga {
    defaults = [11, 10, 16, 7, 51, 0, 0, 0, 0, 40, 2, 2, 64, 6, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, ea, ia, { tone: pa }), this.reset();
    }
  }, Sa = class extends ga {
    defaults = [25, 10, 6, 8, 49, 0, 0, 0, 0, 40, 2, 3, 64, 5, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, ta, ra), this.reset();
    }
  }, _a = class extends ga {
    defaults = [13, 10, 6, 8, 49, 0, 0, 0, 0, 40, 2, 3, 64, 5, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, ta, ra), this.reset();
    }
  }, Qa = class extends ga {
    defaults = [9, 5, 11, 0, 46, 30, 50, 70, 7, 40, 34, 4, 64, 7, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Xr, aa, { room: { wall: 1, decays: [gn.even, gn.even, gn.longer] } }), this.reset();
    }
  }, xa = class extends ga {
    defaults = [48, 6, 19, 0, 44, 33, 52, 70, 16, 40, 20, 4, 64, 7, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Xr, aa, { room: { wall: 2, decays: [gn.even, gn.even, gn.even] } }), this.reset();
    }
  }, Da = class extends ga {
    defaults = [59, 6, 63, 0, 45, 34, 62, 91, 13, 40, 25, 4, 64, 4, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Xr, oa, { tone: ua, room: { wall: 0, decays: [gn.longer, gn.even, gn.even] } }), this.reset();
    }
  }, Ma = class extends ga {
    defaults = [3, 6, 3, 0, 34, 26, 29, 59, 15, 40, 32, 4, 64, 8, 64, 0];
    constructor(e2, t2, s2) {
      super(e2, t2, s2, Xr, la, { room: { wall: 1, decays: [gn.shorter, gn.even, gn.longer] } }), this.reset();
    }
  };
  let La = [[0, 255, 48, 122, 79, 93, 114, 83, 242, -95, 269, 68, 295, 63, 374, 100, 467, -83, 515, 70, 621, -60, 696, 79, 776, 68, 886, 59, 1001, -62, 1164, 58, 1252, 56, 1358, -53], [0, 255, 97, 132, 202, 108, 321, -100, 485, 92, 696, -88, 868, -84, 1071, 78, 1190, -74, 1415, 70, 1631, 66, 1971, 64, 2138, -60, 2257, 62, 2478, 60, 2659, 58, 2989, 56, 3400, 54], [0, 255, 463, 112, 727, 92, 1124, -116, 1345, 78, 1653, 84, 1900, -72, 2204, -88, 2456, -64, 2756, -70, 3214, -78, 3519, 70, 3752, 60, 3924, 56, 4136, -60, 4506, -62, 4775, 56, 4978, 52], [335, 16, 745, -18, 1049, -19, 1248, -22, 1494, 24, 1741, 26, 1869, -28, 2006, -30, 2152, 34, 2301, 38, 2496, 42, 2610, -48, 2690, 50, 2844, 56, 2994, 65, 3095, -93, 3206, 63, 3394, 255], [17, 48, 26, 53, 44, 52, 61, 57, 74, 58, 88, 56, 97, 66, 132, 69, 149, 72, 167, 80, 185, 78, 220, 88, 238, 99, 269, 103, 313, 123, 343, 140, 383, 255, 406, 122], [66, 22, 198, 24, 427, -30, 489, 38, 608, 42, 749, 48, 842, -56, 1014, 68, 1106, 60, 1230, -72, 1384, 78, 1499, 117, 1622, 126, 1777, 255, 1878, 114, 1997, 90, 2134, -68, 2259, -66], [0, 255, 463, 112, 727, 92, 1124, -116, 1345, 78, 1653, 84, 1900, -72, 2204, -88, 2456, -64, 2756, -70, 3214, -78, 3519, 70, 3752, 60, 3924, 56, 4136, -60], [0, 255, 463, 112, 727, 92, 1124, -116, 1345, 78, 1653, 84, 1900, -72, 2204, -88, 2456, -64, 2756, -70, 3214, -78, 3519, 80, 3752, 68, 3924, 98, 4136, -77], [262, 13, 325, -14, 613, -15, 682, -17, 910, 18, 1178, 20, 1348, -22, 1444, -24, 1656, 26, 1962, 28, 2127, 31, 2270, -34, 2488, 37, 2663, 41, 2844, 46, 3056, -51, 3299, 58, 3741, 255], [335, 15, 745, -17, 1049, -18, 1248, -20, 1494, 23, 1741, 25, 1869, -27, 2006, -29, 2152, 33, 2301, 36, 2496, 40, 2610, -46, 2690, 47, 2844, 53, 2994, 60, 3095, -81, 3206, 79, 3394, 105]], Ta = [[864, 0.54], [253, 0.567], [380, 0.633], [385, 0.628]], Ra = [[864, 0.54], [935, 0.613], [626, 0.721], [630, 0.719]], Pa = [[253, 0.567], [485, 0.57], [308, 0.584], [315, 0.559]], Oa = [[485, 0.608], [603, 0.56], [212, 0.622], [327, 0.627]], Na = [Pa, Ra, Ta, Pa, Ta, Ta, Ta, Ta, Ta, Ta], Fa = Math.max(...[Ta, Ra, Pa, Oa].flatMap((e2) => e2.map((e3) => e3[0]))), qa = Wn(127) + hi(Math.max(...La.flatMap((e2) => e2.filter((e3, t2) => t2 % 2 == 0))), 44), Ga = li[10];
  var Ua = class extends yn {
    mixLaw = hn.balance;
    highPass;
    lowPass;
    inputStage1;
    inputStage2;
    outputStageLeft;
    outputStageRight;
    damping;
    line;
    constructor(e2, t2, s2, n2, i2, r2) {
      super(e2, t2, s2), this.highPass = new Y(e2), this.lowPass = new Y(e2);
      let a2 = () => new $r(e2, t2, Fa, r2);
      this.inputStage1 = a2(), this.inputStage2 = a2(), this.outputStageLeft = a2(), this.outputStageRight = a2(), this.damping = new Y(e2), this.line = new Mi(e2, t2, n2, i2, { bandLimited: r2 });
    }
    clear() {
      this.highPass.clear(), this.lowPass.clear(), this.inputStage1.clear(), this.inputStage2.clear(), this.outputStageLeft.clear(), this.outputStageRight.clear(), this.damping.clear(), this.line.clear();
    }
    updateCommon(e2, t2, s2, n2, i2) {
      this.highPass.setHighPass(_n(e2)), this.lowPass.setLowPass(_n(t2)), this.inputStage1.set(s2[0][0], s2[0][1], n2 >= 3), this.inputStage2.set(s2[1][0], s2[1][1], n2 >= 2), this.outputStageLeft.set(s2[2][0], s2[2][1], n2 >= 1), this.outputStageRight.set(i2 ? s2[2][0] : s2[3][0], s2[3][1], n2 >= 1);
    }
  }, Ka = class extends Ua {
    patternOffset;
    gains = new Float64Array(18);
    crossLeft;
    crossRight;
    reflectionCount = 18;
    feedback = 0;
    constructor(e2, t2, s2, n2) {
      super(e2, t2, s2, 19, qa + 1, true), this.patternOffset = n2, this.crossLeft = new Mi(e2, t2, 1, Ga, { bandLimited: true }), this.crossRight = new Mi(e2, t2, 1, Ga, { bandLimited: true });
    }
    render(e2, t2, s2, n2, i2) {
      let { line: r2, gains: a2, crossLeft: o2, crossRight: l2, dry: c2, wet: u2 } = this, { feedback: p2, reflectionCount: d2 } = this, h2 = r2.output, g2 = o2.output, A2 = l2.output;
      for (let m2 = 0; m2 < i2; m2++) {
        let i3 = this.inputStage2.process(this.inputStage1.process(this.lowPass.process(this.highPass.process(0.5 * (e2[m2] + t2[m2])))));
        r2.read(), r2.write(i3 + p2 * this.damping.process(h2[0]));
        let f2 = 0, y2 = 0;
        for (let e3 = 0; e3 < d2; e3 += 2) f2 += a2[e3] * h2[e3 + 1], y2 += a2[e3 + 1] * h2[e3 + 2];
        o2.read(), l2.read(), o2.write(f2), l2.write(y2), s2[m2] = e2[m2] * c2 + this.outputStageLeft.process(f2 + A2[0]) * u2, n2[m2] = t2[m2] * c2 + this.outputStageRight.process(y2 + g2[0]) * u2;
      }
    }
    clear() {
      super.clear(), this.crossLeft.clear(), this.crossRight.clear();
    }
    update() {
      let e2 = this.parameters, t2 = this.patternOffset + e2[0], s2 = La[t2], n2 = Wn(e2[3]), i2 = gi[e2[10]], r2 = s2.length / 2, a2 = n2 + hi(s2[2 * r2 - 2], e2[1]);
      this.reflectionCount = r2, this.line.setReadCount(1 + r2), this.gains.fill(0);
      for (let t3 = 0; t3 < r2; t3++) {
        let r3 = s2[2 * t3 + 1];
        this.line.setTap(t3 + 1, n2 + hi(s2[2 * t3], e2[1]) + 1), this.gains[t3] = Math.sign(r3) * Ai(Math.abs(r3) + i2);
      }
      this.line.setTap(0, a2), this.crossLeft.setTap(0, li[e2[2]]), this.crossRight.setTap(0, li[e2[2]]), this.feedback = Dn(e2[4]), this.damping.setLowPass(Xn(e2[12], this.sampleRate)), this.updateCommon(e2[5], e2[6], Na[t2], e2[11], e2[2] === 0);
    }
  };
  let za = { 0: [0, 5], 1: [0, 44], 2: [0, 10], 4: [1, 127], 5: [0, 52], 6: [34, 60], 9: [1, 127], 10: [0, 10], 11: [0, 3], 12: [1, 10] }, Ha = { ...za, 0: [0, 1] };
  var Ja = class extends Ka {
    defaults = [0, 19, 5, 16, 64, 0, 46, 0, 0, 32, 5, 0, 10, 0, 0, 0];
    ranges = za;
    constructor(e2, t2, s2) {
      super(e2, t2, s2, 0), this.reset();
    }
  }, Va = class extends Ka {
    defaults = [2, 7, 10, 16, 64, 3, 46, 0, 0, 32, 5, 2, 10, 0, 0, 0];
    ranges = za;
    constructor(e2, t2, s2) {
      super(e2, t2, s2, 0), this.reset();
    }
  }, ja = class extends Ka {
    defaults = [0, 15, 6, 2, 64, 0, 44, 0, 0, 32, 4, 3, 10, 0, 0, 0];
    ranges = Ha;
    constructor(e2, t2, s2) {
      super(e2, t2, s2, 6), this.reset();
    }
  }, Ya = class extends Ka {
    defaults = [1, 19, 8, 3, 64, 0, 47, 0, 0, 32, 6, 3, 10, 0, 0, 0];
    ranges = Ha;
    constructor(e2, t2, s2) {
      super(e2, t2, s2, 8), this.reset();
    }
  };
  let Wa = $n(127), $a = { 1: [1, 127], 2: [0, 52], 3: [34, 60], 9: [1, 127] };
  var Za = class extends Ua {
    constructor(e2, t2, s2) {
      super(e2, t2, s2, 2, Wa + 1, false);
    }
    render(e2, t2, s2, n2, i2) {
      let { line: r2, dry: a2, wet: o2 } = this, l2 = r2.output;
      for (let c2 = 0; c2 < i2; c2++) {
        let i3 = this.inputStage2.process(this.inputStage1.process(this.lowPass.process(this.highPass.process(0.5 * (e2[c2] + t2[c2])))));
        r2.read(), r2.write(i3 + this.damping.process(l2[0]));
        let u2 = 0.5 * l2[1];
        s2[c2] = e2[c2] * a2 + this.outputStageLeft.process(u2) * o2, n2[c2] = t2[c2] * a2 + this.outputStageRight.process(u2) * o2;
      }
    }
    update() {
      let e2 = this.parameters;
      this.line.setTap(0, $n(e2[0])), this.line.setTap(1, $n(e2[0]) + 1), this.damping.setLowPass(Cn(11025, this.sampleRate, En), Dn(e2[1])), this.updateCommon(e2[2], e2[3], Oa, e2[10], false);
    }
  };
  let Xa = [[2304, Ja], [2305, Va], [2560, ja], [2816, Ya], [5120, class extends Za {
    defaults = [63, 97, 0, 48, 0, 0, 0, 0, 0, 64, 2, 0, 0, 0, 0, 0];
    ranges = { ...$a, 10: [2, 2] };
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.reset();
    }
  }], [5121, class extends Za {
    defaults = [55, 105, 0, 50, 0, 0, 0, 0, 0, 64, 1, 0, 0, 0, 0, 0];
    ranges = { ...$a, 10: [1, 1] };
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.reset();
    }
  }], [5122, class extends Za {
    defaults = [43, 110, 14, 53, 0, 0, 0, 0, 0, 64, 0, 0, 0, 0, 0, 0];
    ranges = { ...$a, 10: [0, 0] };
    constructor(e2, t2, s2) {
      super(e2, t2, s2), this.reset();
    }
  }]], eo = [[256, Aa], [257, ma], [262, fa], [263, ya], [512, ba], [513, va], [514, Ia], [517, Ca], [518, ka], [519, wa], [768, Ea], [769, Ba], [1024, Sa], [1031, _a], [4096, Qa], [4352, xa], [4608, Da], [4864, Ma]], to = [[1280, Ni], [1536, Fi], [1792, qi], [2048, Gi], [16640, Er], [16641, Br], [16642, Or], [16648, Sr], [16896, Fr], [16897, qr], [16898, Gr], [16904, Ur], [17152, Lr], [17153, Tr], [17160, Rr], [17408, Kr], [17664, zr], [17920, Jr], [18176, Wr], [18432, cr], [18440, ur], [18688, Wi], [18944, $i], [19200, Xi], [19456, Ei], [19712, ki], [19968, fr]];
  new Map([[0, bn], ...eo]), new Map([[0, bn], ...eo, ...Xa, [16384, vn], ...to]), new Map([[0, vn], ...eo, ...Xa, ...to]);
  let so = new Float32Array(127), no = new Float32Array(127);
  for (let e2 = 1; e2 <= 127; e2++) {
    let t2 = (e2 - 1) / 126, s2 = e2 - 1;
    so[s2] = Math.cos(Math.PI / 2 * t2), no[s2] = Math.sin(Math.PI / 2 * t2);
  }
  let io = Math.SQRT1_2;
  (class extends class {
  } {
    return = 64;
    pan = 64;
    reset() {
      super.reset(), this.return = 64, this.pan = 64;
    }
    getSnapshot() {
      return { ...super.getSnapshot(), return: this.return, pan: this.pan };
    }
    applySnapshot(e2) {
      super.applySnapshot(e2), this.return = e2.return, this.pan = e2.pan;
    }
    mixSystemEffect(e2, t2, s2, n2) {
      let i2 = 1.5 * this.return / 64, r2 = Math.min(127, Math.max(1, this.pan)) - 1, a2 = so[r2] * i2, o2 = no[r2] * i2;
      for (let i3 = 0; i3 < n2; i3++) {
        let n3 = s2 + i3;
        e2[n3] += this.outputLeft[i3] * a2, t2[n3] += this.outputRight[i3] * o2;
      }
    }
    sendToBlock(e2, t2, s2, n2) {
      if (s2 === 0) return;
      let i2 = io * s2 / 64;
      for (let s3 = 0; s3 < n2; s3++) e2[s3] += this.outputLeft[s3] * i2, t2[s3] += this.outputRight[s3] * i2;
    }
  });
  (class extends class {
  } {
    constructor(e2, t2) {
      super("reverb", 256, 0, e2, t2);
    }
    process(e2, t2, s2, n2, i2, r2) {
      this.run(e2, t2, r2, false), this.mixSystemEffect(s2, n2, i2, r2);
    }
  });
  (class extends class {
  } {
    sendToReverb = 0;
    constructor(e2, t2) {
      super("chorus", 16640, 0, e2, t2);
    }
    reset() {
      super.reset(), this.sendToReverb = 0;
    }
    process(e2, t2, s2, n2, i2, r2, a2, o2) {
      this.run(e2, t2, o2, false), this.mixSystemEffect(s2, n2, a2, o2), this.sendToBlock(i2, r2, this.sendToReverb, o2);
    }
    setParameter(e2, t2) {
      if (e2 < 9) super.setParameter(e2, t2);
    }
    getSnapshot() {
      return { ...super.getSnapshot(), sendToReverb: this.sendToReverb };
    }
    applySnapshot(e2) {
      super.applySnapshot(e2), this.sendToReverb = e2.sendToReverb;
    }
  });
  (class extends class {
  } {
    sendToReverb = 0;
    sendToChorus = 0;
    insertion = true;
    part = 127;
    constructor(e2, t2) {
      super("variation", 1280, 16384, e2, t2);
    }
    get insertionMode() {
      return this.insertion;
    }
    set insertionMode(e2) {
      if (e2 !== this.insertion) this.clear();
      this.insertion = e2;
    }
    get partNumber() {
      return this.part;
    }
    set partNumber(e2) {
      if (e2 !== this.part && this.insertion) this.clear();
      this.part = e2;
    }
    reset() {
      super.reset(), this.insertionMode = true, this.partNumber = 127, this.sendToReverb = 0, this.sendToChorus = 0;
    }
    process(e2, t2, s2, n2, i2, r2, a2, o2, l2, c2) {
      this.run(e2, t2, c2, false), this.mixSystemEffect(s2, n2, l2, c2), this.sendToBlock(i2, r2, this.sendToChorus, c2), this.sendToBlock(a2, o2, this.sendToReverb, c2);
    }
    processInsertion(e2, t2, s2) {
      this.insert(e2, t2, s2);
    }
    getSnapshot() {
      return { ...super.getSnapshot(), insertionMode: this.insertionMode, partNumber: this.partNumber, sendToReverb: this.sendToReverb, sendToChorus: this.sendToChorus };
    }
    applySnapshot(e2) {
      super.applySnapshot(e2), this.insertionMode = e2.insertionMode, this.partNumber = e2.partNumber, this.sendToReverb = e2.sendToReverb, this.sendToChorus = e2.sendToChorus;
    }
  });
  (class extends class {
  } {
    part = 127;
    constructor(e2, t2) {
      super("insertion", 18688, 0, e2, t2);
    }
    get partNumber() {
      return this.part;
    }
    set partNumber(e2) {
      if (e2 !== this.part) this.clear();
      this.part = e2;
    }
    reset() {
      super.reset(), this.partNumber = 127;
    }
    processInsertion(e2, t2, s2) {
      this.insert(e2, t2, s2);
    }
    getSnapshot() {
      return { ...super.getSnapshot(), partNumber: this.partNumber };
    }
    applySnapshot(e2) {
      super.applySnapshot(e2), this.partNumber = e2.partNumber;
    }
  });
  let W = 32e3, ro = [323, 239, 143, 1], ao = { allpass1: 247, delay1: 827, allpass2: 506, delay2: 1695 }, oo = { allpass1: 267, delay1: 895, allpass2: 467, delay2: 1565 }, lo = [917, 378, 111, 77], co = { allpass1: 666, delay1: 1914, allpass2: 814, delay2: 2340 }, uo = { allpass1: 743, delay1: 2137, allpass2: 782, delay2: 2249 }, po = [[3, 20], [7, 585], [9, 478], [11, 562]], ho = [[3, 20], [7, 1895], [9, 1550], [11, 1821]], go = [{ inputGain: 1 / 8, diffuser: ro, diffuser4Allpass: false, left: { ...ao, damping: 0.25 }, right: { ...oo, damping: 0.484375 }, outLeft: [[4, 0], [7, 942], [9, 150], [11, 261]], outRight: [[4, 0], [7, 283], [9, 497], [11, 869]] }, { inputGain: 1 / 8, diffuser: lo, diffuser4Allpass: false, left: { ...co, damping: 0.125 }, right: { ...uo, damping: 0.484375 }, outLeft: po, outRight: ho }, { inputGain: 1 / 8, diffuser: lo, diffuser4Allpass: false, left: { ...co, damping: 0.484375 }, right: { ...uo, damping: 0.484375 }, outLeft: po, outRight: ho }, { inputGain: 1 / 4, diffuser: lo, diffuser4Allpass: false, left: { ...co, damping: 0.484375 }, right: { ...uo, damping: 0.484375 }, outLeft: [[5, 1550], [7, 1895], [9, 534], [11, 562]], outRight: [[5, 478], [7, 585], [9, 1730], [11, 1821]] }, { inputGain: 1 / 8, diffuser: [926, 381, 112, 1], diffuser4Allpass: true, left: { allpass1: 774, delay1: 2227, allpass2: 950, delay2: 2731, damping: 0.484375 }, right: { allpass1: 860, delay1: 2474, allpass2: 909, delay2: 1989, damping: 0.484375 }, outLeft: [[5, 1803], [7, 2212], [9, 618], [11, 384]], outRight: [[5, 556], [7, 682], [9, 2003], [11, 1734]] }, { inputGain: 1 / 8, diffuser: ro, diffuser4Allpass: true, left: { ...ao, damping: 0.125 }, right: { ...oo, damping: 0.25 }, outLeft: [[5, 459], [7, 942], [9, 150], [11, 261]], outRight: [[5, 138], [7, 283], [9, 497], [11, 869]] }];
  [0, 1, 2, 3].map((e2) => Math.max(...go.map((t2) => t2.diffuser[e2])));
  let Ao = (e2) => Math.max(...go.flatMap((t2) => [t2.left[e2], t2.right[e2]]));
  Ao("allpass1"), Ao("delay1"), Ao("allpass2"), Ao("delay2");
  let mo = [{ start: 1, end: 20, timeStart: 0.1, resolution: 0.1 }, { start: 20, end: 35, timeStart: 2, resolution: 0.2 }, { start: 35, end: 45, timeStart: 5, resolution: 0.5 }, { start: 45, end: 55, timeStart: 10, resolution: 1 }, { start: 55, end: 70, timeStart: 20, resolution: 2 }, { start: 70, end: 80, timeStart: 50, resolution: 5 }, { start: 80, end: 90, timeStart: 100, resolution: 10 }, { start: 90, end: 105, timeStart: 200, resolution: 20 }, { start: 105, end: 116, timeStart: 500, resolution: 50 }], fo = new Float64Array(116).fill(0.1);
  for (let e2 of mo) for (let t2 = e2.start; t2 < e2.end; t2++) fo[t2] = e2.timeStart + (t2 - e2.start) * e2.resolution;
  let yo = (127 / 128) ** 3, bo = yo / 0.49609375, vo = 63.00390625 / 128, Io = new Uint8Array([0, 1, 1, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9, 9, 10, 11, 12, 12, 13, 14, 15, 15, 16, 17, 18, 19, 19, 20, 21, 22, 23, 23, 24, 25, 26, 27, 28, 28, 29, 30, 31, 32, 33, 34, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 81, 82, 83, 84, 85, 86, 87, 89, 90, 91, 92, 93, 95, 96, 97, 98, 99, 101, 102, 103, 104, 106, 107, 108, 110, 111, 112, 114, 115, 116, 117, 119, 120, 122, 123, 124, 126, 127]), Co = new Uint8Array([127, 127, 126, 126, 125, 125, 125, 124, 124, 123, 123, 123, 122, 122, 121, 121, 120, 120, 119, 119, 119, 118, 118, 117, 117, 116, 116, 115, 115, 114, 114, 113, 113, 112, 112, 111, 111, 110, 110, 109, 109, 108, 108, 107, 106, 106, 105, 105, 104, 103, 103, 102, 102, 101, 100, 100, 99, 98, 98, 97, 96, 96, 95, 94, 94, 93, 92, 91, 91, 90, 89, 88, 88, 87, 86, 85, 84, 83, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 66, 65, 64, 63, 62, 60, 59, 58, 56, 55, 53, 52, 50, 49, 47, 45, 44, 42, 40, 38, 36, 34, 32, 30, 27, 25, 22, 20, 17, 14, 11, 7, 4, 0]);
  function $(e2) {
    return Io[e2] / 128;
  }
  function ko(e2) {
    return Co[e2] / 128;
  }
  function wo(e2) {
    return Co[127 - e2] / 128;
  }
  function Eo(e2) {
    return Math.floor(Math.min(1, Math.max(0, (e2 - 14) / 50)) * 127) / 128;
  }
  function Bo(e2) {
    return Math.floor(Math.min(1, Math.max(0, (114 - e2) / 50)) * 127) / 128;
  }
  function Z(e2) {
    return Math.max(-12, Math.min(12, e2 - 64));
  }
  function So(e2) {
    return Math.max(-1, Math.min(1, e2));
  }
  function _o(e2, t2) {
    return Math.max(-t2, Math.min(t2, e2));
  }
  let Qo = yo * 127 / 128;
  (class extends class {
  } {
    type = 0;
    defaults = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 127]);
    constructor(e2) {
      super(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      for (let r2 = 0; r2 < i2; r2++) s2[r2] = e2[r2] * Qo, n2[r2] = t2[r2] * Qo;
    }
    clear() {
    }
    update() {
    }
  });
  var xo = class {
    low;
    high;
    constructor(e2) {
      this.low = new Y(e2), this.high = new Y(e2);
    }
    setLow(e2, t2) {
      this.low.setLowShelf(e2, t2);
    }
    setHigh(e2, t2) {
      this.high.setHighShelf(e2, t2);
    }
    process(e2) {
      return this.high.process(this.low.process(e2));
    }
    clear() {
      this.low.clear(), this.high.clear();
    }
  };
  let Do = new Float32Array([191.25, 74.73, -11.6174, 189.79, 74.57, -10.7023, 188.61, 73.23, -9.6792, 187.46, 71.6, -8.5194, 186.45, 73.04, -7.8654, 185.46, 73.1, -6.8849, 184.73, 72.66, -5.9839, 184, 71.51, -4.8755, 183.29, 72.3, -3.9745, 182.7, 72.44, -3.0318, 182.23, 70.87, -1.9097, 181.76, 70.6, -0.9081, 181.39, 70.35, 0, 181.39, 70.35, 0.9224, 181.39, 70.35, 1.9311, 181.39, 70.35, 2.9895, 181.39, 70.35, 4.0012, 181.39, 70.35, 4.9685, 181.39, 70.35, 6.0029, 181.39, 70.35, 6.9757, 181.39, 70.35, 7.9808, 181.39, 70.35, 8.9204, 181.39, 70.35, 9.9421, 181.39, 70.35, 10.9792, 181.39, 70.35, 11.9055, 184.73, 108.74, -11.7206, 184, 107.69, -10.6527, 183.29, 107.9, -9.6792, 182.7, 110.47, -9.1631, 182.23, 107.32, -7.789, 181.76, 106.76, -6.7532, 181.36, 108.1, -6.0563, 180.99, 107.33, -4.9666, 180.67, 106.2, -3.8679, 180.36, 106.33, -2.8728, 180.11, 106.1, -1.8983, 179.88, 105.07, -0.7953, 179.66, 106.53, 0, 179.66, 106.53, 0.8183, 179.66, 106.53, 1.9172, 179.66, 106.53, 2.8925, 179.66, 106.53, 3.9072, 179.66, 106.53, 4.938, 179.66, 106.53, 5.8593, 179.66, 106.53, 6.8886, 179.66, 106.53, 7.8955, 179.66, 106.53, 8.9522, 179.66, 106.53, 9.8942, 179.66, 106.53, 10.9288, 179.66, 106.53, 11.9077, 181.36, 137.31, -11.718, 180.99, 137.99, -10.9476, 180.67, 136.35, -9.6792, 180.36, 136.51, -8.7214, 180.11, 136.15, -7.7219, 179.88, 134.66, -6.4661, 179.66, 136.7, -5.9162, 179.46, 136.3, -4.8066, 179.3, 135.85, -3.7179, 179.16, 135.74, -2.7745, 179.02, 136.63, -1.9591, 178.91, 136.17, -0.9238, 178.8, 136.65, 0, 178.8, 136.65, 0.8342, 178.8, 136.65, 1.9522, 178.8, 136.65, 2.9426, 178.8, 136.65, 3.9711, 178.8, 136.65, 5.0145, 178.8, 136.65, 5.9459, 178.8, 136.65, 6.9851, 178.8, 136.65, 8.0007, 178.8, 136.65, 9.0655, 178.8, 136.65, 10.0139, 178.8, 136.65, 11.0547, 178.8, 136.65, 12.039, 179.66, 156, -11.7316, 179.46, 155.26, -10.4576, 179.3, 155.69, -9.6708, 179.16, 154.83, -8.4375, 179.02, 156.46, -8.085, 178.91, 155.87, -6.9357, 178.8, 156.29, -6.0909, 178.71, 155.14, -4.7638, 178.63, 154.99, -3.7417, 178.55, 155.4, -2.8214, 178.5, 155.14, -1.9043, 178.41, 156.17, -0.9436, 199.41, 177.36, 0, 199.41, 177.36, 0.8607, 199.41, 177.36, 2.0103, 199.41, 177.36, 3.0254, 199.41, 177.36, 4.0767, 199.41, 177.36, 5.1406, 199.41, 177.36, 6.0882, 199.41, 177.36, 7.1436, 199.41, 177.36, 8.1733, 199.41, 177.36, 9.2511, 199.41, 177.36, 10.2098, 199.41, 177.36, 11.2607, 199.41, 177.36, 12.2535, 178.71, 167.87, -11.8684, 178.63, 166.95, -10.2079, 178.55, 167.9, -9.9175, 178.47, 168.31, -9.0597, 178.41, 168.55, -8.3507, 199.41, 189.66, -7.3897, 199.38, 188.57, -5.8669, 199.32, 189.16, -5.0783, 199.29, 188.42, -3.7152, 199.26, 188.15, -2.6909, 199.2, 189.7, -2.1442, 199.17, 189.72, -1.0279, 199.17, 188.56, 0, 199.17, 188.56, 0.8137, 199.17, 188.56, 1.9071, 199.17, 188.56, 2.8781, 199.17, 188.56, 3.8888, 199.17, 188.56, 4.916, 199.17, 188.56, 5.8344, 199.17, 188.56, 6.8608, 199.17, 188.56, 7.8652, 199.17, 188.56, 8.9196, 199.17, 188.56, 9.8597, 199.17, 188.56, 10.8924, 199.17, 188.56, 11.8699, 237.14, 93.95, -11.3902, 235.11, 96.4, -10.8686, 233.33, 95.19, -9.8861, 231.77, 91.2, -8.5561, 230.25, 93.43, -7.9402, 228.95, 91.58, -6.8173, 227.84, 91.34, -5.946, 226.76, 90.17, -4.8595, 225.86, 90.02, -3.9745, 224.98, 89.62, -2.9566, 224.11, 90.02, -1.9217, 223.59, 87.88, -0.9081, 222.94, 88.61, 0, 222.94, 88.61, 0.9187, 222.94, 88.61, 1.9238, 222.94, 88.61, 2.9788, 222.94, 88.61, 3.9877, 222.94, 88.61, 4.9526, 222.94, 88.61, 5.9846, 222.94, 88.61, 6.9555, 222.94, 88.61, 7.9588, 222.94, 88.61, 8.8969, 222.94, 88.61, 9.9171, 222.94, 88.61, 10.9529, 222.94, 88.61, 11.8782, 227.84, 135.29, -11.6121, 226.76, 134.49, -10.6014, 225.69, 138.09, -10.0747, 224.98, 134.56, -8.8308, 224.11, 135.23, -7.8603, 223.42, 136.46, -7.0684, 222.94, 133.69, -5.9491, 243.67, 150.82, -4.8309, 243.11, 151.4, -3.9183, 242.65, 150.47, -2.8728, 242.24, 150.13, -1.8983, 241.83, 149.79, -0.8074, 241.51, 150.61, 0, 241.51, 150.61, 0.8183, 241.51, 150.61, 1.9172, 241.51, 150.61, 2.8925, 241.51, 150.61, 3.9072, 241.51, 150.61, 4.938, 241.51, 150.61, 5.8593, 241.51, 150.61, 6.8886, 241.51, 150.61, 7.8955, 241.51, 150.61, 8.9522, 241.51, 150.61, 9.8942, 241.51, 150.61, 10.9288, 241.51, 150.61, 11.9077, 222.94, 168.36, -11.418, 243.62, 190.01, -10.7023, 243.11, 190.21, -9.8645, 242.65, 188.89, -8.7214, 242.19, 189.8, -7.8851, 241.83, 187.87, -6.6064, 241.51, 188.94, -5.9162, 241.2, 188.39, -4.8066, 240.93, 187.79, -3.7179, 240.7, 187.61, -2.7745, 240.48, 188.69, -1.9591, 240.3, 188.04, -0.9151, 240.12, 188.66, 0, 240.12, 188.66, 0.8342, 240.12, 188.66, 1.9522, 240.12, 188.66, 2.9426, 240.12, 188.66, 3.9711, 240.12, 188.66, 5.0145, 240.12, 188.66, 5.9459, 240.12, 188.66, 6.9851, 240.12, 188.66, 8.0007, 240.12, 188.66, 9.0655, 240.12, 188.66, 10.0139, 240.12, 188.66, 11.0547, 240.12, 188.66, 12.039, 241.51, 212.79, -11.7316, 241.2, 211.82, -10.4576, 240.93, 212.29, -9.6708, 240.7, 211.19, -8.4375, 240.48, 213.14, -8.085, 240.3, 212.38, -6.9357, 240.12, 212.86, -6.0909, 239.99, 211.43, -4.7638, 239.85, 211.03, -3.6835, 239.72, 211.68, -2.8214, 239.59, 212.96, -2.0171, 239.5, 212.58, -0.9436, 239.41, 212.93, 0, 239.41, 212.93, 0.8607, 239.41, 212.93, 2.0103, 239.41, 212.93, 3.0254, 239.41, 212.93, 4.0767, 239.41, 212.93, 5.1406, 239.41, 212.93, 6.0882, 239.41, 212.93, 7.1436, 239.41, 212.93, 8.1733, 239.41, 212.93, 9.2511, 239.41, 212.93, 10.2098, 239.41, 212.93, 11.2607, 239.41, 212.93, 12.2535, 239.99, 226.91, -11.8684, 239.81, 227.5, -11.0585, 239.72, 226.51, -9.6604, 239.59, 227.34, -9.0597, 239.5, 227.61, -8.3507, 239.41, 227.7, -7.3897, 239.37, 226.38, -5.8669, 239.28, 227.08, -5.0783, 239.24, 226.18, -3.7152, 239.19, 225.85, -2.6909, 239.1, 227.7, -2.1442, 239.06, 227.72, -1.0279, 239.06, 226.33, 0, 239.06, 226.33, 0.8137, 239.06, 226.33, 1.9071, 239.06, 226.33, 2.8781, 239.06, 226.33, 3.8888, 239.06, 226.33, 4.916, 239.06, 226.33, 5.8344, 239.06, 226.33, 6.8608, 239.06, 226.33, 7.8652, 239.06, 226.33, 8.9196, 239.06, 226.33, 9.8597, 239.06, 226.33, 10.8924, 239.06, 226.33, 11.8699, 283.81, 113.57, -11.1516, 281.21, 115.01, -10.5338, 278.67, 114.99, -9.6792, 276.47, 114.54, -8.7902, 274.59, 114.95, -8.02, 272.75, 113.09, -6.9144, 292.93, 128.91, -6.0595, 291.55, 124.69, -4.8428, 290.2, 124.79, -3.9745, 288.86, 124.52, -2.9657, 287.81, 122.88, -1.9217, 286.76, 122.63, -0.9165, 285.99, 121.67, 0, 285.99, 121.67, 0.9077, 285.99, 121.67, 1.9019, 285.99, 121.67, 2.9468, 285.99, 121.67, 3.947, 285.99, 121.67, 4.9046, 285.99, 121.67, 5.9296, 285.99, 121.67, 6.8946, 285.99, 121.67, 7.8925, 285.99, 121.67, 8.826, 285.99, 121.67, 9.8418, 285.99, 121.67, 10.8736, 285.99, 121.67, 11.7957, 292.93, 186.76, -11.94, 291.55, 180.96, -10.5485, 290.2, 180.74, -9.6792, 288.86, 182.01, -8.8706, 287.81, 180.56, -7.8603, 286.76, 179.98, -6.8439, 285.99, 178.13, -5.8415, 285.15, 178.8, -4.9526, 284.45, 177.28, -3.8679, 283.82, 176.43, -2.8421, 283.26, 176.63, -1.9259, 282.76, 174.97, -0.8074, 282.32, 175.91, 0, 282.32, 175.91, 0.8183, 282.32, 175.91, 1.9172, 282.32, 175.91, 2.8925, 282.32, 175.91, 3.9072, 282.32, 175.91, 4.938, 282.32, 175.91, 5.8593, 282.32, 175.91, 6.8886, 282.32, 175.91, 7.8955, 282.32, 175.91, 8.9522, 282.32, 175.91, 9.8942, 282.32, 175.91, 10.9288, 282.32, 175.91, 11.9077, 285.92, 221.23, -11.3151, 285.15, 223.96, -10.9017, 284.45, 221.81, -9.6792, 283.82, 220.59, -8.587, 283.26, 221.86, -7.8851, 282.76, 219.54, -6.6064, 282.26, 222.43, -6.0563, 281.89, 220.09, -4.8066, 281.52, 219.34, -3.7179, 281.21, 219.11, -2.7745, 280.91, 220.24, -1.9417, 280.66, 219.57, -0.9151, 280.42, 220.27, 0, 280.42, 220.27, 0.8342, 280.42, 220.27, 1.9522, 280.42, 220.27, 2.9426, 280.42, 220.27, 3.9711, 280.42, 220.27, 5.0145, 280.42, 220.27, 5.9459, 280.42, 220.27, 6.9851, 280.42, 220.27, 8.0007, 280.42, 220.27, 9.0655, 280.42, 220.27, 10.0139, 280.42, 220.27, 11.0547, 280.42, 220.27, 12.039, 282.26, 250.6, -12.1487, 281.89, 245.82, -10.0088, 281.52, 248.01, -9.6708, 281.21, 246.69, -8.4375, 280.91, 248.57, -7.9797, 280.66, 248.02, -6.9357, 280.42, 248.56, -6.0909, 280.24, 246.86, -4.7638, 280.06, 246.37, -3.6835, 279.87, 247.12, -2.8214, 279.69, 248.59, -2.0171, 279.57, 248.14, -0.9436, 279.45, 248.53, 0, 279.45, 248.53, 0.8607, 279.45, 248.53, 2.0103, 279.45, 248.53, 3.0254, 279.45, 248.53, 4.0767, 279.45, 248.53, 5.1406, 279.45, 248.53, 6.0882, 279.45, 248.53, 7.1436, 279.45, 248.53, 8.1733, 279.45, 248.53, 9.2511, 279.45, 248.53, 10.2098, 279.45, 248.53, 11.2607, 279.45, 248.53, 12.2535, 280.18, 266.49, -12.5377, 280, 265.61, -11.0585, 279.87, 264.43, -9.6604, 279.69, 265.39, -9.0597, 279.57, 265.69, -8.3507, 279.45, 265.78, -7.3897, 279.39, 264.23, -5.8669, 279.27, 265.03, -5.0783, 279.21, 263.97, -3.7152, 279.09, 265.6, -3.0486, 279.03, 265.72, -2.1442, 278.97, 265.73, -1.0279, 278.97, 264.11, 0, 278.97, 264.11, 0.8137, 278.97, 264.11, 1.9071, 278.97, 264.11, 2.8781, 278.97, 264.11, 3.8888, 278.97, 264.11, 4.916, 278.97, 264.11, 5.8344, 278.97, 264.11, 6.8608, 278.97, 264.11, 7.8652, 278.97, 264.11, 8.9196, 278.97, 264.11, 9.8597, 278.97, 264.11, 10.8924, 278.97, 264.11, 11.8699, 381.15, 142.36, -11.1283, 375.78, 146.31, -10.6425, 397.43, 157.54, -9.4624, 392.68, 158.6, -8.6795, 389.22, 156.45, -7.7992, 385.3, 158.31, -7.0191, 382.58, 154.86, -6.0206, 379.38, 153.75, -4.9582, 377.29, 150.43, -3.9745, 397.47, 166.41, -2.9753, 395.34, 164.46, -1.9344, 393.24, 164.39, -0.9255, 391.94, 161.33, 0, 391.94, 161.33, 0.9223, 391.94, 161.33, 1.9308, 391.94, 161.33, 2.989, 391.94, 161.33, 4.0006, 391.94, 161.33, 4.9679, 391.94, 161.33, 6.0022, 391.94, 161.33, 6.9749, 391.94, 161.33, 7.9799, 391.94, 161.33, 8.9195, 391.94, 161.33, 9.9411, 391.94, 161.33, 10.9781, 391.94, 161.33, 11.9044, 382.58, 230.37, -11.8267, 379.38, 230.53, -10.9202, 376.77, 230.98, -10.0931, 397.47, 246.28, -8.9127, 395.34, 244.77, -7.9362, 393.24, 244.4, -6.9414, 391.94, 240.82, -5.9839, 390.4, 238.09, -4.8755, 389.01, 236.29, -3.8168, 387.75, 236.26, -2.8818, 386.63, 235.89, -1.9097, 385.65, 233.81, -0.8023, 384.79, 235.28, 0, 384.79, 235.28, 0.8311, 384.79, 235.28, 1.9453, 384.79, 235.28, 2.9327, 384.79, 235.28, 3.9586, 384.79, 235.28, 4.9995, 384.79, 235.28, 5.9289, 384.79, 235.28, 6.9662, 384.79, 235.28, 7.9801, 384.79, 235.28, 9.0433, 384.79, 235.28, 9.9905, 384.79, 235.28, 11.0301, 384.79, 235.28, 12.0133, 391.94, 300.75, -11.5146, 390.4, 300.49, -10.6527, 389.01, 297.85, -9.494, 387.75, 299.2, -8.7611, 386.63, 298.56, -7.789, 385.65, 295.57, -6.5472, 384.79, 297.49, -5.8794, 383.94, 296.62, -4.777, 383.33, 294.41, -3.7179, 382.61, 296.3, -2.8509, 382.13, 295.5, -1.9417, 381.66, 294.41, -0.9065, 381.18, 295.4, 0, 381.18, 295.4, 0.8263, 381.18, 295.4, 1.9347, 381.18, 295.4, 2.9176, 381.18, 295.4, 3.9392, 381.18, 295.4, 4.9763, 381.18, 295.4, 5.9027, 381.18, 295.4, 6.937, 381.18, 295.4, 7.9483, 381.18, 295.4, 9.009, 381.18, 295.4, 9.9543, 381.18, 295.4, 10.992, 381.18, 295.4, 11.9736, 384.79, 336.58, -11.6242, 383.94, 334.89, -10.3642, 383.33, 335.21, -9.6708, 382.61, 333.72, -8.3527, 382.13, 335.25, -7.8757, 381.66, 334.41, -6.8415, 381.18, 335.13, -6.0031, 380.71, 335.74, -5.002, 380.35, 334.97, -3.8768, 380.12, 333.07, -2.7745, 379.76, 335.33, -2.0171, 379.53, 334.64, -0.9436, 379.3, 335.14, 0, 379.3, 335.14, 0.8607, 379.3, 335.14, 2.0103, 379.3, 335.14, 3.0254, 379.3, 335.14, 4.0767, 379.3, 335.14, 5.1406, 379.3, 335.14, 6.0882, 379.3, 335.14, 7.1436, 379.3, 335.14, 8.1733, 379.3, 335.14, 9.2511, 379.3, 335.14, 10.2098, 379.3, 335.14, 11.2607, 379.3, 335.14, 12.2535, 380.71, 361.09, -12.5377, 380.35, 359.75, -11.0585, 380.12, 358.01, -9.6604, 379.76, 359.29, -9.0597, 379.53, 359.66, -8.3507, 379.3, 359.73, -7.3897, 379.18, 357.5, -5.8669, 378.95, 358.19, -4.9075, 378.83, 357.05, -3.7152, 378.6, 359.31, -3.0486, 378.48, 359.46, -2.1442, 398.84, 379.9, -1.0279, 398.84, 377.59, 0, 398.84, 377.59, 0.8137, 398.84, 377.59, 1.9071, 398.84, 377.59, 2.8781, 398.84, 377.59, 3.8888, 398.84, 377.59, 4.916, 398.84, 377.59, 5.8344, 398.84, 377.59, 6.8608, 398.84, 377.59, 7.8652, 398.84, 377.59, 8.9196, 398.84, 377.59, 9.8597, 398.84, 377.59, 10.8924, 398.84, 377.59, 11.8699, 483.02, 194.84, -11.3533, 476.4, 191.81, -10.5159, 470.05, 186.24, -9.4513, 463.94, 184.61, -8.5608, 483.73, 201.11, -7.7617, 478.58, 199.93, -6.8731, 474.41, 196.98, -5.939, 470.34, 194.32, -4.9424, 466.38, 195.51, -4.0925, 485.91, 207.2, -2.9854, 482.73, 205.18, -1.9479, 480.38, 200.55, -0.9043, 478.06, 199.46, 0, 478.06, 199.46, 0.9184, 478.06, 199.46, 1.9232, 478.06, 199.46, 2.9779, 478.06, 199.46, 3.9865, 478.06, 199.46, 4.9512, 478.06, 199.46, 5.9831, 478.06, 199.46, 6.9537, 478.06, 199.46, 7.9569, 478.06, 199.46, 8.8949, 478.06, 199.46, 9.915, 478.06, 199.46, 10.9506, 478.06, 199.46, 11.8758, 474.41, 288.08, -11.5921, 470.34, 288.82, -10.8686, 466.38, 290.29, -10.103, 485.91, 305.11, -8.9571, 482.73, 303.98, -8.0172, 480.38, 295.15, -6.7134, 478.06, 295.71, -5.946, 475.78, 292.83, -4.8595, 473.91, 290.48, -3.8679, 472.05, 289.24, -2.8505, 470.4, 289.1, -1.8931, 469.13, 285.06, -0.8023, 467.69, 288.85, 0, 467.69, 288.85, 0.8279, 467.69, 288.85, 1.9382, 467.69, 288.85, 2.9226, 467.69, 288.85, 3.9456, 467.69, 288.85, 4.984, 467.69, 288.85, 5.9113, 467.69, 288.85, 6.9466, 467.69, 288.85, 7.9588, 467.69, 288.85, 9.0204, 467.69, 288.85, 9.9662, 467.69, 288.85, 11.0046, 467.69, 288.85, 11.9867, 478.06, 367.52, -11.4095, 475.78, 367.72, -10.6014, 473.72, 369.07, -9.8726, 472.05, 364.25, -8.6234, 470.4, 363.86, -7.6915, 468.95, 362.83, -6.6943, 467.69, 365.04, -6.0206, 487.38, 381.15, -4.777, 486.27, 379.84, -3.6932, 485.35, 379.48, -2.755, 484.62, 379.23, -1.9243, 483.7, 380.78, -0.9347, 483.16, 379.09, 0, 483.16, 379.09, 0.8263, 483.16, 379.09, 1.9347, 483.16, 379.09, 2.9176, 483.16, 379.09, 3.9392, 483.16, 379.09, 4.9763, 483.16, 379.09, 5.9027, 483.16, 379.09, 6.937, 483.16, 379.09, 7.9483, 483.16, 379.09, 9.009, 483.16, 379.09, 9.9543, 483.16, 379.09, 10.992, 483.16, 379.09, 11.9736, 467.69, 412.81, -12.0412, 487.38, 427.91, -10.3642, 486.27, 428.53, -9.5764, 485.35, 426.14, -8.3527, 484.43, 431.13, -8.2198, 483.7, 429.39, -7.0536, 483.16, 427.49, -6.0031, 482.44, 427.66, -4.9264, 481.9, 427.09, -3.8768, 481.54, 424.73, -2.7745, 481, 427.38, -2.0171, 480.64, 426.47, -0.9436, 480.29, 427.03, 0, 480.29, 427.03, 0.8607, 480.29, 427.03, 2.0103, 480.29, 427.03, 3.0254, 480.29, 427.03, 4.0767, 480.29, 427.03, 5.1406, 480.29, 427.03, 6.0882, 480.29, 427.03, 7.1436, 480.29, 427.03, 8.1733, 480.29, 427.03, 9.2511, 480.29, 427.03, 10.2098, 480.29, 427.03, 11.2607, 480.29, 427.03, 12.2535, 482.44, 458.79, -12.5377, 481.9, 456.27, -10.7802, 481.54, 454.89, -9.6604, 481, 455.64, -8.8099, 480.64, 456.72, -8.3507, 480.29, 456.73, -7.3897, 480.11, 454, -5.8669, 479.75, 454.77, -4.9075, 479.58, 453.36, -3.7152, 479.22, 456.02, -3.0486, 479.05, 456.17, -2.1442, 478.87, 456.12, -1.0279, 478.87, 453.34, 0, 478.87, 453.34, 0.8137, 478.87, 453.34, 1.9071, 478.87, 453.34, 2.8781, 478.87, 453.34, 3.8888, 478.87, 453.34, 4.916, 478.87, 453.34, 5.8344, 478.87, 453.34, 6.8608, 478.87, 453.34, 7.8652, 478.87, 453.34, 8.9196, 478.87, 453.34, 9.8597, 478.87, 453.34, 10.8924, 478.87, 453.34, 11.8699, 587.52, 238.39, -11.6174, 605.06, 257.95, -10.9075, 595.96, 245.97, -9.6792, 587.25, 239.54, -8.652, 606.11, 252.01, -7.7207, 599.08, 245.91, -6.7193, 592.29, 244, -5.8519, 585.72, 242.28, -4.9088, 604.36, 255.7, -3.9745, 599.19, 252.81, -2.9961, 594.15, 250.8, -1.9622, 591.07, 242.39, -0.8979, 609.32, 258.68, 0, 609.32, 258.68, 0.9221, 609.32, 258.68, 1.9305, 609.32, 258.68, 2.9885, 609.32, 258.68, 4, 609.32, 258.68, 4.9672, 609.32, 258.68, 6.0014, 609.32, 258.68, 6.974, 609.32, 258.68, 7.979, 609.32, 258.68, 8.9184, 609.32, 258.68, 9.9399, 609.32, 258.68, 10.9769, 609.32, 258.68, 11.9032, 592.29, 354.78, -11.346, 585.72, 358.55, -10.7598, 604.36, 376.55, -9.8885, 599.19, 374.45, -9.0041, 594.15, 373.9, -8.1037, 590.76, 360.59, -6.726, 609.32, 381.77, -5.9823, 605.92, 375.78, -4.8428, 602.88, 373.23, -3.8679, 600.18, 369.33, -2.8185, 597.52, 370.34, -1.9217, 595.47, 364.67, -0.7971, 593.45, 367.04, 0, 593.45, 367.04, 0.8114, 593.45, 367.04, 1.9019, 593.45, 367.04, 2.8707, 593.45, 367.04, 3.8793, 593.45, 367.04, 4.9046, 593.45, 367.04, 5.8215, 593.45, 367.04, 6.8464, 593.45, 367.04, 7.8495, 593.45, 367.04, 8.9027, 593.45, 367.04, 9.8418, 593.45, 367.04, 10.8736, 593.45, 367.04, 11.8502, 609.32, 472.77, -11.5101, 605.92, 469.82, -10.5485, 602.88, 468.41, -9.6792, 599.88, 466.41, -8.6618, 597.52, 466.21, -7.8603, 595.18, 461.78, -6.634, 593.45, 461.24, -5.8415, 591.45, 459.83, -4.7463, 610.76, 476.56, -3.6932, 609.3, 475.93, -2.755, 607.85, 478.76, -1.9632, 606.7, 477.14, -0.9258, 605.84, 475.02, 0, 605.84, 475.02, 0.8183, 605.84, 475.02, 1.9172, 605.84, 475.02, 2.8925, 605.84, 475.02, 3.9072, 605.84, 475.02, 4.938, 605.84, 475.02, 5.8593, 605.84, 475.02, 6.8886, 605.84, 475.02, 7.8955, 605.84, 475.02, 8.9522, 605.84, 475.02, 9.8942, 605.84, 475.02, 10.9288, 605.84, 475.02, 11.9077, 593.16, 524.07, -11.9315, 612.23, 537.73, -10.2685, 610.76, 537.94, -9.5764, 609.3, 534.7, -8.3527, 607.85, 539.94, -8.1101, 606.7, 538.38, -7.0536, 605.56, 539.2, -6.2035, 604.7, 535.89, -4.9264, 603.85, 534.57, -3.8151, 603.29, 531.98, -2.7745, 602.44, 534.91, -1.9812, 601.88, 533.95, -0.9436, 601.32, 534.56, 0, 601.32, 534.56, 0.8607, 601.32, 534.56, 2.0103, 601.32, 534.56, 3.0254, 601.32, 534.56, 4.0767, 601.32, 534.56, 5.1406, 601.32, 534.56, 6.0882, 601.32, 534.56, 7.1436, 601.32, 534.56, 8.1733, 601.32, 534.56, 9.2511, 601.32, 534.56, 10.2098, 601.32, 534.56, 11.2607, 601.32, 534.56, 12.2535, 604.7, 573.93, -12.2241, 603.85, 571.68, -10.7802, 603, 574.09, -10.5485, 602.44, 570.63, -8.8099, 601.88, 571.04, -8.1037, 601.32, 571.02, -7.1598, 600.76, 572.55, -6.5367, 600.48, 569.19, -4.9075, 600.21, 567.37, -3.7152, 599.65, 570.6, -3.0486, 599.37, 570.73, -2.1442, 599.1, 570.62, -1.0279, 599.1, 567.14, 0, 599.1, 567.14, 0.8137, 599.1, 567.14, 1.9071, 599.1, 567.14, 2.8781, 599.1, 567.14, 3.8888, 599.1, 567.14, 4.916, 599.1, 567.14, 5.8344, 599.1, 567.14, 6.8608, 599.1, 567.14, 7.8652, 599.1, 567.14, 8.9196, 599.1, 567.14, 9.8597, 599.1, 567.14, 10.8924, 599.1, 567.14, 11.8699, 784.15, 325.81, -12.0831, 766.2, 305.89, -10.7023, 782.92, 308.62, -9.4177, 769.06, 307.43, -8.7561, 784.51, 322.55, -7.8947, 771.54, 316.94, -6.9421, 788.4, 326.4, -5.9306, 778.51, 317.25, -4.8723, 794.26, 332.15, -3.9745, 784.77, 329.89, -3.0192, 777.88, 320.13, -1.9259, 796.08, 327.38, -0.9067, 789.31, 326.37, 0, 789.31, 326.37, 0.906, 789.31, 326.37, 1.8986, 789.31, 326.37, 2.9419, 789.31, 326.37, 3.9409, 789.31, 326.37, 4.8973, 789.31, 326.37, 5.9213, 789.31, 326.37, 6.8854, 789.31, 326.37, 7.8825, 789.31, 326.37, 8.8153, 789.31, 326.37, 9.8304, 789.31, 326.37, 10.8616, 789.31, 326.37, 11.8919, 788.4, 482.73, -11.7739, 778.51, 470, -10.6425, 794.26, 491.25, -9.8885, 784.77, 491.29, -9.1068, 777.88, 477.35, -7.8851, 795.51, 488.85, -6.8238, 789.31, 482.44, -5.8254, 783.24, 479.93, -4.891, 778.38, 473.42, -3.8679, 796.09, 488.67, -2.8266, 791.8, 486.76, -1.9048, 787.58, 483.01, -0.8045, 784.46, 482.88, 0, 784.46, 482.88, 0.8245, 784.46, 482.88, 1.9308, 784.46, 482.88, 2.912, 784.46, 482.88, 3.9322, 784.46, 482.88, 4.9679, 784.46, 482.88, 5.8932, 784.46, 482.88, 6.9263, 784.46, 482.88, 7.9367, 784.46, 482.88, 8.9966, 784.46, 482.88, 9.9411, 784.46, 482.88, 10.9781, 784.46, 482.88, 11.9592, 789.31, 605.93, -11.4683, 783.24, 605.11, -10.7023, 777.85, 603.79, -9.8814, 796.09, 613.52, -8.5194, 791.8, 613.61, -7.7603, 787.58, 607.98, -6.5723, 784.46, 610.59, -5.9839, 781.38, 603.46, -4.7463, 778.33, 601.08, -3.6674, 797.12, 622.74, -2.8326, 795.07, 621.22, -1.9453, 793.04, 618.93, -0.9169, 791.02, 620.66, 0, 791.02, 620.66, 0.8361, 791.02, 620.66, 1.9563, 791.02, 620.66, 2.9484, 791.02, 620.66, 3.9786, 791.02, 620.66, 5.0234, 791.02, 620.66, 5.9559, 791.02, 620.66, 6.9963, 791.02, 620.66, 8.0129, 791.02, 620.66, 9.0786, 791.02, 620.66, 10.0277, 791.02, 620.66, 11.0693, 791.02, 620.66, 12.0542, 784.46, 685.24, -11.4028, 781.38, 680.75, -10.2685, 778.33, 681.13, -9.4791, 797.12, 697.85, -8.2646, 795.07, 701.45, -7.8947, 793.04, 700.14, -6.9553, 791.02, 700.98, -6.1116, 789.52, 696.41, -4.8513, 788.03, 695.12, -3.8151, 786.54, 696.21, -2.8819, 785.56, 695.13, -1.9812, 784.58, 693.5, -0.9258, 783.6, 694.31, 0, 783.6, 694.31, 0.8443, 783.6, 694.31, 1.9743, 783.6, 694.31, 2.9741, 783.6, 694.31, 4.0114, 783.6, 694.31, 5.0626, 783.6, 694.31, 6.0002, 783.6, 694.31, 7.0457, 783.6, 694.31, 8.0667, 783.6, 694.31, 9.1365, 783.6, 694.31, 10.0889, 783.6, 694.31, 11.1336, 783.6, 694.31, 12.1211, 789.52, 748.17, -12.2241, 788.03, 743.52, -10.5105, 786.54, 746.49, -10.2595, 785.56, 742.92, -8.8099, 784.58, 743.26, -8.1037, 783.6, 743.04, -7.1598, 782.62, 744.88, -6.5367, 782.14, 740.28, -4.9075, 781.65, 737.75, -3.7152, 780.69, 741.87, -3.0486, 780.2, 741.94, -2.1442, 779.72, 741.69, -1.0279, 779.72, 737.05, 0, 779.72, 737.05, 0.8137, 779.72, 737.05, 1.9071, 779.72, 737.05, 2.8781, 779.72, 737.05, 3.8888, 779.72, 737.05, 4.916, 779.72, 737.05, 5.8344, 779.72, 737.05, 6.8608, 779.72, 737.05, 7.8652, 779.72, 737.05, 8.9196, 779.72, 737.05, 9.8597, 779.72, 737.05, 10.8924, 779.72, 737.05, 11.8699, 990.42, 417.53, -12.1334, 964.71, 398.09, -11.0072, 978.8, 398.41, -9.8238, 991.66, 391.15, -8.4201, 968.96, 391.19, -7.7145, 981.27, 408.29, -6.9833, 992.62, 418.85, -6.0206, 980.28, 397.76, -4.8325, 991.04, 415.02, -3.9745, 979.4, 403, -2.9416, 993.39, 410.32, -1.8875, 983.16, 402.26, -0.9012, 973.23, 399.65, 0, 973.23, 399.65, 0.9177, 973.23, 399.65, 1.9218, 973.23, 399.65, 2.9758, 973.23, 399.65, 3.9839, 973.23, 399.65, 4.9481, 973.23, 399.65, 5.9795, 973.23, 399.65, 6.9498, 973.23, 399.65, 7.9527, 973.23, 399.65, 8.8903, 973.23, 399.65, 9.9101, 973.23, 399.65, 10.9455, 973.23, 399.65, 11.9795, 992.62, 620.86, -12.0412, 980.28, 587.44, -10.5159, 991.04, 613.58, -9.8885, 979.4, 596.78, -8.7658, 993.39, 605.1, -7.6587, 983.16, 595.45, -6.6807, 973.23, 595.83, -5.939, 988.36, 609.97, -4.9424, 980.48, 598.64, -3.8121, 996.62, 612.44, -2.835, 989.75, 610.41, -1.9172, 983.85, 601.59, -0.7991, 978.89, 601.68, 0, 978.89, 601.68, 0.821, 978.89, 601.68, 1.9232, 978.89, 601.68, 2.9011, 978.89, 601.68, 3.9182, 978.89, 601.68, 4.9512, 978.89, 601.68, 5.8743, 978.89, 601.68, 6.9053, 978.89, 601.68, 7.9138, 978.89, 601.68, 8.9719, 978.89, 601.68, 9.915, 978.89, 601.68, 10.9506, 978.89, 601.68, 11.9305, 997.34, 775.97, -11.7988, 988.36, 769.18, -10.8686, 980.48, 752.77, -9.4772, 996.62, 769.22, -8.5561, 989.75, 769.76, -7.8335, 983.85, 757, -6.5091, 978.89, 760.54, -5.946, 995.95, 772.78, -4.7145, 991.02, 772.46, -3.7672, 987.77, 765.25, -2.7346, 983.76, 770.13, -1.9676, 980.58, 767.46, -0.9371, 978.22, 763.73, 0, 978.22, 763.73, 0.8361, 978.22, 763.73, 1.9563, 978.22, 763.73, 2.9484, 978.22, 763.73, 3.9786, 978.22, 763.73, 5.0234, 978.22, 763.73, 5.9559, 978.22, 763.73, 6.9963, 978.22, 763.73, 8.0129, 978.22, 763.73, 9.0786, 978.22, 763.73, 10.0277, 978.22, 763.73, 11.0693, 978.22, 763.73, 12.0542, 978.07, 867, -12.2728, 995.95, 869.01, -10.1701, 991.02, 875.08, -9.8609, 987.77, 862.15, -8.2646, 983.76, 871.49, -8.1367, 980.58, 868.22, -7.0776, 978.22, 863.59, -6.0206, 996.93, 878.55, -4.777, 994.55, 876.72, -3.7539, 992.19, 878.48, -2.8819, 990.62, 876.87, -1.9812, 989.07, 874.56, -0.9258, 987.52, 875.33, 0, 987.52, 875.33, 0.8443, 987.52, 875.33, 1.9743, 987.52, 875.33, 2.9741, 987.52, 875.33, 4.0114, 987.52, 875.33, 5.0626, 987.52, 875.33, 6.0002, 987.52, 875.33, 7.0457, 987.52, 875.33, 8.0667, 987.52, 875.33, 9.1365, 987.52, 875.33, 10.0889, 987.52, 875.33, 11.1336, 987.52, 875.33, 12.1211, 996.93, 942.99, -11.9214, 994.55, 938.48, -10.5105, 992.19, 941.78, -10.2595, 990.62, 935.52, -8.5671, 989.07, 937.13, -8.1037, 987.52, 936.57, -7.1598, 985.97, 938.59, -6.5367, 985.2, 932.67, -4.9075, 984.44, 929.36, -3.7152, 982.91, 934.24, -3.0486, 982.15, 934.19, -2.1442, 981.39, 933.74, -1.0279, 981.39, 927.92, 0, 981.39, 927.92, 0.8137, 981.39, 927.92, 1.9071, 981.39, 927.92, 2.8781, 981.39, 927.92, 3.8888, 981.39, 927.92, 4.916, 981.39, 927.92, 5.8344, 981.39, 927.92, 6.8608, 981.39, 927.92, 7.8652, 981.39, 927.92, 8.9196, 981.39, 927.92, 9.8597, 981.39, 927.92, 10.8924, 981.39, 927.92, 11.8699, 1197.62, 491.1, -11.94, 1202.14, 497.76, -10.97, 1206.16, 504.71, -10.0028, 1217.43, 491.47, -8.6709, 1220.34, 516.97, -8.1312, 1230.09, 504.66, -6.8108, 1232.19, 526.93, -6.1246, 1212.08, 502.55, -4.9544, 1221.14, 508.57, -3.9745, 1229.59, 515.04, -2.9634, 1214.3, 496.75, -1.8805, 1225.49, 503.3, -0.8952, 1236.06, 515.87, 0, 1236.06, 515.87, 0.9088, 1236.06, 515.87, 1.9041, 1236.06, 515.87, 2.9499, 1236.06, 515.87, 3.951, 1236.06, 515.87, 4.9093, 1236.06, 515.87, 5.935, 1236.06, 515.87, 6.9485, 1236.06, 515.87, 7.9418, 1236.06, 515.87, 8.833, 1236.06, 515.87, 9.8492, 1236.06, 515.87, 10.8814, 1236.06, 515.87, 11.9125, 1232.19, 785.44, -12.3571, 1212.08, 747.3, -10.9075, 1221.14, 753.5, -9.8885, 1229.59, 760.84, -8.8605, 1214.3, 741.9, -7.8241, 1225.49, 749.97, -6.8223, 1236.06, 761.28, -5.8519, 1223.16, 748.61, -4.8382, 1234.74, 762.53, -3.8679, 1223.73, 754.45, -2.8883, 1237.57, 765.47, -1.8813, 1228.21, 756.55, -0.8069, 1220.35, 756.88, 0, 1220.35, 756.88, 0.8314, 1220.35, 756.88, 1.946, 1220.35, 756.88, 2.9336, 1220.35, 756.88, 3.9598, 1220.35, 756.88, 5.0009, 1220.35, 756.88, 5.9305, 1220.35, 756.88, 6.9679, 1220.35, 756.88, 7.982, 1220.35, 756.88, 9.0454, 1220.35, 756.88, 9.9926, 1220.35, 756.88, 11.0324, 1220.35, 756.88, 12.0157, 1236.06, 954.53, -11.5447, 1223.16, 941.3, -10.5338, 1234.74, 958.23, -9.6792, 1223.73, 951.25, -8.7902, 1237.57, 959.34, -7.6231, 1228.21, 962.68, -7.0218, 1220.35, 955.92, -6.0595, 1236.29, 958.6, -4.6817, 1229.84, 950.85, -3.6406, 1223.49, 951.85, -2.8134, 1240.15, 970.16, -1.9309, 1235.11, 966.67, -0.9188, 1231.37, 962.01, 0, 1231.37, 962.01, 0.8196, 1231.37, 962.01, 1.9201, 1231.37, 962.01, 2.8967, 1231.37, 962.01, 3.9125, 1231.37, 962.01, 4.9444, 1231.37, 962.01, 5.8666, 1231.37, 962.01, 6.8966, 1231.37, 962.01, 7.9043, 1231.37, 962.01, 8.9617, 1231.37, 962.01, 9.9042, 1231.37, 962.01, 10.9393, 1231.37, 962.01, 11.9188, 1220.35, 1080.38, -12.1583, 1236.29, 1077.19, -10.069, 1229.84, 1075.76, -9.3788, 1223.49, 1067.54, -8.1733, 1240.15, 1095.41, -7.9149, 1235.11, 1092.35, -6.9761, 1231.37, 1086.08, -5.9306, 1226.43, 1086.23, -4.9467, 1223.99, 1075.68, -3.6932, 1241.31, 1098.36, -2.8326, 1238.86, 1096.18, -1.9453, 1236.43, 1093.46, -0.9258, 1234, 1094.03, 0, 1234, 1094.03, 0.8443, 1234, 1094.03, 1.9743, 1234, 1094.03, 2.9741, 1234, 1094.03, 4.0114, 1234, 1094.03, 5.0626, 1234, 1094.03, 6.0002, 1234, 1094.03, 7.0457, 1234, 1094.03, 8.0667, 1234, 1094.03, 9.1365, 1234, 1094.03, 10.0889, 1234, 1094.03, 11.1336, 1234, 1094.03, 12.1211, 1226.43, 1166.35, -12.6241, 1223.99, 1151.76, -10.249, 1241.31, 1176.28, -9.9798, 1238.86, 1170.02, -8.5671, 1236.43, 1169.83, -7.8635, 1234, 1170.46, -7.1598, 1231.6, 1171.08, -6.3179, 1230.4, 1164.95, -4.9075, 1229.2, 1160.61, -3.7152, 1226.82, 1166.25, -3.0486, 1225.64, 1165.4, -2.0578, 1224.46, 1164.91, -0.9844, 1223.28, 1166.17, 0, 1223.28, 1166.17, 0.9423, 1223.28, 1166.17, 2.1879, 1223.28, 1166.17, 3.2771, 1223.28, 1166.17, 4.3962, 1223.28, 1166.17, 5.5201, 1223.28, 1166.17, 6.5152, 1223.28, 1166.17, 7.6174, 1223.28, 1166.17, 8.6874, 1223.28, 1166.17, 9.8024, 1223.28, 1166.17, 10.7904, 1223.28, 1166.17, 11.8699, 1223.28, 1166.17, 12.8865, 1547.31, 632.14, -11.8684, 1585.66, 660.75, -10.8782, 1579.54, 656.38, -9.8589, 1574.07, 654.82, -8.881, 1569.15, 664.74, -8.1019, 1577.7, 644.49, -6.9114, 1573, 647.49, -5.9651, 1568.72, 651.34, -4.9975, 1564.79, 654.75, -3.9745, 1574.95, 639.33, -2.8594, 1576.41, 643.31, -1.8911, 1577.76, 649.33, -0.9065, 1584.12, 654.16, 0, 1584.12, 654.16, 0.9079, 1584.12, 654.16, 1.9023, 1584.12, 654.16, 2.9473, 1584.12, 654.16, 3.9477, 1584.12, 654.16, 4.9657, 1584.12, 654.16, 5.9306, 1584.12, 654.16, 6.9436, 1584.12, 654.16, 7.9364, 1584.12, 654.16, 8.8273, 1584.12, 654.16, 9.8431, 1584.12, 654.16, 10.875, 1584.12, 654.16, 11.9058, 1573, 963.51, -11.8757, 1568.72, 966.37, -10.9116, 1564.79, 968.7, -9.8885, 1572.17, 946.58, -8.5311, 1576.41, 964.65, -7.8883, 1577.76, 972.89, -6.9472, 1584.12, 968.89, -5.8433, 1587.64, 978.2, -4.8723, 1595.84, 977.46, -3.808, 1576.61, 968.88, -2.8633, 1587.06, 974.57, -1.8938, 1594.78, 983.27, -0.7953, 1583.4, 977.38, 0, 1583.4, 977.38, 0.8099, 1583.4, 977.38, 1.8986, 1583.4, 977.38, 2.866, 1583.4, 977.38, 3.8732, 1583.4, 977.38, 4.8973, 1583.4, 977.38, 5.8133, 1583.4, 977.38, 6.8372, 1583.4, 977.38, 7.8395, 1583.4, 977.38, 8.8919, 1583.4, 977.38, 9.8304, 1583.4, 977.38, 10.8616, 1583.4, 977.38, 11.8377, 1581.57, 1228.93, -11.7739, 1587.64, 1229.28, -10.6425, 1593.4, 1237.61, -9.6792, 1576.61, 1220.59, -8.6795, 1584.73, 1237.53, -7.8851, 1594.78, 1246.19, -6.8756, 1583.4, 1229.19, -5.8254, 1593.17, 1242.08, -4.7739, 1582.15, 1231.25, -3.7152, 1596, 1244.69, -2.7932, 1587.37, 1242.17, -1.9533, 1578.87, 1237.1, -0.9302, 1594.45, 1252, 0, 1594.45, 1252, 0.8381, 1594.45, 1252, 1.9606, 1594.45, 1252, 2.9546, 1594.45, 1252, 3.9865, 1594.45, 1252, 5.0329, 1594.45, 1252, 5.9666, 1594.45, 1252, 7.0082, 1594.45, 1252, 8.0259, 1594.45, 1252, 9.0926, 1594.45, 1252, 10.0425, 1594.45, 1252, 11.0849, 1594.45, 1252, 12.0704, 1581.15, 1396.92, -11.9214, 1593.17, 1396.53, -10.3548, 1582.15, 1393.07, -9.6604, 1596, 1402.3, -8.5194, 1587.37, 1404.65, -8.0498, 1578.87, 1399.52, -7.1032, 1594.45, 1412.25, -6.0393, 1588.15, 1402.95, -4.8686, 1581.93, 1398.66, -3.8312, 1577.82, 1390.34, -2.7834, 1595.04, 1408.23, -1.9097, 1590.94, 1404.34, -0.9081, 1586.87, 1404.74, 0, 1586.87, 1404.74, 0.8279, 1586.87, 1404.74, 1.9382, 1586.87, 1404.74, 2.9226, 1586.87, 1404.74, 3.9456, 1586.87, 1404.74, 4.984, 1586.87, 1404.74, 5.9113, 1586.87, 1404.74, 6.9466, 1586.87, 1404.74, 7.9588, 1586.87, 1404.74, 9.0204, 1586.87, 1404.74, 9.9662, 1586.87, 1404.74, 11.0046, 1586.87, 1404.74, 11.9867, 1588.15, 1506.49, -12.2954, 1581.93, 1497.38, -10.8519, 1577.82, 1490.31, -9.7088, 1595.04, 1502.84, -8.331, 1590.94, 1504.18, -7.8635, 1586.87, 1502.07, -6.9357, 1582.83, 1504.16, -6.3179, 1580.82, 1494.19, -4.74, 1576.83, 1498.75, -4.0391, 1595.6, 1517.02, -3.0486, 1593.6, 1515.49, -2.0578, 1591.6, 1514.44, -0.9844, 1589.61, 1515.65, 0, 1589.61, 1515.65, 0.9423, 1589.61, 1515.65, 2.1879, 1589.61, 1515.65, 3.2771, 1589.61, 1515.65, 4.3962, 1589.61, 1515.65, 5.5201, 1589.61, 1515.65, 6.5152, 1589.61, 1515.65, 7.6174, 1589.61, 1515.65, 8.6874, 1589.61, 1515.65, 9.8024, 1589.61, 1515.65, 10.7904, 1589.61, 1515.65, 11.8699, 1589.61, 1515.65, 12.8865, 1898.22, 801, -11.9093, 1940.84, 815.36, -10.8152, 1934.27, 805.33, -9.8932, 1904.73, 821.52, -9.2143, 1940.16, 828.69, -8.1031, 1934.63, 802.84, -6.935, 1944.82, 840.65, -6.1299, 1939.67, 821.55, -5.036, 1934.89, 803.56, -3.9339, 1961.73, 814.33, -2.9076, 1952.2, 814.83, -1.9642, 1947.54, 804.52, -0.8823, 1943.17, 810.66, 0, 1943.17, 810.66, 0.9163, 1943.17, 810.66, 2.0048, 1943.17, 810.66, 2.9718, 1943.17, 810.66, 3.9789, 1943.17, 810.66, 5.0028, 1943.17, 810.66, 6.0266, 1943.17, 810.66, 6.9905, 1943.17, 810.66, 8.0301, 1943.17, 810.66, 9.0347, 1943.17, 810.66, 10.0371, 1943.17, 810.66, 10.9357, 1943.17, 810.66, 11.9693, 1944.82, 1242.59, -12.2611, 1939.67, 1215.86, -11.0364, 1934.89, 1198.9, -9.9502, 1957.2, 1220.46, -8.9583, 1952.2, 1195.98, -7.7001, 1947.54, 1189.1, -6.6812, 1971.08, 1226.79, -5.9257, 1970.12, 1216.41, -4.8325, 1969.22, 1213.57, -3.8049, 1968.36, 1218.61, -2.8361, 1971.23, 1222.71, -1.8875, 1973.97, 1222.75, -0.8036, 1956.13, 1215.29, 0, 1956.13, 1215.29, 0.8204, 1956.13, 1215.29, 1.9218, 1956.13, 1215.29, 2.8991, 1956.13, 1215.29, 3.9156, 1956.13, 1215.29, 4.9481, 1956.13, 1215.29, 5.8708, 1956.13, 1215.29, 6.9014, 1956.13, 1215.29, 7.9095, 1956.13, 1215.29, 8.9673, 1956.13, 1215.29, 9.9101, 1956.13, 1215.29, 10.9455, 1956.13, 1215.29, 11.9252, 1971.08, 1537.88, -11.7595, 1966.15, 1536.84, -10.766, 1965.36, 1550.48, -10.103, 1968.36, 1544.42, -8.9758, 1971.23, 1532.39, -7.6587, 1973.97, 1550.83, -6.9795, 1956.13, 1529.2, -5.939, 1962.56, 1527.46, -4.74, 1968.75, 1535.76, -3.6875, 1955.21, 1525.97, -2.7985, 1964.67, 1544.32, -1.9576, 1977.15, 1548.72, -0.9114, 1964.04, 1551.29, 0, 1964.04, 1551.29, 0.849, 1964.04, 1551.29, 1.9846, 1964.04, 1551.29, 2.9888, 1964.04, 1551.29, 4.0301, 1964.04, 1551.29, 5.085, 1964.04, 1551.29, 6.0254, 1964.04, 1551.29, 7.0738, 1964.04, 1551.29, 8.0973, 1964.04, 1551.29, 9.1694, 1964.04, 1551.29, 10.1236, 1964.04, 1551.29, 11.1701, 1964.04, 1551.29, 12.1591, 1956.13, 1724.4, -11.7988, 1962.56, 1717.03, -10.249, 1968.75, 1733.79, -9.5551, 1955.21, 1719.2, -8.5426, 1964.67, 1743.14, -8.0759, 1977.15, 1747.81, -6.8944, 1964.04, 1750.04, -6.2564, 1957.58, 1723.26, -4.7145, 1969.8, 1740.43, -3.7672, 1963.43, 1729.44, -2.7346, 1975.37, 1758.72, -2.0292, 1969.08, 1752.41, -0.9491, 1965.95, 1740.68, 0, 1965.95, 1740.68, 0.8279, 1965.95, 1740.68, 1.9382, 1965.95, 1740.68, 2.9226, 1965.95, 1740.68, 3.9456, 1965.95, 1740.68, 4.984, 1965.95, 1740.68, 5.9113, 1965.95, 1740.68, 6.9466, 1965.95, 1740.68, 7.9588, 1965.95, 1740.68, 9.0204, 1965.95, 1740.68, 9.9662, 1965.95, 1740.68, 11.0046, 1965.95, 1740.68, 11.9867, 1954.37, 1861.41, -12.7184, 1969.8, 1861.38, -10.5684, 1960.26, 1864.15, -10.3452, 1975.37, 1873.73, -8.8786, 1969.08, 1874.37, -8.4294, 1965.95, 1861.12, -6.9357, 1959.75, 1862.62, -6.3179, 1977.64, 1870.7, -4.74, 1971.46, 1875.19, -4.0391, 1968.39, 1870.31, -2.9316, 1965.33, 1869.18, -2.0578, 1962.29, 1867.35, -0.9844, 1959.26, 1868.31, 0, 1959.26, 1868.31, 0.9423, 1959.26, 1868.31, 2.1879, 1959.26, 1868.31, 3.2771, 1959.26, 1868.31, 4.3962, 1959.26, 1868.31, 5.5201, 1959.26, 1868.31, 6.5152, 1959.26, 1868.31, 7.6174, 1959.26, 1868.31, 8.6874, 1959.26, 1868.31, 9.8024, 1959.26, 1868.31, 10.7904, 1959.26, 1868.31, 11.8699, 1959.26, 1868.31, 12.8865, 2453.5, 1007.33, -11.7862, 2408.1, 1017.55, -11.1605, 2420.7, 1030.11, -10.103, 2431.52, 1042.27, -9.0799, 2481.98, 1026.39, -7.9315, 2445.15, 1007.64, -6.9586, 2452.88, 1014.44, -5.9236, 2468.46, 1017.02, -4.9004, 2474.14, 1028.99, -3.93, 2487.21, 1032.01, -2.9086, 2466.22, 1020.75, -1.9799, 2478.59, 1030.81, -0.9995, 2459.52, 1020.3, 0, 2459.52, 1020.3, 0.9946, 2459.52, 1020.3, 1.9713, 2459.52, 1020.3, 2.9248, 2459.52, 1020.3, 3.9192, 2459.52, 1020.3, 4.9316, 2459.52, 1020.3, 5.9452, 2459.52, 1020.3, 6.948, 2459.52, 1020.3, 7.9741, 2459.52, 1020.3, 8.9295, 2459.52, 1020.3, 9.9256, 2459.52, 1020.3, 10.9396, 2459.52, 1020.3, 11.9545, 2452.88, 1530.49, -12.1136, 2468.46, 1514.08, -10.8054, 2474.14, 1534.68, -9.9355, 2487.21, 1533.72, -8.8287, 2466.22, 1526.06, -7.998, 2478.59, 1521.98, -6.8108, 2489.94, 1531.36, -5.7688, 2471.24, 1520.83, -4.7656, 2488.65, 1531.39, -3.7336, 2477.56, 1525.94, -2.7661, 2473.27, 1518.95, -1.8255, 2463.15, 1535.13, -0.9923, 2490.8, 1546.23, 0, 2490.8, 1546.23, 0.8124, 2490.8, 1546.23, 1.9041, 2490.8, 1546.23, 2.8738, 2490.8, 1546.23, 3.8832, 2490.8, 1546.23, 4.9093, 2490.8, 1546.23, 5.8269, 2490.8, 1546.23, 6.8523, 2490.8, 1546.23, 7.856, 2490.8, 1546.23, 8.9096, 2490.8, 1546.23, 9.8492, 2490.8, 1546.23, 10.8814, 2490.8, 1546.23, 11.8583, 2489.94, 1936.35, -11.703, 2471.24, 1922.58, -10.7023, 2488.65, 1931.48, -9.5878, 2477.56, 1925.56, -8.652, 2473.27, 1918.23, -7.6937, 2489.19, 1944.55, -6.7406, 2484.86, 1957.2, -6.0206, 2486.52, 1933.5, -4.6682, 2488.12, 1931.63, -3.6586, 2489.65, 1940.98, -2.777, 2491.14, 1958.86, -1.9622, 2474.74, 1935.75, -0.9132, 2481.78, 1946.98, 0, 2481.78, 1946.98, 0.8314, 2481.78, 1946.98, 1.946, 2481.78, 1946.98, 2.9336, 2481.78, 1946.98, 3.9598, 2481.78, 1946.98, 5.0009, 2481.78, 1946.98, 5.9305, 2481.78, 1946.98, 6.9679, 2481.78, 1946.98, 7.982, 2481.78, 1946.98, 9.0454, 2481.78, 1946.98, 9.9926, 2481.78, 1946.98, 11.0324, 2481.78, 1946.98, 12.0157, 2484.86, 2204.32, -12.0412, 2486.52, 2169.68, -10.0278, 2488.12, 2183.48, -9.446, 2489.65, 2185.87, -8.4482, 2491.14, 2211.69, -8.1037, 2474.74, 2187, -6.9144, 2481.78, 2195.33, -5.9626, 2488.63, 2202.7, -4.8873, 2472.86, 2192.56, -3.8487, 2484.84, 2201.26, -2.8449, 2474.53, 2195.06, -1.9911, 2486.3, 2208.29, -0.9491, 2476.14, 2206.53, 0, 2476.14, 2206.53, 0.8665, 2476.14, 2206.53, 2.0231, 2476.14, 2206.53, 3.0436, 2476.14, 2206.53, 4.1, 2476.14, 2206.53, 5.1682, 2476.14, 2206.53, 6.1194, 2476.14, 2206.53, 7.1783, 2476.14, 2206.53, 8.211, 2476.14, 2206.53, 9.2916, 2476.14, 2206.53, 10.2526, 2476.14, 2206.53, 11.3057, 2476.14, 2206.53, 12.3002, 2488.63, 2358.88, -12.0412, 2472.86, 2344.7, -10.9309, 2484.84, 2356.92, -10.0489, 2474.53, 2340.11, -8.6205, 2486.3, 2361.15, -8.1648, 2476.14, 2358.35, -7.4734, 2492.76, 2365.43, -6.1045, 2482.69, 2365.65, -5.333, 2477.71, 2354.85, -4.0391, 2472.75, 2347.7, -2.9316, 2489.07, 2366.55, -2.0578, 2484.13, 2363.26, -0.9844, 2479.22, 2363.52, 0, 2479.22, 2363.52, 0.9016, 2479.22, 2363.52, 2.0996, 2479.22, 2363.52, 3.1522, 2479.22, 2363.52, 4.2379, 2479.22, 2363.52, 5.3324, 2479.22, 2363.52, 6.3043, 2479.22, 2363.52, 7.3837, 2479.22, 2363.52, 8.4341, 2479.22, 2363.52, 9.5311, 2479.22, 2363.52, 10.5049, 2479.22, 2363.52, 11.5706, 2479.22, 2363.52, 12.5758, 3081.49, 1249.9, -11.5077, 2966.39, 1275.68, -11.0458, 3007.2, 1253.18, -9.8264, 3043.55, 1229.7, -8.652, 3091.22, 1289.99, -7.8893, 3084.32, 1279.51, -6.8308, 3078.24, 1284.17, -5.9259, 3072.85, 1282.28, -4.9619, 3068.03, 1273.57, -3.9305, 3102.03, 1301.03, -2.9813, 3096.3, 1292.62, -1.9439, 3091.1, 1295.46, -0.9916, 3086.35, 1297.15, 0, 3086.35, 1297.15, 0.9936, 3086.35, 1297.15, 1.9695, 3086.35, 1297.15, 2.9971, 3086.35, 1297.15, 3.9827, 3086.35, 1297.15, 4.9871, 3086.35, 1297.15, 5.9936, 3086.35, 1297.15, 6.9901, 3086.35, 1297.15, 8.0105, 3086.35, 1297.15, 8.9235, 3086.35, 1297.15, 9.9192, 3086.35, 1297.15, 10.9329, 3086.35, 1297.15, 11.9476, 3078.24, 1898.1, -11.7601, 3072.85, 1902.59, -10.8719, 3108.37, 1920.87, -9.7586, 3102.03, 1927.3, -8.8949, 3096.3, 1911.06, -7.7871, 3091.1, 1922.99, -6.9401, 3086.35, 1925.28, -5.9668, 3093.36, 1914.74, -4.9055, 3088.88, 1916.38, -3.8521, 3095.29, 1932.52, -2.9911, 3101.27, 1925.28, -1.8505, 3106.88, 1951.62, -0.9944, 3094.91, 1932.49, 0, 3094.91, 1932.49, 0.8196, 3094.91, 1932.49, 1.9201, 3094.91, 1932.49, 2.8967, 3094.91, 1932.49, 3.9125, 3094.91, 1932.49, 4.9444, 3094.91, 1932.49, 5.8666, 3094.91, 1932.49, 6.8966, 3094.91, 1932.49, 7.9043, 3094.91, 1932.49, 8.9617, 3094.91, 1932.49, 9.9042, 3094.91, 1932.49, 10.9393, 3094.91, 1932.49, 11.9188, 3086.35, 2404.98, -11.6766, 3082, 2412.78, -10.7802, 3088.88, 2380.51, -9.2869, 3095.29, 2415.25, -8.7321, 3101.27, 2429.82, -7.8476, 3106.88, 2434.26, -6.7612, 3094.91, 2427.93, -5.9306, 3109.88, 2429.13, -4.7702, 3098.41, 2418.22, -3.7417, 3112.61, 2444.73, -2.8161, 3110.48, 2444.84, -1.9464, 3108.43, 2438.83, -0.9151, 3106.43, 2446.38, 0, 3106.43, 2446.38, 0.8333, 3106.43, 2446.38, 1.9503, 3106.43, 2446.38, 2.9398, 3106.43, 2446.38, 3.9676, 3106.43, 2446.38, 5.0103, 3106.43, 2446.38, 5.9411, 3106.43, 2446.38, 6.9797, 3106.43, 2446.38, 7.9949, 3106.43, 2446.38, 9.0592, 3106.43, 2446.38, 10.0073, 3106.43, 2446.38, 11.0478, 3106.43, 2446.38, 12.0318, 3121.87, 2760.38, -11.7739, 3109.88, 2729.8, -10.3432, 3098.41, 2736.48, -9.7623, 3112.61, 2749.47, -8.6205, 3110.48, 2758.58, -8.0083, 3108.43, 2752.67, -6.9357, 3106.43, 2758.4, -6.0811, 3104.5, 2756.06, -4.9075, 3111.02, 2751.83, -3.7817, 3117.38, 2755.41, -2.7932, 3123.61, 2766.53, -1.9156, 3107.18, 2754.38, -0.9114, 3113.4, 2773.2, 0, 3113.4, 2773.2, 0.849, 3113.4, 2773.2, 1.9846, 3113.4, 2773.2, 2.9888, 3113.4, 2773.2, 4.0301, 3113.4, 2773.2, 5.085, 3113.4, 2773.2, 6.0254, 3113.4, 2773.2, 7.0738, 3113.4, 2773.2, 8.0973, 3113.4, 2773.2, 9.1694, 3113.4, 2773.2, 10.1236, 3113.4, 2773.2, 11.1701, 3113.4, 2773.2, 12.1591, 3104.5, 2953.61, -12.4582, 3111.02, 2937.02, -10.3432, 3117.38, 2944.55, -9.4849, 3123.61, 2948.61, -8.3699, 3107.18, 2944.52, -7.9081, 3113.4, 2960.73, -7.2249, 3127.53, 2963.43, -5.8962, 3111.49, 2961.23, -5.1413, 3125.44, 2968.57, -3.8891, 3117.51, 2960.66, -2.9316, 3109.64, 2954.67, -1.9722, 3123.4, 2972.09, -0.9844, 3115.59, 2970.91, 0, 3115.59, 2970.91, 0.9016, 3115.59, 2970.91, 2.0996, 3115.59, 2970.91, 3.1522, 3115.59, 2970.91, 4.2379, 3115.59, 2970.91, 5.3324, 3115.59, 2970.91, 6.3043, 3115.59, 2970.91, 7.3837, 3115.59, 2970.91, 8.4341, 3115.59, 2970.91, 9.5311, 3115.59, 2970.91, 10.5049, 3115.59, 2970.91, 11.5706, 3115.59, 2970.91, 12.5758, 3856.88, 1579.07, -11.7089, 3842.43, 1585.03, -10.7899, 3901.46, 1613.55, -9.7111, 3886.01, 1587.68, -8.6484, 3933.87, 1639.65, -7.8795, 3886.55, 1633.93, -6.977, 3928.16, 1631.78, -5.8859, 3936.56, 1639.51, -4.8465, 3897.52, 1632.29, -3.9555, 3906.79, 1636.16, -2.9063, 3915.01, 1648.5, -1.9265, 3944.51, 1650.52, -0.9621, 3950, 1665.73, 0, 3950, 1665.73, 0.9668, 3950, 1665.73, 1.9191, 3950, 1665.73, 2.9245, 3950, 1665.73, 3.9562, 3950, 1665.73, 4.9363, 3950, 1665.73, 5.9727, 3950, 1665.73, 6.9904, 3950, 1665.73, 7.9832, 3950, 1665.73, 8.9109, 3950, 1665.73, 9.8811, 3950, 1665.73, 10.9878, 3950, 1665.73, 11.9692, 3898.49, 2442.41, -11.8944, 3936.56, 2474.41, -11.0385, 3897.52, 2424.59, -9.8791, 3906.79, 2448.16, -8.9716, 3915.01, 2474.58, -8.0956, 3944.51, 2447.44, -6.8442, 3950, 2468.53, -5.9255, 3919.51, 2440.77, -4.8525, 3944.97, 2444.95, -3.8338, 3949.75, 2477.96, -2.9333, 3940.72, 2447.14, -1.8161, 3962.62, 2482.52, -0.9658, 3953.78, 2482.13, 0, 3953.78, 2482.13, 0.8279, 3953.78, 2482.13, 1.9382, 3953.78, 2482.13, 2.9226, 3953.78, 2482.13, 3.9456, 3953.78, 2482.13, 4.984, 3953.78, 2482.13, 5.9113, 3953.78, 2482.13, 6.9466, 3953.78, 2482.13, 7.9588, 3953.78, 2482.13, 9.0204, 3953.78, 2482.13, 9.9662, 3953.78, 2482.13, 11.0046, 3953.78, 2482.13, 11.9867, 3950, 3115.35, -11.9954, 3919.51, 3102.63, -11.1285, 3944.97, 3071.77, -9.6061, 3949.75, 3111.89, -8.889, 3940.72, 3110.7, -8.0411, 3962.62, 3116.31, -6.8818, 3953.78, 3121.69, -6.0206, 3945.47, 3106, -4.8459, 3953.47, 3090.82, -3.7187, 3945.6, 3114.88, -2.8601, 3953.19, 3131.56, -1.9777, 3960.45, 3141.46, -0.941, 3956.64, 3123.06, 0, 3956.64, 3123.06, 0.826, 3956.64, 3123.06, 1.934, 3956.64, 3123.06, 2.9166, 3956.64, 3123.06, 3.938, 3956.64, 3123.06, 4.9748, 3956.64, 3123.06, 5.901, 3956.64, 3123.06, 6.9351, 3956.64, 3123.06, 7.9463, 3956.64, 3123.06, 9.0069, 3956.64, 3123.06, 9.9519, 3956.64, 3123.06, 10.9896, 3956.64, 3123.06, 11.9711, 3953.78, 3513.83, -12.0412, 3945.47, 3487.29, -10.582, 3953.47, 3492.87, -9.6738, 3945.6, 3496.67, -8.6805, 3953.19, 3528.54, -8.1985, 3960.45, 3534.62, -7.1032, 3956.64, 3514.87, -5.9997, 3963.58, 3530.11, -4.9296, 3959.86, 3515.73, -3.7976, 3956.24, 3511.78, -2.8041, 3952.72, 3519.73, -1.9622, 3949.28, 3525.39, -0.9555, 3959.33, 3521.25, 0, 3959.33, 3521.25, 0.8314, 3959.33, 3521.25, 1.946, 3959.33, 3521.25, 2.9336, 3959.33, 3521.25, 3.9598, 3959.33, 3521.25, 5.0009, 3959.33, 3521.25, 5.9305, 3959.33, 3521.25, 6.9679, 3959.33, 3521.25, 7.982, 3959.33, 3521.25, 9.0454, 3959.33, 3521.25, 9.9926, 3959.33, 3521.25, 11.0324, 3959.33, 3521.25, 12.0157, 3963.58, 3777.97, -12.5516, 3959.86, 3753.5, -10.7023, 3956.24, 3752.33, -9.8219, 3952.72, 3747.43, -8.6805, 3949.28, 3766.69, -8.5194, 3959.33, 3757.67, -6.9833, 3955.88, 3772.8, -6.3903, 3965.68, 3769.2, -4.9538, 3952.51, 3748.64, -3.7417, 3962.22, 3759.33, -2.8161, 3971.78, 3774.15, -1.9722, 3958.84, 3765.24, -0.941, 3968.32, 3784.31, 0, 3968.32, 3784.31, 0.9016, 3968.32, 3784.31, 2.0996, 3968.32, 3784.31, 3.1522, 3968.32, 3784.31, 4.2379, 3968.32, 3784.31, 5.3324, 3968.32, 3784.31, 6.3043, 3968.32, 3784.31, 7.3837, 3968.32, 3784.31, 8.4341, 3968.32, 3784.31, 9.5311, 3968.32, 3784.31, 10.5049, 3968.32, 3784.31, 11.5706, 3968.32, 3784.31, 12.5758, 4884.79, 2059.54, -11.9495, 4833.16, 1957.5, -10.4822, 4875.49, 2035.37, -9.7791, 4832.37, 1967.38, -8.5943, 4868.8, 2009.93, -7.7957, 4842.93, 2052.39, -6.9963, 4873.54, 2050.06, -6.0206, 4908.85, 2078.48, -4.9627, 4931.97, 2052.73, -3.925, 4908.09, 2048.88, -2.9583, 4935.13, 2069.06, -1.9439, 4913.86, 2056.65, -0.9369, 4937.59, 2086.8, 0, 4937.59, 2086.8, 0.9435, 4937.59, 2086.8, 1.9551, 4937.59, 2086.8, 3.0034, 4937.59, 2086.8, 4.0017, 4937.59, 2086.8, 5.0097, 4937.59, 2086.8, 6.0132, 4937.59, 2086.8, 7.0021, 4937.59, 2086.8, 8.0095, 4937.59, 2086.8, 8.9122, 4937.59, 2086.8, 9.9861, 4937.59, 2086.8, 10.9417, 4937.59, 2086.8, 12.0051, 4936.16, 3040.74, -11.5558, 4908.85, 3063.97, -10.766, 4885.26, 3066.67, -9.8591, 4959.13, 3073.25, -8.7168, 4935.13, 3100.57, -7.9928, 4913.86, 3082.42, -6.9775, 4937.59, 3095.11, -5.9068, 4918.43, 3098.84, -5.0096, 4939.57, 3108.83, -3.9134, 4922.13, 3122.66, -3.0334, 4936.59, 3091.53, -1.9375, 4954.35, 3129.05, -0.947, 4966.66, 3129.11, 0, 4966.66, 3129.11, 0.8137, 4966.66, 3129.11, 1.9071, 4966.66, 3129.11, 2.8781, 4966.66, 3129.11, 3.8888, 4966.66, 3129.11, 4.916, 4966.66, 3129.11, 5.8344, 4966.66, 3129.11, 6.8608, 4966.66, 3129.11, 7.8652, 4966.66, 3129.11, 8.9196, 4966.66, 3129.11, 9.8597, 4966.66, 3129.11, 10.8924, 4966.66, 3129.11, 11.8699, 4937.59, 3898.28, -11.8982, 4918.43, 3863.76, -10.7217, 4939.57, 3912.88, -9.9493, 4922.13, 3891.55, -8.842, 4936.59, 3898.26, -7.9546, 4954.35, 3942.93, -7.0879, 4966.66, 3918.64, -5.8669, 4950.66, 3934.66, -4.9343, 4931.86, 3902.42, -3.8257, 4943.67, 3919.16, -2.8449, 4951.17, 3904.7, -1.9156, 4961.88, 3932.38, -0.9219, 4968.7, 3928.73, 0, 4968.7, 3928.73, 0.818, 4968.7, 3928.73, 1.9165, 4968.7, 3928.73, 2.8915, 4968.7, 3928.73, 3.9059, 4968.7, 3928.73, 4.9364, 4968.7, 3928.73, 5.8576, 4968.7, 3928.73, 6.8866, 4968.7, 3928.73, 7.8934, 4968.7, 3928.73, 8.9499, 4968.7, 3928.73, 9.8918, 4968.7, 3928.73, 10.9262, 4968.7, 3928.73, 11.9051, 4966.66, 4396.72, -11.5879, 4950.66, 4401.44, -10.6941, 4931.86, 4395.06, -9.9249, 4943.67, 4398.15, -8.7486, 4951.17, 4393.53, -7.8241, 4961.88, 4424.69, -7.0098, 4968.7, 4415.2, -5.9127, 4951.61, 4420.98, -4.9538, 4958.32, 4418.2, -3.8151, 4964.79, 4431.78, -2.8737, 4945.5, 4430.48, -2.0149, 4974.1, 4431.68, -0.9151, 4955.15, 4440.18, 0, 4955.15, 4440.18, 0.8544, 4955.15, 4440.18, 1.9965, 4955.15, 4440.18, 3.0057, 4955.15, 4440.18, 4.0517, 4955.15, 4440.18, 5.1107, 4955.15, 4440.18, 6.0545, 4955.15, 4440.18, 7.1061, 4955.15, 4440.18, 8.1324, 4955.15, 4440.18, 9.2072, 4955.15, 4440.18, 10.1635, 4955.15, 4440.18, 11.212, 4955.15, 4440.18, 12.2028, 4951.61, 4727.34, -12.6546, 4958.32, 4710.11, -10.7802, 4964.79, 4730.09, -10.2123, 4945.5, 4710.82, -9.0438, 4974.1, 4727.05, -7.9588, 4955.15, 4727.62, -7.3006, 4958.26, 4720.78, -6.1574, 4961.32, 4708.27, -4.7702, 4964.33, 4703.24, -3.5968, 4967.29, 4708.81, -2.7022, 4970.2, 4719.65, -1.8875, 4973.07, 4730.34, -0.941, 4952.32, 4722.05, 0, 4952.32, 4722.05, 0.8607, 4952.32, 4722.05, 2.0103, 4952.32, 4722.05, 3.0254, 4952.32, 4722.05, 4.0767, 4952.32, 4722.05, 5.1406, 4952.32, 4722.05, 6.0882, 4952.32, 4722.05, 7.1436, 4952.32, 4722.05, 8.1733, 4952.32, 4722.05, 9.2511, 4952.32, 4722.05, 10.2098, 4952.32, 4722.05, 11.2607, 4952.32, 4722.05, 12.2535, 6026.02, 2506.04, -11.7062, 6085.28, 2536.32, -10.7023, 6135.1, 2514.25, -9.5392, 6177.58, 2544.73, -8.6956, 6097.78, 2523.33, -7.626, 6219.29, 2611.59, -6.8987, 6147.38, 2606.42, -5.9917, 6156.87, 2605.81, -4.9042, 6164.98, 2629.24, -3.9698, 6172, 2639.03, -3.004, 6178.14, 2621.22, -1.9344, 6183.54, 2623.13, -0.9731, 6238.83, 2653.65, 0, 6238.83, 2653.65, 0.9774, 6238.83, 2653.65, 1.9315, 6238.83, 2653.65, 2.9934, 6238.83, 2653.65, 3.999, 6238.83, 2653.65, 4.9535, 6238.83, 2653.65, 6.0039, 6238.83, 2653.65, 6.9831, 6238.83, 2653.65, 7.863, 6238.83, 2653.65, 9.0021, 6238.83, 2653.65, 9.8894, 6238.83, 2653.65, 10.9112, 6238.83, 2653.65, 11.9213, 6147.38, 3814.23, -11.5899, 6156.87, 3872.14, -10.7802, 6164.98, 3926.84, -9.9998, 6172, 3936.4, -9.0275, 6178.14, 3917.14, -7.9362, 6183.54, 3909.38, -6.9207, 6238.83, 3959.78, -5.9873, 6240.44, 3913.56, -4.8119, 6241.89, 3939.24, -3.9871, 6186.86, 3953.05, -3.0204, 6231.24, 3951.04, -1.8454, 6232.87, 3962.02, -0.8971, 6234.37, 3989.31, 0, 6234.37, 3989.31, 0.8369, 6234.37, 3989.31, 1.9582, 6234.37, 3989.31, 2.9511, 6234.37, 3989.31, 3.982, 6234.37, 3989.31, 5.0275, 6234.37, 3989.31, 5.9606, 6234.37, 3989.31, 7.0015, 6234.37, 3989.31, 8.0186, 6234.37, 3989.31, 9.0847, 6234.37, 3989.31, 10.0342, 6234.37, 3989.31, 11.0761, 6234.37, 3989.31, 12.0613, 6238.83, 4916.65, -11.5776, 6240.44, 4913.18, -10.5995, 6241.89, 4903.94, -9.5784, 6229.44, 5020.97, -9.2751, 6231.24, 4954.39, -7.7787, 6232.87, 4975.03, -6.9269, 6234.37, 5005.22, -6.1212, 6235.76, 4989.19, -4.922, 6248.23, 4938.48, -3.7152, 6249.01, 4975.54, -2.8276, 6260.4, 4974.17, -1.9237, 6229.14, 4985.09, -0.9393, 6240.34, 4993.97, 0, 6240.34, 4993.97, 0.8429, 6240.34, 4993.97, 1.9712, 6240.34, 4993.97, 2.9696, 6240.34, 4993.97, 4.0057, 6240.34, 4993.97, 5.0558, 6240.34, 4993.97, 5.9925, 6240.34, 4993.97, 7.0371, 6240.34, 4993.97, 8.0574, 6240.34, 4993.97, 9.1265, 6240.34, 4993.97, 10.0783, 6240.34, 4993.97, 11.1224, 6240.34, 4993.97, 12.1095, 6234.37, 5609.71, -12.3465, 6235.76, 5578.76, -10.8272, 6248.23, 5559.07, -9.6604, 6249.01, 5572.55, -8.6715, 6260.4, 5584.75, -7.872, 6229.14, 5589.66, -7.0695, 6240.34, 5595.27, -6.0679, 6251.04, 5591.48, -4.8834, 6261.26, 5602.48, -3.8345, 6242.19, 5598.76, -2.8907, 6261.51, 5592.96, -1.9297, 6243.03, 5600.34, -0.941, 6206.33, 5548.97, 0, 6206.33, 5548.97, 0.8354, 6206.33, 5548.97, 1.9549, 6206.33, 5548.97, 2.9464, 6206.33, 5548.97, 3.976, 6206.33, 5548.97, 5.0204, 6206.33, 5548.97, 5.9525, 6206.33, 5548.97, 6.9925, 6206.33, 5548.97, 8.0088, 6206.33, 5548.97, 9.0742, 6206.33, 5548.97, 10.023, 6206.33, 5548.97, 11.0644, 6206.33, 5548.97, 12.049, 6251.04, 5966.81, -12.3571, 6261.26, 5962.8, -10.8671, 6242.19, 5963.33, -10.3098, 6261.51, 5940.85, -8.463, 6243.03, 5963.06, -8.315, 6206.33, 5899.85, -6.784, 6243.82, 5979.98, -6.4765, 6208.2, 5933.88, -5.2175, 6173.2, 5890.13, -3.9388, 6244.56, 5965.99, -2.9753, 6209.97, 5942.73, -2.0947, 6209.97, 5903.79, -0.8979, 6175.96, 5887.55, 0, 6175.96, 5887.55, 0.8607, 6175.96, 5887.55, 2.0103, 6175.96, 5887.55, 3.0254, 6175.96, 5887.55, 4.0767, 6175.96, 5887.55, 5.1406, 6175.96, 5887.55, 6.0882, 6175.96, 5887.55, 7.1436, 6175.96, 5887.55, 8.1733, 6175.96, 5887.55, 9.2511, 6175.96, 5887.55, 10.2098, 6175.96, 5887.55, 11.2607, 6175.96, 5887.55, 12.2535, 7515.4, 3094.54, -11.3193, 7693.97, 3255.4, -10.863, 7726.18, 3255.72, -9.5878, 7630.9, 3282.43, -8.7925, 7663.01, 3322.77, -7.8241, 7889.27, 3323, -6.8133, 7712.95, 3353.77, -5.9027, 7732.75, 3366.05, -5.0053, 7749.99, 3307.7, -3.8909, 7842.32, 3338.65, -2.9568, 7784.72, 3367.04, -1.9722, 7863.06, 3353.91, -0.9574, 7810.97, 3379.4, 0, 7810.97, 3379.4, 0.9698, 7810.97, 3379.4, 1.9794, 7810.97, 3379.4, 3.0055, 7810.97, 3379.4, 3.9774, 7810.97, 3379.4, 4.997, 7810.97, 3379.4, 5.9955, 7810.97, 3379.4, 7.0062, 7810.97, 3379.4, 7.9458, 7810.97, 3379.4, 8.978, 7810.97, 3379.4, 10.0092, 7810.97, 3379.4, 11.0275, 7810.97, 3379.4, 12.0249, 7712.95, 4963.17, -11.7739, 7732.75, 4945.56, -10.7424, 7832.15, 4987.26, -9.7137, 7842.32, 4988.09, -8.8468, 7784.72, 5032.61, -7.9928, 7863.06, 5020.29, -6.8954, 7810.97, 5016.58, -5.8859, 7878.98, 4994.3, -4.8111, 7886.87, 5047.35, -3.8421, 7841.83, 5090.9, -3.0112, 7897.96, 5069.53, -1.9722, 7856.47, 5080.49, -0.9773, 7907.07, 5077.17, 0, 7907.07, 5077.17, 0.8279, 7907.07, 5077.17, 1.9382, 7907.07, 5077.17, 2.9226, 7907.07, 5077.17, 3.9456, 7907.07, 5077.17, 4.984, 7907.07, 5077.17, 5.9113, 7907.07, 5077.17, 6.9466, 7907.07, 5077.17, 7.9588, 7907.07, 5077.17, 9.0204, 7907.07, 5077.17, 9.9662, 7907.07, 5077.17, 11.0046, 7907.07, 5077.17, 11.9867, 7810.97, 6302.29, -11.9763, 7938.18, 6341.44, -10.7168, 7886.87, 6338.41, -9.8416, 7841.83, 6332.05, -8.9161, 7897.96, 6332.45, -7.8241, 7856.47, 6339.67, -6.9325, 7907.07, 6356.43, -5.9434, 7868.63, 6352.1, -4.9075, 7914.68, 6343.48, -3.7417, 7917.39, 6330.57, -2.7712, 7843.98, 6361.39, -1.9927, 7848.57, 6353.6, -0.9335, 7852.9, 6375.17, 0, 7852.9, 6375.17, 0.849, 7852.9, 6375.17, 1.9846, 7852.9, 6375.17, 2.9888, 7852.9, 6375.17, 4.0301, 7852.9, 6375.17, 5.085, 7852.9, 6375.17, 6.0254, 7852.9, 6375.17, 7.0738, 7852.9, 6375.17, 8.0973, 7852.9, 6375.17, 9.1694, 7852.9, 6375.17, 10.1236, 7852.9, 6375.17, 11.1701, 7852.9, 6375.17, 12.1591, 7907.07, 7098.37, -11.8116, 7868.63, 7078.49, -10.7802, 7914.68, 7108.83, -9.7623, 7917.39, 7068.52, -8.423, 7843.98, 7108.33, -8.2908, 7848.57, 7098.81, -7.1401, 7852.9, 7116.4, -6.2564, 7856.98, 7112.02, -5.0421, 7928.7, 7123.43, -3.7743, 7794.78, 7020.43, -2.8449, 7864.51, 7068.83, -1.9382, 7867.98, 7114.15, -0.9477, 7934.12, 7167.33, 0, 7934.12, 7167.33, 0.8402, 7934.12, 7167.33, 1.9653, 7934.12, 7167.33, 2.9613, 7934.12, 7167.33, 3.995, 7934.12, 7167.33, 5.043, 7934.12, 7167.33, 5.9781, 7934.12, 7167.33, 7.021, 7934.12, 7167.33, 8.0399, 7934.12, 7167.33, 9.1076, 7934.12, 7167.33, 10.0584, 7934.12, 7167.33, 11.1015, 7934.12, 7167.33, 12.0877, 7856.98, 7558.14, -13.0393, 7928.7, 7543.86, -10.249, 7794.78, 7454.2, -10.0489, 7864.51, 7475.74, -8.2229, 7867.98, 7546.38, -8.4087, 7934.12, 7593.39, -7.1032, 7871.28, 7520.12, -5.9714, 7935.74, 7575.07, -4.8066, 7874.42, 7513.46, -3.7743, 7937.29, 7584.32, -2.8449, 7877.41, 7541, -1.9966, 7818.93, 7499.6, -1.0061, 7880.26, 7584.77, 0, 7880.26, 7584.77, 0.9747, 7880.26, 7584.77, 2.258, 7880.26, 7584.77, 3.3758, 7880.26, 7584.77, 4.5207, 7880.26, 7584.77, 5.6674, 7880.26, 7584.77, 6.6803, 7880.26, 7584.77, 7.7999, 7880.26, 7584.77, 8.8848, 7880.26, 7584.77, 10.0135, 7880.26, 7584.77, 11.0122, 7880.26, 7584.77, 12.1021, 7880.26, 7584.77, 13.1274]);
  function Mo(e2, t2, s2) {
    return ((e2 * 5 + t2) * 25 + s2) * 3;
  }
  function Lo(e2) {
    return Math.max(0, Math.min(24, e2 - 52));
  }
  var To = class extends class {
  } {
    set(e2, t2, s2) {
      let n2 = this.prewarp(e2), i2 = Math.min(this.prewarp(t2), n2 * t2 / e2);
      this.setPeaking(e2, n2 / (n2 * n2 / i2 - i2), s2);
    }
    setEntry(e2, t2, s2) {
      let n2 = Mo(e2, t2, s2);
      this.set(Do[n2], Do[n2 + 1], Do[n2 + 2]);
    }
    setParameters(e2, t2, s2) {
      this.setEntry(e2 >> 3, t2, Lo(s2));
    }
  };
  (class extends class {
  } {
    type = 256;
    defaults = new Uint8Array([1, 69, 1, 52, 72, 0, 72, 56, 0, 56, 0, 0, 0, 0, 0, 0, 0, 0, 0, 127]);
    limits = { 0: 1, 2: 1, 5: 4, 8: 4 };
    shelvesL;
    shelvesR;
    mid1L;
    mid1R;
    mid2L;
    mid2R;
    gain = 0;
    constructor(e2) {
      super(e2), this.shelvesL = new xo(e2), this.shelvesR = new xo(e2), this.mid1L = new To(e2), this.mid1R = new To(e2), this.mid2L = new To(e2), this.mid2R = new To(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let r2 = this.gain;
      for (let a2 = 0; a2 < i2; a2++) {
        let i3 = this.mid2L.process(this.mid1L.process(this.shelvesL.process(e2[a2]))), o2 = this.mid2R.process(this.mid1R.process(this.shelvesR.process(t2[a2])));
        s2[a2] = i3 * r2, n2[a2] = o2 * r2;
      }
    }
    clear() {
      this.shelvesL.clear(), this.shelvesR.clear(), this.mid1L.clear(), this.mid1R.clear(), this.mid2L.clear(), this.mid2R.clear();
    }
    update() {
      let e2 = this.parameters, t2 = e2[0] ? null.low400 : null.low200, s2 = e2[2] ? null.high8k : null.high4k;
      this.shelvesL.setLow(t2, Z(e2[1])), this.shelvesL.setHigh(s2, Z(e2[3])), this.shelvesR.setLow(t2, Z(e2[1])), this.shelvesR.setHigh(s2, Z(e2[3])), this.mid1L.setParameters(e2[4], e2[5], e2[6]), this.mid1R.setParameters(e2[4], e2[5], e2[6]), this.mid2L.setParameters(e2[7], e2[8], e2[9]), this.mid2R.setParameters(e2[7], e2[8], e2[9]), this.gain = $(this.controlled(0, 19)) * yo * 127 / 128;
    }
  });
  var Ro = class {
    line;
    whole;
    a;
    inputs;
    outputs;
    constructor(e2, t2 = 1) {
      let s2 = t2 * e2 / W;
      this.whole = Math.round(s2);
      if (Math.abs(s2 - this.whole) < 1e-9) this.line = new dn(this.whole), this.a = new Float64Array(0);
      else {
        let e3 = Math.floor(s2) + 1;
        this.a = new Float64Array(e3);
        let t3 = 1;
        for (let n2 = 1; n2 <= e3; n2++) {
          t3 = t3 * (e3 - n2 + 1) / n2;
          let i2 = 1;
          for (let t4 = 0; t4 <= e3; t4++) i2 *= (s2 - e3 + t4) / (s2 - e3 + n2 + t4);
          this.a[n2 - 1] = (n2 % 2 == 0 ? 1 : -1) * t3 * i2;
        }
      }
      this.inputs = new Float64Array(this.a.length + 1), this.outputs = new Float64Array(this.a.length);
    }
    process(e2) {
      if (this.line !== void 0) return this.line.write(e2), this.line.read(this.whole);
      let { a: a2, inputs: t2, outputs: s2 } = this, n2 = a2.length;
      for (let e3 = n2; e3 > 0; e3--) t2[e3] = t2[e3 - 1];
      t2[0] = e2;
      let i2 = t2[n2];
      for (let e3 = 1; e3 <= n2; e3++) i2 += a2[e3 - 1] * (t2[n2 - e3] - s2[e3 - 1]);
      if (Math.abs(i2) < 1e-30) i2 = 0;
      for (let e3 = n2 - 1; e3 > 0; e3--) s2[e3] = s2[e3 - 1];
      return s2[0] = i2, i2;
    }
    clear() {
      this.line?.clear(), this.inputs.fill(0), this.outputs.fill(0);
    }
  }, Po = class {
    skewedLeft = 0;
    skewedRight = 0;
    left;
    constructor(e2) {
      this.left = new Ro(e2);
    }
    process(e2, t2) {
      let s2 = this.left.process(e2);
      this.skewedLeft = s2, this.skewedRight = t2;
      return 0.5 * (s2 + t2);
    }
    clear() {
      this.left.clear();
    }
  }, Oo = class {
    left = 0;
    right = 0;
    lag;
    gainL = 0;
    gainR = 0;
    constructor(e2) {
      this.lag = new Ro(e2);
    }
    set(e2, t2) {
      this.gainL = ko(e2) * t2, this.gainR = wo(e2) * t2;
    }
    process(e2) {
      this.left = e2 * this.gainL, this.right = this.lag.process(e2 * this.gainR);
    }
    clear() {
      this.lag.clear();
    }
  };
  (class extends class {
  } {
    type = 257;
    defaults = new Uint8Array([60, 65, 67, 70, 66, 63, 60, 59, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 127]);
    limits = { 8: 4 };
    mix;
    bands;
    pan;
    constructor(e2) {
      super(e2), this.mix = new Po(e2), this.bands = null.map(() => new To(e2)), this.pan = new Oo(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let r2 = this.bands;
      for (let a2 = 0; a2 < i2; a2++) {
        let i3 = this.mix.process(e2[a2], t2[a2]);
        for (let e3 = 0; e3 < null.length; e3++) i3 = r2[e3].process(i3);
        this.pan.process(i3), s2[a2] = this.pan.left, n2[a2] = this.pan.right;
      }
    }
    clear() {
      this.mix.clear();
      for (let e2 of this.bands) e2.clear();
      this.pan.clear();
    }
    update() {
      let e2 = this.parameters;
      for (let t2 = 0; t2 < this.bands.length; t2++) this.bands[t2].setEntry(null[t2], e2[8], Lo(e2[t2]));
      this.pan.set(this.controlled(0, 18), $(this.controlled(1, 19)) * yo);
    }
  });
  var No = class {
    dcBlocker;
    highPassA;
    highPassB;
    wet = 0;
    constructor(e2) {
      this.dcBlocker = new Y(e2), this.dcBlocker.setHighPass(19.88), this.highPassA = new Y(e2), this.highPassA.setHighPass(6577), this.highPassB = new Y(e2), this.highPassB.setHighPass(7523);
    }
    set(e2, t2) {
      this.wet = e2 * t2;
    }
    process(e2) {
      let t2 = this.dcBlocker.process(e2);
      return t2 + this.wet * this.highPassB.process(this.highPassA.process(t2));
    }
    clear() {
      this.dcBlocker.clear(), this.highPassA.clear(), this.highPassB.clear();
    }
  };
  (class extends class {
  } {
    type = 258;
    defaults = new Uint8Array([64, 127, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 67, 64, 0, 127]);
    enhancerL;
    enhancerR;
    shelvesL;
    shelvesR;
    gain = 0;
    constructor(e2) {
      super(e2), this.enhancerL = new No(e2), this.enhancerR = new No(e2), this.shelvesL = new xo(e2), this.shelvesR = new xo(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let r2 = this.gain;
      for (let a2 = 0; a2 < i2; a2++) {
        let i3 = this.shelvesL.process(this.enhancerL.process(e2[a2])), o2 = this.shelvesR.process(this.enhancerR.process(t2[a2]));
        s2[a2] = i3 * r2, n2[a2] = o2 * r2;
      }
    }
    clear() {
      this.enhancerL.clear(), this.enhancerR.clear(), this.shelvesL.clear(), this.shelvesR.clear();
    }
    update() {
      let e2 = this.parameters, t2 = Math.max(this.controlled(0, 0), 1) / 16, s2 = $(this.controlled(1, 1));
      this.enhancerL.set(t2, s2), this.enhancerR.set(t2, s2), this.shelvesL.setLow(null.low200, Z(e2[16])), this.shelvesL.setHigh(null.high4k, Z(e2[17])), this.shelvesR.setLow(null.low200, Z(e2[16])), this.shelvesR.setHigh(null.high4k, Z(e2[17])), this.gain = $(e2[19]) * yo * 127 / 128;
    }
  });
  let postGain = new Uint8Array([58, 58, 29, 21, 17, 15, 14]), Fo = { gain: 31.75, postGain, postFilterGain: 1, design(e2, t2, s2, n2, i2) {
    e2.setPoleZero(-84.12, 678.1, 1.0083), t2.setOff(), s2.setLowPass(1548), n2.setHighShelf(202.9, -6.06), i2.setPeaking(1063.9, 0.53, -6.02);
  } }, qo = { ...Fo, postGain: new Uint8Array([35, 35, 22, 19, 18, 17]), design(e2, t2, s2, n2, i2) {
    Fo.design(e2, t2, s2, n2, i2), e2.setHighPass(678.1);
  } }, Go = { gain: 2, postGain: new Uint8Array([77, 77, 38, 25, 19, 16, 14, 13, 12, 11, 10]), postFilterGain: 127 / 128, design(e2, t2, s2, n2, i2) {
    e2.setOff(), t2.setOff(), s2.setOff(), n2.setOff(), i2.setOff();
  } }, Uo = { ...Go, postFilterGain: 0.5 }, Ko = { gain: 7.9375, postGain: new Uint8Array([79, 79, 41, 30, 25, 22, 21, 20]), postFilterGain: 0.49609375, design(e2, t2, s2, n2, i2) {
    e2.setHighPass(370.98, 1.00405), t2.setOff(), s2.setOff(), n2.setPoleZero(3519.8, 370.98, 0.101215), i2.setOff();
  } }, zo = { gain: 32, postGain: new Uint8Array([16, 16, 10, 9, 8]), postFilterGain: 0.49609375, design(e2, t2, s2, n2, i2) {
    e2.setHighPass(588.61, 0.991736), t2.setOff(), s2.setOff(), n2.setPoleZero(1968.04, 3866.21, 2.01093), i2.setPeaking(1417.1, 1.19024, -6.0206);
  }, designBass(e2, t2) {
    let s2 = e2.prewarp(2109.7);
    e2.setAnalog(0, 0, 0.941176 * s2 * s2, 1, s2 / 0.735465, s2 * s2);
    let n2 = t2.prewarp(28.1846), i2 = t2.prewarp(48.8166);
    t2.setAnalog(1, i2 / 0.135549, i2 * i2, 1, n2 / 0.782248, n2 * n2);
  } };
  var Ho = class e2 {
    input = 0;
    dcBlocker;
    pre1;
    pre2;
    pre3;
    post;
    peak;
    bassPre;
    bassPost;
    oversampler;
    bass = false;
    preset = null;
    gain = 0;
    postGain = 0;
    constructor(e3) {
      this.dcBlocker = new Y(e3), this.dcBlocker.setHighPass(19.88), this.pre1 = new Y(e3), this.pre2 = new Y(e3), this.pre3 = new Y(e3), this.post = new Y(e3), this.peak = new wn(e3), this.bassPre = new wn(e3), this.bassPost = new wn(e3), this.oversampler = e3 < 32e3 ? new Ui() : null;
    }
    static shape(e3) {
      let t2 = Math.max(-1, Math.min(1, e3));
      return t2 * (0.875 - 0.5 * Math.max(0, 0.9921875 * Math.abs(t2) - 0.25));
    }
    setPreset(e3) {
      this.preset = e3, e3.design(this.pre1, this.pre2, this.pre3, this.post, this.peak), this.bass = e3.designBass !== void 0, e3.designBass ? e3.designBass(this.bassPre, this.bassPost) : (this.bassPre.setOff(), this.bassPost.setOff());
    }
    setDrive(e3) {
      let t2 = this.preset, s2 = Math.max(e3, 1);
      this.gain = t2.gain * s2, this.postGain = t2.postGain[Math.min(s2, t2.postGain.length - 1)] / 128 * t2.postFilterGain;
    }
    process(t2) {
      let s2 = this.pre3.process(this.pre2.process(this.pre1.process(this.input = this.dcBlocker.process(t2))));
      if (this.bass) s2 = this.bassPre.process(s2);
      s2 *= this.gain;
      let n2 = this.oversampler;
      n2 ? (n2.up(s2), s2 = n2.down(e2.shape(n2.first), e2.shape(n2.second))) : s2 = e2.shape(s2), s2 = this.peak.process(this.post.process(s2));
      if (this.bass) s2 = this.bassPost.process(s2);
      return this.postGain * s2;
    }
    clear() {
      this.dcBlocker.clear(), this.input = 0, this.pre1.clear(), this.pre2.clear(), this.pre3.clear(), this.post.clear(), this.peak.clear(), this.bassPre.clear(), this.bassPost.clear(), this.oversampler?.clear();
    }
  }, Jo = class {
    shelf;
    highPass;
    cabinet;
    lowPass;
    comb;
    combDelay;
    gain = 0;
    echo = 0;
    constructor(e2) {
      this.shelf = new Y(e2), this.highPass = new dr(e2, W), this.cabinet = new wn(e2), this.lowPass = new dr(e2, W), this.combDelay = null * e2, this.comb = new dn(Math.ceil(this.combDelay) + 1);
    }
    setType(e2) {
      let t2 = null[e2];
      t2.shelf ? this.shelf.setLowShelf(t2.shelf[0], t2.shelf[1]) : this.shelf.setOff(), this.highPass.setHighPass(t2.highPass[0], t2.highPass[1]), t2.cabinet ? this.cabinet.setPoleZero(...t2.cabinet) : this.cabinet.setOff(), this.lowPass.setLowPass(t2.lowPass[0], t2.lowPass[1]), this.gain = t2.gain, this.echo = t2.echo;
    }
    process(e2) {
      let t2 = this.lowPass.process(this.cabinet.process(this.highPass.process(this.shelf.process(e2))));
      return this.comb.write(t2), this.gain * t2 + this.echo * this.comb.readLinear(this.combDelay);
    }
    clear() {
      this.shelf.clear(), this.highPass.clear(), this.cabinet.clear(), this.lowPass.clear(), this.comb.clear();
    }
  };
  (class extends class {
  } {
    limits = { 1: 3, 2: 1 };
    mix;
    drive;
    amp;
    shelves;
    pan;
    ampOn = false;
    constructor(e2, t2) {
      super(e2), this.mix = new Po(e2), this.drive = new Ho(e2), this.drive.setPreset(t2), this.amp = new Jo(e2), this.shelves = new xo(e2), this.pan = new Oo(e2);
    }
    process(e2, t2, s2, n2, i2) {
      for (let r2 = 0; r2 < i2; r2++) {
        let i3 = this.drive.process(this.mix.process(e2[r2], t2[r2]) * vo), a2 = this.amp.process(i3);
        if (this.ampOn) i3 = a2;
        this.pan.process(this.shelves.process(i3)), s2[r2] = this.pan.left, n2[r2] = this.pan.right;
      }
    }
    clear() {
      this.mix.clear(), this.drive.clear(), this.amp.clear(), this.shelves.clear(), this.pan.clear();
    }
    update() {
      let e2 = this.parameters;
      this.drive.setDrive(this.controlled(0, 0)), this.amp.setType(e2[1]), this.ampOn = e2[2] === 1, this.shelves.setLow(null.low200, Z(e2[16])), this.shelves.setHigh(null.high4k, Z(e2[17])), this.pan.set(this.controlled(1, 18), $(e2[19]) * bo);
    }
  });
  (class extends class {
  } {
    type = 272;
    defaults = new Uint8Array([48, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 64, 96]);
    constructor(e2) {
      super(e2, null), this.reset();
    }
  });
  (class extends class {
  } {
    type = 273;
    defaults = new Uint8Array([76, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 56, 64, 84]);
    constructor(e2) {
      super(e2, Fo), this.reset();
    }
  });
  let Vo = null, jo = null;
  function Yo(e2) {
    return Math.floor((127 - Math.round(128 * e2)) / 2) / 64;
  }
  var Wo = class {
    left = 1;
    right = 1;
    lfo;
    smoothing;
    pan = false;
    wave = 0;
    depth = 0;
    rest = 1;
    smoothed = 0;
    constructor(e2) {
      this.lfo = new ar(e2), this.smoothing = 1 - Math.exp(-2 * Math.PI * 50 / e2);
    }
    setPan(e2) {
      this.pan = e2;
    }
    setWave(e2) {
      this.wave = e2;
    }
    setRate(e2) {
      this.lfo.setRate(e2);
    }
    setDepth(e2) {
      this.depth = e2, this.rest = Yo(e2);
    }
    process() {
      let e2 = this.lfo.process(), t2;
      switch (this.wave) {
        case null.triangle:
          t2 = 2 * Math.abs(e2) - 1;
          break;
        case null.square:
          t2 = e2 >= 0 ? 1 : -1;
          break;
        case null.sine:
          t2 = nr(e2);
          break;
        case null.sawUp:
          t2 = e2;
          break;
        default:
          t2 = -e2;
      }
      this.smoothed += this.smoothing * (t2 - this.smoothed);
      let s2 = 0.5 + 0.5 * this.smoothed;
      this.left = this.depth * s2 + this.rest, this.right = this.pan ? this.depth * (1 - s2) + this.rest : this.left;
    }
    clear() {
      this.lfo.clear(), this.smoothed = 0;
    }
  };
  let $o = null, Zo = 0, Xo = 1, el = 2, tl = 3, sl = 4, nl = 5, il = 6, rl = 7, al = 8, ol = 12;
  function ll(e2) {
    return Math.floor($o[e2][Zo] * 32) / 32;
  }
  function cl(e2) {
    return 2 * Math.floor(e2 * 2 ** 24 / 16e3 / 2) * 16e3 / 2 ** 24;
  }
  function ul(e2) {
    return cl($o[e2][nl]);
  }
  function pl(e2) {
    return cl($o[e2][il]);
  }
  function dl(e2) {
    return $o[e2][al];
  }
  function hl(e2) {
    return 25395 * (Math.exp(546e-5 * e2) - 1) / 2048;
  }
  function gl(e2) {
    return Math.min(2 * e2, 180);
  }
  function Al(e2) {
    let t2 = Math.max(-98, Math.min(98, (e2 - 64) * 2));
    return Math.trunc(t2 * 127 / 100) / 128;
  }
  function ml(e2) {
    return e2 >= 120 ? 1 / 0 : $o[e2][rl];
  }
  function fl(e2, t2) {
    return Math.max(1, Math.floor($o[t2][e2] * 32)) / 32;
  }
  function yl(e2) {
    return fl(Xo, e2);
  }
  function bl(e2) {
    return fl(tl, e2);
  }
  let vl = null;
  function Il(e2) {
    return 8.192 / vl[e2 >> 3];
  }
  function Cl(e2, t2) {
    return 2 ** (Math.max(-2400, Math.min(1200, (e2 - 64) * 100 + (Math.max(14, Math.min(114, t2)) - 64) * 2)) / 1200);
  }
  let kl = null;
  function wl(e2) {
    return 512 / kl[e2];
  }
  function El(e2) {
    return $o[e2][ol];
  }
  let Bl = new Uint8Array([0, 1, 1, 2, 3, 3, 4, 4, 5, 6, 6, 7, 8, 8, 9, 10, 10, 11, 12, 12, 13, 14, 15, 15, 16, 17, 17, 18, 19, 20, 20, 21, 22, 22, 23, 24, 25, 26, 26, 27, 28, 29, 29, 30, 31, 32, 33, 33, 34, 35, 36, 37, 37, 38, 39, 40, 41, 42, 42, 43, 44, 45, 46, 47, 48, 49, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 92, 93, 94, 95, 96, 97, 98, 100, 101, 102, 103, 104, 105, 107, 108, 109, 110, 112, 113, 114]);
  function Sl(e2) {
    return Bl[e2] / 128;
  }
  (class extends class {
  } {
    limits = { 0: 4 };
    tremolo;
    dcBlockerL;
    dcBlockerR;
    shelvesL;
    shelvesR;
    gain = 0;
    constructor(e2, t2) {
      super(e2), this.tremolo = new Wo(e2), this.tremolo.setPan(t2), this.dcBlockerL = new Y(e2), this.dcBlockerL.setHighPass(19.88), this.dcBlockerR = new Y(e2), this.dcBlockerR.setHighPass(19.88), this.shelvesL = new xo(e2), this.shelvesR = new xo(e2);
    }
    process(e2, t2, s2, n2, i2) {
      let r2 = this.tremolo, a2 = this.gain;
      for (let o2 = 0; o2 < i2; o2++) {
        r2.process();
        let i3 = this.dcBlockerL.process(e2[o2]) * r2.left, l2 = this.dcBlockerR.process(t2[o2]) * r2.right;
        s2[o2] = this.shelvesL.process(i3) * a2, n2[o2] = this.shelvesR.process(l2) * a2;
      }
    }
    clear() {
      this.tremolo.clear(), this.dcBlockerL.clear(), this.dcBlockerR.clear(), this.shelvesL.clear(), this.shelvesR.clear();
    }
    update() {
      let e2 = this.parameters;
      this.tremolo.setWave(e2[0]), this.tremolo.setRate(ul(this.controlled(0, 1))), this.tremolo.setDepth($(this.controlled(1, 2))), this.shelvesL.setLow(null.low200, Z(e2[16])), this.shelvesL.setHigh(null.high4k, Z(e2[17])), this.shelvesR.setLow(null.low200, Z(e2[16])), this.shelvesR.setHigh(null.high4k, Z(e2[17])), this.gain = $(e2[19]) * yo * (127 / 128) ** 2;
    }
  });
  (class extends class {
  } {
    type = 293;
    defaults = new Uint8Array([1, 60, 96, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 0, 127]);
    constructor(e2) {
      super(e2, false), this.reset();
    }
  });
  (class extends class {
  } {
    type = 294;
    defaults = new Uint8Array([1, 60, 96, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 0, 127]);
    constructor(e2) {
      super(e2, true), this.reset();
    }
  });
  function _l(e2) {
    return 4 * 2 ** (-10 * (127 - e2) / 127);
  }
  function Ql(e2) {
    return 2 ** (7.5583 + e2 / 27.33) / 2097.15;
  }
  var xl = class extends class {
  } {
    average;
    makeup = 1;
    recovery = 0;
    constructor(e2, t2 = 1e-3) {
      super(e2, t2), this.average = new Po(e2);
    }
    setMakeup(e2) {
      this.detectorGain = e2, this.makeup = e2;
    }
    setRecoveryRate(e2) {
      this.recovery = e2 / this.sampleRate;
    }
    process(e2) {
      if (!this.detect(e2)) this.gain = Math.min(1, this.gain + this.recovery);
      let t2 = So(So(4 * this.apply(this.gain)) * this.makeup);
      return So(So(4 * this.average.process(t2, t2)) * this.postGain);
    }
    clear() {
      super.clear(), this.average.clear();
    }
  }, Dl = class extends class {
  } {
    floor;
    slopes = new Float64Array(3);
    offsets = new Float64Array(3);
    release = 1;
    constructor(e2) {
      super(e2, 375e-5), this.floor = 134e-9 * this.step;
    }
    setThreshold(e2) {
      this.detectorGain = e2;
    }
    setRelease(e2) {
      this.release = Math.exp(1 / (e2 * this.sampleRate));
    }
    setRatio(e2) {
      let t2 = null[e2];
      this.slopes[0] = null[e2][0], this.offsets[0] = null[e2][1], this.slopes[1] = (0.1 ** t2 - 0.01 ** t2) / 0.09, this.offsets[1] = 0.01 ** t2 - this.slopes[1] * 0.01, this.slopes[2] = (1 - 0.1 ** t2) / 0.9, this.offsets[2] = 0.1 ** t2 - this.slopes[2] * 0.1;
    }
    process(e2) {
      if (!this.detect(e2)) this.gain = Math.min(1, this.gain * this.release + this.floor);
      let t2 = this.gain, s2 = t2 < 0.01 ? 0 : t2 < 0.1 ? 1 : 2;
      return So(this.apply(this.slopes[s2] * t2 + this.offsets[s2]) * this.postGain);
    }
  };
  (class extends class {
  } {
    mix;
    shelves;
    pan;
    constructor(e2) {
      super(e2), this.mix = new Po(e2), this.shelves = new xo(e2), this.pan = new Oo(e2);
    }
    process(e2, t2, s2, n2, i2) {
      for (let r2 = 0; r2 < i2; r2++) {
        let i3 = this.mix.process(_o(e2[r2], null), _o(t2[r2], null));
        this.pan.process(this.shelves.process(this.dynamics.process(i3 * vo)));
        let a2 = this.pan.left, o2 = this.pan.right;
        s2[r2] = _o(a2, null), n2[r2] = _o(o2, null);
      }
    }
    clear() {
      this.mix.clear(), this.dynamics.clear(), this.shelves.clear(), this.pan.clear();
    }
    update() {
      let e2 = this.parameters;
      this.shelves.setLow(null.low200, Z(e2[16])), this.shelves.setHigh(null.high4k, Z(e2[17])), this.dynamics.setPostGain(null[this.updateDynamics()] * this.preGain), this.pan.set(this.controlled(0, 18), $(this.controlled(1, 19)) * bo * 127 / 128);
    }
  });
  (class extends class {
  } {
    type = 304;
    defaults = new Uint8Array([72, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 64, 104]);
    limits = { 2: 3 };
    dynamics;
    preGain = 1;
    constructor(e2) {
      super(e2), this.dynamics = new xl(e2), this.reset();
    }
    updateDynamics() {
      let e2 = this.parameters;
      return this.dynamics.setRecoveryRate(Ql(e2[0])), this.dynamics.setMakeup(_l(e2[1])), e2[2];
    }
  });
  (class extends class {
  } {
    type = 305;
    defaults = new Uint8Array([85, 3, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 64, 127]);
    limits = { 1: 3, 3: 3 };
    dynamics;
    preGain = 127 / 128;
    constructor(e2) {
      super(e2), this.dynamics = new Dl(e2), this.reset();
    }
    updateDynamics() {
      let e2 = this.parameters;
      this.dynamics.setThreshold(_l(127 - e2[0])), this.dynamics.setRatio(e2[1]);
      let t2 = 2 ** (14.975 - e2[2] / 21.16) / 32768;
      return this.dynamics.setRelease(1 / (W * 49828e-8 * t2)), e2[3];
    }
  });
  var Ml = class {
    output;
    tone;
    line;
    dcBlocker;
    stepSmoothing;
    preDelays;
    swings;
    reads;
    feedbackRead;
    offsets;
    positions;
    smoothed;
    smoothing = 1;
    flanger = false;
    feedback = 0;
    constructor(e2, t2, s2, n2, i2 = false) {
      let r2 = e2 / W;
      this.stepSmoothing = 1 - null ** (1 / r2), this.line = t2.line(Math.ceil(n2 * e2 / 1e3 + 2 * r2)), this.dcBlocker = new Y(e2), this.dcBlocker.setHighPass(19.88), this.tone = new Y(e2), this.output = new Float64Array(s2), this.preDelays = new Float64Array(s2), this.swings = new Float64Array(s2), this.reads = Array.from({ length: s2 }, () => new Di(this.line, e2, W, 0, i2)), this.feedbackRead = new Di(this.line, e2, W, 1, true), this.offsets = new Float64Array(s2), this.positions = new Float64Array(s2), this.smoothed = new Float64Array(s2);
    }
    setCurve(e2) {
      this.flanger = e2;
    }
    setDCBlocker(e2) {
      e2 ? this.dcBlocker.setHighPass(19.88) : this.dcBlocker.setOff();
    }
    setTone(e2, t2, s2 = 1) {
      let n2 = Math.tan(Math.PI * t2 / W), i2 = (1 - n2) / (1 + n2), r2 = Math.round(128 * i2), a2 = Math.atan((128 - r2) / (128 + r2)) * W / Math.PI;
      e2 ? this.tone.setHighPass(a2, s2 * 2 * Math.round(64 * (1 + i2)) / (128 + r2)) : this.tone.setLowPass(a2, s2 * 2 * Math.round(64 * (1 - i2)) / (128 - r2));
    }
    setStepSmoothing(e2) {
      this.smoothing = e2 ? this.stepSmoothing : 1;
    }
    setPreDelay(e2, t2) {
      this.preDelays[e2] = t2 * 32, this.place(e2);
    }
    setDepth(e2, t2) {
      this.swings[e2] = t2 * 32, this.place(e2);
    }
    setPhase(e2, t2) {
      this.offsets[e2] = t2 / 180;
    }
    setFeedback(e2) {
      this.feedback = e2;
    }
    process(e2, t2) {
      let { line: s2, positions: n2, smoothed: i2, smoothing: r2 } = this;
      for (let e3 = 0; e3 < n2.length; e3++) {
        let s3 = t2 + this.offsets[e3];
        if (s3 >= 1) s3 -= 2;
        let a3 = i2[e3] += r2 * (Math.abs(s3) - i2[e3]);
        n2[e3] = this.flanger ? a3 * a3 : a3;
      }
      if (this.feedback !== 0) e2 += this.feedback * this.feedbackRead.read(n2[0]);
      s2.write(this.tone.process(this.dcBlocker.process(e2)));
      let { output: a2, reads: o2 } = this;
      for (let e3 = 0; e3 < a2.length; e3++) a2[e3] = o2[e3].read(n2[e3]);
    }
    clear() {
      this.line.clear(), this.dcBlocker.clear(), this.tone.clear(), this.output.fill(0), this.smoothed.fill(0);
    }
    place(e2) {
      let t2 = this.preDelays[e2], s2 = this.swings[e2];
      this.reads[e2].set(t2, s2);
      if (e2 === 0) this.feedbackRead.set(t2 + 1, s2);
    }
  }, Ll = class {
    left = 0;
    right = 0;
    shelvesL;
    shelvesR;
    dry = 0;
    wet = 0;
    gain = 0;
    constructor(e2) {
      this.shelvesL = new xo(e2), this.shelvesR = new xo(e2);
    }
    set(e2, t2, s2, n2) {
      this.dry = Bo(e2), this.wet = Eo(e2), this.shelvesL.setLow(null.low200, Z(t2)), this.shelvesL.setHigh(null.high4k, Z(s2)), this.shelvesR.setLow(null.low200, Z(t2)), this.shelvesR.setHigh(null.high4k, Z(s2)), this.gain = n2;
    }
    process(e2, t2, s2, n2) {
      let { dry: i2, wet: r2, gain: a2 } = this;
      this.left = this.shelvesL.process(i2 * e2 + r2 * t2) * a2, this.right = this.shelvesR.process(i2 * s2 + r2 * n2) * a2;
    }
    clear() {
      this.shelvesL.clear(), this.shelvesR.clear(), this.left = this.right = 0;
    }
  };
  (class extends class {
  } {
    lfo;
    delayL;
    delayR;
    delays;
    output;
    constructor(e2, t2, s2 = 1, n2 = false) {
      super(e2, t2), this.lfo = new ar(e2), this.delayL = new Ml(e2, t2, s2, 113.5, n2), this.delayR = new Ml(e2, t2, s2, 113.5, n2), this.delays = [this.delayL, this.delayR], this.output = new Ll(e2);
    }
    process(e2, t2, s2, n2, i2) {
      let { delayL: r2, delayR: a2, output: o2 } = this;
      for (let l2 = 0; l2 < i2; l2++) {
        let i3 = this.nextPhase(), c2 = e2[l2], u2 = t2[l2];
        r2.process(c2 * null, i3), a2.process(u2 * null, i3), o2.process(c2, r2.output[0], u2, a2.output[0]), s2[l2] = o2.left, n2[l2] = o2.right;
      }
    }
    clear() {
      this.lfo.clear(), this.delayL.clear(), this.delayR.clear(), this.output.clear();
    }
    nextPhase() {
      return this.lfo.process();
    }
    setOutput(e2, t2, s2, n2) {
      this.output.set(e2, t2, s2, $(n2) * yo);
    }
  });
  (class extends class {
  } {
    limits = { 0: 2 };
    update() {
      let e2 = this.parameters;
      this.lfo.setRate(ul(this.controlled(0, 3)));
      let t2 = this.flanger ? Al(this.controlled(1, 5)) : 0;
      for (let s2 of this.delays) s2.setCurve(this.flanger), s2.setPreDelay(0, ll(e2[2])), s2.setDepth(0, hl(e2[4])), s2.setFeedback(t2), e2[0] === 0 ? s2.tone.setGain(0) : s2.setTone(e2[0] === 2, dl(e2[1]), null);
      this.delayR.setPhase(0, gl(e2[6])), this.setOutput(this.flanger ? e2[15] : this.controlled(1, 15), e2[16], e2[17], e2[19]);
    }
  });
  (class extends class {
  } {
    type = 322;
    defaults = new Uint8Array([0, 0, 10, 8, 111, 0, 90, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 64, 0, 104]);
    flanger = false;
    constructor(e2, t2) {
      super(e2, t2), this.reset();
    }
  });
  (class extends class {
  } {
    type = 291;
    defaults = new Uint8Array([0, 0, 16, 11, 24, 104, 90, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 64, 0, 104]);
    flanger = true;
    constructor(e2, t2) {
      super(e2, t2), this.reset();
    }
  });
  (class extends class {
  } {
    type = 292;
    defaults = new Uint8Array([10, 5, 95, 79, 90, 54, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 64, 0, 96]);
    stepIncrement = 0;
    stepClock = 0;
    heldPhase = 0;
    constructor(e2, t2) {
      super(e2, t2), this.delayL.setCurve(true), this.delayR.setCurve(true), this.delayL.setStepSmoothing(true), this.delayR.setStepSmoothing(true), this.reset();
    }
    clear() {
      super.clear(), this.stepClock = 0, this.heldPhase = 0;
    }
    nextPhase() {
      let e2 = this.lfo.process();
      this.stepClock += this.stepIncrement;
      if (this.stepClock >= 0) this.heldPhase = e2, this.stepClock = -1;
      return this.heldPhase;
    }
    update() {
      let e2 = this.parameters;
      this.lfo.setRate(ul(e2[1])), this.stepIncrement = 2 * ul(this.controlled(1, 5)) / this.sampleRate;
      let t2 = Al(this.controlled(0, 3));
      for (let s2 of this.delays) s2.setPreDelay(0, ll(e2[0])), s2.setDepth(0, hl(e2[2])), s2.setFeedback(t2);
      this.delayR.setPhase(0, gl(e2[4])), this.setOutput(e2[15], e2[16], e2[17], e2[19]);
    }
  });
  (class extends class {
  } {
    type = 323;
    defaults = new Uint8Array([32, 8, 127, 90, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 64, 0, 96]);
    constructor(e2, t2) {
      super(e2, t2, 2, true), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { delayL: r2, delayR: a2, output: o2 } = this;
      for (let l2 = 0; l2 < i2; l2++) {
        let i3 = this.lfo.process(), c2 = e2[l2], u2 = t2[l2];
        r2.process(c2 * null, i3), a2.process(u2 * null, i3), o2.process(c2, r2.output[0] - a2.output[0], u2, a2.output[1] - r2.output[1]), s2[l2] = o2.left, n2[l2] = o2.right;
      }
    }
    update() {
      let e2 = this.parameters;
      this.lfo.setRate(ul(this.controlled(0, 1)));
      let t2 = hl(e2[2]) / 4, s2 = ll(e2[0]);
      for (let n2 = 0; n2 < 2; n2++) this.delayL.setPreDelay(n2, s2 + n2 * 0.03125), this.delayR.setPreDelay(n2, s2 + 0.5 + (n2 - 1) * 0.03125), this.delayL.setDepth(n2, t2), this.delayR.setDepth(n2, t2), this.delayR.setPhase(n2, gl(e2[3]));
      this.setOutput(this.controlled(1, 15), e2[16], e2[17], e2[19]);
    }
  });
  (class extends class {
  } {
    type = 320;
    defaults = new Uint8Array([24, 8, 127, 5, 66, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 64, 0, 112]);
    limits = { 3: 20, 4: 84, 5: 20 };
    minimums = { 4: 44 };
    mix;
    lfo;
    delay;
    output;
    pansL = new Float64Array(6);
    pansR = new Float64Array(6);
    constructor(e2, t2) {
      super(e2, t2), this.mix = new Po(e2), this.lfo = new ar(e2), this.delay = new Ml(e2, t2, 12, 212.5);
      for (let e3 = 0; e3 < 6; e3++) this.delay.setPhase(e3, e3 * 60), this.delay.setPhase(e3 + 6, e3 * 60);
      this.output = new Ll(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { delay: r2, pansL: a2, pansR: o2, output: l2 } = this, c2 = r2.output;
      for (let u2 = 0; u2 < i2; u2++) {
        let i3 = e2[u2], p2 = t2[u2];
        r2.process(this.mix.process(i3, p2) * null, this.lfo.process());
        let d2 = 0, h2 = 0;
        for (let e3 = 0; e3 < 6; e3++) d2 += a2[e3] * c2[e3], h2 += o2[e3] * c2[e3 + 6];
        l2.process(i3, d2, p2, h2), s2[u2] = l2.left, n2[u2] = l2.right;
      }
    }
    clear() {
      this.mix.clear(), this.lfo.clear(), this.delay.clear(), this.output.clear();
    }
    update() {
      let e2 = this.parameters;
      this.lfo.setRate(ul(this.controlled(0, 1)));
      for (let t2 = 0; t2 < 6; t2++) {
        let s2 = ll(e2[0]) + t2 * e2[3], n2 = hl(Math.max(0, Math.min(127, e2[2] + t2 * (e2[4] - 64))));
        this.delay.setPreDelay(t2, s2 - 0.03125), this.delay.setPreDelay(t2 + 6, s2), this.delay.setDepth(t2, n2), this.delay.setDepth(t2 + 6, n2);
        let i2 = e2[5] * null[t2] * null;
        this.pansL[t2] = 0.25 + i2, this.pansR[t2] = 0.25 - i2;
      }
      this.output.set(this.controlled(1, 15), e2[16], e2[17], $(e2[19]) * yo);
    }
  });
  (class extends class {
  } {
    type = 321;
    defaults = new Uint8Array([16, 8, 40, 40, 60, 96, 0, 0, 0, 0, 0, 0, 0, 0, 0, 127, 64, 64, 0, 127]);
    mix;
    chorusLFO;
    tremoloLFO;
    line1;
    line2;
    line3;
    output;
    tremoloOffset = 0;
    depth = 0;
    rest = 0;
    constructor(e2, t2) {
      super(e2, t2), this.mix = new Po(e2), this.chorusLFO = new ar(e2), this.tremoloLFO = new ar(e2), this.line1 = new Ml(e2, t2, 2, 112.5), this.line1.setPhase(1, 180), this.line2 = new Ml(e2, t2, 1, 12.5), this.line2.setDCBlocker(false), this.line2.setPhase(0, 90), this.line3 = new Ml(e2, t2, 1, 12.5), this.line3.setDCBlocker(false), this.line3.setPhase(0, 270), this.output = new Ll(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { line1: r2, line2: a2, line3: o2, depth: l2, rest: c2, output: u2 } = this;
      for (let p2 = 0; p2 < i2; p2++) {
        let i3 = e2[p2], d2 = t2[p2], h2 = this.chorusLFO.process();
        r2.process(this.mix.process(i3, d2) * null, h2);
        let g2 = r2.output[0], A2 = r2.output[1];
        a2.process(0.25 * (g2 + i3), h2), o2.process(0.25 * (A2 + d2), h2);
        let m2 = this.tremoloLFO.process(), f2 = m2 + this.tremoloOffset;
        if (f2 >= 1) f2 -= 2;
        let y2 = l2 * Math.abs(m2) + c2, b2 = l2 * Math.abs(f2) + c2;
        u2.process(i3, y2 * (2 * g2 + a2.output[0]), d2, b2 * (2 * A2 + o2.output[0])), s2[p2] = u2.left, n2[p2] = u2.right;
      }
    }
    clear() {
      this.mix.clear(), this.chorusLFO.clear(), this.tremoloLFO.clear(), this.line1.clear(), this.line2.clear(), this.line3.clear(), this.output.clear();
    }
    update() {
      let e2 = this.parameters;
      this.chorusLFO.setRate(ul(e2[1]));
      let t2 = ll(e2[0]), s2 = hl(e2[2]);
      this.line1.setPreDelay(0, t2 - 0.03125), this.line1.setPreDelay(1, t2), this.line1.setDepth(0, s2), this.line1.setDepth(1, s2), this.line2.setDepth(0, s2), this.line3.setDepth(0, s2), this.tremoloLFO.setRate(ul(this.controlled(0, 4))), this.tremoloOffset = gl(e2[3]) / 180, this.depth = $(e2[5]), this.rest = Yo(this.depth), this.output.set(this.controlled(1, 15), e2[16], e2[17], $(e2[19]) * yo);
    }
  });
  var Tl = class {
    output;
    line;
    dcBlocker;
    dampTaps;
    dampFeedback;
    reads;
    feedbackTap;
    feedbackRead;
    crossfades = true;
    damped = false;
    constructor(e2, t2, s2, n2, i2 = 0) {
      let r2 = e2 / W;
      this.line = t2.line(Math.ceil(n2 * e2 / 1e3 + 3 * r2)), this.dcBlocker = new Y(e2), this.dcBlocker.setHighPass(19.88), this.dampTaps = Array();
      for (let t3 = 0; t3 < s2; t3++) this.dampTaps.push(new Y(e2));
      this.dampFeedback = new Y(e2), this.output = new Float64Array(s2), this.reads = Array.from({ length: s2 }, () => new Di(this.line, e2, W, 0)), this.feedbackTap = i2, this.feedbackRead = new Di(this.line, e2, W, 1, true);
    }
    setTap(e2, t2) {
      let s2 = t2 * 32;
      if (this.crossfades) this.reads[e2].set(s2), e2 === this.feedbackTap && this.feedbackRead.set(s2, 1);
      else this.reads[e2].jump(s2), e2 === this.feedbackTap && this.feedbackRead.jump(s2, 1);
    }
    setCrossfade(e2) {
      this.crossfades = e2;
    }
    setDampTaps(e2) {
      this.damped = e2;
    }
    setHFDamp(e2) {
      for (let t2 of this.dampTaps) e2 === 1 / 0 ? t2.setOff() : t2.setDamp(e2, W);
      e2 === 1 / 0 ? this.dampFeedback.setOff() : this.dampFeedback.setDamp(e2, W);
    }
    feedback(e2 = 1) {
      return this.dampFeedback.process(this.feedbackRead.read(e2));
    }
    process(e2) {
      let { output: t2, reads: s2 } = this;
      this.line.write(this.dcBlocker.process(e2));
      for (let e3 = 0; e3 < t2.length; e3++) {
        let n2 = s2[e3].read();
        t2[e3] = this.damped ? this.dampTaps[e3].process(n2) : n2;
      }
    }
    clear() {
      this.line.clear(), this.dcBlocker.clear();
      for (let e2 of this.dampTaps) e2.clear();
      this.dampFeedback.clear(), this.output.fill(0);
    }
  };
  (class extends class {
  } {
    type = 336;
    defaults = new Uint8Array([101, 116, 88, 1, 0, 0, 0, 127, 0, 0, 0, 0, 0, 0, 0, 48, 64, 64, 0, 127]);
    limits = { 3: 1, 4: 1, 5: 1 };
    delayL;
    delayR;
    output;
    cross = false;
    feedback = 0;
    phaseL = 1;
    phaseR = 1;
    constructor(e2, t2) {
      super(e2, t2), this.delayL = new Tl(e2, t2, 1, 500), this.delayR = new Tl(e2, t2, 1, 500), this.delayL.setDampTaps(true), this.delayR.setDampTaps(true), this.output = new Ll(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { delayL: r2, delayR: a2, feedback: o2, phaseL: l2, phaseR: c2, output: u2 } = this;
      for (let p2 = 0; p2 < i2; p2++) {
        let i3 = e2[p2], d2 = t2[p2];
        this.cross ? (a2.process(d2 * null + r2.feedback(2) * o2), r2.process(i3 * null + a2.output[0] * o2)) : (r2.process(i3 * null + r2.feedback() * o2), a2.process(d2 * null + a2.feedback() * o2)), u2.process(i3, l2 * r2.output[0], d2, c2 * a2.output[0]), s2[p2] = u2.left, n2[p2] = u2.right;
      }
    }
    clear() {
      this.delayL.clear(), this.delayR.clear(), this.output.clear();
    }
    update() {
      let e2 = this.parameters;
      this.delayL.setTap(0, bl(e2[0])), this.delayR.setTap(0, bl(e2[1])), this.feedback = Al(this.controlled(0, 2)), this.cross = e2[3] === 1, this.phaseL = e2[4] === 1 ? -0.5 : 1, this.phaseR = e2[5] === 1 ? -0.5 : 1, this.delayL.setHFDamp(ml(e2[7])), this.delayR.setHFDamp(ml(e2[7])), this.output.set(this.controlled(1, 15), e2[16], e2[17], $(e2[19]) * yo);
    }
  });
  (class extends class {
  } {
    type = 337;
    defaults = new Uint8Array([90, 108, 88, 1, 12, 21, 90, 127, 0, 0, 0, 0, 0, 0, 0, 40, 64, 64, 0, 127]);
    limits = { 3: 1 };
    delayL;
    delayR;
    lfo;
    modulationL;
    modulationR;
    output;
    cross = false;
    feedback = 0;
    constructor(e2, t2) {
      super(e2, t2), this.delayL = new Tl(e2, t2, 1, 500), this.delayR = new Tl(e2, t2, 1, 500), this.delayL.setDampTaps(true), this.delayR.setDampTaps(true), this.lfo = new ar(e2), this.modulationL = new Ml(e2, t2, 1, 50), this.modulationR = new Ml(e2, t2, 1, 50), this.modulationL.setDCBlocker(false), this.modulationR.setDCBlocker(false), this.output = new Ll(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { delayL: r2, delayR: a2, modulationL: o2, modulationR: l2, feedback: c2, output: u2 } = this;
      for (let p2 = 0; p2 < i2; p2++) {
        let i3 = e2[p2], d2 = t2[p2];
        this.cross ? (a2.process(d2 * null + r2.feedback(2) * c2), r2.process(i3 * null + a2.output[0] * c2)) : (r2.process(i3 * null + r2.feedback() * c2), a2.process(d2 * null + a2.feedback() * c2));
        let h2 = this.lfo.process();
        o2.process(r2.output[0], h2), l2.process(a2.output[0], h2), u2.process(i3, o2.output[0], d2, l2.output[0]), s2[p2] = u2.left, n2[p2] = u2.right;
      }
    }
    clear() {
      this.delayL.clear(), this.delayR.clear(), this.lfo.clear(), this.modulationL.clear(), this.modulationR.clear(), this.output.clear();
    }
    update() {
      let e2 = this.parameters;
      this.delayL.setTap(0, bl(e2[0])), this.delayR.setTap(0, bl(e2[1])), this.feedback = Al(e2[2]), this.cross = e2[3] === 1, this.lfo.setRate(ul(this.controlled(0, 4)));
      let t2 = 4 * hl(e2[5]);
      this.modulationL.setDepth(0, t2), this.modulationR.setDepth(0, t2), this.modulationR.setPhase(0, gl(e2[6])), this.delayL.setHFDamp(ml(e2[7])), this.delayR.setHFDamp(ml(e2[7])), this.output.set(this.controlled(1, 15), e2[16], e2[17], $(e2[19]) * yo);
    }
  });
  (class extends class {
  } {
    gainsL;
    gainsR;
    mix;
    delay;
    output;
    tapCount;
    feedback = 0;
    constructor(e2, t2, s2) {
      super(e2, t2), this.tapCount = s2, this.gainsL = new Float64Array(s2), this.gainsR = new Float64Array(s2), this.mix = new Po(e2), this.delay = new Tl(e2, t2, 2 * s2, 1e3, s2), this.output = new Ll(e2);
    }
    setParameter(e2, t2) {
      if (this.timeParameters.includes(e2)) t2 = Math.min(t2, 115);
      super.setParameter(e2, t2);
    }
    process(e2, t2, s2, n2, i2) {
      let { delay: r2, gainsL: a2, gainsR: o2, tapCount: l2, output: c2 } = this, u2 = r2.output;
      for (let p2 = 0; p2 < i2; p2++) {
        let i3 = e2[p2], d2 = t2[p2];
        r2.process(this.mix.process(i3, d2) * null + r2.feedback() * this.feedback);
        let h2 = 0, g2 = 0;
        for (let e3 = 0; e3 < l2; e3++) h2 += a2[e3] * u2[e3], g2 += o2[e3] * u2[e3 + l2];
        c2.process(i3, h2, d2, g2), s2[p2] = c2.left, n2[p2] = c2.right;
      }
    }
    clear() {
      this.mix.clear(), this.delay.clear(), this.output.clear();
    }
    updateDelay(e2, t2) {
      let s2 = this.parameters;
      for (let e3 = 0; e3 < this.tapCount; e3++) {
        let t3 = yl(s2[this.timeParameters[e3]]);
        this.delay.setTap(e3, t3 - 0.03125), this.delay.setTap(e3 + this.tapCount, t3);
      }
      this.feedback = Al(e2), this.delay.setHFDamp(ml(t2)), this.output.set(this.controlled(1, 15), s2[16], s2[17], $(s2[19]) * yo);
    }
  });
  (class extends class {
  } {
    type = 338;
    defaults = new Uint8Array([20, 0, 7, 80, 127, 127, 127, 127, 0, 0, 0, 0, 0, 0, 0, 48, 64, 64, 0, 127]);
    timeParameters = [0, 1, 2];
    constructor(e2, t2) {
      super(e2, t2, 3), this.reset();
    }
    update() {
      let e2 = this.parameters;
      this.gainsL[0] = this.gainsR[0] = $(e2[4]), this.gainsL[1] = $(e2[5]), this.gainsR[2] = $(e2[6]), this.updateDelay(this.controlled(0, 3), e2[7]);
    }
  });
  (class extends class {
  } {
    type = 339;
    defaults = new Uint8Array([60, 20, 40, 0, 127, 127, 127, 127, 80, 127, 0, 0, 0, 0, 0, 48, 64, 64, 0, 127]);
    timeParameters = [0, 1, 2, 3];
    constructor(e2, t2) {
      super(e2, t2, 4), this.reset();
    }
    update() {
      let e2 = this.parameters;
      for (let t2 = 0; t2 < 4; t2++) {
        let s2 = $(e2[4 + t2]);
        this.gainsL[t2] = s2 * null[t2], this.gainsR[t2] = s2 * null[3 - t2];
      }
      this.updateDelay(this.controlled(0, 8), e2[9]);
    }
  });
  (class extends class {
  } {
    type = 340;
    defaults = new Uint8Array([60, 80, 80, 127, 64, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 48, 64, 64, 0, 127]);
    mix;
    delay;
    output;
    position = 0;
    target = 0;
    slew = 0;
    feedback = 0;
    panL = 0;
    panR = 0;
    constructor(e2, t2) {
      super(e2, t2), this.mix = new Po(e2), this.delay = new Tl(e2, t2, 2, 1e3, 1), this.delay.setDampTaps(true), this.delay.setCrossfade(false), this.output = new Ll(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { delay: r2, panL: a2, panR: o2, output: l2 } = this;
      for (let c2 = 0; c2 < i2; c2++) {
        let i3 = e2[c2], u2 = t2[c2];
        this.position += this.slew * (this.target - this.position), r2.setTap(0, (this.position - 1) / 32), r2.setTap(1, this.position / 32), r2.process(this.mix.process(i3, u2) * null + r2.feedback() * this.feedback), l2.process(i3, a2 * r2.output[0], u2, o2 * r2.output[1]), s2[c2] = l2.left, n2[c2] = l2.right;
      }
    }
    clear() {
      this.mix.clear(), this.delay.clear(), this.output.clear(), this.position = 0;
    }
    update() {
      let e2 = this.parameters;
      this.target = function(e3) {
        return fl(el, e3);
      }(this.controlled(0, 0)) * 127 / 128 * 32, this.slew = 1 - (1 - 1 / (W * Il(e2[1]))) ** (W / this.sampleRate), this.feedback = Al(this.controlled(1, 2)), this.delay.setHFDamp(ml(e2[3])), this.panL = ko(e2[4]), this.panR = wo(e2[4]), this.output.set(e2[15], e2[16], e2[17], $(e2[19]) * yo);
    }
  });
  var Rl = class {
    output;
    early;
    line;
    dcBlocker;
    step;
    reads;
    earlyReads;
    feedbackReads;
    phases;
    increments;
    windows;
    preDelays;
    feedback = 0;
    constructor(e2, t2, s2) {
      this.step = e2 / W, this.line = t2.line(Math.ceil(356 * e2 / 1e3 + 3 * this.step)), this.dcBlocker = new Y(e2), this.dcBlocker.setHighPass(19.88), this.output = new Float64Array(s2), this.early = new Float64Array(s2), this.phases = new Float64Array(s2), this.increments = new Float64Array(s2), this.windows = new Float64Array(s2), this.preDelays = new Float64Array(s2);
      let n2 = (t3, s3) => Array.from({ length: t3 }, () => new Di(this.line, e2, W, s3));
      this.reads = n2(2 * s2, 0), this.earlyReads = n2(2 * s2, 0), this.feedbackReads = n2(2, 1);
    }
    setVoice(e2, t2, s2) {
      this.windows[e2] = s2 * 32, this.increments[e2] = (1 - t2) / (s2 * 32 * this.step), this.place(e2);
    }
    setPreDelay(e2, t2) {
      this.preDelays[e2] = t2 * 32, this.place(e2);
    }
    setFeedback(e2) {
      this.feedback = e2;
    }
    process(e2) {
      let { line: t2, step: s2, phases: n2, increments: i2 } = this;
      for (let e3 = 0; e3 < n2.length; e3++) {
        let t3 = n2[e3] + i2[e3];
        t3 -= Math.floor(t3), n2[e3] = t3;
      }
      if (this.feedback !== 0) {
        let t3 = n2[0] - i2[0] * s2;
        t3 -= Math.floor(t3), e2 += this.feedback * this.voice(this.feedbackReads, 0, t3);
      }
      t2.write(this.dcBlocker.process(e2));
      for (let e3 = 0; e3 < n2.length; e3++) {
        this.output[e3] = this.voice(this.reads, e3, n2[e3]);
        let t3 = n2[e3] + i2[e3] * s2;
        t3 -= Math.floor(t3), this.early[e3] = this.voice(this.earlyReads, e3, t3);
      }
    }
    clear() {
      this.line.clear(), this.dcBlocker.clear(), this.phases.fill(0.5), this.output.fill(0), this.early.fill(0);
    }
    place(e2) {
      let t2 = this.preDelays[e2], s2 = this.windows[e2];
      for (let n2 = 0; n2 < 2; n2++) this.reads[2 * e2 + n2].set(t2, s2), this.earlyReads[2 * e2 + n2].set(t2 - 1, s2), e2 === 0 && this.feedbackReads[n2].set(t2 + 1, s2);
    }
    voice(e2, t2, s2) {
      let n2 = s2 < 0.5 ? s2 + 0.5 : s2 - 0.5, i2 = 1 - Math.abs(2 * s2 - 1);
      return i2 * e2[2 * t2].read(s2) + (1 - i2) * e2[2 * t2 + 1].read(n2);
    }
  };
  (class extends class {
  } {
    gainsL;
    gainsR;
    shifter;
    mix;
    output;
    constructor(e2, t2, s2) {
      super(e2, t2), this.gainsL = new Float64Array(s2), this.gainsR = new Float64Array(s2), this.mix = new Po(e2), this.shifter = new Rl(e2, t2, s2), this.output = new Ll(e2);
    }
    setParameter(e2, t2) {
      if (this.fineParameters.includes(e2)) t2 = Math.max(14, Math.min(114, t2));
      super.setParameter(e2, t2);
    }
    process(e2, t2, s2, n2, i2) {
      let { shifter: r2, gainsL: a2, gainsR: o2, output: l2 } = this;
      for (let c2 = 0; c2 < i2; c2++) {
        let i3 = e2[c2], u2 = t2[c2];
        r2.process(this.mix.process(i3, u2) * this.inputGain);
        let p2 = 0, d2 = 0;
        for (let e3 = 0; e3 < a2.length; e3++) p2 += a2[e3] * r2.early[e3], d2 += o2[e3] * r2.output[e3];
        l2.process(i3, p2, u2, d2), s2[c2] = l2.left, n2[c2] = l2.right;
      }
    }
    clear() {
      this.mix.clear(), this.shifter.clear(), this.output.clear();
    }
    updateOutput() {
      let e2 = this.parameters;
      this.output.set(e2[15], e2[16], e2[17], $(e2[19]) * yo);
    }
  });
  (class extends class {
  } {
    type = 352;
    defaults = new Uint8Array([71, 62, 0, 127, 59, 66, 0, 0, 2, 64, 0, 0, 0, 0, 0, 48, 64, 64, 0, 95]);
    limits = { 0: 76, 4: 76, 8: 4 };
    minimums = { 0: 40, 4: 40 };
    fineParameters = [1, 5];
    inputGain = 1.9921875;
    constructor(e2, t2) {
      super(e2, t2, 2), this.reset();
    }
    update() {
      let e2 = this.parameters, t2 = wl(e2[8]);
      for (let s2 = 0; s2 < 2; s2++) {
        let n2 = 4 * s2, i2 = Math.max(40, Math.min(76, this.controlled(s2, n2)));
        this.shifter.setVoice(s2, Cl(i2, e2[n2 + 1]), t2), this.shifter.setPreDelay(s2, ll(e2[n2 + 2]));
        let r2 = s2 === 0 ? Bo(e2[9]) : Eo(e2[9]);
        this.gainsL[s2] = r2 * ko(e2[n2 + 3]), this.gainsR[s2] = r2 * wo(e2[n2 + 3]);
      }
      this.updateOutput();
    }
  });
  (class extends class {
  } {
    type = 353;
    defaults = new Uint8Array([71, 64, 84, 95, 2, 64, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 58, 0, 127]);
    limits = { 0: 76, 4: 4 };
    minimums = { 0: 40 };
    fineParameters = [1];
    inputGain = 127 / 128;
    constructor(e2, t2) {
      super(e2, t2, 1), this.reset();
    }
    update() {
      let e2 = this.parameters, t2 = Math.max(40, Math.min(76, this.controlled(0, 0)));
      this.shifter.setVoice(0, Cl(t2, e2[1]), wl(e2[4])), this.shifter.setFeedback(Al(this.controlled(1, 2))), this.shifter.setPreDelay(0, ll(e2[3])), this.gainsL[0] = ko(e2[5]), this.gainsR[0] = wo(e2[5]), this.updateOutput();
    }
  });
  let Pl = new Int16Array([14842, 14696, 14551, 14407, 14265, 14124, 13985, 13846, 13709, 13573, 13439, 13305, 13173, 13042, 12912, 12783, 12656, 12529, 12404, 12279, 12156, 11912, 11673, 11438, 11206, 10978, 10754, 10534, 10317, 10103, 9893, 9686, 9483, 9282, 9084, 8890, 8698, 8509, 8323, 8140, 7959, 7781, 7606, 7433, 7262, 7094, 6928, 6764, 6603, 6444, 6286, 6131, 5978, 5828, 5679, 5532, 4824, 4159, 3534, 2943, 2386, 1858, 1357, 882, 430, 0, -410, -802, -1177, -1536, -1880, -2210, -2526, -2831, -3124, -3406, -3678, -3941, -4194, -4439, -4676, -4905, -5127, -5342, -5550, -5753, -5949, -6140, -6326, -6506, -6682, -6853, -7020, -7183, -7341, -7496, -7647, -7795, -7939, -8080, -8218, -8353, -8486, -8615, -8742, -8866, -8988, -9108, -9225, -9340, -9453, -9564, -9674, -9781, -9887, -9990, -10093, -10193, -10292, -10390, -10486, -10581, -10674, -10766, -10857, -10947, -10947, -10947]), Ol = new Uint8Array([16, 17, 19, 20, 22, 23, 25, 26, 28, 29, 30, 32, 33, 34, 36, 37, 38, 40, 41, 42, 44, 47, 49, 51, 53, 55, 57, 60, 62, 64, 66, 69, 71, 73, 75, 77, 79, 81, 83, 85, 87, 89, 91, 92, 94, 96, 97, 99, 101, 102, 103, 104, 106, 107, 108, 110, 118, 123, 127]);
  var Nl = class {
    lfo;
    scale;
    feedbackDelay;
    feedbackFraction;
    historyLength;
    dcBlockers;
    states;
    history;
    coefficient = 0;
    manual = 0;
    sweep = 0;
    depth = 0;
    resonance = 0;
    constructor(e2, t2) {
      this.lfo = new ar(e2), this.scale = W / e2;
      let s2 = Math.max(1, e2 / W);
      this.feedbackDelay = Math.floor(s2), this.feedbackFraction = s2 - this.feedbackDelay, this.historyLength = this.feedbackDelay + 1, this.dcBlockers = Array(t2);
      for (let s3 = 0; s3 < t2; s3++) this.dcBlockers[s3] = new Y(e2), this.dcBlockers[s3].setHighPass(19.88);
      this.states = new Float64Array(t2 * 8), this.history = new Float64Array(t2 * this.historyLength);
    }
    setManual(e2) {
      this.manual = 0.45 * Pl[e2] / 8192, this.sweep = 0.9 * Ol[Math.min(e2, 58)] / 128;
    }
    setRate(e2) {
      this.lfo.setRate(e2);
    }
    setDepth(e2) {
      this.depth = e2;
    }
    setResonance(e2) {
      this.resonance = Sl(e2);
    }
    step() {
      this.coefficient = -kn(1 - (this.manual + this.sweep * this.depth * Math.abs(this.lfo.process())), this.scale);
    }
    process(e2, t2) {
      let { states: s2, history: n2, coefficient: i2 } = this, r2 = e2 * this.historyLength, a2 = n2[r2 + this.feedbackDelay - 1], o2 = a2 + (n2[r2 + this.feedbackDelay] - a2) * this.feedbackFraction, l2 = this.dcBlockers[e2].process(t2 + this.resonance * o2), c2 = (e2 + 1) * 8;
      for (let t3 = e2 * 8; t3 < c2; t3++) {
        let e3 = i2 * l2 + s2[t3];
        s2[t3] = l2 - i2 * e3, l2 = e3;
      }
      for (let e3 = r2 + this.historyLength - 1; e3 > r2; e3--) n2[e3] = n2[e3 - 1];
      return n2[r2] = l2, l2;
    }
    clear() {
      this.lfo.clear(), this.states.fill(0), this.history.fill(0);
      for (let e2 of this.dcBlockers) e2.clear();
    }
  };
  (class extends class {
  } {
    type = 288;
    defaults = new Uint8Array([36, 16, 64, 16, 127, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 0, 104]);
    phaser;
    shelvesL;
    shelvesR;
    wet = 0;
    gain = 0;
    constructor(e2) {
      super(e2), this.phaser = new Nl(e2, 2), this.shelvesL = new xo(e2), this.shelvesR = new xo(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { phaser: r2, wet: a2, gain: o2 } = this;
      for (let l2 = 0; l2 < i2; l2++) {
        r2.step();
        let i3 = e2[l2], c2 = t2[l2];
        s2[l2] = this.shelvesL.process(i3 + a2 * r2.process(0, i3)) * o2, n2[l2] = this.shelvesR.process(c2 + a2 * r2.process(1, c2)) * o2;
      }
    }
    clear() {
      this.phaser.clear(), this.shelvesL.clear(), this.shelvesR.clear();
    }
    update() {
      let e2 = this.parameters;
      this.phaser.setManual(this.controlled(0, 0)), this.phaser.setRate(ul(this.controlled(1, 1))), this.phaser.setDepth(hl(e2[2]) / 16), this.phaser.setResonance(e2[3]), this.wet = $(e2[4]) * (127 / 128), this.shelvesL.setLow(null.low200, Z(e2[16])), this.shelvesL.setHigh(null.high4k, Z(e2[17])), this.shelvesR.setLow(null.low200, Z(e2[16])), this.shelvesR.setHigh(null.high4k, Z(e2[17])), this.gain = $(e2[19]) * yo;
    }
  });
  let Fl = W / Math.PI * Math.atan(0.4143646408839779);
  var ql = class {
    filter;
    lfo;
    sideChain1;
    sideChain2;
    scale;
    attack;
    attackSeed;
    release;
    smoothing;
    bandPass = false;
    peak = 0;
    peakValue = 0;
    manual = 0;
    sensitivity = 0;
    depth = 0;
    up = true;
    envelopeOn = true;
    envelope = 0;
    coefficient = 0;
    lastCoefficient = -1;
    lastDamping = -1;
    constructor(e2) {
      this.filter = new wn(e2), this.lfo = new ar(e2), this.sideChain1 = new Y(e2), this.sideChain1.setHighPass(Fl, null), this.sideChain2 = new Y(e2), this.sideChain2.setHighPass(Fl, null), this.scale = W / e2, this.attack = 1.03662109375 ** this.scale, this.attackSeed = null * (this.attack - 1) / 0.03662109375, this.release = null ** this.scale, this.smoothing = 1 - null ** this.scale;
    }
    setFilterType(e2) {
      this.bandPass = e2, this.updatePeak();
    }
    setPeak(e2) {
      this.peakValue = e2, this.updatePeak();
    }
    setManual(e2) {
      this.manual = e2;
    }
    setSensitivity(e2) {
      this.sensitivity = 4 * e2;
    }
    setRate(e2) {
      this.lfo.setRate(e2);
    }
    setDepth(e2) {
      this.depth = e2;
    }
    setPolarity(e2) {
      this.up = e2;
    }
    setEnvelope(e2) {
      this.envelopeOn = e2;
    }
    process(e2) {
      let t2 = 0;
      if (this.envelopeOn) {
        let s3 = Math.abs(this.sideChain2.process(this.sideChain1.process(e2)) * (127 / 32) * this.sensitivity), n3 = this.envelope;
        n3 = s3 >= 0.1 * n3 ? n3 * this.attack + this.attackSeed : n3 * this.release, this.envelope = n3 = Math.min(n3, 1), t2 = n3 < 0.1 ? 4.9609375 * n3 : 0.5555419921875 * n3 + 0.4444580078125;
      }
      let s2 = this.depth * Math.abs(this.lfo.process()) + t2, n2 = this.up ? this.manual - 0.1 + 127 / 128 * s2 : this.manual + 0.1 - s2;
      n2 = Math.max(0, Math.min(n2, 1));
      let i2 = 127 / 128 * n2 < 0.5 ? Math.PI * (3 * n2 / 32 + 1 / 64) : Math.PI * (3 * n2 / 8 - 1 / 8), r2 = this.coefficient += this.smoothing * (i2 - this.coefficient), a2 = this.bandPass ? this.peak * Math.max(0.1, Math.min(0.4, r2)) : 1;
      a2 = Math.min(a2, 1.95, 2 - r2);
      if (r2 !== this.lastCoefficient || a2 !== this.lastDamping) this.design(r2, a2);
      return this.filter.process(e2);
    }
    clear() {
      this.filter.clear(), this.lfo.clear(), this.sideChain1.clear(), this.sideChain2.clear(), this.envelope = 0, this.coefficient = 0, this.lastCoefficient = -1;
    }
    updatePeak() {
      let e2 = this.peakValue;
      this.peak = this.bandPass ? 4 * 40 ** (-e2 / 127) : 25 ** (-e2 / 127), this.lastCoefficient = -1;
    }
    design(e2, t2) {
      this.lastCoefficient = e2, this.lastDamping = t2;
      let s2 = e2 * t2 * (this.bandPass ? 1 : this.peak), n2 = 4 - 2 * s2 - e2 * e2, i2 = e2 / Math.sqrt(n2);
      if (this.bandPass) {
        let e3 = 2 * s2 / n2, t3 = Math.sqrt(i2 * i2 + 0.25 * e3 * e3) - 0.5 * e3, r2 = t3 + e3;
        if (this.scale !== 1) {
          let e4 = W / Math.PI * Math.atan(t3), s3 = W / Math.PI * Math.atan(r2);
          t3 = this.filter.prewarp(e4), r2 = Math.max(this.filter.prewarp(s3), t3 * s3 / e4);
        }
        let a2 = r2 - t3;
        this.filter.setAnalog(0, 127 / 64 * a2, 0, 1, a2, t3 * r2);
      } else {
        let t3 = this.scale === 1 ? 1 : i2 / this.filter.prewarp(W / Math.PI * Math.atan(i2)), r2 = 0.49609375 * e2 * e2;
        this.filter.setAnalog(0, r2 * t3, r2, n2 * t3 * t3, 2 * s2 * t3, e2 * e2);
      }
    }
  };
  (class extends class {
  } {
    type = 289;
    defaults = new Uint8Array([1, 0, 68, 62, 40, 72, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 64, 96]);
    limits = { 0: 1, 6: 1 };
    mix;
    wah;
    shelves;
    pan;
    constructor(e2) {
      super(e2), this.mix = new Po(e2), this.wah = new ql(e2), this.shelves = new xo(e2), this.pan = new Oo(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      for (let r2 = 0; r2 < i2; r2++) {
        let i3 = this.mix.process(e2[r2], t2[r2]) * vo;
        this.pan.process(this.shelves.process(this.wah.process(i3))), s2[r2] = this.pan.left, n2[r2] = this.pan.right;
      }
    }
    clear() {
      this.mix.clear(), this.wah.clear(), this.shelves.clear(), this.pan.clear();
    }
    update() {
      let e2 = this.parameters;
      this.wah.setFilterType(e2[0] === 1), this.wah.setPeak(e2[3]), this.wah.setSensitivity($(e2[1])), this.wah.setManual($(this.controlled(0, 2))), this.wah.setRate(ul(this.controlled(1, 4))), this.wah.setDepth(hl(e2[5]) / 16), this.wah.setPolarity(e2[6] === 1), this.shelves.setLow(null.low200, Z(e2[16])), this.shelves.setHigh(null.high4k, Z(e2[17])), this.pan.set(e2[18], $(e2[19]) * 4 * bo);
    }
  });
  let Gl = [[6562, 3968, 6144, 16256, 2898, 4864, 2304, 6144], [1852, 7168, 6144, 8192, 5264, 6912, 3968, 7808], [1010, 4096, 12288, 720, 1472, 1792, 8192, 12288], [3535, 7680, 6144, 8192, 3774, 5888, 5632, 8576], [3535, 5504, 10880, 7680, 841, 2432, 5632, 6784]].map(([e2, t2, s2, n2, i2, r2, a2, o2]) => ({ f1: e2 / 32768, q1: t2 / 32768, low1: s2 / 8192, band1: n2 / 8192, f2: i2 / 8192, q2: r2 / 32768, high2: a2 / 8192, band2: o2 / 8192 }));
  var Ul = class {
    formant1;
    formant2;
    average;
    scale;
    constructor(e2) {
      this.formant1 = new wn(e2), this.formant2 = new wn(e2), this.average = new Y(e2), this.average.setLowPass(8e3), this.scale = W / e2;
    }
    load(e2) {
      let t2 = Gl[e2];
      {
        let { f: f2, s2: e3, l: l2 } = this.prototype(t2.f1, t2.q1), s2 = 1.25 * t2.q1 * f2;
        this.formant1.setAnalog(0, s2 * (2 * t2.band1 - t2.low1 * f2) * l2, s2 * t2.low1 * f2, e3 * l2 * l2, 2 * f2 * t2.q1 * l2, f2 * f2);
      }
      {
        let { f: f2, s2: e3, l: l2 } = this.prototype(t2.f2, t2.q2), s2 = 2.5 * t2.q2;
        this.formant2.setAnalog(s2 * (2 * t2.high2 + f2 * t2.band2) * l2 * l2, s2 * f2 * t2.band2 * l2, 0, e3 * l2 * l2, 2 * f2 * t2.q2 * l2, f2 * f2);
      }
    }
    process(e2) {
      return this.formant1.process(e2) + this.average.process(this.formant2.process(e2));
    }
    clear() {
      this.formant1.clear(), this.formant2.clear(), this.average.clear();
    }
    prototype(f2, e2) {
      let t2 = 4 - 2 * f2 * e2 - f2 * f2, s2 = f2 / Math.sqrt(t2);
      return { f: f2, s2: t2, l: this.scale === 1 ? 1 : s2 / this.formant1.prewarp(W / Math.PI * Math.atan(s2)) };
    }
  }, Kl = class {
    bankA;
    bankB;
    sampleRate;
    vowel = 0;
    onB = false;
    target = 0;
    fade = 0;
    rate = 0;
    constructor(e2) {
      this.sampleRate = e2, this.bankA = new Ul(e2), this.bankB = new Ul(e2), this.clear();
    }
    setVowel(e2) {
      if (e2 === this.vowel) return;
      this.vowel = e2, this.onB = !this.onB, (this.onB ? this.bankB : this.bankA).load(e2), this.target = this.onB ? -1 : 0;
    }
    setAccel(e2) {
      this.rate = 1 - (1 - 1 / (W * e2)) ** (W / this.sampleRate);
    }
    process(e2) {
      let t2 = this.fade += this.rate * (this.target - this.fade);
      return (1 + t2) * this.bankA.process(e2) + t2 * this.bankB.process(e2);
    }
    clear() {
      this.bankA.clear(), this.bankB.clear(), this.bankA.load(0), this.bankB.load(1), this.vowel = 0, this.onB = false, this.target = 0, this.fade = 0;
    }
  };
  (class extends class {
  } {
    type = 259;
    defaults = new Uint8Array([48, 1, 0, 127, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 64, 127]);
    limits = { 1: 1, 2: 4 };
    mix;
    drive;
    dcBlocker;
    formants;
    shelves;
    pan;
    driveOn = false;
    constructor(e2) {
      super(e2), this.mix = new Po(e2), this.drive = new Ho(e2), this.drive.setPreset(Go), this.dcBlocker = new Y(e2), this.dcBlocker.setHighPass(19.88), this.formants = new Kl(e2), this.shelves = new xo(e2), this.pan = new Oo(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      for (let r2 = 0; r2 < i2; r2++) {
        let i3 = this.mix.process(e2[r2], t2[r2]) * vo, a2 = this.drive.process(i3), o2 = this.dcBlocker.process(i3);
        this.pan.process(this.shelves.process(this.formants.process(this.driveOn ? a2 : o2))), s2[r2] = this.pan.left, n2[r2] = this.pan.right;
      }
    }
    clear() {
      this.mix.clear(), this.drive.clear(), this.dcBlocker.clear(), this.formants.clear(), this.shelves.clear(), this.pan.clear();
    }
    update() {
      let e2 = this.parameters;
      this.drive.setDrive(e2[0]), this.driveOn = e2[1] === 1, this.formants.setAccel(Il(e2[3])), this.formants.setVowel(Math.max(0, Math.min(4, e2[2] + Math.trunc(this.controlOffset(0) * 5 / 128)))), this.shelves.setLow(null.low200, Z(e2[16])), this.shelves.setHigh(null.high4k, Z(e2[17])), this.pan.set(e2[18], $(this.controlled(1, 19)) * bo * 127 / 128);
    }
  });
  let zl = W / Math.PI * Math.atan(Math.sqrt(0.039559932804110805)), Hl = Math.sqrt(0.5433136075735092) / 0.1474609375, Jl = W / Math.PI * Math.atan(0.19893161611357066);
  var Vl = class {
    left = 0;
    right = 0;
    hornLine;
    drumLine;
    dcBlocker;
    hornCrossover;
    drumCrossover;
    sampleRate;
    hornLeft;
    hornRight;
    drumLeft;
    drumRight;
    hornTapLeft = new Bi();
    hornTapRight = new Bi();
    drumTapLeft = new Bi();
    drumTapRight = new Bi();
    hornGain = 0;
    drumGain = 0;
    depth = 0;
    rest = 1;
    hornTarget = 0;
    drumTarget = 0;
    hornSpeed = 0;
    drumSpeed = 0;
    hornRamp = 0;
    drumRamp = 0;
    hornPhase = 0;
    drumPhase = 0;
    constructor(e2, t2) {
      this.sampleRate = e2;
      let s2 = e2 / W;
      this.hornLine = t2.line(Math.ceil(903 * s2)), this.drumLine = t2.line(Math.ceil(1190 * s2)), this.hornLeft = new _i(s2, 0), this.hornRight = new _i(s2, 0), this.drumLeft = new _i(s2, 0), this.drumRight = new _i(s2, 0), this.hornLeft.set(0, 33.25), this.hornRight.set(1, 33.25), this.drumLeft.set(0, 20), this.drumRight.set(1, 20), this.hornTapLeft.set(123 * s2), this.hornTapRight.set(902 * s2), this.drumTapLeft.set(328 * s2), this.drumTapRight.set(1189 * s2), this.dcBlocker = new Y(e2), this.dcBlocker.setHighPass(19.88), this.hornCrossover = new wn(e2);
      let n2 = this.hornCrossover.prewarp(zl);
      this.hornCrossover.setAnalog(1, 0, 0, 1, n2 / Hl, n2 * n2), this.drumCrossover = new Y(e2), this.drumCrossover.setLowPass(Jl);
    }
    setRates(e2, t2) {
      this.hornTarget = e2, this.drumTarget = t2;
    }
    setAcceleration(e2, t2) {
      let s2 = W / this.sampleRate;
      this.hornRamp = 1 - (1 - 1 / (W * e2)) ** s2, this.drumRamp = 1 - (1 - 1 / (W * t2)) ** s2;
    }
    setLevels(e2, t2) {
      this.hornGain = e2, this.drumGain = t2;
    }
    setSeparation(e2) {
      this.depth = e2, this.rest = Yo(e2);
    }
    settle() {
      this.hornSpeed = this.hornTarget, this.drumSpeed = this.drumTarget;
    }
    process(e2) {
      let { hornLine: t2, drumLine: s2 } = this, n2 = 0.5 * this.dcBlocker.process(e2);
      t2.write(this.hornGain * this.hornCrossover.process(n2)), s2.write(this.drumGain * this.drumCrossover.process(n2)), this.hornSpeed += this.hornRamp * (this.hornTarget - this.hornSpeed), this.drumSpeed += this.drumRamp * (this.drumTarget - this.drumSpeed);
      let i2 = this.hornPhase = ir(this.hornPhase + 2 * this.hornSpeed / this.sampleRate), r2 = this.drumPhase = ir(this.drumPhase + 2 * this.drumSpeed / this.sampleRate), a2 = ir(i2 - this.hornSpeed / 16e3), o2 = ir(r2 - this.drumSpeed / 16e3), l2 = ir(i2 + 0.5), c2 = (this.rest + this.depth * Math.abs(l2)) * 0.5 * (this.hornLeft.read(t2, i2 * i2) + this.hornTapLeft.read(t2)), u2 = ir(a2 + 1), p2 = (this.rest + this.depth * (1 - Math.abs(ir(a2 + 0.5)))) * 0.5 * (this.hornRight.read(t2, u2 * u2) + this.hornTapRight.read(t2)), d2 = this.drumLeft.read(s2, Math.abs(r2)), h2 = this.drumRight.read(s2, Math.abs(o2));
      this.left = 127 / 32 * c2 - this.drumTapLeft.read(s2) - 1.5 * d2, this.right = 127 / 32 * p2 - this.drumTapRight.read(s2) - 1.5 * h2;
    }
    clear() {
      this.hornLine.clear(), this.drumLine.clear(), this.dcBlocker.clear(), this.hornCrossover.clear(), this.drumCrossover.clear(), this.hornPhase = this.drumPhase = 0, this.left = this.right = 0;
    }
  };
  (class extends class {
  } {
    type = 290;
    defaults = new Uint8Array([6, 113, 24, 127, 17, 120, 88, 64, 96, 0, 0, 0, 0, 0, 0, 0, 64, 64, 0, 127]);
    mix;
    rotary;
    shelvesL;
    shelvesR;
    gain = 0;
    constructor(e2, t2) {
      super(e2, t2), this.mix = new Po(e2), this.rotary = new Vl(e2, t2), this.shelvesL = new xo(e2), this.shelvesR = new xo(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { rotary: r2, gain: a2 } = this;
      for (let o2 = 0; o2 < i2; o2++) r2.process(this.mix.process(e2[o2], t2[o2]) * vo), s2[o2] = this.shelvesL.process(r2.left) * a2, n2[o2] = this.shelvesR.process(r2.right) * a2;
    }
    reset() {
      super.reset(), this.rotary.settle();
    }
    clear() {
      this.mix.clear(), this.rotary.clear(), this.shelvesL.clear(), this.shelvesR.clear();
    }
    update() {
      let e2 = this.parameters, t2 = this.controlled(0, 10) >= 64;
      this.rotary.setRates(ul(e2[t2 ? 5 : 4]), ul(e2[+!!t2])), this.rotary.setAcceleration(Il(e2[6]), Il(e2[2])), this.rotary.setLevels($(e2[7]), $(e2[3])), this.rotary.setSeparation($(e2[8])), this.shelvesL.setLow(null.low200, Z(e2[16])), this.shelvesL.setHigh(null.high4k, Z(e2[17])), this.shelvesR.setLow(null.low200, Z(e2[16])), this.shelvesR.setHigh(null.high4k, Z(e2[17])), this.gain = $(this.controlled(1, 19)) * bo;
    }
  });
  let jl = [{ inputGain: 0.125, inputPole: 0.617919921875, diffuser: [323, 238, 142, 1], left: [245, 826, 505, 1694], right: [266, 894, 466, 1564], outLeft: [[3, 142], [7, 941], [9, 149], [11, 260]], outRight: [[3, 142], [7, 282], [9, 496], [11, 868]] }, { inputGain: 0.25, inputPole: 0.617919921875, diffuser: [917, 377, 110, 76], left: [665, 1913, 813, 2339], right: [742, 2136, 781, 2248], outLeft: [[5, 477], [7, 584], [9, 533], [11, 561]], outRight: [[5, 1549], [7, 1894], [9, 1729], [11, 1820]] }, { inputGain: 0.125, inputPole: 0.5489501953125, diffuser: [523, 339, 216, 1351], left: [993, 1536, 635, 3338], right: [1228, 2948, 1545, 1352], outLeft: [[5, 1106], [7, 2314], [10, 777], [11, 1721]], outRight: [[6, 205], [7, 2969], [11, 1403], [11, 983]] }];
  var Yl = class {
    left = 0;
    right = 0;
    lines;
    dcBlocker;
    inputLowPass;
    dampLeft;
    dampRight;
    step;
    character = jl[0];
    preDelay = 1;
    reads;
    preRead;
    outputReads;
    time = 0;
    constructor(e2, t2) {
      this.step = e2 / W, this.lines = null.map((e3) => t2.line(Math.ceil(e3 * this.step))), this.dcBlocker = new Y(e2), this.dcBlocker.setHighPass(19.88), this.inputLowPass = new Y(e2), this.dampLeft = new Y(e2), this.dampRight = new Y(e2), this.reads = null.map(() => new Bi()), this.preRead = new xi(this.lines[0], e2), this.outputReads = Array.from({ length: 8 }, () => new Bi()), this.place();
    }
    setType(e2) {
      if (this.character !== jl[e2 >> 1]) this.character = jl[e2 >> 1], this.place();
      e2 & 1 ? this.inputLowPass.setOff() : this.inputLowPass.setDampPole(this.character.inputPole, W);
    }
    setPreDelay(e2) {
      this.preDelay = 1 + e2 * 32, this.preRead.set((this.preDelay + this.character.diffuser[3]) * this.step);
    }
    setTime(e2) {
      this.time = e2;
    }
    setDamping(e2) {
      e2 === 1 / 0 ? (this.dampLeft.setOff(), this.dampRight.setOff()) : (this.dampLeft.setDamp(e2, W), this.dampRight.setDamp(e2, W));
    }
    process(e2) {
      let { lines: t2, character: s2 } = this, n2 = this.before(1), i2 = this.before(2), r2 = this.before(3), a2 = this.before(4), o2 = this.before(5), l2 = this.before(6), c2 = this.before(7), u2 = this.before(8), p2 = this.before(9), d2 = this.before(10), h2 = this.before(11), g2 = this.inputLowPass.process(this.dcBlocker.process(e2));
      t2[0].write(s2.inputGain * null * g2);
      let A2 = this.preRead.read() - 0.5 * n2, m2 = n2 + 0.5 * A2 - 0.5 * i2, f2 = i2 + 0.5 * m2 - 0.5 * r2;
      t2[1].write(A2), t2[2].write(m2), t2[3].write(f2);
      let y2 = r2 + 0.5 * f2, b2 = this.time * this.dampLeft.process(c2) + y2 - 0.5 * a2, v2 = o2 - 0.5 * l2;
      t2[4].write(b2), t2[5].write(a2 + 0.5 * b2), t2[6].write(v2), t2[7].write(l2 + 0.5 * v2);
      let I2 = this.time * this.dampRight.process(h2) + y2 - 0.5 * u2, C2 = p2 - 0.5 * d2;
      t2[8].write(I2), t2[9].write(u2 + 0.5 * I2), t2[10].write(C2), t2[11].write(d2 + 0.5 * C2);
      let k2 = 0, w2 = 0, { outputReads: E2 } = this;
      for (let e3 = 0; e3 < 4; e3++) k2 += E2[e3].read(t2[s2.outLeft[e3][0]]), w2 += E2[e3 + 4].read(t2[s2.outRight[e3][0]]);
      this.left = k2, this.right = w2;
    }
    clear() {
      for (let e2 of this.lines) e2.clear();
      this.dcBlocker.clear(), this.inputLowPass.clear(), this.dampLeft.clear(), this.dampRight.clear(), this.left = this.right = 0;
    }
    place() {
      let { character: e2, step: t2, reads: s2, outputReads: n2 } = this, i2 = [[1, e2.diffuser[0]], [2, e2.diffuser[1]], [3, e2.diffuser[2]], [4, e2.left[0]], [5, e2.left[1]], [6, e2.left[2]], [7, e2.left[3]], [8, e2.right[0]], [9, e2.right[1]], [10, e2.right[2]], [11, e2.right[3]]];
      for (let [e3, n3] of i2) s2[e3].set(n3 * t2 - 1);
      for (let s3 = 0; s3 < 8; s3++) {
        let i3 = s3 < 4 ? e2.outLeft[s3] : e2.outRight[s3 - 4], r2 = +(s3 < 4), a2 = i3[0] <= 3 ? e2.diffuser[3] : 0;
        n2[s3].set((i3[1] - a2 - r2) * t2);
      }
      this.preRead.set((this.preDelay + e2.diffuser[3]) * t2);
    }
    before(e2) {
      return this.reads[e2].read(this.lines[e2]);
    }
  };
  (class extends class {
  } {
    mix;
    shelvesL;
    shelvesR;
    dry = 0;
    wet = 0;
    constructor(e2, t2) {
      super(e2, t2), this.mix = new Po(e2), this.shelvesL = new xo(e2), this.shelvesR = new xo(e2);
    }
    clear() {
      this.mix.clear(), this.reverb.clear(), this.shelvesL.clear(), this.shelvesR.clear();
    }
    setOutput(e2, t2, s2 = 1) {
      let n2 = this.parameters;
      this.shelvesL.setLow(null.low200, Z(n2[16])), this.shelvesL.setHigh(null.high4k, Z(n2[17])), this.shelvesR.setLow(null.low200, Z(n2[16])), this.shelvesR.setHigh(null.high4k, Z(n2[17])), this.dry = Bo(e2) * t2, this.wet = Eo(e2) * t2 * s2;
    }
  });
  (class extends class {
  } {
    type = 341;
    defaults = new Uint8Array([3, 112, 120, 104, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 64, 0, 127]);
    limits = { 0: 5 };
    reverb;
    constructor(e2, t2) {
      super(e2, t2), this.reverb = new Yl(e2, t2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { reverb: r2, dry: a2, wet: o2 } = this;
      for (let l2 = 0; l2 < i2; l2++) {
        let i3 = e2[l2], c2 = t2[l2];
        r2.process(this.mix.process(i3, c2)), s2[l2] = this.shelvesL.process(a2 * i3 + o2 * r2.left), n2[l2] = this.shelvesR.process(a2 * c2 + o2 * r2.right);
      }
    }
    update() {
      let e2 = this.parameters;
      this.reverb.setType(e2[0]), this.reverb.setPreDelay(ll(e2[1])), this.reverb.setTime(function(e3) {
        return Math.floor(24320 * e3 / 127) / 32768;
      }(this.controlled(0, 2))), this.reverb.setDamping(ml(e2[3])), this.setOutput(this.controlled(1, 15), $(e2[19]) * yo);
    }
  });
  let Wl = [[64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64], [4, 5, 7, 10, 14, 19, 24, 30, 37, 45, 54, 64, 4, 5, 7, 10, 14, 19, 24, 30, 37, 45, 54, 64], [0, 11, 23, 34, 46, 58, 69, 81, 93, 104, 116, 127, 127, 116, 104, 93, 81, 69, 58, 46, 34, 23, 11, 0], [127, 116, 104, 93, 81, 69, 58, 46, 34, 23, 11, 0, 0, 11, 23, 34, 46, 58, 69, 81, 93, 104, 116, 127]].map((e2) => e2.map((e3) => e3 / 128));
  var $l = class {
    left = 0;
    right = 0;
    dcBlocker;
    diffuser;
    diffuserReads;
    line;
    reads;
    step;
    gains = Wl[0];
    preDelay = 0;
    gateTime = 0;
    constructor(e2, t2) {
      let s2 = e2 / W;
      this.step = s2, this.dcBlocker = new Y(e2), this.dcBlocker.setHighPass(19.88), this.diffuser = null.map((e3) => t2.line(Math.ceil(e3 * s2))), this.diffuserReads = null.map((e3) => {
        let t3 = new Bi();
        return t3.set(e3 * s2 - 1), t3;
      }), this.line = t2.line(Math.ceil(19316 * s2)), this.reads = Array.from({ length: 24 }, () => new xi(this.line, e2, true));
    }
    setPattern(e2) {
      this.gains = Wl[e2];
    }
    setPreDelay(e2) {
      this.preDelay = e2 * 32, this.place();
    }
    setGateTime(e2) {
      this.gateTime = e2 * 32, this.place();
    }
    process(e2) {
      let { diffuser: t2, diffuserReads: s2, line: n2, gains: i2, reads: r2 } = this, a2 = this.dcBlocker.process(e2);
      for (let e3 = 0; e3 < 4; e3++) {
        let n3 = s2[e3].read(t2[e3]), i3 = a2 - null * n3;
        t2[e3].write(i3), a2 = n3 + null * i3;
      }
      n2.write(a2);
      let o2 = 0, l2 = 0;
      for (let e3 = 0; e3 < 24; e3++) {
        let t3 = i2[e3] * r2[e3].read();
        e3 < 12 ? o2 += t3 : l2 += t3;
      }
      this.left = o2, this.right = l2;
    }
    clear() {
      this.dcBlocker.clear();
      for (let e2 of this.diffuser) e2.clear();
      this.line.clear(), this.left = this.right = 0;
    }
    place() {
      for (let e2 = 0; e2 < 12; e2++) {
        let t2 = this.preDelay + Math.round(null[e2] * this.gateTime) - 1, s2 = this.preDelay + 116 + Math.round(null[e2] * this.gateTime);
        this.reads[e2].set(Math.max(0, t2) * this.step), this.reads[e2 + 12].set(s2 * this.step);
      }
    }
  };
  (class extends class {
  } {
    type = 342;
    defaults = new Uint8Array([0, 5, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 42, 64, 61, 0, 112]);
    limits = { 0: 3 };
    reverb;
    constructor(e2, t2) {
      super(e2, t2), this.reverb = new $l(e2, t2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { reverb: r2, dry: a2, wet: o2 } = this;
      for (let l2 = 0; l2 < i2; l2++) {
        let i3 = e2[l2], c2 = t2[l2];
        r2.process(this.mix.process(i3, c2)), s2[l2] = this.shelvesL.process(a2 * i3 + o2 * r2.left), n2[l2] = this.shelvesR.process(a2 * c2 + o2 * r2.right);
      }
    }
    update() {
      let e2 = this.parameters;
      this.reverb.setPattern(e2[0]), this.reverb.setPreDelay(ll(e2[1])), this.reverb.setGateTime(5 * (Math.min(e2[2], 99) + 1)), this.setOutput(this.controlled(0, 15), $(this.controlled(1, 19)) * yo, 127 / 128);
    }
  });
  var Zl = class {
    latency;
    dcBlocker;
    smoothing;
    step;
    resolution = null[0];
    period = 2;
    untilHold = 0;
    held = 0;
    line;
    constructor(e2) {
      this.step = e2 / W, this.latency = Number.isInteger(this.step) ? 0 : 8, this.line = new dn(10), this.dcBlocker = new Y(e2), this.dcBlocker.setHighPass(19.88), this.smoothing = new Y(e2), this.smoothing.setLowPass(8e3, 127 / 128);
    }
    setType(e2) {
      this.resolution = null[Math.floor(e2 / 3)], this.period = null[e2 % 3] * this.step;
    }
    process(e2) {
      let { steps: t2, offset: s2, sign: n2 } = this.resolution, i2 = n2 * Math.trunc(e2 * t2) / t2, r2 = this.dcBlocker.process(Math.max(-1, Math.min(1, i2 + s2)));
      this.line.write(r2);
      if (this.untilHold < 1 - 1e-9) this.held = this.latency ? this.line.readSinc(this.latency - Math.max(0, this.untilHold)) : r2, this.untilHold += this.period;
      return --this.untilHold, this.smoothing.process(this.held);
    }
    clear() {
      this.dcBlocker.clear(), this.smoothing.clear(), this.untilHold = this.step, this.held = 0, this.line.clear();
    }
  };
  let Xl = W / Math.PI * Math.atan(0.4143646408839779);
  (class extends class {
  } {
    type = 370;
    defaults = new Uint8Array([1, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 127, 64, 64, 64, 127]);
    limits = { 0: 5, 1: 8, 2: 5 };
    mix;
    compressor;
    dcBlocker;
    lowPass;
    quantizer;
    highPass;
    dip;
    shelves;
    pan;
    dryLine;
    compressed = false;
    postOn = false;
    dry = 0;
    wet = 0;
    constructor(e2) {
      super(e2), this.mix = new Po(e2), this.compressor = new xl(e2), this.compressor.setRecoveryRate(0.558083647132002), this.compressor.setMakeup(0.9163786475384872), this.dcBlocker = new Y(e2), this.dcBlocker.setHighPass(19.88), this.lowPass = new Y(e2), this.quantizer = new Zl(e2), this.highPass = new Y(e2), this.dip = new wn(e2), this.shelves = new xo(e2), this.pan = new Oo(e2), this.dryLine = new dn(this.quantizer.latency), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      for (let r2 = 0; r2 < i2; r2++) {
        let i3 = this.mix.process(_o(e2[r2], null), _o(t2[r2], null)) * vo, a2 = this.dcBlocker.process(i3);
        this.dryLine.write(a2);
        let o2 = this.dryLine.read(this.quantizer.latency), l2 = this.compressor.process(i3), c2 = this.quantizer.process(127 / 128 * this.lowPass.process(this.compressed ? l2 : a2));
        if (this.postOn) c2 = So(this.dip.process(So(this.highPass.process(c2))));
        this.pan.process(this.shelves.process(this.wet * c2 + this.dry * o2)), s2[r2] = _o(this.pan.left, null), n2[r2] = _o(this.pan.right, null);
      }
    }
    clear() {
      this.mix.clear(), this.compressor.clear(), this.dcBlocker.clear(), this.dryLine.clear(), this.lowPass.clear(), this.quantizer.clear(), this.highPass.clear(), this.dip.clear(), this.shelves.clear(), this.pan.clear();
    }
    update() {
      let e2 = this.parameters;
      this.compressed = e2[0] > 0, this.compressor.setPostGain(null[e2[0]]), e2[0] === 2 || e2[0] === 4 ? this.lowPass.setLowPass(Xl, null) : this.lowPass.setGain(127 / 128), this.quantizer.setType(e2[1]);
      let t2 = null[e2[2]];
      this.postOn = t2 !== null;
      if (t2) {
        let e3 = t2.pole / 128;
        this.highPass.setHighPass(W / Math.PI * Math.atan((1 - e3) / (1 + e3)), 2 * t2.b0 / 128 / (1 + e3)), this.dip.setPoleZero(t2.hz, t2.poleQ, t2.hz, t2.zeroQ);
      }
      let s2 = this.controlled(0, 15);
      this.dry = ko(s2), this.wet = wo(s2), this.shelves.setLow(null.low200, Z(e2[16])), this.shelves.setHigh(null.high4k, Z(e2[17])), this.pan.set(this.controlled(1, 18), $(e2[19]) * bo);
    }
  });
  let ec = null, tc = null;
  function sc(e2, t2, s2) {
    let n2 = t2 >> 3;
    if (s2 && n2 === 15) {
      e2.setGain(127 / 128);
      return;
    }
    let i2 = tc[n2] / 128;
    e2.setLowPass(W / Math.PI * Math.atan((1 - i2) / (1 + i2)), 2 * ec[n2] / 128 / (1 - i2));
  }
  let nc = Math.fround(1e-8), ic = Math.fround(1e-5), rc = Math.fround(0.125 + nc);
  function ac(e2) {
    let t2 = Math.fround(Math.fround(e2) + nc);
    while (t2 < -1) t2 = Math.fround(t2 + 2);
    while (t2 >= 1) t2 = Math.fround(t2 - 2);
    return t2;
  }
  function oc(e2) {
    return Math.max(-1, Math.min(1, Math.fround(Math.fround(e2) + nc)));
  }
  var lc = class {
    output = 0;
    whiteFilter;
    discFilter;
    humFilter;
    scale;
    untilTick = 0;
    saw = 0;
    hum = 0;
    disc = new Float32Array(2);
    discTrack = 0;
    sawWord = 0.03125;
    humWord = 0;
    discWord = 0;
    pink = false;
    random = false;
    whiteLevel = 0;
    discLevel = 0;
    humLevel = 0;
    white1 = 0;
    white2 = 0;
    whiteAge = 0;
    whiteGain;
    exactWhite;
    random32 = 1;
    constructor(e2) {
      this.whiteFilter = new Y(e2), this.discFilter = new Y(e2), this.humFilter = new Y(e2), this.scale = W / e2, this.whiteGain = Math.sqrt(1 / this.scale) / 32, this.exactWhite = e2 === W;
    }
    setWhite(e2, t2, s2) {
      this.pink = e2, sc(this.whiteFilter, t2, true), this.whiteLevel = s2;
    }
    setDisc(e2, t2, s2) {
      let n2 = null[e2];
      this.discWord = Math.fround(Math.fround(n2 / 8192) * 2 ** -11), this.random = e2 === 3, sc(this.discFilter, t2, true), this.discLevel = s2;
    }
    setHum(e2, t2, s2) {
      let n2 = null[e2];
      this.humWord = Math.fround(Math.fround(n2 / 8192) * 2 ** -6), sc(this.humFilter, t2, true), this.humLevel = s2;
    }
    process() {
      for (--this.untilTick; this.untilTick < 1e-9; this.untilTick += 1 / this.scale) {
        this.saw = ac(this.saw + this.sawWord), this.hum = ac(this.hum + 15625e-11 + this.humWord);
        let e3 = this.discTrack;
        this.disc[e3] = ac(this.disc[e3] + 48828e-13 + this.discWord), this.discTrack = 1 - e3;
      }
      let e2 = this.disc[1 - this.discTrack], t2 = (this.pink ? this.saw : 1) * this.white() * this.whiteGain, s2 = oc(0.5 * Math.abs(this.saw)), n2 = oc(Math.abs(e2)) >= null ? 0.5 * s2 + 0.125 : 0;
      if (this.random) {
        let t3 = 2 * oc(127 / 128 * Math.abs(this.hum)) - e2 + 5e-6;
        if (oc(Math.abs(ac(t3))) >= null) n2 += 0.5 * s2;
      }
      let i2 = this.hum < 0 ? 1 / 16 : 0;
      return this.output = this.whiteLevel * this.whiteFilter.process(t2) + this.discLevel * this.discFilter.process(n2) + this.humLevel * this.humFilter.process(i2), this.output;
    }
    clear() {
      this.whiteFilter.clear(), this.discFilter.clear(), this.humFilter.clear(), this.saw = this.hum = ic, this.disc.fill(ic), this.discTrack = 0, this.untilTick = 1, this.white1 = this.white2 = ic, this.whiteAge = 0, this.random32 = 1, this.output = 0;
    }
    white() {
      if (!this.exactWhite) {
        let e3 = this.random32;
        return e3 ^= e3 << 13, e3 ^= e3 >>> 17, e3 ^= e3 << 5, this.random32 = e3, e3 / 2147483648;
      }
      let e2 = Math.fround, t2 = this.whiteAge > 0 ? rc : ic, s2 = this.whiteAge > 1 ? rc : ic;
      this.whiteAge = Math.min(this.whiteAge + 1, 2);
      let n2 = e2(e2(0.25 * rc) + e2(e2(t2 * 1.5) + e2(0.625 * s2))), i2 = ac(e2(e2(e2(3 * this.white1) + n2) + e2(0.25 * this.white2)));
      return this.white2 = this.white1, this.white1 = i2, i2;
    }
  };
  let cc = [[[92, 0, 0], [72, 23, 3], [66, 19, 12], [55, 26, 17], [37, 37, 37], [38, 75, 15]], [[92, 0, 0], [73, 22, 4], [67, 18, 13], [56, 25, 18], [38, 36, 38], [39, 74, 16]]].map((e2) => e2.map((e3) => e3.map((e4) => e4 / 128)));
  var uc = class {
    dry = 0;
    dcBlocker;
    filter;
    shape = [1, 0, 0];
    constructor(e2) {
      this.dcBlocker = new Y(e2), this.dcBlocker.setHighPass(19.88), this.filter = new Y(e2);
    }
    set(e2, t2, s2) {
      this.shape = e2, t2 === 1 ? sc(this.filter, s2, false) : t2 === 2 ? function(e3, t3) {
        let s3 = t3 >> 3, n2 = tc[s3] / 128;
        e3.setHighPass(W / Math.PI * Math.atan((1 - n2) / (1 + n2)), 2 * (128 - ec[s3]) / 128 / (1 + n2));
      }(this.filter, s2) : this.filter.setGain(127 / 128);
    }
    process(e2) {
      let t2 = this.dry = So(this.dcBlocker.process(e2)), s2 = this.shape, n2 = So(s2[0] * t2 + s2[1] * So(4 * t2 * Math.abs(t2)) + s2[2] * So(16 * t2 * t2 * t2));
      return So(127 / 128 * So(this.filter.process(So(2 * n2))));
    }
    clear() {
      this.dcBlocker.clear(), this.filter.clear(), this.dry = 0;
    }
  };
  (class extends class {
  } {
    type = 371;
    defaults = new Uint8Array([1, 1, 36, 0, 64, 1, 127, 0, 0, 127, 0, 0, 127, 0, 1, 127, 64, 64, 64, 127]);
    limits = { 0: 5, 1: 2, 5: 1, 8: 3, 11: 1, 14: 1 };
    mix;
    chainL;
    chainR;
    noise;
    radioNoise;
    shelvesL;
    shelvesR;
    pan;
    radioStep;
    radioSpread;
    radioNoiseValue = 0;
    stereo = true;
    detune = 0;
    noiseLevel = 0;
    radioOn = false;
    radioPhase = 0;
    seed = 7;
    dry = 0;
    wet = 0;
    gain = 0;
    constructor(e2) {
      super(e2), this.mix = new Po(e2), this.chainL = new uc(e2), this.chainR = new uc(e2), this.noise = new lc(e2), this.radioNoise = new Y(e2), this.radioNoise.setDampPole(0.5, W), this.shelvesL = new xo(e2), this.shelvesR = new xo(e2), this.pan = new Oo(e2), this.radioStep = null / e2, this.radioSpread = 0.49 * Math.sqrt(e2 / W * 3), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { chainL: r2, chainR: a2, dry: o2, wet: l2, gain: c2 } = this;
      for (let u2 = 0; u2 < i2; u2++) {
        let i3 = this.noise.process(), p2 = this.radio();
        if (this.stereo) {
          let d2 = this.tune(r2.process(e2[u2] * 1.9534902572631836), p2), h2 = this.tune(a2.process(t2[u2] * 1.9534902572631836), p2);
          s2[u2] = this.shelvesL.process(l2 * So(d2 + i3) + o2 * r2.dry) * c2, n2[u2] = this.shelvesR.process(l2 * So(h2 + i3) + o2 * a2.dry) * c2;
        } else {
          let a3 = this.mix.process(e2[u2], t2[u2]) * 1.9534902572631836, c3 = this.tune(r2.process(a3), p2);
          this.pan.process(this.shelvesL.process(l2 * So(c3 + i3) + o2 * r2.dry)), s2[u2] = this.pan.left, n2[u2] = this.pan.right;
        }
      }
    }
    clear() {
      this.mix.clear(), this.chainL.clear(), this.chainR.clear(), this.noise.clear(), this.radioNoise.clear(), this.shelvesL.clear(), this.shelvesR.clear(), this.pan.clear(), this.radioPhase = 0, this.seed = 7;
    }
    update() {
      let e2 = this.parameters;
      this.chainL.set(cc[0][e2[0]], e2[1], e2[2]), this.chainR.set(cc[1][e2[0]], e2[1], e2[2]);
      let t2 = this.controlled(0, 3);
      this.detune = t2 / 128, this.radioOn = t2 >= 125, this.noiseLevel = e2[4] / 128, this.noise.setWhite(e2[5] === 1, e2[6], $(e2[7])), this.noise.setDisc(e2[8], e2[9], $(e2[10])), this.noise.setHum(e2[11], e2[12], $(e2[13])), this.stereo = e2[14] === 1;
      let s2 = this.controlled(1, 15);
      this.dry = ko(s2), this.wet = wo(s2), this.shelvesL.setLow(null.low200, Z(e2[16])), this.shelvesL.setHigh(null.high4k, Z(e2[17])), this.shelvesR.setLow(null.low200, Z(e2[16])), this.shelvesR.setHigh(null.high4k, Z(e2[17]));
      let n2 = $(e2[19]) * 0.49609375;
      this.pan.set(e2[18], n2), this.gain = this.stereo ? n2 : 1;
    }
    radio() {
      if (!this.radioOn) return 0;
      this.radioPhase += this.radioStep;
      if (this.radioPhase >= 1) --this.radioPhase;
      this.seed = Math.imul(this.seed, 1664525) + 1013904223 | 0, this.radioNoiseValue = 0.078 * this.radioNoise.process(this.radioSpread * (this.seed / 2147483648) - 0.27);
      return 0.156 * Math.sin(2 * Math.PI * this.radioPhase);
    }
    tune(e2, t2) {
      let s2 = (1 - this.detune) * e2;
      return this.radioOn ? s2 + this.detune * So(4 * t2 * (s2 + this.noiseLevel * this.radioNoiseValue)) : s2;
    }
  });
  var pc = class {
    near = 0;
    far = 0;
    nearLine;
    farLine;
    step;
    setA;
    setB;
    weight = 1;
    constructor(e2, t2) {
      this.step = e2 / W, this.nearLine = new dn(Math.ceil(32 * this.step) + 4), this.farLine = new dn(Math.ceil(this.step) + 4), this.setA = t2, this.setB = t2;
    }
    setSets(e2, t2, s2) {
      this.setA = e2, this.setB = t2, this.weight = s2;
    }
    process(e2) {
      let { nearLine: t2, farLine: s2, step: n2, setA: i2, setB: r2, weight: a2 } = this, o2 = 1 - a2, l2 = t2.readLagrange(2 * n2 - 1), c2 = t2.readLagrange(4 * n2 - 1), u2 = s2.readLagrange(n2 - 1), p2 = (a2 * i2.a + o2 * r2.a) * e2 + (a2 * i2.b2 + o2 * r2.b2) * l2 + (a2 * i2.b4 + o2 * r2.b4) * c2;
      t2.write(p2);
      let d2 = (a2 * i2.f + o2 * r2.f) * u2 + a2 * (i2.g * this.tap(i2.d1) + i2.h * this.tap(i2.d2)) + o2 * (r2.g * this.tap(r2.d1) + r2.h * this.tap(r2.d2));
      s2.write(d2), this.near = p2, this.far = d2;
    }
    clear() {
      this.nearLine.clear(), this.farLine.clear(), this.near = this.far = 0;
    }
    tap(e2) {
      return this.nearLine.readLagrange(e2 * this.step);
    }
  };
  function dc(a2, e2, t2) {
    return { a: a2, b2: e2, b4: t2, f: 0, g: 1, d1: 0, h: 0, d2: 0 };
  }
  let hc = [dc(0.7890625, 0.2421875, 0.046875), [0.8203125, 0.09375, 0.25, 0.3359375, 0.578125, 6, 0.015625, 4], [0.859375, -0.015625, 0.375, 0.46875, 0.4140625, 12, 0.0234375, 7], [0.921875, -0.1015625, 0.4453125, 0.5390625, 0.3125, 16, 0.0390625, 10], [1.03125, -0.1875, 0.4765625, 0.6015625, 0.2265625, 19, 0.0546875, 13], [1.15625, -0.2734375, 0.4765625, 0.65625, 0.15625, 19, 0.0703125, 16], [1.3125, -0.3515625, 0.4296875, 0.703125, 0.1015625, 21, 0.0859375, 19], [1.46875, -0.421875, 0.34375, 0.734375, 0.0625, 25, 0.1015625, 21], [1.59375, -0.4609375, 0.234375, 0.7421875, 0.0390625, 28, 0.1171875, 21], [1.625, -0.4765625, 0.15625, 0.734375, 0.03125, 29, 0.1328125, 19], [1.625, -0.4765625, 0.1015625, 0.71875, 0.0390625, 27, 0.1484375, 16], [1.59375, -0.4609375, 0.0546875, 0.6953125, 0.0390625, 25, 0.171875, 13], [1.5, -0.421875, 0.03125, 0.6640625, 0.046875, 22, 0.2109375, 10], [1.375, -0.3125, 0.015625, 0.59375, 0.0546875, 18, 0.28125, 7], [1.1875, -0.1796875, 78125e-7, 0.3125, 0.0703125, 13, 0.546875, 4], dc(1, 0, 0)].map((e2) => Array.isArray(e2) ? { a: e2[0], b2: e2[1], b4: e2[2], f: e2[3], g: e2[4], d1: e2[5], h: e2[6], d2: e2[7] } : e2);
  var gc = class {
    left = 0;
    right = 0;
    pair;
    sampleRate;
    position = 0;
    target = 0;
    increment = 0;
    turning = false;
    moving = false;
    from = hc[15];
    to = hc[15];
    fade = 1;
    fadeStep;
    constructor(e2) {
      this.sampleRate = e2, this.pair = new pc(e2, hc[15]), this.fadeStep = 1 / (null * e2);
    }
    setAzimuth(e2, t2 = false) {
      let s2 = (e2 > 0 ? 1 : -1) * (1 - Math.abs(e2) / 180);
      if (s2 === this.target && !t2) return;
      this.target = s2;
      if (t2) this.position = s2, this.from = this.to = this.directionAt(s2), this.fade = 1;
      else if (!this.turning && !this.moving) this.from = this.fade < 0.5 ? this.from : this.to, this.to = this.directionAt(s2), this.position = s2, this.fade = 0;
    }
    setSpeed(e2, t2) {
      this.increment = (t2 ? -2 : 2) * e2 / this.sampleRate;
    }
    setTurning(e2) {
      this.turning = e2;
      if (e2) this.moving = true;
    }
    process(e2) {
      let t2 = this.pair;
      if (this.moving) {
        let e3 = this.position + this.increment;
        if (!this.turning && this.crosses(this.position, e3)) e3 = this.target, this.moving = false, this.from = this.to = this.directionAt(e3), this.fade = 1;
        this.position = e3 >= 1 ? e3 - 2 : e3 < -1 ? e3 + 2 : e3, this.mixMoving();
      } else this.fade < 1 ? (this.fade = Math.min(1, this.fade + this.fadeStep), t2.setSets(this.to, this.from, this.fade)) : t2.setSets(this.to, this.to, 1);
      t2.process(e2), this.position < 0 ? (this.left = t2.near, this.right = t2.far) : (this.left = t2.far, this.right = t2.near);
    }
    clear() {
      this.pair.clear(), this.left = this.right = 0;
    }
    directionAt(e2) {
      return hc[Math.round(Math.abs(e2) * 15)];
    }
    crosses(e2, t2) {
      return (this.increment < 0 ? ((e2 - this.target) % 2 + 2) % 2 : ((this.target - e2) % 2 + 2) % 2) <= Math.abs(t2 - e2);
    }
    mixMoving() {
      let e2 = Math.abs(this.position) * 15, t2 = Math.min(14, Math.floor(e2)), s2 = e2 - t2;
      Math.sign(this.position || 1) * this.increment > 0 ? this.pair.setSets(hc[t2 + 1], hc[t2], Math.min(1, 2 * s2)) : this.pair.setSets(hc[t2], hc[t2 + 1], Math.min(1, 2 * (1 - s2)));
    }
  }, Ac = class {
    left = 0;
    right = 0;
    ear1;
    ear2;
    shuffled1;
    shuffled2;
    step;
    numerator;
    rampStep;
    ramped;
    gain = 0.921875;
    target = 0.921875;
    constructor(e2, t2, s2) {
      this.step = e2 / W, this.numerator = t2, this.ramped = s2, this.rampStep = 0.921875 / (0.04 * e2), this.ear1 = new dn(Math.ceil(t2 * this.step) + 4), this.ear2 = new dn(Math.ceil(t2 * this.step) + 4), this.shuffled1 = new dn(Math.ceil(7 * this.step) + 4), this.shuffled2 = new dn(Math.ceil(7 * this.step) + 4);
    }
    setPhones(e2) {
      this.target = e2 ? 0 : 0.921875;
      if (!this.ramped) this.gain = this.target;
    }
    settle() {
      this.gain = this.target;
    }
    process(e2, t2) {
      let { step: s2 } = this;
      if (this.gain !== this.target) this.gain = this.gain < this.target ? Math.min(this.target, this.gain + this.rampStep) : Math.max(this.target, this.gain - this.rampStep);
      this.ear1.write(e2), this.ear2.write(t2);
      let n2 = this.shuffle(this.ear1, this.shuffled1), i2 = this.shuffle(this.ear2, this.shuffled2);
      this.shuffled1.write(n2), this.shuffled2.write(i2);
      let r2 = 4 * this.gain * (this.shuffled1.readLagrange(7 * s2) - this.shuffled2.readLagrange(7 * s2));
      this.left = e2 + r2, this.right = t2 - r2;
    }
    clear() {
      this.ear1.clear(), this.ear2.clear(), this.shuffled1.clear(), this.shuffled2.clear(), this.left = this.right = 0;
    }
    shuffle(e2, t2) {
      let { step: s2 } = this;
      return 0.1015625 * e2.read(0) - 0.015625 * e2.readLagrange(this.numerator * s2) + 0.53125 * t2.readLagrange(s2 - 1) + 0.3828125 * t2.readLagrange(7 * s2 - 1);
    }
  };
  (class extends class {
  } {
    limits = { 14: 1 };
    positioner;
    mix;
    output;
    lag;
    gain = 0;
    constructor(e2) {
      super(e2), this.mix = new Po(e2), this.positioner = new gc(e2), this.output = new Ac(e2, 12, true), this.lag = new Ro(e2);
    }
    process(e2, t2, s2, n2, i2) {
      let { positioner: r2, output: a2, gain: o2 } = this;
      for (let l2 = 0; l2 < i2; l2++) r2.process(this.mix.process(e2[l2], t2[l2])), a2.process(r2.left, r2.right), s2[l2] = a2.left * o2, n2[l2] = this.lag.process(a2.right * o2);
    }
    reset() {
      super.reset(), this.output.settle();
    }
    clear() {
      this.mix.clear(), this.positioner.clear(), this.output.clear(), this.lag.clear();
    }
    update() {
      this.output.setPhones(this.parameters[14] === 1), this.gain = $(this.level()) * yo, this.updatePosition();
    }
  });
  (class extends class {
  } {
    type = 368;
    defaults = new Uint8Array([64, 25, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 127]);
    limits = { 2: 1, 3: 1, 14: 1 };
    constructor(e2) {
      super(e2), this.reset();
    }
    level() {
      return this.parameters[19];
    }
    updatePosition() {
      let e2 = this.parameters;
      this.positioner.setAzimuth(El(e2[0]), this.resetting), this.positioner.setSpeed(ul(this.controlled(0, 1)), e2[2] === 1);
      let t2 = Math.max(0, Math.min(1, e2[3] + Math.trunc(this.controlOffset(1) / 64)));
      this.positioner.setTurning(t2 === 1);
    }
  });
  (class extends class {
  } {
    type = 369;
    defaults = new Uint8Array([64, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 127]);
    constructor(e2) {
      super(e2), this.reset();
    }
    level() {
      return this.controlled(1, 19);
    }
    updatePosition() {
      this.positioner.setAzimuth(El(this.controlled(0, 0)), this.resetting);
    }
  });
  var mc = class {
    left = 0;
    right = 0;
    first;
    second;
    output;
    constructor(e2) {
      this.first = new pc(e2, null), this.second = new pc(e2, null), this.output = new Ac(e2, 18, false);
    }
    setPhones(e2) {
      this.output.setPhones(e2);
    }
    process(e2, t2) {
      let { first: s2, second: n2, output: i2 } = this;
      s2.process(e2), n2.process(t2), i2.process(s2.near + n2.far, s2.far + n2.near), this.left = i2.left, this.right = i2.right;
    }
    clear() {
      this.first.clear(), this.second.clear(), this.output.clear(), this.left = this.right = 0;
    }
  };
  (class extends class {
  } {
    limits = { 14: 1 };
    mix;
    stageL;
    stageR;
    output;
    constructor(e2, t2) {
      super(e2, t2), this.mix = new Po(e2), this.stageL = new mc(e2), this.stageR = new mc(e2), this.output = new Ll(e2);
    }
    clear() {
      this.mix.clear(), this.stageL.clear(), this.stageR.clear(), this.output.clear();
    }
    updateStage() {
      let e2 = this.parameters;
      this.stageL.setPhones(e2[14] === 1), this.stageR.setPhones(e2[14] === 1), this.output.set(this.controlled(1, 15), e2[16], e2[17], $(e2[19]) * yo);
    }
  });
  (class extends class {
  } {
    type = 324;
    defaults = new Uint8Array([10, 8, 72, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 64, 64, 0, 80]);
    lfo;
    voices;
    constructor(e2, t2) {
      super(e2, t2), this.lfo = new ar(e2), this.voices = new Ml(e2, t2, 4, 113.5), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { voices: r2, stageL: a2, stageR: o2, output: l2 } = this, c2 = r2.output;
      for (let u2 = 0; u2 < i2; u2++) {
        let i3 = e2[u2], p2 = t2[u2];
        r2.process(this.mix.process(i3, p2), this.lfo.process()), a2.process(c2[2], c2[3]), o2.process(c2[0], c2[1]), l2.process(i3, a2.left, p2, o2.right), s2[u2] = l2.left, n2[u2] = l2.right;
      }
    }
    clear() {
      super.clear(), this.lfo.clear(), this.voices.clear();
    }
    update() {
      let e2 = this.parameters;
      this.lfo.setRate(ul(this.controlled(0, 1)));
      let t2 = ll(e2[0]), s2 = hl(e2[2]);
      for (let e3 = 0; e3 < 4; e3++) this.voices.setPreDelay(e3, Math.max(0, t2 - (e3 >> 1) / 32)), this.voices.setDepth(e3, s2), this.voices.setPhase(e3, (e3 & 1) * 180);
      this.updateStage();
    }
  });
  (class extends class {
  } {
    type = 343;
    defaults = new Uint8Array([116, 106, 110, 80, 40, 64, 64, 127, 0, 0, 0, 0, 0, 0, 0, 48, 64, 64, 0, 127]);
    delay;
    feedback = 0;
    center = 0;
    left = 0;
    right = 0;
    constructor(e2, t2) {
      super(e2, t2), this.delay = new Tl(e2, t2, 6, 501, 0), this.delay.setDampTaps(true), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { delay: r2, stageL: a2, stageR: o2, center: l2, left: c2, right: u2, output: p2 } = this, d2 = r2.output;
      for (let h2 = 0; h2 < i2; h2++) {
        let i3 = e2[h2], g2 = t2[h2];
        r2.process(this.mix.process(i3, g2) + r2.feedback() * this.feedback), a2.process(c2 * d2[4], u2 * d2[5]), o2.process(c2 * d2[1], u2 * d2[2]), p2.process(i3, a2.left + l2 * d2[3], g2, o2.right + l2 * d2[0]), s2[h2] = p2.left, n2[h2] = p2.right;
      }
    }
    clear() {
      super.clear(), this.delay.clear();
    }
    update() {
      let e2 = this.parameters;
      for (let t2 = 0; t2 <= 2; t2++) {
        let s2 = bl(e2[t2]);
        this.delay.setTap(t2, s2), this.delay.setTap(3 + t2, Math.max(0, s2 - 0.03125));
      }
      this.feedback = Al(this.controlled(0, 3)), this.center = $(e2[4]), this.left = $(e2[5]), this.right = $(e2[6]), this.delay.setHFDamp(ml(e2[7])), this.updateStage();
    }
  });
  var fc = class extends class {
  } {
    lfo;
    delay;
    flanger;
    paired;
    offsets;
    leftRead;
    rightRead;
    constructor(e2, t2, s2, n2, i2) {
      super(), this.flanger = s2, this.paired = i2;
      let r2 = i2 ? 2 : 1, a2 = i2 && n2 === 0 ? 0 : r2;
      this.offsets = new Float64Array(a2 + r2), this.offsets.fill(n2 * 0.03125, a2), this.leftRead = n2 > 0 ? 0 : a2, this.rightRead = n2 > 0 ? a2 : 0, this.lfo = new ar(e2), this.delay = new Ml(e2, t2, this.offsets.length, 113.5), this.delay.setCurve(s2);
      if (i2) for (let e3 = 1; e3 < this.offsets.length; e3 += 2) this.delay.setPhase(e3, 180);
      else this.delay.setPhase(this.rightRead, s2 ? 0 : 180);
    }
    update(e2, t2, s2 = e2[t2 + 3]) {
      let { delay: n2, offsets: i2 } = this, r2 = ll(e2[t2]), a2 = hl(e2[t2 + 2]);
      this.lfo.setRate(ul(e2[t2 + 1]));
      for (let e3 = 0; e3 < i2.length; e3++) n2.setPreDelay(e3, r2 + i2[e3]), n2.setDepth(e3, a2);
      n2.setFeedback(this.flanger ? Al(s2) : 0);
    }
    process(e2) {
      let { delay: t2, leftRead: s2, rightRead: n2 } = this;
      t2.process(e2, this.lfo.process());
      let i2 = t2.output;
      this.paired ? (this.left = (i2[s2] + i2[s2 + 1]) * 0.5, this.right = (i2[n2] + i2[n2 + 1]) * 0.5) : (this.left = i2[s2], this.right = i2[n2]);
    }
    clear() {
      this.lfo.clear(), this.delay.clear();
    }
  }, yc = class extends class {
  } {
    delay;
    skew;
    leftTap;
    rightTap;
    feedback = 0;
    constructor(e2, t2, s2) {
      super(), this.skew = s2 * 0.03125, this.leftTap = s2 > 0 ? 0 : 1, this.rightTap = +(s2 > 0), this.delay = new Tl(e2, t2, 2, 500), this.delay.setDampTaps(true);
    }
    update(e2, t2) {
      let s2 = bl(e2[t2]);
      this.delay.setTap(0, s2), this.delay.setTap(1, s2 + this.skew), this.feedback = Al(e2[t2 + 1]), this.delay.setHFDamp(ml(e2[t2 + 2]));
    }
    process(e2) {
      let { delay: t2 } = this;
      t2.process(e2 + t2.feedback() * this.feedback), this.left = t2.output[this.leftTap], this.right = t2.output[this.rightTap];
    }
    clear() {
      this.delay.clear();
    }
  };
  function bc(e2, t2, s2, n2) {
    return e2 === Vo.delay ? new yc(t2, s2, n2) : new fc(t2, s2, e2 === Vo.flanger, n2, n2 > 0);
  }
  (class extends class {
  } {
    flanger;
    mix;
    first;
    secondMix;
    second;
    output;
    firstDry = 0;
    firstWet = 0;
    constructor(e2, t2, s2, n2) {
      super(e2, t2), this.flanger = s2, this.mix = new Po(e2), this.first = bc(s2 ? Vo.flanger : Vo.chorus, e2, t2, -1), this.secondMix = new Po(e2), this.second = bc(n2, e2, t2, -1), this.output = new Ll(e2);
    }
    process(e2, t2, s2, n2, i2) {
      let { first: r2, second: a2, output: o2, firstDry: l2, firstWet: c2 } = this;
      for (let u2 = 0; u2 < i2; u2++) {
        let i3 = e2[u2], p2 = t2[u2];
        r2.process(this.mix.process(i3, p2) * null);
        let d2 = l2 * i3 + c2 * r2.left, h2 = l2 * p2 + c2 * r2.right;
        a2.process(this.secondMix.process(d2, h2) * null), o2.process(d2, a2.left, h2, a2.right), s2[u2] = o2.left, n2[u2] = o2.right;
      }
    }
    clear() {
      this.mix.clear(), this.first.clear(), this.secondMix.clear(), this.second.clear(), this.output.clear();
    }
    update() {
      let e2 = this.parameters;
      this.first.update(e2, 0, this.controlled(0, 3));
      let t2 = this.flanger ? e2[4] : this.controlled(0, 4);
      this.firstDry = Bo(t2), this.firstWet = Eo(t2), this.second.update(e2, 5), this.output.set(this.controlled(1, 9), e2[16], e2[17], $(e2[19]) * yo);
    }
  });
  (class extends class {
  } {
    type = 521;
    defaults = new Uint8Array([10, 9, 120, 0, 64, 111, 80, 127, 0, 48, 0, 0, 0, 0, 0, 0, 64, 64, 0, 127]);
    constructor(e2, t2) {
      super(e2, t2, false, Vo.delay), this.reset();
    }
  });
  (class extends class {
  } {
    type = 522;
    defaults = new Uint8Array([16, 11, 24, 104, 64, 111, 80, 127, 0, 48, 0, 0, 0, 0, 0, 0, 64, 64, 0, 127]);
    constructor(e2, t2) {
      super(e2, t2, true, Vo.delay), this.reset();
    }
  });
  (class extends class {
  } {
    type = 523;
    defaults = new Uint8Array([10, 8, 120, 0, 64, 16, 11, 24, 104, 64, 0, 0, 0, 0, 0, 0, 64, 64, 0, 112]);
    constructor(e2, t2) {
      super(e2, t2, false, Vo.flanger), this.reset();
    }
  });
  (class extends class {
  } {
    left = 0;
    right = 0;
    gainL = 0;
    gainR = 0;
    firstLagL;
    firstLagR;
    secondLag;
    firstL = 0;
    firstR = 0;
    constructor(e2, t2) {
      super(e2, t2), this.firstLagL = new Ro(e2), this.firstLagR = new Ro(e2, 2), this.secondLag = new Ro(e2);
    }
    clear() {
      this.firstLagL.clear(), this.firstLagR.clear(), this.secondLag.clear();
    }
    routeFirst(e2) {
      this.left = this.firstL * this.firstLagL.process(e2), this.right = this.firstR * this.firstLagR.process(e2);
    }
    lagSecond(e2) {
      return this.secondLag.process(e2);
    }
    updatePans(e2, t2) {
      let s2 = this.parameters;
      this.firstL = ko(s2[15]) * $(s2[16]) * e2, this.firstR = wo(s2[15]) * $(s2[16]) * e2, this.gainL = ko(s2[17]) * $(s2[18]) * t2, this.gainR = wo(s2[17]) * $(s2[18]) * t2;
    }
  });
  (class extends class {
  } {
    first;
    second;
    firstDry = 0;
    firstWet = 0;
    dry = 0;
    wet = 0;
    constructor(e2, t2, s2, n2) {
      super(e2, t2), this.first = new fc(e2, t2, s2, 0, true), this.second = bc(n2, e2, t2, 1);
    }
    process(e2, t2, s2, n2, i2) {
      let { first: r2, second: a2, firstDry: o2, firstWet: l2, dry: c2, wet: u2, gainL: p2, gainR: d2 } = this;
      for (let h2 = 0; h2 < i2; h2++) {
        let i3 = e2[h2], g2 = t2[h2];
        a2.process(g2 * null), r2.process(i3 * null), this.routeFirst(o2 * i3 + l2 * r2.left), s2[h2] = this.left + p2 * (c2 * g2 + u2 * a2.left), n2[h2] = this.right + d2 * (this.lagSecond(c2 * g2) + u2 * a2.right);
      }
    }
    clear() {
      super.clear(), this.first.clear(), this.second.clear();
    }
    update() {
      let e2 = this.parameters;
      this.first.update(e2, 0);
      let t2 = this.controlled(0, 4);
      this.firstDry = Bo(t2), this.firstWet = Eo(t2), this.second.update(e2, 5);
      let s2 = this.controlled(1, 9);
      this.dry = Bo(s2), this.wet = Eo(s2);
      let n2 = $(e2[19]) * yo;
      this.updatePans(n2, n2);
    }
  });
  (class extends class {
  } {
    type = 4352;
    defaults = new Uint8Array([10, 8, 120, 0, 64, 111, 80, 127, 0, 40, 0, 0, 0, 0, 0, 0, 127, 127, 127, 96]);
    constructor(e2, t2) {
      super(e2, t2, false, Vo.delay), this.reset();
    }
  });
  (class extends class {
  } {
    type = 4353;
    defaults = new Uint8Array([16, 11, 24, 104, 64, 111, 80, 127, 0, 48, 0, 0, 0, 0, 0, 0, 127, 127, 127, 96]);
    constructor(e2, t2) {
      super(e2, t2, true, Vo.delay), this.reset();
    }
  });
  (class extends class {
  } {
    type = 4354;
    defaults = new Uint8Array([16, 8, 120, 0, 64, 16, 11, 24, 104, 64, 0, 0, 0, 0, 0, 0, 127, 127, 127, 88]);
    constructor(e2, t2) {
      super(e2, t2, false, Vo.flanger), this.reset();
    }
  });
  (class extends class {
  } {
    lagged = false;
  });
  var vc = class extends class {
  } {
    target = 1;
    drive;
    amp;
    ampOn = false;
    constructor(e2) {
      super(), this.drive = new Ho(e2), this.amp = new Jo(e2);
    }
    update(e2, t2, s2) {
      this.drive.setPreset(e2[t2] === 1 ? qo : null), this.drive.setDrive(s2), this.amp.setType(e2[t2 + 2]), this.ampOn = e2[t2 + 3] === 1;
    }
    process(e2) {
      let t2 = this.drive.process(e2), s2 = this.amp.process(t2);
      if (this.ampOn) t2 = s2;
      this.left = this.right = t2;
    }
    clear() {
      this.drive.clear(), this.amp.clear();
    }
  }, Ic = class extends class {
  } {
    target = 1;
    phaser;
    wet = 0;
    constructor(e2) {
      super(), this.phaser = new Nl(e2, 1);
    }
    update(e2, t2, s2) {
      let { phaser: n2 } = this;
      n2.setManual(e2[t2]), n2.setRate(ul(s2)), n2.setDepth(hl(e2[t2 + 2]) / 16), n2.setResonance(e2[t2 + 3]), this.wet = $(e2[t2 + 4]);
    }
    process(e2) {
      this.phaser.step(), this.left = this.right = e2 + this.wet * this.phaser.process(0, e2);
    }
    clear() {
      this.phaser.clear();
    }
  }, Cc = class extends class {
  } {
    target = 2;
    wah;
    constructor(e2) {
      super(), this.wah = new ql(e2);
    }
    update(e2, t2, s2) {
      let { wah: n2 } = this;
      n2.setFilterType(e2[t2] === 1), n2.setPeak(e2[t2 + 3]), n2.setSensitivity($(e2[t2 + 1])), n2.setManual($(s2)), n2.setRate(ul(e2[t2 + 4])), n2.setDepth(hl(e2[t2 + 5]) / 16), n2.setPolarity(e2[t2 + 6] === 1);
    }
    process(e2) {
      this.left = this.right = 4 * this.wah.process(e2);
    }
    clear() {
      this.wah.clear();
    }
  }, kc = class extends class {
  } {
    target = 9;
    lagged = true;
    rotary;
    constructor(e2, t2) {
      super(), this.rotary = new Vl(e2, t2);
    }
    update(e2, t2, s2) {
      let { rotary: n2 } = this, i2 = s2 >= 64;
      n2.setRates(ul(e2[t2 + (i2 ? 5 : 4)]), ul(e2[t2 + (i2 ? 1 : 0)])), n2.setAcceleration(Il(e2[t2 + 6]), Il(e2[t2 + 2])), n2.setLevels($(e2[t2 + 7]), $(e2[t2 + 3])), n2.setSeparation($(e2[t2 + 8]));
    }
    process(e2) {
      this.rotary.process(e2), this.left = this.rotary.left, this.right = this.rotary.right;
    }
    clear() {
      this.rotary.clear();
    }
    settle() {
      this.rotary.settle();
    }
  };
  function wc(e2, t2, s2) {
    switch (e2) {
      case jo.drive:
        return new vc(t2);
      case jo.phaser:
        return new Ic(t2);
      case jo.wah:
        return new Cc(t2);
      case jo.rotary:
        return new kc(t2, s2);
    }
  }
  (class extends class {
  } {
    first;
    second;
    firstInput;
    secondInput;
    firstOutput;
    secondOutput;
    constructor(e2, t2, s2, n2) {
      super(e2, t2), this.first = wc(s2.type, e2, t2), this.second = wc(n2.type, e2, t2), this.firstInput = (s2.input ?? 1) * 0.49609375, this.secondInput = (n2.input ?? 1) * 0.49609375, this.firstOutput = (s2.output ?? 1) * bo, this.secondOutput = (n2.output ?? 1) * bo;
    }
    reset() {
      super.reset(), this.first.settle(), this.second.settle();
    }
    process(e2, t2, s2, n2, i2) {
      let { first: r2, second: a2, firstInput: o2, secondInput: l2, gainL: c2, gainR: u2 } = this;
      for (let p2 = 0; p2 < i2; p2++) r2.process(e2[p2] * o2), this.routeFirst(r2.left), a2.process(t2[p2] * l2), s2[p2] = this.left + c2 * a2.left, n2[p2] = this.right + u2 * (a2.lagged ? a2.right : this.lagSecond(a2.right));
    }
    clear() {
      super.clear(), this.first.clear(), this.second.clear();
    }
    update() {
      let e2 = this.parameters, { first: t2, second: s2 } = this;
      t2.update(e2, 0, this.controlled(0, t2.target)), s2.update(e2, 5, this.controlled(1, 5 + s2.target));
      let n2 = $(e2[19]);
      this.updatePans(n2 * this.firstOutput, n2 * this.secondOutput);
    }
  });
  (class extends class {
  } {
    type = 4355;
    defaults = new Uint8Array([0, 48, 1, 1, 0, 1, 76, 3, 1, 0, 0, 0, 0, 0, 0, 0, 96, 127, 84, 127]);
    limits = { 0: 1, 2: 3, 3: 1, 5: 1, 7: 3, 8: 1 };
    constructor(e2, t2) {
      super(e2, t2, { type: jo.drive }, { type: jo.drive }), this.reset();
    }
  });
  (class extends class {
  } {
    type = 4356;
    defaults = new Uint8Array([0, 48, 1, 1, 0, 6, 113, 24, 127, 17, 120, 88, 64, 96, 0, 0, 96, 127, 127, 127]);
    limits = { 0: 1, 2: 3, 3: 1 };
    constructor(e2, t2) {
      super(e2, t2, { type: jo.drive }, { type: jo.rotary }), this.reset();
    }
  });
  (class extends class {
  } {
    type = 4357;
    defaults = new Uint8Array([0, 48, 1, 1, 0, 36, 16, 64, 16, 127, 0, 0, 0, 0, 0, 0, 96, 127, 127, 127]);
    limits = { 0: 1, 2: 3, 3: 1 };
    constructor(e2, t2) {
      super(e2, t2, { type: jo.drive }, { type: jo.phaser }), this.reset();
    }
  });
  (class extends class {
  } {
    type = 4358;
    defaults = new Uint8Array([0, 48, 1, 1, 0, 1, 0, 68, 62, 40, 72, 1, 0, 0, 0, 0, 96, 127, 127, 127]);
    limits = { 0: 1, 2: 3, 3: 1, 5: 1, 11: 1 };
    constructor(e2, t2) {
      super(e2, t2, { type: jo.drive }, { type: jo.wah, output: 127 / 128 }), this.reset();
    }
  });
  (class extends class {
  } {
    type = 4359;
    defaults = new Uint8Array([36, 16, 64, 16, 127, 6, 113, 24, 127, 17, 120, 88, 64, 96, 0, 0, 127, 127, 127, 127]);
    constructor(e2, t2) {
      super(e2, t2, { type: jo.phaser, input: 127 / 128 }, { type: jo.rotary }), this.reset();
    }
  });
  (class extends class {
  } {
    type = 4360;
    defaults = new Uint8Array([36, 16, 64, 16, 127, 1, 0, 68, 62, 40, 72, 1, 0, 0, 0, 0, 127, 127, 127, 127]);
    limits = { 5: 1, 11: 1 };
    constructor(e2, t2) {
      super(e2, t2, { type: jo.phaser, input: 127 / 128 }, { type: jo.wah, input: 127 / 128 }), this.reset();
    }
  });
  (class extends class {
  } {
    limits = { 2: 3, 3: 1 };
    mix;
    drive;
    amp;
    stage;
    output;
    lag;
    ampOn = false;
    panL = 0;
    panR = 0;
    lineGain = 0;
    constructor(e2, t2, s2) {
      super(e2, t2), this.mix = new Po(e2), this.drive = new Ho(e2), this.amp = new Jo(e2), this.stage = bc(s2, e2, t2, 0), this.output = new Ll(e2), this.lag = new Ro(e2);
    }
    process(e2, t2, s2, n2, i2) {
      let { stage: r2, output: a2 } = this;
      for (let o2 = 0; o2 < i2; o2++) {
        let i3 = this.drive.process(this.mix.process(e2[o2], t2[o2]) * vo), l2 = this.amp.process(i3);
        if (this.ampOn) i3 = l2;
        r2.process(i3 * this.lineGain), a2.process(this.panL * i3, r2.left, this.panR * i3, r2.right), s2[o2] = a2.left, n2[o2] = this.lag.process(a2.right);
      }
    }
    clear() {
      this.mix.clear(), this.drive.clear(), this.amp.clear(), this.stage.clear(), this.output.clear(), this.lag.clear();
    }
    update() {
      let e2 = this.parameters;
      this.drive.setPreset(this.preset), this.drive.setDrive(e2[0]), this.amp.setType(e2[2]), this.ampOn = e2[3] === 1;
      let t2 = this.controlled(0, 1);
      this.panL = ko(t2), this.panR = wo(t2), this.lineGain = (this.panL + this.panR) / 2 * null, this.stage.update(e2, 5), this.output.set(this.controlled(1, 9), e2[16], e2[17], $(e2[19]) * bo);
    }
  });
  (class extends class {
  } {
    type = 512;
    defaults = new Uint8Array([48, 64, 1, 0, 0, 10, 8, 72, 0, 64, 0, 0, 0, 0, 0, 0, 64, 64, 0, 80]);
    preset = null;
    constructor(e2, t2) {
      super(e2, t2, Vo.chorus), this.reset();
    }
  });
  (class extends class {
  } {
    type = 513;
    defaults = new Uint8Array([48, 64, 1, 0, 0, 16, 11, 40, 104, 32, 0, 0, 0, 0, 0, 0, 64, 64, 0, 80]);
    preset = null;
    constructor(e2, t2) {
      super(e2, t2, Vo.flanger), this.reset();
    }
  });
  (class extends class {
  } {
    type = 514;
    defaults = new Uint8Array([48, 64, 1, 0, 0, 111, 80, 127, 0, 48, 0, 0, 0, 0, 0, 0, 64, 64, 0, 80]);
    preset = null;
    constructor(e2, t2) {
      super(e2, t2, Vo.delay), this.reset();
    }
  });
  (class extends class {
  } {
    type = 515;
    defaults = new Uint8Array([48, 64, 1, 0, 0, 10, 8, 72, 0, 64, 0, 0, 0, 0, 0, 0, 64, 64, 0, 72]);
    preset = qo;
    constructor(e2, t2) {
      super(e2, t2, Vo.chorus), this.reset();
    }
  });
  (class extends class {
  } {
    type = 516;
    defaults = new Uint8Array([48, 64, 1, 0, 0, 11, 11, 24, 104, 32, 0, 0, 0, 0, 0, 0, 64, 64, 0, 72]);
    preset = qo;
    constructor(e2, t2) {
      super(e2, t2, Vo.flanger), this.reset();
    }
  });
  (class extends class {
  } {
    type = 517;
    defaults = new Uint8Array([48, 64, 1, 0, 0, 111, 80, 127, 0, 48, 0, 0, 0, 0, 0, 0, 64, 64, 0, 72]);
    preset = qo;
    constructor(e2, t2) {
      super(e2, t2, Vo.delay), this.reset();
    }
  });
  (class extends class {
  } {
    enhancerL;
    enhancerR;
    mix;
    stage;
    output;
    enhanceRight;
    constructor(e2, t2, s2, n2) {
      super(e2, t2), this.enhanceRight = n2, this.enhancerL = new No(e2), this.enhancerR = new No(e2), this.mix = new Po(e2), this.stage = bc(s2, e2, t2, -1), this.output = new Ll(e2);
    }
    process(e2, t2, s2, n2, i2) {
      let { stage: r2, output: a2 } = this;
      for (let o2 = 0; o2 < i2; o2++) {
        let i3 = this.enhancerL.process(e2[o2] * null), l2 = this.enhancerR.process(t2[o2] * null);
        r2.process(this.mix.process(i3, l2) * null), a2.process(i3, r2.left, l2, r2.right), s2[o2] = a2.left, n2[o2] = a2.right;
      }
    }
    clear() {
      this.enhancerL.clear(), this.enhancerR.clear(), this.mix.clear(), this.stage.clear(), this.output.clear();
    }
    update() {
      let e2 = this.parameters, t2 = Math.max(this.controlled(0, 0), 1) / 16, s2 = $(e2[1]);
      this.enhancerL.set(t2, s2), this.enhancerR.set(this.enhanceRight ? t2 : 0, s2), this.stage.update(e2, 5), this.output.set(this.controlled(1, 9), e2[16], e2[17], $(e2[19]) * yo);
    }
  });
  (class extends class {
  } {
    type = 518;
    defaults = new Uint8Array([64, 127, 0, 0, 0, 64, 8, 101, 0, 64, 0, 0, 0, 0, 0, 0, 64, 64, 0, 80]);
    constructor(e2, t2) {
      super(e2, t2, Vo.chorus, false), this.reset();
    }
  });
  (class extends class {
  } {
    type = 519;
    defaults = new Uint8Array([64, 127, 0, 0, 0, 16, 11, 24, 104, 48, 0, 0, 0, 0, 0, 0, 64, 64, 0, 96]);
    constructor(e2, t2) {
      super(e2, t2, Vo.flanger, false), this.reset();
    }
  });
  (class extends class {
  } {
    type = 520;
    defaults = new Uint8Array([64, 127, 0, 0, 0, 111, 80, 127, 0, 48, 0, 0, 0, 0, 0, 0, 64, 64, 0, 88]);
    constructor(e2, t2) {
      super(e2, t2, Vo.delay, true), this.reset();
    }
  });
  var Ec = class {
    dynamics;
    on = false;
    constructor(e2, t2) {
      this.dynamics = new xl(e2, t2);
    }
    update(e2) {
      let t2 = this.dynamics;
      t2.setRecoveryRate(Ql(e2[0])), t2.setMakeup(_l(e2[1])), t2.setPostGain(2 * $(e2[2])), this.on = e2[3] === 1;
    }
    process(e2) {
      let t2 = this.dynamics.process(e2);
      return this.on ? t2 : e2;
    }
    clear() {
      this.dynamics.clear();
    }
  }, Bc = class {
    drive;
    bypassGain;
    amp;
    shelves;
    overdrive;
    distortion;
    preset;
    driveOn = false;
    ampOn = false;
    constructor(e2, t2) {
      this.drive = new Ho(e2), this.bypassGain = (t2.bypassGain ?? 1) / null, this.amp = t2.amp, this.shelves = t2.shelves ? new xo(e2) : void 0, this.overdrive = t2.overdrive, this.distortion = t2.distortion;
    }
    update(e2, t2, s2, n2, i2) {
      let r2 = e2 ? this.distortion : this.overdrive;
      if (r2 !== this.preset) this.preset = r2, this.drive.setPreset(r2);
      this.drive.setDrive(t2), this.amp.setType(s2), this.ampOn = n2, this.driveOn = i2;
    }
    setShelves(e2, t2) {
      this.shelves?.setLow(null.low200, Z(e2)), this.shelves?.setHigh(null.high4k, Z(t2));
    }
    process(e2) {
      let t2 = null * this.drive.process(e2 * null);
      if (this.shelves) t2 = this.shelves.process(t2);
      let s2 = this.amp.process(t2);
      if (this.ampOn) t2 = s2;
      return this.driveOn ? t2 : this.drive.input * this.bypassGain;
    }
    clear() {
      this.drive.clear(), this.shelves?.clear(), this.amp.clear();
    }
  }, Sc = class {
    left = 0;
    right = 0;
    phaser;
    wet = 0;
    constructor(e2) {
      this.phaser = new Nl(e2, 1);
    }
    update(e2, t2, s2, n2, i2) {
      let r2 = this.phaser;
      r2.setManual(e2), r2.setRate(pl(t2)), r2.setDepth(hl(s2) / 16), r2.setResonance(n2), this.wet = $(i2);
    }
    process(e2, t2) {
      let s2 = this.phaser;
      s2.step();
      let n2 = this.wet * s2.process(0, 0.5 * (e2 + t2) * null);
      this.left = e2 + n2, this.right = t2 + n2;
    }
    clear() {
      this.phaser.clear();
    }
  }, _c = class {
    mid;
    shelves;
    constructor(e2) {
      this.shelves = new xo(e2), this.mid = new To(e2);
    }
    setShelves(e2, t2) {
      this.shelves.setLow(null.low200, Z(e2)), this.shelves.setHigh(null.high4k, Z(t2));
    }
    setMid(e2, t2, s2) {
      this.mid.setParameters(e2, t2, s2);
    }
    process(e2) {
      return this.mid.process(this.shelves.process(e2));
    }
    clear() {
      this.shelves.clear(), this.mid.clear();
    }
  }, Qc = class {
    left = 0;
    right = 0;
    lfo;
    delay;
    wet = 0;
    constructor(e2, t2) {
      this.lfo = new ar(e2), this.delay = new Ml(e2, t2, 2, 13), this.delay.setPreDelay(0, 0.5), this.delay.setPreDelay(1, 0.5);
    }
    update(e2, t2, s2, n2, i2) {
      let r2 = this.delay;
      r2.setCurve(e2), r2.setPhase(1, e2 ? 0 : 180), r2.setDepth(0, hl(s2)), r2.setDepth(1, hl(s2)), r2.setFeedback(e2 ? Al(n2) : 0), this.lfo.setRate(pl(t2)), this.wet = $(i2);
    }
    setHighPass(e2, t2) {
      this.delay.tone.setHighPass(e2, t2);
    }
    process(e2) {
      let t2 = this.delay;
      t2.process(e2 * null, this.lfo.process()), this.left = null * e2 + this.wet * t2.output[0], this.right = null * e2 + this.wet * t2.output[1];
    }
    clear() {
      this.lfo.clear(), this.delay.clear();
    }
  }, xc = class {
    left = 0;
    right = 0;
    delay;
    feedback = 0;
    wet = 0;
    constructor(e2, t2) {
      this.delay = new Tl(e2, t2, 1, 640), this.delay.setDampTaps(true);
    }
    update(e2, t2, s2, n2 = 127) {
      this.delay.setTap(0, fl(sl, e2)), this.delay.setHFDamp(ml(n2)), this.feedback = Sl(t2) * null, this.wet = $(s2) * null;
    }
    process(e2, t2) {
      let s2 = this.delay;
      s2.process(0.5 * (e2 + t2) + this.feedback * s2.feedback());
      let n2 = this.wet * s2.output[0];
      this.left = null * e2 + n2, this.right = null * t2 + n2;
    }
    clear() {
      this.delay.clear();
    }
  };
  (class extends class {
  } {
    mix;
    gain = 0;
    lag;
    constructor(e2, t2) {
      super(e2, t2), this.mix = new Po(e2), this.lag = new Ro(e2);
    }
    clear() {
      this.mix.clear(), this.lag.clear();
    }
    output(e2, t2, s2, n2, i2) {
      s2[i2] = e2 * this.gain, n2[i2] = this.lag.process(t2 * this.gain);
    }
  });
  (class extends class {
  } {
    type = 1030;
    defaults = new Uint8Array([64, 64, 36, 16, 32, 16, 64, 0, 127, 10, 8, 64, 104, 127, 1, 2, 60, 64, 1, 127]);
    limits = { 7: 1, 14: 1, 15: 4, 18: 1 };
    enhancerL;
    enhancerR;
    phaser;
    lfo;
    chorus;
    dcBlockerL;
    dcBlockerR;
    tremolo;
    chorusWet = 0;
    tremoloOn = false;
    constructor(e2, t2) {
      super(e2, t2), this.enhancerL = new No(e2), this.enhancerR = new No(e2), this.phaser = new Sc(e2), this.lfo = new ar(e2), this.chorus = new Ml(e2, t2, 2, 113.5), this.dcBlockerL = new Y(e2), this.dcBlockerL.setHighPass(19.88), this.dcBlockerR = new Y(e2), this.dcBlockerR.setHighPass(19.88), this.tremolo = new Wo(e2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { mix: r2, phaser: a2, chorus: o2, tremolo: l2 } = this;
      for (let c2 = 0; c2 < i2; c2++) {
        r2.process(e2[c2], t2[c2]);
        let i3 = this.enhancerL.process(r2.skewedLeft * null), u2 = this.enhancerR.process(r2.skewedRight * null);
        a2.process(i3, u2), i3 = a2.left, u2 = a2.right, o2.process(0.5 * (i3 + u2) * null, this.lfo.process()), i3 = null * i3 + this.chorusWet * o2.output[0], u2 = null * u2 + this.chorusWet * o2.output[1], i3 = this.dcBlockerL.process(i3), u2 = this.dcBlockerR.process(u2), l2.process();
        if (this.tremoloOn) i3 *= l2.left, u2 *= l2.right;
        this.output(i3, u2, s2, n2, c2);
      }
    }
    clear() {
      super.clear(), this.enhancerL.clear(), this.enhancerR.clear(), this.phaser.clear(), this.lfo.clear(), this.chorus.clear(), this.dcBlockerL.clear(), this.dcBlockerR.clear(), this.tremolo.clear();
    }
    update() {
      let e2 = this.parameters, t2 = Math.max(e2[0], 1) / 16;
      this.enhancerL.set(t2, $(e2[1])), this.enhancerR.set(t2, $(e2[1])), this.phaser.update(e2[2], e2[3], e2[4], e2[5], e2[6]);
      let s2 = e2[7] === 1, n2 = this.chorus;
      n2.setCurve(s2);
      for (let t3 = 0; t3 < 2; t3++) n2.setPreDelay(t3, ll(e2[9])), n2.setDepth(t3, hl(e2[11]));
      n2.setPhase(1, s2 ? 0 : 180), n2.setFeedback(s2 ? Al(e2[12]) : 0), e2[8] >= 120 ? n2.tone.setGain(127 / 128) : n2.setTone(false, dl(e2[8])), this.lfo.setRate(pl(e2[10])), this.chorusWet = $(e2[13]), this.tremoloOn = e2[18] === 1, this.tremolo.setPan(e2[14] === 1), this.tremolo.setWave(e2[15]), this.tremolo.setRate(pl(this.controlled(0, 16))), this.tremolo.setDepth($(this.controlled(1, 17))), this.gain = $(e2[19]) * yo;
    }
  });
  var Dc = class {
    carrier = 0;
    sampleRate;
    lfo;
    frequency = 0;
    startDelay = 0;
    pending = true;
    constructor(e2) {
      this.sampleRate = e2, this.lfo = new ar(e2);
    }
    setFrequency(e2) {
      this.frequency = e2, this.lfo.setRate(e2);
    }
    setStartDelay(e2) {
      this.startDelay = e2;
    }
    process() {
      let e2 = this.lfo;
      if (this.pending) this.pending = false, e2.phase -= this.startDelay * 2 * this.frequency / this.sampleRate, e2.phase -= 2 * Math.floor((e2.phase + 1) / 2);
      this.carrier = nr(e2.process());
    }
    clear() {
      this.lfo.clear(), this.pending = true, this.carrier = 0;
    }
  };
  let Mc = ko(64);
  (class extends class {
  } {
    type = 1280;
    defaults = new Uint8Array([50, 20, 67, 0, 2, 69, 61, 71, 64, 0, 39, 36, 8, 90, 80, 75, 20, 64, 40, 96]);
    limits = { 4: 4, 7: 76, 9: 4 };
    minimums = { 7: 40 };
    ring;
    eqL;
    eqR;
    shifter;
    phaser;
    delay;
    presetBand = true;
    ringDry = 0;
    ringWet = 0;
    pitchDry = 0;
    pitchWet = 0;
    constructor(e2, t2) {
      super(e2, t2), this.ring = new Dc(e2), this.ring.setStartDelay(1 - e2 / W), this.eqL = new _c(e2), this.eqR = new _c(e2), this.shifter = new Rl(e2, t2, 1), this.phaser = new Sc(e2), this.delay = new xc(e2, t2), this.reset();
    }
    reset() {
      this.presetBand = true, super.reset();
    }
    setParameter(e2, t2) {
      if (e2 >= 3 && e2 <= 5 && t2 !== this.parameters[e2] && (e2 !== 4 || t2 <= 4)) this.presetBand = false;
      super.setParameter(e2, t2);
    }
    process(e2, t2, s2, n2, i2) {
      let { mix: r2, ring: a2, shifter: o2, phaser: l2, delay: c2 } = this;
      for (let u2 = 0; u2 < i2; u2++) {
        r2.process(e2[u2], t2[u2]);
        let i3 = r2.skewedLeft * null, p2 = r2.skewedRight * null;
        a2.process();
        let d2 = this.ringDry + this.ringWet * a2.carrier;
        i3 = this.eqL.process(i3 * d2), p2 = this.eqR.process(p2 * d2), o2.process(0.5 * (i3 + p2) * null);
        let h2 = this.pitchWet * o2.output[0];
        i3 = this.pitchDry * i3 + h2, p2 = this.pitchDry * p2 + h2, l2.process(i3, p2), c2.process(l2.left, l2.right), this.output(c2.left, c2.right, s2, n2, u2);
      }
    }
    clear() {
      super.clear(), this.ring.clear(), this.eqL.clear(), this.eqR.clear(), this.shifter.clear(), this.phaser.clear(), this.delay.clear();
    }
    update() {
      let e2 = this.parameters;
      this.ring.setFrequency(function(e3) {
        let t3 = 440 * 2 ** ((e3 - 69) / 12);
        return Math.min(32767, Math.floor(t3 * 65536 / 16e3)) * 16e3 / 65536;
      }(this.controlled(0, 0)));
      let t2 = this.controlled(1, 1);
      this.ringDry = Bo(t2), this.ringWet = Eo(t2), this.eqL.setShelves(e2[2], e2[6]), this.eqR.setShelves(e2[2], e2[6]), this.eqL.setMid(e2[3], e2[4], e2[5]);
      if (this.presetBand) {
        let t3 = Mo(e2[3] >> 3, e2[4], Lo(e2[5])), s2 = 1 + 4 * (10 ** (Do[t3 + 2] / 20) - 1);
        this.eqR.mid.set(Do[t3], Do[t3 + 1], 20 * Math.log10(s2));
      } else this.eqR.setMid(e2[3], e2[4], e2[5]);
      this.shifter.setVoice(0, Cl(e2[7], e2[8]), wl(e2[9])), this.pitchDry = Bo(e2[10]), this.pitchWet = Eo(e2[10]) * Mc, this.phaser.update(e2[11], e2[12], e2[13], e2[14], e2[15]), this.delay.update(e2[16], e2[17], e2[18]), this.gain = $(e2[19]) * yo;
    }
  });
  (class extends class {
  } {
    type = 768;
    defaults = new Uint8Array([13, 1, 64, 72, 0, 64, 64, 6, 113, 24, 127, 17, 120, 88, 64, 96, 0, 0, 0, 96]);
    limits = { 1: 1, 4: 4 };
    mix;
    drive;
    eq;
    rotary;
    driveOn = false;
    gain = 0;
    constructor(e2, t2) {
      super(e2, t2), this.mix = new Po(e2), this.drive = new Ho(e2), this.drive.setPreset(Uo), this.eq = new _c(e2), this.rotary = new Vl(e2, t2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { rotary: r2, gain: a2 } = this;
      for (let o2 = 0; o2 < i2; o2++) {
        let i3 = this.mix.process(e2[o2], t2[o2]) * vo, l2 = this.drive.process(i3);
        r2.process(null * this.eq.process(this.driveOn ? l2 : this.drive.input)), s2[o2] = r2.left * a2, n2[o2] = r2.right * a2;
      }
    }
    reset() {
      super.reset(), this.rotary.settle();
    }
    clear() {
      this.mix.clear(), this.drive.clear(), this.eq.clear(), this.rotary.clear();
    }
    update() {
      let e2 = this.parameters;
      this.drive.setDrive(this.controlled(0, 0)), this.driveOn = e2[1] === 1, this.eq.setShelves(e2[2], e2[6]), this.eq.setMid(e2[3], e2[4], e2[5]);
      let t2 = this.controlled(1, 16) >= 64;
      this.rotary.setRates(ul(e2[t2 ? 12 : 11]), ul(e2[t2 ? 8 : 7])), this.rotary.setAcceleration(Il(e2[13]), Il(e2[9])), this.rotary.setLevels($(e2[14]), $(e2[10])), this.rotary.setSeparation($(e2[15])), this.gain = $(e2[19]) * bo;
    }
  });
  let Lc = ko(64);
  (class extends class {
  } {
    drive;
    modulation;
    delay;
    constructor(e2, t2) {
      super(e2, t2), this.drive = new Bc(e2, { overdrive: null, distortion: qo, amp: new Jo(e2), bypassGain: null, shelves: true }), this.modulation = new Qc(e2, t2), this.delay = new xc(e2, t2);
    }
    process(e2, t2, s2, n2, i2) {
      let { modulation: r2, delay: a2 } = this;
      for (let o2 = 0; o2 < i2; o2++) {
        let i3 = this.front(this.mix.process(e2[o2], t2[o2]) * vo);
        r2.process(this.drive.process(i3) * Lc), a2.process(r2.left, r2.right), this.output(a2.left, a2.right, s2, n2, o2);
      }
    }
    clear() {
      super.clear(), this.drive.clear(), this.modulation.clear(), this.delay.clear();
    }
    updateChain(e2, t2) {
      let s2 = this.parameters;
      this.drive.update(s2[4] === 1, e2, s2[6], s2[7] === 1, s2[10] === 1), this.drive.setShelves(s2[8], s2[9]), this.modulation.update(s2[11] === 1, s2[12], s2[13], s2[14], s2[15]), this.delay.update(s2[16], s2[17], t2), this.gain = $(s2[19]) * bo;
    }
  });
  (class extends class {
  } {
    type = 1024;
    defaults = new Uint8Array([100, 80, 100, 1, 0, 80, 0, 1, 69, 74, 1, 0, 8, 30, 102, 40, 60, 34, 15, 110]);
    limits = { 3: 1, 4: 1, 6: 3, 7: 1, 10: 1, 11: 1 };
    compressor;
    constructor(e2, t2) {
      super(e2, t2), this.compressor = new Ec(e2), this.reset();
    }
    front(e2) {
      return this.compressor.process(e2);
    }
    clear() {
      super.clear(), this.compressor.clear();
    }
    update() {
      this.compressor.update(this.parameters), this.updateChain(this.controlled(0, 5), this.controlled(1, 18));
    }
  });
  (class extends class {
  } {
    type = 1026;
    defaults = new Uint8Array([1, 60, 10, 1, 1, 80, 2, 1, 64, 64, 1, 0, 8, 0, 89, 50, 32, 64, 30, 88]);
    limits = { 0: 1, 3: 1, 4: 1, 6: 3, 7: 1, 10: 1, 11: 1 };
    wah;
    wahOn = false;
    constructor(e2, t2) {
      super(e2, t2), this.wah = new ql(e2), this.wah.setEnvelope(false), this.wah.setPolarity(true), this.wah.setDepth(0), this.reset();
    }
    front(e2) {
      let t2 = this.wah.process(e2) * 3.937744140625;
      return this.wahOn ? t2 : e2;
    }
    clear() {
      super.clear(), this.wah.clear();
    }
    update() {
      let e2 = this.parameters;
      this.wah.setFilterType(e2[0] === 1), this.wah.setManual($(this.controlled(0, 1))), this.wah.setPeak(e2[2]), this.wahOn = e2[3] === 1, this.updateChain(this.controlled(1, 5), e2[18]);
    }
  });
  (class extends class {
  } {
    modulation;
    compressor;
    drive;
    eq;
    chainGain;
    constructor(e2, t2, s2, n2, i2) {
      super(e2, t2), this.compressor = new Ec(e2, i2), this.drive = new Bc(e2, s2), this.eq = new _c(e2), this.modulation = new Qc(e2, t2), this.chainGain = n2;
    }
    process(e2, t2, s2, n2, i2) {
      let { modulation: r2, chainGain: a2 } = this;
      for (let o2 = 0; o2 < i2; o2++) {
        let i3 = this.compressor.process(this.mix.process(e2[o2], t2[o2]) * vo);
        r2.process(this.eq.process(this.drive.process(i3)) * a2), this.output(r2.left, r2.right, s2, n2, o2);
      }
    }
    clear() {
      super.clear(), this.compressor.clear(), this.drive.clear(), this.eq.clear(), this.modulation.clear();
    }
    update() {
      let e2 = this.parameters;
      this.compressor.update(e2), this.drive.update(e2[4] === 1, this.controlled(0, 5), e2[6], e2[7] === 1, e2[8] === 1), this.eq.setShelves(e2[9], e2[13]), this.eq.setMid(e2[10], e2[11], e2[12]), this.modulation.update(e2[14] === 1, e2[15], e2[16], e2[17], this.controlled(1, 18)), this.gain = $(e2[19]) * bo;
    }
  });
  (class extends class {
  } {
    type = 1025;
    defaults = new Uint8Array([70, 127, 90, 1, 0, 80, 2, 1, 1, 76, 56, 2, 69, 54, 0, 8, 96, 102, 0, 80]);
    limits = { 3: 1, 4: 1, 6: 3, 7: 1, 8: 1, 11: 4, 14: 1 };
    constructor(e2, t2) {
      super(e2, t2, { overdrive: null, distortion: qo, amp: new Jo(e2) }, Lc), this.reset();
    }
  });
  var Tc = class {
    highPass;
    resonantHighPass;
    lowPass;
    gain = 0;
    constructor(e2) {
      this.highPass = new Y(e2), this.resonantHighPass = new dr(e2, W), this.lowPass = new dr(e2, W);
    }
    setType(e2) {
      let t2 = null[e2];
      t2.highPass ? this.highPass.setHighPass(t2.highPass[0], t2.highPass[1]) : this.highPass.setOff(), t2.resonantHighPass ? this.resonantHighPass.setHighPass(t2.resonantHighPass, 4) : this.resonantHighPass.setOff(), this.lowPass.setLowPass(t2.lowPass[0], t2.lowPass[1]), this.gain = t2.gain;
    }
    process(e2) {
      return this.gain * this.lowPass.process(this.resonantHighPass.process(this.highPass.process(e2)));
    }
    clear() {
      this.highPass.clear(), this.resonantHighPass.clear(), this.lowPass.clear();
    }
  };
  (class extends class {
  } {
    type = 1029;
    defaults = new Uint8Array([72, 100, 75, 1, 0, 48, 0, 0, 1, 66, 72, 1, 68, 64, 0, 5, 20, 102, 64, 76]);
    limits = { 3: 1, 4: 1, 6: 2, 7: 1, 8: 1, 11: 4, 14: 1 };
    constructor(e2, t2) {
      super(e2, t2, { overdrive: Ko, distortion: zo, amp: new Tc(e2) }, 1, 50 / W), this.modulation.setHighPass(202.88, 252 / 251), this.reset();
    }
  });
  (class extends class {
  } {
    type = 1027;
    defaults = new Uint8Array([50, 127, 75, 1, 76, 0, 2, 69, 52, 0, 8, 40, 79, 100, 24, 40, 127, 30, 0, 95]);
    limits = { 3: 1, 6: 4, 9: 1 };
    compressor;
    eq;
    modulation;
    delay;
    constructor(e2, t2) {
      super(e2, t2), this.compressor = new Ec(e2), this.eq = new _c(e2), this.modulation = new Qc(e2, t2), this.delay = new xc(e2, t2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { modulation: r2, delay: a2 } = this;
      for (let o2 = 0; o2 < i2; o2++) {
        let i3 = this.mix.process(e2[o2], t2[o2]) * vo;
        r2.process(this.eq.process(this.compressor.process(i3))), a2.process(r2.left, r2.right), this.output(a2.left, a2.right, s2, n2, o2);
      }
    }
    clear() {
      super.clear(), this.compressor.clear(), this.eq.clear(), this.modulation.clear(), this.delay.clear();
    }
    update() {
      let e2 = this.parameters;
      this.compressor.update(e2), this.eq.setShelves(e2[4], e2[8]), this.eq.setMid(e2[5], e2[6], e2[7]), this.modulation.update(e2[9] === 1, e2[10], e2[11], e2[12], this.controlled(0, 13)), this.delay.update(e2[14], e2[15], this.controlled(1, 17), e2[16]), this.gain = $(e2[19]) * bo;
    }
  });
  (class extends class {
  } {
    type = 1028;
    defaults = new Uint8Array([1, 55, 40, 29, 80, 1, 76, 72, 0, 64, 64, 0, 8, 20, 102, 100, 6, 15, 80, 76]);
    limits = { 0: 1, 5: 1, 8: 4, 11: 1 };
    dcBlocker;
    wah;
    eq;
    modulation;
    delay;
    wahOn = false;
    constructor(e2, t2) {
      super(e2, t2), this.dcBlocker = new Y(e2), this.dcBlocker.setHighPass(19.88), this.wah = new ql(e2), this.wah.setEnvelope(false), this.wah.setPolarity(true), this.eq = new _c(e2), this.modulation = new Qc(e2, t2), this.delay = new xc(e2, t2), this.reset();
    }
    process(e2, t2, s2, n2, i2) {
      let { modulation: r2, delay: a2 } = this;
      for (let o2 = 0; o2 < i2; o2++) {
        let i3 = this.mix.process(e2[o2], t2[o2]) * null, l2 = 3.937744140625 * this.wah.process(this.dcBlocker.process(i3));
        if (this.wahOn) i3 = l2;
        r2.process(this.eq.process(i3)), a2.process(r2.left, r2.right), this.output(a2.left, a2.right, s2, n2, o2);
      }
    }
    clear() {
      super.clear(), this.dcBlocker.clear(), this.wah.clear(), this.eq.clear(), this.modulation.clear(), this.delay.clear();
    }
    update() {
      let e2 = this.parameters, t2 = this.wah;
      t2.setFilterType(e2[0] === 1), t2.setPeak(e2[2]), t2.setManual($(this.controlled(0, 1))), t2.setRate(ul(e2[3])), t2.setDepth(hl(e2[4]) / 16), this.wahOn = e2[5] === 1, this.eq.setShelves(e2[6], e2[10]), this.eq.setMid(e2[7], e2[8], e2[9]), this.modulation.update(e2[11] === 1, e2[12], e2[13], e2[14], e2[15]), this.delay.update(e2[16], e2[17], this.controlled(1, 18)), this.gain = $(e2[19]) * yo;
    }
  });
  (class extends class {
  } {
    constructor(e2, t2) {
      super(e2.parentSoundBank, e2.globalZone), this.bankMSB = Be.addBankOffset(e2.bankMSB, t2, true), this.name = e2.name, this.bankLSB = e2.bankLSB, this.isGMGSDrum = e2.isGMGSDrum, this.program = e2.program, this.genre = e2.genre, this.morphology = e2.morphology, this.library = e2.library, this.zones = e2.zones;
    }
  });
  let Rc = -15e3, Pc = new Float32Array(30001);
  for (let e2 = 0; e2 < Pc.length; e2++) {
    let t2 = Rc + e2;
    Pc[e2] = Math.pow(2, t2 / 1200);
  }
  let Oc = -2e4, Nc = new Float32Array(36501);
  for (let e2 = 0; e2 < Nc.length; e2++) {
    let t2 = Oc + e2;
    Nc[e2] = 440 * Math.pow(2, (t2 - 6900) / 1200);
  }
  let Fc = -16600, qc = new Float32Array(32601);
  for (let e2 = 0; e2 < qc.length; e2++) {
    let t2 = Fc + e2;
    qc[e2] = Math.pow(10, -t2 / 200);
  }
  let Gc = { pitch: 0, cutoff: 1, amplitude: 2, lfo1Rate: 3, lfo1Pitch: 4, lfo1Filter: 5, lfo1Amplitude: 6, lfo2Rate: 7, lfo2Pitch: 8, lfo2Filter: 9, lfo2Amplitude: 10 }, Uc = new Uint8Array(11);
  Uc[Gc.pitch] = 64, Uc[Gc.cutoff] = 64, Uc[Gc.amplitude] = 64, Uc[Gc.lfo1Rate] = 64, Uc[Gc.lfo2Rate] = 64;
  let Kc = new Float64Array(11);
  Kc[Gc.cutoff] = 9600, Kc[Gc.amplitude] = 1, Kc[Gc.lfo1Rate] = 10, Kc[Gc.lfo2Rate] = 10, Kc[Gc.lfo1Pitch] = 600, Kc[Gc.lfo2Pitch] = 600, Kc[Gc.lfo1Filter] = 2400, Kc[Gc.lfo2Filter] = 2400, Kc[Gc.lfo1Amplitude] = 1, Kc[Gc.lfo2Amplitude] = 1;
  let zc = Math.PI / 2, Hc = -500, Jc = new Float32Array(1001), Vc = new Float32Array(1001);
  for (let e2 = Hc; e2 <= 500; e2++) {
    let t2 = (e2 - Hc) / 1e3, s2 = e2 - Hc;
    Jc[s2] = Math.cos(zc * t2), Vc[s2] = Math.sin(zc * t2);
  }
  let jc = new Float32Array(961);
  for (let e2 = 0; e2 <= 960; e2++) jc[e2] = Math.pow(10, -e2 / 400);
  q.delayModLFO, q.freqModLFO, q.delayVibLFO, q.freqVibLFO, q.delayModEnv, q.attackModEnv, q.holdModEnv, q.decayModEnv, q.sustainModEnv, q.releaseModEnv, q.delayVolEnv, q.attackVolEnv, q.holdVolEnv, q.decayVolEnv, q.sustainVolEnv, q.releaseVolEnv, q.fineTune, q.modLfoToPitch, q.vibLfoToPitch, q.modEnvToPitch, q.modLfoToVolume, q.initialFilterFc, q.initialFilterQ, q.modLfoToFilterFc, q.modEnvToFilterFc, q.chorusEffectsSend, q.reverbEffectsSend, new Uint16Array([0, 44640, 19840, 12753, 9920, 7761, 6376, 5578, 4823, 4250, 3880, 3498, 3187, 2976, 2746, 2548, 2383, 2263, 2127, 2008, 1922, 1824, 1734, 1670, 1596, 1528, 1476, 1418, 1364, 1323, 1276, 1232, 1191, 1123, 1063, 1003, 955, 911, 867, 831, 793, 763, 735, 705, 681, 659, 635, 615, 595, 561, 529, 501, 477, 455, 433, 414, 396, 380, 366, 352, 340, 328, 316, 306, 296, 280, 264, 250, 238, 226, 216, 206, 198, 190, 182, 176, 170, 164, 158, 152, 148, 140, 132, 124, 118, 112, 108, 102, 98, 94, 90, 88, 84, 82, 78, 76, 74, 70, 66, 62, 58, 56, 54, 50, 48, 46, 44, 42, 40, 38, 36, 34, 32, 30, 28, 26, 24, 22, 20, 18, 16, 14, 12, 10, 8, 6, 4, 2]), new Int16Array(_e), new Float64Array(_e);
  let Yc = { pressure: 0, pitchWheel: 8192, pitchWheelRange: 2, modulationDepth: 50, rxChannel: 0, polyMode: true, keyShift: 0, fineTune: 0, randomPan: false, assignMode: 2, efxAssign: false, eqEnabled: true, cc1: 16, cc2: 17, drumMap: 0, velocitySenseDepth: 64, velocitySenseOffset: 64, dryLevel: 127 }, Wc = { presetLock: false, isMuted: false, gain: 1, pan: 0, keyShift: 0, fineTune: 0, interpolationType: null, nrpnParamLock: null, monophonicRetrigger: null }, $c = { effectsEnabled: true, eventsEnabled: true, voiceCap: 350, autoAllocateVoices: false, reverbGain: 1, gsReverbLock: false, xgReverbLock: false, chorusGain: 1, gsChorusLock: false, xgChorusLock: false, gsDelayGain: 1, gsDelayLock: false, gsEqualizerLock: false, xgVariationGain: 1, xgVariationLock: false, gsInsertionLock: false, xgInsertionLock: false, drumLock: false, userDrumLock: false, blackMIDIMode: false, deviceID: -1, pitchBasedKeyShift: false, gain: 1, pan: 0, keyShift: 0, fineTune: 0, interpolationType: 2, nrpnParamLock: false, monophonicRetrigger: false, customVibrato: false }, Zc = new Float32Array(1e3), Xc = We.fromType(K.convex).tables[0];
  for (let e2 = 0; e2 < Zc.length; e2++) Zc[e2] = Xc[Math.trunc(e2 / 1e3 * 16384)];
  q.delayModEnv, q.attackModEnv, q.holdModEnv, q.decayModEnv, q.sustainModEnv, q.releaseModEnv, q.keyNumToModEnvHold, q.keyNumToModEnvDecay, q.delayModEnv2, q.attackModEnv2, q.holdModEnv2, q.decayModEnv2, q.sustainModEnv2, q.releaseModEnv2, q.keyNumToModEnv2Hold, q.keyNumToModEnv2Decay, class extends class {
  } {
    process(e2, t2, s2) {
      let n2 = t2 * this.playbackStep, i2 = this.sampleData, { loopEnd: r2, loopLength: a2, end: o2, turn: l2 } = this, c2 = this.cursor;
      if (this.isLooping) {
        let t3 = Math.min(r2, l2 + 1) - 1, o3 = r2 - 1, u2 = 2 * l2, p2 = 0;
        while (p2 < e2) {
          for (; p2 < e2 && c2 < t3; p2++) {
            let e3 = c2 & 1073741823, t4 = c2 - e3, r3 = i2[e3];
            s2[p2] = r3 + (i2[e3 + 1] - r3) * t4, c2 += n2;
          }
          if (p2 >= e2) break;
          if (c2 >= l2) {
            for (; p2 < e2 && c2 < o3; p2++) {
              let e3 = c2 & 1073741823, t4 = c2 - e3, r3 = u2 - e3, a3 = i2[r3];
              s2[p2] = a3 + (i2[r3 - 1] - a3) * t4, c2 += n2;
            }
            if (p2 >= e2) break;
          }
          while (c2 >= r2) c2 -= a2;
          let d2 = c2 | 0, h2 = d2 + 1, g2 = c2 - d2;
          if (h2 >= r2) h2 -= a2;
          if (d2 > l2) d2 = 2 * l2 - d2;
          if (h2 > l2) h2 = 2 * l2 - h2;
          let A2 = i2[h2], m2 = i2[d2];
          s2[p2] = m2 + (A2 - m2) * g2, c2 += n2, p2++;
        }
      } else for (let t3 = 0; t3 < e2; t3++) {
        let r3 = c2 | 0, a3 = r3 + 1;
        if (a3 >= o2) return s2.fill(0, t3, e2), false;
        let l3 = c2 - r3, u2 = i2[a3], p2 = i2[r3];
        s2[t3] = p2 + (u2 - p2) * l3, c2 += n2;
      }
      this.cursor = c2;
      return true;
    }
  }, class extends class {
  } {
    process(e2, t2, s2) {
      let n2 = t2 * this.playbackStep, i2 = this.sampleData, { loopEnd: r2, loopLength: a2, end: o2, turn: l2 } = this, c2 = this.cursor;
      if (this.isLooping) for (let t3 = 0; t3 < e2; t3++) {
        while (c2 >= r2) c2 -= a2;
        let e3 = c2 | 0;
        s2[t3] = i2[e3 > l2 ? 2 * l2 - e3 : e3], c2 += n2;
      }
      else for (let t3 = 0; t3 < e2; t3++) {
        if (c2 >= o2) return s2.fill(0, t3, e2), false;
        s2[t3] = i2[c2 | 0], c2 += n2;
      }
      this.cursor = c2;
      return true;
    }
  }, class extends class {
  } {
    process(e2, t2, s2) {
      let n2 = t2 * this.playbackStep, i2 = this.sampleData, { loopStart: r2, loopEnd: a2, loopLength: o2, end: l2, turn: c2 } = this, u2 = this.cursor;
      if (this.isLooping) {
        let t3 = this.hasLooped, l3 = Math.min(a2, c2 + 1) - 2, p2 = a2 - 2, d2 = 2 * c2, h2 = 0;
        while (h2 < e2) {
          if (u2 >= (t3 ? r2 + 1 : 1)) {
            for (; h2 < e2 && u2 < l3; h2++) {
              let e3 = u2 & 1073741823, t4 = u2 - e3, r3 = i2[e3 - 1], a3 = i2[e3], o3 = i2[e3 + 1], l4 = i2[e3 + 2], c3 = (o3 - r3) * 0.5, p3 = a3 - o3, d3 = c3 + p3, g3 = d3 + p3 + (l4 - a3) * 0.5, A3 = d3 + g3;
              s2[h2] = ((g3 * t4 - A3) * t4 + c3) * t4 + a3, u2 += n2;
            }
            if (h2 >= e2) break;
          }
          if (u2 >= c2 + 1) {
            for (; h2 < e2 && u2 < p2; h2++) {
              let e3 = u2 & 1073741823, t4 = u2 - e3, r3 = d2 - e3, a3 = i2[r3 + 1], o3 = i2[r3], l4 = i2[r3 - 1], c3 = i2[r3 - 2], p3 = (l4 - a3) * 0.5, g3 = o3 - l4, A3 = p3 + g3, m3 = A3 + g3 + (c3 - o3) * 0.5, f3 = A3 + m3;
              s2[h2] = ((m3 * t4 - f3) * t4 + p3) * t4 + o3, u2 += n2;
            }
            if (h2 >= e2) break;
          }
          if (u2 >= a2) {
            t3 = true;
            while (u2 >= a2) u2 -= o2;
          }
          let g2 = u2 | 0, A2 = g2 - 1, m2 = g2 + 1, f2 = g2 + 2, y2 = u2 - g2;
          if (t3) {
            if (A2 < r2) A2 += o2;
          } else if (A2 < 0) A2 = 0;
          while (m2 >= a2) m2 -= o2;
          while (f2 >= a2) f2 -= o2;
          if (A2 > c2) A2 = 2 * c2 - A2;
          if (g2 > c2) g2 = 2 * c2 - g2;
          if (m2 > c2) m2 = 2 * c2 - m2;
          if (f2 > c2) f2 = 2 * c2 - f2;
          let b2 = i2[A2], v2 = i2[g2], I2 = i2[m2], C2 = i2[f2], k2 = (I2 - b2) * 0.5, w2 = v2 - I2, E2 = k2 + w2, B2 = E2 + w2 + (C2 - v2) * 0.5, S2 = E2 + B2;
          s2[h2] = ((B2 * y2 - S2) * y2 + k2) * y2 + v2, u2 += n2, h2++;
        }
        this.hasLooped = t3;
      } else {
        let t3 = l2 - 2, r3 = 0;
        while (r3 < e2) {
          if (u2 >= 1) {
            for (; r3 < e2 && u2 < t3; r3++) {
              let e3 = u2 & 1073741823, t4 = u2 - e3, a4 = i2[e3 - 1], o4 = i2[e3], l3 = i2[e3 + 1], c4 = i2[e3 + 2], p3 = (l3 - a4) * 0.5, d3 = o4 - l3, h3 = p3 + d3, g3 = h3 + d3 + (c4 - o4) * 0.5, A3 = h3 + g3;
              s2[r3] = ((g3 * t4 - A3) * t4 + p3) * t4 + o4, u2 += n2;
            }
            if (r3 >= e2) break;
          }
          let a3 = u2 | 0, o3 = u2 - a3;
          if (a3 + 1 >= l2) return s2.fill(0, r3, e2), false;
          let c3 = i2[a3 > 0 ? a3 - 1 : 0], p2 = i2[a3], d2 = i2[a3 + 1], h2 = i2[a3 + 2 < l2 ? a3 + 2 : l2 - 1], g2 = (d2 - c3) * 0.5, A2 = p2 - d2, m2 = g2 + A2, f2 = m2 + A2 + (h2 - p2) * 0.5, y2 = m2 + f2;
          s2[r3] = ((f2 * o3 - y2) * o3 + g2) * o3 + p2, u2 += n2, r3++;
        }
      }
      this.cursor = u2;
      return true;
    }
  };
  let eu = 256;
  function tu(e2) {
    let t2 = e2 * e2 / 4, s2 = 1, n2 = 1;
    for (let e3 = 1; e3 < 100; e3++) {
      n2 *= t2 / (e3 * e3), s2 += n2;
      if (n2 < s2 * 1e-17) break;
    }
    return s2;
  }
  function su(e2, t2, s2) {
    let n2 = tu(s2), i2 = (i3) => {
      let r3 = i3 / e2;
      if (r3 <= -1 || r3 >= 1) return 0;
      let a3 = tu(s2 * Math.sqrt(1 - r3 * r3)) / n2, o3 = Math.PI * t2 * i3;
      return t2 * (o3 === 0 ? 1 : Math.sin(o3) / o3) * a3;
    }, r2 = e2 * 2, a2 = new Float64Array(r2 * 257);
    for (let t3 = 0; t3 <= eu; t3++) {
      let s3 = t3 * r2, n3 = 0;
      for (let o3 = 0; o3 < r2; o3++) {
        let r3 = i2(o3 + 1 - e2 - t3 / eu);
        a2[s3 + o3] = r3, n3 += r3;
      }
      for (let e3 = 0; e3 < r2; e3++) a2[s3 + e3] /= n3;
    }
    let o2 = new Float32Array(r2 * eu), l2 = new Float32Array(r2 * eu);
    for (let e3 = 0; e3 < o2.length; e3++) o2[e3] = a2[e3], l2[e3] = a2[e3 + r2] - a2[e3];
    let c2 = e2 * 2 * eu + 2, u2 = new Float32Array(c2), p2 = new Float32Array(c2);
    for (let t3 = 0; t3 < c2; t3++) u2[t3] = i2(t3 / eu - e2);
    for (let e3 = 0; e3 < c2 - 1; e3++) p2[e3] = u2[e3 + 1] - u2[e3];
    return { halfWidth: e2, phases: o2, phaseDeltas: l2, table: u2, tableDeltas: p2 };
  }
  let nu = su(16, 0.92, 9), iu = su(64, 0.975, 12);
  (class extends class {
  } {
    kernel;
    antiAlias;
    scratch;
    constructor(e2) {
      super(), this.kernel = e2 ? iu : nu, this.antiAlias = e2, this.scratch = new Float32Array(e2 ? Math.ceil(this.kernel.halfWidth * 16) * 2 + 2 : this.kernel.halfWidth * 2);
    }
    process(e2, t2, s2) {
      let n2 = t2 * this.playbackStep, i2 = this.sampleData, r2 = this.scratch, { loopStart: a2, loopEnd: o2, loopLength: l2, end: c2, isLooping: u2, turn: p2 } = this, { halfWidth: d2 } = this.kernel, h2 = this.cursor, g2 = this.hasLooped, A2 = u2 ? Math.min(o2, p2 + 1) : c2, m2 = 2 * p2, f2 = this.antiAlias && n2 > 1 ? Math.min(n2, 16) : 1;
      if (f2 === 1) {
        let { phases: t3, phaseDeltas: f3 } = this.kernel, y2 = d2 * 2;
        for (let b2 = 0; b2 < e2; b2++) {
          if (u2) {
            if (h2 >= o2) {
              g2 = true;
              while (h2 >= o2) h2 -= l2;
            }
          } else if (h2 + 1 >= c2) return s2.fill(0, b2, e2), this.cursor = h2, false;
          let v2 = h2 | 0, I2 = v2 + 1 - d2, C2 = i2, k2 = 1;
          if (I2 < (u2 && g2 ? a2 : 0) || I2 + y2 > A2) I2 >= p2 && I2 + y2 <= o2 ? (I2 = m2 - I2, k2 = -1) : (this.gather(I2, y2, g2), C2 = r2, I2 = 0);
          let w2 = (h2 - v2) * eu, E2 = w2 | 0, B2 = E2 * y2, S2 = w2 - E2, _2 = B2 + y2, ee2 = 0;
          for (; B2 < _2; B2++) ee2 += C2[I2] * (t3[B2] + f3[B2] * S2), I2 += k2;
          s2[b2] = ee2, h2 += n2;
        }
      } else {
        let { table: t3, tableDeltas: y2 } = this.kernel, b2 = d2 * f2, v2 = eu / f2, I2 = d2 * eu, C2 = 1 / f2;
        for (let d3 = 0; d3 < e2; d3++) {
          if (u2) {
            if (h2 >= o2) {
              g2 = true;
              while (h2 >= o2) h2 -= l2;
            }
          } else if (h2 + 1 >= c2) return s2.fill(0, d3, e2), this.cursor = h2, false;
          let f3 = Math.floor(h2 - b2) + 1, k2 = Math.floor(h2 + b2) - f3 + 1, w2 = (f3 - h2) * v2 + I2, E2 = i2, B2 = 1;
          if (f3 < (u2 && g2 ? a2 : 0) || f3 + k2 > A2) f3 >= p2 && f3 + k2 <= o2 ? (f3 = m2 - f3, B2 = -1) : (this.gather(f3, k2, g2), E2 = r2, f3 = 0);
          let S2 = 0;
          for (let e3 = 0; e3 < k2; e3++) {
            let e4 = w2 | 0;
            S2 += E2[f3] * (t3[e4] + y2[e4] * (w2 - e4)), w2 += v2, f3 += B2;
          }
          s2[d3] = S2 * C2, h2 += n2;
        }
      }
      this.cursor = h2, this.hasLooped = g2;
      return true;
    }
    gather(e2, t2, s2) {
      let n2 = this.sampleData, i2 = this.scratch, { loopStart: r2, loopEnd: a2, loopLength: o2, end: l2, turn: c2 } = this;
      if (this.isLooping) {
        let l3 = e2;
        if (l3 >= a2) l3 = r2 + (l3 - r2) % o2;
        else if (l3 < r2 && s2) l3 = a2 - 1 - (r2 - 1 - l3) % o2;
        for (let e3 = 0; e3 < t2; e3++) {
          i2[e3] = l3 < 0 ? 0 : n2[l3 > c2 ? 2 * c2 - l3 : l3];
          if (++l3 >= a2) l3 = r2;
        }
      } else for (let s3 = 0; s3 < t2; s3++) {
        let t3 = e2 + s3;
        i2[s3] = t3 >= 0 && t3 < l2 ? n2[t3] : 0;
      }
    }
  });
  (class e2 extends class {
  } {
    constructor(e3, t2, s2, n2, i2) {
      super(e3, t2, s2, n2, i2);
    }
    static fromData(t2, s2, n2, i2, r2) {
      return new e2(t2, s2, n2, i2, r2);
    }
    static fromModulator(e3) {
      return this.fromData(e3.primarySource, e3.secondarySource, e3.destination, e3.transformAmount, e3.transformType);
    }
  });
  [...Me, q.overridingRootKey, q.exclusiveClass, q.sampleModes];
  let ru = { volume: 1, pan: 0, keyShift: 0, fineTune: 0, system: "gs" };
  Gc.pitch, Gc.cutoff, Gc.amplitude, Gc.lfo1Pitch, Gc.lfo1Filter, Gc.lfo1Amplitude;
  function au(e2, t2, s2) {
    let n2 = e2[e2.indexOf(t2) - 1];
    return ((n2?.type === s2 ? n2.value : 0) & 65535) * 65536 + (t2.value & 65535);
  }
  function ou(e2) {
    return e2.filter((e3) => e3.type <= Se);
  }
  var lu = class extends class {
  } {
    constructor(e2) {
      let t2 = e2.currentIndex, s2 = e2[t2 + 1] << 8 | e2[t2], n2 = g(e2[t2 + 2], e2[t2 + 3]);
      e2.currentIndex += 4, super(s2, n2, false);
    }
  };
  function cu(e2, t2) {
    let s2 = Array();
    while (e2.data.length > e2.data.currentIndex) {
      let n2 = new lu(e2.data);
      if (!t2 && n2.type > q.endOper) n2.type = q.invalid;
      if (!t2 && n2.type === q.initialAttenuation) n2.value = Gt(n2.value);
      s2.push(n2);
    }
    return s2.pop(), s2;
  }
  var uu = class extends class {
  } {
    zoneStartIndex;
    zonesCount = 0;
    constructor(e2, t2) {
      super(t2), this.name = f(e2.data, 20), this.program = l(e2.data, 2);
      let s2 = l(e2.data, 2);
      this.bankMSB = s2 & 127, this.isGMGSDrum = (s2 & 128) > 0, this.bankLSB = s2 >> 8 & 127, this.zoneStartIndex = l(e2.data, 2), this.library = l(e2.data, 4), this.genre = l(e2.data, 4), this.morphology = l(e2.data, 4);
    }
    createSoundFontZone(e2, t2, s2) {
      let n2 = t2.find((e3) => e3.type === q.instrument);
      if (!n2) throw Error("No instrument ID found in preset zone.");
      let i2 = au(t2, n2, q.instrumentMSB), r2 = s2[i2];
      if (!r2) {
        P.warn(`Invalid instrument ID: ${i2}, available instruments: ${s2.length}. Ignoring the zone.`);
        return;
      }
      let a2 = new rs(this, r2);
      return a2.addGenerators(...ou(t2.slice(0, t2.indexOf(n2) + 1))), a2.addModulators(...e2), this.zones.push(a2), a2;
    }
  };
  function pu(e2, t2, s2 = false) {
    let n2 = [];
    while (e2.data.length > e2.data.currentIndex) {
      let s3 = new uu(e2, t2);
      if (n2.length > 0) {
        let e3 = n2[n2.length - 1];
        e3.zonesCount = s3.zoneStartIndex - e3.zoneStartIndex;
      }
      n2.push(s3);
    }
    if (!s2) n2.pop();
    return n2;
  }
  var du = class extends class {
  } {
    zoneStartIndex;
    zonesCount = 0;
    constructor(e2) {
      super(), this.name = f(e2.data, 20), this.zoneStartIndex = l(e2.data, 2);
    }
    createSoundFontZone(e2, t2, s2) {
      let n2 = t2.find((e3) => e3.type === q.sampleID);
      if (!n2) throw Error("No sample ID found in instrument zone.");
      let i2 = au(t2, n2, q.sampleIDMSB), r2 = s2[i2];
      if (!r2) {
        P.warn(`Invalid sample ID: ${i2}, available samples: ${s2.length}. Ignoring the zone.`);
        return;
      }
      let a2 = new is(this, r2);
      return a2.addGenerators(...ou(t2.slice(0, t2.indexOf(n2) + 1))), a2.addModulators(...e2), this.zones.push(a2), a2;
    }
  };
  function hu(e2, t2 = false) {
    let s2 = [];
    while (e2.data.length > e2.data.currentIndex) {
      let t3 = new du(e2);
      if (s2.length > 0) {
        let e3 = s2[s2.length - 1];
        e3.zonesCount = t3.zoneStartIndex - e3.zoneStartIndex;
      }
      s2.push(t3);
    }
    if (!t2) s2.pop();
    return s2;
  }
  let gu = new Set(Object.values(q));
  gu.delete(q.endOper);
  let Au = (e2) => !e2.isCC && e2.index === U.modulationDepthRange;
  function mu(e2, t2, s2 = [], n2) {
    let i2 = Array(), r2 = Array();
    while (e2.data.length > e2.data.currentIndex) {
      let s3 = e2.data, n3 = l(s3, 2), a3 = l(s3, 2), o3 = g(s3[s3.currentIndex++], s3[s3.currentIndex++]), c3 = l(s3, 2), u3 = l(s3, 2), p2 = t2 && !!(u3 & 32768), d2 = t2 ? u3 & -32769 : u3, h2 = new ht(n3, c3, a3, o3, d2);
      if (!t2 && (h2.destination > q.endOper || Au(h2.primarySource) || Au(h2.secondarySource)) || h2.destination !== q.invalid && !gu.has(h2.destination) || d2 !== Le.linear && d2 !== Le.absolute) h2.destination = q.invalid;
      i2.push(h2), r2.push(p2);
    }
    i2.pop(), r2.pop();
    let a2 = 0;
    for (let e3 of r2) if (e3) a2++;
    let o2 = t2 && n2 && n2.data.length % 16 == 0 && n2.data.length / 16 - 1 === a2 ? n2.data : void 0, c2 = 0, u2 = (e3, n3) => e3.curveType === K.custom && t2 ? s2[n3] : e3.curveType <= K.switch ? e3.curve : void 0;
    for (let e3 = 0; e3 < i2.length; e3++) {
      let t3 = i2[e3], s3 = 0, n3 = 0, a3 = true;
      if (r2[e3]) {
        o2 ? (o2.currentIndex = c2++ * 16, s3 = l(o2, 4), n3 = l(o2, 4), a3 = (l(o2, 4) | l(o2, 4)) === 0) : a3 = false;
        if (!t3.usesCustomCurve) a3 = false;
      } else if (t3.usesCustomCurve) a3 = false;
      let p2 = u2(t3.primarySource, s3), d2 = u2(t3.secondarySource, n3);
      a3 && p2 && d2 ? (t3.primarySource.curve = p2, t3.secondarySource.curve = d2) : t3.destination = q.invalid;
    }
    return i2;
  }
  let fu = 42;
  function yu(e2) {
    let t2 = [], s2 = [];
    while (e2.data.length > e2.data.currentIndex) s2.push(l(e2.data, 2)), t2.push(l(e2.data, 2));
    return { mod: t2, gen: s2 };
  }
  (class extends class {
  } {
    constructor(e2, t2) {
      super("sf2", false);
      let s2 = new A(e2), n2 = m(s2, 4);
      this.verifyTexts(n2, ["RIFF", "RIFS"]);
      let i2 = n2 === "RIFS";
      if (i2) P.info("%cRIFF64 Detected!", C.recognized);
      Q.read(s2, i2, false);
      let r2 = f(s2, 4), a2 = r2 === "SFe4";
      this.verifyTexts(r2, ["sfbk", "sfpk", "SFe4", "sfen"]), this.soundBankInfo.creationDate = void 0;
      let o2 = Q.read(s2, i2);
      this.verifyHeader(o2, "LIST");
      let c2 = f(o2.data, 4);
      this.verifyText(c2, "INFO");
      let u2, p2, d2, h2, g2 = Array(), y2 = false, b2 = false;
      while (o2.data.currentIndex + (i2 ? 12 : 8) <= o2.data.length) {
        let e3 = Q.read(o2.data, i2), t3 = ne(e3.data, !a2), s3 = e3.header;
        switch (s3) {
          case "ifil":
          case "iver": {
            let t4 = l(e3.data, 2), n3 = l(e3.data, 2);
            if (s3 === "ifil") b2 = true, this.soundBankInfo.version = { major: t4, minor: n3 };
            else if (!a2) this.soundBankInfo.romVersion = { major: t4, minor: n3 };
            break;
          }
          case "DMOD":
            if (p2) g2.push("DMOD");
            p2 = e3;
            break;
          case "CURV":
            if (d2) g2.push("CURV");
            d2 = e3;
            break;
          case "XMOD":
            if (h2) g2.push("XMOD");
            h2 = e3;
            break;
          case "LIST": {
            let t4 = f(e3.data, 4);
            if (t4 === "xdta") {
              if (u2) g2.push("xdta");
              P.info("%cExtended SF2 found!", C.recognized), u2 = e3;
            } else if (t4 === "ISFe") y2 = true;
            break;
          }
          case "ICRD":
            this.soundBankInfo.creationDate = a2 ? Ee(t3) : ke(t3);
            break;
          case "ISFT":
            this.soundBankInfo.software = t3;
            break;
          case "IPRD":
            this.soundBankInfo.product = t3;
            break;
          case "IENG":
            this.soundBankInfo.engineer = t3;
            break;
          case "ICOP":
            this.soundBankInfo.copyright = t3;
            break;
          case "INAM":
            this.soundBankInfo.name = t3;
            break;
          case "ICMT":
            this.soundBankInfo.comment = t3;
            break;
          case "irom":
            if (!a2) this.soundBankInfo.romInfo = t3;
            break;
          case "isng":
            this.soundBankInfo.soundEngine = t3;
        }
      }
      this.printInfo();
      let { major: v2, minor: I2 } = this.soundBankInfo.version;
      if (a2 && !b2) throw Error("Invalid SFe file: the ifil chunk is missing.");
      if (a2 && v2 !== 4) throw Error(`SFe version ${v2}.${I2} is not supported!`);
      if (r2 === "sfen" && v2 >= 4 && !y2) throw Error("This is an older revision of SFe. It is not supported!");
      if (a2 && g2.length > 0) throw Error(`Invalid SFe file: more than one ${g2[0]} chunk.`);
      if (g2.includes("DMOD")) P.warn("Ignoring the DMOD chunks: there is more than one."), p2 = void 0;
      if (g2.includes("xdta")) P.warn("Ignoring the xdta chunks: there is more than one."), u2 = void 0;
      this.bankType = a2 ? "sfe" : "sf2";
      let k2 = a2 && d2 ? function(e3) {
        let t3 = e3.data, s3 = Array();
        if (t3.length < 4) throw Error("The CURV chunk is too short.");
        let n3 = l(t3, 4);
        for (let e4 = 0; e4 < n3; e4++) {
          if (t3.currentIndex + fu > t3.length) throw Error(`The CURV chunk is truncated at curve ${e4}.`);
          let n4 = f(t3, 40), i3 = l(t3, 2);
          if (t3.currentIndex + i3 * 4 > t3.length) throw Error(`The CURV chunk is truncated at curve ${e4}.`);
          let r3 = t3.currentIndex + i3 * 4;
          try {
            s3.push(at.read(t3, i3, n4));
          } catch (t4) {
            P.warn(`Custom curve ${e4} "${n4}" is invalid, ignoring: ${t4.message}`), s3.push(void 0);
          }
          t3.currentIndex = r3;
        }
        if (t3.currentIndex !== t3.length) throw Error(`The CURV chunk has ${t3.length - t3.currentIndex} bytes after its last curve.`);
        return s3;
      }(d2) : [];
      for (let e3 of k2) if (e3) this.customCurves.push(e3);
      if (p2 && p2.data.length % 10 != 0) {
        if (a2) throw Error(`Invalid DMOD chunk: its size (${p2.data.length}) is not a multiple of 10 bytes.`);
        P.warn(`Ignoring the DMOD chunk: its size (${p2.data.length}) is not a multiple of 10 bytes.`), p2 = void 0;
      }
      if (p2) {
        let e3 = mu(p2, a2, k2, h2);
        this.defaultModulators = a2 ? e3 : function(e4, t3) {
          Ht(t3);
          let s3 = Jt(t3);
          e4.addCustomCurveList(s3.curves);
          return [...t3, ...s3.modulators];
        }(this, e3);
      } else if (a2) throw Error("Invalid SFe file: the default modulators (DMOD) are missing.");
      else this.resetDefaultModulators();
      if (a2 && !u2) throw Error("Invalid SFe file: the xdta chunk is missing.");
      let w2 = {};
      if (u2 !== void 0) {
        let { data: e3 } = u2;
        for (let t3 of ["phdr", "pbag", "pmod", "pgen", "inst", "ibag", "imod", "igen", "shdr"]) {
          if (e3.length - e3.currentIndex < (i2 ? 12 : 8)) break;
          w2[t3] = Q.read(e3, i2);
        }
      }
      let E2 = Q.read(s2, i2, false);
      this.verifyHeader(E2, "LIST"), this.verifyText(f(s2, 4), "sdta"), P.info("%cVerifying smpl chunk...", C.warn);
      let B2 = Q.read(s2, i2, false);
      this.verifyHeader(B2, "smpl");
      let S2;
      if (r2 === "sfpk") {
        P.info("%cSF2Pack detected, attempting to decode the smpl chunk...", C.info);
        let e3;
        try {
          e3 = fe(new Uint8Array(s2.buffer.slice(s2.currentIndex, s2.currentIndex + E2.size - 4 - E2.headerSize)));
        } catch (e4) {
          throw Error(`SF2Pack decoding error! The data is damaged or unsupported, or BasicSoundBank.ready wasn't awaited. Reason: ${e4.message}`, { cause: e4 });
        }
        if (e3.length !== 1) throw Error(`The encoded sample data must be mono, received ${e3.length} channels.`);
        S2 = e3[0], P.info(`%cDecoded the smpl chunk! Length: %c${S2.length}`, C.info, C.value);
      } else {
        let e3 = s2.currentIndex;
        S2 = s2.subarray(e3, e3 + B2.size);
      }
      P.info(`%cSkipping sample chunk, length: %c${E2.size - 4 - E2.headerSize}`, C.info, C.value), s2.currentIndex += E2.size - 4 - E2.headerSize, P.info("%cLoading preset data chunk...", C.warn);
      let _2 = Q.read(s2, i2);
      this.verifyHeader(_2, "LIST"), this.verifyText(f(_2.data, 4), "pdta");
      let ee2 = Q.read(_2.data, i2);
      this.verifyHeader(ee2, "phdr");
      let x2 = Q.read(_2.data, i2);
      this.verifyHeader(x2, "pbag");
      let te2 = Q.read(_2.data, i2);
      this.verifyHeader(te2, "pmod");
      let se2 = Q.read(_2.data, i2);
      this.verifyHeader(se2, "pgen");
      let ie2 = Q.read(_2.data, i2);
      this.verifyHeader(ie2, "inst");
      let re2 = Q.read(_2.data, i2);
      this.verifyHeader(re2, "ibag");
      let ae2 = Q.read(_2.data, i2);
      this.verifyHeader(ae2, "imod");
      let oe2 = Q.read(_2.data, i2);
      this.verifyHeader(oe2, "igen");
      let le2 = Q.read(_2.data, i2);
      this.verifyHeader(le2, "shdr");
      if (u2 !== void 0 && ![[w2.phdr, ee2, true], [w2.pbag, x2, true], [w2.pmod, te2, false], [w2.pgen, se2, false], [w2.inst, ie2, true], [w2.ibag, re2, true], [w2.imod, ae2, false], [w2.igen, oe2, false], [w2.shdr, le2, true]].every(([e3, t3, s3]) => e3?.header === t3.header && (!s3 || e3.size === t3.size && e3.data.length === e3.size))) {
        if (a2) throw Error("Invalid XDTA chunk: The xdta chunk does not match the pdta chunk.");
        P.warn("The xdta chunk does not match the pdta chunk, ignoring it."), u2 = void 0;
        for (let e3 of Object.keys(w2)) delete w2[e3];
      }
      P.info("%cParsing samples...", C.info);
      let ce2 = function(e3, t3, s3, n3, i3) {
        let r3 = [], a3 = e3.data.length - 46;
        while (e3.data.currentIndex < a3) r3.push(ss(e3.data, t3, s3, n3, i3?.data));
        for (let e4 of r3) e4.getLinkedSample(r3);
        return r3;
      }(le2, S2, t2, a2, w2.shdr);
      for (let e3 of ce2) e3.name = e3.name.trim();
      this.addElements(this.samples, ce2);
      let D2 = cu(oe2, a2), M2 = mu(ae2, a2, k2, w2.imod), L2 = u2 !== void 0 && !!w2.inst, ue2 = hu(ie2, L2);
      if (L2 && w2.inst) {
        let e3 = hu(w2.inst, true);
        if (e3.length === ue2.length) {
          for (let [t3, s3] of ue2.entries()) {
            if (s3.name.length === 20) s3.name += e3[t3].name;
            s3.zoneStartIndex |= e3[t3].zoneStartIndex << 16;
          }
          for (let e4 = 0; e4 < ue2.length - 1; e4++) ue2[e4].zonesCount = ue2[e4 + 1].zoneStartIndex - ue2[e4].zoneStartIndex;
        }
        ue2.pop();
      }
      for (let e3 of ue2) e3.name = e3.name.trim();
      this.addElements(this.instruments, ue2);
      let pe2 = yu(re2);
      if (u2 && w2.ibag) {
        let e3 = yu(w2.ibag);
        for (let t3 = 0; t3 < pe2.mod.length; t3++) pe2.mod[t3] |= e3.mod[t3] << 16;
        for (let t3 = 0; t3 < pe2.gen.length; t3++) pe2.gen[t3] |= e3.gen[t3] << 16;
      }
      !function(e3, t3, s3, n3, i3) {
        let r3 = e3.gen, a3 = e3.mod, o3 = 0, l2 = 0;
        for (let e4 of i3) for (let i4 = 0; i4 < e4.zonesCount; i4++) {
          let c3 = r3[l2++], u3 = r3[l2], p3 = t3.slice(c3, u3), d3 = ou(p3), h3 = a3[o3++], g3 = a3[o3], A2 = s3.slice(h3, g3);
          if (d3.some((e5) => e5.type === q.sampleID)) e4.createSoundFontZone(A2, p3, n3);
          else if (i4 === 0) e4.globalZone.addGenerators(...d3), e4.globalZone.addModulators(...A2);
        }
      }(pe2, D2, M2, this.samples, ue2);
      let de2 = cu(se2, a2), he2 = mu(te2, a2, k2, w2.pmod), T2 = u2 !== void 0 && !!w2.phdr, R2 = pu(ee2, this, T2);
      if (T2 && w2.phdr) {
        let e3 = pu(w2.phdr, this, true);
        if (e3.length === R2.length) {
          for (let [t3, s3] of R2.entries()) {
            if (s3.name.length === 20) s3.name += e3[t3].name;
            s3.zoneStartIndex |= e3[t3].zoneStartIndex << 16;
          }
          for (let e4 = 0; e4 < R2.length - 1; e4++) R2[e4].zonesCount = R2[e4 + 1].zoneStartIndex - R2[e4].zoneStartIndex;
        }
        R2.pop();
      }
      for (let e3 of R2) e3.name = e3.name.trim();
      this.addElements(this.presets, R2);
      let Ae2 = yu(x2);
      if (u2 && w2.pbag) {
        let e3 = yu(w2.pbag);
        for (let t3 = 0; t3 < Ae2.mod.length; t3++) Ae2.mod[t3] |= e3.mod[t3] << 16;
        for (let t3 = 0; t3 < Ae2.gen.length; t3++) Ae2.gen[t3] |= e3.gen[t3] << 16;
      }
      !function(e3, t3, s3, n3, i3) {
        let r3 = e3.gen, a3 = e3.mod, o3 = 0, l2 = 0;
        for (let e4 of i3) for (let i4 = 0; i4 < e4.zonesCount; i4++) {
          let c3 = r3[l2++], u3 = r3[l2], p3 = t3.slice(c3, u3), d3 = ou(p3), h3 = a3[o3++], g3 = a3[o3], A2 = s3.slice(h3, g3);
          if (d3.some((e5) => e5.type === q.instrument)) e4.createSoundFontZone(A2, p3, n3);
          else if (i4 === 0) e4.globalZone.addGenerators(...d3), e4.globalZone.addModulators(...A2);
        }
      }(Ae2, de2, he2, this.instruments, R2);
      if (!a2) !function(e3, t3) {
        for (let t4 of [...e3.presets, ...e3.instruments]) for (let e4 of [t4.globalZone, ...t4.zones]) Ht(e4.modulators);
        if (!t3) {
          for (let t4 of e3.instruments) for (let e4 of [t4.globalZone, ...t4.zones]) if (_t(e4.modulators)) e4.addModulators(St());
        }
      }(this, p2 !== void 0);
      this.flush(), P.info(`%cParsing finished! %c"${this.soundBankInfo.name}"%c has %c${this.presets.length}%c presets,
        %c${this.instruments.length}%c instruments and %c${this.samples.length}%c samples.`, C.info, C.recognized, C.info, C.recognized, C.info, C.recognized, C.info, C.recognized, C.info);
    }
    verifyHeader(e2, t2) {
      if (e2.header !== t2) this.parsingError(`Invalid chunk header! Expected "${t2}" got "${e2.header}"`);
    }
    verifyText(e2, t2) {
      if (e2 !== t2) this.parsingError(`Invalid FourCC: Expected "${t2}" got "${e2}"`);
    }
    verifyTexts(e2, t2) {
      if (!t2.includes(e2)) this.parsingError(`Invalid FourCC: Expected ${t2.map((e3) => `"${e3}"`).join(", ")} but got "${e2}"`);
    }
  });
  let bu = { lowFrequency: 0, lowGain: 64, highFrequency: 0, highGain: 64 };
  Object.keys(bu);
  let Eu = ye.ConsoleColors;
  (class extends class {
  } {
    port;
    connectedSynths = /* @__PURE__ */ new Set();
    constructor(e2) {
      super(e2), this.port = e2, e2.onmidimessage = (e3) => {
        for (let t2 of this.connectedSynths) if (e3.data) t2.sendMessage(e3.data);
      };
    }
    connect(e2) {
      this.connectedSynths.add(e2);
    }
    disconnect(e2) {
      this.connectedSynths.delete(e2);
    }
  });
  (class extends class {
  } {
    port;
    constructor(e2) {
      super(e2), this.port = e2;
    }
    connect(e2, t2 = 0) {
      e2.connectMIDIOutput(this.port, t2);
    }
    disconnect(e2) {
      e2.disconnectMIDIOutput(this.port);
    }
  });
  let { readBinaryString: Bu } = ye;
  var Su = class extends class {
  } {
    events = [];
    constructor(e2) {
      super(), super.copyFrom(e2), this.events = [];
    }
  };
  (class e2 extends class {
  } {
    tracks;
    timeline = [];
    embeddedSoundBank;
    embeddedSoundBankSize;
    embeddedSoundBankIsSFe;
    constructor(t2) {
      super(), super.copyMetadataFrom(t2), this.tracks = t2.tracks.map((e3) => new Su(e3));
      if (t2 instanceof e2 || "embeddedSoundBankIsSFe" in t2) {
        this.embeddedSoundBankSize = t2.embeddedSoundBankSize, this.embeddedSoundBankIsSFe = t2.embeddedSoundBankIsSFe;
        return;
      }
      let s2 = t2?.embeddedSoundBank;
      this.embeddedSoundBankSize = s2?.byteLength;
      let n2 = false;
      if (s2 && s2.byteLength >= 12) {
        let e3 = new Uint8Array(s2), t3 = Bu(e3, 4) === "RIFS" ? 12 : 8;
        n2 = e3.length >= t3 + 4 && Bu(e3, 4, t3) === "SFe4";
      }
      this.embeddedSoundBankIsSFe = n2;
    }
  });
  var _u = class {
    timeDelay = 0;
    events = /* @__PURE__ */ new Map();
    addEvent(e2, t2, s2) {
      let n2 = this.events.get(e2);
      if (!n2) n2 = /* @__PURE__ */ new Map(), this.events.set(e2, n2);
      n2.set(t2, s2);
    }
    removeEvent(e2, t2) {
      this.events.get(e2)?.delete(t2);
    }
    callEventInternal(e2, t2) {
      let s2 = this.events.get(e2);
      if (!s2) return;
      let n2 = () => {
        for (let e3 of s2.values()) try {
          e3(t2);
        } catch (e4) {
          reportError(e4);
        }
      };
      this.timeDelay > 0 ? setTimeout(n2, this.timeDelay * 1e3) : n2();
    }
  };
  (class extends class {
  } {
  });
  function Qu(e2, t2) {
    return { ...t2, ...e2 };
  }
  var xu = class {
    channel;
    synth;
    _systemParameters = { ...Wc };
    lockedMIDIParameters = Object.fromEntries(Object.keys(Yc).map((e2) => [e2, false]));
    constructor(e2, t2) {
      this.channel = e2, this.synth = t2;
    }
    _patch = { bankMSB: 0, bankLSB: 0, program: 0, isDrum: false, isGMGSDrum: false, name: "" };
    get patch() {
      return this._patch;
    }
    set patch(e2) {
      this._patch = e2;
    }
    _midiParameters = { ...Yc };
    get midiParameters() {
      return this._midiParameters;
    }
    get systemParameters() {
      return this._systemParameters;
    }
    _voiceCount = 0;
    get voiceCount() {
      return this._voiceCount;
    }
    set voiceCount(e2) {
      this._voiceCount = e2;
    }
    lockMIDIParameter(e2, t2) {
      this.lockedMIDIParameters[e2] = t2, this.synth.post({ type: "lockChannelMIDIParameter", channelNumber: this.channel, data: { parameter: e2, isLocked: t2 } });
    }
    setSystemParameter(e2, t2) {
      this._systemParameters[e2] = t2, this.synth.post({ type: "setChannelSystemParameter", channelNumber: this.channel, data: { parameter: e2, value: t2 } });
    }
    lockController(e2, t2) {
      this.synth.post({ channelNumber: this.channel, type: "lockController", data: { controller: e2, isLocked: t2 } });
    }
    setDrums(e2) {
      this.synth.post({ channelNumber: this.channel, type: "setDrums", data: e2 });
    }
    setMIDIParameter(e2, t2) {
      this._midiParameters[e2] = t2;
    }
    reset() {
      for (let [e2, t2] of Object.entries(Yc)) if (!this.lockedMIDIParameters[e2]) this._midiParameters[e2] = t2;
    }
  };
  let Du = { eventsEnabled: true, convolverMode: false, decodedSampleBudget: 1 / 0, audioNodeCreators: void 0 };
  var Mu = class {
    soundBankList;
    synth;
    constructor(e2) {
      this.soundBankList = [], this.synth = e2;
    }
    get priorityOrder() {
      return this.soundBankList.map((e2) => e2.id);
    }
    set priorityOrder(e2) {
      this.awaitResponse().catch(() => {
      }), this.sendToWorklet("rearrangeSoundBanks", e2);
      let t2 = (t3) => {
        let s2 = e2.indexOf(t3);
        return s2 === -1 ? e2.length : s2;
      };
      this.soundBankList.sort((e3, s2) => t2(e3.id) - t2(s2.id));
    }
    async addSoundBank(e2, id, t2 = 0) {
      let s2 = this.awaitResponse();
      this.sendToWorklet("addSoundBank", { soundBankBuffer: e2, bankOffset: t2, id }, [e2]), await s2;
      let n2 = this.soundBankList.find((e3) => e3.id === id);
      n2 === void 0 ? this.soundBankList.push({ id, bankOffset: t2 }) : n2.bankOffset = t2;
    }
    async deleteSoundBank(e2) {
      if (this.soundBankList.length < 2) {
        P.warn("1 sound bank left. Aborting!");
        return;
      }
      if (this.soundBankList.every((t3) => t3.id !== e2)) {
        P.warn(`No sound banks with id of "${e2}" found. Aborting!`);
        return;
      }
      let t2 = this.awaitResponse();
      this.sendToWorklet("deleteSoundBank", e2), await t2, this.soundBankList = this.soundBankList.filter((t3) => t3.id !== e2);
    }
    awaitResponse() {
      return this.synth.awaitCoreResponse("soundBankManager");
    }
    sendToWorklet(e2, t2, s2 = []) {
      this.synth.post({ type: "soundBankManager", channelNumber: -1, data: { type: e2, data: t2 } }, s2);
    }
  }, Lu = class extends _u {
  };
  let Tu = { time: 0 };
  var Ru = class {
    soundBankManager = new Mu(this);
    eventHandler = new Lu();
    context;
    midiChannels = [];
    presetList = [];
    sequencers = Array();
    isReady;
    post;
    convolverNode;
    worklet;
    _systemParameters = { ...$c };
    lockedMIDIParameters = Object.fromEntries(Object.keys(ru).map((e2) => [e2, false]));
    coreResponseWaiters = /* @__PURE__ */ new Map();
    destroyed = false;
    renderingProgressTracker = /* @__PURE__ */ new Map();
    constructor(e2, t2, s2, n2) {
      P.info("%cInitializing SpessaSynth synthesizer...", Eu.info), this.context = e2;
      try {
        this.worklet = (s2?.audioNodeCreators?.worklet ?? ((e3, t3, s3) => new AudioWorkletNode(e3, t3, s3)))(e2, t2, { outputChannelCount: Array(18).fill(2), numberOfOutputs: 18, processorOptions: { convolverMode: s2.convolverMode, sampleRate: e2.sampleRate, initialTime: e2.currentTime, processorConfig: { eventsEnabled: s2.eventsEnabled, decodedSampleBudget: s2.decodedSampleBudget } } });
      } catch (e3) {
        throw Error("Could not create the AudioWorkletNode. Did you forget to addModule()?", { cause: e3 });
      }
      if (s2.convolverMode) this.convolverNode = e2.createConvolver(), this.worklet.connect(this.convolverNode, 1), this.convolverNode.buffer = function(e3, t3 = 0.5, s3 = 3) {
        let n3 = e3.sampleRate, i2 = Math.floor(n3 * t3), r2 = e3.createBuffer(2, i2, n3);
        for (let e4 = 0; e4 < 2; e4++) {
          let t4 = r2.getChannelData(e4);
          for (let e5 = 0; e5 < i2; e5++) {
            let n4 = e5 / i2;
            t4[e5] = n4 < Math.random() ? Math.exp(-s3 * n4) * (Math.random() - 0.5) * 0.5 : 0;
          }
        }
        return r2;
      }(e2);
      this.post = n2 ?? ((e3, t3 = []) => {
        this.worklet.port.postMessage(e3, t3);
      }), this.isReady = this.awaitCoreResponse("sf3Decoder"), this.worklet.port.onmessage = (e3) => this.handleMessages(e3.data);
      for (let e3 = 0; e3 < 16; e3++) this.addNewChannelInternal();
      this._systemParameters.eventsEnabled = s2.eventsEnabled;
    }
    _voiceCount = 0;
    get voiceCount() {
      return this._voiceCount;
    }
    _midiParameters = { ...ru };
    get midiParameters() {
      return this._midiParameters;
    }
    get currentTime() {
      return this.context.currentTime;
    }
    get systemParameters() {
      return this._systemParameters;
    }
    connect(e2) {
      return this.worklet.connect(e2, 0), this.convolverNode?.connect(e2), e2;
    }
    disconnect(e2) {
      return this.worklet.disconnect(e2, 0), this.convolverNode?.disconnect(e2), e2;
    }
    destroy() {
      if (this.destroyed) return;
      this.post({ channelNumber: -1, type: "destroyWorklet", data: null }), this.destroyed = true, this.worklet.disconnect(), this.convolverNode?.disconnect();
      let e2 = Error("The synthesizer has been destroyed.");
      for (let t2 of this.coreResponseWaiters.values()) for (let s2 of t2) s2.reject(e2);
      this.coreResponseWaiters.clear(), this.renderingProgressTracker.clear();
    }
    setLogLevel(e2, t2, s2) {
      this.post({ channelNumber: -1, type: "setLogLevel", data: { enableInfo: e2, enableWarning: t2, enableGroup: s2 } });
    }
    lockMIDIParameter(e2, t2) {
      this.post({ type: "lockGlobalMIDIParameter", data: { parameter: e2, isLocked: t2 }, channelNumber: -1 }), this.lockedMIDIParameters[e2] = t2;
    }
    setSystemParameter(e2, t2) {
      this._systemParameters[e2] = t2, this.post({ type: "setGlobalSystemParameter", channelNumber: -1, data: { parameter: e2, value: t2 } });
    }
    async getSnapshot() {
      let e2 = this.awaitCoreResponse("synthesizerSnapshot");
      return this.post({ type: "requestSynthesizerSnapshot", data: null, channelNumber: -1 }), await e2;
    }
    addNewChannel() {
      this.post({ channelNumber: -1, type: "addNewChannel", data: null });
    }
    connectChannel(e2, t2) {
      return this.worklet.connect(e2, t2 % 16 + 2), e2;
    }
    disconnectChannel(e2, t2) {
      this.worklet.disconnect(e2, t2 % 16 + 2);
    }
    sendMessage(e2, t2 = 0, s2 = Tu) {
      this.post({ type: "midiMessage", channelNumber: -1, data: { messageData: new Uint8Array(e2), channelOffset: t2, options: Qu(s2, Tu) } });
    }
    noteOn(e2, t2, s2, n2 = Tu) {
      this.sendChannelMessage(O.noteOn, e2, [t2 % 128, s2 % 128], n2);
    }
    noteOff(e2, t2, s2 = Tu) {
      this.sendChannelMessage(O.noteOff, e2, [t2 % 128], s2);
    }
    stopAll(e2 = false) {
      this.post({ channelNumber: -1, type: "stopAll", data: +!!e2 });
    }
    controllerChange(e2, t2, s2, n2 = Tu) {
      if (t2 > 127 || t2 < 0) throw Error(`Invalid controller number: ${t2}`);
      this.sendChannelMessage(O.controllerChange, e2, [Math.floor(t2), Math.floor(s2) % 128], n2);
    }
    reset() {
      this.post({ channelNumber: -1, type: "ccReset", data: null });
    }
    channelPressure(e2, t2, s2 = Tu) {
      this.sendChannelMessage(O.channelPressure, e2, [t2 % 128], s2);
    }
    polyPressure(e2, t2, s2, n2 = Tu) {
      this.sendChannelMessage(O.polyPressure, e2, [t2 % 128, s2 % 128], n2);
    }
    pitchWheel(e2, t2, s2 = Tu) {
      this.sendChannelMessage(O.pitchWheel, e2, [t2 & 127, t2 >> 7 & 127], s2);
    }
    pitchWheelRange(e2, t2, s2 = Tu) {
      this.controllerChange(e2, N.registeredParameterMSB, 0, s2), this.controllerChange(e2, N.registeredParameterLSB, 0, s2);
      let n2 = Math.floor(t2);
      this.controllerChange(e2, N.dataEntryMSB, n2, s2), this.controllerChange(e2, N.dataEntryLSB, Math.round((t2 - n2) * 128), s2), this.controllerChange(e2, N.registeredParameterMSB, 127, s2), this.controllerChange(e2, N.registeredParameterLSB, 127, s2), this.controllerChange(e2, N.dataEntryMSB, 0, s2);
    }
    programChange(e2, t2, s2 = Tu) {
      this.sendChannelMessage(O.programChange, e2, [t2 % 128], s2);
    }
    systemExclusive(e2, t2 = 0, s2 = Tu) {
      this.sendMessage([O.systemExclusive, ...e2], t2, s2);
    }
    tuneKeys(e2, t2) {
      if (t2.length > 127) throw Error("Too many tunings. Maximum allowed is 127.");
      let s2 = [127, 16, 8, 2, e2, t2.length];
      for (let e3 of t2) {
        s2.push(e3.sourceKey);
        if (e3.targetPitch === -1) s2.push(127, 127, 127);
        else {
          let t3 = Math.floor(e3.targetPitch), n2 = Math.min(16383, Math.round((e3.targetPitch - t3) * 16384));
          s2.push(t3, n2 >> 7 & 127, n2 & 127);
        }
      }
      s2.push(247), this.systemExclusive(s2);
    }
    reverbateEverythingBecauseWhyNot() {
      for (let e2 = 0; e2 < this.midiChannels.length; e2++) this.controllerChange(e2, N.reverbDepth, 127), this.midiChannels[e2].lockController(N.reverbDepth, true);
      return "That's the spirit!";
    }
    awaitCoreResponse(e2) {
      return new Promise((t2, s2) => {
        if (this.destroyed) {
          s2(Error("The synthesizer has been destroyed."));
          return;
        }
        let n2 = this.coreResponseWaiters.get(e2);
        if (!n2) n2 = [], this.coreResponseWaiters.set(e2, n2);
        n2.push({ resolve: t2, reject: s2 });
      });
    }
    assignNewSequencer(e2) {
      return this.post({ channelNumber: -1, type: "requestNewSequencer", data: null }), this.sequencers.push(e2), this.sequencers.length - 1;
    }
    async withProgress(e2, t2, s2) {
      if (this.renderingProgressTracker.has(e2)) throw Error(`Something is already being tracked for: ${e2}!`);
      this.renderingProgressTracker.set(e2, t2);
      try {
        return await s2();
      } finally {
        this.renderingProgressTracker.delete(e2);
      }
    }
    handleMessages(e2) {
      for (let t2 of e2) try {
        switch (t2.type) {
          case "eventCall":
            this.receiveEventCallback(t2.data);
            if (this._systemParameters.eventsEnabled) this.eventHandler.callEventInternal(t2.data.type, t2.data.data);
            break;
          case "sequencerReturn":
            this.sequencers[t2.data.id]?.(t2.data);
            break;
          case "voiceCountChange": {
            let e3 = 0;
            for (let s2 = 0; s2 < t2.data.length; s2++) this.midiChannels[s2].voiceCount = t2.data[s2], e3 += t2.data[s2];
            this._voiceCount = e3;
            break;
          }
          case "isFullyInitialized":
            this.coreResponseWaiters.get(t2.data.type)?.shift()?.resolve(t2.data.data);
            break;
          case "coreResponseError":
            this.coreResponseWaiters.get(t2.data.type)?.shift()?.reject(t2.data.error);
            break;
          case "soundBankError":
            P.warn(t2.data), this.eventHandler.callEventInternal("soundBankError", t2.data);
            break;
          case "renderingProgress":
            this.renderingProgressTracker.get(t2.data.type)?.(t2.data.data);
        }
      } catch (e3) {
        reportError(e3);
      }
    }
    addNewChannelInternal() {
      this.midiChannels.push(new xu(this.midiChannels.length, this));
    }
    sendChannelMessage(e2, t2, s2, n2) {
      let i2 = t2 % 16;
      this.sendMessage([e2 | i2, ...s2], t2 - i2, n2);
    }
    receiveEventCallback(e2) {
      switch (e2.type) {
        case "channelAdded":
          this.addNewChannelInternal();
          break;
        case "presetListChange":
          this.presetList = [...e2.data];
          break;
        case "globalParamChange": {
          let { parameter: t2, value: s2 } = e2.data;
          this._midiParameters[t2] = s2;
          break;
        }
        case "channelParamChange": {
          let { channel: t2, parameter: s2, value: n2 } = e2.data;
          this.midiChannels[t2].setMIDIParameter(s2, n2);
          break;
        }
        case "programChange":
          this.midiChannels[e2.data.channel].patch = { ...e2.data };
          break;
        case "reset":
          for (let e3 of this.midiChannels) e3.reset();
          for (let [e3, t2] of Object.entries(ru)) if (!this.lockedMIDIParameters[e3]) this._midiParameters[e3] = t2;
      }
    }
  }, Pu = class {
    character = 0;
    delayFeedback = 0;
    level = 64;
    preDelayTime = 0;
    preLowpass = 0;
    time = 0;
    capture;
    constructor(e2) {
      this.capture = e2;
    }
    reset() {
      this.character = 0, this.delayFeedback = 0, this.level = 64, this.preDelayTime = 0, this.preLowpass = 0, this.time = 0;
    }
    getSnapshot() {
      return { character: this.character, delayFeedback: this.delayFeedback, level: this.level, preDelayTime: this.preDelayTime, preLowpass: this.preLowpass, time: this.time };
    }
    applySnapshot(e2) {
      this.character = e2.character, this.delayFeedback = e2.delayFeedback, this.level = e2.level, this.preDelayTime = e2.preDelayTime, this.preLowpass = e2.preLowpass, this.time = e2.time;
    }
    process(e2, t2, s2, n2, i2) {
      let r2 = this.level / 64, { capturedLeft: a2, capturedRight: o2 } = this.capture;
      for (let t3 = 0; t3 < i2; t3++) {
        let s3 = e2[t3] * r2;
        a2[t3] = s3, o2[t3] = s3;
      }
    }
  }, Ou = class {
    capture;
    parameters;
    constructor(e2, t2) {
      this.capture = e2, this.parameters = new (void 0)(t2, Cu);
    }
    get return() {
      return this.parameters.return;
    }
    set return(e2) {
      this.parameters.return = e2;
    }
    get pan() {
      return this.parameters.pan;
    }
    set pan(e2) {
      this.parameters.pan = e2;
    }
    setType(e2) {
      this.parameters.setType(e2);
    }
    getType() {
      return this.parameters.getType();
    }
    reset() {
      this.parameters.reset();
    }
    setParameter(e2, t2) {
      this.parameters.setParameter(e2, t2);
    }
    getSnapshot() {
      return this.parameters.getSnapshot();
    }
    applySnapshot(e2) {
      this.parameters.applySnapshot(e2);
    }
    process(e2, t2, s2, n2, i2, r2) {
      let a2 = this.parameters.return / 64, o2 = Math.min(127, Math.max(1, this.parameters.pan)), l2 = a2 * Math.min(1, (127 - o2) / 63), c2 = a2 * Math.min(1, (o2 - 1) / 63), { capturedLeft: u2, capturedRight: p2 } = this.capture;
      for (let s3 = 0; s3 < r2; s3++) u2[s3] = e2[s3] * l2, p2[s3] = t2[s3] * c2;
    }
  }, Nu = class {
    capturedLeft = new Float32Array(Cu);
    capturedRight = new Float32Array(Cu);
    gsReverb;
    xgReverb;
    constructor(e2) {
      this.gsReverb = new Pu(this), this.xgReverb = new Ou(this, e2);
    }
    moveCapturedData(e2, t2, s2, n2) {
      let { capturedLeft: i2, capturedRight: r2 } = this;
      for (let a2 = 0; a2 < n2; a2++) {
        let n3 = s2 + a2;
        e2[n3] = i2[a2], t2[n3] = r2[a2], i2[a2] = 0, r2[a2] = 0;
      }
    }
  };
  let Fu = null, qu = 64, Gu = 128;
  function Uu(e2, t2) {
    let s2 = this.convolverMode ? new Nu(e2) : void 0, n2 = new (void 0)(e2, { eventsEnabled: false, gsReverbProcessor: s2?.gsReverb, xgReverbBlock: s2?.xgReverb });
    for (let e3 of this.synthesizer.soundBankManager.soundBankList) n2.soundBankManager.addSoundBank(e3.soundBank, e3.id, e3.bankOffset);
    n2.soundBankManager.priorityOrder = this.synthesizer.soundBankManager.priorityOrder;
    let i2 = this.sequencers[t2.sequencerID], r2 = i2?.midiData;
    if (!r2) throw Error("No MIDI is loaded!");
    let a2 = t2.preserveSynthParams ? i2.playbackRate : 1, o2 = r2.midiTicksToSeconds(r2.loop.start) / a2, l2 = r2.midiTicksToSeconds(r2.loop.end) / a2 - o2, c2 = r2.duration / a2 + t2.extraTime + l2 * t2.loopCount, u2 = Math.ceil(e2 * c2), p2 = new (void 0)(n2);
    p2.loopCount = t2.loopCount, p2.playbackRate = a2;
    if (t2.preserveSynthParams) {
      let e3 = this.synthesizer.getSnapshot();
      n2.applySnapshot(e3);
    }
    n2.setSystemParameter("autoAllocateVoices", true), n2.setSystemParameter("effectsEnabled", t2.enableEffects), p2.loadNewSongList([r2]), p2.play();
    let d2 = new Float32Array(u2), h2 = new Float32Array(u2), g2 = { output: [d2, h2], visual: [] }, A2;
    if (s2) g2.convolver = A2 = [new Float32Array(u2), new Float32Array(u2)];
    let m2 = t2.separateChannels ? 16 : 1;
    for (let e3 = 0; e3 < m2; e3++) {
      let e4 = [new Float32Array(u2), new Float32Array(u2)];
      g2.visual.push(e4);
    }
    let f2 = 0;
    for (; ; ) {
      for (let e3 = 0; e3 < qu; e3++) {
        p2.processTick();
        let e4 = Math.min(f2 + Gu, u2) - f2;
        n2.process(d2, h2, f2, e4, g2.visual);
        if (A2) s2.moveCapturedData(A2[0], A2[1], f2, e4);
        f2 += e4;
        if (f2 >= u2) return g2;
      }
      this.postProgress("renderAudio", f2 / u2);
    }
  }
  let Ku = { trim: true, bankID: "", writeEmbeddedSoundBank: true, sequencerID: 0 }, zu = { ...Ku, writeDefaultModulators: true, writeExtendedLimits: true, compressionAction: "keep", compressionQuality: 1, software: "SpessaSynth" }, Hu = { applySnapshot: false, bankOffset: 0, correctBankOffset: true, metadata: {}, format: "sf2", ...zu }, Ju = { ...Ku, rf64: false, software: "SpessaSynth", compressionAction: "keep", compressionQuality: 1 }, Vu = { ...Ku, software: "SpessaSynth" };
  function ju(e2, t2) {
    let s2 = new AudioBuffer({ sampleRate: t2, numberOfChannels: 2, length: e2[0].length });
    return s2.copyToChannel(e2[0], 0), s2.copyToChannel(e2[1], 1), s2;
  }
  (class extends class {
  } {
    timeOffset = 0;
    constructor(e2, t2, s2 = Du) {
      let n2 = Qu(s2, Du);
      super(e2, Fu, n2, t2);
      let i2 = new MessageChannel(), r2 = i2.port1, a2 = i2.port2;
      this.worklet.port.postMessage(null, [a2]), t2({ initialTime: this.context.currentTime, sampleRate: this.context.sampleRate, convolverMode: n2.convolverMode, processorConfig: { eventsEnabled: n2.eventsEnabled, decodedSampleBudget: n2.decodedSampleBudget } }, [r2]);
    }
    get currentTime() {
      return this.context.currentTime + this.timeOffset;
    }
    static async registerPlaybackWorklet(e2, t2 = 20) {
      if (!e2?.audioWorklet.addModule) throw Error("Audio worklet is not supported.");
      return e2.audioWorklet.addModule(function(e3) {
        let t3 = new Blob([`
const BLOCK_SIZE = 128;

const MAX_QUEUED = ${e3};

/**
 * An AudioWorkletProcessor that plays back dynamic streams of stereo audio.
 */
class PlaybackProcessor extends AudioWorkletProcessor
{
    /** 
     * @type {Float32Array[]}
     */
    data = [];
    
    /**
     * Played buffers, returned to the worker with the next request to be reused.
     * @type {Float32Array[]}
     */
    free = [];
    
    updateRequested = false;
    
    alive = true;
    
    /**
     * @type {MessagePort}
     */
    sentPort;
    
    constructor()
    {
        super();
        
        /**
         * @param e {MessageEvent}
         */
        this.port.onmessage = (e) =>
        {
            if (e.ports.length)
            {
                const sentPort = e.ports[0];
                this.sentPort = sentPort;
                sentPort.onmessage = (e) =>
                {
                    if (e.data === null)
                    {
                        // the worker synthesizer is dead
                        this.alive = false;
                        return;
                    }
                    this.data.push(e.data);
                    this.updateRequested = false;
                    // if we need more, request immediately
                    if (this.data.length < MAX_QUEUED)
                    {
                        this.requestData();
                    }
                };
                
            }
        };
    }
    
    /**
     * Requests a new chunk from the worker, returning a played buffer if there is one.
     */
    requestData()
    {
        const buffer = this.free.pop();
        if (buffer)
        {
            this.sentPort.postMessage(buffer, [buffer.buffer]);
        }
        else
        {
            this.sentPort.postMessage(null);
        }
    }
    
    // noinspection JSUnusedGlobalSymbols
    /**
     * @param _inputs {[Float32Array, Float32Array][]}
     * @param outputs {[Float32Array, Float32Array][]}
     * @returns {boolean}
     */
    process(_inputs, outputs)
    {
        const data = this.data.shift();
        if (!data)
        {
            return this.alive;
        }

        const stereoPairs = Math.floor(data.length / (BLOCK_SIZE * 2));
        const channels = Math.min(outputs.length, stereoPairs);

        // copy without subarray() to avoid allocating on the audio thread
        let offset = 0;
        for (let i = 0; i < channels; i++)
        {
            const left = outputs[i][0];
            const right = outputs[i][1];
            for (let j = 0; j < BLOCK_SIZE; j++)
            {
                left[j] = data[offset + j];
                right[j] = data[offset + BLOCK_SIZE + j];
            }
            offset += BLOCK_SIZE * 2;
        }
        this.free.push(data);
        
        // if it has already been requested, we need to wait
        if (!this.updateRequested)
        {
            this.requestData();
            this.updateRequested = true;
        }
        
        // keep it online
        return this.alive;
    }
}
registerProcessor("${Fu}", PlaybackProcessor);
    `], { type: "application/javascript" });
        return URL.createObjectURL(t3);
      }(t2));
    }
    handleWorkerMessage(e2) {
      if (e2.length > 0) this.timeOffset = e2[0].currentTime - this.context.currentTime;
      this.handleMessages(e2);
    }
    async writeDLS(e2 = Vu) {
      return this.writeFile("writeDLS", Qu(e2, Vu));
    }
    async writeSFe(e2 = Ju) {
      return this.writeFile("writeSFe", Qu(e2, Ju));
    }
    async writeSF2(e2 = zu) {
      return this.writeFile("writeSF2", Qu(e2, zu));
    }
    async writeRMIDI(e2 = Hu) {
      return (await this.writeFile("writeRMIDI", Qu(e2, Hu))).binary;
    }
    async renderAudio(e2, t2 = null) {
      let s2 = { ...Qu(t2, null), separateChannels: false };
      return (await this.renderAudioInternal(e2, s2)).output;
    }
    async renderAudioSplit(e2, t2 = null) {
      let s2 = { ...Qu(t2, null), separateChannels: true };
      return this.renderAudioInternal(e2, s2);
    }
    async writeFile(e2, t2) {
      let { progressFunction: s2, ...n2 } = t2;
      return this.withProgress("workerSynthWriteFile", (e3) => {
        s2?.(e3);
      }, async () => {
        let t3 = this.awaitCoreResponse("workerSynthWriteFile");
        return this.post({ type: e2, data: n2, channelNumber: -1 }), await t3;
      });
    }
    async renderAudioInternal(e2, t2) {
      return this.withProgress("renderAudio", (e3) => {
        t2.progressCallback?.(e3, 0);
      }, async () => {
        let s2 = this.awaitCoreResponse("renderAudio"), n2 = { ...t2, progressCallback: void 0 };
        this.post({ type: "renderAudio", data: { sampleRate: e2, options: n2 }, channelNumber: -1 });
        let i2 = await s2, r2 = i2.convolver, a2 = i2.visual.map((t3) => ju(t3, e2)), o2 = ju(i2.output, e2);
        if (r2 && t2.enableEffects && this.convolverNode?.buffer) !function(e3, t3) {
          let s3 = Math.min(e3.numberOfChannels, t3.numberOfChannels);
          for (let n3 = 0; n3 < s3; n3++) {
            let s4 = e3.getChannelData(n3), i3 = t3.getChannelData(n3);
            for (let e4 = 0; e4 < s4.length; e4++) s4[e4] += i3[e4];
          }
        }(o2, await this.renderConvolverBuffer(r2, e2));
        return { visual: a2, output: o2 };
      });
    }
    async renderConvolverBuffer(e2, t2) {
      let s2 = ju(e2, t2), n2 = new OfflineAudioContext({ numberOfChannels: 2, length: e2[0].length, sampleRate: t2 }), i2 = n2.createBufferSource();
      i2.buffer = s2;
      let r2 = n2.createConvolver(), a2 = this.convolverNode.buffer;
      if (a2.sampleRate !== t2) a2 = await async function(e3, t3) {
        if (e3.sampleRate === t3) return e3;
        let s3 = Math.ceil(e3.duration * t3), n3 = new OfflineAudioContext(e3.numberOfChannels, s3, t3), i3 = n3.createBufferSource();
        return i3.buffer = e3, i3.connect(n3.destination), i3.start(0), await n3.startRendering();
      }(a2, t2);
      return r2.buffer = a2, i2.connect(r2), r2.connect(n2.destination), i2.start(0), n2.startRendering();
    }
  });
  function Yu(e2, t2) {
    let s2 = this.getBank(e2);
    if (!t2 && !e2.trim) return s2;
    let n2 = (void 0).copyFrom(s2);
    if (e2.trim) {
      let t3 = this.sequencers[e2.sequencerID]?.midiData;
      if (!t3) throw Error("Sound bank MIDI trimming is enabled but no MIDI is loaded!");
      n2.trim(t3.getUsedProgramsAndKeys(n2));
    }
    return n2;
  }
  async function Wu(e2, t2, s2) {
    if (t2 === "keep") return;
    let n2 = this.compressionFunction;
    if (t2 === "compress" && !n2) {
      let e3 = Error(`Compression enabled but no compression function has been provided to WorkerSynthesizerCore.`);
      this.post({ type: "soundBankError", data: e3, currentTime: this.synthesizer.currentTime });
      throw e3;
    }
    for (let [i2, r2] of e2.samples.entries()) {
      try {
        if (t2 === "decompress") {
          if (wu.isCompressed(r2.getRawData())) r2.setAudioData(r2.getAudioData(), r2.sampleRate);
        } else if (n2 && !wu.isCompressed(r2.getRawData()) && r2.sampleRate > 0) r2.setRawData(await n2(r2.getAudioData().slice(), r2.sampleRate, s2), r2.sampleLength);
      } catch (e3) {
        vu.warn(`Failed to ${t2} sample ${r2.name}: ${e3}`);
      }
      this.postProgress("workerSynthWriteFile", (i2 + 1) / e2.samples.length);
    }
  }
  async function $u(e2) {
    let t2 = e2.compressionAction === "compress", s2 = Yu.call(this, e2, t2);
    if (t2) await Wu.call(this, s2, "compress", e2.compressionQuality);
    let n2 = t2 || e2.compressionAction === "keep" && s2.samples.some((e3) => wu.isCompressed(e3.getRawData())), i2 = { ...e2, progressFunction: (e3) => (this.postProgress("workerSynthWriteFile", e3), Promise.resolve()) };
    return { binary: n2 ? s2.writeSF3(i2) : s2.writeSF2(i2), bank: s2, extension: n2 ? ".sf3" : ".sf2" };
  }
  function Zu(e2) {
    let t2 = Yu.call(this, e2, false);
    return { binary: t2.writeDLS({ ...e2, progressFunction: (e3) => (this.postProgress("workerSynthWriteFile", e3), Promise.resolve()) }), bank: t2 };
  }
  async function Xu(e2) {
    let t2 = Yu.call(this, e2, e2.compressionAction !== "keep");
    await Wu.call(this, t2, e2.compressionAction, e2.compressionQuality);
    return { binary: t2.writeSFe({ ...e2, progressFunction: (e3) => (this.postProgress("workerSynthWriteFile", e3), Promise.resolve()) }), bank: t2 };
  }
  async function ep(e2) {
    let t2 = this.sequencers[e2.sequencerID]?.midiData;
    if (!t2) throw Error("No MIDI is loaded!");
    let s2;
    switch (e2.format) {
      case "sf2":
        s2 = await $u.call(this, e2);
        break;
      case "dls":
        s2 = Zu.call(this, e2);
        break;
      case "sfe":
        try {
          s2 = await Xu.call(this, { ...e2, rf64: false });
        } catch (e3) {
          throw e3.message.includes("4 GB") ? Error("The sound bank is over 4 GB, which an RMIDI file can't store. Write it as a separate SFe file with RF64 instead.", { cause: e3 }) : e3;
        }
    }
    let { binary: n2, bank: i2 } = s2, r2 = Iu.copyFrom(t2);
    if (e2.applySnapshot) r2.applySnapshot(this.synthesizer.getSnapshot());
    return r2.writeRMIDI(n2, { soundBank: i2, ...e2 });
  }
  let tp = 128;
  (class extends class {
  } {
    workletMessagePort;
    compressionFunction;
    audioLoopRunning = false;
    renderData = new Float32Array(4608);
    renderViews = function(e2) {
      let t2 = 0, s2 = () => {
        let s3 = e2.subarray(t2, t2 + tp);
        return t2 += tp, s3;
      }, n2 = s2(), i2 = s2(), r2 = s2(), a2 = s2(), o2 = Array();
      for (let e3 = 0; e3 < 16; e3++) o2.push([s2(), s2()]);
      return { outL: n2, outR: i2, convolverL: r2, convolverR: a2, visual: o2 };
    }(this.renderData);
    freeBuffers = Array();
    constructor(e2, t2, s2, n2) {
      super(e2, s2), this.workletMessagePort = t2, this.workletMessagePort.onmessage = (e3) => {
        if (e3.data instanceof Float32Array) this.freeBuffers.push(e3.data);
        this.process();
      }, this.compressionFunction = n2, this.synthesizer.ready.then(() => {
        this.postReady("sf3Decoder", null), this.startAudioLoop();
      });
    }
    handleMessage(e2) {
      if (this.destroyed) return;
      switch (e2.type) {
        case "renderAudio": {
          let { sampleRate: t2, options: s2 } = e2.data;
          this.runOffline("renderAudio", () => {
            let e3 = Uu.call(this, t2, s2), n2 = Array.from(e3.output, (e4) => e4.buffer);
            for (let t3 of e3.visual) n2.push(...t3.map((e4) => e4.buffer));
            if (e3.convolver) for (let t3 of e3.convolver) n2.push(t3.buffer);
            this.postReady("renderAudio", e3, n2);
          });
          break;
        }
        case "writeRMIDI": {
          let t2 = e2.data;
          this.runOffline("workerSynthWriteFile", async () => {
            let e3 = await ep.call(this, t2);
            this.postReady("workerSynthWriteFile", { binary: e3, fileName: "" }, [e3]);
          });
          break;
        }
        case "writeSF2": {
          let t2 = e2.data;
          this.runOffline("workerSynthWriteFile", async () => {
            let e3 = await $u.call(this, t2);
            this.postReady("workerSynthWriteFile", { binary: e3.binary, fileName: e3.bank.soundBankInfo.name + e3.extension }, [e3.binary]);
          });
          break;
        }
        case "writeDLS": {
          let t2 = e2.data;
          this.runOffline("workerSynthWriteFile", () => {
            let e3 = Zu.call(this, t2);
            this.postReady("workerSynthWriteFile", { binary: e3.binary, fileName: e3.bank.soundBankInfo.name + ".dls" }, [e3.binary]);
          });
          break;
        }
        case "writeSFe": {
          let t2 = e2.data;
          this.runOffline("workerSynthWriteFile", async () => {
            let e3 = await Xu.call(this, t2);
            this.postReady("workerSynthWriteFile", { binary: e3.binary, fileName: e3.bank.soundBankInfo.name + ".sf4" }, [e3.binary]);
          });
          break;
        }
        default:
          super.handleMessage(e2);
      }
    }
    getBank(e2) {
      let t2 = this.sequencers[e2.sequencerID]?.midiData?.embeddedSoundBank, s2 = t2 && e2.writeEmbeddedSoundBank ? ku.fromArrayBuffer(t2) : this.synthesizer.soundBankManager.soundBankList.find((t3) => t3.id === e2.bankID)?.soundBank;
      if (!s2) {
        let t3 = Error(`${e2.bankID} does not exist in the sound bank list!`);
        this.post({ type: "soundBankError", data: t3, currentTime: this.synthesizer.currentTime });
        throw t3;
      }
      return s2;
    }
    async runOffline(e2, t2) {
      this.stopAudioLoop();
      try {
        await t2();
      } catch (t3) {
        vu.warn(t3), this.postError(e2, t3);
      } finally {
        this.startAudioLoop();
      }
    }
    stopAudioLoop() {
      this.synthesizer.stopAll(true);
      for (let [e2, t2] of this.sequencers.entries()) if (!t2.paused) t2.pause(), this.post({ type: "sequencerReturn", data: { type: "paused", data: t2.currentTime, id: e2 }, currentTime: this.synthesizer.currentTime });
      this.audioLoopRunning = false;
    }
    startAudioLoop() {
      if (this.destroyed) return;
      this.audioLoopRunning = true, this.process();
    }
    destroy() {
      this.workletMessagePort.postMessage(null), this.stopAudioLoop(), super.destroy();
    }
    process() {
      if (!this.audioLoopRunning) return;
      this.startBlock(), this.renderData.fill(0);
      let { outL: e2, outR: t2, convolverL: s2, convolverR: n2, visual: i2 } = this.renderViews;
      this.synthesizer.process(e2, t2, void 0, void 0, i2), this.reverbCapture?.moveCapturedData(s2, n2, 0, tp);
      let r2 = this.freeBuffers.pop() ?? new Float32Array(this.renderData.length);
      r2.set(this.renderData), this.workletMessagePort.postMessage(r2, [r2.buffer]), this.finishBlock();
    }
  });
  var sp = class extends Ru {
    constructor(e2, t2 = Du) {
      super(e2, "spessasynth-worklet-processor", Qu(t2, Du));
    }
    async startOfflineRender(e2) {
      if (e2.snapshot?.convolverImpulseResponse) {
        if (!this.convolverNode) throw Error("Snapshot has impulse response provided but convolverMode is disabled!");
        this.convolverNode.buffer = e2.snapshot.convolverImpulseResponse;
      }
      let t2 = { ...e2, snapshot: this.stripConvolverFromSnapshot(e2.snapshot) }, s2 = this.awaitCoreResponse("startOfflineRender");
      this.post({ type: "startOfflineRender", data: t2, channelNumber: -1 }, e2.soundBankList.map((e3) => e3.soundBankBuffer)), await s2;
    }
    getMergedOutput() {
      let e2 = this.context.createChannelMerger(32);
      for (let t2 = 0; t2 < 16; t2++) {
        let s2 = this.context.createChannelSplitter(2), n2 = t2 + 2;
        this.worklet.connect(s2, n2), s2.connect(e2, 0, t2 * 2), s2.connect(e2, 1, t2 * 2 + 1);
      }
      return e2;
    }
    stripConvolverFromSnapshot(e2) {
      if (!e2) return;
      let t2 = { ...e2 };
      return delete t2.convolverImpulseResponse, t2;
    }
  }, np = s(233);
  let ip = 1, rp = 1, ap = /* @__PURE__ */ new Set(), op = /* @__PURE__ */ new WeakMap();
  function lp(e2, t2) {
    ip = e2, rp = t2;
    for (let s2 of cp) {
      let n2 = op.get(s2);
      if (n2) n2.music.gain.value = e2, n2.fx.gain.value = t2;
    }
    (0, np.D6)(e2);
  }
  let cp = /* @__PURE__ */ new Set(), up = /* @__PURE__ */ new Set(), pp = () => {
    for (let e2 of up) if (e2.state !== "running" && e2.state !== "closed") e2.resume().catch(() => {
    });
  };
  for (let e2 of ["pointerdown", "touchend", "keydown"]) document.addEventListener(e2, pp, { capture: true, passive: true });
  let dp = 0.5, hp = 0.5, gp = 1, Ap;
  function mp() {
    Ap?.then((e2) => {
      if (e2) e2.midiGain.gain.value = dp * gp, e2.pcmGain.gain.value = hp * gp;
    });
  }
  function fp(e2) {
    dp = e2, mp();
  }
  function yp(e2) {
    hp = e2, mp();
  }
  class bp {
    worker = new Worker(new URL(s.p + s.u(845), s.b), { type: void 0 });
    ctx;
    audioReady = Promise.resolve().then(() => this.disposed ? null : (this.ctx = new AudioContext(), up.add(this.ctx), async function(e2) {
      let t2 = e2.createGain();
      t2.gain.value = dp, t2.connect(e2.destination);
      let s2 = e2.createGain();
      s2.gain.value = hp, s2.connect(e2.destination);
      let n2 = null;
      try {
        await e2.audioWorklet.addModule("spessasynth_processor.min.js"), n2 = new sp(e2);
        let s3 = await fetch("1mgm.sf2.b64.txt").then((e3) => e3.text()), i2 = Uint8Array.from(atob(s3.trim()), (e3) => e3.charCodeAt(0)).buffer;
        await n2.soundBankManager.addSoundBank(i2, "main"), await n2.isReady, n2.connect(t2);
      } catch (e3) {
        console.warn("MIDI output is unavailable:", e3);
      }
      return { synth: n2, ctx: e2, clockAudioTime: e2.currentTime, clockPerformanceTime: performance.timeOrigin + performance.now(), midiGain: t2, pcmGain: s2, pcmSources: /* @__PURE__ */ new Map() };
    }(this.ctx))).catch((e2) => (console.warn("AudioPlayer init failed, audio will be silent:", e2), null));
    commands = Promise.resolve();
    disposed = false;
    constructor() {
      Ap = this.audioReady, gp = 1, this.worker.onmessage = (e2) => {
        this.audioReady.then((t2) => {
          if (!t2 || this.disposed) return;
          let s2 = e2.data, n2 = Math.max(t2.ctx.currentTime, t2.clockAudioTime + (s2.deadline - t2.clockPerformanceTime) / 1e3);
          if (s2.type === "event") {
            if (s2.event[1] === "midi") {
              let e4 = s2.event[2], i4 = ((e5) => ap.has(e5) ? ip : rp)(s2.handle);
              if (i4 <= 0 && e4.length >= 3 && (e4[0] & 240) == 144 && e4[2] > 0) return;
              if (i4 !== 1 && e4.length >= 3 && (e4[0] & 240) == 144 && e4[2] > 0) (e4 = Uint8Array.from(e4))[2] = i4 <= 0 ? 0 : Math.max(1, Math.round(e4[2] * i4));
              t2.synth?.sendMessage(e4, 0, { time: n2 });
              return;
            }
            let [, , e3, i3, r2] = s2.event;
            if (e3 === 0 || i3 === 0) return;
            let a2 = Math.floor(r2.length / e3), o2 = t2.ctx.createBuffer(e3, a2, i3);
            for (let t3 = 0; t3 < e3; t3++) {
              let s3 = o2.getChannelData(t3);
              for (let n3 = 0; n3 < a2; n3++) s3[n3] = r2[n3 * e3 + t3] / 32768;
            }
            let l2 = t2.ctx.createBufferSource();
            l2.buffer = o2;
            let c2 = op.get(t2.ctx);
            if (!c2) (c2 = { music: t2.ctx.createGain(), fx: t2.ctx.createGain() }).music.gain.value = ip, c2.fx.gain.value = rp, c2.music.connect(t2.pcmGain), c2.fx.connect(t2.pcmGain), op.set(t2.ctx, c2), cp.add(t2.ctx);
            l2.connect(ap.has(s2.handle) ? c2.music : c2.fx);
            let u2 = t2.pcmSources.get(s2.handle) ?? /* @__PURE__ */ new Set();
            u2.add(l2), t2.pcmSources.set(s2.handle, u2), l2.onended = () => {
              u2.delete(l2);
              if (u2.size === 0) t2.pcmSources.delete(s2.handle);
            }, l2.start(n2);
            return;
          }
          let i2 = s2.immediate && n2 > t2.ctx.currentTime ? [t2.ctx.currentTime, n2] : [n2];
          for (let time of i2) {
            for (let [e3, n3] of s2.notes) t2.synth?.sendMessage([128 | e3, n3, 0], 0, { time });
            for (let e3 of s2.channels) t2.synth?.sendMessage([176 | e3, 64, 0], 0, { time }), t2.synth?.sendMessage([176 | e3, 120, 0], 0, { time }), t2.synth?.sendMessage([176 | e3, 123, 0], 0, { time });
          }
          if (s2.immediate) for (let e3 of t2.pcmSources.get(s2.handle) ?? []) e3.stop(t2.ctx.currentTime);
        });
      };
    }
    play(e2, t2, s2, n2, i2 = 0) {
      n2 ? ap.add(e2) : ap.delete(e2);
      let r2 = s2.map((e3) => e3[1] === "midi" ? e3[2].buffer : e3[4].buffer);
      this.commands = this.commands.then(async () => {
        let a2 = await this.audioReady;
        if (!this.disposed) {
          if (a2?.ctx.state === "suspended") await a2.ctx.resume(), a2.clockAudioTime = a2.ctx.currentTime, a2.clockPerformanceTime = performance.timeOrigin + performance.now();
          if (this.disposed || a2 && (0, np.pj)(a2.ctx, a2.midiGain, e2, n2, i2)) return;
          this.worker.postMessage({ type: "play", handle: e2, duration: t2, events: s2, repeat: n2 }, r2);
        }
      }).catch((e3) => console.warn("Failed to start audio playback:", e3));
    }
    setVolume(e2) {
      gp = e2 / 100, mp();
    }
    stop(e2) {
      this.commands = this.commands.then(async () => {
        await this.audioReady;
        if (!this.disposed && !(0, np.Hl)(e2)) this.worker.postMessage({ type: "stop", handle: e2 });
      }).catch((e3) => console.warn("Failed to stop audio playback:", e3));
    }
    dispose() {
      this.disposed = true, this.worker.terminate();
      if (Ap === this.audioReady) Ap = void 0;
      this.ctx?.close().catch((e2) => console.warn("Failed to close audio context:", e2)), this.audioReady.then((e2) => e2?.synth?.destroy());
    }
  }
}, 760(e, t, s) {
  var n = s(233), i = s(906);
  let r = { keypad: true, smooth: false, layout: "fit", height: 100, music: 100, effect: 100, speed: 1, perf: false, turbo: [], turboRate: 1, turboOn: false }, a = [["OK", "OK"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"], ["*", "*"], ["0", "0"], ["#", "#"], ["SOFT1", "L"], ["SOFT2", "R"]], o = [180, 120, 80], l = ["\uB290\uB9AC\uAC8C", "\uBCF4\uD1B5", "\uBE60\uB974\uAC8C"], c = { ...r }, u = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4], p = { fit: "\uB9DE\uCDA4", top: "\uC704\uCABD", stretch: "\uAF49 \uCC44\uC6C0" }, d = "", h = (e2) => "mm:" + e2, g = (e2) => {
    try {
      return { ...r, ...JSON.parse(localStorage.getItem(h(e2)) ?? "{}") };
    } catch {
      return { ...r };
    }
  }, A = (e2) => {
    try {
      localStorage.setItem(h(d), JSON.stringify(e2));
    } catch {
    }
  }, m = () => {
  }, f = Promise.all([s.e(515), s.e(760)]).then(() => s(515)).then((e2) => {
    m = (t2) => {
      try {
        e2.set_game_speed(t2);
      } catch {
      }
    };
  }).catch(() => {
  }), y = (e2) => {
    let t2 = document.getElementById("player-view");
    t2.classList.toggle("mm-nokeypad", !e2.keypad), t2.classList.toggle("mm-smooth", e2.smooth), t2.classList.toggle("mm-top-align", e2.layout === "top"), t2.classList.toggle("mm-stretch", e2.layout === "stretch"), t2.style.setProperty("--mm-k", String(Math.max(0.6, Math.min(1.6, e2.height / 100)))), c = e2;
    let s2 = document.getElementById("turbo-toggle");
    if (s2) s2.classList.toggle("on", e2.turboOn), s2.setAttribute("aria-pressed", String(e2.turboOn)), s2.title = e2.turboOn ? "\uD130\uBCF4 \uCF1C\uC9D0" : "\uD130\uBCF4 \uAEBC\uC9D0";
    (0, i.Kk)(e2.music / 100, e2.effect / 100), f.then(() => m(e2.speed));
  }, b, v = (e2) => a.find(([t2]) => t2 === e2)?.[1] ?? e2, I = false, C = (e2, t2 = 22) => {
    let s2 = document.createElement("i");
    return s2.innerHTML = `<svg viewBox="0 0 24 24" width="${t2}" height="${t2}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e2}</svg>`, s2;
  }, k = { keypad: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h.01M11 9h.01M15 9h.01M7 12h.01M11 12h.01M15 12h.01M8 15.5h8"/>', quality: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17" /><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/>', layout: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>', perf: '<path d="M4 15a8 8 0 1 1 16 0"/><path d="M12 15l4-5"/><circle cx="12" cy="15" r="1.2" fill="currentColor"/>', cheat: '<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.8-4.8M8.5 11h5M11 8.5v5"/>', save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>' }, w = (e2, t2 = "", s2 = "") => {
    let n2 = document.createElement(e2);
    if (t2) n2.className = t2;
    if (s2) n2.textContent = s2;
    return n2;
  }, E = (e2) => {
    let t2 = g(d);
    (0, n.QH)(true);
    let s2 = w("div", "mm-menu"), i2 = w("div", "mm-sheet");
    s2.append(i2);
    let r2 = () => {
      s2.remove(), (0, n.QH)(false);
    };
    s2.addEventListener("click", (e3) => {
      if (e3.target === s2) r2();
    });
    let o2 = w("div", "mm-head"), c2 = w("div");
    c2.append(w("h2", "", d || "\uAC8C\uC784"), w("p", "mm-paused", "\uC77C\uC2DC\uC815\uC9C0\uB428 \xB7 \uB2EB\uC73C\uBA74 \uC774\uC5B4\uC11C \uC9C4\uD589\uB3FC\uC694"));
    let h2 = w("button", "mm-close");
    h2.append(C(k.close, 20)), h2.setAttribute("aria-label", "\uB2EB\uAE30"), h2.onclick = r2, o2.append(w("div", "mm-badge", "WIE"), c2, h2);
    let m2 = w("div", "mm-grid"), f2 = (e3, s3, n2, i3, r3) => {
      let a2 = w("button", "mm-tile"), o3 = () => {
        a2.replaceChildren(C(k[e3]), w("b", "", s3), w("span", "", n2())), a2.classList.toggle("on", i3());
      };
      a2.onclick = () => {
        r3(), A(t2), y(t2), o3();
      }, o3(), m2.append(a2);
    };
    f2("keypad", "\uD0A4\uD328\uB4DC", () => t2.keypad ? "\uBCF4\uC784" : "\uC228\uAE40", () => t2.keypad, () => {
      t2.keypad = !t2.keypad;
    }), f2("quality", "\uD654\uC9C8", () => t2.smooth ? "\uBD80\uB4DC\uB7FD\uAC8C" : "\uC120\uBA85\uD558\uAC8C", () => t2.smooth, () => {
      t2.smooth = !t2.smooth;
    }), f2("layout", "\uBC30\uC728\xB7\uC704\uCE58", () => p[t2.layout], () => t2.layout !== "fit", () => {
      t2.layout = t2.layout === "fit" ? "top" : t2.layout === "top" ? "stretch" : "fit";
    }), f2("perf", "\uC131\uB2A5 \uBAA8\uB4DC", () => t2.perf ? "\uCF1C\uC9D0 (\uAC00\uBCCD\uAC8C)" : "\uAEBC\uC9D0", () => t2.perf, () => {
      t2.perf = !t2.perf;
    });
    let b2 = w("button", "mm-tile");
    b2.append(C(k.cheat), w("b", "", "\uCE58\uD2B8"), w("span", "", "\uBA54\uBAA8\uB9AC \uAC80\uC0C9 \u203A")), b2.onclick = () => {
      r2(), (0, n.SH)();
    };
    let v2 = w("button", "mm-tile");
    v2.append(C(k.save), w("b", "", "\uC138\uC774\uBE0C"), w("span", "", "\uBC31\uC5C5\xB7\uBCF5\uC6D0 \u203A")), v2.onclick = () => {
      r2(), (0, n.Y2)();
    }, m2.append(b2, v2);
    let I2 = w("div", "mm-card"), E2 = w("h3", "", "\uD0A4\uD328\uB4DC \uB192\uC774");
    E2.append(w("small", "", "\uC774 \uAC8C\uC784\uC5D0\uB9CC"));
    let B2 = w("div", "mm-row"), S2 = document.createElement("input");
    S2.type = "range", S2.min = "60", S2.max = "160", S2.step = "5", S2.value = String(t2.height);
    let _2 = w("output", "", t2.height + "%");
    S2.oninput = () => {
      t2.height = S2.valueAsNumber, _2.textContent = t2.height + "%", y(t2);
    }, S2.onchange = () => A(t2), B2.append(w("label", "", "\uB192\uC774"), S2, _2), I2.append(E2, B2);
    let ee = w("div", "mm-card"), x = w("h3", "", "\uD130\uBCF4 \uD0A4 (\uAFB9 \uB204\uB974\uBA74 \uC5F0\uD0C0)");
    x.append(w("small", "", "\uC774 \uAC8C\uC784\uC5D0\uB9CC"));
    let te = w("div", "mm-seg mm-turbo-onoff"), se = w("button", t2.turboOn ? "" : "on", "\uB044\uAE30"), ne = w("button", t2.turboOn ? "on" : "", "\uCF1C\uAE30"), ie = () => {
      se.classList.toggle("on", !t2.turboOn), ne.classList.toggle("on", t2.turboOn);
    };
    se.onclick = () => {
      t2.turboOn = false, ie(), A(t2), y(t2);
    }, ne.onclick = () => {
      t2.turboOn = true;
      if (t2.turbo.length === 0) {
        t2.turbo = ["OK"];
        for (let e3 of Array.from(re.children)) e3.classList.toggle("on", e3.textContent === "OK");
      }
      ie(), A(t2), y(t2);
    }, te.append(se, ne);
    let re = w("div", "mm-chips");
    for (let [e3, s3] of a) {
      let n2 = w("button", t2.turbo.includes(e3) ? "on" : "", s3);
      n2.onclick = () => {
        t2.turbo = t2.turbo.includes(e3) ? t2.turbo.filter((t3) => t3 !== e3) : [...t2.turbo, e3], n2.classList.toggle("on", t2.turbo.includes(e3));
        if (t2.turbo.includes(e3)) t2.turboOn = true, ie();
        A(t2), y(t2);
      }, re.append(n2);
    }
    let ae = w("div", "mm-seg");
    l.forEach((e3, s3) => {
      let n2 = w("button", t2.turboRate === s3 ? "on" : "", e3);
      n2.onclick = () => {
        t2.turboRate = s3;
        for (let e4 of Array.from(ae.children)) e4.classList.toggle("on", e4 === n2);
        A(t2), y(t2);
      }, ae.append(n2);
    }), ee.append(x, te, w("p", "mm-note", "\uC5F0\uD0C0\uD560 \uD0A4"), re, ae, w("p", "mm-note", "\uCF1C\uC838 \uC788\uC73C\uBA74 \uACE0\uB978 \uD0A4\uB97C \uAFB9 \uB204\uB97C \uB54C \uC790\uB3D9\uC73C\uB85C \uC5F0\uD0C0\uD574\uC694. \uAC8C\uC784 \uC911\uC5D4 \uD654\uBA74 \uC704 T \uBC84\uD2BC\uC73C\uB85C \uBC14\uB85C \uCF1C\uACE0 \uB04C \uC218 \uC788\uC5B4\uC694(\uC8FC\uD669\uC0C9 = \uCF1C\uC9D0). \uC774\uB3D9\uCC98\uB7FC \uACC4\uC18D \uB20C\uB7EC\uC57C \uD558\uB294 \uD0A4\uB294 \uACE0\uB974\uC9C0 \uB9C8\uC138\uC694."));
    let Q = w("div", "mm-card"), oe = w("h3", "", "\uBC30\uACBD\uC74C \xB7 \uD6A8\uACFC\uC74C");
    oe.append(w("small", "", "\uC774 \uAC8C\uC784\uC5D0\uB9CC")), Q.append(oe);
    let le = (e3, s3, n2) => {
      let i3 = w("div", "mm-row"), r3 = document.createElement("input");
      r3.type = "range", r3.min = "0", r3.max = "100", r3.step = "5", r3.value = String(s3());
      let a2 = w("output", "", s3() + "%");
      r3.oninput = () => {
        n2(r3.valueAsNumber), a2.textContent = r3.value + "%", y(t2);
      }, r3.onchange = () => A(t2), i3.append(w("label", "", e3), r3, a2), Q.append(i3);
    };
    le("\uBC30\uACBD\uC74C", () => t2.music, (e3) => {
      t2.music = e3;
    }), le("\uD6A8\uACFC\uC74C", () => t2.effect, (e3) => {
      t2.effect = e3;
    });
    let ce = w("div", "mm-seg"), D = (e3, t3) => {
      let s3 = w("button", (0, n.yj)() === t3 ? "on" : "", e3);
      return s3.onclick = () => {
        (0, n.MB)(t3);
        for (let e4 of Array.from(ce.children)) e4.classList.toggle("on", e4 === s3);
      }, s3;
    };
    ce.append(D("\uC6D0\uB798 \uBC30\uACBD\uC74C", false), D("MP3 \uBC30\uACBD\uC74C", true)), Q.append(ce, w("p", "mm-note", (0, n.yv)() ? "MP3 \uBC30\uACBD\uC74C: \uAC8C\uC784 zip\uC758 mp3bgm \uD3F4\uB354 \uACE1\uC73C\uB85C \uBC14\uAFD4 \uD2C0\uC5B4\uC694." : "\uC774 \uAC8C\uC784 zip\uC5D0\uB294 mp3bgm \uD3F4\uB354\uAC00 \uC5C6\uC5B4\uC11C \uC6D0\uB798 \uBC30\uACBD\uC74C\uB9CC \uB098\uC640\uC694."));
    let M = w("div", "mm-card"), L = w("div", "mm-speed"), ue = w("div");
    ue.append(w("b", "", "\uAC8C\uC784 \uC18D\uB3C4"), w("p", "mm-note", "\uC774 \uAC8C\uC784\uC5D0\uB9CC \xB7 \uC18C\uB9AC\uB294 \uC6D0\uB798 \uC18D\uB3C4"));
    let pe = w("button", "", "\u2212"), de = w("button", "", "+"), he = w("strong", "", t2.speed + "x"), ge = (e3) => {
      let s3 = Math.max(0, Math.min(u.length - 1, u.indexOf(t2.speed) + e3));
      t2.speed = u[s3] ?? 1, he.textContent = t2.speed + "x", A(t2), y(t2);
    };
    pe.onclick = () => ge(-1), de.onclick = () => ge(1), L.append(ue, pe, he, de), M.append(L);
    let T = w("div", "mm-actions"), R = w("button", "mm-quit", "\uAC8C\uC784 \uB05D\uB0B4\uAE30");
    R.onclick = () => {
      r2(), e2();
    };
    let Ae = w("button", "mm-resume", "\uAC8C\uC784\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30");
    Ae.onclick = r2, T.append(R, Ae), i2.append(o2, m2, I2, ee, Q, M, T), document.body.append(s2);
  }, B = () => {
  };
  (0, n.T1)(() => [{ label: "\uAC8C\uC784 \uBA54\uB274 (\uD1B1\uB2C8)", action: () => E(B) }, { label: "\uC138\uC774\uBE0C \uBC31\uC5C5 / \uBCF5\uC6D0", action: n.Y2 }]);
  let S = (e2) => e2 instanceof Element && !!e2.closest("#player-view"), _ = 0;
  document.addEventListener("touchend", (e2) => {
    let t2 = Date.now();
    if (t2 - _ < 350 && S(e2.target) && !(e2.target instanceof Element && e2.target.closest(".mm-menu, .cdlg, dialog"))) e2.preventDefault();
    _ = t2;
  }, { passive: false }), document.addEventListener("dblclick", (e2) => {
    if (S(e2.target)) e2.preventDefault();
  }, { passive: false });
  for (let e2 of ["gesturestart", "gesturechange"]) document.addEventListener(e2, (e3) => {
    if (S(e3.target)) e3.preventDefault();
  }, { passive: false });
  s.d(t, ["AI", 0, () => o[c.turboRate] ?? 120, "Fd", 0, (e2) => c.turboOn && c.turbo.includes(e2), "_K", 0, E, "c9", 0, (e2) => {
    B = e2;
  }, "dM", 0, () => c.perf, "gq", 0, () => {
    f.then(() => m(1)), (0, i.Kk)(1, 1);
  }, "pk", 0, (e2) => {
    d = e2;
    let t2 = document.getElementById("turbo-toggle");
    if (t2 && !I) I = true, t2.addEventListener("click", (e3) => {
      e3.preventDefault();
      (() => {
        if (!d) return;
        let e4 = g(d);
        e4.turboOn = !e4.turboOn;
        if (e4.turboOn && e4.turbo.length === 0) e4.turbo = ["OK"];
        A(e4), y(e4);
        ((e5) => {
          let t3 = document.getElementById("player-view");
          if (!t3) return;
          let s2 = document.getElementById("mm-toast");
          if (!s2) (s2 = document.createElement("div")).id = "mm-toast", t3.append(s2);
          s2.textContent = e5, s2.classList.add("show"), clearTimeout(b), b = setTimeout(() => s2.classList.remove("show"), 1400);
        })(e4.turboOn ? "\uD130\uBCF4 \uCF2C \xB7 " + e4.turbo.map(v).join(" ") : "\uD130\uBCF4 \uB054");
      })();
    });
    y(g(e2));
  }]);
}, 755(e, t, s) {
  s.d(t, { Gf: () => n, Wf: () => i, Z7: () => r });
  let n;
  function i(e2) {
    return e2 instanceof WebAssembly.RuntimeError || e2 instanceof RangeError || e2 instanceof Error && e2.name === "InternalError" && e2.message === "too much recursion";
  }
  function r(e2) {
    (n = Error(e2)).name = "RustPanic";
  }
}, 269(e, t, s) {
  s.d(t, ["AKX", 0, "user_agent.original", "D5", 0, "sentry.origin", "D5E", 0, "culture.timezone", "HMV", 0, "http.request.header", "SXT", 0, "sentry.segment.name.source", "Wg5", 0, "culture.calendar", "aVR", 0, "url.full", "cbr", 0, "sentry.profile_id", "kHP", 0, "sentry.op", "lab", 0, "sentry.is_localhost", "ltx", 0, "sentry.exclusive_time", "sJ1", 0, "culture.locale", "wKV", 0, "gen_ai.conversation.id"]);
}, 181(e, t, s) {
  s.d(t, { $i: () => M, $t: () => ss, A: () => j, At: () => Qs, B: () => Os, Bi: () => Ae, Bn: () => Ct, Bt: () => gs, Ca: () => d, Ct: () => Bs, Da: () => r, Dt: () => _s, Ea: () => a, Ei: () => we, Et: () => ws, Fi: () => T, Ft: () => ys, Gi: () => oe, Hr: () => pt, I: () => Us, Ji: () => ae, Kr: () => ut, L: () => Gs, Lr: () => J, Lt: () => fs, Mi: () => N, Mt: () => Es, Ni: () => O, Nt: () => vs, O: () => rn, Oa: () => i, Oi: () => Ie, Ot: () => ks, Pt: () => bs, Qi: () => ce, R: () => qs, Ri: () => fe, Rn: () => Bt, Rr: () => lt, Rt: () => ms, Sa: () => f, Si: () => q, St: () => Cs, Tn: () => Mt, Tt: () => V, Vi: () => R, Vn: () => Et, Vr: () => ct, Wi: () => Q, Wt: () => ds, Yi: () => ue, Yt: () => os, Zi: () => L, _i: () => Me, _t: () => Ms, ai: () => Ue, an: () => $t, ba: () => u, bt: () => Ds, cn: () => Zt, di: () => Le, ea: () => D, f: () => ln, fa: () => x, fi: () => K, g: () => nn, ga: () => w, gt: () => Ls, ha: () => E, j: () => Ws, k: () => $s, ki: () => Be, kt: () => xs, l: () => en, la: () => _, li: () => Ge, ln: () => jt, ma: () => v, mi: () => U, na: () => he, ni: () => Ke, nn: () => Xt, pi: () => Re, qi: () => ie, ra: () => le, rn: () => ts, si: () => H, sn: () => es, u: () => Xs, ua: () => ee, un: () => Jt, v: () => sn, va: () => I, wa: () => c, wt: () => Is, x: () => tn, xa: () => h, xi: () => xe, yi: () => _e, z: () => Fs, zi: () => ge, zt: () => As });
  var n = s(269);
  let i = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__, r = globalThis, a = "11.28.0";
  function o() {
    return l(r), r;
  }
  function l(e2) {
    let t2 = e2.__SENTRY__ = e2.__SENTRY__ || {};
    return t2.version = t2.version || "11.28.0", t2[a] = t2["11.28.0"] || {};
  }
  function c(e2, t2, s2 = r) {
    let n2 = s2.__SENTRY__ = s2.__SENTRY__ || {}, i2 = n2[a] = n2["11.28.0"] || {};
    return i2[e2] || (i2[e2] = t2());
  }
  let u = ["debug", "info", "warn", "error", "log", "assert", "trace"], p = "Sentry Logger ", d = {};
  function h(e2) {
    if (!("console" in r)) return e2();
    let t2 = r.console, s2 = {}, n2 = Object.keys(d);
    n2.forEach((e3) => {
      let n3 = d[e3];
      s2[e3] = t2[e3], t2[e3] = n3;
    });
    try {
      return e2();
    } finally {
      n2.forEach((e3) => {
        t2[e3] = s2[e3];
      });
    }
  }
  function g() {
    return m().enabled;
  }
  function A(e2, ...t2) {
    if (i && g()) h(() => {
      r.console[e2](`${p}[${e2}]:`, ...t2);
    });
  }
  function m() {
    return i ? c("loggerSettings", () => ({ enabled: false })) : { enabled: false };
  }
  let f = { enable: function() {
    m().enabled = true;
  }, disable: function() {
    m().enabled = false;
  }, isEnabled: g, log: function(...e2) {
    A("log", ...e2);
  }, warn: function(...e2) {
    A("warn", ...e2);
  }, error: function(...e2) {
    A("error", ...e2);
  } }, y = /\(error: (.*)\)/, b = /captureMessage|captureException/;
  function v(...e2) {
    let t2 = e2.sort((e3, t3) => e3[0] - t3[0]).map((e3) => e3[1]);
    return (e3, s2 = 0, n2 = 0) => {
      let i2 = [], r2 = e3.split("\n");
      for (let e4 = s2; e4 < r2.length; e4++) {
        let s3 = r2[e4];
        if (s3.length > 1024) s3 = s3.slice(0, 1024);
        let a2 = y.test(s3) ? s3.replace(y, "$1") : s3;
        if (!a2.includes("Error: ")) {
          for (let e5 of t2) {
            let t3 = e5(a2);
            if (t3) {
              i2.push(t3);
              break;
            }
          }
          if (i2.length >= 50 + n2) break;
        }
      }
      return function(e4) {
        if (!e4.length) return [];
        let t3 = Array.from(e4);
        if (/sentryWrapped/.test(C(t3).function || "")) t3.pop();
        t3.reverse();
        if (b.test(C(t3).function || "")) t3.pop(), b.test(C(t3).function || "") && t3.pop();
        return t3.slice(0, 50).map((e5) => ({ ...e5, filename: e5.filename || C(t3).filename, function: e5.function || "?" }));
      }(i2.slice(n2));
    };
  }
  function I(e2) {
    return Array.isArray(e2) ? v(...e2) : e2;
  }
  function C(e2) {
    return e2[e2.length - 1] || {};
  }
  let k = "<anonymous>";
  function w(e2) {
    try {
      return !e2 || "function" != typeof e2 ? k : e2.name || k;
    } catch {
      return k;
    }
  }
  function E(e2) {
    let t2 = e2.exception;
    if (t2) {
      let e3 = [];
      try {
        return t2.values.forEach((t3) => {
          if (t3.stacktrace.frames) e3.push(...t3.stacktrace.frames);
        }), e3;
      } catch {
      }
    }
  }
  let B = {}, S = {};
  function _(e2, t2) {
    B[e2] = B[e2] || [], B[e2].push(t2);
    return () => {
      let s2 = B[e2];
      if (s2) {
        let e3 = s2.indexOf(t2);
        if (e3 !== -1) s2.splice(e3, 1);
      }
    };
  }
  function ee(e2, t2) {
    if (!S[e2]) {
      S[e2] = true;
      try {
        t2();
      } catch (t3) {
        i && f.error(`Error while instrumenting ${e2}`, t3);
      }
    }
  }
  function x(e2, t2) {
    let s2 = e2 && B[e2];
    if (s2) for (let n2 of s2) try {
      n2(t2);
    } catch (t3) {
      i && f.error(`Error while triggering instrumentation handler.
Type: ${e2}
Name: ${w(n2)}
Error:`, t3);
    }
  }
  let ne = Object.prototype.toString;
  function ie(e2) {
    switch (ne.call(e2)) {
      case "[object Error]":
      case "[object Exception]":
      case "[object DOMException]":
      case "[object WebAssembly.Exception]":
        return true;
      default:
        return de(e2, Error);
    }
  }
  function re(e2, t2) {
    return ne.call(e2) === `[object ${t2}]`;
  }
  function ae(e2) {
    return re(e2, "ErrorEvent");
  }
  function Q(e2) {
    return re(e2, "DOMError");
  }
  function oe(e2) {
    return re(e2, "DOMException");
  }
  function le(e2) {
    return re(e2, "String");
  }
  function ce(e2) {
    return "object" == typeof e2 && !!e2 && "__sentry_template_string__" in e2 && "__sentry_template_values__" in e2;
  }
  function D(e2) {
    return e2 === null || ce(e2) || "object" != typeof e2 && "function" != typeof e2;
  }
  function M(e2) {
    return re(e2, "Object");
  }
  function L(e2) {
    return "object" == typeof e2 && !!e2;
  }
  function ue(e2) {
    return typeof Event < "u" && de(e2, Event);
  }
  function pe(e2) {
    return Boolean(e2?.then && "function" == typeof e2.then);
  }
  function de(e2, t2) {
    try {
      return e2 instanceof t2;
    } catch {
      return false;
    }
  }
  function he(e2) {
    return typeof Request < "u" && de(e2, Request);
  }
  function ge(e2, t2, s2) {
    if (!(t2 in e2)) return;
    let n2 = e2[t2];
    if ("function" != typeof n2) return;
    let r2 = s2(n2);
    if ("function" == typeof r2) R(r2, n2);
    try {
      e2[t2] = r2;
    } catch {
      i && f.log(`Failed to replace method "${String(t2)}" in object`, e2);
    }
  }
  function T(e2, t2, s2) {
    try {
      Object.defineProperty(e2, t2, { value: s2, writable: true, configurable: true });
    } catch {
      i && f.log(`Failed to add non-enumerable property "${String(t2)}" to object`, e2);
    }
  }
  function R(e2, t2) {
    try {
      e2.prototype = t2.prototype = t2.prototype || {}, T(e2, "__sentry_original__", t2);
    } catch {
    }
  }
  function Ae(e2) {
    return e2.__sentry_original__;
  }
  function me(e2) {
    if (ie(e2)) return { message: e2.message, name: e2.name, stack: e2.stack, ...X(e2) };
    if (ue(e2)) {
      let { type, target, currentTarget, detail: t2 } = e2;
      return { type, target, currentTarget, ...t2 ? { detail: t2 } : {}, ...X(e2) };
    }
    return e2;
  }
  function X(e2) {
    return L(e2) ? Object.fromEntries(Object.entries(e2)) : {};
  }
  function fe(e2) {
    let t2 = Object.keys(me(e2));
    return t2.sort(), t2[0] ? t2.join(", ") : "[object has no keys]";
  }
  let P;
  function ye(e2) {
    if (P !== void 0) return P ? P(e2) : e2();
    let t2 = Symbol.for("__SENTRY_SAFE_RANDOM_ID_WRAPPER__"), s2 = r;
    return t2 in s2 && "function" == typeof s2[t2] ? (P = s2[t2])(e2) : (P = null, e2());
  }
  function O() {
    return ye(() => Math.random());
  }
  function N() {
    return ye(() => Date.now());
  }
  let be = Symbol.for("sentry.skipNormalization"), F = Symbol.for("sentry.overrideNormalizationDepth"), ve;
  function Ie(e2) {
    ve = e2;
  }
  function Ce(e2, t2 = 100, s2 = 1 / 0) {
    try {
      return Ee("", e2, t2, s2);
    } catch (e3) {
      return { ERROR: `**non-serializable** (${ke(e3)})` };
    }
  }
  function ke(e2) {
    try {
      return String(e2);
    } catch {
      return "unknown error";
    }
  }
  function we(e2, t2 = 3, s2 = 102400) {
    let n2 = Ce(e2, t2);
    return ~-encodeURI(JSON.stringify(n2)).split(/%..|./).length > s2 ? we(e2, t2 - 1, s2) : n2;
  }
  function Ee(e2, t2, s2 = 1 / 0, n2 = 1 / 0, i2 = /* @__PURE__ */ function() {
    let e3 = /* @__PURE__ */ new WeakSet();
    return [function(t3) {
      return e3.has(t3) ? true : (e3.add(t3), false);
    }, function(t3) {
      e3.delete(t3);
    }];
  }()) {
    let [r2, a2] = i2;
    if (t2 == null || ["boolean", "string"].includes(typeof t2) || "number" == typeof t2 && Number.isFinite(t2)) return t2;
    let o2 = Be(e2, t2);
    if (!o2.startsWith("[object ")) return o2;
    if (Boolean(t2[be])) return t2;
    let l2 = function(e3) {
      let t3 = e3[F];
      if ("number" == typeof t3) return t3;
    }(t2), c2 = l2 !== void 0 ? l2 : s2;
    if (c2 === 0) return o2.replace("object ", "");
    if (r2(t2)) return "[Circular ~]";
    if (t2 && "function" == typeof t2.toJSON) try {
      return Ee("", t2.toJSON(), c2 - 1, n2, i2);
    } catch {
    }
    let u2 = Array.isArray(t2) ? [] : {}, p2 = 0, d2 = me(t2);
    for (let e3 in d2) if (Object.prototype.hasOwnProperty.call(d2, e3)) {
      if (p2 >= n2) {
        u2[e3] = "[MaxProperties ~]";
        break;
      }
      u2[e3] = Ee(e3, d2[e3], c2 - 1, n2, i2), p2++;
    }
    return a2(t2), u2;
  }
  function Be(e2, t2) {
    try {
      if (ve) {
        let e3 = ve(t2);
        if (e3) return e3;
      }
      return s.g !== void 0 && t2 === s.g ? "[Global]" : "number" == typeof t2 && !Number.isFinite(t2) ? `[${t2}]` : "function" == typeof t2 ? `[Function: ${w(t2)}]` : "symbol" == typeof t2 ? `[${String(t2)}]` : "bigint" == typeof t2 ? `[BigInt: ${String(t2)}]` : `[object ${function(e3) {
        let t3 = Object.getPrototypeOf(e3);
        return t3?.constructor ? t3.constructor.name : "null prototype";
      }(t2)}]`;
    } catch (e3) {
      return `**non-serializable** (${ke(e3)})`;
    }
  }
  function q(e2, t2 = "[unserializable]") {
    if ("string" == typeof e2) return e2;
    try {
      return JSON.stringify(e2);
    } catch {
      return "function" == typeof t2 ? t2(e2) : t2;
    }
  }
  function Se(e2, t2 = 0) {
    return "string" != typeof e2 || t2 === 0 ? e2 : e2.length <= t2 ? e2 : `${e2.slice(0, t2)}...`;
  }
  function _e(e2, t2) {
    if (!Array.isArray(e2)) return "";
    let s2 = [];
    for (let t3 = 0; t3 < e2.length; t3++) {
      let n2 = e2[t3];
      D(n2) ? s2.push(String(n2)) : n2 instanceof Error ? s2.push(n2.message ? `${n2.name}: ${n2.message}` : n2.name) : s2.push(Be(0, n2));
    }
    return s2.join(t2);
  }
  function Qe(e2, t2, s2 = false) {
    return !le(e2) ? false : re(t2, "RegExp") ? t2.test(e2) : le(t2) ? s2 ? e2 === t2 : e2.includes(t2) : "function" == typeof t2 && t2(e2);
  }
  function xe(e2, t2 = [], s2 = false) {
    for (let n2 of t2) if (Qe(e2, n2, s2)) return true;
    return false;
  }
  let De;
  function Me(e2 = ((e3) => e3.crypto || e3.msCrypto)(r)) {
    try {
      if (e2?.randomUUID) return ye(() => e2.randomUUID()).replace(/-/g, "");
    } catch {
    }
    if (!De) De = "10000000100040008000100000000000";
    return De.replace(/[018]/g, (e3) => (e3 ^ (O() * 16 & 15) >> e3 / 4).toString(16));
  }
  function G(e2) {
    return e2.exception?.values?.[0];
  }
  function U(e2) {
    let { message: t2, event_id: s2 } = e2;
    if (t2) return t2;
    let n2 = G(e2);
    return n2 ? n2.type && n2.value ? `${n2.type}: ${n2.value}` : n2.type || n2.value || s2 || "<unknown>" : s2 || "<unknown>";
  }
  function K(e2, t2, s2) {
    let n2 = e2.exception = e2.exception || {}, i2 = n2.values = n2.values || [], r2 = i2[0] = i2[0] || {};
    if (!r2.value) r2.value = t2 || "";
    if (!r2.type) r2.type = s2 || "Error";
  }
  function Le(e2, t2) {
    let s2 = G(e2);
    s2 && Te(s2, t2);
  }
  function Te(e2, t2) {
    let s2 = e2.mechanism;
    e2.mechanism = { type: "generic", handled: true, ...s2, ...t2 };
    if (t2 && "data" in t2) e2.mechanism.data = { ...s2?.data, ...t2.data };
  }
  function Re(e2) {
    if (function(e3) {
      try {
        return e3.__sentry_captured__;
      } catch {
      }
    }(e2)) return true;
    try {
      T(e2, "__sentry_captured__", true);
    } catch {
    }
    return false;
  }
  let Pe = 1e3, z = 1e3, Oe = 100;
  function H() {
    return N() / Pe;
  }
  let Ne = [], Fe;
  function Ge() {
    return (Fe ?? (Fe = function() {
      let { performance: e2 } = r;
      if (!e2?.now || !e2.timeOrigin) {
        if (e2?.now) Ne = [{ from: 0, origin: N() - ye(() => e2.now()) }];
        return H;
      }
      let t2 = e2.timeOrigin;
      Ne = [{ from: 0, origin: t2 }];
      let s2 = true, n2 = 0;
      return () => ye(() => {
        let i2 = e2.now(), r2 = Date.now();
        if (Math.abs(t2 + i2 - r2) > z) {
          t2 = r2 - i2;
          if (s2) Ne = [{ from: 0, origin: t2 }];
          else Ne.push({ from: n2, origin: t2 }), Ne.length > Oe && Ne.splice(1, 1);
        }
        s2 = false, n2 = i2;
        return (t2 + i2) / Pe;
      });
    }()))();
  }
  function Ue(e2, t2 = {}) {
    if (t2.user) {
      if (!e2.ipAddress && t2.user.ip_address) e2.ipAddress = t2.user.ip_address;
      if (!e2.did && !t2.did) e2.did = t2.user.id || t2.user.email || t2.user.username;
    }
    e2.timestamp = t2.timestamp || Ge();
    if (t2.abnormal_mechanism) e2.abnormal_mechanism = t2.abnormal_mechanism;
    if (t2.ignoreDuration) e2.ignoreDuration = t2.ignoreDuration;
    if (t2.sid) e2.sid = t2.sid.length === 32 ? t2.sid : Me();
    if (t2.init !== void 0) e2.init = t2.init;
    if (!e2.did && t2.did) e2.did = `${t2.did}`;
    if ("number" == typeof t2.started) e2.started = t2.started;
    if (e2.ignoreDuration) e2.duration = void 0;
    else if ("number" == typeof t2.duration) e2.duration = t2.duration;
    else {
      let t3 = e2.timestamp - e2.started;
      e2.duration = t3 >= 0 ? t3 : 0;
    }
    if (t2.release) e2.release = t2.release;
    if (t2.environment) e2.environment = t2.environment;
    if (!e2.ipAddress && t2.ipAddress) e2.ipAddress = t2.ipAddress;
    if (!e2.userAgent && t2.userAgent) e2.userAgent = t2.userAgent;
    if ("number" == typeof t2.errors) e2.errors = t2.errors;
    if (t2.status) e2.status = t2.status;
  }
  function Ke(e2, t2, s2 = 2) {
    if (!t2 || "object" != typeof t2 || s2 <= 0) return t2;
    if (e2 && Object.keys(t2).length === 0) return e2;
    let n2 = { ...e2 };
    for (let e3 in t2) if (Object.prototype.hasOwnProperty.call(t2, e3)) n2[e3] = Ke(n2[e3], t2[e3], s2 - 1);
    return n2;
  }
  function ze() {
    return Me();
  }
  function He() {
    return Me().substring(16);
  }
  var Je = class e2 {
    constructor() {
      this._notifyingListeners = false, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._attributes = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, T(this, "refs", {}), this._propagationContext = { traceId: ze(), sampleRand: O() };
    }
    clone() {
      let t2 = new e2();
      t2._breadcrumbs = [...this._breadcrumbs], t2._tags = { ...this._tags }, t2._attributes = { ...this._attributes }, t2._extra = { ...this._extra }, t2._contexts = { ...this._contexts };
      if (this._contexts.flags) t2._contexts.flags = { values: [...this._contexts.flags.values] };
      return t2._user = this._user, t2._level = this._level, t2._session = this._session, t2._transactionName = this._transactionName, t2._fingerprint = this._fingerprint, t2._eventProcessors = [...this._eventProcessors], t2._attachments = [...this._attachments], t2._sdkProcessingMetadata = { ...this._sdkProcessingMetadata }, t2._propagationContext = { ...this._propagationContext }, t2._client = this._client, t2._lastEventId = this._lastEventId, t2._conversationId = this._conversationId, t2.refs = { ...this.refs }, t2;
    }
    setClient(e3) {
      this._client = e3;
    }
    setLastEventId(e3) {
      this._lastEventId = e3;
    }
    getClient() {
      return this._client;
    }
    lastEventId() {
      return this._lastEventId;
    }
    addScopeListener(e3) {
      this._scopeListeners.push(e3);
    }
    addEventProcessor(e3) {
      return this._eventProcessors.push(e3), this;
    }
    setUser(e3) {
      this._user = e3 || { email: void 0, id: void 0, ip_address: void 0, username: void 0 };
      if (this._session) Ue(this._session, { user: e3 });
      return this._notifyScopeListeners(), this;
    }
    getUser() {
      return this._user;
    }
    setConversationId(e3) {
      return this._conversationId = e3 || void 0, this._notifyScopeListeners(), this;
    }
    setTags(e3) {
      return this._tags = { ...this._tags, ...e3 }, this._notifyScopeListeners(), this;
    }
    setTag(e3, t2) {
      return this.setTags({ [e3]: t2 });
    }
    setAttributes(e3) {
      return this._attributes = { ...this._attributes, ...e3 }, this._notifyScopeListeners(), this;
    }
    setAttribute(e3, t2) {
      return this.setAttributes({ [e3]: t2 });
    }
    removeAttribute(e3) {
      if (e3 in this._attributes) delete this._attributes[e3], this._notifyScopeListeners();
      return this;
    }
    setExtras(e3) {
      return this._extra = { ...this._extra, ...e3 }, this._notifyScopeListeners(), this;
    }
    setExtra(e3, t2) {
      return this._extra = { ...this._extra, [e3]: t2 }, this._notifyScopeListeners(), this;
    }
    setFingerprint(e3) {
      return this._fingerprint = e3, this._notifyScopeListeners(), this;
    }
    setLevel(e3) {
      return this._level = e3, this._notifyScopeListeners(), this;
    }
    setTransactionName(e3) {
      return this._transactionName = e3, this._notifyScopeListeners(), this;
    }
    setContext(e3, t2) {
      return t2 === null ? delete this._contexts[e3] : this._contexts[e3] = t2, this._notifyScopeListeners(), this;
    }
    setSession(e3) {
      return e3 ? this._session = e3 : delete this._session, this._notifyScopeListeners(), this;
    }
    getSession() {
      return this._session;
    }
    update(t2) {
      if (!t2) return this;
      let s2 = "function" == typeof t2 ? t2(this) : t2, { tags: n2, attributes: i2, extra: r2, user: a2, contexts: o2, level: l2, fingerprint: c2 = [], propagationContext: u2, conversationId: p2 } = (s2 instanceof e2 ? s2.getScopeData() : M(s2) ? t2 : void 0) || {};
      this._tags = { ...this._tags, ...n2 }, this._attributes = { ...this._attributes, ...i2 }, this._extra = { ...this._extra, ...r2 }, this._contexts = { ...this._contexts, ...o2 };
      if (a2 && Object.keys(a2).length) this._user = a2;
      if (l2) this._level = l2;
      if (c2.length) this._fingerprint = c2;
      if (u2) this._propagationContext = u2;
      if (p2) this._conversationId = p2;
      return this;
    }
    addBreadcrumb(e3, t2) {
      let s2 = "number" == typeof t2 ? t2 : 100;
      if (s2 <= 0) return this;
      let n2 = { timestamp: H(), ...e3, message: e3.message && Se(e3.message, 2048) };
      this._breadcrumbs.push(n2);
      if (this._breadcrumbs.length > s2) this._breadcrumbs = this._breadcrumbs.slice(-s2);
      return this._notifyScopeListeners(), this;
    }
    getLastBreadcrumb() {
      return this._breadcrumbs[this._breadcrumbs.length - 1];
    }
    clearBreadcrumbs() {
      return this._breadcrumbs = [], this._notifyScopeListeners(), this;
    }
    addAttachment(e3) {
      return this._attachments.push(e3), this;
    }
    clearAttachments() {
      return this._attachments = [], this;
    }
    getScopeData() {
      return { breadcrumbs: this._breadcrumbs, attachments: this._attachments, contexts: this._contexts, tags: this._tags, attributes: this._attributes, extra: this._extra, user: this._user, level: this._level, fingerprint: this._fingerprint || [], eventProcessors: this._eventProcessors, propagationContext: this._propagationContext, sdkProcessingMetadata: this._sdkProcessingMetadata, transactionName: this._transactionName, conversationId: this._conversationId };
    }
    setSDKProcessingMetadata(e3) {
      return this._sdkProcessingMetadata = Ke(this._sdkProcessingMetadata, e3, 2), this;
    }
    setPropagationContext(e3) {
      return this._propagationContext = e3, this;
    }
    getPropagationContext() {
      return this._propagationContext;
    }
    captureException(e3, t2) {
      let s2 = t2?.event_id || Me();
      if (!this._client) return i && f.warn("No client configured on scope - will not capture exception!"), s2;
      let n2 = Error("Sentry syntheticException");
      return this._client.captureException(e3, { originalException: e3, syntheticException: n2, ...t2, event_id: s2 }, this), s2;
    }
    captureMessage(e3, t2, s2) {
      let n2 = s2?.event_id || Me();
      if (!this._client) return i && f.warn("No client configured on scope - will not capture message!"), n2;
      let r2 = s2?.syntheticException ?? Error(e3);
      return this._client.captureMessage(e3, t2, { originalException: e3, syntheticException: r2, ...s2, event_id: n2 }, this), n2;
    }
    captureEvent(e3, t2) {
      let s2 = e3.event_id || t2?.event_id || Me();
      return !this._client ? (i && f.warn("No client configured on scope - will not capture event!"), s2) : (this._client.captureEvent(e3, { ...t2, event_id: s2 }, this), s2);
    }
    _notifyScopeListeners() {
      if (!this._notifyingListeners) this._notifyingListeners = true, this._scopeListeners.forEach((e3) => {
        e3(this);
      }), this._notifyingListeners = false;
    }
  };
  let Ve = "__SENTRY_SUPPRESS_TRACING__", je = (e2) => e2 instanceof Promise && !e2[Ye], Ye = Symbol("chained PromiseLike"), We = (e2, t2, s2) => {
    let n2 = e2.then((e3) => (t2(e3), e3), (e3) => {
      s2(e3);
      throw e3;
    });
    return je(n2) && je(e2) ? n2 : $e(e2, n2);
  }, $e = (e2, t2) => {
    if (!t2) return e2;
    let s2 = false;
    for (let n2 in e2) {
      if (n2 in t2) continue;
      s2 = true;
      let i2 = e2[n2];
      "function" == typeof i2 ? Object.defineProperty(t2, n2, { value: (...t3) => i2.apply(e2, t3), enumerable: true, configurable: true, writable: true }) : t2[n2] = i2;
    }
    if (s2) Object.assign(t2, { [Ye]: true });
    return t2;
  };
  var Ze = class {
    constructor(e2, t2) {
      let s2;
      s2 = e2 ? e2 : new Je();
      let n2;
      n2 = t2 ? t2 : new Je(), this._stack = [{ scope: s2 }], this._isolationScope = n2;
    }
    withScope(e2) {
      let t2 = this._pushScope(), s2;
      try {
        s2 = e2(t2);
      } catch (e3) {
        this._popScope();
        throw e3;
      }
      return pe(s2) ? We(s2, () => this._popScope(), () => this._popScope()) : (this._popScope(), s2);
    }
    getClient() {
      return this.getStackTop().client;
    }
    getScope() {
      return this.getStackTop().scope;
    }
    getIsolationScope() {
      return this._isolationScope;
    }
    getStackTop() {
      return this._stack[this._stack.length - 1];
    }
    _pushScope() {
      let e2 = this.getScope().clone();
      return this._stack.push({ client: this.getClient(), scope: e2 }), e2;
    }
    _popScope() {
      return this._stack.length <= 1 ? false : !!this._stack.pop();
    }
  };
  function Xe() {
    let e2 = l(o());
    return e2.stack = e2.stack || new Ze(c("defaultCurrentScope", () => new Je()), c("defaultIsolationScope", () => new Je()));
  }
  function et(e2) {
    return Xe().withScope(e2);
  }
  function tt(e2, t2) {
    let s2 = Xe();
    return s2.withScope(() => (s2.getStackTop().scope = e2, t2(e2)));
  }
  function st(e2) {
    return Xe().withScope(() => e2(Xe().getIsolationScope()));
  }
  function nt(e2) {
    return et((t2) => {
      t2.setSDKProcessingMetadata({ [Ve]: true });
      let s2 = e2();
      return t2.setSDKProcessingMetadata({ [Ve]: void 0 }), s2;
    });
  }
  function it(e2) {
    let t2 = l(e2);
    return t2.acs || { suppressTracing: nt, withIsolationScope: st, withScope: et, withSetScope: tt, withSetIsolationScope: (e3, t3) => st(t3), getCurrentScope: () => Xe().getScope(), getIsolationScope: () => Xe().getIsolationScope() };
  }
  function rt(e2, t2) {
    let { value: s2, unit: n2 } = "object" == typeof e2 && !!e2 && !Array.isArray(e2) && Object.keys(e2).includes("value") ? e2 : { value: e2, unit: void 0 }, i2 = function(e3) {
      if (Array.isArray(e3)) return { value: e3, type: "array" };
      let t3 = "string" == typeof e3 ? "string" : "boolean" == typeof e3 ? "boolean" : "number" == typeof e3 && !Number.isNaN(e3) ? Number.isInteger(e3) ? "integer" : "double" : null;
      if (t3) return { value: e3, type: t3 };
    }(s2), r2 = n2 && "string" == typeof n2 ? { unit: n2 } : {};
    if (i2) return { ...i2, ...r2 };
    if (!t2 || t2 === "skip-undefined" && s2 === void 0) return;
    let a2 = "";
    try {
      a2 = JSON.stringify(s2) ?? "";
    } catch {
    }
    return { value: a2, type: "string", ...r2 };
  }
  function at(e2, t2 = false) {
    let s2 = {};
    for (let [n2, i2] of Object.entries(e2 ?? {})) {
      let e3 = rt(i2, t2);
      if (e3) s2[n2] = e3;
    }
    return s2;
  }
  function ot() {
    return l(o()).externalPropagationContextProvider?.();
  }
  function lt() {
    return it(o()).getCurrentScope();
  }
  function ct() {
    return it(o()).getIsolationScope();
  }
  function ut(...e2) {
    let t2 = it(o());
    if (e2.length === 2) {
      let [s2, n2] = e2;
      return s2 ? t2.withSetScope(s2, n2) : t2.withScope(n2);
    }
    return t2.withScope(e2[0]);
  }
  function J() {
    return lt().getClient();
  }
  function pt(e2) {
    let t2 = ot();
    if (t2) return { trace_id: t2.traceId, span_id: t2.spanId };
    let { traceId: s2, parentSpanId: n2, propagationSpanId: i2 } = e2.getPropagationContext(), r2 = { trace_id: s2, span_id: i2 || He() };
    if (n2) r2.parent_span_id = n2;
    return r2;
  }
  let dt = ["ok", "deadline_exceeded", "unauthenticated", "permission_denied", "not_found", "resource_exhausted", "invalid_argument", "unimplemented", "unavailable", "internal_error", "unknown_error", "cancelled", "already_exists", "failed_precondition", "aborted", "out_of_range", "data_loss"];
  function ht(e2) {
    if (e2) {
      if ("object" == typeof e2 && "deref" in e2 && "function" == typeof e2.deref) try {
        return e2.deref();
      } catch {
        return;
      }
      return e2;
    }
  }
  let gt = "_sentryScope", At = "_sentryIsolationScope";
  Symbol.for("sentry.tracerProviderSpan");
  function mt(e2) {
    return { scope: e2[gt], isolationScope: ht(e2[At]) };
  }
  function ft(e2) {
    let t2 = yt(e2);
    if (!t2) return;
    let s2 = Object.entries(t2).reduce((e3, [t3, s3]) => {
      if (t3.startsWith("sentry-")) e3[t3.slice(7)] = s3;
      return e3;
    }, {});
    if (Object.keys(s2).length > 0) return s2;
  }
  function yt(e2) {
    if (!e2 || !le(e2) && !Array.isArray(e2)) return;
    return Array.isArray(e2) ? e2.reduce((e3, t2) => {
      let s2 = bt(t2);
      return Object.entries(s2).forEach(([t3, s3]) => {
        e3[t3] = s3;
      }), e3;
    }, {}) : bt(e2);
  }
  function bt(e2) {
    return e2.split(",").map((e3) => {
      let t2 = e3.indexOf("=");
      return t2 === -1 ? [] : [e3.slice(0, t2), e3.slice(t2 + 1)].map((e4) => {
        try {
          return decodeURIComponent(e4.trim());
        } catch {
        }
      });
    }).reduce((e3, [t2, s2]) => {
      if (t2 && s2) e3[t2] = s2;
      return e3;
    }, {});
  }
  let vt = /^o(\d+)\./, It = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)((?:\[[:.%\w]+\]|[\w.-]+))(?::(\d+))?\/(.+)/;
  function Ct(e2, t2 = false) {
    let { host: s2, path: n2, pass: i2, port: r2, projectId: a2, protocol: o2, publicKey: l2 } = e2;
    return `${o2}://${l2}${t2 && i2 ? `:${i2}` : ""}@${s2}${r2 ? `:${r2}` : ""}/${n2 && `${n2}/`}${a2}`;
  }
  function kt(e2) {
    return { protocol: e2.protocol, publicKey: e2.publicKey || "", pass: e2.pass || "", host: e2.host, port: e2.port || "", path: e2.path || "", projectId: e2.projectId };
  }
  function wt(e2) {
    let t2 = e2.getOptions(), { host: s2 } = e2.getDsn() || {}, n2;
    if (t2.orgId) n2 = String(t2.orgId);
    else if (s2) n2 = function(e3) {
      return e3.match(vt)?.[1];
    }(s2);
    return n2;
  }
  function Et(e2) {
    let t2 = "string" == typeof e2 ? function(e3) {
      let t3 = It.exec(e3);
      if (!t3) {
        h(() => {
          console.error(`Invalid Sentry Dsn: ${e3}`);
        });
        return;
      }
      let [s2, n2, i2 = "", r2 = "", a2 = "", o2 = ""] = t3.slice(1), l2 = "", c2 = o2, u2 = c2.split("/");
      if (u2.length > 1) l2 = u2.slice(0, -1).join("/"), c2 = u2.pop();
      if (c2) {
        let e4 = c2.match(/^\d+/);
        if (e4) c2 = e4[0];
      }
      return kt({ host: r2, pass: i2, path: l2, projectId: c2, port: a2, protocol: s2, publicKey: n2 });
    }(e2) : kt(e2);
    if (!(!t2 || !function(e3) {
      if (!i) return true;
      let { port: t3, projectId: s2, protocol: n2 } = e3;
      return ["protocol", "publicKey", "host", "projectId"].find((t4) => e3[t4] ? false : (f.error(`Invalid Sentry Dsn: ${t4} missing`), true)) ? false : !s2.match(/^\d+$/) ? (f.error(`Invalid Sentry Dsn: Invalid projectId ${s2}`), false) : !/* @__PURE__ */ function(e4) {
        return e4 === "http" || e4 === "https";
      }(n2) ? (f.error(`Invalid Sentry Dsn: Invalid protocol ${n2}`), false) : t3 && isNaN(parseInt(t3, 10)) ? (f.error(`Invalid Sentry Dsn: Invalid port ${t3}`), false) : true;
    }(t2))) return t2;
  }
  function Bt(e2) {
    if ("boolean" == typeof e2) return Number(e2);
    let t2 = "string" == typeof e2 ? parseFloat(e2) : e2;
    if (!("number" != typeof t2 || isNaN(t2) || t2 < 0 || t2 > 1)) return t2;
  }
  let St = "span";
  function _t(e2) {
    let { spanId: t2, traceId: s2, isRemote: n2 } = e2.spanContext(), i2 = n2 ? t2 : Mt(e2).parent_span_id, r2 = mt(e2).scope;
    return { parent_span_id: i2, span_id: n2 ? r2?.getPropagationContext().propagationSpanId || He() : t2, trace_id: s2 };
  }
  function Qt(e2) {
    if (e2 && e2.length > 0) return e2.map(({ context: { spanId: e3, traceId: t2, traceFlags: s2, ...n2 }, attributes }) => ({ span_id: e3, trace_id: t2, sampled: s2 === 1, attributes, ...n2 }));
  }
  function xt(e2) {
    return "number" == typeof e2 ? Dt(e2) : Array.isArray(e2) ? e2[0] + e2[1] / 1e9 : e2 instanceof Date ? Dt(e2.getTime()) : Ge();
  }
  function Dt(e2) {
    return e2 > 9999999999 ? e2 / 1e3 : e2;
  }
  function Mt(e2) {
    if (Pt(e2)) return e2.getStaticSpanJSON();
    let { spanId: t2, traceId: s2 } = e2.spanContext();
    if (Rt(e2)) {
      let { attributes: i2, startTime: r2, name: a2, endTime: o2, status: l2, links: c2 } = e2;
      return { span_id: t2, trace_id: s2, data: i2, description: a2, parent_span_id: Lt(e2), start_timestamp: xt(r2), timestamp: xt(o2) || void 0, status: Nt(l2), op: i2[n.kHP], origin: i2[n.D5], links: Qt(c2) };
    }
    return { span_id: t2, trace_id: s2, start_timestamp: 0, status: "ok", data: {} };
  }
  function Lt(e2) {
    return "parentSpanId" in e2 ? e2.parentSpanId : "parentSpanContext" in e2 ? e2.parentSpanContext?.spanId : void 0;
  }
  function Tt(e2) {
    return { ...e2, end_timestamp: e2.end_timestamp ?? e2.start_timestamp, attributes: at(e2.attributes), links: e2.links?.map((e3) => ({ ...e3, attributes: at(e3.attributes) })) };
  }
  function Rt(e2) {
    return !!e2.attributes && !!e2.startTime && !!e2.name && !!e2.endTime && !!e2.status;
  }
  function Pt(e2) {
    return "function" == typeof e2.getSpanJSON;
  }
  function Ot(e2) {
    let { traceFlags: t2 } = e2.spanContext();
    return t2 === 1;
  }
  function Nt(e2) {
    return !e2 || e2.code === 0 ? "ok" : e2.code === 1 ? "ok" : e2.message && function(e3) {
      return e3 !== "ok" && dt.includes(e3);
    }(e2.message) ? e2.message : "internal_error";
  }
  let Ft = "_sentryRootSpan", qt = Gt;
  function Gt(e2) {
    return e2[Ft] || e2;
  }
  function Ut(e2) {
    let t2 = it(o());
    return t2.getActiveSpan ? t2.getActiveSpan(e2) : ht((e2 || lt()).refs[St]);
  }
  function zt(e2) {
    if ("boolean" == typeof __SENTRY_TRACING__ && !__SENTRY_TRACING__) return false;
    let t2 = e2 || J()?.getOptions();
    return !!t2 && (t2.tracesSampleRate != null || !!t2.tracesSampler);
  }
  function Ht(e2) {
    f.log(`Ignoring span ${e2.op} - ${e2.description} because it matches \`ignoreSpans\`.`);
  }
  function Jt(e2, t2) {
    if (!t2?.length) return false;
    for (let s2 of t2) {
      if (Yt(s2)) {
        if (e2.description && Qe(e2.description, s2)) return i && Ht(e2), true;
        continue;
      }
      let t3 = !!s2.attributes && Object.keys(s2.attributes).length > 0;
      if (!s2.name && !s2.op && !t3) continue;
      let n2 = !s2.name || e2.description && Qe(e2.description, s2.name), r2 = !s2.op || e2.op && Qe(e2.op, s2.op), a2 = !s2.attributes || Object.entries(s2.attributes).every(([t4, s3]) => Vt(e2.attributes?.[t4], s3));
      if (n2 && r2 && a2) return i && Ht(e2), true;
    }
    return false;
  }
  function Vt(e2, t2) {
    return "string" == typeof e2 && ("string" == typeof t2 || t2 instanceof RegExp) ? Qe(e2, t2) : Array.isArray(e2) && Array.isArray(t2) ? e2.length === t2.length && e2.every((e3, s2) => e3 === t2[s2]) : e2 === t2;
  }
  function jt(e2, t2) {
    let s2 = t2.parent_span_id, n2 = t2.span_id;
    if (s2) {
      for (let t3 of e2) if (t3.parent_span_id === n2) t3.parent_span_id = s2;
    }
  }
  function Yt(e2) {
    return "string" == typeof e2 || e2 instanceof RegExp;
  }
  let Wt = [];
  function $t(e2) {
    let t2 = e2.defaultIntegrations || [], s2 = e2.integrations;
    t2.forEach((e3) => {
      e3.isDefaultInstance = true;
    });
    let n2;
    if (Array.isArray(s2)) n2 = [...t2, ...s2];
    else if ("function" == typeof s2) {
      let e3 = s2(t2);
      n2 = Array.isArray(e3) ? e3 : [e3];
    } else n2 = t2;
    return function(e3) {
      let t3 = {};
      return e3.forEach((e4) => {
        let { name: s3 } = e4, n3 = t3[s3];
        n3 && !n3.isDefaultInstance && e4.isDefaultInstance || (t3[s3] = e4);
      }), Object.values(t3);
    }(n2);
  }
  function Zt(e2, t2) {
    let s2 = {};
    return t2.forEach((t3) => {
      if (t3?.beforeSetup) t3.beforeSetup(e2);
    }), t2.forEach((t3) => {
      if (t3) es(e2, t3, s2);
    }), s2;
  }
  function Xt(e2, t2) {
    for (let s2 of t2) if (s2?.afterAllSetup) s2.afterAllSetup(e2);
  }
  function es(e2, t2, s2) {
    if (s2[t2.name]) {
      i && f.log(`Integration skipped because it was already installed: ${t2.name}`);
      return;
    }
    s2[t2.name] = t2;
    if (!Wt.includes(t2.name) && "function" == typeof t2.setupOnce) t2.setupOnce(), Wt.push(t2.name);
    if (t2.setup && "function" == typeof t2.setup) t2.setup(e2);
    if ("function" == typeof t2.preprocessEvent) {
      let s3 = t2.preprocessEvent.bind(t2);
      e2.on("preprocessEvent", (t3, n2) => s3(t3, n2, e2));
    }
    if ("function" == typeof t2.processEvent) {
      let s3 = t2.processEvent.bind(t2), n2 = Object.assign((t3, n3) => s3(t3, n3, e2), { id: t2.name });
      e2.addEventProcessor(n2);
    }
    ["processSpan", "processSegmentSpan"].forEach((s3) => {
      let n2 = t2[s3];
      if ("function" == typeof n2) e2.on(s3, (s4) => n2.call(t2, s4, e2));
    }), i && f.log(`Integration installed: ${t2.name}`);
  }
  function ts(e2, t2) {
    return (...s2) => {
      let n2 = M(s2[0]) ? { ...s2[0] } : s2[0], i2 = e2(...s2);
      return i2._options = n2, i2._libraryOptions = t2?.libraryOptions, i2;
    };
  }
  let ss = "production", ns = Symbol.for("sentry.nonRecordingSpan");
  function is(e2) {
    return !!e2 && e2[ns] === true;
  }
  let rs = "_frozenDsc";
  function as(e2, t2) {
    let s2 = t2.getOptions(), { publicKey: n2 } = t2.getDsn() || {}, i2 = { environment: s2.environment || "production", release: s2.release, public_key: n2, trace_id: e2, org_id: wt(t2) };
    return t2.emit("createDsc", i2), i2;
  }
  function os(e2, t2) {
    if (ot()) return;
    let s2 = t2.getPropagationContext();
    return s2.dsc || as(s2.traceId, e2);
  }
  function ls(e2) {
    let t2 = J();
    if (!t2) return {};
    let s2 = qt(e2), i2 = Mt(s2), r2 = i2.data, a2 = s2.spanContext().traceState, o2 = a2?.get("sentry.sample_rate") ?? r2["sentry.sample_rate"] ?? r2["sentry.previous_trace_sample_rate"];
    function l2(e3) {
      if ("number" == typeof o2 || "string" == typeof o2) e3.sample_rate = `${o2}`;
      return e3;
    }
    let c2 = s2[rs];
    if (c2) return l2(c2);
    let u2 = is(s2), p2 = u2 && s2.dropReason === "ignored";
    if (u2 && (!zt(t2.getOptions()) || p2)) {
      let e3 = mt(s2).scope, n2 = e3 && os(t2, e3);
      if (n2) {
        let e4 = { ...n2 };
        if (p2) e4.sampled = "false";
        return l2(e4);
      }
    }
    let d2 = a2?.get("sentry.dsc"), h2 = d2 && ft(d2);
    if (h2) return l2(h2);
    let g2 = as(e2.spanContext().traceId, t2), A2 = r2[n.SXT], m2 = i2.description;
    if (A2 !== "url" && m2) g2.transaction = m2;
    if (zt()) {
      let e3 = mt(s2).scope?.getPropagationContext(), t3 = Ot(s2);
      g2.sampled = String(t3), g2.sample_rand = a2?.get("sentry.sample_rand") ?? e3?.sampleRand.toString();
      if (o2 == null && "boolean" == typeof e3?.sampled) g2.sample_rate = t3 ? "1" : "0";
    }
    return l2(g2), t2.emit("createDsc", g2, s2), g2;
  }
  function cs(e2, t2) {
    let { extra: s2, tags: n2, attributes: i2, user: r2, contexts: a2, level: o2, sdkProcessingMetadata: l2, breadcrumbs: c2, fingerprint: u2, eventProcessors: p2, attachments: d2, propagationContext: h2, transactionName: g2 } = t2;
    us(e2, "extra", s2), us(e2, "tags", n2), us(e2, "attributes", i2), us(e2, "user", r2), us(e2, "contexts", a2), e2.sdkProcessingMetadata = Ke(e2.sdkProcessingMetadata, l2, 2);
    if (o2) e2.level = o2;
    if (g2) e2.transactionName = g2;
    if (c2.length) e2.breadcrumbs = [...e2.breadcrumbs, ...c2];
    if (u2.length) e2.fingerprint = [...e2.fingerprint, ...u2];
    if (p2.length) e2.eventProcessors = [...e2.eventProcessors, ...p2];
    if (d2.length) e2.attachments = [...e2.attachments, ...d2];
    e2.propagationContext = { ...e2.propagationContext, ...h2 };
  }
  function us(e2, t2, s2) {
    e2[t2] = Ke(e2[t2], s2, 1);
  }
  function ps(e2, t2) {
    let s2 = c("globalScope", () => new Je()).getScopeData();
    return e2 && cs(s2, e2.getScopeData()), t2 && cs(s2, t2.getScopeData()), s2;
  }
  Symbol.for("SentryCallbackError");
  function ds(e2, t2, s2) {
    let n2;
    try {
      n2 = t2();
    } catch (t3) {
      return hs(e2, t3, s2);
    }
    return pe(n2) ? n2.then(void 0, (t3) => hs(e2, t3, s2)) : n2;
  }
  function hs(e2, t2, s2) {
    return i && f.error(e2, t2), s2(t2);
  }
  function gs(e2) {
    return !!e2 && "function" == typeof e2 && "_static" in e2 && !!e2._static;
  }
  function As(e2, t2) {
    return ds(i ? "The `beforeSendSpan` callback threw an error, sending the span unmodified:" : "", () => t2(e2), () => e2) || e2;
  }
  function ms(e2) {
    return Tt({ trace_id: e2.trace_id, span_id: e2.span_id, parent_span_id: e2.parent_span_id, name: e2.description || "", start_timestamp: e2.start_timestamp, end_timestamp: e2.timestamp, status: !e2.status || e2.status === "ok" || e2.status === "cancelled" ? "ok" : "error", is_segment: false, attributes: { ...e2.data }, links: e2.links });
  }
  function fs(e2, t2) {
    let s2 = e2.attributes ?? (e2.attributes = {});
    Object.entries(t2).forEach(([e3, t3]) => {
      if (t3 != null && !(e3 in s2)) s2[e3] = t3;
    });
  }
  function ys(e2) {
    return e2.getOptions().traceLifecycle === "stream";
  }
  function bs(e2) {
    if ("object" == typeof e2 && "function" == typeof e2.unref) e2.unref();
    return e2;
  }
  function vs(e2) {
    let t2 = l(r);
    return t2.encodePolyfill ? t2.encodePolyfill(e2) : new TextEncoder().encode(e2);
  }
  function Is(e2, t2 = []) {
    return [e2, t2];
  }
  function Cs(e2, t2) {
    let [s2, n2] = e2;
    return [s2, [...n2, t2]];
  }
  function ks(e2, t2) {
    let s2 = e2[1];
    for (let e3 of s2) if (t2(e3, e3[0].type)) return true;
    return false;
  }
  function ws(e2, t2) {
    return ks(e2, (e3, s2) => t2.includes(s2));
  }
  function Es(e2) {
    let [t2, s2] = e2, n2 = JSON.stringify(t2);
    function i2(e3) {
      "string" == typeof n2 ? n2 = "string" == typeof e3 ? n2 + e3 : [vs(n2), e3] : n2.push("string" == typeof e3 ? vs(e3) : e3);
    }
    for (let e3 of s2) {
      let [t3, s3] = e3;
      i2(`
${JSON.stringify(t3)}
`);
      if ("string" == typeof s3 || s3 instanceof Uint8Array) i2(s3);
      else {
        let e4;
        try {
          e4 = JSON.stringify(s3);
        } catch {
          e4 = JSON.stringify(Ce(s3));
        }
        i2(e4);
      }
    }
    return "string" == typeof n2 ? n2 : function(e3) {
      let t3 = new Uint8Array(e3.reduce((e4, t4) => e4 + t4.length, 0)), s3 = 0;
      for (let n3 of e3) t3.set(n3, s3), s3 += n3.length;
      return t3;
    }(n2);
  }
  function Bs(e2) {
    let t2 = "string" == typeof e2.data ? vs(e2.data) : e2.data;
    return [{ type: "attachment", length: t2.length, filename: e2.filename, content_type: e2.contentType, attachment_type: e2.attachmentType }, t2];
  }
  let Ss = { sessions: "session", event: "error", client_report: "internal", user_report: "default", replay_event: "replay", replay_recording: "replay", check_in: "monitor", raw_security: "security", log: "log_item", metric: "trace_metric" };
  function _s(e2) {
    return e2 in Ss ? Ss[e2] : e2;
  }
  function Qs(e2) {
    if (!e2?.sdk) return;
    let { name, version } = e2.sdk;
    return { name, version };
  }
  function V(e2, t2, s2, n2) {
    let i2 = e2.sdkProcessingMetadata?.dynamicSamplingContext;
    return { event_id: e2.event_id, sent_at: new Date(N()).toISOString(), ...t2 && { sdk: t2 }, ...!!s2 && n2 && { dsn: Ct(n2) }, ...i2 && { trace: i2 } };
  }
  function xs(e2) {
    return e2 === "replay_event" ? "replay" : e2 || "error";
  }
  function Ds() {
    return "npm";
  }
  function Ms() {
    return typeof window < "u" && (!(!(typeof __SENTRY_BROWSER_BUNDLE__ < "u" && !!__SENTRY_BROWSER_BUNDLE__) && Object.prototype.toString.call(typeof process < "u" ? process : 0) === "[object process]") || r.process?.type === "renderer");
  }
  function Ls(e2, t2) {
    let s2 = t2.getDataCollectionOptions().userInfo ? "auto" : "never";
    return [{ type: "span", item_count: e2.length, content_type: "application/vnd.sentry.items.span.v2+json" }, { version: 2, ingest_settings: Ms() ? { infer_ip: s2, infer_user_agent: s2 } : void 0, items: e2 }];
  }
  let Ts = /* @__PURE__ */ new WeakMap();
  function Rs(e2) {
    return D(e2) ? void 0 : e2;
  }
  Symbol("SentryScopeBoundListeners");
  let Os = "[Filtered]", Ns = ["auth", "token", "secret", "session", "password", "passwd", "pwd", "key", "jwt", "bearer", "sso", "saml", "csrf", "xsrf", "credentials", "sid", "identity", "set-cookie", "cookie"];
  function Fs(e2, t2, s2) {
    if (t2 === false) return true;
    let n2 = e2.toLowerCase();
    if (function(e3, t3) {
      return t3.some((t4) => e3.includes(t4));
    }(n2, s2 != null ? [...Ns, ...s2] : Ns)) return true;
    if (t2 === true) return false;
    let i2 = ("deny" in t2 ? t2.deny : t2.allow).some((e3) => n2.includes(e3.toLowerCase()));
    return "deny" in t2 ? i2 : !i2;
  }
  function qs(e2, t2, s2) {
    if (t2 === false) return {};
    let n2 = {};
    for (let [i2, r2] of Object.entries(e2)) n2[i2] = Fs(i2, t2, s2) ? Os : r2;
    return n2;
  }
  function Gs(e2) {
    return new Ks((t2) => {
      t2(e2);
    });
  }
  function Us(e2) {
    return new Ks((t2, s2) => {
      s2(e2);
    });
  }
  var Ks = class e2 {
    constructor(e3) {
      this._state = 0, this._handlers = [], this._runExecutor(e3);
    }
    then(t2, s2) {
      return new e2((e3, n2) => {
        this._handlers.push([false, (s3) => {
          if (t2) try {
            e3(t2(s3));
          } catch (e4) {
            n2(e4);
          }
          else e3(s3);
        }, (t3) => {
          if (s2) try {
            e3(s2(t3));
          } catch (e4) {
            n2(e4);
          }
          else n2(t3);
        }]), this._executeHandlers();
      });
    }
    catch(e3) {
      return this.then((e4) => e4, e3);
    }
    finally(t2) {
      return new e2((e3, s2) => {
        let n2, i2;
        return this.then((e4) => {
          i2 = false, n2 = e4;
          if (t2) t2();
        }, (e4) => {
          i2 = true, n2 = e4;
          if (t2) t2();
        }).then(() => {
          i2 ? s2(n2) : e3(n2);
        });
      });
    }
    _executeHandlers() {
      if (this._state === 0) return;
      let e3 = this._handlers.slice();
      this._handlers = [], e3.forEach((e4) => {
        if (!e4[0]) {
          if (this._state === 1) e4[1](this._value);
          if (this._state === 2) e4[2](this._value);
          e4[0] = true;
        }
      });
    }
    _runExecutor(e3) {
      let t2 = (e4, t3) => {
        if (this._state === 0) {
          if (pe(t3)) {
            t3.then(s2, n2);
            return;
          }
          this._state = e4, this._value = t3, this._executeHandlers();
        }
      }, s2 = (e4) => {
        t2(1, e4);
      }, n2 = (e4) => {
        t2(2, e4);
      };
      try {
        e3(s2, n2);
      } catch (e4) {
        n2(e4);
      }
    }
  };
  function zs(e2, t2, s2, n2, r2) {
    let a2 = s2[n2];
    if (!e2 || !a2) return e2;
    let o2 = `Event processor "${a2.id || "?"}"`, l2 = false, c2 = ds(i ? `${o2} threw an error, dropping event:` : "", () => a2({ ...e2 }, t2), () => (l2 = true, null));
    return i && c2 === null && f.log(`${o2} dropped event`), pe(c2) ? c2.then((e3) => e3 ? zs(e3, t2, s2, n2 + 1, r2) : (r2?.(l2 ? "callback_error" : "event_processor"), null)) : c2 ? zs(c2, t2, s2, n2 + 1, r2) : (r2?.(l2 ? "callback_error" : "event_processor"), null);
  }
  let Hs, Js, Vs, js;
  function Ys(e2) {
    let t2 = r._sentryDebugIds, s2 = r._debugIds;
    if (!t2 && !s2) return {};
    let n2 = t2 ? Object.keys(t2) : [], i2 = s2 ? Object.keys(s2) : [];
    if (js && n2.length === Js && i2.length === Vs) return js;
    Js = n2.length, Vs = i2.length, js = {};
    if (!Hs) Hs = {};
    let a2 = (t3, s3) => {
      for (let n3 of t3) {
        let t4 = s3[n3], i3 = Hs?.[n3];
        if (i3 && js && t4) {
          js[i3[0]] = t4;
          if (Hs) Hs[n3] = [i3[0], t4];
        } else if (t4) {
          let s4 = e2(n3);
          for (let e3 = s4.length - 1; e3 >= 0; e3--) {
            let i4 = s4[e3]?.filename;
            if (i4 && js && Hs) {
              js[i4] = t4, Hs[n3] = [i4, t4];
              break;
            }
          }
        }
      }
    };
    if (t2) a2(n2, t2);
    if (s2) a2(i2, s2);
    return js;
  }
  function Ws(e2) {
    return e2.data?.__sentry__ === true;
  }
  function j(e2) {
    let t2 = [];
    if (e2.message) t2.push(e2.message);
    try {
      let s2 = e2.exception.values[e2.exception.values.length - 1];
      if (s2?.value) t2.push(s2.value), s2.type && t2.push(`${s2.type}: ${s2.value}`);
    } catch {
    }
    return t2;
  }
  function $s(e2, t2, s2, n2, i2, r2) {
    let { normalizeDepth: a2 = 3, normalizeMaxBreadth: o2 = 1e3 } = e2, l2 = { ...t2, event_id: t2.event_id || s2.event_id || Me(), timestamp: t2.timestamp || H() }, c2 = s2.integrations || e2.integrations.map((e3) => e3.name);
    !function(e3, t3) {
      let { environment: s3, release: n3, dist: i3, maxValueLength: r3 } = t3;
      e3.environment = e3.environment || s3 || "production";
      if (!e3.release && n3) e3.release = n3;
      if (!e3.dist && i3) e3.dist = i3;
      let a3 = e3.request;
      if (a3?.url && r3) a3.url = Se(a3.url, r3);
      if (r3) e3.exception?.values?.forEach((e4) => {
        if (e4.value) e4.value = Se(e4.value, r3);
      });
    }(l2, e2), function(e3, t3) {
      if (t3.length > 0) e3.sdk = e3.sdk || {}, e3.sdk.integrations = [...e3.sdk.integrations || [], ...t3];
    }(l2, c2);
    if (i2) i2.emit("applyFrameMetadata", t2);
    if (t2.type === void 0) !function(e3, t3) {
      let s3 = Ys(t3);
      e3.exception?.values?.forEach((e4) => {
        e4.stacktrace?.frames?.forEach((e5) => {
          if (e5.filename) e5.debug_id = s3[e5.filename];
        });
      });
    }(l2, e2.stackParser);
    let u2 = function(e3, t3) {
      if (!t3) return e3;
      let s3 = e3 ? e3.clone() : new Je();
      return s3.update(t3), s3;
    }(n2, s2.captureContext);
    if (s2.mechanism) !function(e3, t3) {
      let s3 = e3.exception?.values, n3 = s3?.find((e4) => e4.mechanism?.exception_id === 0) ?? s3?.[0];
      n3 && Te(n3, t3);
    }(l2, s2.mechanism);
    let p2 = i2 ? i2.getEventProcessors() : [], d2 = ps(r2, u2), h2 = [...s2.attachments || [], ...d2.attachments];
    if (h2.length) s2.attachments = h2;
    !function(e3, t3) {
      let { fingerprint: s3, breadcrumbs: n3, sdkProcessingMetadata: i3 } = t3;
      !function(e4, t4) {
        let { extra: s4, tags: n4, user: i4, contexts: r3, level: a3, transactionName: o3 } = t4;
        if (Object.keys(s4).length) e4.extra = { ...s4, ...e4.extra };
        if (Object.keys(n4).length) e4.tags = { ...n4, ...e4.tags };
        if (Object.keys(i4).length) e4.user = { ...i4, ...e4.user };
        if (Object.keys(r3).length) e4.contexts = { ...r3, ...e4.contexts };
        if (a3) e4.level = a3;
        if (o3 && e4.type !== "transaction") e4.transaction = o3;
      }(e3, t3), function(e4, t4) {
        e4.fingerprint = e4.fingerprint ? Array.isArray(e4.fingerprint) ? e4.fingerprint : [e4.fingerprint] : [];
        if (t4) e4.fingerprint = e4.fingerprint.concat(t4);
        if (!e4.fingerprint.length) delete e4.fingerprint;
      }(e3, s3), function(e4, t4) {
        let s4 = [...e4.breadcrumbs || [], ...t4];
        e4.breadcrumbs = s4.length ? s4 : void 0;
      }(e3, n3), function(e4, t4) {
        e4.sdkProcessingMetadata = { ...e4.sdkProcessingMetadata, ...t4 };
      }(e3, i3);
    }(l2, d2);
    let g2 = Ut(u2);
    if (g2) !function(e3, t3) {
      e3.contexts = { trace: _t(t3), ...e3.contexts }, e3.sdkProcessingMetadata = { dynamicSamplingContext: ls(t3), ...e3.sdkProcessingMetadata };
      let s3 = Mt(qt(t3)).description;
      if (s3 && !e3.transaction && e3.type === "transaction") e3.transaction = s3;
    }(l2, g2);
    !function(e3, t3, s3) {
      let n3 = Rs(t3.originalException), i3 = n3 && Ts.get(n3);
      if (!i3) return;
      let r3 = e3.contexts?.trace;
      (r3?.trace_id ?? (s3 && pt(s3).trace_id)) !== i3.trace_id || (e3.contexts = { ...e3.contexts, trace: { ...r3, ...i3 } });
    }(l2, s2, u2);
    let A2 = [...p2, ...d2.eventProcessors], m2 = t2.type === "transaction", f2 = t2.spans?.length || 0;
    return (Ws(s2) ? Gs(l2) : function(e3, t3, s3, n3 = 0, i3) {
      try {
        let r3 = zs(t3, s3, e3, n3, i3);
        return pe(r3) ? r3 : Gs(r3);
      } catch (e4) {
        return Us(e4);
      }
    }(A2, l2, s2, 0, (e3) => {
      if (i2) {
        i2.recordDroppedEvent(e3, xs(t2.type));
        if (m2) i2.recordDroppedEvent(e3, "span", 1 + f2);
      }
    })).then((e3) => {
      if (!e3) return null;
      if (m2 && i2) {
        let t3 = f2 - (e3.spans?.length || 0);
        if (t3 > 0) i2.recordDroppedEvent("event_processor", "span", t3);
      }
      !function(e4) {
        let t3 = {};
        e4.exception?.values?.forEach((e5) => {
          e5.stacktrace?.frames?.forEach((e6) => {
            if (e6.debug_id) {
              if (e6.abs_path) t3[e6.abs_path] = e6.debug_id;
              else if (e6.filename) t3[e6.filename] = e6.debug_id;
              delete e6.debug_id;
            }
          });
        });
        if (Object.keys(t3).length === 0) return;
        e4.debug_meta = e4.debug_meta || {}, e4.debug_meta.images = e4.debug_meta.images || [];
        let s3 = e4.debug_meta.images;
        Object.entries(t3).forEach(([e5, t4]) => {
          s3.push({ type: "sourcemap", code_file: e5, debug_id: t4 });
        });
      }(e3);
      return "number" == typeof a2 && a2 > 0 ? function(e4, t3, s3) {
        if (!e4) return null;
        let n3 = { ...e4, ...e4.breadcrumbs && { breadcrumbs: e4.breadcrumbs.map((e5) => ({ ...e5, ...e5.data && { data: Ce(e5.data, t3, s3) } })) }, ...e4.user && { user: Ce(e4.user, t3, s3) }, ...e4.contexts && { contexts: Ce(e4.contexts, t3, s3) }, ...e4.extra && { extra: Ce(e4.extra, t3, s3) } };
        if (e4.contexts?.trace && n3.contexts) {
          n3.contexts.trace = e4.contexts.trace;
          if (e4.contexts.trace.data) n3.contexts.trace.data = Ce(e4.contexts.trace.data, t3, s3);
        }
        if (e4.spans) n3.spans = e4.spans.map((e5) => ({ ...e5, ...e5.data && { data: Ce(e5.data, t3, s3) } }));
        if (e4.contexts?.flags && n3.contexts) n3.contexts.flags = Ce(e4.contexts.flags, 3, s3);
        return n3;
      }(e3, a2, o2) : e3;
    });
  }
  let Zs = ["user", "level", "extra", "contexts", "tags", "fingerprint", "propagationContext"];
  function Xs(e2, t2) {
    return lt().captureException(e2, function(e3) {
      if (e3) {
        return e3 instanceof Je || "function" == typeof e3 || Object.keys(e3).some((e4) => Zs.includes(e4)) ? { captureContext: e3 } : e3;
      }
    }(t2));
  }
  function en(e2, t2) {
    return lt().captureEvent(e2, t2);
  }
  function tn(e2, t2) {
    ct().setContext(e2, t2);
  }
  function sn() {
    return ct().lastEventId();
  }
  function nn() {
    let e2 = J();
    return e2?.getOptions().enabled !== false && !!e2?.getTransport();
  }
  function rn(e2) {
    let t2 = ct(), { user } = ps(t2, lt()), s2 = r.navigator?.userAgent;
    if (s2) {
      let e3 = J()?.getDataCollectionOptions().httpHeaders.request ?? true;
      s2 = qs({ "User-Agent": s2 }, e3)["User-Agent"];
    }
    let n2 = function(e3) {
      let t3 = Ge(), s3 = { sid: Me(), init: true, timestamp: t3, started: t3, duration: 0, status: "ok", errors: 0, ignoreDuration: false, toJSON: () => function(e4) {
        return { sid: `${e4.sid}`, init: e4.init, started: new Date(e4.started * 1e3).toISOString(), timestamp: new Date(e4.timestamp * 1e3).toISOString(), status: e4.status, errors: e4.errors, did: "number" == typeof e4.did || "string" == typeof e4.did ? `${e4.did}` : void 0, duration: e4.duration, abnormal_mechanism: e4.abnormal_mechanism, attrs: { release: e4.release, environment: e4.environment, ip_address: e4.ipAddress, user_agent: e4.userAgent } };
      }(s3) };
      if (e3) Ue(s3, e3);
      return s3;
    }({ user, userAgent: s2, ...e2 }), i2 = t2.getSession();
    if (i2?.status === "ok") Ue(i2, { status: "exited" });
    return an(), t2.setSession(n2), n2;
  }
  function an() {
    let e2 = ct(), t2 = lt().getSession() || e2.getSession();
    if (t2) !function(e3) {
      let t3 = {};
      if (e3.status === "ok") t3 = { status: "exited" };
      Ue(e3, t3);
    }(t2);
    on(), e2.setSession();
  }
  function on() {
    let e2 = ct(), t2 = J(), s2 = e2.getSession();
    if (s2 && t2) t2.captureSession(s2);
  }
  function ln(e2 = false) {
    e2 ? an() : on();
  }
}, 536(e, t, s) {
  s.d(t, { c3: () => d, fW: () => g, lA: () => A, Kw: () => f });
  function n(e2, t2, s2, n2) {
    if (s2 === "a" && !n2) throw TypeError("Private accessor was defined without a getter");
    if ("function" == typeof t2 ? e2 !== t2 || !n2 : !t2.has(e2)) throw TypeError("Cannot read private member from an object whose class did not declare it");
    return s2 === "m" ? n2 : s2 === "a" ? n2.call(e2) : n2 ? n2.value : t2.get(e2);
  }
  function i(e2, t2, s2, n2, i2) {
    if (n2 === "m") throw TypeError("Private method is not writable");
    if (n2 === "a" && !i2) throw TypeError("Private accessor was defined without a setter");
    if ("function" == typeof t2 ? e2 !== t2 || !i2 : !t2.has(e2)) throw TypeError("Cannot write private member to an object whose class did not declare it");
    return n2 === "a" ? i2.call(e2, s2) : i2 ? i2.value = s2 : t2.set(e2, s2), s2;
  }
  var r, a, o, l, c, u, p;
  class d {
    constructor(e2) {
      r.add(this), a.set(this, void 0), o.set(this, 0), l.set(this, []), c.set(this, void 0), i(this, a, e2 || (() => {
      }), "f"), this.id = function(e3, t2 = false) {
        return window.__TAURI_INTERNALS__.transformCallback(e3, t2);
      }((e3) => {
        let t2 = e3.index;
        if ("end" in e3) {
          t2 == n(this, o, "f") ? this.cleanupCallback() : i(this, c, t2, "f");
          return;
        }
        let s2 = e3.message;
        if (t2 == n(this, o, "f")) {
          n(this, r, "m", u).call(this, s2), i(this, o, n(this, o, "f") + 1, "f");
          while (n(this, o, "f") in n(this, l, "f")) {
            let e4 = n(this, l, "f")[n(this, o, "f")];
            n(this, r, "m", u).call(this, e4), delete n(this, l, "f")[n(this, o, "f")], i(this, o, n(this, o, "f") + 1, "f");
          }
          if (n(this, o, "f") === n(this, c, "f")) this.cleanupCallback();
        } else n(this, l, "f")[t2] = s2;
      });
    }
    cleanupCallback() {
      window.__TAURI_INTERNALS__.unregisterCallback(this.id);
    }
    set onmessage(e2) {
      i(this, a, e2, "f");
    }
    get onmessage() {
      return n(this, a, "f");
    }
    [(a = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakSet(), u = function(e2) {
      try {
        n(this, a, "f").call(this, e2);
      } catch (e3) {
        queueMicrotask(() => {
          throw e3;
        });
      }
    }, "__TAURI_TO_IPC_KEY__")]() {
      return `__CHANNEL__:${this.id}`;
    }
    toJSON() {
      return this.__TAURI_TO_IPC_KEY__();
    }
  }
  class h {
    constructor(e2, t2, s2) {
      this.plugin = e2, this.event = t2, this.channelId = s2;
    }
    async unregister() {
      return A(`plugin:${this.plugin}|remove_listener`, { event: this.event, channelId: this.channelId });
    }
  }
  async function g(e2, t2, s2) {
    let n2 = new d(s2);
    try {
      return await A(`plugin:${e2}|register_listener`, { event: t2, handler: n2 }), new h(e2, t2, n2.id);
    } catch {
      return await A(`plugin:${e2}|registerListener`, { event: t2, handler: n2 }), new h(e2, t2, n2.id);
    }
  }
  async function A(e2, t2 = {}, s2) {
    return window.__TAURI_INTERNALS__.invoke(e2, t2, s2);
  }
  class m {
    get rid() {
      return n(this, p, "f");
    }
    constructor(e2) {
      p.set(this, void 0), i(this, p, e2, "f");
    }
    async close() {
      return A("plugin:resources|close", { rid: this.rid });
    }
    async [(p = /* @__PURE__ */ new WeakMap(), Symbol.asyncDispose)]() {
      await this.close();
    }
  }
  function f() {
    return !!(globalThis || window).isTauri;
  }
} }, (e) => {
  e(729);
}]);
