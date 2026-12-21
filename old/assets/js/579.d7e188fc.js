"use strict";
(Array.isArray(self.webpackChunk) ? self.webpackChunk : self.webpackChunk = []).push([[579, 615], { 129(e, t, r) {
  r.d(t, { U: () => n });
  class n {
    db;
    constructor(e2) {
      this.db = e2;
    }
    static async open() {
      let e2 = () => new Promise((e3, t2) => {
        let r2 = indexedDB.open("wie_app_library", 2);
        r2.onupgradeneeded = (e4) => {
          if (e4.oldVersion < 1) r2.result.createObjectStore("apps", { keyPath: "id" }), r2.result.createObjectStore("archives");
          r2.result.createObjectStore("additionalArchives");
        }, r2.onsuccess = () => e3(new n(r2.result)), r2.onerror = () => t2(r2.error);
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
        let r2 = this.db.transaction("apps", "readonly").objectStore("apps").getAll();
        r2.onsuccess = () => {
          let t3 = r2.result;
          t3.sort((e3, t4) => e3.addedAt - t4.addedAt || e3.id.localeCompare(t4.id)), e2(t3);
        }, r2.onerror = () => t2(r2.error);
      });
    }
    getApp(e2) {
      return new Promise((t2, r2) => {
        let n2 = this.db.transaction("apps", "readonly").objectStore("apps").get(e2);
        n2.onsuccess = () => t2(n2.result), n2.onerror = () => r2(n2.error);
      });
    }
    getArchive(e2) {
      return new Promise((t2, r2) => {
        let n2 = this.db.transaction("archives", "readonly").objectStore("archives").get(e2);
        n2.onsuccess = () => t2(n2.result), n2.onerror = () => r2(n2.error);
      });
    }
    add(e2, t2) {
      return new Promise((r2, n2) => {
        let s = this.db.transaction(["apps", "archives"], "readwrite");
        s.objectStore("apps").add(e2), s.objectStore("archives").add(t2, e2.id), s.oncomplete = () => r2(), s.onabort = () => n2(s.error);
      });
    }
    getAdditionalArchives(e2) {
      return new Promise((t2, r2) => {
        let n2 = this.db.transaction("additionalArchives", "readonly").objectStore("additionalArchives").getAll(IDBKeyRange.bound([e2], [e2, []]));
        n2.onsuccess = () => t2(n2.result), n2.onerror = () => r2(n2.error);
      });
    }
    putAdditionalArchive(e2, t2, r2) {
      return new Promise((n2, s) => {
        let o = this.db.transaction("additionalArchives", "readwrite");
        o.objectStore("additionalArchives").put(r2, [e2, t2]), o.oncomplete = () => n2(), o.onabort = () => s(o.error);
      });
    }
    delete(e2) {
      return new Promise((t2, r2) => {
        let n2 = this.db.transaction(["apps", "archives", "additionalArchives"], "readwrite");
        n2.objectStore("apps").delete(e2), n2.objectStore("archives").delete(e2), n2.objectStore("additionalArchives").delete(IDBKeyRange.bound([e2], [e2, []])), n2.oncomplete = () => t2(), n2.onabort = () => r2(n2.error);
      });
    }
  }
}, 579(e, t, r) {
  r.a(e, async (e2, n) => {
    try {
      r.r(t);
      var s = r(515), o = r(129), a = r(870), i = r(559), c = r(78), l = r(592), d = r(906), u = r(615), p = e2([u]);
      u = (p.then ? (await p)() : p)[0], r.d(t, ["initializeWie", 0, async () => {
        let e3 = await o.U.open(), t2 = { rendering: "canvas", listApps() {
          return e3.list();
        }, async importApp(t3) {
          let r2 = new Uint8Array(await t3.arrayBuffer()), n2 = (0, s.mE)(t3.name, r2);
          try {
            let s2 = n2.icon, o2 = { id: n2.id, title: n2.title, filename: t3.name, addedAt: Date.now(), icon: s2.length ? new Blob([new Uint8Array(s2).buffer]) : void 0 };
            try {
              await e3.add(o2, r2);
            } catch (e4) {
              throw e4 instanceof DOMException && e4.name === "ConstraintError" ? Error((0, c.t)("appAlreadyAdded", { title: o2.title })) : e4;
            }
          } finally {
            n2.free();
          }
        }, async packJ2meSuite(e4, t3) {
          return new Uint8Array((0, s.I4)(e4.name, new Uint8Array(await e4.arrayBuffer()), t3.name, new Uint8Array(await t3.arrayBuffer())));
        }, async installAdditionalArchive(t3, r2) {
          let n2 = await e3.getApp(t3);
          if (!n2) throw Error((0, c.t)("appFileMissing"));
          let o2 = new Uint8Array(await r2.arrayBuffer());
          (0, s.uA)(n2.filename, o2), await e3.putAdditionalArchive(t3, r2.name, o2);
        }, deleteApp(t3) {
          return e3.delete(t3);
        }, async deleteAppStorage(e4) {
          let [t3, r2] = await Promise.all([(0, i.P)(), l.b.open(`wie_${e4}`, `wie_${e4}`)]);
          await Promise.all([t3.delete(IDBKeyRange.bound([e4], [e4, []])), r2.delete(IDBKeyRange.lowerBound(""))]);
        }, async readSettings() {
          return { midiVolume: a.i.get("midiVolume"), pcmVolume: a.i.get("pcmVolume"), helpDismissed: a.i.get("helpDismissed"), welcomeSeen: a.i.get("welcomeSeen") };
        }, async writeSettings(e4) {
          a.i.set("midiVolume", e4.midiVolume), a.i.set("pcmVolume", e4.pcmVolume), a.i.set("helpDismissed", e4.helpDismissed), a.i.set("welcomeSeen", e4.welcomeSeen), (0, d.PK)(e4.midiVolume), (0, d.B1)(e4.pcmVolume);
        }, async startApp(n2, s2) {
          let [o2, a2, i2, l2, p2] = await Promise.all([e3.getApp(n2), e3.getArchive(n2), e3.getAdditionalArchives(n2), t2.readSettings(), fetch(new URL(r(341), r.b))]);
          if (!o2 || !a2) throw Error((0, c.t)("appFileMissing"));
          if (!p2.ok) throw Error(`Failed to load font: ${p2.status} ${p2.statusText}`);
          let m = new Uint8Array(await p2.arrayBuffer());
          return (0, d.PK)(l2.midiVolume), (0, d.B1)(l2.pcmVolume), (0, u.startWasmSession)(o2.id, o2.filename, a2, i2, m, s2);
        } };
        return t2;
      }]), n();
    } catch (e3) {
      n(e3);
    }
  });
}, 615(e, t, r) {
  r.a(e, async (e2, n) => {
    try {
      r.r(t);
      var s = r(515), o = r(181), a = r(906), i = r(755), c = r(760), l = r(233);
      let e3 = await (0, s.Ay)();
      (0, l.Rc)(() => e3.memory), r.d(t, ["startWasmSession", 0, (e4, t2, r2, n2, d, u, p, m = false) => {
        if (i.Gf) throw i.Gf;
        o.Rr().setFingerprint(["{{ default }}", (0, s.PM)(t2, r2), e4]);
        let h = document.getElementById("canvas");
        h.width = 240, h.height = 320;
        let f = p?.audio ?? new a.Y$();
        (0, l.$J)(r2), (0, l.n9)(true);
        let w;
        try {
          w = new s.e5(t2, r2, n2, h, d, f, () => {
            queueMicrotask(() => {
              if (A) V();
            });
          }, p);
        } catch (e5) {
          f.dispose();
          throw i.Gf ?? e5;
        }
        let y = /* @__PURE__ */ new Set(), b = true, g = true, A = false, v = false, S = false, _ = true, j = 0, D, B, P = () => {
          cancelAnimationFrame(D), clearTimeout(B);
        }, k = (e5) => {
          if (!(!b || v || i.Gf)) try {
            e5();
          } catch (e6) {
            S = (0, i.Wf)(e6), v = true, P();
            let t3 = i.Gf ?? e6;
            u({ type: "error", message: String(t3), cause: t3 });
          }
        }, T = () => {
          for (let e5 of y) w.key_up(e5);
          y.clear();
        }, U = { async key(e5, t3) {
          if (g || m) return;
          k(() => {
            if (t3 && !y.has(e5)) w.key_down(e5), y.add(e5);
            else if (!t3 && y.delete(e5)) w.key_up(e5);
          });
        }, async releaseKeys() {
          k(T);
        }, suspend(e5) {
          k(() => {
            m = e5, T(), P(), u({ type: "suspended", suspended: m });
            if (!m) _ = true, D = requestAnimationFrame(K);
          });
        }, async stop() {
          if (!b) return;
          b = false, (0, l.aM)(), (0, l.n9)(false), P(), S || i.Gf ? f.dispose() : w.free(), u({ type: "stopped", failed: false });
        } }, V = (e5 = false) => {
          if (!m) {
            if ((0, l.gQ)()) {
              if (!e5) B = setTimeout(V, 100);
              return;
            }
            k(() => {
              let t3 = e5 && (0, c.dM)() && (j++ & 1) == 1;
              if (e5 && (t3 || !w.frame()) && !_) return;
              clearTimeout(B), _ = false;
              let r3 = performance.now(), n3 = w.tick(), s2 = globalThis.__tickStats ??= { n: 0, total: 0, max: 0 }, o2 = performance.now() - r3;
              s2.n++, s2.total += o2;
              if (o2 > s2.max) s2.max = o2;
              (0, l.Z5)();
              if (w.is_exited()) {
                U.stop();
                return;
              }
              if (g && !w.is_preparing()) g = false, u({ type: "ready" });
              if (n3 === 0) _ = true;
              else if (n3 !== void 0) B = setTimeout(V, n3);
            });
          }
        }, K = () => {
          A = true, V(true);
          if (b && !m && !v && !i.Gf) D = requestAnimationFrame(K);
        };
        u({ type: "suspended", suspended: m });
        if (!m) D = requestAnimationFrame(() => {
          D = requestAnimationFrame(K);
        });
        return U;
      }]), n();
    } catch (e3) {
      n(e3);
    }
  }, 1);
}, 559(e, t, r) {
  var n = r(592);
  let s = [(e2) => e2.createObjectStore("files"), (e2, t2) => t2.objectStore("files").clear(), (e2, t2) => t2.objectStore("files").delete(IDBKeyRange.bound(["migrated_aid_"], ["migrated_aid`"], false, true))];
  r.d(t, ["P", 0, () => n.b.open("wie_filesystem", "files", s)]);
}, 592(e, t, r) {
  r.d(t, { b: () => n });
  class n {
    store_name;
    openDatabase;
    db;
    reopening;
    constructor(e2, t2, r2) {
      this.store_name = t2, this.openDatabase = r2, this.db = e2;
    }
    static async open(e2, t2, r2 = [(e3) => e3.createObjectStore(t2)]) {
      let s = () => new Promise((t3, n2) => {
        let s2 = indexedDB.open(e2, r2.length);
        s2.onupgradeneeded = (e3) => {
          for (let t4 of r2.slice(e3.oldVersion)) t4(s2.result, s2.transaction);
        }, s2.onsuccess = (e3) => {
          t3(e3.target.result);
        }, s2.onerror = (e3) => {
          n2(e3.target.error);
        };
      });
      return new n(await s(), t2, s);
    }
    async withTransaction(e2, t2) {
      let r2;
      try {
        r2 = this.db.transaction(this.store_name, e2);
      } catch (t3) {
        if (!(t3 instanceof DOMException) || t3.name !== "InvalidStateError") throw t3;
        this.reopening ??= this.openDatabase().then((e3) => this.db = e3).finally(() => {
          this.reopening = void 0;
        }), r2 = (await this.reopening).transaction(this.store_name, e2);
      }
      return new Promise((e3, n2) => t2(r2, e3, n2));
    }
    get_all_keys() {
      return this.withTransaction("readonly", (e2, t2, r2) => {
        let n2 = e2.objectStore(this.store_name).getAllKeys();
        n2.onsuccess = () => {
          t2(n2.result);
        }, n2.onerror = () => {
          r2(n2.error);
        };
      });
    }
    get(e2) {
      return this.withTransaction("readonly", (t2, r2, n2) => {
        let s = t2.objectStore(this.store_name).get(e2);
        s.onsuccess = () => {
          r2(s.result);
        }, s.onerror = () => {
          n2(s.error);
        };
      });
    }
    set(e2, t2) {
      return this.withTransaction("readwrite", (r2, n2, s) => {
        r2.objectStore(this.store_name).put(t2, e2), r2.oncomplete = () => n2(), r2.onabort = () => s(r2.error);
      });
    }
    create_directory(e2) {
      return this.withTransaction("readwrite", (t2, r2, n2) => {
        t2.objectStore(this.store_name).add(null, e2), t2.oncomplete = () => r2(), t2.onabort = () => n2(t2.error);
      });
    }
    is_directory([e2, t2]) {
      return this.withTransaction("readonly", (r2, n2, s) => {
        let o = r2.objectStore(this.store_name), a = o.get([e2, t2]), i = o.count(IDBKeyRange.bound([e2, `${t2}/`], [e2, `${t2}0`], false, true));
        r2.oncomplete = () => n2(a.result === null || i.result > 0), r2.onabort = () => s(r2.error);
      });
    }
    list([e2, t2]) {
      return this.withTransaction("readonly", (r2, n2, s) => {
        let o = t2 === "" ? "" : `${t2}/`, a = IDBKeyRange.bound([e2, o], [e2, t2 === "" ? [] : `${t2}0`], false, true), i = r2.objectStore(this.store_name).getAllKeys(a);
        r2.oncomplete = () => {
          n2([...new Set(i.result.map(([, e3]) => e3.slice(o.length).split("/")[0]))]);
        }, r2.onabort = () => s(r2.error);
      });
    }
    remove_directory(e2) {
      return this.withTransaction("readwrite", (t2, r2, n2) => {
        let s = t2.objectStore(this.store_name), o = s.get(e2);
        o.onsuccess = () => {
          if (o.result === null) s.delete(e2);
        }, t2.oncomplete = () => r2(o.result === null), t2.onabort = () => n2(t2.error);
      });
    }
    update_file(e2, t2, r2) {
      return this.withTransaction("readwrite", (n2, s, o) => {
        let a = n2.objectStore(this.store_name), i = a.get(e2);
        i.onsuccess = () => {
          let n3 = i.result;
          if (n3 === null) return;
          let s2 = r2 === void 0 ? t2 : Math.max(n3?.length ?? 0, t2 + r2.length), o2 = new Uint8Array(s2);
          if (n3) o2.set(n3.subarray(0, s2));
          if (r2) o2.set(r2, t2);
          a.put(o2, e2);
        }, n2.oncomplete = () => s(i.result !== null), n2.onabort = () => o(n2.error);
      });
    }
    rename(e2, t2) {
      return this.withTransaction("readwrite", (r2, n2, s) => {
        let o = r2.objectStore(this.store_name), a = o.get(e2);
        a.onsuccess = () => {
          if (a.result instanceof Uint8Array) o.add(a.result, t2), o.delete(e2);
        }, r2.oncomplete = () => n2(a.result instanceof Uint8Array), r2.onabort = () => s(r2.error);
      });
    }
    delete_matching(e2) {
      return this.withTransaction("readwrite", (t2, r2, n2) => {
        let s = t2.objectStore(this.store_name), o = s.getAllKeys(), a = false;
        o.onsuccess = () => {
          for (let t3 of o.result) if (e2(t3)) s.delete(t3), a = true;
        }, t2.oncomplete = () => r2(a), t2.onabort = () => n2(t2.error);
      });
    }
    delete(e2) {
      return this.withTransaction("readwrite", (t2, r2, n2) => {
        t2.objectStore(this.store_name).delete(e2), t2.oncomplete = () => r2(), t2.onabort = () => n2(t2.error);
      });
    }
  }
}, 341(e, t, r) {
  e.exports = r.p + "assets/font/neodgm.3a7207c2.ttf";
} }]);
