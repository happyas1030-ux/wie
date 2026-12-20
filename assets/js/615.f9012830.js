"use strict";
(Array.isArray(self.webpackChunk) ? self.webpackChunk : self.webpackChunk = []).push([[615], { 615(e, t, s) {
  s.a(e, async (e2, n) => {
    try {
      s.r(t);
      var r = s(515), a = s(181), i = s(906), o = s(755), u = s(760), f = s(233);
      let e3 = await (0, r.Ay)();
      (0, f.Rc)(() => e3.memory), s.d(t, ["startWasmSession", 0, (e4, t2, s2, n2, c, d, l, p = false) => {
        if (o.Gf) throw o.Gf;
        a.Rr().setFingerprint(["{{ default }}", (0, r.PM)(t2, s2), e4]);
        let m = document.getElementById("canvas");
        m.width = 240, m.height = 320;
        let y = l?.audio ?? new i.Y$();
        (0, f.$J)(s2), (0, f.n9)(true);
        let h;
        try {
          h = new r.e5(t2, s2, n2, m, c, y, () => {
            queueMicrotask(() => {
              g && C();
            });
          }, l);
        } catch (e5) {
          y.dispose();
          throw o.Gf ?? e5;
        }
        let k = /* @__PURE__ */ new Set(), w = true, v = true, g = false, A = false, G = false, _ = true, F = 0, q, T, b = () => {
          cancelAnimationFrame(q), clearTimeout(T);
        }, x = (e5) => {
          if (!(!w || A || o.Gf)) try {
            e5();
          } catch (e6) {
            G = (0, o.Wf)(e6), A = true, b();
            let t3 = o.Gf ?? e6;
            d({ type: "error", message: String(t3), cause: t3 });
          }
        }, M = () => {
          for (let e5 of k) h.key_up(e5);
          k.clear();
        }, S = { async key(e5, t3) {
          if (v || p) return;
          x(() => {
            t3 && !k.has(e5) ? (h.key_down(e5), k.add(e5)) : !t3 && k.delete(e5) && h.key_up(e5);
          });
        }, async releaseKeys() {
          x(M);
        }, suspend(e5) {
          x(() => {
            p = e5, M(), b(), d({ type: "suspended", suspended: p }), p || (_ = true, q = requestAnimationFrame(R));
          });
        }, async stop() {
          if (!w) return;
          w = false, (0, f.aM)(), (0, f.n9)(false), b(), G || o.Gf ? y.dispose() : h.free(), d({ type: "stopped", failed: false });
        } }, C = (e5 = false) => {
          if (!p) {
            if ((0, f.gQ)()) {
              e5 || (T = setTimeout(C, 100));
              return;
            }
            x(() => {
              let t3 = e5 && (0, u.dM)() && (F++ & 1) == 1;
              if (e5 && (t3 || !h.frame()) && !_) return;
              clearTimeout(T), _ = false;
              let s3 = performance.now(), n3 = h.tick(), r2 = globalThis.__tickStats ??= { n: 0, total: 0, max: 0 }, a2 = performance.now() - s3;
              r2.n++, r2.total += a2;
              if (a2 > r2.max) r2.max = a2;
              (0, f.Z5)();
              if (h.is_exited()) {
                S.stop();
                return;
              }
              if (v && !h.is_preparing()) v = false, d({ type: "ready" });
              n3 === 0 ? _ = true : n3 !== void 0 && (T = setTimeout(C, n3));
            });
          }
        }, R = () => {
          g = true, C(true), !w || p || A || o.Gf || (q = requestAnimationFrame(R));
        };
        return d({ type: "suspended", suspended: p }), p || (q = requestAnimationFrame(() => {
          q = requestAnimationFrame(R);
        })), S;
      }]), n();
    } catch (e3) {
      n(e3);
    }
  }, 1);
} }]);
