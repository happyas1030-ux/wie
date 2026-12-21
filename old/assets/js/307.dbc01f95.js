"use strict";
(Array.isArray(self.webpackChunk) ? self.webpackChunk : self.webpackChunk = []).push([[307], { 307(e, t, s) {
  s.r(t), s.d(t, { initializeWie: () => a });
  var r = s(536), i = s(379);
  class n {
    sessionId;
    onError;
    commands = Promise.resolve();
    closing = false;
    stopping;
    failure;
    guestTime = 0;
    sampledAt = 0;
    lastTime = 0;
    suspended = true;
    constructor(e2, t2) {
      this.sessionId = e2, this.onError = t2;
    }
    send(e2, t2) {
      if (this.closing) return Promise.reject(Error("App session has stopped"));
      if (this.failure !== void 0) return Promise.reject(this.failure);
      let s2 = this.commands.then(() => (0, r.lA)(e2, { sessionId: this.sessionId, ...t2 }));
      return this.commands = s2.then(() => {
      }, (e3) => {
        let t3 = this.failure === void 0;
        this.failure ??= e3;
        if (t3 && !this.closing) this.onError(e3);
      }), s2;
    }
    storage(e2) {
      return this.send("guest_storage", { request: e2 });
    }
    audio = { play: (e2, t2, s2, r2) => {
      let i2 = s2.map((e3) => e3[1] === "midi" ? { time: e3[0], kind: "midi", data: Array.from(e3[2]) } : { time: e3[0], kind: "wave", channels: e3[2], samplingRate: e3[3], samples: Array.from(e3[4]) });
      this.send("guest_audio", { command: { type: "play", handle: e2, duration: t2, events: i2, repeat: r2 } }).catch(() => {
      });
    }, stop: (e2) => {
      this.send("guest_audio", { command: { type: "stop", handle: e2 } }).catch(() => {
      });
    }, setVolume: (e2) => {
      this.send("guest_audio", { command: { type: "volume", volume: e2 } }).catch(() => {
      });
    }, dispose: () => {
      this.closing = true;
    } };
    vibrate(e2, t2) {
      this.send("guest_vibrate", { durationMs: e2, intensity: t2 }).catch(() => {
      });
    }
    lifecycle(e2) {
      this.guestTime = Math.max(this.lastTime, e2.guestTimeMs), this.sampledAt = performance.now(), this.suspended = e2.suspended;
    }
    now() {
      return this.lastTime = Math.max(this.lastTime, this.guestTime + (this.suspended ? 0 : performance.now() - this.sampledAt)), this.lastTime;
    }
    stop() {
      return this.closing = true, this.stopping ??= this.commands.then(async () => {
        await (0, r.lA)("stop_app", { sessionId: this.sessionId });
        if (this.failure !== void 0) throw this.failure;
      }), this.stopping;
    }
  }
  let a = async () => {
    let e2 = await (0, r.lA)("runtime_kind"), t2 = e2 === "wasm" ? await Promise.all([s.e(515), s.e(615)]).then(() => s(615)) : void 0;
    return { rendering: e2 === "wasm" ? "canvas" : "native", async listApps() {
      return (await (0, r.lA)("list_apps")).map((e3) => ({ ...e3, icon: e3.icon?.length ? new Blob([Uint8Array.from(e3.icon).buffer]) : void 0 }));
    }, async importApp(e3) {
      let t3 = Array.from(new Uint8Array(await e3.arrayBuffer()));
      await (0, r.lA)("import_app", { filename: e3.name, bytes: t3 });
    }, async packJ2meSuite(e3, t3) {
      let [s2, i2] = await Promise.all([e3.arrayBuffer(), t3.arrayBuffer()]);
      return Uint8Array.from(await (0, r.lA)("pack_j2me_suite", { jadFilename: e3.name, jad: Array.from(new Uint8Array(s2)), jarFilename: t3.name, jar: Array.from(new Uint8Array(i2)) }));
    }, async installAdditionalArchive(e3, t3) {
      let s2 = Array.from(new Uint8Array(await t3.arrayBuffer()));
      await (0, r.lA)("install_additional_archive", { id: e3, filename: t3.name, bytes: s2 });
    }, deleteApp(e3) {
      return (0, r.lA)("delete_app", { id: e3 });
    }, deleteAppStorage(e3) {
      return (0, r.lA)("delete_app_storage", { id: e3 });
    }, readSettings() {
      return (0, r.lA)("read_settings");
    }, writeSettings(e3) {
      return (0, r.lA)("write_settings", { settings: e3 });
    }, async startApp(id, e3) {
      if (t2) {
        let i2, a3, o2, l2, d2 = false, u2, p2 = new Promise((e4) => {
          u2 = e4;
        }), c = (t3) => {
          if (!d2) {
            if (t3.type === "error" || t3.type === "stopped") d2 = true;
            e3(t3);
          }
        }, m = new r.c3((e4) => {
          e4.type === "lifecycle" ? (o2 = e4, i2?.lifecycle(e4), a3?.suspend(e4.suspended), u2()) : (e4.type === "warning" || u2(), c(e4));
        }), f = await (0, r.lA)("start_app", { id, events: m });
        if (f === null) {
          c({ type: "stopped", failed: true });
          return;
        }
        i2 = new n(f.sessionId, (e4) => {
          l2 ??= e4;
          if (a3) c({ type: "error", message: String(e4), cause: e4 });
        });
        try {
          await p2;
          if (d2) return;
          if (l2 !== void 0) throw l2;
          i2.lifecycle(o2);
          let e4 = await fetch(new URL(s(341), s.b));
          if (!e4.ok) throw Error(`Failed to load font: ${e4.status} ${e4.statusText}`);
          let r2 = new Uint8Array(await e4.arrayBuffer());
          if (d2) return;
          if (l2 !== void 0) throw l2;
          let n2 = f.additionalArchives.map((e5) => new Uint8Array(e5)), u3 = t2.startWasmSession(id, f.filename, new Uint8Array(f.bytes), n2, r2, c, i2, o2.suspended);
          a3 = u3;
          let m2;
          return { key: u3.key, releaseKeys: u3.releaseKeys, stop() {
            return m2 ??= (async () => {
              try {
                await u3.stop();
              } finally {
                await i2.stop();
              }
            })();
          } };
        } catch (e4) {
          await i2.stop().catch(() => {
          });
          throw e4;
        }
      }
      let a2 = false, o, l = new r.c3((t3) => {
        if (!a2) {
          if (t3.type === "textInput") {
            (0, i.D)(t3.initial).then((e4) => p("text_input", { text: e4 })).catch((t4) => e3({ type: "error", message: String(t4), cause: t4 }));
            return;
          }
          if (t3.type === "stopped") a2 = true;
          e3(t3);
        }
      }), d = await (0, r.lA)("start_app", { id, events: l });
      if (d === null) {
        e3({ type: "stopped", failed: true });
        return;
      }
      let u = Promise.resolve(), p = (e4, t3 = {}) => {
        let s2 = u.then(() => {
          if (!a2) return (0, r.lA)(e4, { sessionId: d, ...t3 });
        });
        return u = s2.catch(() => {
        }), s2;
      };
      return { key(e4, t3) {
        return o ? Promise.resolve() : p("key_event", { key: e4, pressed: t3 });
      }, releaseKeys() {
        return o ? Promise.resolve() : p("release_keys");
      }, stop() {
        return o ??= p("stop_app").then(() => {
          a2 = true;
        });
      } };
    } };
  };
}, 341(e, t, s) {
  e.exports = s.p + "assets/font/neodgm.3a7207c2.ttf";
} }]);
