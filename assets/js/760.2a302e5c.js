"use strict";
(Array.isArray(self.webpackChunk) ? self.webpackChunk : self.webpackChunk = []).push([[760], { 760(n, e, t) {
  t.d(e, { D: () => s });
  var i = t(536), r;
  class a extends class {
  } {
    constructor(n2) {
      super(n2);
    }
    static async new(n2, e2, t2) {
      return r("plugin:image|new", { rgba: n2, width: e2, height: t2 }).then((n3) => new a(n3));
    }
    static async fromBytes(n2) {
      return r("plugin:image|from_bytes", { bytes: n2 }).then((n3) => new a(n3));
    }
    static async fromPath(n2) {
      return r("plugin:image|from_path", { path: n2 }).then((n3) => new a(n3));
    }
    async rgba() {
      return r("plugin:image|rgba", { rid: this.rid }).then((n2) => new Uint8Array(n2));
    }
    async size() {
      return r("plugin:image|size", { rid: this.rid });
    }
  }
  !function(n2) {
    n2.Nsis = "nsis", n2.Msi = "msi", n2.Deb = "deb", n2.Rpm = "rpm", n2.AppImage = "appimage", n2.Pacman = "pacman", n2.App = "app";
  }({});
  let s = (n2) => new Promise((e2) => {
    let t2 = document.getElementById("text-input-dialog"), r2 = document.getElementById("text-input"), a2 = window.visualViewport, u = new AbortController(), s2 = () => t2.style.setProperty("--keyboard-inset", `${window.innerHeight - a2.height - a2.offsetTop}px`), p = (0, i.Kw)() ? async function(n3) {
      return (0, i.fW)("app", "back-button", n3);
    }(() => t2.close()) : void 0;
    r2.value = n2, t2.returnValue = "", a2.addEventListener("resize", s2, { signal: u.signal }), a2.addEventListener("scroll", s2, { signal: u.signal }), t2.addEventListener("close", () => {
      u.abort(), p?.then((n3) => n3.unregister()), e2(t2.returnValue === "confirm" ? r2.value : null);
    }, { once: true }), s2(), t2.showModal();
  });
} }]);
