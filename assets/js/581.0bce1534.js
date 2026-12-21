"use strict";
(Array.isArray(self.webpackChunk) ? self.webpackChunk : self.webpackChunk = []).push([[581], { 796(e, n, t) {
  e.exports = t.p + "1d5ff789dd788319d43d.wasm";
}, 581(e, n, t) {
  t.r(n), t.d(n, { $g: () => l, As: () => c, Ay: () => ee, EX: () => _, HJ: () => o, I6: () => I, JO: () => f, QL: () => u, QR: () => V, Qf: () => y, R8: () => b, Te: () => L, Uz: () => k, Xh: () => d, Xt: () => w, aP: () => m, ck: () => r, d$: () => g, eA: () => h, gY: () => A, gt: () => v, iU: () => i, ih: () => s, jF: () => x, pD: () => a, pk: () => W, sP: () => p, set_game_speed: () => j, uf: () => T, uv: () => R, xy: () => O });
  function o(e2) {
    let n2, t2;
    try {
      let o2 = P(e2, Y.__wbindgen_malloc), r2 = H, i2 = Y.mm_app_id(o2, r2);
      return n2 = i2[0], t2 = i2[1], S(i2[0], i2[1]);
    } finally {
      Y.__wbindgen_free(n2, t2, 1);
    }
  }
  function r() {
    let e2 = Y.mm_bgm_events();
    var n2 = M(e2[0], e2[1]).slice();
    return Y.__wbindgen_free(e2[0], e2[1] * 1, 1), n2;
  }
  function i(e2) {
    let n2 = function(e3, n3) {
      let t3 = n3(e3.length * 4, 4) >>> 0;
      return function() {
        if (B === null || B.byteLength === 0) B = new Uint32Array(Y.memory.buffer);
        return B;
      }().set(e3, t3 / 4), H = e3.length, t3;
    }(e2, Y.__wbindgen_malloc), t2 = H;
    Y.mm_bgm_set_sizes(n2, t2);
  }
  function _(e2) {
    let n2, t2;
    try {
      let o2 = P(e2, Y.__wbindgen_malloc), r2 = H, i2 = Y.mm_carrier(o2, r2);
      return n2 = i2[0], t2 = i2[1], S(i2[0], i2[1]);
    } finally {
      Y.__wbindgen_free(n2, t2, 1);
    }
  }
  function c(e2) {
    let n2 = P(e2, Y.__wbindgen_malloc), t2 = H, o2 = Y.mm_erase_save(n2, t2);
    if (o2[2]) throw F(o2[1]);
    return o2[0] >>> 0;
  }
  function s(e2) {
    let n2 = P(e2, Y.__wbindgen_malloc), t2 = H, o2 = Y.mm_export_save(n2, t2);
    if (o2[3]) throw F(o2[2]);
    var r2 = M(o2[0], o2[1]).slice();
    return Y.__wbindgen_free(o2[0], o2[1] * 1, 1), r2;
  }
  function u(e2) {
    Y.mm_hold_clock(e2);
  }
  function f(e2) {
    let n2 = P(e2, Y.__wbindgen_malloc), t2 = H, o2 = Y.mm_icon(n2, t2);
    var r2 = M(o2[0], o2[1]).slice();
    return Y.__wbindgen_free(o2[0], o2[1] * 1, 1), r2;
  }
  function l(e2) {
    let n2 = P(e2, Y.__wbindgen_malloc), t2 = H, o2 = Y.mm_import_save(n2, t2);
    if (o2[2]) throw F(o2[1]);
    return o2[0] >>> 0;
  }
  function a(e2, n2) {
    Y.mm_key(e2, n2);
  }
  function d() {
    let e2, n2;
    try {
      let t2 = Y.mm_last_error();
      return e2 = t2[0], n2 = t2[1], S(t2[0], t2[1]);
    } finally {
      Y.__wbindgen_free(e2, n2, 1);
    }
  }
  function m() {
    let e2, n2;
    try {
      let t2 = Y.mm_log();
      return e2 = t2[0], n2 = t2[1], S(t2[0], t2[1]);
    } finally {
      Y.__wbindgen_free(e2, n2, 1);
    }
  }
  function b(e2, n2, t2) {
    Y.mm_pointer(e2, n2, t2);
  }
  function w(e2) {
    let n2 = Y.mm_render_audio(e2);
    var t2 = M(n2[0], n2[1]).slice();
    return Y.__wbindgen_free(n2[0], n2[1] * 1, 1), t2;
  }
  function g() {
    return Y.mm_running() !== 0;
  }
  function p(e2) {
    Y.mm_set_speed(e2);
  }
  function h(e2) {
    Y.mm_set_touch(e2);
  }
  function y() {
    Y.mm_show_frame_again();
  }
  function A() {
    return Y.mm_sleep_hint_ms();
  }
  function k(e2, n2) {
    let t2, o2;
    try {
      let r2, i2, _2, c2;
      try {
        r2 = P(e2, Y.__wbindgen_malloc), i2 = H, _2 = z(n2, Y.__wbindgen_malloc, Y.__wbindgen_realloc), c2 = H;
      } catch (e3) {
        if (_2) Y.__wbindgen_free(_2, +c2, 1);
        if (r2) Y.__wbindgen_free(r2, +i2, 1);
        throw e3;
      }
      let s2 = Y.mm_start(r2, i2, _2, c2);
      return t2 = s2[0], o2 = s2[1], S(s2[0], s2[1]);
    } finally {
      Y.__wbindgen_free(t2, o2, 1);
    }
  }
  function v() {
    Y.mm_stop();
  }
  function x(e2) {
    let n2 = Y.mm_take_frame(e2);
    var t2 = M(n2[0], n2[1]).slice();
    return Y.__wbindgen_free(n2[0], n2[1] * 1, 1), t2;
  }
  function W() {
    let e2 = Y.mm_take_output();
    var n2 = M(e2[0], e2[1]).slice();
    return Y.__wbindgen_free(e2[0], e2[1] * 1, 1), n2;
  }
  function O(e2) {
    let n2, t2;
    try {
      let o2 = Y.mm_tick(e2);
      return n2 = o2[0], t2 = o2[1], S(o2[0], o2[1]);
    } finally {
      Y.__wbindgen_free(n2, t2, 1);
    }
  }
  function L() {
    return Y.mm_touch() !== 0;
  }
  function I() {
    return Y.mm_vfs_dirty_count() >>> 0;
  }
  function R(e2, n2) {
    let t2, o2, r2, i2;
    try {
      t2 = z(e2, Y.__wbindgen_malloc, Y.__wbindgen_realloc), o2 = H, r2 = P(n2, Y.__wbindgen_malloc), i2 = H;
    } catch (e3) {
      if (r2) Y.__wbindgen_free(r2, +i2, 1);
      if (t2) Y.__wbindgen_free(t2, +o2, 1);
      throw e3;
    }
    Y.mm_vfs_load(t2, o2, r2, i2);
  }
  function T() {
    let e2 = Y.mm_vfs_take_dirty();
    var n2 = M(e2[0], e2[1]).slice();
    return Y.__wbindgen_free(e2[0], e2[1] * 1, 1), n2;
  }
  function j(e2) {
    Y.set_game_speed(e2);
  }
  function U() {
    return { __proto__: null, "./wie_webmm_bg.js": { __proto__: null, __wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(e2) {
      return e2 === void 0;
    }, __wbg___wbindgen_throw_4c88d8bf264fd984: function(e2, n2) {
      throw Error(S(e2, n2));
    }, __wbg_now_463ac581d2fc7ea3: function() {
      return Date.now();
    }, __wbg_now_e7c6795a7f81e10f: function(e2) {
      return e2.now();
    }, __wbg_performance_7e4e4494fdc9d07a: function(e2) {
      return e2.performance;
    }, __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: function() {
      let e2 = typeof globalThis > "u" ? void 0 : globalThis;
      return $(e2) ? 0 : E(e2);
    }, __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: function() {
      let e2 = t.g === void 0 ? void 0 : t.g;
      return $(e2) ? 0 : E(e2);
    }, __wbg_static_accessor_SELF_53bb20457401453d: function() {
      let e2 = typeof self > "u" ? void 0 : self;
      return $(e2) ? 0 : E(e2);
    }, __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: function() {
      let e2 = typeof window > "u" ? void 0 : window;
      return $(e2) ? 0 : E(e2);
    }, __wbindgen_generic_0000000000000001: function(e2, n2) {
      return S(e2, n2);
    }, __wbindgen_init_externref_table: function() {
      let e2 = Y.__wbindgen_externrefs;
      e2.set(0, void 0), e2.set(1024, void 0), e2.set(1025, null), e2.set(1026, true), e2.set(1027, false);
    } } };
  }
  function E(e2) {
    let n2 = Y.__externref_table_alloc();
    return Y.__wbindgen_externrefs.set(n2, e2), n2;
  }
  function M(e2, n2) {
    return e2 >>>= 0, D().subarray(+e2, +e2 + n2);
  }
  function S(e2, n2) {
    return e2 >>>= 0, function(e3) {
      q += e3.length;
      if (q >= X) (Q = new TextDecoder("utf-8", { ignoreBOM: true })).decode(), q = e3.length;
      return Q.decode(e3);
    }(D().subarray(e2, e2 + n2));
  }
  let B = null, C = null;
  function D() {
    if (C === null || C.byteLength === 0) C = new Uint8Array(Y.memory.buffer);
    return C;
  }
  function $(e2) {
    return e2 == null;
  }
  function P(e2, n2) {
    let t2 = n2(+e2.length, 1) >>> 0;
    return D().set(e2, +t2), H = e2.length, t2;
  }
  function z(e2, n2, t2) {
    if (t2 === void 0) {
      let t3 = G.encode(e2), o3 = n2(t3.length, 1) >>> 0;
      return D().subarray(o3, o3 + t3.length).set(t3), H = t3.length, o3;
    }
    let o2 = e2.length, r2 = n2(o2, 1) >>> 0, i2 = D(), _2 = 0;
    for (; _2 < o2; _2++) {
      let n3 = e2.charCodeAt(_2);
      if (n3 > 127) break;
      i2[r2 + _2] = n3;
    }
    if (_2 !== o2) {
      if (_2 !== 0) e2 = e2.slice(_2);
      r2 = t2(r2, o2, o2 = _2 + e2.length * 3, 1) >>> 0;
      let n3 = D().subarray(r2 + _2, r2 + o2), i3 = G.encodeInto(e2, n3);
      _2 += i3.written, r2 = t2(r2, o2, _2, 1) >>> 0;
    }
    return H = _2, r2;
  }
  function F(e2) {
    let n2 = Y.__wbindgen_externrefs.get(e2);
    return Y.__externref_table_dealloc(e2), n2;
  }
  let Q = new TextDecoder("utf-8", { ignoreBOM: true });
  Q.decode();
  let X = 2146435072, q = 0, G = new TextEncoder();
  if (!("encodeInto" in G)) G.encodeInto = function(e2, n2) {
    let t2 = G.encode(e2);
    n2.set(t2);
    return { read: e2.length, written: t2.length };
  };
  let H = 0, J, N, Y;
  function K(e2, n2) {
    return N = e2, Y = e2.exports, J = n2, B = null, C = null, Y.__wbindgen_start(), Y;
  }
  function V(e2) {
    if (Y !== void 0) return Y;
    if (e2 !== void 0) Object.getPrototypeOf(e2) === Object.prototype ? { module: e2 } = e2 : console.warn("using deprecated parameters for `initSync()`; pass a single object instead");
    let n2 = U();
    if (!(e2 instanceof WebAssembly.Module)) e2 = new WebAssembly.Module(e2);
    return K(new WebAssembly.Instance(e2, n2), e2);
  }
  let Z;
  async function ee(e2) {
    if (Y !== void 0) return Y;
    if (Z === void 0) (Z = async function(e3) {
      if (e3 !== void 0) Object.getPrototypeOf(e3) === Object.prototype ? { module_or_path: e3 } = e3 : console.warn("using deprecated parameters for the initialization function; pass a single object instead");
      if (e3 === void 0) e3 = new URL(t(796), t.b);
      let n2 = U();
      if ("string" == typeof e3 || "function" == typeof Request && e3 instanceof Request || "function" == typeof URL && e3 instanceof URL) e3 = fetch(e3);
      let { instance: o2, module: r2 } = await async function(e4, n3) {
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
      return K(o2, r2);
    }(e2)).catch(() => {
      Z = void 0;
    });
    return Z;
  }
} }]);
