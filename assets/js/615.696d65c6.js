"use strict";
(Array.isArray(self.webpackChunk) ? self.webpackChunk : self.webpackChunk = []).push([[615], { 615(e, t, s) {
  s.a(e, async (e2, n) => {
    try {
      s.r(t);
      var r = s(515), a = s(181), i = s(906), u = s(755), o = s(233);
      let e3 = await (0, r.Ay)();
      (0, o.Rc)(() => e3.memory), s.d(t, ["startWasmSession", 0, (e4, t2, s2, n2, f, c, d, l = false) => {
        if (u.Gf) throw u.Gf;
        a.Rr().setFingerprint(["{{ default }}", (0, r.PM)(t2, s2), e4]);
        let p = document.getElementById("canvas");
        p.width = 240, p.height = 320;
        let m = d?.audio ?? new i.Y$();
        (0, o.$J)(s2), (0, o.n9)(true);
        let y;
        try {
          y = new r.e5(t2, s2, n2, p, f, m, () => {
            queueMicrotask(() => {
              g && S();
            });
          }, d);
        } catch (e5) {
          m.dispose();
          throw u.Gf ?? e5;
        }
        let h = /* @__PURE__ */ new Set(), k = true, w = true, g = false, v = false, A = false, G = true, _, F, q = () => {
          cancelAnimationFrame(_), clearTimeout(F);
        }, T = (e5) => {
          if (!(!k || v || u.Gf)) try {
            e5();
          } catch (e6) {
            A = (0, u.Wf)(e6), v = true, q();
            let t3 = u.Gf ?? e6;
            c({ type: "error", message: String(t3), cause: t3 });
          }
        }, b = () => {
          for (let e5 of h) y.key_up(e5);
          h.clear();
        }, x = { async key(e5, t3) {
          if (w || l) return;
          T(() => {
            t3 && !h.has(e5) ? (y.key_down(e5), h.add(e5)) : !t3 && h.delete(e5) && y.key_up(e5);
          });
        }, async releaseKeys() {
          T(b);
        }, suspend(e5) {
          T(() => {
            l = e5, b(), q(), c({ type: "suspended", suspended: l }), l || (G = true, _ = requestAnimationFrame(C));
          });
        }, async stop() {
          if (!k) return;
          k = false, (0, o.aM)(), (0, o.n9)(false), q(), A || u.Gf ? m.dispose() : y.free(), c({ type: "stopped", failed: false });
        } }, S = (e5 = false) => {
          if (!l) {
            if ((0, o.gQ)()) {
              e5 || (F = setTimeout(S, 100));
              return;
            }
            T(() => {
              if (e5 && !y.frame() && !G) return;
              clearTimeout(F), G = false;
              let t3 = performance.now(), s3 = y.tick(), n3 = globalThis.__tickStats ??= { n: 0, total: 0, max: 0 }, r2 = performance.now() - t3;
              n3.n++, n3.total += r2;
              if (r2 > n3.max) n3.max = r2;
              (0, o.Z5)();
              if (y.is_exited()) {
                x.stop();
                return;
              }
              if (w && !y.is_preparing()) w = false, c({ type: "ready" });
              s3 === 0 ? G = true : s3 !== void 0 && (F = setTimeout(S, s3));
            });
          }
        }, C = () => {
          g = true, S(true), !k || l || v || u.Gf || (_ = requestAnimationFrame(C));
        };
        return c({ type: "suspended", suspended: l }), l || (_ = requestAnimationFrame(() => {
          _ = requestAnimationFrame(C);
        })), x;
      }]), n();
    } catch (e3) {
      n(e3);
    }
  }, 1);
} }]);
