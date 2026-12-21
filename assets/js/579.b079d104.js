"use strict";
(Array.isArray(self.webpackChunk) ? self.webpackChunk : self.webpackChunk = []).push([[579, 581], { 129(e, t, n) {
  n.d(t, { U: () => r });
  class r {
    db;
    constructor(e2) {
      this.db = e2;
    }
    static async open() {
      let e2 = () => new Promise((e3, t2) => {
        let n2 = indexedDB.open("wie_app_library", 2);
        n2.onupgradeneeded = (e4) => {
          if (e4.oldVersion < 1) n2.result.createObjectStore("apps", { keyPath: "id" }), n2.result.createObjectStore("archives");
          n2.result.createObjectStore("additionalArchives");
        }, n2.onsuccess = () => e3(new r(n2.result)), n2.onerror = () => t2(n2.error);
      });
      try {
        return await e2();
      } catch (t2) {
        if (!(t2 instanceof DOMException) || t2.name !== "UnknownError") throw t2;
        return e2();
      }
    }
    list() {
      return new Promise((e2, t2) => {
        let n2 = this.db.transaction("apps", "readonly").objectStore("apps").getAll();
        n2.onsuccess = () => {
          let t3 = n2.result;
          t3.sort((e3, t4) => e3.addedAt - t4.addedAt || e3.id.localeCompare(t4.id)), e2(t3);
        }, n2.onerror = () => t2(n2.error);
      });
    }
    getApp(e2) {
      return new Promise((t2, n2) => {
        let r2 = this.db.transaction("apps", "readonly").objectStore("apps").get(e2);
        r2.onsuccess = () => t2(r2.result), r2.onerror = () => n2(r2.error);
      });
    }
    getArchive(e2) {
      return new Promise((t2, n2) => {
        let r2 = this.db.transaction("archives", "readonly").objectStore("archives").get(e2);
        r2.onsuccess = () => t2(r2.result), r2.onerror = () => n2(r2.error);
      });
    }
    add(e2, t2) {
      return new Promise((n2, r2) => {
        let o = this.db.transaction(["apps", "archives"], "readwrite");
        o.objectStore("apps").add(e2), o.objectStore("archives").add(t2, e2.id), o.oncomplete = () => n2(), o.onabort = () => r2(o.error);
      });
    }
    getAdditionalArchives(e2) {
      return new Promise((t2, n2) => {
        let r2 = this.db.transaction("additionalArchives", "readonly").objectStore("additionalArchives").getAll(IDBKeyRange.bound([e2], [e2, []]));
        r2.onsuccess = () => t2(r2.result), r2.onerror = () => n2(r2.error);
      });
    }
    putAdditionalArchive(e2, t2, n2) {
      return new Promise((r2, o) => {
        let i = this.db.transaction("additionalArchives", "readwrite");
        i.objectStore("additionalArchives").put(n2, [e2, t2]), i.oncomplete = () => r2(), i.onabort = () => o(i.error);
      });
    }
    delete(e2) {
      return new Promise((t2, n2) => {
        let r2 = this.db.transaction(["apps", "archives", "additionalArchives"], "readwrite");
        r2.objectStore("apps").delete(e2), r2.objectStore("archives").delete(e2), r2.objectStore("additionalArchives").delete(IDBKeyRange.bound([e2], [e2, []])), r2.oncomplete = () => t2(), r2.onabort = () => n2(r2.error);
      });
    }
  }
}, 579(e, t, n) {
  n.a(e, async (e2, r) => {
    try {
      var o = n(129), i = n(870), s = n(78), a = n(906), c = n(77), l = e2([c]);
      c = (l.then ? (await l)() : l)[0], n.d(t, ["initializeWie", 0, async () => {
        let e3 = await o.U.open();
        return { rendering: "canvas", listApps() {
          return e3.list();
        }, async importApp(t2) {
          let n2 = new Uint8Array(await t2.arrayBuffer()), r2 = await (0, c.mE)(t2.name, n2);
          {
            let o2 = { id: r2.id, title: r2.title, filename: t2.name, addedAt: Date.now(), icon: r2.icon };
            try {
              await e3.add(o2, n2);
            } catch (e4) {
              throw e4 instanceof DOMException && e4.name === "ConstraintError" ? Error((0, s.t)("appAlreadyAdded", { title: o2.title })) : e4;
            }
          }
        }, async packJ2meSuite(e4, t2) {
          return new Uint8Array(await t2.arrayBuffer());
        }, async installAdditionalArchive(t2, n2) {
          if (!await e3.getApp(t2)) throw Error((0, s.t)("appFileMissing"));
          let r2 = new Uint8Array(await n2.arrayBuffer());
          await e3.putAdditionalArchive(t2, n2.name, r2);
        }, deleteApp(t2) {
          return e3.delete(t2);
        }, async deleteAppStorage(t2) {
          let n2 = await e3.getArchive(t2);
          if (n2) await (0, c.gl)(new Uint8Array(n2));
        }, async readSettings() {
          return { midiVolume: i.i.get("midiVolume"), pcmVolume: i.i.get("pcmVolume"), helpDismissed: i.i.get("helpDismissed"), welcomeSeen: i.i.get("welcomeSeen") };
        }, async writeSettings(e4) {
          i.i.set("midiVolume", e4.midiVolume), i.i.set("pcmVolume", e4.pcmVolume), i.i.set("helpDismissed", e4.helpDismissed), i.i.set("welcomeSeen", e4.welcomeSeen), (0, a.PK)(e4.midiVolume), (0, a.B1)(e4.pcmVolume);
        }, async startApp(t2, n2) {
          let [r2, o2] = await Promise.all([e3.getApp(t2), e3.getArchive(t2)]);
          if (!r2 || !o2) throw Error((0, s.t)("appFileMissing"));
          return (0, c.j)(new Uint8Array(o2), n2);
        } };
      }]), r();
    } catch (e3) {
      r(e3);
    }
  });
}, 77(e, t, n) {
  n.a(e, async (e2, r) => {
    try {
      var o = n(581), i = n(760), s = n(233), a = {};
      n.r(a), n.d(a, { default: () => o.Ay, initSync: () => o.QR, mm_app_id: () => o.HJ, mm_bgm_events: () => o.ck, mm_bgm_set_sizes: () => o.iU, mm_carrier: () => o.EX, mm_erase_save: () => o.As, mm_export_save: () => o.ih, mm_hold_clock: () => o.QL, mm_icon: () => o.JO, mm_import_save: () => o.$g, mm_key: () => o.pD, mm_last_error: () => o.Xh, mm_log: () => o.aP, mm_pointer: () => o.R8, mm_render_audio: () => o.Xt, mm_running: () => o.d$, mm_set_speed: () => o.sP, mm_set_touch: () => o.eA, mm_show_frame_again: () => o.Qf, mm_sleep_hint_ms: () => o.gY, mm_start: () => o.Uz, mm_stop: () => o.gt, mm_take_frame: () => o.jF, mm_take_output: () => o.pk, mm_tick: () => o.xy, mm_touch: () => o.Te, mm_vfs_dirty_count: () => o.I6, mm_vfs_load: () => o.uv, mm_vfs_take_dirty: () => o.uf, set_game_speed: () => o.set_game_speed });
      let e3 = await (0, o.Ay)();
      (0, s.Rc)(() => e3.memory), globalThis.__mm = a;
      let c = new Promise((e4, t2) => {
        let n2 = indexedDB.open("wie_mmfs", 1);
        n2.onupgradeneeded = () => n2.result.createObjectStore("files"), n2.onsuccess = () => e4(n2.result), n2.onerror = () => t2(n2.error);
      }), l = false, u = async () => {
        if (l) return;
        let e4 = await c;
        await new Promise((t2, n2) => {
          let r2 = e4.transaction("files", "readonly").objectStore("files").openCursor();
          r2.onsuccess = () => {
            let e5 = r2.result;
            if (!e5) return t2();
            o.uv(String(e5.key), new Uint8Array(e5.value)), e5.continue();
          }, r2.onerror = () => n2(r2.error);
        }), l = true;
      }, d = false, f = async () => {
        if (d || o.I6() === 0) return;
        d = true;
        try {
          let e4 = o.uf(), t2 = new DataView(e4.buffer, e4.byteOffset, e4.byteLength), n2 = (await c).transaction("files", "readwrite"), r2 = n2.objectStore("files"), i2 = new TextDecoder();
          for (let n3 = 0; n3 < e4.length; ) {
            let o2 = t2.getUint32(n3, true);
            n3 += 4;
            let s2 = i2.decode(e4.subarray(n3, n3 + o2));
            n3 += o2;
            let a2 = e4[n3++] === 1, c2 = t2.getUint32(n3, true);
            n3 += 4, a2 ? r2.put(e4.slice(n3, n3 + c2).buffer, s2) : r2.delete(s2), n3 += c2;
          }
          await new Promise((e5, t3) => {
            n2.oncomplete = () => e5(), n2.onerror = () => t3(n2.error);
          });
        } finally {
          d = false;
        }
      };
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) f();
      }), addEventListener("pagehide", () => void f());
      let _, m, w, p = 1, g = false, b = [1, 1], h = (e4, t2 = e4) => {
        b = [e4, t2];
        let n2 = (0, s.FQ)().length ? t2 : Math.max(e4, t2);
        p = Math.max(0, Math.min(1, n2));
        if (m) m.gain.value = p;
      }, y = { UP: 0, DOWN: 1, LEFT: 2, RIGHT: 3, OK: 4, SOFT1: 5, SOFT2: 6, CLR: 7, 0: 8, 1: 9, 2: 10, 3: 11, 4: 12, 5: 13, 6: 14, 7: 15, 8: 16, 9: 17, "*": 18, "#": 19, CALL: 20, HANGUP: 21 }, v = false;
      Object.assign(globalThis, { __mmVolume: h, __mmHq2x: (e4) => {
        v = e4;
        try {
          o.Qf();
        } catch {
        }
      }, __mmTouch: (e4) => {
        try {
          o.eA(e4);
        } catch {
        }
      } }), n.d(t, ["gl", 0, async (e4) => {
        await u(), o.As(e4), await f();
      }, "j", 0, async (e4, t2) => {
        await u();
        let n2 = document.getElementById("canvas"), r2 = n2.getContext("2d");
        await (0, s.$J)(e4);
        let a2 = () => o.iU(new Uint32Array((0, s.FQ)()));
        a2(), h(b[0], b[1]), globalThis.__mmBgmRefresh = a2, (0, s.n9)(true), globalThis.__mmSave = { exportZip: () => o.ih(e4), importZip: async (e5) => {
          let t3 = o.$g(e5);
          return await f(), t3;
        }, title: () => document.getElementById("player-title")?.textContent?.trim() ?? "" };
        let c2 = o.Uz(e4, "SM-S918N");
        if (c2) throw Error(c2);
        if (!_) {
          (m = (_ = new (window.AudioContext ?? window.webkitAudioContext)({ sampleRate: 44100 })).createGain()).gain.value = p, m.connect(_.destination), (w = _.createScriptProcessor(2048, 0, 2)).onaudioprocess = (e6) => {
            let t3 = e6.outputBuffer.getChannelData(0), n3 = e6.outputBuffer.getChannelData(1);
            if (!g) {
              t3.fill(0), n3.fill(0);
              return;
            }
            let r3;
            try {
              r3 = o.Xt(t3.length);
            } catch {
              t3.fill(0), n3.fill(0);
              return;
            }
            let i2 = r3.length >> 2, s2 = new DataView(r3.buffer, r3.byteOffset, r3.byteLength);
            for (let e7 = 0; e7 < i2; e7++) t3[e7] = s2.getInt16(e7 * 4, true) / 32768, n3[e7] = s2.getInt16(e7 * 4 + 2, true) / 32768;
            t3.fill(0, i2), n3.fill(0, i2);
          }, w.connect(m);
          let e5 = () => {
            _?.resume();
          };
          for (let t3 of ["pointerdown", "touchend", "keydown"]) addEventListener(t3, e5, { capture: true });
        }
        _.resume(), g = true;
        let l2 = /* @__PURE__ */ new Set(), d2 = true, A = false, S = false, x = 0, k = 0, E = setInterval(() => void f(), 3e3), j = (e5) => {
          d2 = false, cancelAnimationFrame(k), t2({ type: "error", message: e5, cause: Error(e5) });
        }, D = () => {
          if (!d2) return;
          k = requestAnimationFrame(D);
          let e5 = (0, s.gQ)();
          if (e5 !== S) S = e5, o.QL(e5);
          if (e5) return;
          let a3, c3 = performance.now();
          try {
            a3 = o.xy((0, i.dM)() ? 10 : 14);
          } catch (e6) {
            j(String(e6));
            return;
          }
          let l3 = globalThis.__tickStats ??= { n: 0, total: 0, max: 0 }, u2 = performance.now() - c3;
          l3.n++, l3.total += u2;
          if (u2 > l3.max) l3.max = u2;
          if (a3) {
            j(a3);
            return;
          }
          (0, s.Z5)(), P();
          if (!o.d$()) {
            C.stop();
            return;
          }
          if (!((0, i.dM)() && (x++ & 1) == 1) && (() => {
            let e6 = o.jF(v);
            if (e6.length < 8) return false;
            let t3 = new DataView(e6.buffer, e6.byteOffset, 8), i2 = t3.getUint32(0, true), s2 = t3.getUint32(4, true);
            if (n2.width !== i2 || n2.height !== s2) n2.width = i2, n2.height = s2;
            r2.putImageData(new ImageData(new Uint8ClampedArray(e6.buffer, e6.byteOffset + 8, i2 * s2 * 4), i2, s2), 0, 0);
            return true;
          })() && !A) A = true, t2({ type: "ready" });
        }, U = (e5, t3) => {
          if (!o.Te()) return;
          let r3 = n2.getBoundingClientRect(), i2 = v ? 2 : 1, s2 = Math.floor((e5.clientX - r3.left) / r3.width * n2.width / i2), a3 = Math.floor((e5.clientY - r3.top) / r3.height * n2.height / i2);
          o.R8(t3, s2, a3);
        }, O = (e5) => {
          n2.setPointerCapture?.(e5.pointerId), U(e5, 0);
        }, L = (e5) => {
          if (e5.buttons) U(e5, 2);
        }, I = (e5) => U(e5, 1);
        n2.addEventListener("pointerdown", O), n2.addEventListener("pointermove", L), n2.addEventListener("pointerup", I);
        let P = () => {
          let e5 = o.ck();
          if (!e5.length || !_ || !m) return;
          let t3 = new DataView(e5.buffer, e5.byteOffset, e5.byteLength);
          for (let n3 = 0; n3 + 10 <= e5.length; n3 += 10) {
            let r3 = e5[n3], o2 = t3.getUint32(n3 + 1, true), i2 = t3.getUint32(n3 + 5, true), a3 = e5[n3 + 9] === 1;
            r3 === 1 ? (0, s.pj)(_, _.destination, o2, a3, i2) : (0, s.Hl)(o2);
          }
        }, T = () => {
          for (let e5 of l2) o.pD(e5, false);
          l2.clear();
        }, C = { async key(e5, t3) {
          let n3 = y[e5], r3 = globalThis.__mmKeyLog ??= [];
          r3.push(`${e5}${t3 ? "+" : "-"}`);
          if (r3.length > 60) r3.shift();
          if (n3 === void 0 || !d2) return;
          if (t3) l2.add(n3), o.pD(n3, true);
          else if (l2.delete(n3)) o.pD(n3, false);
        }, async releaseKeys() {
          T();
        }, async stop() {
          if (!d2 && !k) return;
          d2 = false, cancelAnimationFrame(k), k = 0, clearInterval(E), T(), g = false, (0, s.aM)(), (0, s.n9)(false), n2.removeEventListener("pointerdown", O), n2.removeEventListener("pointermove", L), n2.removeEventListener("pointerup", I);
          try {
            o.gt();
          } catch {
          }
          await f(), t2({ type: "stopped", failed: false });
        } };
        return t2({ type: "suspended", suspended: false }), k = requestAnimationFrame(D), C;
      }, "mE", 0, async (e4, t2) => {
        let n2 = o.HJ(t2), r2 = e4.replace(/\.(zip|jar|jad|kjx|sis)$/i, ""), i2, s2 = o.JO(t2);
        if (s2.length > 8) {
          let e5 = new DataView(s2.buffer, s2.byteOffset, 8), t3 = e5.getUint32(0, true), n3 = e5.getUint32(4, true), r3 = document.createElement("canvas");
          r3.width = t3, r3.height = n3, r3.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(s2.slice(8).buffer), t3, n3), 0, 0), i2 = await new Promise((e6) => r3.toBlob((t4) => e6(t4 ?? void 0), "image/png"));
        }
        return { id: n2, title: r2, icon: i2 };
      }]), r();
    } catch (e3) {
      r(e3);
    }
  }, 1);
}, 796(e, t, n) {
  e.exports = n.p + "1d5ff789dd788319d43d.wasm";
}, 581(e, t, n) {
  n.r(t), n.d(t, { $g: () => d, As: () => a, Ay: () => ee, EX: () => s, HJ: () => r, I6: () => D, JO: () => u, QL: () => l, QR: () => Y, Qf: () => y, R8: () => w, Te: () => j, Uz: () => A, Xh: () => _, Xt: () => p, aP: () => m, ck: () => o, d$: () => g, eA: () => h, gY: () => v, gt: () => S, iU: () => i, ih: () => c, jF: () => x, pD: () => f, pk: () => k, sP: () => b, set_game_speed: () => L, uf: () => O, uv: () => U, xy: () => E });
  function r(e2) {
    let t2, n2;
    try {
      let r2 = F(e2, G.__wbindgen_malloc), o2 = X, i2 = G.mm_app_id(r2, o2);
      return t2 = i2[0], n2 = i2[1], C(i2[0], i2[1]);
    } finally {
      G.__wbindgen_free(t2, n2, 1);
    }
  }
  function o() {
    let e2 = G.mm_bgm_events();
    var t2 = T(e2[0], e2[1]).slice();
    return G.__wbindgen_free(e2[0], e2[1] * 1, 1), t2;
  }
  function i(e2) {
    let t2 = function(e3, t3) {
      let n3 = t3(e3.length * 4, 4) >>> 0;
      return function() {
        if (B === null || B.byteLength === 0) B = new Uint32Array(G.memory.buffer);
        return B;
      }().set(e3, n3 / 4), X = e3.length, n3;
    }(e2, G.__wbindgen_malloc), n2 = X;
    G.mm_bgm_set_sizes(t2, n2);
  }
  function s(e2) {
    let t2, n2;
    try {
      let r2 = F(e2, G.__wbindgen_malloc), o2 = X, i2 = G.mm_carrier(r2, o2);
      return t2 = i2[0], n2 = i2[1], C(i2[0], i2[1]);
    } finally {
      G.__wbindgen_free(t2, n2, 1);
    }
  }
  function a(e2) {
    let t2 = F(e2, G.__wbindgen_malloc), n2 = X, r2 = G.mm_erase_save(t2, n2);
    if (r2[2]) throw $(r2[1]);
    return r2[0] >>> 0;
  }
  function c(e2) {
    let t2 = F(e2, G.__wbindgen_malloc), n2 = X, r2 = G.mm_export_save(t2, n2);
    if (r2[3]) throw $(r2[2]);
    var o2 = T(r2[0], r2[1]).slice();
    return G.__wbindgen_free(r2[0], r2[1] * 1, 1), o2;
  }
  function l(e2) {
    G.mm_hold_clock(e2);
  }
  function u(e2) {
    let t2 = F(e2, G.__wbindgen_malloc), n2 = X, r2 = G.mm_icon(t2, n2);
    var o2 = T(r2[0], r2[1]).slice();
    return G.__wbindgen_free(r2[0], r2[1] * 1, 1), o2;
  }
  function d(e2) {
    let t2 = F(e2, G.__wbindgen_malloc), n2 = X, r2 = G.mm_import_save(t2, n2);
    if (r2[2]) throw $(r2[1]);
    return r2[0] >>> 0;
  }
  function f(e2, t2) {
    G.mm_key(e2, t2);
  }
  function _() {
    let e2, t2;
    try {
      let n2 = G.mm_last_error();
      return e2 = n2[0], t2 = n2[1], C(n2[0], n2[1]);
    } finally {
      G.__wbindgen_free(e2, t2, 1);
    }
  }
  function m() {
    let e2, t2;
    try {
      let n2 = G.mm_log();
      return e2 = n2[0], t2 = n2[1], C(n2[0], n2[1]);
    } finally {
      G.__wbindgen_free(e2, t2, 1);
    }
  }
  function w(e2, t2, n2) {
    G.mm_pointer(e2, t2, n2);
  }
  function p(e2) {
    let t2 = G.mm_render_audio(e2);
    var n2 = T(t2[0], t2[1]).slice();
    return G.__wbindgen_free(t2[0], t2[1] * 1, 1), n2;
  }
  function g() {
    return G.mm_running() !== 0;
  }
  function b(e2) {
    G.mm_set_speed(e2);
  }
  function h(e2) {
    G.mm_set_touch(e2);
  }
  function y() {
    G.mm_show_frame_again();
  }
  function v() {
    return G.mm_sleep_hint_ms();
  }
  function A(e2, t2) {
    let n2, r2;
    try {
      let o2, i2, s2, a2;
      try {
        o2 = F(e2, G.__wbindgen_malloc), i2 = X, s2 = W(t2, G.__wbindgen_malloc, G.__wbindgen_realloc), a2 = X;
      } catch (e3) {
        if (s2) G.__wbindgen_free(s2, +a2, 1);
        if (o2) G.__wbindgen_free(o2, +i2, 1);
        throw e3;
      }
      let c2 = G.mm_start(o2, i2, s2, a2);
      return n2 = c2[0], r2 = c2[1], C(c2[0], c2[1]);
    } finally {
      G.__wbindgen_free(n2, r2, 1);
    }
  }
  function S() {
    G.mm_stop();
  }
  function x(e2) {
    let t2 = G.mm_take_frame(e2);
    var n2 = T(t2[0], t2[1]).slice();
    return G.__wbindgen_free(t2[0], t2[1] * 1, 1), n2;
  }
  function k() {
    let e2 = G.mm_take_output();
    var t2 = T(e2[0], e2[1]).slice();
    return G.__wbindgen_free(e2[0], e2[1] * 1, 1), t2;
  }
  function E(e2) {
    let t2, n2;
    try {
      let r2 = G.mm_tick(e2);
      return t2 = r2[0], n2 = r2[1], C(r2[0], r2[1]);
    } finally {
      G.__wbindgen_free(t2, n2, 1);
    }
  }
  function j() {
    return G.mm_touch() !== 0;
  }
  function D() {
    return G.mm_vfs_dirty_count() >>> 0;
  }
  function U(e2, t2) {
    let n2, r2, o2, i2;
    try {
      n2 = W(e2, G.__wbindgen_malloc, G.__wbindgen_realloc), r2 = X, o2 = F(t2, G.__wbindgen_malloc), i2 = X;
    } catch (e3) {
      if (o2) G.__wbindgen_free(o2, +i2, 1);
      if (n2) G.__wbindgen_free(n2, +r2, 1);
      throw e3;
    }
    G.mm_vfs_load(n2, r2, o2, i2);
  }
  function O() {
    let e2 = G.mm_vfs_take_dirty();
    var t2 = T(e2[0], e2[1]).slice();
    return G.__wbindgen_free(e2[0], e2[1] * 1, 1), t2;
  }
  function L(e2) {
    G.set_game_speed(e2);
  }
  function I() {
    return { __proto__: null, "./wie_webmm_bg.js": { __proto__: null, __wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(e2) {
      return e2 === void 0;
    }, __wbg___wbindgen_throw_4c88d8bf264fd984: function(e2, t2) {
      throw Error(C(e2, t2));
    }, __wbg_now_463ac581d2fc7ea3: function() {
      return Date.now();
    }, __wbg_now_e7c6795a7f81e10f: function(e2) {
      return e2.now();
    }, __wbg_performance_7e4e4494fdc9d07a: function(e2) {
      return e2.performance;
    }, __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: function() {
      let e2 = typeof globalThis > "u" ? void 0 : globalThis;
      return M(e2) ? 0 : P(e2);
    }, __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: function() {
      let e2 = n.g === void 0 ? void 0 : n.g;
      return M(e2) ? 0 : P(e2);
    }, __wbg_static_accessor_SELF_53bb20457401453d: function() {
      let e2 = typeof self > "u" ? void 0 : self;
      return M(e2) ? 0 : P(e2);
    }, __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: function() {
      let e2 = typeof window > "u" ? void 0 : window;
      return M(e2) ? 0 : P(e2);
    }, __wbindgen_generic_0000000000000001: function(e2, t2) {
      return C(e2, t2);
    }, __wbindgen_init_externref_table: function() {
      let e2 = G.__wbindgen_externrefs;
      e2.set(0, void 0), e2.set(1024, void 0), e2.set(1025, null), e2.set(1026, true), e2.set(1027, false);
    } } };
  }
  function P(e2) {
    let t2 = G.__externref_table_alloc();
    return G.__wbindgen_externrefs.set(t2, e2), t2;
  }
  function T(e2, t2) {
    return e2 >>>= 0, V().subarray(+e2, +e2 + t2);
  }
  function C(e2, t2) {
    return e2 >>>= 0, function(e3) {
      z += e3.length;
      if (z >= H) (Q = new TextDecoder("utf-8", { ignoreBOM: true })).decode(), z = e3.length;
      return Q.decode(e3);
    }(V().subarray(e2, e2 + t2));
  }
  let B = null, R = null;
  function V() {
    if (R === null || R.byteLength === 0) R = new Uint8Array(G.memory.buffer);
    return R;
  }
  function M(e2) {
    return e2 == null;
  }
  function F(e2, t2) {
    let n2 = t2(+e2.length, 1) >>> 0;
    return V().set(e2, +n2), X = e2.length, n2;
  }
  function W(e2, t2, n2) {
    if (n2 === void 0) {
      let n3 = J.encode(e2), r3 = t2(n3.length, 1) >>> 0;
      return V().subarray(r3, r3 + n3.length).set(n3), X = n3.length, r3;
    }
    let r2 = e2.length, o2 = t2(r2, 1) >>> 0, i2 = V(), s2 = 0;
    for (; s2 < r2; s2++) {
      let t3 = e2.charCodeAt(s2);
      if (t3 > 127) break;
      i2[o2 + s2] = t3;
    }
    if (s2 !== r2) {
      if (s2 !== 0) e2 = e2.slice(s2);
      o2 = n2(o2, r2, r2 = s2 + e2.length * 3, 1) >>> 0;
      let t3 = V().subarray(o2 + s2, o2 + r2), i3 = J.encodeInto(e2, t3);
      s2 += i3.written, o2 = n2(o2, r2, s2, 1) >>> 0;
    }
    return X = s2, o2;
  }
  function $(e2) {
    let t2 = G.__wbindgen_externrefs.get(e2);
    return G.__externref_table_dealloc(e2), t2;
  }
  let Q = new TextDecoder("utf-8", { ignoreBOM: true });
  Q.decode();
  let H = 2146435072, z = 0, J = new TextEncoder();
  if (!("encodeInto" in J)) J.encodeInto = function(e2, t2) {
    let n2 = J.encode(e2);
    t2.set(n2);
    return { read: e2.length, written: n2.length };
  };
  let X = 0, q, K, G;
  function N(e2, t2) {
    return K = e2, G = e2.exports, q = t2, B = null, R = null, G.__wbindgen_start(), G;
  }
  function Y(e2) {
    if (G !== void 0) return G;
    if (e2 !== void 0) Object.getPrototypeOf(e2) === Object.prototype ? { module: e2 } = e2 : console.warn("using deprecated parameters for `initSync()`; pass a single object instead");
    let t2 = I();
    if (!(e2 instanceof WebAssembly.Module)) e2 = new WebAssembly.Module(e2);
    return N(new WebAssembly.Instance(e2, t2), e2);
  }
  let Z;
  async function ee(e2) {
    if (G !== void 0) return G;
    if (Z === void 0) (Z = async function(e3) {
      if (e3 !== void 0) Object.getPrototypeOf(e3) === Object.prototype ? { module_or_path: e3 } = e3 : console.warn("using deprecated parameters for the initialization function; pass a single object instead");
      if (e3 === void 0) e3 = new URL(n(796), n.b);
      let t2 = I();
      if ("string" == typeof e3 || "function" == typeof Request && e3 instanceof Request || "function" == typeof URL && e3 instanceof URL) e3 = fetch(e3);
      let { instance: r2, module: o2 } = await async function(e4, t3) {
        if ("function" == typeof Response && e4 instanceof Response) {
          if (!e4.ok) throw Error(`failed to fetch Wasm: ${e4.status} ${e4.statusText} fetching '${e4.url}'`);
          if ("function" == typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(e4, t3);
          } catch (t4) {
            if (function(e5) {
              switch (e5) {
                case "basic":
                case "cors":
                case "default":
                  return true;
              }
              return false;
            }(e4.type) && e4.headers.get("Content-Type") !== "application/wasm") console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", t4);
            else throw t4;
          }
          let n2 = await e4.arrayBuffer();
          return await WebAssembly.instantiate(n2, t3);
        } else {
          let n2 = await WebAssembly.instantiate(e4, t3);
          return n2 instanceof WebAssembly.Instance ? { instance: n2, module: e4 } : n2;
        }
      }(await e3, t2);
      return N(r2, o2);
    }(e2)).catch(() => {
      Z = void 0;
    });
    return Z;
  }
} }]);
