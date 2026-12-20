"use strict";
(Array.isArray(self.webpackChunk) ? self.webpackChunk : self.webpackChunk = []).push([[515], { 466(e, n, t) {
  e.exports = t.p + "60e48b614f07355bf226.wasm";
}, 515(e, n, t) {
  t.d(n, { e5: () => w, PM: () => m, Ay: () => _e, mE: () => y, I4: () => h, set_game_speed: () => p, uA: () => A });
  var r = {};
  t.r(r), t.d(r, { compileArm: () => s, executeRegion: () => a, loadArmCache: () => i, yieldToMainThread: () => c });
  let _;
  async function o(e2, n2) {
    let t2, r2 = indexedDB.open("wie_arm_aot");
    try {
      return await new Promise((_2, o2) => {
        r2.onupgradeneeded = () => {
          r2.result.createObjectStore("artifacts");
        }, r2.onerror = () => o2(r2.error), r2.onblocked = () => o2(Error("ARM AOT cache blocked")), r2.onsuccess = () => {
          t2 = r2.result;
          try {
            let r3 = t2.transaction("artifacts", n2 ? "readwrite" : "readonly"), i2 = r3.objectStore("artifacts"), c2 = n2 ? i2.put(n2, e2) : i2.get(e2);
            r3.oncomplete = () => _2(c2.result), r3.onerror = r3.onabort = () => {
              o2(r3.error);
            };
          } catch (e3) {
            t2.close(), o2(e3);
          }
        };
      });
    } finally {
      r2.onsuccess = () => r2.result.close(), t2?.close();
    }
  }
  async function i(e2) {
    let n2 = "miss", key;
    try {
      let t2 = await o(Array.from(key = new Uint8Array(await crypto.subtle.digest("SHA-256", e2)), (e3) => e3.toString(16).padStart(2, "0")).join(""), void 0);
      if (t2 === void 0) return { key };
      n2 = "corrupt";
      if (!(t2 instanceof Uint8Array) || t2.length < 32) return { key };
      let r2 = t2.subarray(0, -32), _2 = new Uint8Array(await crypto.subtle.digest("SHA-256", r2));
      return !_2.every((e3, n3) => e3 === t2[r2.length + n3]) ? { key } : (n2 = "persistent-hit", { key, artifact: r2, digest: _2 });
    } catch {
      n2 = "unavailable";
      return { key };
    } finally {
      console.info("ARM AOT cache lookup", n2);
    }
  }
  function c() {
    return new Promise((e2) => {
      let { port1: n2, port2: t2 } = new MessageChannel();
      n2.onmessage = () => {
        n2.close(), t2.close(), e2();
      }, t2.postMessage(null);
    });
  }
  async function s(e2, n2, t2, r2, i2, c2) {
    let s2 = r2 === void 0 ? "compiled" : "persistent-hit";
    try {
      let c3 = t2 && Array.from(t2, (e3) => e3.toString(16).padStart(2, "0")).join(""), a2 = r2;
      if (c3 !== void 0 && n2 !== void 0 && a2 === void 0) try {
        a2 = new Uint8Array(await crypto.subtle.digest("SHA-256", n2));
      } catch {
        s2 = "unavailable";
      }
      let u2, f2 = _;
      r2 !== void 0 && f2 && f2.key === c3 && r2.every((e3, n3) => e3 === f2.digest[n3]) ? (u2 = f2.module, s2 = "module-hit") : u2 = await WebAssembly.compile(e2);
      let d2 = (await WebAssembly.instantiate(u2, i2)).exports.dispatch;
      if ("function" != typeof d2) throw Error("missing compiled dispatcher");
      if (c3 !== void 0 && a2 !== void 0) _ = { key: c3, digest: a2, module: u2 };
      if (c3 !== void 0 && n2 !== void 0 && a2 !== void 0 && r2 === void 0) (async function(e3, n3, t3) {
        let r3 = "stored";
        try {
          let r4 = new Uint8Array(e3.length + t3.length);
          r4.set(e3), r4.set(t3, e3.length), await o(n3, r4);
        } catch {
          r3 = "failed";
        }
        console.info("ARM AOT cache store", r3);
      })(n2, c3, a2);
      return d2;
    } catch (e3) {
      s2 = String(e3);
      throw e3;
    } finally {
      console.info(c2 ? "ARM AOT recompiled" : "ARM AOT prepared", s2);
    }
  }
  function a(e2, n2, t2, r2) {
    let _2 = e2(n2, t2, r2);
    return "number" == typeof _2 ? _2 : NaN;
  }
  class u {
    store_name;
    openDatabase;
    db;
    reopening;
    constructor(e2, n2, t2) {
      this.store_name = n2, this.openDatabase = t2, this.db = e2;
    }
    static async open(e2, n2, t2 = [(e3) => e3.createObjectStore(n2)]) {
      let r2 = () => new Promise((n3, r3) => {
        let _2 = indexedDB.open(e2, t2.length);
        _2.onupgradeneeded = (e3) => {
          for (let n4 of t2.slice(e3.oldVersion)) n4(_2.result, _2.transaction);
        }, _2.onsuccess = (e3) => {
          n3(e3.target.result);
        }, _2.onerror = (e3) => {
          r3(e3.target.error);
        };
      });
      return new u(await r2(), n2, r2);
    }
    async withTransaction(e2, n2) {
      let t2;
      try {
        t2 = this.db.transaction(this.store_name, e2);
      } catch (n3) {
        if (!(n3 instanceof DOMException) || n3.name !== "InvalidStateError") throw n3;
        this.reopening ??= this.openDatabase().then((e3) => this.db = e3).finally(() => {
          this.reopening = void 0;
        }), t2 = (await this.reopening).transaction(this.store_name, e2);
      }
      return new Promise((e3, r2) => n2(t2, e3, r2));
    }
    get_all_keys() {
      return this.withTransaction("readonly", (e2, n2, t2) => {
        let r2 = e2.objectStore(this.store_name).getAllKeys();
        r2.onsuccess = () => {
          n2(r2.result);
        }, r2.onerror = () => {
          t2(r2.error);
        };
      });
    }
    get(e2) {
      return this.withTransaction("readonly", (n2, t2, r2) => {
        let _2 = n2.objectStore(this.store_name).get(e2);
        _2.onsuccess = () => {
          t2(_2.result);
        }, _2.onerror = () => {
          r2(_2.error);
        };
      });
    }
    set(e2, n2) {
      return this.withTransaction("readwrite", (t2, r2, _2) => {
        t2.objectStore(this.store_name).put(n2, e2), t2.oncomplete = () => r2(), t2.onabort = () => _2(t2.error);
      });
    }
    create_directory(e2) {
      return this.withTransaction("readwrite", (n2, t2, r2) => {
        n2.objectStore(this.store_name).add(null, e2), n2.oncomplete = () => t2(), n2.onabort = () => r2(n2.error);
      });
    }
    is_directory([e2, n2]) {
      return this.withTransaction("readonly", (t2, r2, _2) => {
        let o2 = t2.objectStore(this.store_name), i2 = o2.get([e2, n2]), c2 = o2.count(IDBKeyRange.bound([e2, `${n2}/`], [e2, `${n2}0`], false, true));
        t2.oncomplete = () => r2(i2.result === null || c2.result > 0), t2.onabort = () => _2(t2.error);
      });
    }
    list([e2, n2]) {
      return this.withTransaction("readonly", (t2, r2, _2) => {
        let o2 = n2 === "" ? "" : `${n2}/`, i2 = IDBKeyRange.bound([e2, o2], [e2, n2 === "" ? [] : `${n2}0`], false, true), c2 = t2.objectStore(this.store_name).getAllKeys(i2);
        t2.oncomplete = () => {
          r2([...new Set(c2.result.map(([, e3]) => e3.slice(o2.length).split("/")[0]))]);
        }, t2.onabort = () => _2(t2.error);
      });
    }
    remove_directory(e2) {
      return this.withTransaction("readwrite", (n2, t2, r2) => {
        let _2 = n2.objectStore(this.store_name), o2 = _2.get(e2);
        o2.onsuccess = () => {
          if (o2.result === null) _2.delete(e2);
        }, n2.oncomplete = () => t2(o2.result === null), n2.onabort = () => r2(n2.error);
      });
    }
    update_file(e2, n2, t2) {
      return this.withTransaction("readwrite", (r2, _2, o2) => {
        let i2 = r2.objectStore(this.store_name), c2 = i2.get(e2);
        c2.onsuccess = () => {
          let r3 = c2.result;
          if (r3 === null) return;
          let _3 = t2 === void 0 ? n2 : Math.max(r3?.length ?? 0, n2 + t2.length), o3 = new Uint8Array(_3);
          if (r3) o3.set(r3.subarray(0, _3));
          if (t2) o3.set(t2, n2);
          i2.put(o3, e2);
        }, r2.oncomplete = () => _2(c2.result !== null), r2.onabort = () => o2(r2.error);
      });
    }
    rename(e2, n2) {
      return this.withTransaction("readwrite", (t2, r2, _2) => {
        let o2 = t2.objectStore(this.store_name), i2 = o2.get(e2);
        i2.onsuccess = () => {
          if (i2.result instanceof Uint8Array) o2.add(i2.result, n2), o2.delete(e2);
        }, t2.oncomplete = () => r2(i2.result instanceof Uint8Array), t2.onabort = () => _2(t2.error);
      });
    }
    delete_matching(e2) {
      return this.withTransaction("readwrite", (n2, t2, r2) => {
        let _2 = n2.objectStore(this.store_name), o2 = _2.getAllKeys(), i2 = false;
        o2.onsuccess = () => {
          for (let n3 of o2.result) if (e2(n3)) _2.delete(n3), i2 = true;
        }, n2.oncomplete = () => t2(i2), n2.onabort = () => r2(n2.error);
      });
    }
    delete(e2) {
      return this.withTransaction("readwrite", (n2, t2, r2) => {
        n2.objectStore(this.store_name).delete(e2), n2.oncomplete = () => t2(), n2.onabort = () => r2(n2.error);
      });
    }
  }
  let f = [(e2) => e2.createObjectStore("files"), (e2, n2) => n2.objectStore("files").clear(), (e2, n2) => n2.objectStore("files").delete(IDBKeyRange.bound(["migrated_aid_"], ["migrated_aid`"], false, true))], d = () => u.open("wie_filesystem", "files", f);
  var l = t(755), b = t(760);
  class g {
    static __wrap(e2) {
      let n2 = Object.create(g.prototype);
      return n2.__wbg_ptr = e2, T.register(n2, n2.__wbg_ptr, n2), n2;
    }
    __destroy_into_raw() {
      let e2 = this.__wbg_ptr;
      return this.__wbg_ptr = 0, T.unregister(this), e2;
    }
    free() {
      let e2 = this.__destroy_into_raw();
      ne.__wbg_importedappmetadata_free(e2, 0);
    }
    get icon() {
      let e2 = ne.importedappmetadata_icon(this.__wbg_ptr);
      var n2 = U(e2[0], e2[1]).slice();
      return ne.__wbindgen_free(e2[0], e2[1] * 1, 1), n2;
    }
    get id() {
      let e2, n2;
      try {
        let t2 = ne.importedappmetadata_id(this.__wbg_ptr);
        return e2 = t2[0], n2 = t2[1], $(t2[0], t2[1]);
      } finally {
        ne.__wbindgen_free(e2, n2, 1);
      }
    }
    get title() {
      let e2, n2;
      try {
        let t2 = ne.importedappmetadata_title(this.__wbg_ptr);
        return e2 = t2[0], n2 = t2[1], $(t2[0], t2[1]);
      } finally {
        ne.__wbindgen_free(e2, n2, 1);
      }
    }
  }
  if (Symbol.dispose) g.prototype[Symbol.dispose] = g.prototype.free;
  class w {
    __destroy_into_raw() {
      let e2 = this.__wbg_ptr;
      return this.__wbg_ptr = 0, O.unregister(this), e2;
    }
    free() {
      let e2 = this.__destroy_into_raw();
      ne.__wbg_wieweb_free(e2, 0);
    }
    frame() {
      return ne.wieweb_frame(this.__wbg_ptr) !== 0;
    }
    is_exited() {
      return ne.wieweb_is_exited(this.__wbg_ptr) !== 0;
    }
    is_preparing() {
      return ne.wieweb_is_preparing(this.__wbg_ptr) !== 0;
    }
    key_down(e2) {
      let n2 = z(e2, ne.__wbindgen_malloc, ne.__wbindgen_realloc), t2 = X, r2 = ne.wieweb_key_down(this.__wbg_ptr, n2, t2);
      if (r2[1]) throw N(r2[0]);
    }
    key_up(e2) {
      let n2 = z(e2, ne.__wbindgen_malloc, ne.__wbindgen_realloc), t2 = X, r2 = ne.wieweb_key_up(this.__wbg_ptr, n2, t2);
      if (r2[1]) throw N(r2[0]);
    }
    constructor(e2, n2, t2, r2, _2, o2, i2, c2) {
      let s2, a2, u2, f2, d2, l2, b2, g2;
      try {
        s2 = z(e2, ne.__wbindgen_malloc, ne.__wbindgen_realloc), a2 = X, u2 = q(n2, ne.__wbindgen_malloc), f2 = X, d2 = function(e3, n3) {
          let t3 = n3(e3.length * 4, 4) >>> 0;
          for (let n4 = 0; n4 < e3.length; n4++) {
            let r3 = I(e3[n4]);
            E().setUint32(t3 + 4 * n4, r3, true);
          }
          return X = e3.length, t3;
        }(t2, ne.__wbindgen_malloc), l2 = X, b2 = q(_2, ne.__wbindgen_malloc), g2 = X;
      } catch (e3) {
        if (b2) ne.__wbindgen_free(b2, +g2, 1);
        if (d2) ne.__externref_drop_slice(d2, l2), ne.__wbindgen_free(d2, l2 * 4, 4);
        if (u2) ne.__wbindgen_free(u2, +f2, 1);
        if (s2) ne.__wbindgen_free(s2, +a2, 1);
        throw e3;
      }
      let w2 = ne.wieweb_new(s2, a2, u2, f2, d2, l2, r2, b2, g2, o2, i2, P(c2) ? 0 : I(c2));
      if (w2[2]) throw N(w2[1]);
      return this.__wbg_ptr = w2[0], O.register(this, this.__wbg_ptr, this), this;
    }
    tick() {
      let e2 = ne.wieweb_tick(this.__wbg_ptr);
      if (e2[3]) throw N(e2[2]);
      return e2[0] === 0 ? void 0 : e2[1];
    }
  }
  if (Symbol.dispose) w.prototype[Symbol.dispose] = w.prototype.free;
  function m(e2, n2) {
    let t2, r2;
    try {
      let i2, c2, s2, a2;
      try {
        i2 = z(e2, ne.__wbindgen_malloc, ne.__wbindgen_realloc), c2 = X, s2 = q(n2, ne.__wbindgen_malloc), a2 = X;
      } catch (e3) {
        if (s2) ne.__wbindgen_free(s2, +a2, 1);
        if (i2) ne.__wbindgen_free(i2, +c2, 1);
        throw e3;
      }
      let u2 = ne.appPlatform(i2, c2, s2, a2);
      var _2 = u2[0], o2 = u2[1];
      if (u2[3]) throw _2 = 0, o2 = 0, N(u2[2]);
      return t2 = _2, r2 = o2, $(_2, o2);
    } finally {
      ne.__wbindgen_free(t2, r2, 1);
    }
  }
  function y(e2, n2) {
    let t2, r2, _2, o2;
    try {
      t2 = z(e2, ne.__wbindgen_malloc, ne.__wbindgen_realloc), r2 = X, _2 = q(n2, ne.__wbindgen_malloc), o2 = X;
    } catch (e3) {
      if (_2) ne.__wbindgen_free(_2, +o2, 1);
      if (t2) ne.__wbindgen_free(t2, +r2, 1);
      throw e3;
    }
    let i2 = ne.extractAppMetadata(t2, r2, _2, o2);
    if (i2[2]) throw N(i2[1]);
    return g.__wrap(i2[0]);
  }
  function h(e2, n2, t2, r2) {
    let _2, o2, i2, c2, s2, a2, u2, f2;
    try {
      _2 = z(e2, ne.__wbindgen_malloc, ne.__wbindgen_realloc), o2 = X, i2 = q(n2, ne.__wbindgen_malloc), c2 = X, s2 = z(t2, ne.__wbindgen_malloc, ne.__wbindgen_realloc), a2 = X, u2 = q(r2, ne.__wbindgen_malloc), f2 = X;
    } catch (e3) {
      if (u2) ne.__wbindgen_free(u2, +f2, 1);
      if (s2) ne.__wbindgen_free(s2, +a2, 1);
      if (i2) ne.__wbindgen_free(i2, +c2, 1);
      if (_2) ne.__wbindgen_free(_2, +o2, 1);
      throw e3;
    }
    let d2 = ne.packJ2meSuite(_2, o2, i2, c2, s2, a2, u2, f2);
    if (d2[3]) throw N(d2[2]);
    var l2 = U(d2[0], d2[1]).slice();
    return ne.__wbindgen_free(d2[0], d2[1] * 1, 1), l2;
  }
  function p(e2) {
    ne.set_game_speed(e2);
  }
  function A(e2, n2) {
    let t2, r2, _2, o2;
    try {
      t2 = z(e2, ne.__wbindgen_malloc, ne.__wbindgen_realloc), r2 = X, _2 = q(n2, ne.__wbindgen_malloc), o2 = X;
    } catch (e3) {
      if (_2) ne.__wbindgen_free(_2, +o2, 1);
      if (t2) ne.__wbindgen_free(t2, +r2, 1);
      throw e3;
    }
    let i2 = ne.validateAdditionalArchive(t2, r2, _2, o2);
    if (i2[1]) throw N(i2[0]);
  }
  function k() {
    return { __proto__: null, "./wie_web_bg.js": { __proto__: null, __wbg_Error_208446807d0d1e30: function(e2, n2) {
      return Error($(e2, n2));
    }, __wbg___wbindgen_debug_string_f249a2a76caa9a55: function(e2, n2) {
      let t2 = z(D(n2), ne.__wbindgen_malloc, ne.__wbindgen_realloc), r2 = X;
      E().setInt32((e2 >>> 0) + 4, r2, true), E().setInt32((e2 >>> 0) + 0, t2, true);
    }, __wbg___wbindgen_exports_b4867f6a7e493960: function() {
      return ne;
    }, __wbg___wbindgen_is_function_741ff2bb612836f5: function(e2) {
      return "function" == typeof e2;
    }, __wbg___wbindgen_is_null_c22311b1cc228e3a: function(e2) {
      return e2 === null;
    }, __wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(e2) {
      return e2 === void 0;
    }, __wbg___wbindgen_memory_17a1178bc3328ea3: function() {
      return ne.memory;
    }, __wbg___wbindgen_string_from_utf8_lossy_396336d3428c3bd9: function(e2, n2) {
      return Z(U(e2, n2));
    }, __wbg___wbindgen_string_get_7ce8eee7fd327545: function(e2, n2) {
      let t2 = "string" == typeof n2 ? n2 : void 0;
      var r2 = P(t2) ? 0 : z(t2, ne.__wbindgen_malloc, ne.__wbindgen_realloc), _2 = X;
      E().setInt32((e2 >>> 0) + 4, _2, true), E().setInt32((e2 >>> 0) + 0, r2, true);
    }, __wbg___wbindgen_throw_4c88d8bf264fd984: function(e2, n2) {
      throw Error($(e2, n2));
    }, __wbg__wbg_cb_unref_09736879a3f67559: function(e2) {
      e2._wbg_cb_unref();
    }, __wbg_call_40b008ba32f73991: function() {
      return B(function(e2, n2) {
        return e2.call(n2);
      }, arguments);
    }, __wbg_compileArm_cf453a8a2d8a0ce3: function() {
      return B(function(e2, n2, t2, r2, _2, o2) {
        return s(e2, n2, t2, r2, _2, o2 !== 0);
      }, arguments);
    }, __wbg_create_directory_2f0373e71bef5f06: function() {
      return B(function(e2, n2) {
        return e2.create_directory(n2);
      }, arguments);
    }, __wbg_debug_29e5044b8c3730bb: function(e2) {
      console.debug(e2);
    }, __wbg_debug_ea189879294316f2: function(e2, n2, t2, r2) {
      console.debug(e2, n2, t2, r2);
    }, __wbg_delete_17bad0dcecfaa575: function() {
      return B(function(e2, n2) {
        return e2.delete(n2);
      }, arguments);
    }, __wbg_delete_matching_2f1c7ecbac3d1bba: function() {
      return B(function(e2, n2) {
        return e2.delete_matching(n2);
      }, arguments);
    }, __wbg_dispose_6a719d98e69f7379: function(e2) {
      e2.dispose();
    }, __wbg_error_4167aec8b2f9a946: function(e2, n2, t2, r2) {
      console.error(e2, n2, t2, r2);
    }, __wbg_error_d1fc0193610e0e39: function(e2) {
      console.error(e2);
    }, __wbg_executeRegion_f52a170314078e58: function() {
      return B(function(e2, n2, t2, r2) {
        return a(e2, n2 >>> 0, t2 >>> 0, r2 >>> 0);
      }, arguments);
    }, __wbg_from_eac91875c8a5ffa4: function(e2) {
      return Array.from(e2);
    }, __wbg_getContext_d93f904b714852ae: function() {
      return B(function(e2, n2, t2) {
        let r2 = e2.getContext($(n2, t2));
        return P(r2) ? 0 : I(r2);
      }, arguments);
    }, __wbg_getRandomValues_2dd18d196cda08aa: function() {
      return B(function(e2, n2) {
        globalThis.crypto.getRandomValues(U(e2, n2));
      }, arguments);
    }, __wbg_getTime_edc91481cbc4cd78: function(e2) {
      return e2.getTime();
    }, __wbg_get_0dc9cb866ba9df74: function() {
      return B(function(e2, n2) {
        return e2.get(n2);
      }, arguments);
    }, __wbg_get_2080c49015e35254: function() {
      return B(function(e2, n2) {
        return Reflect.get(e2, n2);
      }, arguments);
    }, __wbg_get_all_keys_b20bbe297869f5ec: function() {
      return B(function(e2) {
        return e2.get_all_keys();
      }, arguments);
    }, __wbg_get_d7176cfb76d71114: function(e2, n2) {
      return e2[n2 >>> 0];
    }, __wbg_get_unchecked_e6325ad374eff861: function(e2, n2) {
      return e2[n2 >>> 0];
    }, __wbg_has_2c4d5cf25ec8c1cf: function() {
      return B(function(e2, n2) {
        return Reflect.has(e2, n2);
      }, arguments);
    }, __wbg_height_ac6f1c3f49c13fe2: function(e2) {
      return e2.height;
    }, __wbg_info_de6804ab5ccca7f9: function(e2, n2, t2, r2) {
      console.info(e2, n2, t2, r2);
    }, __wbg_info_ef9e889444913d2f: function(e2) {
      console.info(e2);
    }, __wbg_instanceof_CanvasRenderingContext2d_72a60be8aaadecab: function(e2) {
      let n2;
      try {
        n2 = e2 instanceof CanvasRenderingContext2D;
      } catch {
        n2 = false;
      }
      return n2;
    }, __wbg_instanceof_Uint8Array_d7aeb0dcb3108fea: function(e2) {
      let n2;
      try {
        n2 = e2 instanceof Uint8Array;
      } catch {
        n2 = false;
      }
      return n2;
    }, __wbg_instanceof_Window_5cf453f5639aa1a2: function(e2) {
      let n2;
      try {
        n2 = e2 instanceof Window;
      } catch {
        n2 = false;
      }
      return n2;
    }, __wbg_isArray_bcf1376d0d732d08: function(e2) {
      return Array.isArray(e2);
    }, __wbg_is_directory_13b485b4563cc2be: function() {
      return B(function(e2, n2) {
        return e2.is_directory(n2);
      }, arguments);
    }, __wbg_length_186163212ffe79c3: function(e2) {
      return e2.length;
    }, __wbg_length_b03a0fabb109b1e9: function(e2) {
      return e2.length;
    }, __wbg_list_321e482c0f220db9: function() {
      return B(function(e2, n2) {
        return e2.list(n2);
      }, arguments);
    }, __wbg_loadArmCache_4bbe09e6902d349d: function() {
      return B(function(e2) {
        return i(e2);
      }, arguments);
    }, __wbg_navigator_c17f443a6fe5d38d: function(e2) {
      return e2.navigator;
    }, __wbg_new_0_36d738a0c8cfac43: function() {
      return /* @__PURE__ */ new Date();
    }, __wbg_new_37eb45aaf5eeb820: function() {
      return [];
    }, __wbg_new_cd4348290afae586: function() {
      return {};
    }, __wbg_new_from_slice_b8daf545a41c6aa0: function(e2, n2) {
      return new Uint8Array(U(e2, n2));
    }, __wbg_new_from_slice_c8184102bc38811b: function(e2, n2) {
      return new Int16Array(function(e3, n3) {
        return e3 >>>= 0, function() {
          if (C === null || C.byteLength === 0) C = new Int16Array(ne.memory.buffer);
          return C;
        }().subarray(e3 / 2, e3 / 2 + n3);
      }(e2, n2));
    }, __wbg_new_with_length_01b143a7e5dd5a3e: function(e2) {
      return new Uint8Array(e2 >>> 0);
    }, __wbg_new_with_u8_clamped_array_and_sh_e5d757b60792d996: function() {
      return B(function(e2, n2, t2, r2) {
        return new ImageData(function(e3, n3) {
          return e3 >>>= 0, function() {
            if (L === null || L.byteLength === 0) L = new Uint8ClampedArray(ne.memory.buffer);
            return L;
          }().subarray(+e3, +e3 + n3);
        }(e2, n2), t2 >>> 0, r2 >>> 0);
      }, arguments);
    }, __wbg_now_0994e8a481ff45ca: function() {
      return performance.now();
    }, __wbg_now_463ac581d2fc7ea3: function() {
      return Date.now();
    }, __wbg_now_7c4227cf287a509c: function(e2) {
      return e2.now();
    }, __wbg_of_e7ea0fcd535c1444: function(e2, n2) {
      return [e2, n2];
    }, __wbg_openFilesystemStore_9b1404700f622bb9: function() {
      return B(function() {
        return d();
      }, arguments);
    }, __wbg_open_48e6ed9ba8331f26: function() {
      return B(function(e2, n2, t2, r2) {
        return u.open($(e2, n2), $(t2, r2));
      }, arguments);
    }, __wbg_parse_c3f72b5a24f83c01: function() {
      return B(function(e2, n2) {
        return JSON.parse($(e2, n2));
      }, arguments);
    }, __wbg_play_5e8e22d2751470df: function(e2, n2, t2, r2, _2, o2) {
      e2.play(n2 >>> 0, t2, r2, _2 !== 0, o2 >>> 0);
    }, __wbg_prototypesetcall_13162965d1fe7aa3: function(e2, n2, t2) {
      Uint8Array.prototype.set.call(U(e2, n2), t2);
    }, __wbg_push_c9f4893fc209f768: function(e2, n2) {
      return e2.push(n2);
    }, __wbg_putImageData_4c8f5c533216d0a0: function() {
      return B(function(e2, n2, t2, r2) {
        e2.putImageData(n2, t2, r2);
      }, arguments);
    }, __wbg_queueMicrotask_1e8503a8a690f0a3: function(e2) {
      return e2.queueMicrotask;
    }, __wbg_queueMicrotask_4a1a4d8dd332373b: function(e2) {
      queueMicrotask(e2);
    }, __wbg_recordPanic_091dbd2977d476be: function(e2, n2) {
      (0, l.Z7)($(e2, n2));
    }, __wbg_remove_directory_102083aed266b969: function() {
      return B(function(e2, n2) {
        return e2.remove_directory(n2);
      }, arguments);
    }, __wbg_rename_5aff0c4930cedf4b: function() {
      return B(function(e2, n2, t2) {
        return e2.rename(n2, t2);
      }, arguments);
    }, __wbg_requestTextInput_d709bbbc41c41088: function() {
      return B(function(e2, n2) {
        return (0, b.D)($(e2, n2));
      }, arguments);
    }, __wbg_resolve_dbf78ab4942478b0: function(e2) {
      return Promise.resolve(e2);
    }, __wbg_setVolume_408eb0edd610a3d8: function(e2, n2) {
      e2.setVolume(n2);
    }, __wbg_set_2793479888329cb6: function() {
      return B(function(e2, n2, t2) {
        return Reflect.set(e2, n2, t2);
      }, arguments);
    }, __wbg_set_bb90380e3850b873: function() {
      return B(function(e2, n2, t2) {
        return e2.set(n2, t2);
      }, arguments);
    }, __wbg_set_feb3714f475485ba: function(e2, n2, t2) {
      e2.set(U(n2, t2));
    }, __wbg_set_height_ae0610d318c3428c: function(e2, n2) {
      e2.height = n2 >>> 0;
    }, __wbg_set_width_5f89a551b5472887: function(e2, n2) {
      e2.width = n2 >>> 0;
    }, __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: function() {
      let e2 = typeof globalThis > "u" ? void 0 : globalThis;
      return P(e2) ? 0 : I(e2);
    }, __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: function() {
      let e2 = t.g === void 0 ? void 0 : t.g;
      return P(e2) ? 0 : I(e2);
    }, __wbg_static_accessor_SELF_53bb20457401453d: function() {
      let e2 = typeof self > "u" ? void 0 : self;
      return P(e2) ? 0 : I(e2);
    }, __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: function() {
      let e2 = typeof window > "u" ? void 0 : window;
      return P(e2) ? 0 : I(e2);
    }, __wbg_stop_644f26eb53a234fb: function(e2, n2) {
      e2.stop(n2 >>> 0);
    }, __wbg_storage_13506ec3e184de47: function() {
      return B(function(e2, n2) {
        return e2.storage(n2);
      }, arguments);
    }, __wbg_stringify_0a0fbf2ef722380a: function() {
      return B(function(e2) {
        return JSON.stringify(e2);
      }, arguments);
    }, __wbg_subarray_58f388a9247ac0bb: function(e2, n2, t2) {
      return e2.subarray(n2 >>> 0, t2 >>> 0);
    }, __wbg_then_656f253a5dd7d8ea: function(e2, n2, t2) {
      return e2.then(n2, t2);
    }, __wbg_then_e3f7f2d365708be8: function(e2, n2) {
      return e2.then(n2);
    }, __wbg_update_file_9c06865e0b5bdef2: function() {
      return B(function(e2, n2, t2, r2) {
        return e2.update_file(n2, t2 >>> 0, r2);
      }, arguments);
    }, __wbg_vibrate_057c915cfb33ae47: function(e2, n2, t2) {
      e2.vibrate(n2, t2);
    }, __wbg_vibrate_51fd3db3a9ec010c: function(e2, n2) {
      return e2.vibrate(n2 >>> 0);
    }, __wbg_warn_1fa70cf6da720ec0: function(e2, n2, t2, r2) {
      console.warn(e2, n2, t2, r2);
    }, __wbg_warn_228ff2257384d295: function(e2) {
      console.warn(e2);
    }, __wbg_width_babc5dc7654771b1: function(e2) {
      return e2.width;
    }, __wbindgen_generic_0000000000000001: function(e2, n2) {
      return V(e2, n2, x);
    }, __wbindgen_generic_0000000000000002: function(e2, n2) {
      return function(a2, b2, e3) {
        let n3 = { a: a2, b: b2, cnt: 1 }, t2 = (...r2) => {
          n3.cnt++;
          try {
            return e3(n3.a, n3.b, ...r2);
          } finally {
            t2._wbg_cb_unref();
          }
        };
        return t2._wbg_cb_unref = () => {
          if (--n3.cnt === 0) ne.__wbindgen_destroy_closure(n3.a, n3.b), n3.a = 0, M.unregister(n3);
        }, M.register(t2, n3, n3), t2;
      }(e2, n2, S);
    }, __wbindgen_generic_0000000000000003: function(e2, n2) {
      return V(e2, n2, v);
    }, __wbindgen_generic_0000000000000004: function(e2, n2) {
      return V(e2, n2, j);
    }, __wbindgen_generic_0000000000000005: function(e2, n2) {
      return V(e2, n2, R);
    }, __wbindgen_generic_0000000000000006: function(e2) {
      return e2;
    }, __wbindgen_generic_0000000000000007: function(e2, n2) {
      return $(e2, n2);
    }, __wbindgen_init_externref_table: function() {
      let e2 = ne.__wbindgen_externrefs;
      e2.set(0, void 0), e2.set(1024, void 0), e2.set(1025, null), e2.set(1026, true), e2.set(1027, false);
    } }, "./snippets/wie-web-92a55456dcc2394a/inline0.js": r };
  }
  function S(e2, n2, t2) {
    return ne.wasm_bindgen_43dedcc4edd9221d___convert__closures_____invoke___wasm_bindgen_43dedcc4edd9221d___JsValue__bool__true__1_(e2, n2, t2) !== 0;
  }
  function v(e2, n2, t2) {
    let r2 = ne.wasm_bindgen_43dedcc4edd9221d___convert__closures_____invoke___js_sys_5f11d93f0c31e789___Array__core_7b476b887dbed0b8___result__Result_____wasm_bindgen_43dedcc4edd9221d___JsError___true_(e2, n2, t2);
    if (r2[1]) throw N(r2[0]);
  }
  function j(e2, n2, t2) {
    let r2 = ne.wasm_bindgen_43dedcc4edd9221d___convert__closures_____invoke___wasm_bindgen_43dedcc4edd9221d___JsValue__core_7b476b887dbed0b8___result__Result_____wasm_bindgen_43dedcc4edd9221d___JsError___true_(e2, n2, t2);
    if (r2[1]) throw N(r2[0]);
  }
  function R(e2, n2, t2) {
    let r2 = ne.wasm_bindgen_43dedcc4edd9221d___convert__closures_____invoke___js_sys_5f11d93f0c31e789___Array__core_7b476b887dbed0b8___result__Result_____wasm_bindgen_43dedcc4edd9221d___JsError___true__20(e2, n2, t2);
    if (r2[1]) throw N(r2[0]);
  }
  function x(e2, n2, t2) {
    let r2 = ne.wasm_bindgen_43dedcc4edd9221d___convert__closures_____invoke___bool__core_7b476b887dbed0b8___result__Result_____wasm_bindgen_43dedcc4edd9221d___JsError___true_(e2, n2, t2);
    if (r2[1]) throw N(r2[0]);
  }
  let T = typeof FinalizationRegistry > "u" ? { register: () => {
  }, unregister: () => {
  } } : new FinalizationRegistry((e2) => ne.__wbg_importedappmetadata_free(e2, 1)), O = typeof FinalizationRegistry > "u" ? { register: () => {
  }, unregister: () => {
  } } : new FinalizationRegistry((e2) => ne.__wbg_wieweb_free(e2, 1));
  function I(e2) {
    let n2 = ne.__externref_table_alloc();
    return ne.__wbindgen_externrefs.set(n2, e2), n2;
  }
  let M = typeof FinalizationRegistry > "u" ? { register: () => {
  }, unregister: () => {
  } } : new FinalizationRegistry((e2) => ne.__wbindgen_destroy_closure(e2.a, e2.b));
  function D(e2) {
    switch (typeof e2) {
      case "number":
      case "boolean":
      case "undefined":
        return `${e2}`;
      case "string":
        return JSON.stringify(e2);
      case "bigint":
        return `${e2}n`;
      case "symbol":
        return e2.description !== void 0 ? `Symbol(${e2.description})` : "Symbol";
      case "function":
        return "string" == typeof e2.name && e2.name !== "" ? `Function(${e2.name})` : "Function";
      case "object": {
        if (e2 === null) return "null";
        if (Array.isArray(e2)) return "[" + Array.from(e2, D).join(", ") + "]";
        if (e2 instanceof Error) return `${e2.name}: ${e2.message}
${e2.stack}`;
        let n2 = toString.call(e2), t2 = /\[object ([^\]]+)\]/.exec(n2)?.[1];
        if (t2 === void 0) return n2;
        if (t2 === "Object") try {
          return "Object(" + JSON.stringify(e2) + ")";
        } catch {
          return "Object";
        }
        return t2;
      }
    }
  }
  function U(e2, n2) {
    return e2 >>>= 0, J().subarray(+e2, +e2 + n2);
  }
  let W = null;
  function E() {
    if (W === null || W.buffer.detached === true || W.buffer.detached === void 0 && W.buffer !== ne.memory.buffer) W = new DataView(ne.memory.buffer);
    return W;
  }
  let C = null;
  function $(e2, n2) {
    return e2 >>>= 0, Z(J().subarray(e2, e2 + n2));
  }
  let F = null;
  function J() {
    if (F === null || F.byteLength === 0) F = new Uint8Array(ne.memory.buffer);
    return F;
  }
  let L = null;
  function B(e2, n2) {
    try {
      return e2.apply(this, n2);
    } catch (e3) {
      let n3 = I(e3);
      ne.__wbindgen_exn_store(n3);
    }
  }
  function P(e2) {
    return e2 == null;
  }
  function V(a2, b2, e2) {
    let n2 = { a: a2, b: b2, cnt: 1 }, t2 = (...r2) => {
      n2.cnt++;
      let _2 = n2.a;
      n2.a = 0;
      try {
        return e2(_2, n2.b, ...r2);
      } finally {
        n2.a = _2, t2._wbg_cb_unref();
      }
    };
    return t2._wbg_cb_unref = () => {
      if (--n2.cnt === 0) ne.__wbindgen_destroy_closure(n2.a, n2.b), n2.a = 0, M.unregister(n2);
    }, M.register(t2, n2, n2), t2;
  }
  function q(e2, n2) {
    let t2 = n2(+e2.length, 1) >>> 0;
    return J().set(e2, +t2), X = e2.length, t2;
  }
  function z(e2, n2, t2) {
    if (t2 === void 0) {
      let t3 = Q.encode(e2), r3 = n2(t3.length, 1) >>> 0;
      return J().subarray(r3, r3 + t3.length).set(t3), X = t3.length, r3;
    }
    let r2 = e2.length, _2 = n2(r2, 1) >>> 0, o2 = J(), i2 = 0;
    for (; i2 < r2; i2++) {
      let n3 = e2.charCodeAt(i2);
      if (n3 > 127) break;
      o2[_2 + i2] = n3;
    }
    if (i2 !== r2) {
      if (i2 !== 0) e2 = e2.slice(i2);
      _2 = t2(_2, r2, r2 = i2 + e2.length * 3, 1) >>> 0;
      let n3 = J().subarray(_2 + i2, _2 + r2), o3 = Q.encodeInto(e2, n3);
      i2 += o3.written, _2 = t2(_2, r2, i2, 1) >>> 0;
    }
    return X = i2, _2;
  }
  function N(e2) {
    let n2 = ne.__wbindgen_externrefs.get(e2);
    return ne.__externref_table_dealloc(e2), n2;
  }
  let K = new TextDecoder("utf-8", { ignoreBOM: true });
  K.decode();
  let H = 2146435072, G = 0;
  function Z(e2) {
    G += e2.length;
    if (G >= H) (K = new TextDecoder("utf-8", { ignoreBOM: true })).decode(), G = e2.length;
    return K.decode(e2);
  }
  let Q = new TextEncoder();
  if (!("encodeInto" in Q)) Q.encodeInto = function(e2, n2) {
    let t2 = Q.encode(e2);
    n2.set(t2);
    return { read: e2.length, written: t2.length };
  };
  let X = 0, Y, ee, ne;
  function te(e2, n2) {
    return ee = e2, ne = e2.exports, Y = n2, W = null, C = null, F = null, L = null, ne.__wbindgen_start(), ne;
  }
  let re;
  async function _e(e2) {
    if (ne !== void 0) return ne;
    if (re === void 0) (re = async function(e3) {
      if (e3 !== void 0) Object.getPrototypeOf(e3) === Object.prototype ? { module_or_path: e3 } = e3 : console.warn("using deprecated parameters for the initialization function; pass a single object instead");
      if (e3 === void 0) e3 = new URL(t(466), t.b);
      let n2 = k();
      if ("string" == typeof e3 || "function" == typeof Request && e3 instanceof Request || "function" == typeof URL && e3 instanceof URL) e3 = fetch(e3);
      let { instance: r2, module: _2 } = await async function(e4, n3) {
        if ("function" == typeof Response && e4 instanceof Response) {
          if (!e4.ok) throw Error(`failed to fetch Wasm: ${e4.status} ${e4.statusText} fetching '${e4.url}'`);
          if ("function" == typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(e4, n3);
          } catch (n4) {
            if (function(e5) {
              switch (e5) {
                case "basic":
                case "cors":
                case "default":
                  return true;
              }
              return false;
            }(e4.type) && e4.headers.get("Content-Type") !== "application/wasm") console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", n4);
            else throw n4;
          }
          let t2 = await e4.arrayBuffer();
          return await WebAssembly.instantiate(t2, n3);
        } else {
          let t2 = await WebAssembly.instantiate(e4, n3);
          return t2 instanceof WebAssembly.Instance ? { instance: t2, module: e4 } : t2;
        }
      }(await e3, n2);
      return te(r2, _2);
    }(e2)).catch(() => {
      re = void 0;
    });
    return re;
  }
} }]);
