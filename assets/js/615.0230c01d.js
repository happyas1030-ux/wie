"use strict";
(Array.isArray(self.webpackChunk) ? self.webpackChunk : self.webpackChunk = []).push([[615], { 615(e, s, t) {
  t.a(e, async (e2, r) => {
    try {
      t.r(s);
      var n = t(515), a = t(181), i = t(906), u = t(755), f = t(233);
      let e3 = await (0, n.Ay)();
      (0, f.Rc)(() => e3.memory), t.d(s, ["startWasmSession", 0, (e4, s2, t2, r2, d, c, o, l = false) => {
        if (u.Gf) throw u.Gf;
        a.Rr().setFingerprint(["{{ default }}", (0, n.PM)(s2, t2), e4]);
        let p = document.getElementById("canvas");
        p.width = 240, p.height = 320;
        let y = o?.audio ?? new i.Y$();
        (0, f.$J)(t2), (0, f.n9)(true);
        let m;
        try {
          m = new n.e5(s2, t2, r2, p, d, y, () => {
            queueMicrotask(() => {
              v && M();
            });
          }, o);
        } catch (e5) {
          y.dispose();
          throw u.Gf ?? e5;
        }
        let h = /* @__PURE__ */ new Set(), k = true, w = true, v = false, A = false, g = false, G = true, F, q, _ = () => {
          cancelAnimationFrame(F), clearTimeout(q);
        }, T = (e5) => {
          if (!(!k || A || u.Gf)) try {
            e5();
          } catch (e6) {
            g = (0, u.Wf)(e6), A = true, _();
            let s3 = u.Gf ?? e6;
            c({ type: "error", message: String(s3), cause: s3 });
          }
        }, b = () => {
          for (let e5 of h) m.key_up(e5);
          h.clear();
        }, C = { async key(e5, s3) {
          if (w || l) return;
          T(() => {
            s3 && !h.has(e5) ? (m.key_down(e5), h.add(e5)) : !s3 && h.delete(e5) && m.key_up(e5);
          });
        }, async releaseKeys() {
          T(b);
        }, suspend(e5) {
          T(() => {
            l = e5, b(), _(), c({ type: "suspended", suspended: l }), l || (G = true, F = requestAnimationFrame(S));
          });
        }, async stop() {
          if (!k) return;
          k = false, (0, f.aM)(), (0, f.n9)(false), _(), g || u.Gf ? y.dispose() : m.free(), c({ type: "stopped", failed: false });
        } }, M = (e5 = false) => {
          if (!l) {
            if ((0, f.gQ)()) {
              e5 || (q = setTimeout(M, 100));
              return;
            }
            T(() => {
              if (e5 && !m.frame() && !G) return;
              clearTimeout(q), G = false;
              let s3 = m.tick();
              (0, f.Z5)();
              if (m.is_exited()) {
                C.stop();
                return;
              }
              if (w && !m.is_preparing()) w = false, c({ type: "ready" });
              s3 === 0 ? G = true : s3 !== void 0 && (q = setTimeout(M, s3));
            });
          }
        }, S = () => {
          v = true, M(true), !k || l || A || u.Gf || (F = requestAnimationFrame(S));
        };
        return c({ type: "suspended", suspended: l }), l || (F = requestAnimationFrame(() => {
          F = requestAnimationFrame(S);
        })), C;
      }]), r();
    } catch (e3) {
      r(e3);
    }
  }, 1);
} }]);
