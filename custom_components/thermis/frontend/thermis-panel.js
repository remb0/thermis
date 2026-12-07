const Z = globalThis, X = Z.ShadowRoot && (Z.ShadyCSS === void 0 || Z.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Q = /* @__PURE__ */ Symbol(), ne = /* @__PURE__ */ new WeakMap();
let ve = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== Q) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (X && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = ne.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && ne.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ze = (o) => new ve(typeof o == "string" ? o : o + "", void 0, Q), D = (o, ...e) => {
  const t = o.length === 1 ? o[0] : e.reduce((i, s, n) => i + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + o[n + 1], o[0]);
  return new ve(t, o, Q);
}, Se = (o, e) => {
  if (X) o.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), s = Z.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = t.cssText, o.appendChild(i);
  }
}, ae = X ? (o) => o : (o) => o instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return ze(t);
})(o) : o;
const { is: Ae, defineProperty: Ce, getOwnPropertyDescriptor: Ee, getOwnPropertyNames: je, getOwnPropertySymbols: Ne, getPrototypeOf: De } = Object, G = globalThis, re = G.trustedTypes, Me = re ? re.emptyScript : "", Oe = G.reactiveElementPolyfillSupport, T = (o, e) => o, K = { toAttribute(o, e) {
  switch (e) {
    case Boolean:
      o = o ? Me : null;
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
} }, $e = (o, e) => !Ae(o, e), oe = { attribute: !0, type: String, converter: K, reflect: !1, useDefault: !1, hasChanged: $e };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), G.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let E = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = oe) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, i, t);
      s !== void 0 && Ce(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: s, set: n } = Ee(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: s, set(a) {
      const c = s?.call(this);
      n?.call(this, a), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? oe;
  }
  static _$Ei() {
    if (this.hasOwnProperty(T("elementProperties"))) return;
    const e = De(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(T("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(T("properties"))) {
      const t = this.properties, i = [...je(t), ...Ne(t)];
      for (const s of i) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [i, s] of t) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, i] of this.elementProperties) {
      const s = this._$Eu(t, i);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const s of i) t.unshift(ae(s));
    } else e !== void 0 && t.push(ae(e));
    return t;
  }
  static _$Eu(e, t) {
    const i = t.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof e == "string" ? e.toLowerCase() : void 0;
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
    for (const i of t.keys()) this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Se(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, i) {
    this._$AK(e, i);
  }
  _$ET(e, t) {
    const i = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, i);
    if (s !== void 0 && i.reflect === !0) {
      const n = (i.converter?.toAttribute !== void 0 ? i.converter : K).toAttribute(t, i.type);
      this._$Em = e, n == null ? this.removeAttribute(s) : this.setAttribute(s, n), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, s = i._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const n = i.getPropertyOptions(s), a = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : K;
      this._$Em = s;
      const c = a.fromAttribute(t, n.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, s = !1, n) {
    if (e !== void 0) {
      const a = this.constructor;
      if (s === !1 && (n = this[e]), i ??= a.getPropertyOptions(e), !((i.hasChanged ?? $e)(n, t) || i.useDefault && i.reflect && n === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: s, wrapped: n }, a) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), n !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [s, n] of this._$Ep) this[s] = n;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, n] of i) {
        const { wrapped: a } = n, c = this[s];
        a !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, n, c);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (i) {
      throw e = !1, this._$EM(), i;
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
E.elementStyles = [], E.shadowRootOptions = { mode: "open" }, E[T("elementProperties")] = /* @__PURE__ */ new Map(), E[T("finalized")] = /* @__PURE__ */ new Map(), Oe?.({ ReactiveElement: E }), (G.reactiveElementVersions ??= []).push("2.1.2");
const ee = globalThis, le = (o) => o, L = ee.trustedTypes, ce = L ? L.createPolicy("lit-html", { createHTML: (o) => o }) : void 0, _e = "$lit$", w = `lit$${Math.random().toFixed(9).slice(2)}$`, be = "?" + w, Pe = `<${be}>`, S = document, H = () => S.createComment(""), U = (o) => o === null || typeof o != "object" && typeof o != "function", te = Array.isArray, Te = (o) => te(o) || typeof o?.[Symbol.iterator] == "function", J = `[ 	
\f\r]`, O = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, de = /-->/g, he = />/g, k = RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ue = /'/g, pe = /"/g, ye = /^(?:script|style|textarea|title)$/i, we = (o) => (e, ...t) => ({ _$litType$: o, strings: e, values: t }), r = we(1), f = we(2), j = /* @__PURE__ */ Symbol.for("lit-noChange"), d = /* @__PURE__ */ Symbol.for("lit-nothing"), me = /* @__PURE__ */ new WeakMap(), z = S.createTreeWalker(S, 129);
function xe(o, e) {
  if (!te(o) || !o.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ce !== void 0 ? ce.createHTML(e) : e;
}
const Ve = (o, e) => {
  const t = o.length - 1, i = [];
  let s, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = O;
  for (let c = 0; c < t; c++) {
    const h = o[c];
    let u, m, p = -1, v = 0;
    for (; v < h.length && (a.lastIndex = v, m = a.exec(h), m !== null); ) v = a.lastIndex, a === O ? m[1] === "!--" ? a = de : m[1] !== void 0 ? a = he : m[2] !== void 0 ? (ye.test(m[2]) && (s = RegExp("</" + m[2], "g")), a = k) : m[3] !== void 0 && (a = k) : a === k ? m[0] === ">" ? (a = s ?? O, p = -1) : m[1] === void 0 ? p = -2 : (p = a.lastIndex - m[2].length, u = m[1], a = m[3] === void 0 ? k : m[3] === '"' ? pe : ue) : a === pe || a === ue ? a = k : a === de || a === he ? a = O : (a = k, s = void 0);
    const $ = a === k && o[c + 1].startsWith("/>") ? " " : "";
    n += a === O ? h + Pe : p >= 0 ? (i.push(u), h.slice(0, p) + _e + h.slice(p) + w + $) : h + w + (p === -2 ? c : $);
  }
  return [xe(o, n + (o[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class W {
  constructor({ strings: e, _$litType$: t }, i) {
    let s;
    this.parts = [];
    let n = 0, a = 0;
    const c = e.length - 1, h = this.parts, [u, m] = Ve(e, t);
    if (this.el = W.createElement(u, i), z.currentNode = this.el.content, t === 2 || t === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (s = z.nextNode()) !== null && h.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const p of s.getAttributeNames()) if (p.endsWith(_e)) {
          const v = m[a++], $ = s.getAttribute(p).split(w), x = /([.?@])?(.*)/.exec(v);
          h.push({ type: 1, index: n, name: x[2], strings: $, ctor: x[1] === "." ? He : x[1] === "?" ? Ue : x[1] === "@" ? We : F }), s.removeAttribute(p);
        } else p.startsWith(w) && (h.push({ type: 6, index: n }), s.removeAttribute(p));
        if (ye.test(s.tagName)) {
          const p = s.textContent.split(w), v = p.length - 1;
          if (v > 0) {
            s.textContent = L ? L.emptyScript : "";
            for (let $ = 0; $ < v; $++) s.append(p[$], H()), z.nextNode(), h.push({ type: 2, index: ++n });
            s.append(p[v], H());
          }
        }
      } else if (s.nodeType === 8) if (s.data === be) h.push({ type: 2, index: n });
      else {
        let p = -1;
        for (; (p = s.data.indexOf(w, p + 1)) !== -1; ) h.push({ type: 7, index: n }), p += w.length - 1;
      }
      n++;
    }
  }
  static createElement(e, t) {
    const i = S.createElement("template");
    return i.innerHTML = e, i;
  }
}
function N(o, e, t = o, i) {
  if (e === j) return e;
  let s = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const n = U(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== n && (s?._$AO?.(!1), n === void 0 ? s = void 0 : (s = new n(o), s._$AT(o, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = s : t._$Cl = s), s !== void 0 && (e = N(o, s._$AS(o, e.values), s, i)), e;
}
class Re {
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
    const { el: { content: t }, parts: i } = this._$AD, s = (e?.creationScope ?? S).importNode(t, !0);
    z.currentNode = s;
    let n = z.nextNode(), a = 0, c = 0, h = i[0];
    for (; h !== void 0; ) {
      if (a === h.index) {
        let u;
        h.type === 2 ? u = new B(n, n.nextSibling, this, e) : h.type === 1 ? u = new h.ctor(n, h.name, h.strings, this, e) : h.type === 6 && (u = new Be(n, this, e)), this._$AV.push(u), h = i[++c];
      }
      a !== h?.index && (n = z.nextNode(), a++);
    }
    return z.currentNode = S, s;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class B {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, s) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = N(this, e, t), U(e) ? e === d || e == null || e === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : e !== this._$AH && e !== j && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Te(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== d && U(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = W.createElement(xe(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const n = new Re(s, this), a = n.u(this.options);
      n.p(t), this.T(a), this._$AH = n;
    }
  }
  _$AC(e) {
    let t = me.get(e.strings);
    return t === void 0 && me.set(e.strings, t = new W(e)), t;
  }
  k(e) {
    te(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, s = 0;
    for (const n of e) s === t.length ? t.push(i = new B(this.O(H()), this.O(H()), this, this.options)) : i = t[s], i._$AI(n), s++;
    s < t.length && (this._$AR(i && i._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = le(e).nextSibling;
      le(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class F {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, s, n) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = n, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = d;
  }
  _$AI(e, t = this, i, s) {
    const n = this.strings;
    let a = !1;
    if (n === void 0) e = N(this, e, t, 0), a = !U(e) || e !== this._$AH && e !== j, a && (this._$AH = e);
    else {
      const c = e;
      let h, u;
      for (e = n[0], h = 0; h < n.length - 1; h++) u = N(this, c[i + h], t, h), u === j && (u = this._$AH[h]), a ||= !U(u) || u !== this._$AH[h], u === d ? e = d : e !== d && (e += (u ?? "") + n[h + 1]), this._$AH[h] = u;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class He extends F {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === d ? void 0 : e;
  }
}
class Ue extends F {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== d);
  }
}
class We extends F {
  constructor(e, t, i, s, n) {
    super(e, t, i, s, n), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = N(this, e, t, 0) ?? d) === j) return;
    const i = this._$AH, s = e === d && i !== d || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, n = e !== d && (i === d || s);
    s && this.element.removeEventListener(this.name, this, i), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Be {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    N(this, e);
  }
}
const Ie = ee.litHtmlPolyfillSupport;
Ie?.(W, B), (ee.litHtmlVersions ??= []).push("3.3.3");
const Ze = (o, e, t) => {
  const i = t?.renderBefore ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const n = t?.renderBefore ?? null;
    i._$litPart$ = s = new B(e.insertBefore(H(), n), n, void 0, t ?? {});
  }
  return s._$AI(o), s;
};
const ie = globalThis;
class y extends E {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ze(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return j;
  }
}
y._$litElement$ = !0, y.finalized = !0, ie.litElementHydrateSupport?.({ LitElement: y });
const Le = ie.litElementPolyfillSupport;
Le?.({ LitElement: y });
(ie.litElementVersions ??= []).push("4.2.2");
function qe(o) {
  return o === "thermis" ? f`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="THERMIS logo"><path d="M22 3c3 10-7 12-4 20 1-4 4-6 7-8 0 5 8 8 7 15C30 42 7 39 8 26 8 16 19 14 22 3Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 24c-7 7-4 12 1 12 6 0 7-7 2-10" fill="currentColor" opacity=".55"/></svg>` : f`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="AERIS logo"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 15h23c10 0 10-12 3-12-5 0-7 5-4 7"/><path d="M6 22h26c9 0 9 13 1 13-5 0-7-5-4-7"/><path d="M2 29h15c7 0 7 8 1 8"/></g></svg>`;
}
const Ge = D`
:host{font-size:15px}main{max-width:1600px;padding:26px 48px 64px}h1,h2,h3{font-family:var(--z-font)}h2{font-size:22px;letter-spacing:-.3px}.app-header{display:flex;flex-wrap:wrap;align-items:center;gap:22px;padding:12px 26px;margin:0;background:var(--z-card);border-bottom:1px solid var(--z-border)}.brand{display:flex;align-items:center;gap:13px;flex-shrink:0}.brand-mark{display:block;width:34px;height:40px;color:var(--accent)}.brand h1{font-size:23px;letter-spacing:3px;line-height:1;margin:0;font-weight:650}.app-tabs{display:flex;gap:2px;align-items:center;flex:1;padding:0;margin:0;border:0;border-radius:0;background:none;min-width:0;overflow:auto}.app-tabs button{flex:0 0 auto;padding:12px 17px;border-radius:30px;font-size:15px;background:none;color:var(--z-text)}.app-tabs button.active{background:var(--z-text);color:var(--z-card);font-weight:600}.header-tools{display:flex;align-items:center;gap:12px;flex-shrink:0}.header-status{font-size:13px;border:1px solid var(--z-border);border-radius:24px;padding:9px 14px;white-space:nowrap}.header-refresh{min-height:36px;width:36px;padding:0;border-radius:50%;background:none}.version-details{position:relative}.version-details>summary{width:auto;height:auto;border:0;line-height:1.4;border-radius:6px;padding:7px 0;color:var(--z-muted);font-size:13px;font-weight:400;white-space:nowrap}.version-details[open]{grid-column:auto}.version-popover{position:absolute;z-index:10;right:0;top:100%;width:300px;max-width:80vw;padding:16px;background:var(--z-card);border:1px solid var(--z-border);border-radius:14px;box-shadow:0 8px 25px #0002;overflow-wrap:anywhere}.version-popover p{background:none;padding:0;margin:8px 0}.settings-layout{display:grid;grid-template-columns:260px minmax(0,1fr);gap:24px;align-items:start}.settings-nav{display:flex;flex-direction:column;gap:0;position:sticky;top:18px;max-height:calc(100vh - 40px);overflow-y:auto;border:1px solid var(--z-border);border-radius:20px;padding:10px;background:var(--z-card);margin:0;overflow-x:hidden;overflow-y:auto}.settings-nav button{flex:none;display:block;text-align:left;width:100%;padding:14px 15px;border:0;border-radius:12px;background:none;color:var(--z-text);white-space:normal;line-height:1.4}.settings-nav button strong{display:block;font-weight:500;font-size:15px}.settings-nav button small{display:block;font-size:12px;color:var(--z-muted);margin-top:2px}.settings-nav button.active{background:var(--z-text);color:var(--z-card)}.settings-nav button.active strong{font-weight:650}.settings-nav button.active small{color:inherit;opacity:.72}.settings-content{min-width:0}.settings-content>.card{padding:26px;border-radius:20px}.settings-content>.card>h2{margin-bottom:20px}.settings-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:24px}.settings-top .search{margin:0;max-width:360px}.settings-top h2{margin-bottom:5px}.settings-top p{margin:0}.settings-tools{margin-bottom:18px}.settings-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:14px 0;margin-top:8px;border-top:1px solid var(--z-border)}.field{grid-template-columns:minmax(0,1fr) minmax(150px,240px);gap:24px;padding:22px 0;align-items:start}.field:first-of-type{padding-top:10px}.field:last-child{border-bottom:0}.field-copy{min-width:0}.field-title{display:flex;gap:9px;align-items:center;margin-bottom:7px;font-size:16px;font-weight:600}.field-title label{font-size:inherit;font-weight:inherit}.field-help{margin:0;color:var(--z-muted);font-size:14px;line-height:1.5}.field-default{display:block;color:var(--z-muted);font-size:12px;margin-top:6px}.field .reset-field{min-height:24px;padding:0;font-size:12px;color:var(--z-muted);background:none;border:0}.field-control{display:flex;align-items:start;gap:10px;justify-content:flex-end;min-width:0}.field-control>div{flex:1;min-width:0}.field-control .field-unit{padding-top:12px;color:var(--z-muted);font-size:13px;white-space:nowrap}.field-control input:not([type=checkbox]){text-align:right;min-height:44px}.field-control:has(input[type=checkbox])>div{flex:0 0 auto}.field-control input[type=checkbox]{margin-top:10px;appearance:none;width:42px;height:24px;border-radius:20px;background:var(--z-track);position:relative;cursor:pointer}.field-control input[type=checkbox]::after{content:'';position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:var(--z-muted);transition:transform .15s}.field-control input[type=checkbox]:checked{background:var(--accent);border-color:var(--accent)}.field-control input[type=checkbox]:checked::after{transform:translateX(18px);background:#fff}.field-control ha-selector{display:block;width:100%}.field-info{display:inline-block}.field-info>summary{width:24px;height:24px;line-height:22px;border-color:#668eb8;color:#668eb8;font-family:serif;font-style:italic;font-weight:500}.field-info[open]{grid-column:auto}.field-info p{margin:8px 0;font-weight:400}.settings-content>.banner{margin-bottom:16px}.primary{background:var(--z-text);color:var(--z-card);border-color:var(--z-text)}
@media(max-width:1150px){.app-header{gap:12px 20px}.app-tabs{order:3;flex-basis:100%}.header-tools{margin-left:auto}main{padding:24px}.settings-layout{grid-template-columns:220px minmax(0,1fr);gap:18px}}
@media(max-width:700px){.app-header{padding:14px 16px;flex-direction:row;align-items:center}.brand h1{font-size:20px}.brand-mark{width:29px;height:32px}.header-tools{gap:8px}.header-status{font-size:11px;padding:7px 9px}.header-refresh{display:none}.version-details>summary{font-size:12px}.app-tabs{gap:2px}.app-tabs button{padding:10px 13px;font-size:14px}main{padding:20px 14px 40px}.settings-layout{grid-template-columns:minmax(0,1fr);gap:18px}.settings-nav{position:static;flex-direction:row;overflow-x:auto;border-radius:14px;padding:5px;max-width:100%}.settings-nav button{flex:0 0 auto;width:auto;padding:10px 13px;white-space:nowrap}.settings-nav button small{display:none}.settings-nav button strong{font-size:13px}.settings-content>.card{padding:20px}.field{grid-template-columns:minmax(0,1fr);gap:12px;padding:20px 0}.field>div{grid-column:1}.field-control{max-width:100%;justify-content:flex-start}.field-control>div{max-width:none}.field-control input:not([type=checkbox]){text-align:left}.settings-top{display:block}.settings-top .search{margin-top:16px;max-width:none}.field-title{font-size:15px}.settings-actions .primary{flex:1}.version-popover{right:0}}
@media(max-width:390px){.header-status{max-width:100px;overflow:hidden;text-overflow:ellipsis}.app-header{gap:10px}.brand{gap:8px}.header-tools{gap:7px}.brand h1{font-size:18px;letter-spacing:2px}}
`;
class Fe extends y {
  constructor() {
    super(...arguments), this.entities = [], this.cvEntities = [], this.cards = [], this.generation = 0, this.signature = "";
  }
  static {
    this.properties = { hass: { attribute: !1 }, entities: { attribute: !1 }, cvEntities: { attribute: !1 }, cards: { state: !0 } };
  }
  static {
    this.styles = D`:host{display:block}section{margin:18px 0;border:1px solid var(--z-border,#ddd);border-radius:14px;padding:18px}table{width:100%;border-collapse:collapse;font-size:13px;overflow-wrap:anywhere}td,th{text-align:left;padding:9px 5px;border-bottom:1px solid var(--z-border,#ddd)}.scroll{overflow:auto}p{line-height:1.5}.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin-top:16px}`;
  }
  updated(e) {
    for (const i of this.cards) i.hass = this.hass;
    const t = JSON.stringify(this.entities.map((i) => [i, this.hass?.states[i]?.attributes.unit_of_measurement, this.cvEntities.includes(i)]));
    (e.has("entities") || e.has("cvEntities") || e.has("hass")) && t !== this.signature && (this.signature = t, this.loadCards());
  }
  async loadCards() {
    const e = ++this.generation, t = window;
    if (t.loadCardHelpers)
      try {
        const i = await t.loadCardHelpers(), s = /* @__PURE__ */ new Map();
        for (const a of this.entities) {
          const c = this.hass?.states[a]?.attributes.unit_of_measurement;
          if (typeof c == "string" && ["°C", "°F", "%"].includes(c)) {
            const h = (this.cvEntities.includes(a) ? "CV · " : "") + c;
            s.set(h, [...s.get(h) ?? [], a]);
          }
        }
        const n = Array.from(s, ([a, c]) => i.createCardElement({ type: "history-graph", title: `${this.hass?.language?.startsWith("nl") ? "Bronvergelijking" : "Source comparison"} · ${a}`, hours_to_show: 24, entities: c }));
        if (e !== this.generation) return;
        for (const a of n) a.hass = this.hass;
        this.cards = n;
      } catch {
        this.cards = [];
      }
  }
  render() {
    const e = this.hass?.language?.startsWith("nl");
    return this.entities.length ? r`<section><h2>${e ? "Bronnen en aanvullende metingen" : "Sources and supporting measurements"}</h2><p>${e ? "Deze bronnen zijn zichtbaar als context en vergelijking. Alleen de geselecteerde zonebronnen bepalen het regelgemiddelde. Onbekende waarden worden niet door nul vervangen." : "These sources provide context and comparison. Only selected zone sources determine the control aggregate. Unknown values are not replaced with zero."}</p><div class="scroll"><table><thead><tr><th>${e ? "Bron" : "Source"}</th><th>${e ? "Waarde" : "Value"}</th></tr></thead><tbody>${this.entities.map((t) => {
      const i = this.hass?.states[t];
      return r`<tr><td>${String(i?.attributes.friendly_name ?? t)}</td><td>${i?.state ?? "unknown"} ${String(i?.attributes.unit_of_measurement ?? "")}</td></tr>`;
    })}</tbody></table></div><div class="charts">${this.cards}</div></section>` : "";
  }
}
customElements.get("thermis-context-sources") || customElements.define("thermis-context-sources", Fe);
const Je = D`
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
`, Ye = "Plan", Ke = "Control", Xe = "Savings", Qe = "Settings", et = "Diagnostics", tt = "Shadow Mode · automatic control off", it = "Refresh", st = "Connecting to Home Assistant…", nt = "Connection failed. Retry or check Diagnostics.", at = "No zones configured. Add sources and zones in Settings.", rt = "Measured history", ot = "Prediction", lt = "No qualified prediction yet. Requires weather coverage and enough valid learning samples.", ct = "Outside", dt = "Current tariff", ht = "Presence", ut = "Shower", pt = "Vacation", mt = "Unknown", gt = "Yes", ft = "No", vt = "Temperature", $t = "Humidity", _t = "CO₂", bt = "VOC", yt = "Proposed target", wt = "Actual target", xt = "Reason", kt = "Blocked by", zt = "Temporary proposal", St = "Duration (minutes)", At = "Apply", Ct = "Clear override", Et = "Save settings", jt = "Search settings", Nt = "Import configuration", Dt = "Restore defaults", Mt = "Zone", Ot = "Add zone", Pt = "Remove", Tt = "Name", Vt = "Actuator", Rt = "Open window", Ht = "Select stages (low to high, comma separated)", Ut = "Number device minimum", Wt = "Number device maximum", Bt = "Area", It = "Device", Zt = "Duration", Lt = "Observed intervals only; this is not a complete day total.", qt = "Savings are not established yet. Reference model and uncertainty need calibration; no financial claim is made.", Gt = "Observed consumption today", Ft = "Known cost of observed intervals", Jt = "Reference method", Yt = "Download CSV", Kt = "Anonymous diagnostics", Xt = "Mode", Qt = "Physical authority", ei = "Source checks", ti = "Decision and action log", ii = "Automatic control off", si = "No configured-source issues detected.", ni = "No action requests recorded.", ai = "Now", ri = "Source", oi = "Information", li = "Unit", ci = "Initial value", di = "Allowed range", hi = "Configuration imported in Shadow Mode.", ui = "Settings saved. Physical authority remains disabled.", pi = "Request failed", mi = "Restore defaults? Source selections and zones will be cleared. History remains stored.", gi = "No loaded integration entry. Add the integration under Devices & services.", fi = "Future", vi = "Past", $i = "Estimated sensible heat loss", _i = "Outdoor air is drier", bi = "Thermal learning", yi = "samples", wi = "Ready", xi = "Not ready", ki = "Observations and proposals", zi = "Beta · observe and validate", Si = "Tariff validity", Ai = "Available weather forecast", Ci = "Existing manual override has priority.", Ei = "New zone", ji = "Changing mode never arms physical control in this beta.", Ni = "Prediction is a simplified model, not an observed outcome. The band describes empirical rate spread.", Di = { comfort: "Comfort period", night: "Night setback", away: "Confirmed absence", vacation: "Vacation", manual_override: "Manual override", summer: "Summer mode", open_window: "Open window", frost: "Frost protection", missing_temperature: "Temperature unavailable", air_quality: "Air quality priority", shower_or_humidity: "Shower, cooking or humidity demand", drying: "Drying in progress", dry: "Dry conditions confirmed", base_ventilation: "Necessary base ventilation", missing_sensors: "Sensor failure fallback", boost_limit_check_sensors: "Boost timer limit: check sensors", minimum_switch_interval: "Minimum switching interval", shadow: "Shadow mode", monitoring: "Monitoring", paused: "Paused", not_armed: "Physical authority not granted", advice: "Advice", automatic: "Automatic", sensor_unavailable_or_stale: "Missing or stale measurement", competing_controller: "Another controller owns this actuator", entity: "Sensor or manual price", zephyr: "ZEPHYR · all-in quarter prices", source_missing: "Source does not exist", source_unavailable: "Source unknown or unavailable", source_invalid: "Invalid value or unit", source_timestamp_invalid: "Invalid sample time", source_stale: "Last report too old", insufficient_sources: "Insufficient valid sources", analysis_only: "Observation only · excluded from control", simulation: "Simulation recorded", skipped: "Skipped", approval_required: "Awaiting choice", zephyr_current_price_missing: "ZEPHYR has no valid current price", zephyr_not_loaded_or_ambiguous: "No unique loaded ZEPHYR instance", zephyr_prices_invalid: "ZEPHYR price format unusable", notification_service_unavailable: "Phone notification service unavailable; use panel", notification_delivery_failed: "Phone notification failed; use panel", service_failed: "Service failed; authority revoked", source_jump: "Sudden measurement jump", source_flatline_suspected: "Unchanged for a long time; check source", source_outlier: "Outlier against agreeing peers", source_disagreement: "Sources disagree", shared_physical_source: "Same device; not counted twice", sustained_source_outage: "Sustained source outage", manual_control: "Manual control temporarily has priority", manual_user: "Manual user action", external_or_device: "External system or device control", none: "No external controller declared", unknown: "Unknown; review first", node_red: "Node-RED (declared)", other: "Other external system (declared)", observation_only: "Observation only", weekly_schedule: "Weekly schedule", predictive_start: "Learned preheating", predictive_stop: "Learned early stop", learning: "Learning", insufficient_response_samples: "More heating and cooling samples needed", insufficient_temperature_spread: "More temperature variation needed", model_not_identifiable: "Model parameters not yet identifiable", response_coefficients_unphysical: "Model does not yet satisfy physical constraints", heating: "Heating", loss: "Heat loss", wind_loss: "Wind-dependent loss", cloud_solar_proxy: "Solar proxy from clouds", insufficient_drying_samples: "More qualified drying observations needed", drying_conditions_changed: "Fan stage or observation coverage changed", drying_trend_unreliable: "No reliable drying trend yet", no_drying_episode: "No suitable wet episode yet", observed_drying: "Expected drying at current observed fan stage", shower_sensor: "Existing shower detection", humidity_inferred: "Inferred from humidity; shower not proven", observation_gap: "Observation gap", episode_timeout: "Episode exceeded four hours; check conditions", drying_slower_than_reference: "Drying slower than learned reference", ventilator_power_anomaly: "Abnormal power at the same fan stage", insufficient_complete_days: "Not enough complete comparable days", outliers_reduce_coverage: "Insufficient days after outlier checking", no_fit: "No usable reference model yet", nonpositive_slope: "Reference model not plausible yet", learn_stage_power_first: "Learning fan power by stage", phone: "Phone", panel: "Panel", pending: "Awaiting feedback", confirmed: "Actual target confirmed", unconfirmed: "Target not confirmed; check device", failed: "Service failed", authority_revoked: "Automatic authority will be revoked", existing_controllers_retained: "Existing controllers are retained", recorded_history_retained: "Recorded history is retained", learning_context_changed: "Model context changes; recalibration required", observe: "Observe only", planned_return: "Planned return", calendar: "Calendar", manual_operations: "Manual operations", manual_raised_with_advice: "Raised manually with advice", manual_raised_without_advice: "Raised manually without advice", proposals: "Advice proposals", accepted: "Accepted", expired: "No response / expired", external_journal_writer: "Another journal or export writer is active", export_outcome_uncertain: "Export receipt uncertain; verify worksheet", thermostat_program: "Thermostat programme", thermostat_program_off: "Thermostat programme · off", tariff_unavailable: "Tariff is not available yet", tariff_source_missing: "The selected tariff source is missing", tariff_unit_invalid: "The tariff source has an invalid unit", tariff_source_unavailable: "The tariff source is unavailable; no price is assumed", tariff_validity_unknown: "The tariff validity period is unknown or expired", tariff_value_invalid: "The tariff source has no valid amount" }, Mi = "Floor", Oi = "Ground floor", Pi = "First floor", Ti = "Attic", Vi = "Unassigned", Ri = "Use this zone for control", Hi = "Control using these zones", Ui = "Empty selection: all enabled zones participate.", Wi = "Combine sensors", Bi = "Mean", Ii = "Median", Zi = "Minimum valid sources", Li = "Maximum age per source in seconds. Stale or invalid sources are excluded. The average requires a quorum of valid sources. A high local humidity or CO₂ peak retains priority.", qi = "Example: 20 Dec 2026 08:00. Start and end required; nonexistent or ambiguous DST times are rejected.", Gi = "Choices in this panel only", Fi = "Installed", Ji = "Latest", Yi = "Update available", Ki = "Up to date", Xi = "Marketplace version check unavailable", Qi = "Release notes", es = "Authority applies to this session. Restart, mode or configuration changes revoke it. Notifications require Execute before control. Shadow test choices remain simulations.", ts = "Shadow Mode · simulation only", is = "Physical control without notifications", ss = "Physical control with actionable notifications", ns = "Active choice", as = "Proposal", rs = "Shadow test", os = "Simulate", ls = "Execute", cs = "Skip", ds = "Expires", hs = "Test actionable notification (simulation)", us = "Included", ps = "Excluded", ms = "Sample age / allowed", gs = "Electricity · ZEPHYR", fs = "Physical control is enabled with the selected authority.", vs = "Display floor", $s = "All floors", _s = "Source confidence (lowest)", bs = "Manual control until", ys = "Next planned target", ws = "Preheat lead", xs = "Room response", ks = "Drying model", zs = "completed wet episodes", Ss = "Learned drying time", As = "Forecast validation", Cs = "Within uncertainty band", Es = "Controller/owner", js = "Reviewed", Ns = "Not reviewed", Ds = "Possible controllers", Ms = "Resume program", Os = "Sources by room and floor", Ps = "spread", Ts = "Notification practice test", Vs = "Use a zone notification test. Simulate and Skip never change devices. Let a test expire too. Phone interaction is verified only after a response arrives from the phone.", Rs = "Submitted to notification service", Hs = "Simulation chosen", Us = "Skip chosen", Ws = "Expired proposal", Bs = "Not tested", Is = "A successful notify call does not prove receipt on the phone. Panel and phone choices are recorded separately.", Zs = "Proposed and observed execution", Ls = "Status", qs = "No automatic device commands have been sent. Manual control is tracked separately.", Gs = "Shower and wet episode history", Fs = "Peak", Js = "Drying time", Ys = "Consumption and reference", Ks = "Only complete days with sufficient meter, weather and context coverage qualify. Reference training uses earlier days with comparable presence and comfort. A difference is not proven savings; without a reference consumption profile the euro difference remains unknown.", Xs = "qualified days", Qs = "Reference difference", en = "Reference before", tn = "Reference uncertainty band", sn = "Validation without future training data", nn = "days", an = "Day", rn = "Daily data coverage", on = "Meter", ln = "Weather", cn = "Presence/comfort", dn = "Complete", hn = "Partial", un = "Observed power by ventilation stage", pn = "Weekly schedule, return and ownership", mn = "Calendar for this zone", gn = "Meaning of active calendar event", fn = "Planned return", vn = "Return target", $n = "External controller", _n = "I reviewed this device’s controller ownership", bn = "Observe-only is the default. An event means absence or comfort only when explicitly selected here. Dates use the Home Assistant timezone.", yn = "Existing HA actions are checked by entity, group, device, area, floor and label. Declare Node-RED and other external systems yourself; unreviewed ownership blocks automatic control.", wn = "Zone weekly schedule", xn = "Add schedule interval", kn = "From", zn = "Until", Sn = "Mon", An = "Tue", Cn = "Wed", En = "Thu", jn = "Fri", Nn = "Sat", Dn = "Sun", Mn = "Setup wizard", On = "All settings", Pn = "Sources", Tn = "Rooms", Vn = "Controllers", Rn = "Source checks", Hn = "Impact", Un = "The wizard proposes settings and enables nothing. Save explicitly to persist changes; automatic control remains off after saving.", Wn = "Discovered rooms and sources", Bn = "No suitable room sources found", In = "Previous", Zn = "Next", Ln = "items", qn = "Settings impact", Gn = "Preview changes", Fn = "No changes", Jn = "Maintenance and attention", Yn = "No maintenance signals from available observations.", Kn = "Thermostat · manual control", Xn = "This card controls the existing thermostat directly when you change a setting. Automatic THERMIS control is separate. Manual changes take priority.", Qn = "Manual target", ea = "Set existing thermostat", ta = "Water consumption and shower", ia = "This is the whole-house water meter, not a dedicated shower measurement. The chart shows flow and both shower sources.", sa = "Water today", na = "Water flow", aa = "Shower text status", ra = "Shower detection", oa = { general: "General", advanced: "Advanced", sources: "Sources", tariffs: "Tariffs", comfort: "Comfort and planning", model: "Learning and reference", zones: "Zones", ventilation: "Ventilation", drying: "Drying", air_quality: "Air quality", physics: "House and airflow", airflow: "Airflow", safety: "Safety", journal: "Gas journal and export", previous_model: "Compare previous models", arrival: "Arrival and previous thermostat programme" }, la = {
  plan: Ye,
  control: Ke,
  savings: Xe,
  settings: Qe,
  diagnostics: et,
  shadow: tt,
  refresh: it,
  loading: st,
  error: nt,
  empty: at,
  observed: rt,
  predicted: ot,
  forecast_missing: lt,
  outside: ct,
  price: dt,
  presence: ht,
  shower: ut,
  vacation: pt,
  unknown: mt,
  yes: gt,
  no: ft,
  temperature: vt,
  humidity: $t,
  co2: _t,
  voc: bt,
  desired: yt,
  actual: wt,
  reason: xt,
  blocked: kt,
  override: zt,
  minutes: St,
  apply: At,
  clear: Ct,
  save: Et,
  search: jt,
  export: "Export configuration",
  import_config: Nt,
  reset: Dt,
  zone: Mt,
  add: Ot,
  remove: Pt,
  name: Tt,
  actuator: Vt,
  window: Rt,
  select_options: Ht,
  number_min: Ut,
  number_max: Wt,
  area: Bt,
  device: It,
  duration: Zt,
  coverage: Lt,
  no_savings: qt,
  consumption: Gt,
  cost: Ft,
  reference: Jt,
  csv: Yt,
  diagnostic_export: Kt,
  mode: Xt,
  armed: Qt,
  issues: ei,
  events: ti,
  safe: ii,
  no_issues: si,
  no_events: ni,
  now: ai,
  source: ri,
  help: oi,
  unit: li,
  recommended: ci,
  allowed: di,
  imported: hi,
  saved: ui,
  failed: pi,
  confirm_reset: mi,
  no_entry: gi,
  future: fi,
  past: vi,
  heat_loss: $i,
  drying: _i,
  model: bi,
  samples: yi,
  ready: wi,
  not_ready: xi,
  table: ki,
  beta: zi,
  tariff_period: Si,
  weather: Ai,
  manual: Ci,
  default_name: Ei,
  mode_notice: ji,
  forecast_disclaimer: Ni,
  reasons: Di,
  floor: Mi,
  begane_grond: Oi,
  eerste_verdieping: Pi,
  zolder: Ti,
  unassigned: Vi,
  control_enabled: Ri,
  control_zones: Hi,
  all_when_empty: Ui,
  aggregation: Wi,
  mean: Bi,
  median: Ii,
  minimum_sources: Zi,
  source_age_help: Li,
  date_example: qi,
  panel_only: Gi,
  installed: Fi,
  latest: Ji,
  update_available: Yi,
  up_to_date: Ki,
  version_unavailable: Xi,
  release_notes: Qi,
  authority_help: es,
  authority_shadow: ts,
  authority_without_notifications: is,
  authority_with_notifications: ss,
  active_authority: ns,
  proposal: as,
  simulation: rs,
  simulate: os,
  execute: ls,
  skip: cs,
  expires: ds,
  test_notification: hs,
  included: us,
  excluded: ps,
  sample_age: ms,
  electricity_zephyr: gs,
  active_control_notice: fs,
  display_floor: vs,
  all_floors: $s,
  source_confidence: _s,
  manual_until: bs,
  next_target: ys,
  preheat_lead: ws,
  response_model: xs,
  drying_model: ks,
  completed_episodes: zs,
  learned_tail: Ss,
  forecast_validation: As,
  band_coverage: Cs,
  control_owner: Es,
  reviewed: js,
  not_reviewed: Ns,
  uncertain_targets: Ds,
  resume_program: Ms,
  source_overview: Os,
  spread: Ps,
  practice: Ts,
  practice_help: Vs,
  practice_sent: Rs,
  practice_accepted: Hs,
  practice_skipped: Us,
  practice_expired: Ws,
  not_tested: Bs,
  phone_delivery_meaning: Is,
  action_verification: Zs,
  status: Ls,
  no_physical_actions: qs,
  shower_history: Gs,
  peak: Fs,
  drying_time: Js,
  reference_comparison: Ys,
  reference_help: Ks,
  qualified_days: Xs,
  reference_difference: Qs,
  reference_before: en,
  reference_band: tn,
  walk_forward: sn,
  days: nn,
  day: an,
  data_coverage: rn,
  meter_coverage: on,
  weather_coverage: ln,
  context_coverage: cn,
  complete: dn,
  partial: hn,
  stage_power: un,
  planning_and_ownership: pn,
  zone_calendar: mn,
  calendar_policy: gn,
  planned_return: fn,
  return_target: vn,
  external_controller: $n,
  ownership_reviewed: _n,
  calendar_help: bn,
  ownership_help: yn,
  weekly_schedule: wn,
  add_schedule: xn,
  from: kn,
  until: zn,
  mon: Sn,
  tue: An,
  wed: Cn,
  thu: En,
  fri: jn,
  sat: Nn,
  sun: Dn,
  setup_wizard: Mn,
  all_settings: On,
  wizard_sources: Pn,
  wizard_zones: Tn,
  wizard_owners: Vn,
  wizard_check: Rn,
  wizard_review: Hn,
  wizard_unsaved: Un,
  discovered_rooms: Wn,
  no_candidates: Bn,
  previous: In,
  next: Zn,
  items: Ln,
  settings_impact: qn,
  preview_changes: Gn,
  no_changes: Fn,
  maintenance: Jn,
  no_maintenance: Yn,
  direct_thermostat: Kn,
  direct_thermostat_help: Xn,
  manual_temperature: Qn,
  set_existing_thermostat: ea,
  water_consumption: ta,
  household_water_help: ia,
  water_today: sa,
  water_flow: na,
  shower_status: aa,
  shower_detection: ra,
  groups: oa
}, ca = "Plan", da = "Regeling", ha = "Besparing", ua = "Instellingen", pa = "Diagnose", ma = "Shadow Mode · automatische aansturing uit", ga = "Vernieuwen", fa = "Verbinden met Home Assistant…", va = "Verbinding mislukt. Probeer opnieuw of controleer Diagnose.", $a = "Nog geen zones ingesteld. Voeg bronnen en zones toe via Instellingen.", _a = "Gemeten historie", ba = "Voorspelling", ya = "Nog geen onderbouwde voorspelling. Weersgegevens en voldoende geldige leermonsters zijn vereist.", wa = "Buiten", xa = "Actueel tarief", ka = "Aanwezigheid", za = "Douche", Sa = "Vakantie", Aa = "Onbekend", Ca = "Ja", Ea = "Nee", ja = "Temperatuur", Na = "Vochtigheid", Da = "CO₂", Ma = "VOC", Oa = "Voorgesteld doel", Pa = "Werkelijk doel", Ta = "Reden", Va = "Geblokkeerd door", Ra = "Tijdelijk voorstel", Ha = "Duur (minuten)", Ua = "Toepassen", Wa = "Override opheffen", Ba = "Instellingen opslaan", Ia = "Instellingen zoeken", Za = "Configuratie importeren", La = "Standaardwaarden herstellen", qa = "Zone", Ga = "Zone toevoegen", Fa = "Verwijderen", Ja = "Naam", Ya = "Apparaat voor aansturing", Ka = "Open raam", Xa = "Select-standen (laag naar hoog, met komma’s)", Qa = "Minimum number-apparaat", er = "Maximum number-apparaat", tr = "Ruimte", ir = "Apparaat", sr = "Duur", nr = "Alleen geobserveerde intervallen; dit is geen volledig dagtotaal.", ar = "Besparing is nog niet vastgesteld. Het referentiemodel en de onzekerheid moeten worden gekalibreerd; er wordt geen financiële claim gedaan.", rr = "Geobserveerd verbruik vandaag", or = "Bekende kosten van geobserveerde intervallen", lr = "Referentiemethode", cr = "CSV downloaden", dr = "Anonieme diagnose", hr = "Bedrijfsmodus", ur = "Fysieke aanstuurbevoegdheid", pr = "Broncontroles", mr = "Beslissingen en acties", gr = "Automatische aansturing uit", fr = "Geen problemen bij geconfigureerde bronnen gevonden.", vr = "Nog geen aanstuurverzoeken vastgelegd.", $r = "Nu", _r = "Bron", br = "Informatie", yr = "Eenheid", wr = "Beginwaarde", xr = "Toegestaan bereik", kr = "Configuratie geïmporteerd in Shadow Mode.", zr = "Instellingen opgeslagen. Fysieke aansturing blijft geblokkeerd.", Sr = "Verzoek mislukt", Ar = "Standaardwaarden herstellen? Bronselecties en zones worden gewist. Historie blijft bewaard.", Cr = "Geen geladen integratie. Voeg deze toe via Apparaten & diensten.", Er = "Toekomst", jr = "Verleden", Nr = "Geschat voelbaar warmteverlies", Dr = "Buitenlucht is droger", Mr = "Thermisch leren", Or = "monsters", Pr = "Gereed", Tr = "Nog niet gereed", Vr = "Metingen en voorstellen", Rr = "Bèta · observeren en valideren", Hr = "Tarief geldig", Ur = "Beschikbare weersverwachting", Wr = "Bestaande handmatige override houdt voorrang.", Br = "Nieuwe zone", Ir = "Een andere modus geeft in deze bèta nooit fysieke aanstuurbevoegdheid.", Zr = "Voorspelling uit een vereenvoudigd model, geen meting. De band toont empirische spreiding in geleerde snelheden.", Lr = { comfort: "Comfortperiode", night: "Nachtverlaging", away: "Bevestigd afwezig", vacation: "Vakantie", manual_override: "Handmatige override", summer: "Zomerstand", open_window: "Open raam", frost: "Vorstbescherming", missing_temperature: "Temperatuur ontbreekt", air_quality: "Luchtkwaliteit heeft voorrang", shower_or_humidity: "Douche, koken of vochtvraag", drying: "Badkamer droogt", dry: "Droge toestand bevestigd", base_ventilation: "Noodzakelijke basisventilatie", missing_sensors: "Terugval bij sensorstoring", boost_limit_check_sensors: "Boosttimer bereikt: controleer sensoren", minimum_switch_interval: "Minimale schakeltijd", shadow: "Shadow Mode", monitoring: "Monitoring", paused: "Gepauzeerd", not_armed: "Geen fysieke aanstuurbevoegdheid", advice: "Advies", automatic: "Automatisch", sensor_unavailable_or_stale: "Ontbrekende of oude meting", competing_controller: "Andere regeling bezit dit apparaat", entity: "Sensor of handmatige prijs", zephyr: "ZEPHYR · all-in kwartierprijzen", source_missing: "Bron bestaat niet", source_unavailable: "Bron is onbekend of niet beschikbaar", source_invalid: "Ongeldige waarde of eenheid", source_timestamp_invalid: "Ongeldige meettijd", source_stale: "Laatste rapportage is te oud", insufficient_sources: "Onvoldoende geldige bronnen", analysis_only: "Alleen meten · telt niet mee voor sturing", simulation: "Simulatie geregistreerd", skipped: "Overgeslagen", approval_required: "Wacht op keuze", zephyr_current_price_missing: "ZEPHYR heeft geen geldig actueel tarief", zephyr_not_loaded_or_ambiguous: "Geen unieke geladen ZEPHYR-installatie", zephyr_prices_invalid: "ZEPHYR-prijzen niet bruikbaar", notification_service_unavailable: "Telefoonnotificatiedienst niet beschikbaar; gebruik paneel", notification_delivery_failed: "Telefoonnotificatie mislukt; gebruik paneel", service_failed: "Aanroep mislukt; bevoegdheid ingetrokken", source_jump: "Plotselinge meetsprong", source_flatline_suspected: "Langdurig exact gelijk; controleer bron", source_outlier: "Uitschieter tegenover overeenstemmende bronnen", source_disagreement: "Bronnen verschillen sterk", shared_physical_source: "Zelfde apparaat; niet dubbel meegeteld", sustained_source_outage: "Bron langdurig onbruikbaar", manual_control: "Handbediening heeft tijdelijk voorrang", manual_user: "Handmatig door gebruiker", external_or_device: "Ander systeem of apparaatbediening", none: "Geen externe regeling opgegeven", unknown: "Onbekend; eerst controleren", node_red: "Node-RED (opgegeven)", other: "Ander extern systeem (opgegeven)", observation_only: "Alleen meten", weekly_schedule: "Weekprogramma", predictive_start: "Geleerd voorverwarmen", predictive_stop: "Geleerd eerder stoppen", learning: "Nog aan het leren", insufficient_response_samples: "Meer opwarm- en afkoelmetingen nodig", insufficient_temperature_spread: "Meer variatie in temperatuur nodig", model_not_identifiable: "Modelparameters nog niet onderscheidbaar", response_coefficients_unphysical: "Model voldoet nog niet aan natuurkundige grenzen", heating: "Verwarming", loss: "Warmteverlies", wind_loss: "Windafhankelijk verlies", cloud_solar_proxy: "Zonbenadering uit bewolking", insufficient_drying_samples: "Meer betrouwbare droogmetingen nodig", drying_conditions_changed: "Ventilatiestand of meetdekking veranderde", drying_trend_unreliable: "Nog geen betrouwbare droogtrend", no_drying_episode: "Nog geen geschikte vocht-episode", observed_drying: "Verwachte daling bij huidige gemeten ventilatie", shower_sensor: "Bestaande douche-detectie", humidity_inferred: "Afgeleid uit vocht; douche niet bewezen", observation_gap: "Onderbroken meetreeks", episode_timeout: "Episode langer dan vier uur; controle nodig", drying_slower_than_reference: "Drogen duurt langer dan de geleerde referentie", ventilator_power_anomaly: "Afwijkend ventilatorvermogen bij dezelfde stand", insufficient_complete_days: "Nog onvoldoende volledige, vergelijkbare dagen", outliers_reduce_coverage: "Te weinig dagen na uitschietercontrole", no_fit: "Nog geen bruikbaar referentiemodel", nonpositive_slope: "Referentiemodel nog niet plausibel", learn_stage_power_first: "Ventilatorvermogen per stand wordt nog geleerd", phone: "Telefoon", panel: "Paneel", pending: "Wacht op terugmelding", confirmed: "Werkelijke instelling bevestigd", unconfirmed: "Instelling niet bevestigd; controleer apparaat", failed: "Aanroep mislukt", authority_revoked: "Automatische bevoegdheid wordt ingetrokken", existing_controllers_retained: "Bestaande regelingen blijven bestaan", recorded_history_retained: "Gemeten historie blijft bewaard", learning_context_changed: "Modelcontext verandert; nieuwe kalibratie nodig", observe: "Alleen observeren", planned_return: "Geplande thuiskomst", calendar: "Agenda", manual_operations: "Handmatige bedieningen", manual_raised_with_advice: "Zelf hoger gezet met advies", manual_raised_without_advice: "Zelf hoger gezet zonder advies", proposals: "Adviesvoorstellen", accepted: "Geaccepteerd", expired: "Geen reactie / verlopen", external_journal_writer: "Andere dagboek- of exportschrijver actief", export_outcome_uncertain: "Exportontvangst onzeker; controleer werkblad", thermostat_program: "Thermostaatprogramma", thermostat_program_off: "Thermostaatprogramma · uit", tariff_unavailable: "Tarief nog niet beschikbaar", tariff_source_missing: "De ingestelde tariefbron ontbreekt", tariff_unit_invalid: "De tariefbron heeft een onjuiste eenheid", tariff_source_unavailable: "De tariefbron is nog niet beschikbaar; er wordt geen prijs aangenomen", tariff_validity_unknown: "De geldigheidsperiode van dit tarief is onbekend of verlopen", tariff_value_invalid: "De tariefbron levert geen geldig bedrag" }, qr = "Verdieping", Gr = "Begane grond", Fr = "Eerste verdieping", Jr = "Zolder", Yr = "Niet ingedeeld", Kr = "Deze zone gebruiken voor aansturing", Xr = "Sturen op deze zones", Qr = "Geen selectie: alle ingeschakelde zones tellen mee.", eo = "Sensoren combineren", to = "Gemiddelde", io = "Mediaan", so = "Minimaal geldige bronnen", no = "Maximale meetleeftijd per bron in seconden. Oudere of ongeldige bronnen tellen niet mee. De gemiddelde waarde wordt alleen gebruikt bij voldoende geldige bronnen. Een hoge lokale vocht- of CO₂-piek houdt voorrang.", ao = "Voorbeeld: 20-12-2026 08:00. Begin en einde verplicht; ongeldige of dubbelzinnige zomertijd wordt geweigerd.", ro = "Alleen keuzes in dit paneel", oo = "Geïnstalleerd", lo = "Nieuwste", co = "Update beschikbaar", ho = "Bijgewerkt", uo = "Versiecontrole via Marketplace niet beschikbaar", po = "Wijzigingen", mo = "Aanvragen gelden voor deze sessie. Herstart, modus- of configuratiewijziging trekt de bevoegdheid in. Met notificaties wordt pas na Uitvoeren gestuurd. Shadow-testkeuzes blijven simulaties.", go = "Shadow Mode · alleen simulatie", fo = "Fysieke aanstuurbevoegdheid zonder notificaties", vo = "Fysieke aanstuurbevoegdheid met notificaties (actionable)", $o = "Actieve keuze", _o = "Voorstel", bo = "Shadow-test", yo = "Simuleren", wo = "Uitvoeren", xo = "Overslaan", ko = "Geldig tot", zo = "Keuzenotificatie testen (simulatie)", So = "Telt mee", Ao = "Telt niet mee", Co = "Meetleeftijd / toegestaan", Eo = "Elektriciteit · ZEPHYR", jo = "Fysieke aansturing is ingeschakeld met de gekozen bevoegdheid.", No = "Verdieping weergeven", Do = "Alle verdiepingen", Mo = "Bronvertrouwen (laagste)", Oo = "Handbediening tot", Po = "Volgende geplande instelling", To = "Voorverwarmen", Vo = "Woningrespons", Ro = "Droogmodel", Ho = "voltooide vocht-episoden", Uo = "Geleerde nadroogtijd", Wo = "Voorspelling getoetst", Bo = "Binnen onzekerheidsband", Io = "Regeling/eigenaar", Zo = "Gecontroleerd", Lo = "Nog niet gecontroleerd", qo = "Mogelijke sturing", Go = "Handpauze opheffen", Fo = "Bronnen per ruimte en verdieping", Jo = "spreiding", Yo = "Praktijktest meldingen", Ko = "Gebruik een keuzenotificatie-test bij een zone. Simuleren en overslaan veranderen geen apparaten. Laat ook een test verlopen. De telefoontest is pas bevestigd als de keuze vanaf de telefoon is ontvangen.", Xo = "Aan meldingsdienst afgegeven", Qo = "Simulatie gekozen", el = "Overslaan gekozen", tl = "Verlopen voorstel", il = "Nog niet getest", sl = "Een geslaagde notify-aanroep bewijst nog geen ontvangst op de telefoon. Paneelkeuzes en telefoonkeuzes worden apart gelogd.", nl = "Voorstel en werkelijke uitvoering", al = "Status", rl = "Nog geen automatische apparaatopdrachten verstuurd. Handbediening blijft apart herkenbaar.", ol = "Douche- en vochtgeschiedenis", ll = "Piek", cl = "Droogtijd", dl = "Verbruik en referentie", hl = "Alleen volledige dagen met voldoende meter-, weer- en contextdekking tellen mee. De referentie gebruikt eerdere dagen met vergelijkbare aanwezigheid en comfort. Een verschil is geen bewezen besparing; zonder referentieprofiel blijft het euroverschil onbekend.", ul = "gekwalificeerde dagen", pl = "Verschil met referentie", ml = "Referentie vóór", gl = "Onzekerheidsband referentie", fl = "Toetsing zonder toekomstige trainingsdata", vl = "dagen", $l = "Dag", _l = "Meetdekking per dag", bl = "Meter", yl = "Weer", wl = "Aanwezigheid/comfort", xl = "Volledig", kl = "Onvolledig", zl = "Gemeten vermogen per ventilatiestand", Sl = "Weekprogramma, thuiskomst en eigenaarschap", Al = "Agenda voor deze zone", Cl = "Betekenis actieve agenda-afspraak", El = "Geplande thuiskomst", jl = "Gewenst bij thuiskomst", Nl = "Externe aansturing", Dl = "Ik heb het eigenaarschap van dit apparaat gecontroleerd", Ml = "Alleen observeren is standaard. Een afspraak betekent pas afwezigheid of comfort als je dat hier expliciet kiest. Datums volgen de Home Assistant-tijdzone.", Ol = "Bestaande HA-acties worden op entiteit, groep, apparaat, ruimte, verdieping en label gecontroleerd. Node-RED en andere externe systemen moet je zelf aangeven; onbekend eigenaarschap blokkeert automatische sturing.", Pl = "Weekprogramma van deze zone", Tl = "Tijdvak toevoegen", Vl = "Vanaf", Rl = "Tot", Hl = "Ma", Ul = "Di", Wl = "Wo", Bl = "Do", Il = "Vr", Zl = "Za", Ll = "Zo", ql = "Installatiewizard", Gl = "Alle instellingen", Fl = "Bronnen", Jl = "Ruimtes", Yl = "Regelingen", Kl = "Broncontrole", Xl = "Gevolgen", Ql = "De wizard geeft voorstellen en schakelt niets in. Instellingen worden pas bewaard met Instellingen opslaan; automatische aansturing blijft daarna uit.", ec = "Gevonden ruimtes en bronnen", tc = "Geen bruikbare ruimtebronnen gevonden", ic = "Vorige", sc = "Volgende", nc = "onderdelen", ac = "Gevolgen van wijzigingen", rc = "Wijzigingen bekijken", oc = "Geen wijzigingen", lc = "Onderhoud en aandachtspunten", cc = "Geen onderhoudssignalen uit de beschikbare metingen.", dc = "Thermostaat · handbediening", hc = "Deze kaart bedient de bestaande thermostaat rechtstreeks wanneer jij iets instelt. Automatische THERMIS-sturing blijft apart geregeld. Een handmatige wijziging krijgt voorrang.", uc = "Handmatig gewenst", pc = "Bestaande thermostaat instellen", mc = "Waterverbruik en douche", gc = "Dit is de watermeter van de hele woning, geen afzonderlijke douchemeting. De grafiek toont debiet en beide douchebronnen.", fc = "Water vandaag", vc = "Waterstroom", $c = "Tekststatus douche", _c = "Douche-detectie", bc = { general: "Algemeen", advanced: "Geavanceerd", sources: "Bronnen", tariffs: "Tarieven", comfort: "Comfort en planning", model: "Leren en referentie", zones: "Zones", ventilation: "Ventilatie", drying: "Drogen", air_quality: "Luchtkwaliteit", physics: "Woning en luchtstromen", airflow: "Luchtstromen", safety: "Veiligheid", journal: "Gasdagboek en export", previous_model: "Vorige modellen vergelijken", arrival: "Aankomst en oud thermostaatprogramma" }, yc = {
  plan: ca,
  control: da,
  savings: ha,
  settings: ua,
  diagnostics: pa,
  shadow: ma,
  refresh: ga,
  loading: fa,
  error: va,
  empty: $a,
  observed: _a,
  predicted: ba,
  forecast_missing: ya,
  outside: wa,
  price: xa,
  presence: ka,
  shower: za,
  vacation: Sa,
  unknown: Aa,
  yes: Ca,
  no: Ea,
  temperature: ja,
  humidity: Na,
  co2: Da,
  voc: Ma,
  desired: Oa,
  actual: Pa,
  reason: Ta,
  blocked: Va,
  override: Ra,
  minutes: Ha,
  apply: Ua,
  clear: Wa,
  save: Ba,
  search: Ia,
  export: "Configuratie exporteren",
  import_config: Za,
  reset: La,
  zone: qa,
  add: Ga,
  remove: Fa,
  name: Ja,
  actuator: Ya,
  window: Ka,
  select_options: Xa,
  number_min: Qa,
  number_max: er,
  area: tr,
  device: ir,
  duration: sr,
  coverage: nr,
  no_savings: ar,
  consumption: rr,
  cost: or,
  reference: lr,
  csv: cr,
  diagnostic_export: dr,
  mode: hr,
  armed: ur,
  issues: pr,
  events: mr,
  safe: gr,
  no_issues: fr,
  no_events: vr,
  now: $r,
  source: _r,
  help: br,
  unit: yr,
  recommended: wr,
  allowed: xr,
  imported: kr,
  saved: zr,
  failed: Sr,
  confirm_reset: Ar,
  no_entry: Cr,
  future: Er,
  past: jr,
  heat_loss: Nr,
  drying: Dr,
  model: Mr,
  samples: Or,
  ready: Pr,
  not_ready: Tr,
  table: Vr,
  beta: Rr,
  tariff_period: Hr,
  weather: Ur,
  manual: Wr,
  default_name: Br,
  mode_notice: Ir,
  forecast_disclaimer: Zr,
  reasons: Lr,
  floor: qr,
  begane_grond: Gr,
  eerste_verdieping: Fr,
  zolder: Jr,
  unassigned: Yr,
  control_enabled: Kr,
  control_zones: Xr,
  all_when_empty: Qr,
  aggregation: eo,
  mean: to,
  median: io,
  minimum_sources: so,
  source_age_help: no,
  date_example: ao,
  panel_only: ro,
  installed: oo,
  latest: lo,
  update_available: co,
  up_to_date: ho,
  version_unavailable: uo,
  release_notes: po,
  authority_help: mo,
  authority_shadow: go,
  authority_without_notifications: fo,
  authority_with_notifications: vo,
  active_authority: $o,
  proposal: _o,
  simulation: bo,
  simulate: yo,
  execute: wo,
  skip: xo,
  expires: ko,
  test_notification: zo,
  included: So,
  excluded: Ao,
  sample_age: Co,
  electricity_zephyr: Eo,
  active_control_notice: jo,
  display_floor: No,
  all_floors: Do,
  source_confidence: Mo,
  manual_until: Oo,
  next_target: Po,
  preheat_lead: To,
  response_model: Vo,
  drying_model: Ro,
  completed_episodes: Ho,
  learned_tail: Uo,
  forecast_validation: Wo,
  band_coverage: Bo,
  control_owner: Io,
  reviewed: Zo,
  not_reviewed: Lo,
  uncertain_targets: qo,
  resume_program: Go,
  source_overview: Fo,
  spread: Jo,
  practice: Yo,
  practice_help: Ko,
  practice_sent: Xo,
  practice_accepted: Qo,
  practice_skipped: el,
  practice_expired: tl,
  not_tested: il,
  phone_delivery_meaning: sl,
  action_verification: nl,
  status: al,
  no_physical_actions: rl,
  shower_history: ol,
  peak: ll,
  drying_time: cl,
  reference_comparison: dl,
  reference_help: hl,
  qualified_days: ul,
  reference_difference: pl,
  reference_before: ml,
  reference_band: gl,
  walk_forward: fl,
  days: vl,
  day: $l,
  data_coverage: _l,
  meter_coverage: bl,
  weather_coverage: yl,
  context_coverage: wl,
  complete: xl,
  partial: kl,
  stage_power: zl,
  planning_and_ownership: Sl,
  zone_calendar: Al,
  calendar_policy: Cl,
  planned_return: El,
  return_target: jl,
  external_controller: Nl,
  ownership_reviewed: Dl,
  calendar_help: Ml,
  ownership_help: Ol,
  weekly_schedule: Pl,
  add_schedule: Tl,
  from: Vl,
  until: Rl,
  mon: Hl,
  tue: Ul,
  wed: Wl,
  thu: Bl,
  fri: Il,
  sat: Zl,
  sun: Ll,
  setup_wizard: ql,
  all_settings: Gl,
  wizard_sources: Fl,
  wizard_zones: Jl,
  wizard_owners: Yl,
  wizard_check: Kl,
  wizard_review: Xl,
  wizard_unsaved: Ql,
  discovered_rooms: ec,
  no_candidates: tc,
  previous: ic,
  next: sc,
  items: nc,
  settings_impact: ac,
  preview_changes: rc,
  no_changes: oc,
  maintenance: lc,
  no_maintenance: cc,
  direct_thermostat: dc,
  direct_thermostat_help: hc,
  manual_temperature: uc,
  set_existing_thermostat: pc,
  water_consumption: mc,
  household_water_help: gc,
  water_today: fc,
  water_flow: vc,
  shower_status: $c,
  shower_detection: _c,
  groups: bc
}, ge = { nl: yc, en: la };
function V(o) {
  return o?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function R(o, e, t = {}) {
  const i = (n) => {
    let a = n;
    for (const c of e.split(".")) {
      if (a === null || typeof a != "object") return;
      a = a[c];
    }
    return typeof a == "string" ? a : void 0;
  };
  return (i(ge[o]) ?? i(ge.en) ?? e).replace(
    /\{(\w+)\}/g,
    (n, a) => a in t ? String(t[a]) : n
  );
}
function wc(o, e) {
  let t = o.trim().replace(/\s/g, "");
  if (!t || ((new Intl.NumberFormat(e).format(1.5).includes(",") ? "," : ".") === "," ? t = t.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".") : t = t.replace(/,(?=\d{3}(\D|$))/g, ""), !/^[-+]?\d*\.?\d+$/.test(t))) return null;
  const s = Number(t);
  return Number.isFinite(s) ? s : null;
}
function fe(o, e) {
  if (!o || !/(Z|[+-]\d{2}:\d{2})$/.test(o)) return o;
  const t = new Date(o);
  if (!Number.isFinite(t.getTime())) return "";
  const i = Object.fromEntries(new Intl.DateTimeFormat("sv-SE", {
    timeZone: e,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(t).map((s) => [s.type, s.value]));
  return `${i.year}-${i.month}-${i.day}T${i.hour}:${i.minute}`;
}
function Y(o, e, t, i, s, n = 900) {
  const a = [];
  let c = [], h = null;
  for (const u of o)
    u.at < e || u.at > t || ((u.value === null || !Number.isFinite(u.value) || h !== null && u.at - h > 7200) && (c.length && a.push(c.join(" ")), c = []), u.value !== null && Number.isFinite(u.value) && c.push(`${((u.at - e) / (t - e) * n).toFixed(2)},${(180 - (u.value - i) / (s - i || 1) * 160).toFixed(2)}`), h = u.at);
  return c.length && a.push(c.join(" ")), a;
}
class xc extends y {
  constructor() {
    super(...arguments), this.history = [], this.forecast = [], this.zone = "", this.hours = 24, this.now = Date.now() / 1e3, this.metric = "temperature", this.locale = "en", this.timezone = "UTC", this.hover = "", this.plotWidth = 900;
  }
  static {
    this.properties = { history: { attribute: !1 }, forecast: { attribute: !1 }, zone: {}, hours: { type: Number }, now: { type: Number }, metric: {}, locale: {}, timezone: {}, hover: { state: !0 }, plotWidth: { state: !0 } };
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
    this.styles = D`:host{display:block}svg{width:100%;height:auto;min-height:180px;overflow:visible}.measured{stroke:var(--accent,#c35b21);stroke-width:2.5;fill:none}.predicted{stroke:var(--accent,#c35b21);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:#788a89;stroke-dasharray:3 5;fill:none}.band{fill:var(--accent,#c35b21);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}rect.event{fill:#2082ad;opacity:.10}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
  }
  render() {
    const e = this.plotWidth, t = this.history.filter((l) => l.zone === this.zone), i = this.forecast, s = this.metric === "water_flow" ? this.now : this.now + this.hours * 3600 / 2, n = s - this.hours * 3600, a = t.map((l) => ({ at: l.at, value: this.metric === "temperature" ? l.temperature ?? null : this.metric === "water_flow" ? l.water_flow ?? null : l.humidity ?? null })), c = i.map((l) => ({ at: Date.parse(l.at) / 1e3, value: (this.metric === "temperature" ? l.temperature : l.humidity) ?? null })), h = [...a, ...c, ...i.flatMap((l) => [{ at: Date.parse(l.at) / 1e3, value: l.low }, { at: Date.parse(l.at) / 1e3, value: l.high }])].filter((l) => l.at >= n && l.at <= s).flatMap((l) => l.value === null ? [] : [l.value]), u = h.length ? Math.floor(Math.min(...h) - 2) : 0, m = h.length ? Math.ceil(Math.max(...h) + 2) : 100, p = Y(a, n, s, u, m, e), v = Y(c, n, s, u, m, e), $ = Y(t.map((l) => ({ at: l.at, value: this.metric === "temperature" ? l.desired : this.metric === "water_flow" ? null : l.humidity_target ?? null })), n, s, u, m, e), x = i.filter((l) => Date.parse(l.at) / 1e3 >= n && Date.parse(l.at) / 1e3 <= s), se = x.map((l) => ({ at: Date.parse(l.at) / 1e3, value: l.high })).concat([...x].reverse().map((l) => ({ at: Date.parse(l.at) / 1e3, value: l.low }))).map((l) => `${(l.at - n) / (s - n) * e},${180 - (l.value - u) / (m - u || 1) * 160}`).join(" "), I = [];
    for (let l = 0; l < t.length; l++) {
      const _ = t[l], A = Math.min(s, _.at + 180, t[l + 1]?.at ?? this.now);
      if (A <= n || _.at > s) continue;
      const b = I.at(-1), C = _.shower_status ?? null;
      b && b.shower === _.shower && b.status === C && _.at - b.end <= 300 ? b.end = A : I.push({ at: Math.max(n, _.at), end: A, shower: _.shower, status: C });
    }
    const M = (l) => new Date(l * 1e3).toLocaleString(this.locale, { timeZone: this.timezone, weekday: "short", hour: "2-digit", minute: "2-digit" });
    return r`<svg viewBox=${`-42 0 ${e + 80} 285`} role="img" aria-label=${this.metric} @pointermove=${(l) => {
      const _ = l.currentTarget.getBoundingClientRect(), A = n + (l.clientX - _.left) / _.width * (s - n), b = [...a, ...c].filter((C) => C.value !== null).sort((C, ke) => Math.abs(C.at - A) - Math.abs(ke.at - A))[0];
      this.hover = b ? `${M(b.at)} · ${b.value?.toFixed(1)} ${this.metric === "temperature" ? "°C" : this.metric === "water_flow" ? "L/min" : "%"}` : "";
    }}>
   ${[0, 1, 2, 3, 4].map((l) => f`<line x1="0" x2=${e} y1=${20 + l * 40} y2=${20 + l * 40} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${24 + l * 40}>${(m - (m - u) * l / 4).toFixed(0)}</text>`)}
   ${t.filter((l) => l.at >= n && l.at <= s && (l.shower || l.heating || l.presence === !1)).map((l) => f`<rect class="event" x=${(l.at - n) / (s - n) * e} y="20" width=${Math.max(1, 60 / (s - n) * e)} height="160"><title>${l.shower ? "Shower" : l.heating ? "Heating" : "Away"} · ${M(l.at)}</title></rect>`)}
   ${se ? f`<polygon class="band" points=${se}/>` : ""}
   ${$.map((l) => f`<polyline class="target" points=${l}/>`)}${p.map((l) => f`<polyline class="measured" points=${l}/>`)}${v.map((l) => f`<polyline class="predicted" points=${l}/>`)}
   <line class="now" x1=${(this.now - n) / (s - n) * e} x2=${(this.now - n) / (s - n) * e} y1="16" y2="185"/>
   ${(e < 500 ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((l) => f`<text class="axis" x=${l * e / 4} y="207" text-anchor=${l === 0 ? "start" : l === 4 ? "end" : "middle"}>${M(n + (s - n) * l / 4)}</text>`)}
   <text class="axis" x="-38" y="239">${this.locale.startsWith("nl") ? "Douche" : "Shower"}</text>
   ${I.map((l) => f`<rect x=${(l.at - n) / (s - n) * e} y="226" width=${Math.max(1, (l.end - l.at) / (s - n) * e)} height="16" fill=${l.shower === !0 ? "#2082ad" : l.shower === !1 ? "#88918d" : "#ce9e30"} opacity=".55"><title>${this.locale.startsWith("nl") ? "Douche-detectie" : "Shower detection"}: ${l.shower === null ? "?" : l.shower ? "on" : "off"} · ${M(l.at)}</title></rect>`)}
   <text class="axis" x="-38" y="263">${this.locale.startsWith("nl"), "Status"}</text>
   ${I.map((l) => f`<rect x=${(l.at - n) / (s - n) * e} y="250" width=${Math.max(1, (l.end - l.at) / (s - n) * e)} height="16" fill="#2082ad" opacity=${l.status ? ".15" : ".04"}><title>${l.status ?? (this.locale.startsWith("nl") ? "Onbekend" : "Unknown")} · ${M(l.at)}</title></rect>${(l.end - l.at) / (s - n) * e > 85 ? f`<text class="axis" x=${(l.at - n) / (s - n) * e + 3} y="262">${l.status ?? "?"}</text>` : ""}`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
  }
}
customElements.get("thermis-timeline") || customElements.define("thermis-timeline", xc);
class kc extends y {
  constructor() {
    super(...arguments), this.entity = "", this.value = null, this.error = "", this.busy = !1, this.nativeAttempted = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, entity: {}, value: { state: !0 }, error: { state: !0 }, busy: { state: !0 } };
  }
  static {
    this.styles = D`:host{display:block;margin:16px 0}section{border:1px solid var(--z-border,#ddd);border-radius:16px;padding:20px;max-width:460px;margin:auto}h3{margin:0 0 10px}.temperature{font-size:30px;font-weight:600;margin:12px 0}p{line-height:1.5}label{display:block}input,button{font:inherit;padding:12px;border:1px solid var(--z-border,#ccc);border-radius:8px;background:var(--z-card,#fff);color:var(--z-text,#222);max-width:100%;box-sizing:border-box}input{width:100%;margin:8px 0}button{cursor:pointer;min-height:44px}.error{color:var(--z-bad-text,#a00)}.muted{color:var(--z-muted,#666);font-size:13px}`;
  }
  updated(e) {
    e.has("entity") && (this.value = null, this.native = void 0, this.nativeAttempted = !1), this.native ? this.native.hass = this.hass : !this.nativeAttempted && this.entity && this.loadNative();
  }
  async loadNative() {
    this.nativeAttempted = !0;
    const e = window;
    if (e.loadCardHelpers)
      try {
        const i = (await e.loadCardHelpers()).createCardElement({ type: "thermostat", entity: this.entity });
        this.native = i, this.native.hass = this.hass, this.requestUpdate();
      } catch {
        this.native = void 0;
      }
  }
  async apply() {
    const e = this.hass?.states[this.entity], t = this.value, i = Number(e?.attributes.min_temp ?? 5), s = Number(e?.attributes.max_temp ?? 35);
    if (!(this.busy || !e || ["unknown", "unavailable"].includes(e.state) || !Number.isFinite(i) || !Number.isFinite(s) || !this.entity.startsWith("climate.") || t === null || !Number.isFinite(t) || t < i || t > s)) {
      this.busy = !0, this.error = "";
      try {
        await this.hass?.callWS({ type: "call_service", domain: "climate", service: "set_temperature", service_data: { entity_id: this.entity, temperature: t } });
      } catch (n) {
        this.error = String(n.message ?? n);
      } finally {
        this.busy = !1;
      }
    }
  }
  render() {
    const e = V(this.hass?.language), t = (a) => R(e, a), i = this.hass?.states[this.entity], s = !i || ["unknown", "unavailable"].includes(i.state), n = this.value ?? Number(i?.attributes.temperature ?? 20);
    return r`<section><h3>${t("direct_thermostat")}</h3><p class="muted">${t("direct_thermostat_help")}</p>${this.native ? this.native : r`<p>${String(i?.attributes.friendly_name ?? this.entity)}</p><div class="temperature">${Number.isFinite(n) ? n.toLocaleString(e) : "—"} °C</div><p>${t("actual")}: ${String(i?.attributes.current_temperature ?? "—")} °C</p><form @submit=${(a) => {
      a.preventDefault(), this.apply();
    }}><label>${t("manual_temperature")}<input type="number" step=${Number(i?.attributes.target_temp_step ?? 0.5)} min=${Number(i?.attributes.min_temp ?? 5)} max=${Number(i?.attributes.max_temp ?? 35)} .value=${String(n)} ?disabled=${s || this.busy} @input=${(a) => this.value = Number(a.target.value)}></label><button ?disabled=${s || this.busy}>${t("set_existing_thermostat")}</button></form>`}${this.error ? r`<p class="error" role="alert">${this.error}</p>` : d}</section>`;
  }
}
customElements.get("thermis-manual-thermostat") || customElements.define("thermis-manual-thermostat", kc);
const g = "thermis";
function P(o, e, t) {
  const i = URL.createObjectURL(new Blob([e], { type: t })), s = document.createElement("a");
  s.href = i, s.download = o, s.click(), setTimeout(() => URL.revokeObjectURL(i), 2e3);
}
class zc extends y {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "plan", this.entry = "", this.error = "", this.draft = {}, this.query = "", this.hours = 24, this.notice = "", this.busy = !1, this.selectedControl = "shadow", this.floorFilter = "", this.wizardStep = -1, this.settingsSection = "general", this.controlEdited = !1, this.fetching = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, narrow: { type: Boolean }, panel: { attribute: !1 }, data: { state: !0 }, view: { state: !0 }, entry: { state: !0 }, error: { state: !0 }, settingsView: { state: !0 }, draft: { state: !0 }, query: { state: !0 }, hours: { state: !0 }, notice: { state: !0 }, busy: { state: !0 }, selectedControl: { state: !0 }, floorFilter: { state: !0 }, wizardStep: { state: !0 }, impact: { state: !0 }, setupView: { state: !0 }, settingsSection: { state: !0 } };
  }
  get lang() {
    return V(this.hass?.language);
  }
  tr(e) {
    return R(this.lang, e);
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
        this.data = await this.ws("read"), this.controlEdited || (this.selectedControl = this.data.control ?? "shadow"), this.error = "";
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
      const i = await this.ws("mutate", { action: e, data: t });
      e === "control" && (this.controlEdited = !1), this.notice = i.blocked ? this.reason(i.blocked) : this.tr("saved"), await this.load(), this.view === "settings" && await this.loadSettings();
    } catch (i) {
      this.error = String(i.message ?? i);
    } finally {
      this.busy = !1;
    }
  }
  change(e, t) {
    this.impact = void 0, this.draft = { ...this.draft, [e]: t };
  }
  zones() {
    return this.draft.zones ?? [];
  }
  updateZone(e, t, i) {
    this.change("zones", this.zones().map((s, n) => n === e ? { ...s, [t]: i } : s));
  }
  static {
    this.styles = [Je, D`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#bd5620;--tint:#fff2e9}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.source-ok{color:var(--z-good-text);font-weight:600}.source-attention{color:var(--z-bad-text);font-weight:600}.reset-field{min-height:28px;padding:2px 6px;font-size:12px;border:0;text-decoration:underline}.owner-details>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.automatic-advice{border-left:3px solid var(--z-border);padding-left:12px;margin:18px 0}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}a{color:var(--accent)}.source-summary summary{width:auto;height:auto;border-radius:8px;text-align:left;padding:8px;line-height:1.5}.zone-fields small{display:block}select[multiple]{min-height:110px}.field>*{min-width:0;overflow-wrap:anywhere}.advanced-zone{margin-top:16px}.advanced-zone>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.schedule-row{border:1px solid var(--z-border);border-radius:8px;padding:12px;margin:12px 0}.schedule-row .actions label{display:flex;align-items:center;gap:6px}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select,.field>div,.field>ha-selector{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `, Ge];
  }
  render() {
    const e = this.data;
    return r`<header class="app-header"><div class="brand">${qe(g)}<h1>${g.toUpperCase()}</h1></div><nav class="app-tabs" aria-label="Navigation">${["plan", "control", "savings", "settings", "diagnostics"].map((t) => r`<button class=${this.view === t ? "active" : ""} aria-current=${this.view === t ? "page" : d} @click=${() => this.view = t}>${t === "control" ? this.lang === "nl" ? "Thermostaat" : "Thermostat" : this.tr(t)}</button>`)}</nav><div class="header-tools"><span class="header-status" title=${e?.armed ? this.reason(e.mode) : this.tr("shadow")}>${e?.armed ? this.reason(e.mode) : "Shadow Mode"}</span><button class="header-refresh" aria-label=${this.tr("refresh")} @click=${() => this.load()}>↻</button><details class="version-details"><summary aria-label=${this.lang === "nl" ? "Versie en updates" : "Version and updates"}>v${e?.version ?? "—"}</summary><div class="version-popover"><strong>${g.toUpperCase()}</strong><p>${this.tr("beta")}</p>${this.versionCheck()}</div></details></div></header><main>
  ${this.error ? r`<p class="error" role="alert">${this.tr("failed")}: ${this.error}</p>` : d}${this.notice ? r`<p class="banner" role="status">${this.notice}</p>` : d}
  ${e ? this.view === "plan" ? this.plan(e) : this.view === "control" ? this.control(e) : this.view === "savings" ? this.savings(e) : this.view === "settings" ? this.settings() : this.diagnostics(e) : r`<p class="empty">${this.tr("loading")}</p>`}
  <footer>${g.toUpperCase()} · ${e?.armed ? this.reason(e.mode) : this.tr("safe")} · ${e?.at ? new Date(e.at).toLocaleString(this.lang) : ""}</footer></main>`;
  }
  priceCard(e) {
    const t = this.lang === "nl", i = e.price_info;
    return r`<div class="card metric"><span class="muted">${t ? "Gastarief · all-in" : "Gas tariff · all-in"}</span><div class="value">${this.num(e.price, "€/m³")}</div><small>${t ? "Bron" : "Source"}: ${i?.source && i.source !== "manual" ? this.entityName(i.source) : t ? "Handmatig ingesteld" : "Manually configured"}</small>${e.price === null ? r`<p class="error">${this.reason(i?.reason ?? "tariff_unavailable")}</p>` : i?.valid_to ? r`<p class="muted">${t ? "Geldig tot" : "Valid until"} ${this.clock(i.valid_to)}</p>` : d}</div>`;
  }
  metric(e, t, i = "") {
    return r`<div class="card metric"><span class="muted">${e}</span><div class="value">${typeof t == "boolean" ? this.bool(t) : this.num(t, i)}</div></div>`;
  }
  journalView(e) {
    const t = e.journal;
    if (!t) return d;
    const i = t.today, s = (n, a) => this.lang === "nl" ? n : a;
    return r`<section class="card"><h2>${s("Gasdagboek en overdracht", "Gas journal and migration")}</h2><p class="muted">${s("Gemeten verbruik, conservatieve classificatie en comfort. Vaste referentie- en woningmodellen blijven voorlopig; verschillen zijn geen bewezen besparing. Definitieve historische records blijven ongewijzigd.", "Measured consumption, conservative classification and comfort. Fixed reference and dwelling models remain provisional; differences are not proven savings. Final historical records remain unchanged.")}</p><p>${s("Eigen dagboek", "Owned journal")}: ${this.bool(t.enabled)} · ${s("Export", "Export")}: ${this.bool(t.export_enabled)}${t.external_writers.length ? r` · ${s("Wacht op andere schrijvers", "Waiting for other writers")}: ${t.external_writers.map((n) => this.entityName(n)).join(", ")}` : d}</p>
 ${i ? r`<div class="grid">${this.metric(s("Gas vandaag", "Gas today"), i.verbruik_m3, "m³")}${this.metric(s("Variabele kosten", "Variable cost"), i.kosten_variabel_eur, "€")}${this.metric(s("Verwarming", "Heating"), i.verwarming_m3, "m³")}${this.metric(s("Douche", "Shower"), i.douche_m3, "m³")}${this.metric(s("Overig tapwater", "Other hot water"), i.tapwater_overig_m3, "m³")}${this.metric(s("Onbekend", "Unknown"), i.onbekend_m3, "m³")}</div><div class="zone-fields">${[["comfort_graaduren", "Comforttekort", "Comfort deficit", "K·h"], ["minuten_onder_comfort", "Onder comfort", "Below comfort", "min"], ["warmtevraag_min", "Warmtevraag", "Heat demand", "min"], ["warmtevraag_cycli", "Warmtecycli", "Heat cycles", ""], ["korte_cycli", "Korte cycli", "Short cycles", ""], ["max_cyclus_min", "Langste cyclus", "Longest cycle", "min"], ["retour_gem_verwarming", "Gemiddelde CV-retour", "Mean heating return", "°C"], ["meetdekking", "Meetdekking volledige dag", "Full-day coverage", "%"], ["referentie_m3", "Vorige vaste referentie", "Previous fixed reference", "m³"], ["gesimuleerd_m3", "Vorige woningmodelsimulatie", "Previous dwelling simulation", "m³"]].map(([n, a, c, h]) => r`<div class="stat"><span>${s(a, c)}</span><strong>${this.num(i[n], h)}</strong></div>`)}</div>` : d}
 ${t.annual ? r`<p>${s("Overgenomen jaarteller", "Imported annual counter")} ${t.annual.year}: <strong>${this.num(t.annual.gas, "m³")}</strong> · ${s("Dekking vóór de overdracht is niet opnieuw vastgesteld.", "Coverage before migration has not been re-established.")}</p>` : d}${t.tomorrow ? r`<p>${s("Weersverwachting morgen", "Tomorrow forecast")}: ${this.num(t.tomorrow.mean, "°C")} · ${s("Vaste referentie (voorlopig)", "Fixed reference (provisional)")}: ${this.num(t.tomorrow.reference_m3, "m³")}</p>` : d}<h3>${s("Dag- en maandrecords", "Daily and monthly records")}</h3><div class="table-scroll"><table><thead><tr><th>${s("Periode", "Period")}</th><th>${s("Status", "Status")}</th><th>m³</th><th>€</th><th>${s("Referentie", "Reference")}</th><th>${s("Simulatie", "Simulation")}</th><th>${s("Dekking", "Coverage")}</th><th>Export</th></tr></thead><tbody>${[...t.records, ...t.months].sort((n, a) => String(a.record_id).localeCompare(String(n.record_id))).slice(0, 100).map((n) => {
      const a = String(n.record_id), c = t.delivery[a];
      return r`<tr><td>${String(n.datum ?? n.maand ?? a)}</td><td>${String(n.status ?? "—")}</td><td>${this.num(n.verbruik_m3)}</td><td>${this.num(n.kosten_variabel_eur)}</td><td>${this.num(n.referentie_m3)}</td><td>${this.num(n.gesimuleerd_m3)}</td><td>${this.num(n.meetdekking, "%")}</td><td>${c?.status ?? "—"}${this.hass?.user?.is_admin && ["uncertain", "inflight"].includes(c?.status ?? "") ? r`<button @click=${() => {
        confirm(s("Controleer eerst in Google Sheets dat dit record al is ontvangen. Daarna wordt het lokaal als geëxporteerd gemarkeerd.", "First verify in Google Sheets that this record was received. Then it is marked exported locally.")) && this.mutate("journal_delivery", { record_id: a, choice: "already_exported" });
      }}>${s("Ontvangst bevestigd", "Receipt verified")}</button><button @click=${() => {
        confirm(s("Alleen opnieuw proberen nadat je in Google Sheets hebt vastgesteld dat dit record ontbreekt. Een verkeerde keuze kan een dubbele rij maken.", "Retry only after verifying that this record is missing in Google Sheets. An incorrect choice can create a duplicate row.")) && this.mutate("journal_delivery", { record_id: a, choice: "retry_after_verification" });
      }}>${s("Ontbreekt · opnieuw proberen", "Missing · retry")}</button>` : d}</td></tr>`;
    })}</tbody></table></div>
 ${t.migration_metadata ? r`<details><summary>${s("Overgenomen uitvoeringsstatus", "Imported execution status")}</summary>${Object.entries(t.migration_metadata).map(([n, a]) => r`<p>${this.reason(n)}: ${a ?? "—"}</p>`)}</details>` : d}<h3>${s("Advies en handbediening", "Advice and manual operation")}</h3><div class="zone-fields">${Object.entries(t.counters).map(([n, a]) => r`<div class="stat"><span>${this.reason(n)}</span><strong>${this.num(a)}</strong></div>`)}</div><p>${s("Laatste export", "Last export")}: ${t.last_success ? this.clock(t.last_success) : "—"} · ${s("Laatste fout", "Last error")}: ${t.last_error ?? "—"}</p><p>${s("Validatie", "Validation")}: ${t.validation.status}${t.validation.issues.length ? " · " + t.validation.issues.map((n) => this.reason(n)).join(", ") : ""}</p><div class="actions"><button @click=${() => P("thermis-journal.json", JSON.stringify(t, null, 2), "application/json")}>${s("Dagboek downloaden", "Download journal")}</button><button @click=${async () => {
      try {
        const n = await this.ws("read", { view: "journal_csv" });
        P("thermis-day-month-records.csv", n.csv, "text/csv");
      } catch (n) {
        this.error = String(n);
      }
    }}>CSV</button></div>
 ${this.hass?.user?.is_admin ? r`<h3>${s("Ontbrekende dag reconstrueren", "Reconstruct a missing day")}</h3><p class="muted">${s("Een reconstructie uit Recorder blijft voorlopig. Definitieve records worden nooit overschreven; ontbrekende dekking of tarieven worden niet ingevuld.", "A reconstruction from Recorder remains provisional. Final records are never overwritten; missing coverage or prices are not invented.")}</p><form class="control-row" @submit=${(n) => {
      n.preventDefault();
      const a = new FormData(n.target);
      this.mutate("journal_repair", { day: String(a.get("day")) });
    }}><label>${s("Datum", "Date")}<input type="date" name="day" required></label><button ?disabled=${this.busy}>${s("Dag reconstrueren", "Reconstruct day")}</button></form><h3>${s("Ontbrekende graaddagen aanvullen", "Fill missing degree days")}</h3><p class="muted">${s("Bestaande externe statistiek-ID’s blijven behouden. Alleen ontbrekende dagen toevoegen; geen bestaande statistieken overschrijven.", "Existing external statistic IDs are retained. Add missing days only; never overwrite existing statistics.")}</p><form class="control-row" @submit=${(n) => {
      n.preventDefault();
      const a = new FormData(n.target);
      this.mutate("journal_degree_days", { from_day: String(a.get("day")) });
    }}><label>${s("Vanaf", "From")}<input type="date" name="day" required></label><button ?disabled=${this.busy}>${s("Ontbrekende dagen aanvullen", "Fill missing days")}</button></form>` : d}</section>`;
  }
  zoneInsights(e) {
    const t = Object.values(e.samples ?? {}).filter((s) => s.sources.length), i = t.length ? Math.min(...t.map((s) => s.confidence ?? 0)) : null;
    return r`
 <div class="row"><span class="pill">${this.tr("source_confidence")}: ${this.num(i === null ? null : i * 100, "%")}</span>${e.manual_hold ? r`<span class="pill">${this.tr("manual_until")}: ${this.clock(e.manual_hold.until * 1e3)}</span>` : d}</div>
 ${e.planning?.advice_estimate ? r`<p class="muted">${this.lang === "nl" ? "Aankomst / opwarmadvies (schatting)" : "Arrival / warm-up advice (estimate)"}: ${this.num(e.planning.advice_estimate.arrival_minutes, "min")} / ${this.num(e.planning.advice_estimate.warming_minutes, "min")} · ${this.num(e.planning.advice_estimate.gas_m3, "m³")} · ${this.num(e.planning.advice_estimate.cost_eur, "€")} · ${this.reason(e.planning.advice_estimate.warming_source)}</p>` : d}
 ${e.planning?.next ? r`<p class="muted">${this.tr("next_target")}: ${this.clock(e.planning.next.at)} · ${this.num(e.planning.next.target, "°C")}${e.planning.lead_minutes !== null && e.planning.lead_minutes !== void 0 ? r` · ${this.tr("preheat_lead")}: ${this.num(e.planning.lead_minutes, "min")}` : d}</p>` : d}
 ${e.environment_model ? r`<p class="muted">${this.tr("response_model")}: ${this.reason(e.environment_model.reason)} · ${e.environment_model.samples ?? 0} ${this.tr("samples")}${e.environment_model.features?.length ? r` · ${e.environment_model.features.map((s) => this.reason(s)).join(", ")}` : d}</p>` : d}
 ${e.drying_model ? r`<p class="muted">${this.tr("drying_model")}: ${this.reason(e.drying_model.model?.reason ?? "learning")} · ${e.drying_model.completed_samples ?? 0} ${this.tr("completed_episodes")}${e.drying_model.learned_minutes !== null && e.drying_model.learned_minutes !== void 0 ? r` · ${this.tr("learned_tail")}: ${this.num(e.drying_model.learned_minutes, "min")}` : d}</p>` : d}
 ${e.forecast_validation ? r`<p class="muted">${this.tr("forecast_validation")}: ${e.forecast_validation.samples} ${this.tr("samples")} · MAE ${this.num(e.forecast_validation.mae, e.forecast_validation.unit)} · ${this.tr("band_coverage")}: ${this.num(e.forecast_validation.band_coverage === null ? null : e.forecast_validation.band_coverage * 100, "%")}</p>` : d}
 ${e.owners ? r`<p class="muted">${this.lang === "nl" ? "Regeling" : "Controller"}: ${e.owners.owners.map((s) => this.entityName(s)).join(", ") || (e.actuator ? this.lang === "nl" ? "Eigenaar nog niet bevestigd" : "Owner not confirmed" : this.lang === "nl" ? "Alleen meten" : "Observation only")}${e.actuator ? r`<br>${this.lang === "nl" ? "Automatische overname" : "Automatic handover"}: ${this.tr(e.owners.reviewed && !e.owners.blocked ? "reviewed" : "not_reviewed")}. ${e.owners.uncertain.length ? this.lang === "nl" ? "Details van onzekere verwijzingen staan in Diagnose." : "Uncertain reference details are in Diagnostics." : ""}` : d}</p>` : d}
 ${e.manual_hold && this.hass?.user?.is_admin ? r`<button ?disabled=${this.busy} @click=${() => this.mutate("resume_zone", { zone: e.id })}>${this.tr("resume_program")}</button>` : d}`;
  }
  clock(e) {
    return new Date(e).toLocaleString(this.lang, { timeZone: this.data?.timezone ?? this.settingsView?.timezone ?? "UTC" });
  }
  overview(e) {
    return r`<section class="card"><h2>${this.tr("source_overview")}</h2><div class="zone-fields">${this.visibleZones(e).map((t) => r`<div><h3>${t.name || t.id}</h3><span>${t.floor ? this.tr(t.floor) : this.tr("unassigned")}</span>${Object.entries(t.samples ?? {}).filter(([, i]) => i.sources.length).map(([i, s]) => r`<p class="muted">${this.tr(i)}: <span class=${s.valid_sources === s.sources.length ? "source-ok" : "source-attention"}>${s.valid_sources === s.sources.length ? "✓" : "⚠"} ${s.valid_sources}/${s.sources.length}${s.valid_sources === s.sources.length ? "" : this.lang === "nl" ? " · aandacht nodig" : " · attention needed"}</span> · ${this.num(s.spread, i === "temperature" ? "°C" : i === "co2" ? "ppm" : i === "voc" ? "µg/m³" : "%")} ${this.tr("spread")}</p>`)}</div>`)}</div></section>`;
  }
  practiceView(e) {
    return r`<section class="card"><h2>${this.tr("practice")}</h2><p>${this.tr("practice_help")}</p><div class="zone-fields">${["sent", "accepted", "skipped", "expired"].map((t) => {
      const i = e.practice?.[t];
      return r`<div class="stat"><span>${this.tr("practice_" + t)}</span><strong>${i?.verified ? this.clock(i.at) + (i.via ? " · " + this.reason(i.via) : "") : this.tr("not_tested")}</strong></div>`;
    })}</div><p class="muted">${this.tr("phone_delivery_meaning")}</p></section>`;
  }
  auditView(e) {
    return r`${this.practiceView(e)}<section class="card"><h2>${this.tr("action_verification")}</h2>${e.action_audit?.length ? r`<div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("desired")}</th><th>${this.tr("actual")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${[...e.action_audit].reverse().map((t) => r`<tr><td>${this.clock(t.sent_at * 1e3)}</td><td>${e.zones.find((i) => i.id === t.zone)?.name ?? t.zone}</td><td>${this.num(t.requested)}</td><td>${this.num(t.actual)}</td><td>${this.reason(t.status)}</td></tr>`)}</tbody></table></div>` : r`<p>${this.tr("no_physical_actions")}</p>`}</section>${e.shower_history?.length ? r`<section class="card"><h2>${this.tr("shower_history")}</h2>${[...e.shower_history].reverse().slice(0, 10).map((t) => r`<p>${e.zones.find((i) => i.id === t.zone)?.name ?? t.zone} · ${this.clock(t.started * 1e3)} · ${this.tr("peak")}: ${this.num(t.peak, "%")} · ${this.tr("drying_time")}: ${this.num(t.dry_minutes, "min")} · ${this.reason(t.origin)} · ${this.reason(t.reason ?? "learning")}</p>`)}</section>` : d}`;
  }
  ownershipDetails(e) {
    return r`<section class="card"><h2>${this.lang === "nl" ? "Regelverantwoordelijkheid · details" : "Controller ownership · details"}</h2><p class="muted">${this.lang === "nl" ? "Onzekere verwijzingen zijn geen bewijs dat een automatisering dit apparaat bedient. Ze blijven wel blokkeren totdat sturing expliciet is beoordeeld." : "Uncertain references are not proof that an automation controls this device. They remain blocking until ownership is explicitly reviewed."}</p>${e.zones.filter((t) => t.actuator && t.owners).map((t) => r`<details class="owner-details"><summary>${t.name} · ${t.owners?.owners.length ?? 0} ${this.lang === "nl" ? "gevonden" : "found"} · ${t.owners?.uncertain.length ?? 0} ${this.lang === "nl" ? "onzeker" : "uncertain"}</summary><p>${t.owners?.owners.map((i) => this.entityName(i)).join(", ") || "—"}</p><p>${t.owners?.uncertain.map((i) => this.entityName(i)).join(", ") || "—"}</p></details>`)}</section>`;
  }
  maintenanceView(e) {
    return r`<section class="card"><h2>${this.tr("maintenance")}</h2>${e.maintenance?.length ? e.maintenance.map((t) => r`<p class="banner">${this.reason(t.code)} · ${t.entity ? this.entityName(t.entity) : e.zones.find((i) => i.id === t.zone)?.name ?? ""}${t.minutes !== void 0 ? r` · ${this.num(t.minutes, "min")}` : d}</p>`) : r`<p class="good">${this.tr("no_maintenance")}</p>`}</section>`;
  }
  referenceView(e) {
    const t = e.reference;
    return r`<section class="card"><h2>${this.tr("reference_comparison")}</h2><p>${this.tr("reference_help")}</p><p>${this.reason(t?.reason ?? "learning")} · ${t?.qualified_days ?? 0}/${t?.required_days ?? 15} ${this.tr("qualified_days")}</p>${t?.comparison ? r`<div class="grid">${this.metric(this.tr("observed"), t.comparison.observed, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference"), t.comparison.reference, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference_difference"), t.comparison.difference, t.comparison.unit ?? "m³")}</div><p class="muted">${t.comparison.day} · ${this.tr("reference_before")}: ${t.comparison.reference_before} · ${this.tr("reference_band")}: ${this.num(t.comparison.low)}–${this.num(t.comparison.high, t.comparison.unit ?? "m³")}</p>` : d}${t?.backtest ? r`<p class="muted">${this.tr("walk_forward")}: ${t.backtest.days} ${this.tr("days")} · MAE ${this.num(t.backtest.mae, "m³")}</p>` : d}
 ${e.daily_coverage?.length ? r`<h3>${this.tr("data_coverage")}</h3><div class="table-scroll"><table><thead><tr><th>${this.tr("day")}</th><th>${this.tr("meter_coverage")}</th><th>${this.tr("weather_coverage")}</th><th>${this.tr("context_coverage")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${e.daily_coverage.map((i) => r`<tr><td>${i.day}</td><td>${this.num(i.meter_coverage * 100, "%")}</td><td>${this.num(i.weather_coverage * 100, "%")}</td><td>${this.num(i.context_coverage * 100, "%")}</td><td>${this.tr(i.complete ? "complete" : "partial")}</td></tr>`)}</tbody></table></div>` : d}
 ${e.stage_models && Object.keys(e.stage_models).length ? r`<h3>${this.tr("stage_power")}</h3>${Object.entries(e.stage_models).map(([i, s]) => r`<p>${i}% · ${this.num(s.watts, "W")} · ${this.num(s.covered_minutes, "min")} · ${this.tr(s.ready ? "ready" : "not_ready")}</p>`)}` : d}</section>`;
  }
  advancedZone(e, t) {
    const i = e.schedule ?? [];
    return r`<details class="advanced-zone"><summary>${this.tr("planning_and_ownership")}</summary><div class="zone-fields">
 <label>${this.tr("zone_calendar")}${this.entityPicker(e.calendar, ["calendar"], (s) => this.updateZone(t, "calendar", s))}</label>
 <label>${this.tr("calendar_policy")}<select @change=${(s) => this.updateZone(t, "calendar_policy", s.target.value)}>${["observe", "away", "comfort"].map((s) => r`<option value=${s} .selected=${(e.calendar_policy ?? "observe") === s}>${this.reason(s)}</option>`)}</select></label>
 <label>${this.tr("planned_return")}<input type="datetime-local" .value=${fe(String(e.planned_return ?? ""), this.settingsView?.timezone ?? "UTC")} @change=${(s) => this.updateZone(t, "planned_return", s.target.value)}></label>
 <label>${this.tr("return_target")}<input type="number" min="5" max=${32} step="0.5" .value=${String(e.return_target ?? 20)} @change=${(s) => this.updateZone(t, "return_target", Number(s.target.value))}></label>
 ${e.actuator ? r`<label>${this.tr("external_controller")}<select @change=${(s) => this.updateZone(t, "external_controller", s.target.value)}>${["unknown", "none", "node_red", "other"].map((s) => r`<option value=${s} .selected=${(e.external_controller ?? "unknown") === s}>${this.reason(s)}</option>`)}</select></label><label><input type="checkbox" .checked=${e.ownership_reviewed === !0} @change=${(s) => this.updateZone(t, "ownership_reviewed", s.target.checked)}> ${this.tr("ownership_reviewed")}</label>` : d}
 </div><p class="muted">${this.tr("calendar_help")} ${this.tr("ownership_help")}</p><h3>${this.tr("weekly_schedule")}</h3>
 ${i.map((s, n) => r`<div class="schedule-row"><div class="actions">${["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map((a, c) => r`<label><input type="checkbox" .checked=${s.days.includes(c)} @change=${(h) => this.updateZone(t, "schedule", i.map((u, m) => m === n ? { ...u, days: h.target.checked ? [...u.days, c].sort() : u.days.filter((p) => p !== c) } : u))}>${this.tr(a)}</label>`)}</div><div class="zone-fields"><label>${this.tr("from")}<input type="time" .value=${s.start} @change=${(a) => this.updateSchedule(t, n, "start", a.target.value)}></label><label>${this.tr("until")}<input type="time" .value=${s.end} @change=${(a) => this.updateSchedule(t, n, "end", a.target.value)}></label><label>${this.tr("desired")}<input type="number" min="5" max=${32} step="0.5" .value=${String(s.target)} @change=${(a) => this.updateSchedule(t, n, "target", Number(a.target.value))}></label></div><button @click=${() => this.updateZone(t, "schedule", i.filter((a, c) => c !== n))}>${this.tr("remove")}</button></div>`)}
 <button @click=${() => this.updateZone(t, "schedule", [...i, { days: [0, 1, 2, 3, 4], start: "06:30", end: "21:00", target: 20 }])}>${this.tr("add_schedule")}</button><div class="zone-fields"><label><input type="checkbox" .checked=${!!e.hvac_program_enabled} @change=${(s) => this.updateZone(t, "hvac_program_enabled", s.target.checked)}>${this.lang === "nl" ? "Oud aan/uit-programma gebruiken (optioneel)" : "Use previous on/off programme (optional)"}</label><label>${this.lang === "nl" ? "Verwarmen vanaf" : "Heat from"}<input type="time" .value=${String(e.hvac_on_time ?? "06:30")} @change=${(s) => this.updateZone(t, "hvac_on_time", s.target.value)}></label><label>${this.lang === "nl" ? "Uit vanaf" : "Off from"}<input type="time" .value=${String(e.hvac_off_time ?? "21:00")} @change=${(s) => this.updateZone(t, "hvac_off_time", s.target.value)}></label><label>${this.lang === "nl" ? "Programmatemperatuur" : "Programme temperature"}<input type="number" min="5" max="32" step="0.5" .value=${String(e.hvac_program_temperature ?? 19)} @change=${(s) => this.updateZone(t, "hvac_program_temperature", Number(s.target.value))}></label></div><p class="muted">${this.lang === "nl" ? "Dit programma was gekoppeld aan de oude thermostaat. Overname blijft uitgeschakeld tot je het bewust kiest; automatische bevoegdheid blijft afzonderlijk nodig." : "This programme belonged to the previous thermostat. It stays disabled until explicitly selected; automatic authority is still separately required."}</p></details>`;
  }
  updateSchedule(e, t, i, s) {
    const n = this.zones()[e].schedule ?? [];
    this.updateZone(e, "schedule", n.map((a, c) => c === t ? { ...a, [i]: s } : a));
  }
  async previewSettings() {
    try {
      this.impact = await this.ws("preview", { data: this.draft }), this.error = "";
    } catch (e) {
      this.error = String(e.message ?? e), this.impact = void 0;
    }
  }
  async startWizard() {
    this.wizardStep = 0;
    try {
      this.setupView = await this.ws("read", { view: "setup" });
    } catch (e) {
      this.error = String(e);
    }
  }
  wizard() {
    return r`<section class="card"><div class="row"><h2>${this.tr("setup_wizard")}</h2><button @click=${() => this.wizardStep = -1}>${this.tr("all_settings")}</button></div><div class="actions">${["wizard_sources", "wizard_zones", "wizard_owners", "wizard_check", "wizard_review"].map((e, t) => r`<button class=${this.wizardStep === t ? "primary" : ""} @click=${() => {
      this.wizardStep = t, t === 4 && this.previewSettings();
    }}>${t + 1}. ${this.tr(e)}</button>`)}</div><p>${this.tr("wizard_unsaved")}</p>
 ${this.wizardStep === 1 ? r`<h3>${this.tr("discovered_rooms")}</h3>${this.setupView?.candidates?.map((e) => r`<div class="stat"><span>${e.name} · ${e.temperature_sources.length} ${this.tr("temperature")} · ${e.humidity_sources.length} ${this.tr("humidity")}</span><button ?disabled=${this.zones().some((t) => t.id === e.id)} @click=${() => this.change("zones", [...this.zones(), { id: e.id, name: e.name, area: e.area, temperature_sources: e.temperature_sources, humidity_sources: e.humidity_sources, co2_sources: e.co2_sources, voc_sources: e.voc_sources, actuator: e.actuators.length === 1 ? e.actuators[0] : "", control_enabled: !1, external_controller: "unknown", ownership_reviewed: !1 }])}>${this.tr("add")}</button></div>`) ?? this.tr("no_candidates")}` : d}
 ${this.wizardStep === 3 && this.data ? this.overview(this.data) : d}${this.wizardStep === 4 ? this.impactView() : d}
 <div class="actions"><button ?disabled=${this.wizardStep <= 0} @click=${() => this.wizardStep--}>${this.tr("previous")}</button><button ?disabled=${this.wizardStep >= 4} @click=${() => {
      this.wizardStep++, this.wizardStep === 4 && this.previewSettings();
    }}>${this.tr("next")}</button></div></section>`;
  }
  settingValue(e) {
    if (Array.isArray(e)) return `${e.length} ${this.tr("items")}`;
    if (e && typeof e == "object") return JSON.stringify(e);
    const t = String(e ?? "—");
    return this.hass?.states[t] ? this.entityName(t) : t;
  }
  impactView() {
    const e = this.impact;
    return e ? r`<section class="card"><h2>${this.tr("settings_impact")}</h2><p>${e.effects.map((t) => this.reason(t)).join(" · ")}</p>${e.changes.map((t) => r`<p><b>${this.settingsView?.fields.find((i) => i.key === t.key)?.label[this.lang] ?? t.key}</b>: ${this.settingValue(t.before)} → ${this.settingValue(t.after)}</p>`)}${e.changes.length ? d : r`<p>${this.tr("no_changes")}</p>`}</section>` : d;
  }
  visibleZones(e) {
    return e.zones.filter((t) => !this.floorFilter || t.floor === this.floorFilter);
  }
  floorChoice() {
    return r`<label class="search">${this.tr("display_floor")}<select .value=${this.floorFilter} @change=${(e) => this.floorFilter = e.target.value}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((e) => r`<option value=${e} .selected=${this.floorFilter === e}>${this.tr(e || "all_floors")}</option>`)}</select></label>`;
  }
  plan(e) {
    return r`${this.floorChoice()}${this.overview(e)}<div class="grid">${this.metric(this.tr("outside"), e.outside, "°C")}${this.priceCard(e)}${this.metric(this.tr("presence"), e.presence)}${this.metric(this.tr("shower"), e.shower)}${e.electricity_source === "zephyr" ? this.metric(this.tr("electricity_zephyr"), e.electricity_price, "€/kWh") : d}</div>
  <div class="row"><h2>${this.tr("table")}</h2><div class="actions">${[24, 48, 72].map((t) => r`<button class=${t === this.hours ? "primary" : ""} @click=${() => this.hours = t}>${t} h</button>`)}</div></div>
  ${e.zones.length ? this.visibleZones(e).map((t) => r`<article class="card"><div class="row"><div><h2>${t.name || t.id}</h2>${t.floor ? r`<span class="muted">${this.tr(t.floor)}</span>` : d}<div class="muted">${this.num(t.temperature, "°C")} · ${this.num(t.humidity, "%")} · ${this.num(t.co2, "ppm")}</div></div><span class="pill">${this.reason(t.decision.reason)}</span></div>
   <thermis-timeline .timezone=${e.timezone ?? "UTC"} .history=${e.history} .forecast=${t.forecast} .zone=${t.id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"temperature"} .locale=${this.lang}></thermis-timeline>
   <div class="legend"><span><i class="line"></i>${this.tr("observed")}</span><span><i class="line dash"></i>${this.tr("predicted")}</span><span>${this.tr("desired")}: ${this.num(t.decision.desired, "°C")}</span></div>
   <p class="muted">${t.forecast.length ? this.tr("forecast_disclaimer") : this.tr("forecast_missing")}</p>${this.zoneInsights(t)}</article>`) : r`<p class="card empty">${this.tr("empty")}</p>`}
   ${e.tariffs.map((t) => r`<p class="muted">${this.tr("tariff_period")}: ${new Date(t.start).toLocaleString(this.lang)} → ${new Date(t.end).toLocaleString(this.lang)}</p>`)}`;
  }
  control(e) {
    return r`${this.authority(e)}${this.floorChoice()}<p class="banner">${e.armed ? this.tr("active_control_notice") : this.tr("mode_notice")} ${this.tr("manual")}</p>${this.visibleZones(e).map((t) => r`<section class="card"><div class="row"><h2>${t.name || t.id}</h2>${t.floor ? r`<span class="muted">${this.tr(t.floor)}</span>` : d}<span class="pill">${this.reason(t.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr("actual"), t.decision.actual, "°C")}${this.metric(this.tr("desired"), t.decision.desired, "°C")}</div>${t.actuator?.startsWith("climate.") ? r`<thermis-manual-thermostat .hass=${this.hass} .entity=${t.actuator}></thermis-manual-thermostat>` : d}<div class="automatic-advice"><h3>${this.lang === "nl" ? "Automatisch advies" : "Automatic advice"}</h3><p>${this.reason(t.decision.reason)}</p></div>${this.sourceSummary(t)}${this.zoneInsights(t)}${this.hass?.user?.is_admin ? r`<button ?disabled=${this.busy} @click=${() => this.mutate("test_proposal", { zone: t.id })}>${this.tr("test_notification")}</button>` : d}
  <div class="stat"><span>${this.tr("humidity")}</span><span>${this.num(t.humidity, "%")} · ${this.num(t.absolute_humidity, "g/m³")}</span></div><div class="stat"><span>${this.tr("co2")} / ${this.tr("voc")}</span><span>${this.num(t.co2, "ppm")} / ${this.num(t.voc, "µg/m³")}</span></div>
  ${t.heat_loss_w_estimated !== null && t.heat_loss_w_estimated !== void 0 ? r`<div class="stat"><span>${this.tr("heat_loss")}</span><span>${this.num(t.heat_loss_w_estimated, "W")}</span></div>` : d}
  ${t.rates ? Object.entries(t.rates).map(([i, s]) => r`<p class="muted">${this.tr("model")} · ${i}: ${this.num(s.value, "°C/h")} · ${s.samples} ${this.tr("samples")} · ${this.tr(s.ready ? "ready" : "not_ready")}</p>`) : d}
  ${this.hass?.user?.is_admin ? r`<form class="control-row" @submit=${(i) => {
      i.preventDefault();
      const s = new FormData(i.target);
      this.mutate("override", { zone: t.id, value: Number(s.get("value")), minutes: Number(s.get("minutes")) });
    }}><label>${this.tr("override")}<input name="value" type="number" step="0.5" min=${5} max=${32} .value=${String(t.decision.desired ?? 20)} required></label><label>${this.tr("minutes")}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr("apply")}</button><button type="button" @click=${() => this.mutate("clear_override", { zone: t.id })}>${this.tr("clear")}</button></form>` : d}</section>`)}${this.auditView(e)}`;
  }
  savings(e) {
    return r`${this.journalView(e)}<div class="grid">${this.metric(this.tr("consumption"), e.totals.amount_observed_today, "m³")}${this.metric(this.tr("cost"), e.totals.cost_observed_today, "€")}</div>${this.referenceView(e)}<section class="card"><p>${this.tr("coverage")}</p><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "csv" });
        P(g + "-intervals.csv", t.csv, "text/csv");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("csv")}</button></section>`;
  }
  entityPicker(e, t, i, s = !1, n) {
    return r`<ha-selector .hass=${this.hass} .selector=${{ entity: { domain: t, ...n ? { device_class: n } : {}, multiple: s } }} .value=${e ?? (s ? [] : "")} @value-changed=${(a) => {
      a.stopPropagation(), i(a.detail.value ?? (s ? [] : ""));
    }}></ha-selector>`;
  }
  field(e) {
    const t = this.draft[e.key], i = e.label[this.lang], s = e.kind === "integration" ? r`<ha-selector .hass=${this.hass} .selector=${{ config_entry: { integration: "google_sheets" } }} .value=${t ?? ""} @value-changed=${(c) => this.change(e.key, c.detail.value ?? "")}></ha-selector>` : e.kind === "entities" ? this.entityPicker(t, e.domains ?? [], (c) => this.change(e.key, c), !0) : e.kind === "entity" ? this.entityPicker(t, e.domains ?? [], (c) => this.change(e.key, c)) : e.key === "notification_service" ? r`<select aria-label=${i} .value=${String(t ?? "")} @change=${(c) => this.change(e.key, c.target.value)}><option value="" .selected=${!t}>${this.tr("panel_only")}</option>${this.settingsView?.notification_services?.map((c) => r`<option value=${c} .selected=${t === c}>${c.replace("notify.mobile_app_", "")}</option>`)}</select>` : e.kind === "boolean" ? r`<input type="checkbox" aria-label=${i} .checked=${!!t} @change=${(c) => this.change(e.key, c.target.checked)}>` : e.kind === "select" ? r`<select aria-label=${i} .value=${String(t ?? "")} @change=${(c) => this.change(e.key, c.target.value)}>${e.options?.map((c) => r`<option value=${c} .selected=${t === c}>${this.reason(c)}</option>`)}</select>` : r`<div><input aria-label=${i} type=${e.kind === "time" ? "time" : e.kind === "datetime" ? "datetime-local" : e.kind === "number" ? "number" : "text"} step=${e.kind === "number" ? "any" : d} min=${e.minimum ?? d} max=${e.maximum ?? d} .value=${e.kind === "datetime" ? fe(String(t ?? ""), this.settingsView?.timezone ?? this.data?.timezone ?? "UTC") : String(t ?? "")} @change=${(c) => {
      const h = c.target.value;
      this.change(e.key, e.kind === "number" ? wc(h, this.lang) : h);
    }}>${e.kind === "datetime" ? r`<small class="muted">${this.settingsView?.timezone ?? this.data?.timezone ?? "UTC"} · ${this.tr("date_example")}</small>` : d}</div>`, n = JSON.stringify(t) !== JSON.stringify(e.default), a = typeof e.default == "boolean" ? this.lang === "nl" ? e.default ? "aan" : "uit" : e.default ? "on" : "off" : Array.isArray(e.default) ? e.default.length ? JSON.stringify(e.default) : "—" : String(e.default ?? "—");
    return r`<div class="field"><div class="field-copy"><div class="field-title"><label>${i}</label><details class="field-info"><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("recommended")}: ${a} ${e.unit ?? ""}${e.minimum !== void 0 ? r`<br>${this.tr("allowed")}: ${e.minimum}–${e.maximum} ${e.unit ?? ""}` : d}</p></details></div><p class="field-help">${e.help[this.lang]}</p><small class="field-default">${n ? this.lang === "nl" ? "Eigen waarde" : "Own value" : this.lang === "nl" ? "Standaardwaarde" : "Default value"}${n ? r` · <button type="button" class="reset-field" @click=${() => this.change(e.key, structuredClone(e.default))}>${this.lang === "nl" ? "terug naar de standaard" : "back to default"} (${a})</button>` : d}</small></div><div class="field-control"><div>${s}</div>${e.unit ? r`<span class="field-unit">${e.unit}</span>` : d}</div></div>`;
  }
  zoneEditor(e, t) {
    return r`<div class="zone-editor"><div class="row"><h3>${String(e.name || e.id)}</h3><button @click=${() => this.change("zones", this.zones().filter((i, s) => s !== t).map((i) => ({ ...i, control_zones: (i.control_zones ?? []).filter((s) => s !== e.id) })))}>${this.tr("remove")}</button></div><div class="zone-fields">
  <label>${this.tr("name")}<input .value=${String(e.name ?? "")} @change=${(i) => this.updateZone(t, "name", i.target.value)}></label>
  <label>${this.tr("floor")}<select .value=${String(e.floor ?? "")} @change=${(i) => this.updateZone(t, "floor", i.target.value)}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((i) => r`<option value=${i} .selected=${(e.floor ?? "") === i}>${this.tr(i || "unassigned")}</option>`)}</select></label>
  <label><input type="checkbox" .checked=${e.control_enabled !== !1} @change=${(i) => this.updateZone(t, "control_enabled", i.target.checked)}> ${this.tr("control_enabled")}</label>
  ${["temperature", "humidity", "co2", "voc"].map((i) => r`<label>${this.tr(i)}${this.entityPicker(e[i + "_sources"] ?? (e[i] ? [e[i]] : []), ["sensor"], (s) => {
      this.updateZone(t, i + "_sources", s), this.updateZone(t, i, "");
    }, !0, i === "voc" ? void 0 : i === "co2" ? "carbon_dioxide" : i)}</label>`)}
  <label>${this.tr("aggregation")}<select .value=${String(e.aggregation ?? "mean")} @change=${(i) => this.updateZone(t, "aggregation", i.target.value)}>${["mean", "median"].map((i) => r`<option value=${i} .selected=${(e.aggregation ?? "mean") === i}>${this.tr(i)}</option>`)}</select></label>
  <label>${this.tr("minimum_sources")}<input type="number" min="1" max="20" .value=${String(e.minimum_sources ?? 1)} @change=${(i) => this.updateZone(t, "minimum_sources", Number(i.target.value))}></label>
  <label>${this.tr("actuator")}${this.entityPicker(e.actuator, ["climate"], (i) => this.updateZone(t, "actuator", i))}</label>
  <label>${this.tr("window")}${this.entityPicker(e.window, ["binary_sensor", "input_boolean"], (i) => this.updateZone(t, "window", i))}</label>
  ${d}
  ${d}
  </div><details><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("source_age_help")}</p><div class="zone-fields">${[...new Set(["temperature", "humidity", "co2", "voc"].flatMap((i) => e[i + "_sources"] ?? (e[i] ? [e[i]] : [])))].map((i) => r`<label>${this.entityName(i)}<small class="muted">${i}</small><input type="number" min="60" max="86400" .value=${String(e.source_max_age?.[i] ?? this.draft.stale_seconds ?? 900)} @change=${(s) => this.updateZone(t, "source_max_age", { ...e.source_max_age ?? {}, [i]: Number(s.target.value) })}></label>`)}</div></details>${this.advancedZone(e, t)}</div>`;
  }
  entityName(e) {
    return String(this.hass?.states[e]?.attributes.friendly_name ?? e);
  }
  versionCheck() {
    const e = this.hass?.states["update." + g], t = e?.attributes;
    return r`<p class="muted">${this.tr("installed")}: ${this.data?.version ?? "—"} · ${t ? r`${this.tr("latest")}: ${String(t.latest_version ?? "—")} · ${this.tr(e?.state === "on" ? "update_available" : "up_to_date")}` : this.tr("version_unavailable")} <a href="/config/marketplace">Marketplace</a>${typeof t?.release_url == "string" && t.release_url.startsWith("https://github.com/remb0/") ? r` · <a href=${t.release_url} target="_blank" rel="noopener">${this.tr("release_notes")}</a>` : d}</p>`;
  }
  authority(e) {
    return r`<section class="card"><h2>${this.tr("armed")}</h2><p class="muted">${this.tr("authority_help")}</p>${this.hass?.user?.is_admin ? r`<div class="control-row"><label>${this.tr("armed")}<select .value=${this.selectedControl} @change=${(t) => {
      this.selectedControl = t.target.value, this.controlEdited = !0;
    }}>${["shadow", "without_notifications", "with_notifications"].map((t) => r`<option value=${t} .selected=${this.selectedControl === t}>${this.tr("authority_" + t)}</option>`)}</select></label><button ?disabled=${this.busy} @click=${() => this.mutate("control", { control: this.selectedControl })}>${this.tr("apply")}</button></div>` : d}<p>${this.tr("active_authority")}: ${this.tr("authority_" + (e.control ?? "shadow"))}</p></section>
  ${(e.proposals ?? []).map((t) => r`<section class="card"><h3>${t.simulation ? this.tr("simulation") : this.tr("proposal")} · ${t.name}</h3><p>${this.num(t.value, "°C")} ${t.hvac_mode ?? ""} · ${this.tr("expires")}: ${new Date(t.expires * 1e3).toLocaleString(this.lang)}</p>${this.hass?.user?.is_admin ? r`<div class="actions"><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "accept" })}>${this.tr(t.simulation ? "simulate" : "execute")}</button><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "skip" })}>${this.tr("skip")}</button></div>` : d}</section>`)}`;
  }
  sourceSummary(e) {
    return r`${Object.entries(e.samples ?? {}).filter(([, t]) => t.sources.length).map(([t, i]) => r`<details class="source-summary"><summary>${this.tr(t)} · <span class=${i.valid_sources === i.sources.length ? "source-ok" : "source-attention"}>${i.valid_sources === i.sources.length ? "✓" : "⚠"} ${i.valid_sources}/${i.sources.length}${i.valid_sources === i.sources.length ? "" : this.lang === "nl" ? " · aandacht nodig" : " · attention needed"}</span> · ${this.tr("minimum_sources")}: ${i.required_sources} · ${this.tr("source_confidence")}: ${this.num((i.confidence ?? 0) * 100, "%")} · ${this.tr("spread")}: ${this.num(i.spread)}</summary>${i.sources.map((s) => r`<p>${s.name}: ${this.num(s.value)} · ${this.tr(s.included ? "included" : "excluded")} · ${this.tr("sample_age")}: ${this.num(s.age_seconds === null ? null : s.age_seconds / 60, "min")} / ${this.num(s.maximum_age_seconds / 60, "min")} · ${s.flags?.map((n) => this.reason(n)).join(", ") ?? ""}</p>`)}</details>`)}`;
  }
  settingGroup(e) {
    return e.key.startsWith("vacation") || e.key === "home_zone" ? "vacation" : e.group;
  }
  groupDescription(e) {
    return { general: ["modus, meldingen, pauze", "mode, notifications, pause"], sources: ["sensoren, weer en aanwezigheid", "sensors, weather and presence"], tariffs: ["leverancier, prijzen en kosten", "supplier, prices and costs"], comfort: ["temperaturen en tijdvakken", "temperatures and schedules"], ventilation: ["standen, capaciteit en grenzen", "stages, capacity and limits"], drying: ["vocht, douche en nadrogen", "humidity, shower and drying"], air_quality: ["CO₂ en luchtkwaliteit", "CO₂ and air quality"], shower: ["beweging, water en maximale duur", "motion, water and maximum duration"], vacation: ["niemand thuis, begin en einde", "nobody home, start and end"], zones: ["ruimtes, verdiepingen en apparaten", "rooms, floors and devices"], model: ["leren, kwaliteit en referentie", "learning, quality and reference"], safety: ["bevoegdheid en grenzen", "authority and limits"], journal: ["dagrecords, export en herstel", "day records, export and recovery"], previous_model: ["oude modellen en aannames", "previous models and assumptions"], arrival: ["thuiskomst en opwarmen", "arrival and warming"], physics: ["woning en luchtstromen", "house and airflow"], airflow: ["ventilatie en luchtstromen", "ventilation and airflow"], advanced: ["overige instellingen", "other settings"] }[e]?.[this.lang === "nl" ? 0 : 1] ?? "";
  }
  groupLabel(e) {
    return e === "vacation" ? this.tr("vacation") : e === "zones" ? this.lang === "nl" ? "Ruimtes en apparaten" : "Rooms and devices" : this.tr("groups." + e);
  }
  settings() {
    const e = this.settingsView;
    if (!e) return r`<p>${this.tr("loading")}</p>`;
    const t = ["general", "sources", "tariffs", "comfort", "ventilation", "shower", "vacation", "zones", "drying", "air_quality", "model", "journal", "previous_model", "arrival", "physics", "airflow", "safety", "advanced"], i = [...new Set(e.fields.filter((a) => a.kind !== "zones").map((a) => this.settingGroup(a))), "zones"].sort((a, c) => (t.includes(a) ? t.indexOf(a) : 99) - (t.includes(c) ? t.indexOf(c) : 99)), s = i.includes(this.settingsSection) ? this.settingsSection : i[0], n = !!this.query.trim();
    return r`<div class="settings-top"><div><h2>${this.tr("settings")}</h2><p class="muted">${this.lang === "nl" ? "Wijzigingen worden bewaard met Instellingen opslaan." : "Changes persist when you Save settings."}</p></div><input class="search" type="search" aria-label=${this.tr("search")} placeholder=${this.tr("search")} .value=${this.query} @input=${(a) => this.query = a.target.value}></div><div class="settings-layout"><nav class="settings-nav" aria-label=${this.lang === "nl" ? "Instellingencategorieën" : "Settings categories"}>${i.map((a) => r`<button class=${!n && s === a ? "active" : ""} aria-current=${!n && s === a ? "page" : d} @click=${() => {
      this.settingsSection = a, this.query = "", this.wizardStep = -1;
    }}><strong>${this.groupLabel(a)}</strong><small>${this.groupDescription(a)}</small></button>`)}</nav><div class="settings-content"><div class="settings-tools">${this.wizardStep >= 0 ? this.wizard() : r`<button @click=${() => this.startWizard()}>${this.tr("setup_wizard")}</button>`}</div>${this.impactView()}
  ${(this.wizardStep < 0 || this.wizardStep === 0 ? i : []).filter((a) => a !== "zones" && (n || a === s)).map((a) => {
      const c = e.fields.filter((h) => h.kind !== "zones" && this.settingGroup(h) === a && (!n || (h.label[this.lang] + " " + h.help[this.lang]).toLowerCase().includes(this.query.toLowerCase())));
      return c.length ? r`<section class="card"><h2>${this.groupLabel(a)}</h2>${c.map((h) => this.field(h))}</section>` : d;
    })}
  ${this.wizardStep < 0 && (s === "zones" || n) || [1, 2].includes(this.wizardStep) ? r`<section class="card"><h2>${this.tr("zone")}</h2>${this.zones().map((a, c) => this.zoneEditor(a, c))}<button @click=${() => this.change("zones", [...this.zones(), { id: "zone_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12), name: this.tr("default_name") }])}>+ ${this.tr("add")}</button></section>` : d}
  <div class="settings-actions"><button @click=${() => this.previewSettings()}>${this.tr("preview_changes")}</button><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("settings", this.draft)}>${this.tr("save")}</button><button @click=${() => P(g + "-config.json", JSON.stringify({ domain: g, version: 1, settings: this.draft }, null, 2), "application/json")}>${this.tr("export")}</button><label><button @click=${() => this.renderRoot.querySelector("#import")?.click()}>${this.tr("import_config")}</button><input id="import" type="file" accept="application/json" hidden @change=${async (a) => {
      try {
        const c = a.target.files?.[0];
        if (!c) return;
        if (c.size > 5e5) throw Error("Configuration too large");
        await this.mutate("import", JSON.parse(await c.text()));
      } catch (c) {
        this.error = String(c);
      }
    }}></label><button @click=${() => {
      confirm(this.tr("confirm_reset")) && this.mutate("reset");
    }}>${this.tr("reset")}</button></div></div></div>`;
  }
  diagnostics(e) {
    return r`<thermis-context-sources .hass=${this.hass} .entities=${e.context_sources ?? []} .cvEntities=${e.cv_comparison_sources ?? []}></thermis-context-sources>${this.maintenanceView(e)}${this.ownershipDetails(e)}${this.practiceView(e)}<section class="card"><h2>${this.tr("diagnostics")}</h2><div class="stat"><span>${this.tr("mode")}</span><strong>${this.reason(e.mode)}</strong></div><div class="stat"><span>${this.tr("armed")}</span><strong>${this.tr("authority_" + (e.control ?? "shadow"))}</strong></div><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "diagnostics" });
        P(g + "-diagnostics.json", JSON.stringify(t, null, 2), "application/json");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("diagnostic_export")}</button></section>
  <section class="card"><h2>${this.tr("issues")}</h2>${e.issues.length ? e.issues.map((t) => r`<p class="banner">${this.tr(t.role ?? "source")} · ${t.entity ? this.entityName(t.entity) : t.zone ?? ""}<br><span class="muted">${this.reason(t.code)}${t.age_seconds !== void 0 ? r` · ${this.tr("sample_age")}: ${this.num(t.age_seconds / 60, "min")} / ${this.num((t.maximum_age_seconds ?? 0) / 60, "min")}` : d}${t.required_sources !== void 0 ? r` · ${t.valid_sources}/${t.required_sources}` : d}</span></p>`) : r`<p class="good">${this.tr("no_issues")}</p>`}</section><section class="card"><h2>${this.tr("events")}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("reason")}</th></tr></thead><tbody>${[...e.events].reverse().map((t) => r`<tr><td>${new Date(t.at).toLocaleString(this.lang)}</td><td>${t.zone ?? "—"}</td><td>${t.code} · ${this.reason(t.reason ?? null)}</td></tr>`)}</tbody></table>${e.events.length ? d : r`<p class="muted">${this.tr("no_events")}</p>`}</div></section>`;
  }
}
function Sc() {
  const o = g + "-fonts";
  if (document.getElementById(o)) return;
  const e = document.createElement("style");
  e.id = o, e.textContent = [["Inter", 400, "inter-latin-400-normal.woff2"], ["Inter", 600, "inter-latin-600-normal.woff2"], ["Inter", 700, "inter-latin-700-normal.woff2"], ["Space Grotesk", 700, "space-grotesk-latin-700-normal.woff2"]].map(([t, i, s]) => `@font-face{font-family:'${t}';font-weight:${i};font-display:swap;src:url('/${g}_static/fonts/${s}') format('woff2')}`).join(""), document.head.append(e);
}
Sc();
customElements.get(g + "-panel") || customElements.define(g + "-panel", zc);
class Ac extends y {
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
    return r`<ha-card header=${g.toUpperCase()}><div style="padding:16px"><p>${R(V(this.hass?.language), this.data?.armed ? "reasons." + this.data.mode : "shadow")}</p>${this.error ? r`<p>${this.error}</p>` : d}${e.map((t) => r`<p><b>${t.name || t.id}</b> · ${t.temperature ?? "—"} °C · ${t.humidity ?? "—"} %<br>${R(V(this.hass?.language), "desired")}: ${t.decision.desired ?? "—"} · ${R(V(this.hass?.language), "reasons." + t.decision.reason)}</p>`)}</div></ha-card>`;
  }
}
customElements.get(g + "-card") || customElements.define(g + "-card", Ac);
const q = window;
q.customCards = q.customCards ?? [];
q.customCards.some((o) => o.type === g + "-card") || q.customCards.push({ type: g + "-card", name: g.toUpperCase(), description: "Qualified observations and shadow proposals" });
export {
  zc as Panel
};
