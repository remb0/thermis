const T = globalThis, G = T.ShadowRoot && (T.ShadyCSS === void 0 || T.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Y = /* @__PURE__ */ Symbol(), ie = /* @__PURE__ */ new WeakMap();
let ge = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== Y) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (G && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = ie.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && ie.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const xe = (o) => new ge(typeof o == "string" ? o : o + "", void 0, Y), J = (o, ...e) => {
  const t = o.length === 1 ? o[0] : e.reduce((s, i, n) => s + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + o[n + 1], o[0]);
  return new ge(t, o, Y);
}, ke = (o, e) => {
  if (G) o.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), i = T.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = t.cssText, o.appendChild(s);
  }
}, ne = G ? (o) => o : (o) => o instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return xe(t);
})(o) : o;
const { is: ze, defineProperty: Ae, getOwnPropertyDescriptor: Se, getOwnPropertyNames: Ce, getOwnPropertySymbols: Ee, getPrototypeOf: Pe } = Object, H = globalThis, oe = H.trustedTypes, Ne = oe ? oe.emptyScript : "", Me = H.reactiveElementPolyfillSupport, E = (o, e) => o, W = { toAttribute(o, e) {
  switch (e) {
    case Boolean:
      o = o ? Ne : null;
      break;
    case Object:
    case Array:
      o = o == null ? o : JSON.stringify(o);
  }
  return o;
}, fromAttribute(o, e) {
  let t = o;
  switch (e) {
    case Boolean:
      t = o !== null;
      break;
    case Number:
      t = o === null ? null : Number(o);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(o);
      } catch {
        t = null;
      }
  }
  return t;
} }, $e = (o, e) => !ze(o, e), ae = { attribute: !0, type: String, converter: W, reflect: !1, useDefault: !1, hasChanged: $e };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), H.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let z = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ae) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(e, s, t);
      i !== void 0 && Ae(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: i, set: n } = Se(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: i, set(a) {
      const u = i?.call(this);
      n?.call(this, a), this.requestUpdate(e, u, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ae;
  }
  static _$Ei() {
    if (this.hasOwnProperty(E("elementProperties"))) return;
    const e = Pe(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(E("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(E("properties"))) {
      const t = this.properties, s = [...Ce(t), ...Ee(t)];
      for (const i of s) this.createProperty(i, t[i]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [s, i] of t) this.elementProperties.set(s, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, s] of this.elementProperties) {
      const i = this._$Eu(t, s);
      i !== void 0 && this._$Eh.set(i, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const i of s) t.unshift(ne(i));
    } else e !== void 0 && t.push(ne(e));
    return t;
  }
  static _$Eu(e, t) {
    const s = t.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const s of t.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ke(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    const s = this.constructor.elementProperties.get(e), i = this.constructor._$Eu(e, s);
    if (i !== void 0 && s.reflect === !0) {
      const n = (s.converter?.toAttribute !== void 0 ? s.converter : W).toAttribute(t, s.type);
      this._$Em = e, n == null ? this.removeAttribute(i) : this.setAttribute(i, n), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const s = this.constructor, i = s._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const n = s.getPropertyOptions(i), a = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : W;
      this._$Em = i;
      const u = a.fromAttribute(t, n.type);
      this[i] = u ?? this._$Ej?.get(i) ?? u, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, i = !1, n) {
    if (e !== void 0) {
      const a = this.constructor;
      if (i === !1 && (n = this[e]), s ??= a.getPropertyOptions(e), !((s.hasChanged ?? $e)(n, t) || s.useDefault && s.reflect && n === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: i, wrapped: n }, a) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), n !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), i === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [i, n] of this._$Ep) this[i] = n;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [i, n] of s) {
        const { wrapped: a } = n, u = this[i];
        a !== !0 || this._$AL.has(i) || u === void 0 || this.C(i, void 0, n, u);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((t) => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((t) => this._$ET(t, this[t])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
z.elementStyles = [], z.shadowRootOptions = { mode: "open" }, z[E("elementProperties")] = /* @__PURE__ */ new Map(), z[E("finalized")] = /* @__PURE__ */ new Map(), Me?.({ ReactiveElement: z }), (H.reactiveElementVersions ??= []).push("2.1.2");
const K = globalThis, re = (o) => o, D = K.trustedTypes, le = D ? D.createPolicy("lit-html", { createHTML: (o) => o }) : void 0, fe = "$lit$", v = `lit$${Math.random().toFixed(9).slice(2)}$`, ve = "?" + v, Oe = `<${ve}>`, k = document, P = () => k.createComment(""), N = (o) => o === null || typeof o != "object" && typeof o != "function", X = Array.isArray, Te = (o) => X(o) || typeof o?.[Symbol.iterator] == "function", Z = `[ 	
\f\r]`, C = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ce = /-->/g, de = />/g, _ = RegExp(`>|${Z}(?:([^\\s"'>=/]+)(${Z}*=${Z}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), he = /'/g, ue = /"/g, be = /^(?:script|style|textarea|title)$/i, _e = (o) => (e, ...t) => ({ _$litType$: o, strings: e, values: t }), r = _e(1), y = _e(2), A = /* @__PURE__ */ Symbol.for("lit-noChange"), d = /* @__PURE__ */ Symbol.for("lit-nothing"), pe = /* @__PURE__ */ new WeakMap(), w = k.createTreeWalker(k, 129);
function ye(o, e) {
  if (!X(o) || !o.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return le !== void 0 ? le.createHTML(e) : e;
}
const Re = (o, e) => {
  const t = o.length - 1, s = [];
  let i, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = C;
  for (let u = 0; u < t; u++) {
    const c = o[u];
    let h, m, p = -1, $ = 0;
    for (; $ < c.length && (a.lastIndex = $, m = a.exec(c), m !== null); ) $ = a.lastIndex, a === C ? m[1] === "!--" ? a = ce : m[1] !== void 0 ? a = de : m[2] !== void 0 ? (be.test(m[2]) && (i = RegExp("</" + m[2], "g")), a = _) : m[3] !== void 0 && (a = _) : a === _ ? m[0] === ">" ? (a = i ?? C, p = -1) : m[1] === void 0 ? p = -2 : (p = a.lastIndex - m[2].length, h = m[1], a = m[3] === void 0 ? _ : m[3] === '"' ? ue : he) : a === ue || a === he ? a = _ : a === ce || a === de ? a = C : (a = _, i = void 0);
    const f = a === _ && o[u + 1].startsWith("/>") ? " " : "";
    n += a === C ? c + Oe : p >= 0 ? (s.push(h), c.slice(0, p) + fe + c.slice(p) + v + f) : c + v + (p === -2 ? u : f);
  }
  return [ye(o, n + (o[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class M {
  constructor({ strings: e, _$litType$: t }, s) {
    let i;
    this.parts = [];
    let n = 0, a = 0;
    const u = e.length - 1, c = this.parts, [h, m] = Re(e, t);
    if (this.el = M.createElement(h, s), w.currentNode = this.el.content, t === 2 || t === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (i = w.nextNode()) !== null && c.length < u; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const p of i.getAttributeNames()) if (p.endsWith(fe)) {
          const $ = m[a++], f = i.getAttribute(p).split(v), b = /([.?@])?(.*)/.exec($);
          c.push({ type: 1, index: n, name: b[2], strings: f, ctor: b[1] === "." ? De : b[1] === "?" ? je : b[1] === "@" ? He : I }), i.removeAttribute(p);
        } else p.startsWith(v) && (c.push({ type: 6, index: n }), i.removeAttribute(p));
        if (be.test(i.tagName)) {
          const p = i.textContent.split(v), $ = p.length - 1;
          if ($ > 0) {
            i.textContent = D ? D.emptyScript : "";
            for (let f = 0; f < $; f++) i.append(p[f], P()), w.nextNode(), c.push({ type: 2, index: ++n });
            i.append(p[$], P());
          }
        }
      } else if (i.nodeType === 8) if (i.data === ve) c.push({ type: 2, index: n });
      else {
        let p = -1;
        for (; (p = i.data.indexOf(v, p + 1)) !== -1; ) c.push({ type: 7, index: n }), p += v.length - 1;
      }
      n++;
    }
  }
  static createElement(e, t) {
    const s = k.createElement("template");
    return s.innerHTML = e, s;
  }
}
function S(o, e, t = o, s) {
  if (e === A) return e;
  let i = s !== void 0 ? t._$Co?.[s] : t._$Cl;
  const n = N(e) ? void 0 : e._$litDirective$;
  return i?.constructor !== n && (i?._$AO?.(!1), n === void 0 ? i = void 0 : (i = new n(o), i._$AT(o, t, s)), s !== void 0 ? (t._$Co ??= [])[s] = i : t._$Cl = i), i !== void 0 && (e = S(o, i._$AS(o, e.values), i, s)), e;
}
class Ue {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: s } = this._$AD, i = (e?.creationScope ?? k).importNode(t, !0);
    w.currentNode = i;
    let n = w.nextNode(), a = 0, u = 0, c = s[0];
    for (; c !== void 0; ) {
      if (a === c.index) {
        let h;
        c.type === 2 ? h = new O(n, n.nextSibling, this, e) : c.type === 1 ? h = new c.ctor(n, c.name, c.strings, this, e) : c.type === 6 && (h = new Ie(n, this, e)), this._$AV.push(h), c = s[++u];
      }
      a !== c?.index && (n = w.nextNode(), a++);
    }
    return w.currentNode = k, i;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class O {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, s, i) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = i, this._$Cv = i?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = S(this, e, t), N(e) ? e === d || e == null || e === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : e !== this._$AH && e !== A && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Te(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== d && N(this._$AH) ? this._$AA.nextSibling.data = e : this.T(k.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: s } = e, i = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = M.createElement(ye(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === i) this._$AH.p(t);
    else {
      const n = new Ue(i, this), a = n.u(this.options);
      n.p(t), this.T(a), this._$AH = n;
    }
  }
  _$AC(e) {
    let t = pe.get(e.strings);
    return t === void 0 && pe.set(e.strings, t = new M(e)), t;
  }
  k(e) {
    X(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, i = 0;
    for (const n of e) i === t.length ? t.push(s = new O(this.O(P()), this.O(P()), this, this.options)) : s = t[i], s._$AI(n), i++;
    i < t.length && (this._$AR(s && s._$AB.nextSibling, i), t.length = i);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const s = re(e).nextSibling;
      re(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class I {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, i, n) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = e, this.name = t, this._$AM = i, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = d;
  }
  _$AI(e, t = this, s, i) {
    const n = this.strings;
    let a = !1;
    if (n === void 0) e = S(this, e, t, 0), a = !N(e) || e !== this._$AH && e !== A, a && (this._$AH = e);
    else {
      const u = e;
      let c, h;
      for (e = n[0], c = 0; c < n.length - 1; c++) h = S(this, u[s + c], t, c), h === A && (h = this._$AH[c]), a ||= !N(h) || h !== this._$AH[c], h === d ? e = d : e !== d && (e += (h ?? "") + n[c + 1]), this._$AH[c] = h;
    }
    a && !i && this.j(e);
  }
  j(e) {
    e === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class De extends I {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === d ? void 0 : e;
  }
}
class je extends I {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== d);
  }
}
class He extends I {
  constructor(e, t, s, i, n) {
    super(e, t, s, i, n), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = S(this, e, t, 0) ?? d) === A) return;
    const s = this._$AH, i = e === d && s !== d || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, n = e !== d && (s === d || i);
    i && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ie {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    S(this, e);
  }
}
const Be = K.litHtmlPolyfillSupport;
Be?.(M, O), (K.litHtmlVersions ??= []).push("3.3.3");
const Ve = (o, e, t) => {
  const s = t?.renderBefore ?? e;
  let i = s._$litPart$;
  if (i === void 0) {
    const n = t?.renderBefore ?? null;
    s._$litPart$ = i = new O(e.insertBefore(P(), n), n, void 0, t ?? {});
  }
  return i._$AI(o), i;
};
const Q = globalThis;
class x extends z {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ve(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return A;
  }
}
x._$litElement$ = !0, x.finalized = !0, Q.litElementHydrateSupport?.({ LitElement: x });
const Le = Q.litElementPolyfillSupport;
Le?.({ LitElement: x });
(Q.litElementVersions ??= []).push("4.2.2");
const Ze = J`
  :host {
    --z-bg: #f4f5f2;
    --z-card: #ffffff;
    --z-border: #e1e4de;
    --z-text: #1a1e1c;
    --z-muted: #565d59;
    --z-track: #e8ebe6;
    --z-on-text: #ffffff;
    --z-charge: #1f5fc4;
    --z-deliver: #f0a04b;
    --z-hold-a: #aeb8c8;
    --z-hold-b: #eef1f6;
    --z-hold: #a7b0b8;
    --z-empty: #c9ced2;
    --z-solar-over: #b5ac5a;
    --z-export: #16917a;
    --z-import: #c62828;
    --z-solar: #f2c230;
    --z-warn-bg: #fdebd5;
    --z-warn-text: #5c3300;
    --z-info-bg: #eef3fb;
    --z-bar: #8c9792;
    --z-good-bg: #ddf2ec;
    --z-good-text: #0b5a4b;
    --z-bad-bg: #fbdcdc;
    --z-bad-text: #7a1414;
    /* House picture on Stroom: flow lines, boxes and labels (light: the ontwerpchat mock). */
    --h-sun: #f2a900;
    --h-batt: #1fb866;
    --h-grid: #e5484d;
    --h-house: #2f8cff;
    --h-ev: #8b5cf6;
    --h-exp: #e5484d;
    --h-box: #ffffff;
    --h-pill: #ffffff;
    --z-font: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
    --z-font-head: "Space Grotesk", Inter, system-ui, sans-serif;
  }
  :host([dark]) {
    --z-bg: #0f1211;
    --z-card: #191d1b;
    --z-border: #2b312e;
    --z-text: #ecefec;
    --z-muted: #a4aca7;
    --z-track: #2b312e;
    --z-on-text: #0f1211;
    /* Plan colours (kleurstijl, 02-12): muted, solid; the prices stay dominant. */
    --z-charge: #668eb8;
    --z-deliver: #c18d60;
    --z-hold-a: #56607a;
    --z-hold-b: #232833;
    --z-hold: #78838c;
    --z-empty: #41494f;
    --z-export: #65a69a;
    --z-import: #ff7a7a;
    --z-solar: #c5ab59;
    --z-solar-over: #a9a16b;
    --z-warn-bg: #3a2a14;
    --z-warn-text: #f7d4a8;
    --z-info-bg: #1b2433;
    --z-bar: #858b89;
    --z-good-bg: #163b33;
    --z-good-text: #9fe3cf;
    --z-bad-bg: #3d1a1a;
    --z-bad-text: #f5b4b4;
    --h-sun: #ffcf1f;
    --h-batt: #22d3b5;
    --h-grid: #ff4d4d;
    --h-house: #2f8cff;
    --h-ev: #a86bff;
    --h-exp: #ff3b3b;
    --h-box: #202523;
    --h-pill: #191d1b;
  }
`, qe = "Plan", Fe = "Control", We = "Savings", Ge = "Settings", Ye = "Diagnostics", Je = "Shadow mode · physical control locked", Ke = "Refresh", Xe = "Connecting to Home Assistant…", Qe = "Connection failed. Retry or check Diagnostics.", et = "No zones configured. Add sources and zones in Settings.", tt = "Measured history", st = "Prediction", it = "No qualified prediction yet. Requires weather coverage and enough valid learning samples.", nt = "Outside", ot = "Current tariff", at = "Presence", rt = "Shower", lt = "Vacation", ct = "Unknown", dt = "Yes", ht = "No", ut = "Temperature", pt = "Humidity", mt = "CO₂", gt = "VOC", $t = "Proposed target", ft = "Actual target", vt = "Reason", bt = "Blocked by", _t = "Temporary proposal", yt = "Duration (minutes)", wt = "Apply", xt = "Clear override", kt = "Save settings", zt = "Search settings", At = "Import configuration", St = "Restore defaults", Ct = "Zone", Et = "Add zone", Pt = "Remove", Nt = "Name", Mt = "Actuator", Ot = "Open window", Tt = "Select stages (low to high, comma separated)", Rt = "Number device minimum", Ut = "Number device maximum", Dt = "Area", jt = "Device", Ht = "Duration", It = "Observed intervals only; this is not a complete day total.", Bt = "Savings are not established yet. Reference model and uncertainty need calibration; no financial claim is made.", Vt = "Observed consumption today", Lt = "Known cost of observed intervals", Zt = "Reference method", qt = "Download CSV", Ft = "Anonymous diagnostics", Wt = "Mode", Gt = "Physical authority", Yt = "Source checks", Jt = "Decision and action log", Kt = "Actuator lock active", Xt = "No configured-source issues detected.", Qt = "No action requests recorded.", es = "Now", ts = "Source", ss = "Information", is = "Unit", ns = "Initial value", os = "Allowed range", as = "Configuration imported in Shadow Mode.", rs = "Settings saved. Physical authority remains disabled.", ls = "Request failed", cs = "Restore defaults? Source selections and zones will be cleared. History remains stored.", ds = "No loaded integration entry. Add the integration under Devices & services.", hs = "Future", us = "Past", ps = "Estimated sensible heat loss", ms = "Outdoor air is drier", gs = "Thermal learning", $s = "samples", fs = "Ready", vs = "Not ready", bs = "Observations and proposals", _s = "Beta · observe and validate", ys = "Tariff validity", ws = "Available weather forecast", xs = "Existing manual override has priority.", ks = "New zone", zs = "Changing mode never arms physical control in this beta.", As = "Prediction is a simplified model, not an observed outcome. The band describes empirical rate spread.", Ss = { comfort: "Comfort period", night: "Night setback", away: "Confirmed absence", vacation: "Vacation", manual_override: "Manual override", summer: "Summer mode", open_window: "Open window", frost: "Frost protection", missing_temperature: "Temperature unavailable", air_quality: "Air quality priority", shower_or_humidity: "Shower, cooking or humidity demand", drying: "Drying in progress", dry: "Dry conditions confirmed", base_ventilation: "Necessary base ventilation", missing_sensors: "Sensor failure fallback", boost_limit_check_sensors: "Boost timer limit: check sensors", minimum_switch_interval: "Minimum switching interval", shadow: "Shadow mode", monitoring: "Monitoring", paused: "Paused", not_armed: "Physical authority not granted", advice: "Advice", automatic: "Automatic", sensor_unavailable_or_stale: "Missing or stale measurement", competing_controller: "Another controller owns this actuator", entity: "Sensor or manual price", zephyr: "ZEPHYR · all-in quarter prices", source_missing: "Source does not exist", source_unavailable: "Source unknown or unavailable", source_invalid: "Invalid value or unit", source_timestamp_invalid: "Invalid sample time", source_stale: "Last report too old", insufficient_sources: "Insufficient valid sources", analysis_only: "Observation only · excluded from control", simulation: "Simulation recorded", skipped: "Skipped", approval_required: "Awaiting choice", zephyr_current_price_missing: "ZEPHYR has no valid current price", zephyr_not_loaded_or_ambiguous: "No unique loaded ZEPHYR instance", zephyr_prices_invalid: "ZEPHYR price format unusable", notification_service_unavailable: "Phone notification service unavailable; use panel", notification_delivery_failed: "Phone notification failed; use panel", service_failed: "Service failed; authority revoked" }, Cs = "Floor", Es = "Ground floor", Ps = "First floor", Ns = "Attic", Ms = "Unassigned", Os = "Use this zone for control", Ts = "Control using these zones", Rs = "Empty selection: all enabled zones participate.", Us = "Combine sensors", Ds = "Mean", js = "Median", Hs = "Minimum valid sources", Is = "Maximum age per source in seconds. Stale or invalid sources are excluded. The average requires a quorum of valid sources. A high local humidity or CO₂ peak retains priority.", Bs = "Example: 20 Dec 2026 08:00. Start and end required; nonexistent or ambiguous DST times are rejected.", Vs = "Choices in this panel only", Ls = "Installed", Zs = "Latest", qs = "Update available", Fs = "Up to date", Ws = "Marketplace version check unavailable", Gs = "Release notes", Ys = "Authority applies to this session. Restart, mode or configuration changes revoke it. Notifications require Execute before control. Shadow test choices remain simulations.", Js = "Shadow Mode · simulation only", Ks = "Physical control without notifications", Xs = "Physical control with actionable notifications", Qs = "Active choice", ei = "Proposal", ti = "Shadow test", si = "Simulate", ii = "Execute", ni = "Skip", oi = "Expires", ai = "Test actionable notification (simulation)", ri = "Included", li = "Excluded", ci = "Sample age / allowed", di = "Electricity · ZEPHYR", hi = "Physical control is enabled with the selected authority.", ui = "Display floor", pi = "All floors", mi = {
  plan: qe,
  control: Fe,
  savings: We,
  settings: Ge,
  diagnostics: Ye,
  shadow: Je,
  refresh: Ke,
  loading: Xe,
  error: Qe,
  empty: et,
  observed: tt,
  predicted: st,
  forecast_missing: it,
  outside: nt,
  price: ot,
  presence: at,
  shower: rt,
  vacation: lt,
  unknown: ct,
  yes: dt,
  no: ht,
  temperature: ut,
  humidity: pt,
  co2: mt,
  voc: gt,
  desired: $t,
  actual: ft,
  reason: vt,
  blocked: bt,
  override: _t,
  minutes: yt,
  apply: wt,
  clear: xt,
  save: kt,
  search: zt,
  export: "Export configuration",
  import_config: At,
  reset: St,
  zone: Ct,
  add: Et,
  remove: Pt,
  name: Nt,
  actuator: Mt,
  window: Ot,
  select_options: Tt,
  number_min: Rt,
  number_max: Ut,
  area: Dt,
  device: jt,
  duration: Ht,
  coverage: It,
  no_savings: Bt,
  consumption: Vt,
  cost: Lt,
  reference: Zt,
  csv: qt,
  diagnostic_export: Ft,
  mode: Wt,
  armed: Gt,
  issues: Yt,
  events: Jt,
  safe: Kt,
  no_issues: Xt,
  no_events: Qt,
  now: es,
  source: ts,
  help: ss,
  unit: is,
  recommended: ns,
  allowed: os,
  imported: as,
  saved: rs,
  failed: ls,
  confirm_reset: cs,
  no_entry: ds,
  future: hs,
  past: us,
  heat_loss: ps,
  drying: ms,
  model: gs,
  samples: $s,
  ready: fs,
  not_ready: vs,
  table: bs,
  beta: _s,
  tariff_period: ys,
  weather: ws,
  manual: xs,
  default_name: ks,
  mode_notice: zs,
  forecast_disclaimer: As,
  reasons: Ss,
  floor: Cs,
  begane_grond: Es,
  eerste_verdieping: Ps,
  zolder: Ns,
  unassigned: Ms,
  control_enabled: Os,
  control_zones: Ts,
  all_when_empty: Rs,
  aggregation: Us,
  mean: Ds,
  median: js,
  minimum_sources: Hs,
  source_age_help: Is,
  date_example: Bs,
  panel_only: Vs,
  installed: Ls,
  latest: Zs,
  update_available: qs,
  up_to_date: Fs,
  version_unavailable: Ws,
  release_notes: Gs,
  authority_help: Ys,
  authority_shadow: Js,
  authority_without_notifications: Ks,
  authority_with_notifications: Xs,
  active_authority: Qs,
  proposal: ei,
  simulation: ti,
  simulate: si,
  execute: ii,
  skip: ni,
  expires: oi,
  test_notification: ai,
  included: ri,
  excluded: li,
  sample_age: ci,
  electricity_zephyr: di,
  active_control_notice: hi,
  display_floor: ui,
  all_floors: pi
}, gi = "Plan", $i = "Regeling", fi = "Besparing", vi = "Instellingen", bi = "Diagnose", _i = "Shadow Mode · fysieke aansturing geblokkeerd", yi = "Vernieuwen", wi = "Verbinden met Home Assistant…", xi = "Verbinding mislukt. Probeer opnieuw of controleer Diagnose.", ki = "Nog geen zones ingesteld. Voeg bronnen en zones toe via Instellingen.", zi = "Gemeten historie", Ai = "Voorspelling", Si = "Nog geen onderbouwde voorspelling. Weersgegevens en voldoende geldige leermonsters zijn vereist.", Ci = "Buiten", Ei = "Actueel tarief", Pi = "Aanwezigheid", Ni = "Douche", Mi = "Vakantie", Oi = "Onbekend", Ti = "Ja", Ri = "Nee", Ui = "Temperatuur", Di = "Vochtigheid", ji = "CO₂", Hi = "VOC", Ii = "Voorgesteld doel", Bi = "Werkelijk doel", Vi = "Reden", Li = "Geblokkeerd door", Zi = "Tijdelijk voorstel", qi = "Duur (minuten)", Fi = "Toepassen", Wi = "Override opheffen", Gi = "Instellingen opslaan", Yi = "Instellingen zoeken", Ji = "Configuratie importeren", Ki = "Standaardwaarden herstellen", Xi = "Zone", Qi = "Zone toevoegen", en = "Verwijderen", tn = "Naam", sn = "Apparaat voor aansturing", nn = "Open raam", on = "Select-standen (laag naar hoog, met komma’s)", an = "Minimum number-apparaat", rn = "Maximum number-apparaat", ln = "Ruimte", cn = "Apparaat", dn = "Duur", hn = "Alleen geobserveerde intervallen; dit is geen volledig dagtotaal.", un = "Besparing is nog niet vastgesteld. Het referentiemodel en de onzekerheid moeten worden gekalibreerd; er wordt geen financiële claim gedaan.", pn = "Geobserveerd verbruik vandaag", mn = "Bekende kosten van geobserveerde intervallen", gn = "Referentiemethode", $n = "CSV downloaden", fn = "Anonieme diagnose", vn = "Bedrijfsmodus", bn = "Fysieke aanstuurbevoegdheid", _n = "Broncontroles", yn = "Beslissingen en acties", wn = "Apparaatblokkade actief", xn = "Geen problemen bij geconfigureerde bronnen gevonden.", kn = "Nog geen aanstuurverzoeken vastgelegd.", zn = "Nu", An = "Bron", Sn = "Informatie", Cn = "Eenheid", En = "Beginwaarde", Pn = "Toegestaan bereik", Nn = "Configuratie geïmporteerd in Shadow Mode.", Mn = "Instellingen opgeslagen. Fysieke aansturing blijft geblokkeerd.", On = "Verzoek mislukt", Tn = "Standaardwaarden herstellen? Bronselecties en zones worden gewist. Historie blijft bewaard.", Rn = "Geen geladen integratie. Voeg deze toe via Apparaten & diensten.", Un = "Toekomst", Dn = "Verleden", jn = "Geschat voelbaar warmteverlies", Hn = "Buitenlucht is droger", In = "Thermisch leren", Bn = "monsters", Vn = "Gereed", Ln = "Nog niet gereed", Zn = "Metingen en voorstellen", qn = "Bèta · observeren en valideren", Fn = "Tarief geldig", Wn = "Beschikbare weersverwachting", Gn = "Bestaande handmatige override houdt voorrang.", Yn = "Nieuwe zone", Jn = "Een andere modus geeft in deze bèta nooit fysieke aanstuurbevoegdheid.", Kn = "Voorspelling uit een vereenvoudigd model, geen meting. De band toont empirische spreiding in geleerde snelheden.", Xn = { comfort: "Comfortperiode", night: "Nachtverlaging", away: "Bevestigd afwezig", vacation: "Vakantie", manual_override: "Handmatige override", summer: "Zomerstand", open_window: "Open raam", frost: "Vorstbescherming", missing_temperature: "Temperatuur ontbreekt", air_quality: "Luchtkwaliteit heeft voorrang", shower_or_humidity: "Douche, koken of vochtvraag", drying: "Badkamer droogt", dry: "Droge toestand bevestigd", base_ventilation: "Noodzakelijke basisventilatie", missing_sensors: "Terugval bij sensorstoring", boost_limit_check_sensors: "Boosttimer bereikt: controleer sensoren", minimum_switch_interval: "Minimale schakeltijd", shadow: "Shadow Mode", monitoring: "Monitoring", paused: "Gepauzeerd", not_armed: "Geen fysieke aanstuurbevoegdheid", advice: "Advies", automatic: "Automatisch", sensor_unavailable_or_stale: "Ontbrekende of oude meting", competing_controller: "Andere regeling bezit dit apparaat", entity: "Sensor of handmatige prijs", zephyr: "ZEPHYR · all-in kwartierprijzen", source_missing: "Bron bestaat niet", source_unavailable: "Bron is onbekend of niet beschikbaar", source_invalid: "Ongeldige waarde of eenheid", source_timestamp_invalid: "Ongeldige meettijd", source_stale: "Laatste rapportage is te oud", insufficient_sources: "Onvoldoende geldige bronnen", analysis_only: "Alleen meten · telt niet mee voor sturing", simulation: "Simulatie geregistreerd", skipped: "Overgeslagen", approval_required: "Wacht op keuze", zephyr_current_price_missing: "ZEPHYR heeft geen geldig actueel tarief", zephyr_not_loaded_or_ambiguous: "Geen unieke geladen ZEPHYR-installatie", zephyr_prices_invalid: "ZEPHYR-prijzen niet bruikbaar", notification_service_unavailable: "Telefoonnotificatiedienst niet beschikbaar; gebruik paneel", notification_delivery_failed: "Telefoonnotificatie mislukt; gebruik paneel", service_failed: "Aanroep mislukt; bevoegdheid ingetrokken" }, Qn = "Verdieping", eo = "Begane grond", to = "Eerste verdieping", so = "Zolder", io = "Niet ingedeeld", no = "Deze zone gebruiken voor aansturing", oo = "Sturen op deze zones", ao = "Geen selectie: alle ingeschakelde zones tellen mee.", ro = "Sensoren combineren", lo = "Gemiddelde", co = "Mediaan", ho = "Minimaal geldige bronnen", uo = "Maximale meetleeftijd per bron in seconden. Oudere of ongeldige bronnen tellen niet mee. De gemiddelde waarde wordt alleen gebruikt bij voldoende geldige bronnen. Een hoge lokale vocht- of CO₂-piek houdt voorrang.", po = "Voorbeeld: 20-12-2026 08:00. Begin en einde verplicht; ongeldige of dubbelzinnige zomertijd wordt geweigerd.", mo = "Alleen keuzes in dit paneel", go = "Geïnstalleerd", $o = "Nieuwste", fo = "Update beschikbaar", vo = "Bijgewerkt", bo = "Versiecontrole via Marketplace niet beschikbaar", _o = "Wijzigingen", yo = "Aanvragen gelden voor deze sessie. Herstart, modus- of configuratiewijziging trekt de bevoegdheid in. Met notificaties wordt pas na Uitvoeren gestuurd. Shadow-testkeuzes blijven simulaties.", wo = "Shadow Mode · alleen simulatie", xo = "Fysieke aanstuurbevoegdheid zonder notificaties", ko = "Fysieke aanstuurbevoegdheid met notificaties (actionable)", zo = "Actieve keuze", Ao = "Voorstel", So = "Shadow-test", Co = "Simuleren", Eo = "Uitvoeren", Po = "Overslaan", No = "Geldig tot", Mo = "Keuzenotificatie testen (simulatie)", Oo = "Telt mee", To = "Telt niet mee", Ro = "Meetleeftijd / toegestaan", Uo = "Stroomprijs · ZEPHYR", Do = "Fysieke aansturing is ingeschakeld met de gekozen bevoegdheid.", jo = "Verdieping weergeven", Ho = "Alle verdiepingen", Io = {
  plan: gi,
  control: $i,
  savings: fi,
  settings: vi,
  diagnostics: bi,
  shadow: _i,
  refresh: yi,
  loading: wi,
  error: xi,
  empty: ki,
  observed: zi,
  predicted: Ai,
  forecast_missing: Si,
  outside: Ci,
  price: Ei,
  presence: Pi,
  shower: Ni,
  vacation: Mi,
  unknown: Oi,
  yes: Ti,
  no: Ri,
  temperature: Ui,
  humidity: Di,
  co2: ji,
  voc: Hi,
  desired: Ii,
  actual: Bi,
  reason: Vi,
  blocked: Li,
  override: Zi,
  minutes: qi,
  apply: Fi,
  clear: Wi,
  save: Gi,
  search: Yi,
  export: "Configuratie exporteren",
  import_config: Ji,
  reset: Ki,
  zone: Xi,
  add: Qi,
  remove: en,
  name: tn,
  actuator: sn,
  window: nn,
  select_options: on,
  number_min: an,
  number_max: rn,
  area: ln,
  device: cn,
  duration: dn,
  coverage: hn,
  no_savings: un,
  consumption: pn,
  cost: mn,
  reference: gn,
  csv: $n,
  diagnostic_export: fn,
  mode: vn,
  armed: bn,
  issues: _n,
  events: yn,
  safe: wn,
  no_issues: xn,
  no_events: kn,
  now: zn,
  source: An,
  help: Sn,
  unit: Cn,
  recommended: En,
  allowed: Pn,
  imported: Nn,
  saved: Mn,
  failed: On,
  confirm_reset: Tn,
  no_entry: Rn,
  future: Un,
  past: Dn,
  heat_loss: jn,
  drying: Hn,
  model: In,
  samples: Bn,
  ready: Vn,
  not_ready: Ln,
  table: Zn,
  beta: qn,
  tariff_period: Fn,
  weather: Wn,
  manual: Gn,
  default_name: Yn,
  mode_notice: Jn,
  forecast_disclaimer: Kn,
  reasons: Xn,
  floor: Qn,
  begane_grond: eo,
  eerste_verdieping: to,
  zolder: so,
  unassigned: io,
  control_enabled: no,
  control_zones: oo,
  all_when_empty: ao,
  aggregation: ro,
  mean: lo,
  median: co,
  minimum_sources: ho,
  source_age_help: uo,
  date_example: po,
  panel_only: mo,
  installed: go,
  latest: $o,
  update_available: fo,
  up_to_date: vo,
  version_unavailable: bo,
  release_notes: _o,
  authority_help: yo,
  authority_shadow: wo,
  authority_without_notifications: xo,
  authority_with_notifications: ko,
  active_authority: zo,
  proposal: Ao,
  simulation: So,
  simulate: Co,
  execute: Eo,
  skip: Po,
  expires: No,
  test_notification: Mo,
  included: Oo,
  excluded: To,
  sample_age: Ro,
  electricity_zephyr: Uo,
  active_control_notice: Do,
  display_floor: jo,
  all_floors: Ho
}, me = { nl: Io, en: mi };
function R(o) {
  return o?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function U(o, e, t = {}) {
  const s = (n) => {
    let a = n;
    for (const u of e.split(".")) {
      if (a === null || typeof a != "object") return;
      a = a[u];
    }
    return typeof a == "string" ? a : void 0;
  };
  return (s(me[o]) ?? s(me.en) ?? e).replace(
    /\{(\w+)\}/g,
    (n, a) => a in t ? String(t[a]) : n
  );
}
function Bo(o, e) {
  let t = o.trim().replace(/\s/g, "");
  if (!t || ((new Intl.NumberFormat(e).format(1.5).includes(",") ? "," : ".") === "," ? t = t.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".") : t = t.replace(/,(?=\d{3}(\D|$))/g, ""), !/^[-+]?\d*\.?\d+$/.test(t))) return null;
  const i = Number(t);
  return Number.isFinite(i) ? i : null;
}
function Vo(o, e) {
  if (!o || !/(Z|[+-]\d{2}:\d{2})$/.test(o)) return o;
  const t = new Date(o);
  if (!Number.isFinite(t.getTime())) return "";
  const s = Object.fromEntries(new Intl.DateTimeFormat("sv-SE", {
    timeZone: e,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(t).map((i) => [i.type, i.value]));
  return `${s.year}-${s.month}-${s.day}T${s.hour}:${s.minute}`;
}
function q(o, e, t, s, i, n = 900) {
  const a = [];
  let u = [], c = null;
  for (const h of o)
    h.at < e || h.at > t || ((h.value === null || !Number.isFinite(h.value) || c !== null && h.at - c > 7200) && (u.length && a.push(u.join(" ")), u = []), h.value !== null && Number.isFinite(h.value) && u.push(`${((h.at - e) / (t - e) * n).toFixed(2)},${(180 - (h.value - s) / (i - s || 1) * 160).toFixed(2)}`), c = h.at);
  return u.length && a.push(u.join(" ")), a;
}
class Lo extends x {
  constructor() {
    super(...arguments), this.history = [], this.forecast = [], this.zone = "", this.hours = 24, this.now = Date.now() / 1e3, this.metric = "temperature", this.locale = "en", this.hover = "", this.plotWidth = 900;
  }
  static {
    this.properties = { history: { attribute: !1 }, forecast: { attribute: !1 }, zone: {}, hours: { type: Number }, now: { type: Number }, metric: {}, locale: {}, hover: { state: !0 }, plotWidth: { state: !0 } };
  }
  firstUpdated() {
    this.resize = new ResizeObserver(() => {
      this.plotWidth = Math.max(220, this.clientWidth - 72);
    }), this.resize.observe(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.resize?.disconnect();
  }
  static {
    this.styles = J`:host{display:block}svg{width:100%;height:auto;min-height:180px;overflow:visible}.measured{stroke:var(--accent,#c35b21);stroke-width:2.5;fill:none}.predicted{stroke:var(--accent,#c35b21);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:#788a89;stroke-dasharray:3 5;fill:none}.band{fill:var(--accent,#c35b21);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}rect.event{fill:#2082ad;opacity:.10}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
  }
  render() {
    const e = this.plotWidth, t = this.history.filter((l) => l.zone === this.zone), s = this.metric === "temperature" ? this.forecast : [], i = this.now - this.hours * 3600 / 2, n = this.now + this.hours * 3600 / 2, a = t.map((l) => ({ at: l.at, value: this.metric === "temperature" ? l.temperature : l.humidity })), u = s.map((l) => ({ at: Date.parse(l.at) / 1e3, value: l.temperature })), c = [...a, ...u].filter((l) => l.at >= i && l.at <= n).flatMap((l) => l.value === null ? [] : [l.value]), h = c.length ? Math.floor(Math.min(...c) - 2) : 0, m = c.length ? Math.ceil(Math.max(...c) + 2) : 100, p = q(a, i, n, h, m, e), $ = q(u, i, n, h, m, e), f = q(t.map((l) => ({ at: l.at, value: l.desired })), i, n, h, m, e), b = s.filter((l) => Date.parse(l.at) / 1e3 >= i && Date.parse(l.at) / 1e3 <= n), ee = b.map((l) => ({ at: Date.parse(l.at) / 1e3, value: l.high })).concat([...b].reverse().map((l) => ({ at: Date.parse(l.at) / 1e3, value: l.low }))).map((l) => `${(l.at - i) / (n - i) * e},${180 - (l.value - h) / (m - h || 1) * 160}`).join(" "), B = (l) => new Date(l * 1e3).toLocaleString(this.locale, { weekday: "short", hour: "2-digit", minute: "2-digit" });
    return r`<svg viewBox=${`-42 0 ${e + 80} 220`} role="img" aria-label=${this.metric} @pointermove=${(l) => {
      const te = l.currentTarget.getBoundingClientRect(), se = i + (l.clientX - te.left) / te.width * (n - i), V = [...a, ...u].filter((L) => L.value !== null).sort((L, we) => Math.abs(L.at - se) - Math.abs(we.at - se))[0];
      this.hover = V ? `${B(V.at)} · ${V.value?.toFixed(1)} ${this.metric === "temperature" ? "°C" : "%"}` : "";
    }}>
   ${[0, 1, 2, 3, 4].map((l) => y`<line x1="0" x2=${e} y1=${20 + l * 40} y2=${20 + l * 40} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${24 + l * 40}>${(m - (m - h) * l / 4).toFixed(0)}</text>`)}
   ${t.filter((l) => l.at >= i && l.at <= n && (l.shower || l.heating || l.presence === !1)).map((l) => y`<rect class="event" x=${(l.at - i) / (n - i) * e} y="20" width=${Math.max(1, 60 / (n - i) * e)} height="160"><title>${l.shower ? "Shower" : l.heating ? "Heating" : "Away"} · ${B(l.at)}</title></rect>`)}
   ${ee ? y`<polygon class="band" points=${ee}/>` : ""}
   ${f.map((l) => y`<polyline class="target" points=${l}/>`)}${p.map((l) => y`<polyline class="measured" points=${l}/>`)}${$.map((l) => y`<polyline class="predicted" points=${l}/>`)}
   <line class="now" x1=${e / 2} x2=${e / 2} y1="16" y2="185"/>
   ${(e < 500 ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((l) => y`<text class="axis" x=${l * e / 4} y="207" text-anchor=${l === 0 ? "start" : l === 4 ? "end" : "middle"}>${B(i + (n - i) * l / 4)}</text>`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
  }
}
customElements.get("thermis-timeline") || customElements.define("thermis-timeline", Lo);
const g = "thermis";
function F(o, e, t) {
  const s = URL.createObjectURL(new Blob([e], { type: t })), i = document.createElement("a");
  i.href = s, i.download = o, i.click(), setTimeout(() => URL.revokeObjectURL(s), 2e3);
}
class Zo extends x {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "plan", this.entry = "", this.error = "", this.draft = {}, this.query = "", this.hours = 24, this.notice = "", this.busy = !1, this.selectedControl = "shadow", this.floorFilter = "", this.fetching = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, narrow: { type: Boolean }, panel: { attribute: !1 }, data: { state: !0 }, view: { state: !0 }, entry: { state: !0 }, error: { state: !0 }, settingsView: { state: !0 }, draft: { state: !0 }, query: { state: !0 }, hours: { state: !0 }, notice: { state: !0 }, busy: { state: !0 }, selectedControl: { state: !0 }, floorFilter: { state: !0 } };
  }
  get lang() {
    return R(this.hass?.language);
  }
  tr(e) {
    return U(this.lang, e);
  }
  reason(e) {
    return e ? this.tr("reasons." + e) : "—";
  }
  num(e, t = "") {
    return typeof e == "number" && Number.isFinite(e) ? new Intl.NumberFormat(this.lang, { maximumFractionDigits: 2 }).format(e) + (t ? " " + t : "") : this.tr("unknown");
  }
  bool(e) {
    return e == null ? this.tr("unknown") : this.tr(e ? "yes" : "no");
  }
  connectedCallback() {
    super.connectedCallback(), this.timer = window.setInterval(() => {
      document.hidden || this.load();
    }, 3e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), clearInterval(this.timer);
  }
  updated(e) {
    e.has("hass") && (this.toggleAttribute("dark", this.hass?.themes?.darkMode ?? !1), !this.data && !this.fetching && this.load()), e.has("view") && this.view === "settings" && !this.settingsView && this.loadSettings();
  }
  async ws(e, t = {}) {
    if (!this.hass) throw Error("Home Assistant unavailable");
    return this.hass.callWS({ type: g + "/" + e, ...this.entry ? { entry_id: this.entry } : {}, ...t });
  }
  async load() {
    if (!(!this.hass || this.fetching)) {
      this.fetching = !0;
      try {
        if (!this.entry) {
          const e = await this.ws("read");
          this.entry = e.entries[0]?.id ?? "";
        }
        if (!this.entry) {
          this.error = this.tr("no_entry");
          return;
        }
        this.data = await this.ws("read"), this.selectedControl = this.data.control ?? "shadow", this.error = "";
      } catch (e) {
        this.error = String(e.message ?? e);
      } finally {
        this.fetching = !1;
      }
    }
  }
  async loadSettings() {
    try {
      this.settingsView = await this.ws("read", { view: "settings" }), this.draft = structuredClone(this.settingsView.settings);
    } catch (e) {
      this.error = String(e.message ?? e);
    }
  }
  async mutate(e, t = {}) {
    this.busy = !0, this.notice = "";
    try {
      const s = await this.ws("mutate", { action: e, data: t });
      this.notice = s.blocked ? this.reason(s.blocked) : this.tr("saved"), await this.load(), this.view === "settings" && await this.loadSettings();
    } catch (s) {
      this.error = String(s.message ?? s);
    } finally {
      this.busy = !1;
    }
  }
  change(e, t) {
    this.draft = { ...this.draft, [e]: t };
  }
  zones() {
    return this.draft.zones ?? [];
  }
  updateZone(e, t, s) {
    this.change("zones", this.zones().map((i, n) => n === e ? { ...i, [t]: s } : i));
  }
  static {
    this.styles = [Ze, J`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#bd5620;--tint:#fff2e9}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}a{color:var(--accent)}.source-summary summary{width:auto;height:auto;border-radius:8px;text-align:left;padding:8px;line-height:1.5}.zone-fields small{display:block}select[multiple]{min-height:110px}.field>*{min-width:0;overflow-wrap:anywhere}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select,.field>div,.field>ha-selector{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `];
  }
  render() {
    const e = this.data;
    return r`<main><header><div><div class="eyebrow">INTELLIGENT HEATING</div><h1>${g.toUpperCase()}</h1><span class="muted">${this.tr("beta")} · ${e?.version ?? ""}</span>${this.versionCheck()}</div><div class="actions"><span class="badge">${e?.armed ? this.reason(e.mode) : this.tr("shadow")}</span><button aria-label=${this.tr("refresh")} @click=${() => this.load()}>↻</button></div></header>
  <nav aria-label="Navigation">${["plan", "control", "savings", "settings", "diagnostics"].map((t) => r`<button class=${this.view === t ? "active" : ""} aria-current=${this.view === t ? "page" : d} @click=${() => this.view = t}>${t === "control" ? this.lang === "nl" ? "Thermostaat" : "Thermostat" : this.tr(t)}</button>`)}</nav>
  ${this.error ? r`<p class="error" role="alert">${this.tr("failed")}: ${this.error}</p>` : d}${this.notice ? r`<p class="banner" role="status">${this.notice}</p>` : d}
  ${e ? this.view === "plan" ? this.plan(e) : this.view === "control" ? this.control(e) : this.view === "savings" ? this.savings(e) : this.view === "settings" ? this.settings() : this.diagnostics(e) : r`<p class="empty">${this.tr("loading")}</p>`}
  <footer>${g.toUpperCase()} · ${e?.armed ? this.reason(e.mode) : this.tr("safe")} · ${e?.at ? new Date(e.at).toLocaleString(this.lang) : ""}</footer></main>`;
  }
  metric(e, t, s = "") {
    return r`<div class="card metric"><span class="muted">${e}</span><div class="value">${typeof t == "boolean" ? this.bool(t) : this.num(t, s)}</div></div>`;
  }
  visibleZones(e) {
    return e.zones.filter((t) => !this.floorFilter || t.floor === this.floorFilter);
  }
  floorChoice() {
    return r`<label class="search">${this.tr("display_floor")}<select .value=${this.floorFilter} @change=${(e) => this.floorFilter = e.target.value}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((e) => r`<option value=${e} .selected=${this.floorFilter === e}>${this.tr(e || "all_floors")}</option>`)}</select></label>`;
  }
  plan(e) {
    return r`${this.floorChoice()}<div class="grid">${this.metric(this.tr("outside"), e.outside, "°C")}${this.metric(this.tr("price"), e.price, "€/m³")}${this.metric(this.tr("presence"), e.presence)}${this.metric(this.tr("shower"), e.shower)}${e.electricity_source === "zephyr" ? this.metric(this.tr("electricity_zephyr"), e.electricity_price, "€/kWh") : d}</div>
  <div class="row"><h2>${this.tr("table")}</h2><div class="actions">${[24, 48, 72].map((t) => r`<button class=${t === this.hours ? "primary" : ""} @click=${() => this.hours = t}>${t} h</button>`)}</div></div>
  ${e.zones.length ? this.visibleZones(e).map((t) => r`<article class="card"><div class="row"><div><h2>${t.name || t.id}</h2>${t.floor ? r`<span class="muted">${this.tr(t.floor)}</span>` : d}<div class="muted">${this.num(t.temperature, "°C")} · ${this.num(t.humidity, "%")} · ${this.num(t.co2, "ppm")}</div></div><span class="pill">${this.reason(t.decision.reason)}</span></div>
   <thermis-timeline .history=${e.history} .forecast=${t.forecast} .zone=${t.id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"temperature"} .locale=${this.lang}></thermis-timeline>
   <div class="legend"><span><i class="line"></i>${this.tr("observed")}</span><span><i class="line dash"></i>${this.tr("predicted")}</span><span>${this.tr("desired")}: ${this.num(t.decision.desired, "°C")}</span></div>
   <p class="muted">${t.forecast.length ? this.tr("forecast_disclaimer") : this.tr("forecast_missing")}</p></article>`) : r`<p class="card empty">${this.tr("empty")}</p>`}
   ${e.tariffs.map((t) => r`<p class="muted">${this.tr("tariff_period")}: ${new Date(t.start).toLocaleString(this.lang)} → ${new Date(t.end).toLocaleString(this.lang)}</p>`)}`;
  }
  control(e) {
    return r`${this.authority(e)}${this.floorChoice()}<p class="banner">${e.armed ? this.tr("active_control_notice") : this.tr("mode_notice")} ${this.tr("manual")}</p>${this.visibleZones(e).map((t) => r`<section class="card"><div class="row"><h2>${t.name || t.id}</h2>${t.floor ? r`<span class="muted">${this.tr(t.floor)}</span>` : d}<span class="pill">${this.reason(t.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr("actual"), t.decision.actual, "°C")}${this.metric(this.tr("desired"), t.decision.desired, "°C")}</div><p>${this.reason(t.decision.reason)}</p>${this.sourceSummary(t)}${this.hass?.user?.is_admin ? r`<button ?disabled=${this.busy} @click=${() => this.mutate("test_proposal", { zone: t.id })}>${this.tr("test_notification")}</button>` : d}
  <div class="stat"><span>${this.tr("humidity")}</span><span>${this.num(t.humidity, "%")} · ${this.num(t.absolute_humidity, "g/m³")}</span></div><div class="stat"><span>${this.tr("co2")} / ${this.tr("voc")}</span><span>${this.num(t.co2, "ppm")} / ${this.num(t.voc, "µg/m³")}</span></div>
  ${t.heat_loss_w_estimated !== null && t.heat_loss_w_estimated !== void 0 ? r`<div class="stat"><span>${this.tr("heat_loss")}</span><span>${this.num(t.heat_loss_w_estimated, "W")}</span></div>` : d}
  ${t.rates ? Object.entries(t.rates).map(([s, i]) => r`<p class="muted">${this.tr("model")} · ${s}: ${this.num(i.value, "°C/h")} · ${i.samples} ${this.tr("samples")} · ${this.tr(i.ready ? "ready" : "not_ready")}</p>`) : d}
  ${this.hass?.user?.is_admin ? r`<form class="control-row" @submit=${(s) => {
      s.preventDefault();
      const i = new FormData(s.target);
      this.mutate("override", { zone: t.id, value: Number(i.get("value")), minutes: Number(i.get("minutes")) });
    }}><label>${this.tr("override")}<input name="value" type="number" step="0.5" min=${5} max=${32} .value=${String(t.decision.desired ?? 20)} required></label><label>${this.tr("minutes")}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr("apply")}</button><button type="button" @click=${() => this.mutate("clear_override", { zone: t.id })}>${this.tr("clear")}</button></form>` : d}</section>`)}`;
  }
  savings(e) {
    return r`<div class="grid">${this.metric(this.tr("consumption"), e.totals.amount_observed_today, "m³")}${this.metric(this.tr("cost"), e.totals.cost_observed_today, "€")}</div><section class="card"><h2>${this.tr("savings")}</h2><p>${this.tr("coverage")}</p><p>${this.tr("no_savings")}</p><p class="muted">${this.tr("reference")}: ${e.totals.reference_method}</p><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "csv" });
        F(g + "-intervals.csv", t.csv, "text/csv");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("csv")}</button></section>`;
  }
  entityPicker(e, t, s, i = !1, n) {
    return r`<ha-selector .hass=${this.hass} .selector=${{ entity: { domain: t, ...n ? { device_class: n } : {}, multiple: i } }} .value=${e ?? (i ? [] : "")} @value-changed=${(a) => {
      a.stopPropagation(), s(a.detail.value ?? (i ? [] : ""));
    }}></ha-selector>`;
  }
  field(e) {
    const t = this.draft[e.key], s = e.label[this.lang], i = e.kind === "entity" ? this.entityPicker(t, e.domains ?? [], (n) => this.change(e.key, n)) : e.key === "notification_service" ? r`<select aria-label=${s} .value=${String(t ?? "")} @change=${(n) => this.change(e.key, n.target.value)}><option value="" .selected=${!t}>${this.tr("panel_only")}</option>${this.settingsView?.notification_services?.map((n) => r`<option value=${n} .selected=${t === n}>${n.replace("notify.mobile_app_", "")}</option>`)}</select>` : e.kind === "boolean" ? r`<input type="checkbox" aria-label=${s} .checked=${!!t} @change=${(n) => this.change(e.key, n.target.checked)}>` : e.kind === "select" ? r`<select aria-label=${s} .value=${String(t ?? "")} @change=${(n) => this.change(e.key, n.target.value)}>${e.options?.map((n) => r`<option value=${n} .selected=${t === n}>${this.reason(n)}</option>`)}</select>` : r`<div><input aria-label=${s} type=${e.kind === "time" ? "time" : e.kind === "datetime" ? "datetime-local" : e.kind === "number" ? "number" : "text"} step=${e.kind === "number" ? "any" : d} min=${e.minimum ?? d} max=${e.maximum ?? d} .value=${e.kind === "datetime" ? Vo(String(t ?? ""), this.settingsView?.timezone ?? this.data?.timezone ?? "UTC") : String(t ?? "")} @change=${(n) => {
      const a = n.target.value;
      this.change(e.key, e.kind === "number" ? Bo(a, this.lang) : a);
    }}>${e.kind === "datetime" ? r`<small class="muted">${this.settingsView?.timezone ?? this.data?.timezone ?? "UTC"} · ${this.tr("date_example")}</small>` : d}</div>`;
    return r`<div class="field"><label>${s}<div class="muted">${e.unit ?? ""}</div></label>${i}<details><summary aria-label=${this.tr("help")}>i</summary><p>${e.help[this.lang]}<br>${this.tr("recommended")}: ${String(e.default)} ${e.unit ?? ""}${e.minimum !== void 0 ? r`<br>${this.tr("allowed")}: ${e.minimum}–${e.maximum} ${e.unit ?? ""}` : d}</p></details></div>`;
  }
  zoneEditor(e, t) {
    return r`<div class="zone-editor"><div class="row"><h3>${String(e.name || e.id)}</h3><button @click=${() => this.change("zones", this.zones().filter((s, i) => i !== t).map((s) => ({ ...s, control_zones: (s.control_zones ?? []).filter((i) => i !== e.id) })))}>${this.tr("remove")}</button></div><div class="zone-fields">
  <label>${this.tr("name")}<input .value=${String(e.name ?? "")} @change=${(s) => this.updateZone(t, "name", s.target.value)}></label>
  <label>${this.tr("floor")}<select .value=${String(e.floor ?? "")} @change=${(s) => this.updateZone(t, "floor", s.target.value)}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((s) => r`<option value=${s} .selected=${(e.floor ?? "") === s}>${this.tr(s || "unassigned")}</option>`)}</select></label>
  <label><input type="checkbox" .checked=${e.control_enabled !== !1} @change=${(s) => this.updateZone(t, "control_enabled", s.target.checked)}> ${this.tr("control_enabled")}</label>
  ${["temperature", "humidity", "co2", "voc"].map((s) => r`<label>${this.tr(s)}${this.entityPicker(e[s + "_sources"] ?? (e[s] ? [e[s]] : []), ["sensor"], (i) => {
      this.updateZone(t, s + "_sources", i), this.updateZone(t, s, "");
    }, !0, s === "voc" ? void 0 : s === "co2" ? "carbon_dioxide" : s)}</label>`)}
  <label>${this.tr("aggregation")}<select .value=${String(e.aggregation ?? "mean")} @change=${(s) => this.updateZone(t, "aggregation", s.target.value)}>${["mean", "median"].map((s) => r`<option value=${s} .selected=${(e.aggregation ?? "mean") === s}>${this.tr(s)}</option>`)}</select></label>
  <label>${this.tr("minimum_sources")}<input type="number" min="1" max="20" .value=${String(e.minimum_sources ?? 1)} @change=${(s) => this.updateZone(t, "minimum_sources", Number(s.target.value))}></label>
  <label>${this.tr("actuator")}${this.entityPicker(e.actuator, ["climate"], (s) => this.updateZone(t, "actuator", s))}</label>
  <label>${this.tr("window")}${this.entityPicker(e.window, ["binary_sensor", "input_boolean"], (s) => this.updateZone(t, "window", s))}</label>
  ${d}
  ${d}
  </div><details><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("source_age_help")}</p><div class="zone-fields">${[...new Set(["temperature", "humidity", "co2", "voc"].flatMap((s) => e[s + "_sources"] ?? (e[s] ? [e[s]] : [])))].map((s) => r`<label>${this.entityName(s)}<small class="muted">${s}</small><input type="number" min="60" max="86400" .value=${String(e.source_max_age?.[s] ?? this.draft.stale_seconds ?? 900)} @change=${(i) => this.updateZone(t, "source_max_age", { ...e.source_max_age ?? {}, [s]: Number(i.target.value) })}></label>`)}</div></details></div>`;
  }
  entityName(e) {
    return String(this.hass?.states[e]?.attributes.friendly_name ?? e);
  }
  versionCheck() {
    const e = this.hass?.states["update." + g], t = e?.attributes;
    return r`<p class="muted">${this.tr("installed")}: ${this.data?.version ?? "—"} · ${t ? r`${this.tr("latest")}: ${String(t.latest_version ?? "—")} · ${this.tr(e?.state === "on" ? "update_available" : "up_to_date")}` : this.tr("version_unavailable")} <a href="/config/marketplace">Marketplace</a>${typeof t?.release_url == "string" && t.release_url.startsWith("https://github.com/remb0/") ? r` · <a href=${t.release_url} target="_blank" rel="noopener">${this.tr("release_notes")}</a>` : d}</p>`;
  }
  authority(e) {
    return r`<section class="card"><h2>${this.tr("armed")}</h2><p class="muted">${this.tr("authority_help")}</p>${this.hass?.user?.is_admin ? r`<div class="control-row"><label>${this.tr("armed")}<select .value=${this.selectedControl} @change=${(t) => this.selectedControl = t.target.value}>${["shadow", "without_notifications", "with_notifications"].map((t) => r`<option value=${t} .selected=${this.selectedControl === t}>${this.tr("authority_" + t)}</option>`)}</select></label><button ?disabled=${this.busy} @click=${() => this.mutate("control", { control: this.selectedControl })}>${this.tr("apply")}</button></div>` : d}<p>${this.tr("active_authority")}: ${this.tr("authority_" + (e.control ?? "shadow"))}</p></section>
  ${(e.proposals ?? []).map((t) => r`<section class="card"><h3>${t.simulation ? this.tr("simulation") : this.tr("proposal")} · ${t.name}</h3><p>${this.num(t.value, "°C")} · ${this.tr("expires")}: ${new Date(t.expires * 1e3).toLocaleString(this.lang)}</p>${this.hass?.user?.is_admin ? r`<div class="actions"><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "accept" })}>${this.tr(t.simulation ? "simulate" : "execute")}</button><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "skip" })}>${this.tr("skip")}</button></div>` : d}</section>`)}`;
  }
  sourceSummary(e) {
    return r`${Object.entries(e.samples ?? {}).filter(([, t]) => t.sources.length).map(([t, s]) => r`<details class="source-summary"><summary>${this.tr(t)} · ${s.valid_sources}/${s.sources.length} · ${this.tr("minimum_sources")}: ${s.required_sources}</summary>${s.sources.map((i) => r`<p>${i.name}: ${this.num(i.value)} · ${this.tr(i.included ? "included" : "excluded")} · ${this.tr("sample_age")}: ${this.num(i.age_seconds === null ? null : i.age_seconds / 60, "min")} / ${this.num(i.maximum_age_seconds / 60, "min")}</p>`)}</details>`)}`;
  }
  settings() {
    const e = this.settingsView;
    if (!e) return r`<p>${this.tr("loading")}</p>`;
    const t = [...new Set(e.fields.filter((s) => s.kind !== "zones").map((s) => s.group))];
    return r`<div class="actions"><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("settings", this.draft)}>${this.tr("save")}</button><button @click=${() => F(g + "-config.json", JSON.stringify({ domain: g, version: 1, settings: this.draft }, null, 2), "application/json")}>${this.tr("export")}</button><label><button @click=${() => this.renderRoot.querySelector("#import")?.click()}>${this.tr("import_config")}</button><input id="import" type="file" accept="application/json" hidden @change=${async (s) => {
      try {
        const i = s.target.files?.[0];
        if (!i) return;
        if (i.size > 5e5) throw Error("Configuration too large");
        await this.mutate("import", JSON.parse(await i.text()));
      } catch (i) {
        this.error = String(i);
      }
    }}></label><button @click=${() => {
      confirm(this.tr("confirm_reset")) && this.mutate("reset");
    }}>${this.tr("reset")}</button></div>
  <input class="search" type="search" aria-label=${this.tr("search")} placeholder=${this.tr("search")} .value=${this.query} @input=${(s) => this.query = s.target.value}>
  ${t.map((s) => {
      const i = e.fields.filter((n) => n.group === s && n.kind !== "zones" && (!this.query || (n.label[this.lang] + " " + n.help[this.lang]).toLowerCase().includes(this.query.toLowerCase())));
      return i.length ? r`<section class="card"><h2>${s}</h2>${i.map((n) => this.field(n))}</section>` : d;
    })}
  <section class="card"><h2>${this.tr("zone")}</h2>${this.zones().map((s, i) => this.zoneEditor(s, i))}<button @click=${() => this.change("zones", [...this.zones(), { id: "zone_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12), name: this.tr("default_name") }])}>+ ${this.tr("add")}</button></section>`;
  }
  diagnostics(e) {
    return r`<section class="card"><h2>${this.tr("diagnostics")}</h2><div class="stat"><span>${this.tr("mode")}</span><strong>${this.reason(e.mode)}</strong></div><div class="stat"><span>${this.tr("armed")}</span><strong>${this.tr("authority_" + (e.control ?? "shadow"))}</strong></div><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "diagnostics" });
        F(g + "-diagnostics.json", JSON.stringify(t, null, 2), "application/json");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("diagnostic_export")}</button></section>
  <section class="card"><h2>${this.tr("issues")}</h2>${e.issues.length ? e.issues.map((t) => r`<p class="banner">${this.tr(t.role ?? "source")} · ${t.entity ? this.entityName(t.entity) : t.zone ?? ""}<br><span class="muted">${this.reason(t.code)}${t.age_seconds !== void 0 ? r` · ${this.tr("sample_age")}: ${this.num(t.age_seconds / 60, "min")} / ${this.num((t.maximum_age_seconds ?? 0) / 60, "min")}` : d}${t.required_sources !== void 0 ? r` · ${t.valid_sources}/${t.required_sources}` : d}</span></p>`) : r`<p class="good">${this.tr("no_issues")}</p>`}</section><section class="card"><h2>${this.tr("events")}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("reason")}</th></tr></thead><tbody>${[...e.events].reverse().map((t) => r`<tr><td>${new Date(t.at).toLocaleString(this.lang)}</td><td>${t.zone ?? "—"}</td><td>${t.code} · ${this.reason(t.reason ?? null)}</td></tr>`)}</tbody></table>${e.events.length ? d : r`<p class="muted">${this.tr("no_events")}</p>`}</div></section>`;
  }
}
function qo() {
  const o = g + "-fonts";
  if (document.getElementById(o)) return;
  const e = document.createElement("style");
  e.id = o, e.textContent = [["Inter", 400, "inter-latin-400-normal.woff2"], ["Inter", 600, "inter-latin-600-normal.woff2"], ["Inter", 700, "inter-latin-700-normal.woff2"], ["Space Grotesk", 700, "space-grotesk-latin-700-normal.woff2"]].map(([t, s, i]) => `@font-face{font-family:'${t}';font-weight:${s};font-display:swap;src:url('/${g}_static/fonts/${i}') format('woff2')}`).join(""), document.head.append(e);
}
qo();
customElements.get(g + "-panel") || customElements.define(g + "-panel", Zo);
class Fo extends x {
  constructor() {
    super(...arguments), this.config = {}, this.error = "";
  }
  static {
    this.properties = { hass: { attribute: !1 }, data: { state: !0 }, config: { attribute: !1 }, error: { state: !0 } };
  }
  setConfig(e) {
    this.config = e;
  }
  getCardSize() {
    return 3;
  }
  connectedCallback() {
    super.connectedCallback(), this.timer = window.setInterval(() => {
      this.load();
    }, 3e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), clearInterval(this.timer);
  }
  updated(e) {
    e.has("hass") && !this.data && this.load();
  }
  async load() {
    if (this.hass)
      try {
        let e = this.config.entry_id;
        e || (e = (await this.hass.callWS({ type: g + "/read" })).entries[0]?.id), e && (this.data = await this.hass.callWS({ type: g + "/read", entry_id: e }));
      } catch (e) {
        this.error = String(e);
      }
  }
  render() {
    const e = this.data?.zones.filter((t) => !this.config.zone || t.id === this.config.zone) ?? [];
    return r`<ha-card header=${g.toUpperCase()}><div style="padding:16px"><p>${U(R(this.hass?.language), this.data?.armed ? "reasons." + this.data.mode : "shadow")}</p>${this.error ? r`<p>${this.error}</p>` : d}${e.map((t) => r`<p><b>${t.name || t.id}</b> · ${t.temperature ?? "—"} °C · ${t.humidity ?? "—"} %<br>${U(R(this.hass?.language), "desired")}: ${t.decision.desired ?? "—"} · ${U(R(this.hass?.language), "reasons." + t.decision.reason)}</p>`)}</div></ha-card>`;
  }
}
customElements.get(g + "-card") || customElements.define(g + "-card", Fo);
const j = window;
j.customCards = j.customCards ?? [];
j.customCards.some((o) => o.type === g + "-card") || j.customCards.push({ type: g + "-card", name: g.toUpperCase(), description: "Qualified observations and shadow proposals" });
export {
  Zo as Panel
};
