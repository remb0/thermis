const Z = globalThis, X = Z.ShadowRoot && (Z.ShadyCSS === void 0 || Z.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Q = /* @__PURE__ */ Symbol(), se = /* @__PURE__ */ new WeakMap();
let fe = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== Q) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (X && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = se.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && se.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ze = (o) => new fe(typeof o == "string" ? o : o + "", void 0, Q), M = (o, ...e) => {
  const t = o.length === 1 ? o[0] : e.reduce((i, n, s) => i + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + o[s + 1], o[0]);
  return new fe(t, o, Q);
}, Se = (o, e) => {
  if (X) o.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), n = Z.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = t.cssText, o.appendChild(i);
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
let j = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = oe) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), n = this.getPropertyDescriptor(e, i, t);
      n !== void 0 && Ce(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: n, set: s } = Ee(this.prototype, e) ?? { get() {
      return this[t];
    }, set(r) {
      this[t] = r;
    } };
    return { get: n, set(r) {
      const l = n?.call(this);
      s?.call(this, r), this.requestUpdate(e, l, i);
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
      for (const n of i) this.createProperty(n, t[n]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [i, n] of t) this.elementProperties.set(i, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, i] of this.elementProperties) {
      const n = this._$Eu(t, i);
      n !== void 0 && this._$Eh.set(n, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const n of i) t.unshift(ae(n));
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
    const i = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, i);
    if (n !== void 0 && i.reflect === !0) {
      const s = (i.converter?.toAttribute !== void 0 ? i.converter : K).toAttribute(t, i.type);
      this._$Em = e, s == null ? this.removeAttribute(n) : this.setAttribute(n, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const s = i.getPropertyOptions(n), r = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : K;
      this._$Em = n;
      const l = r.fromAttribute(t, s.type);
      this[n] = l ?? this._$Ej?.get(n) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, n = !1, s) {
    if (e !== void 0) {
      const r = this.constructor;
      if (n === !1 && (s = this[e]), i ??= r.getPropertyOptions(e), !((i.hasChanged ?? $e)(s, t) || i.useDefault && i.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: n, wrapped: s }, r) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? t ?? this[e]), s !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), n === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [n, s] of this._$Ep) this[n] = s;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [n, s] of i) {
        const { wrapped: r } = s, l = this[n];
        r !== !0 || this._$AL.has(n) || l === void 0 || this.C(n, void 0, s, l);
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
j.elementStyles = [], j.shadowRootOptions = { mode: "open" }, j[T("elementProperties")] = /* @__PURE__ */ new Map(), j[T("finalized")] = /* @__PURE__ */ new Map(), Oe?.({ ReactiveElement: j }), (G.reactiveElementVersions ??= []).push("2.1.2");
const ee = globalThis, le = (o) => o, L = ee.trustedTypes, ce = L ? L.createPolicy("lit-html", { createHTML: (o) => o }) : void 0, _e = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, be = "?" + y, Pe = `<${be}>`, S = document, H = () => S.createComment(""), U = (o) => o === null || typeof o != "object" && typeof o != "function", te = Array.isArray, Te = (o) => te(o) || typeof o?.[Symbol.iterator] == "function", J = `[ 	
\f\r]`, P = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, de = /-->/g, he = />/g, k = RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), pe = /'/g, ue = /"/g, we = /^(?:script|style|textarea|title)$/i, ye = (o) => (e, ...t) => ({ _$litType$: o, strings: e, values: t }), a = ye(1), v = ye(2), N = /* @__PURE__ */ Symbol.for("lit-noChange"), d = /* @__PURE__ */ Symbol.for("lit-nothing"), me = /* @__PURE__ */ new WeakMap(), z = S.createTreeWalker(S, 129);
function xe(o, e) {
  if (!te(o) || !o.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ce !== void 0 ? ce.createHTML(e) : e;
}
const Re = (o, e) => {
  const t = o.length - 1, i = [];
  let n, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = P;
  for (let l = 0; l < t; l++) {
    const h = o[l];
    let p, m, u = -1, f = 0;
    for (; f < h.length && (r.lastIndex = f, m = r.exec(h), m !== null); ) f = r.lastIndex, r === P ? m[1] === "!--" ? r = de : m[1] !== void 0 ? r = he : m[2] !== void 0 ? (we.test(m[2]) && (n = RegExp("</" + m[2], "g")), r = k) : m[3] !== void 0 && (r = k) : r === k ? m[0] === ">" ? (r = n ?? P, u = -1) : m[1] === void 0 ? u = -2 : (u = r.lastIndex - m[2].length, p = m[1], r = m[3] === void 0 ? k : m[3] === '"' ? ue : pe) : r === ue || r === pe ? r = k : r === de || r === he ? r = P : (r = k, n = void 0);
    const $ = r === k && o[l + 1].startsWith("/>") ? " " : "";
    s += r === P ? h + Pe : u >= 0 ? (i.push(p), h.slice(0, u) + _e + h.slice(u) + y + $) : h + y + (u === -2 ? l : $);
  }
  return [xe(o, s + (o[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class B {
  constructor({ strings: e, _$litType$: t }, i) {
    let n;
    this.parts = [];
    let s = 0, r = 0;
    const l = e.length - 1, h = this.parts, [p, m] = Re(e, t);
    if (this.el = B.createElement(p, i), z.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (n = z.nextNode()) !== null && h.length < l; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const u of n.getAttributeNames()) if (u.endsWith(_e)) {
          const f = m[r++], $ = n.getAttribute(u).split(y), x = /([.?@])?(.*)/.exec(f);
          h.push({ type: 1, index: s, name: x[2], strings: $, ctor: x[1] === "." ? He : x[1] === "?" ? Ue : x[1] === "@" ? Be : F }), n.removeAttribute(u);
        } else u.startsWith(y) && (h.push({ type: 6, index: s }), n.removeAttribute(u));
        if (we.test(n.tagName)) {
          const u = n.textContent.split(y), f = u.length - 1;
          if (f > 0) {
            n.textContent = L ? L.emptyScript : "";
            for (let $ = 0; $ < f; $++) n.append(u[$], H()), z.nextNode(), h.push({ type: 2, index: ++s });
            n.append(u[f], H());
          }
        }
      } else if (n.nodeType === 8) if (n.data === be) h.push({ type: 2, index: s });
      else {
        let u = -1;
        for (; (u = n.data.indexOf(y, u + 1)) !== -1; ) h.push({ type: 7, index: s }), u += y.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const i = S.createElement("template");
    return i.innerHTML = e, i;
  }
}
function D(o, e, t = o, i) {
  if (e === N) return e;
  let n = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const s = U(e) ? void 0 : e._$litDirective$;
  return n?.constructor !== s && (n?._$AO?.(!1), s === void 0 ? n = void 0 : (n = new s(o), n._$AT(o, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = n : t._$Cl = n), n !== void 0 && (e = D(o, n._$AS(o, e.values), n, i)), e;
}
class Ve {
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
    const { el: { content: t }, parts: i } = this._$AD, n = (e?.creationScope ?? S).importNode(t, !0);
    z.currentNode = n;
    let s = z.nextNode(), r = 0, l = 0, h = i[0];
    for (; h !== void 0; ) {
      if (r === h.index) {
        let p;
        h.type === 2 ? p = new W(s, s.nextSibling, this, e) : h.type === 1 ? p = new h.ctor(s, h.name, h.strings, this, e) : h.type === 6 && (p = new We(s, this, e)), this._$AV.push(p), h = i[++l];
      }
      r !== h?.index && (s = z.nextNode(), r++);
    }
    return z.currentNode = S, n;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class W {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, n) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = n, this._$Cv = n?.isConnected ?? !0;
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
    e = D(this, e, t), U(e) ? e === d || e == null || e === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : e !== this._$AH && e !== N && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Te(e) ? this.k(e) : this._(e);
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
    const { values: t, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = B.createElement(xe(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === n) this._$AH.p(t);
    else {
      const s = new Ve(n, this), r = s.u(this.options);
      s.p(t), this.T(r), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = me.get(e.strings);
    return t === void 0 && me.set(e.strings, t = new B(e)), t;
  }
  k(e) {
    te(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, n = 0;
    for (const s of e) n === t.length ? t.push(i = new W(this.O(H()), this.O(H()), this, this.options)) : i = t[n], i._$AI(s), n++;
    n < t.length && (this._$AR(i && i._$AB.nextSibling, n), t.length = n);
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
  constructor(e, t, i, n, s) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = e, this.name = t, this._$AM = n, this.options = s, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = d;
  }
  _$AI(e, t = this, i, n) {
    const s = this.strings;
    let r = !1;
    if (s === void 0) e = D(this, e, t, 0), r = !U(e) || e !== this._$AH && e !== N, r && (this._$AH = e);
    else {
      const l = e;
      let h, p;
      for (e = s[0], h = 0; h < s.length - 1; h++) p = D(this, l[i + h], t, h), p === N && (p = this._$AH[h]), r ||= !U(p) || p !== this._$AH[h], p === d ? e = d : e !== d && (e += (p ?? "") + s[h + 1]), this._$AH[h] = p;
    }
    r && !n && this.j(e);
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
class Be extends F {
  constructor(e, t, i, n, s) {
    super(e, t, i, n, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = D(this, e, t, 0) ?? d) === N) return;
    const i = this._$AH, n = e === d && i !== d || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, s = e !== d && (i === d || n);
    n && this.element.removeEventListener(this.name, this, i), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class We {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    D(this, e);
  }
}
const Ie = ee.litHtmlPolyfillSupport;
Ie?.(B, W), (ee.litHtmlVersions ??= []).push("3.3.3");
const Ze = (o, e, t) => {
  const i = t?.renderBefore ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const s = t?.renderBefore ?? null;
    i._$litPart$ = n = new W(e.insertBefore(H(), s), s, void 0, t ?? {});
  }
  return n._$AI(o), n;
};
const ie = globalThis;
class w extends j {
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
    return N;
  }
}
w._$litElement$ = !0, w.finalized = !0, ie.litElementHydrateSupport?.({ LitElement: w });
const Le = ie.litElementPolyfillSupport;
Le?.({ LitElement: w });
(ie.litElementVersions ??= []).push("4.2.2");
function qe(o) {
  return o === "thermis" ? v`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="THERMIS logo"><path d="M22 3c3 10-7 12-4 20 1-4 4-6 7-8 0 5 8 8 7 15C30 42 7 39 8 26 8 16 19 14 22 3Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 24c-7 7-4 12 1 12 6 0 7-7 2-10" fill="currentColor" opacity=".55"/></svg>` : v`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="AERIS logo"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 15h23c10 0 10-12 3-12-5 0-7 5-4 7"/><path d="M6 22h26c9 0 9 13 1 13-5 0-7-5-4-7"/><path d="M2 29h15c7 0 7 8 1 8"/></g></svg>`;
}
const Ge = M`
:host{font-size:15px}main{max-width:1600px;padding:26px 48px 64px}h1,h2,h3{font-family:var(--z-font)}h2{font-size:22px;letter-spacing:-.3px}.app-header{display:flex;flex-wrap:wrap;align-items:center;gap:22px;padding:12px 26px;margin:0;background:var(--z-card);border-bottom:1px solid var(--z-border)}.brand{display:flex;align-items:center;gap:13px;flex-shrink:0}.brand-mark{display:block;width:34px;height:40px;color:var(--accent)}.brand h1{font-size:23px;letter-spacing:3px;line-height:1;margin:0;font-weight:650}.app-tabs{display:flex;gap:2px;align-items:center;flex:1;padding:0;margin:0;border:0;border-radius:0;background:none;min-width:0;overflow:auto}.app-tabs button{flex:0 0 auto;padding:12px 17px;border-radius:30px;font-size:15px;background:none;color:var(--z-text)}.app-tabs button.active{background:var(--z-text);color:var(--z-card);font-weight:600}.header-tools{display:flex;align-items:center;gap:12px;flex-shrink:0}.header-status{font-size:13px;border:1px solid var(--z-border);border-radius:24px;padding:9px 14px;white-space:nowrap}.header-refresh{min-height:36px;width:36px;padding:0;border-radius:50%;background:none}.version-details{position:relative}.version-details>summary{width:auto;height:auto;border:0;line-height:1.4;border-radius:6px;padding:7px 0;color:var(--z-muted);font-size:13px;font-weight:400;white-space:nowrap}.version-details[open]{grid-column:auto}.version-popover{position:absolute;z-index:10;right:0;top:100%;width:300px;max-width:80vw;padding:16px;background:var(--z-card);border:1px solid var(--z-border);border-radius:14px;box-shadow:0 8px 25px #0002;overflow-wrap:anywhere}.version-popover p{background:none;padding:0;margin:8px 0}.settings-layout{display:grid;grid-template-columns:260px minmax(0,1fr);gap:24px;align-items:start}.settings-nav{display:flex;flex-direction:column;gap:0;position:sticky;top:18px;max-height:calc(100vh - 40px);overflow-y:auto;border:1px solid var(--z-border);border-radius:20px;padding:10px;background:var(--z-card);margin:0;overflow-x:hidden;overflow-y:auto}.settings-nav button{flex:none;display:block;text-align:left;width:100%;padding:14px 15px;border:0;border-radius:12px;background:none;color:var(--z-text);white-space:normal;line-height:1.4}.settings-nav button strong{display:block;font-weight:500;font-size:15px}.settings-nav button small{display:block;font-size:12px;color:var(--z-muted);margin-top:2px}.settings-nav button.active{background:var(--z-text);color:var(--z-card)}.settings-nav button.active strong{font-weight:650}.settings-nav button.active small{color:inherit;opacity:.72}.settings-content{min-width:0}.settings-content>.card{padding:26px;border-radius:20px}.settings-content>.card>h2{margin-bottom:20px}.settings-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:24px}.settings-top .search{margin:0;max-width:360px}.settings-top h2{margin-bottom:5px}.settings-top p{margin:0}.settings-tools{margin-bottom:18px}.settings-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:14px 0;margin-top:8px;border-top:1px solid var(--z-border)}.field{grid-template-columns:minmax(0,1fr) minmax(150px,240px);gap:24px;padding:22px 0;align-items:start}.field:first-of-type{padding-top:10px}.field:last-child{border-bottom:0}.field-copy{min-width:0}.field-title{display:flex;gap:9px;align-items:center;margin-bottom:7px;font-size:16px;font-weight:600}.field-title label{font-size:inherit;font-weight:inherit}.field-help{margin:0;color:var(--z-muted);font-size:14px;line-height:1.5}.field-default{display:block;color:var(--z-muted);font-size:12px;margin-top:6px}.field .reset-field{min-height:24px;padding:0;font-size:12px;color:var(--z-muted);background:none;border:0}.field-control{display:flex;align-items:start;gap:10px;justify-content:flex-end;min-width:0}.field-control>div{flex:1;min-width:0}.field-control .field-unit{padding-top:12px;color:var(--z-muted);font-size:13px;white-space:nowrap}.field-control input:not([type=checkbox]){text-align:right;min-height:44px}.field-control:has(input[type=checkbox])>div{flex:0 0 auto}.field-control input[type=checkbox]{margin-top:10px;appearance:none;width:42px;height:24px;border-radius:20px;background:var(--z-track);position:relative;cursor:pointer}.field-control input[type=checkbox]::after{content:'';position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:var(--z-muted);transition:transform .15s}.field-control input[type=checkbox]:checked{background:var(--accent);border-color:var(--accent)}.field-control input[type=checkbox]:checked::after{transform:translateX(18px);background:#fff}.field-control ha-selector{display:block;width:100%}.field-info{display:inline-block}.field-info>summary{width:24px;height:24px;line-height:22px;border-color:#668eb8;color:#668eb8;font-family:serif;font-style:italic;font-weight:500}.field-info[open]{grid-column:auto}.field-info p{margin:8px 0;font-weight:400}.settings-content>.banner{margin-bottom:16px}.primary{background:var(--z-text);color:var(--z-card);border-color:var(--z-text)}
.weekday-choices{display:flex;flex-wrap:wrap;gap:8px}.weekday-choices label{display:flex;align-items:center;gap:5px}.weekday-choices input[type=checkbox]{appearance:auto;width:18px;height:18px;min-height:18px;margin:0;padding:0}.weekday-choices input[type=checkbox]::after{display:none}@media(max-width:1150px){.app-header{gap:12px 20px}.app-tabs{order:3;flex-basis:100%}.header-tools{margin-left:auto}main{padding:24px}.settings-layout{grid-template-columns:220px minmax(0,1fr);gap:18px}}
@media(max-width:700px){.app-header{padding:14px 16px;flex-direction:row;align-items:center}.brand h1{font-size:20px}.brand-mark{width:29px;height:32px}.header-tools{gap:8px}.header-status{font-size:11px;padding:7px 9px}.header-refresh{display:none}.version-details>summary{font-size:12px}.app-tabs{gap:2px}.app-tabs button{padding:10px 13px;font-size:14px}main{padding:20px 14px 40px}.settings-layout{grid-template-columns:minmax(0,1fr);gap:18px}.settings-nav{position:static;flex-direction:row;overflow-x:auto;border-radius:14px;padding:5px;max-width:100%}.settings-nav button{flex:0 0 auto;width:auto;padding:10px 13px;white-space:nowrap}.settings-nav button small{display:none}.settings-nav button strong{font-size:13px}.settings-content>.card{padding:20px}.field{grid-template-columns:minmax(0,1fr);gap:12px;padding:20px 0}.field>div{grid-column:1}.field-control{max-width:100%;justify-content:flex-start}.field-control>div{max-width:none}.field-control input:not([type=checkbox]){text-align:left}.settings-top{display:block}.settings-top .search{margin-top:16px;max-width:none}.field-title{font-size:15px}.settings-actions .primary{flex:1}.version-popover{right:0}}
@media(max-width:390px){.header-status{max-width:100px;overflow:hidden;text-overflow:ellipsis}.app-header{gap:10px}.brand{gap:8px}.header-tools{gap:7px}.brand h1{font-size:18px;letter-spacing:2px}}
`;
class Fe extends w {
  constructor() {
    super(...arguments), this.entities = [], this.cvEntities = [], this.cards = [], this.generation = 0, this.signature = "";
  }
  static {
    this.properties = { hass: { attribute: !1 }, entities: { attribute: !1 }, cvEntities: { attribute: !1 }, cards: { state: !0 } };
  }
  static {
    this.styles = M`:host{display:block}section{margin:18px 0;border:1px solid var(--z-border,#ddd);border-radius:14px;padding:18px}table{width:100%;border-collapse:collapse;font-size:13px;overflow-wrap:anywhere}td,th{text-align:left;padding:9px 5px;border-bottom:1px solid var(--z-border,#ddd)}.scroll{overflow:auto}p{line-height:1.5}.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin-top:16px}`;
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
        const i = await t.loadCardHelpers(), n = /* @__PURE__ */ new Map();
        for (const r of this.entities) {
          const l = this.hass?.states[r]?.attributes.unit_of_measurement;
          if (typeof l == "string" && ["°C", "°F", "%"].includes(l)) {
            const h = (this.cvEntities.includes(r) ? "CV · " : "") + l;
            n.set(h, [...n.get(h) ?? [], r]);
          }
        }
        const s = Array.from(n, ([r, l]) => i.createCardElement({ type: "history-graph", title: `${this.hass?.language?.startsWith("nl") ? "Bronvergelijking" : "Source comparison"} · ${r}`, hours_to_show: 24, entities: l }));
        if (e !== this.generation) return;
        for (const r of s) r.hass = this.hass;
        this.cards = s;
      } catch {
        this.cards = [];
      }
  }
  render() {
    const e = this.hass?.language?.startsWith("nl");
    return this.entities.length ? a`<section><h2>${e ? "Bronnen en aanvullende metingen" : "Sources and supporting measurements"}</h2><p>${e ? "Deze bronnen zijn zichtbaar als context en vergelijking. Alleen de geselecteerde zonebronnen bepalen het regelgemiddelde. Onbekende waarden worden niet door nul vervangen." : "These sources provide context and comparison. Only selected zone sources determine the control aggregate. Unknown values are not replaced with zero."}</p><div class="scroll"><table><thead><tr><th>${e ? "Bron" : "Source"}</th><th>${e ? "Waarde" : "Value"}</th></tr></thead><tbody>${this.entities.map((t) => {
      const i = this.hass?.states[t];
      return a`<tr><td>${String(i?.attributes.friendly_name ?? t)}</td><td>${i?.state ?? "unknown"} ${String(i?.attributes.unit_of_measurement ?? "")}</td></tr>`;
    })}</tbody></table></div><div class="charts">${this.cards}</div></section>` : "";
  }
}
customElements.get("thermis-context-sources") || customElements.define("thermis-context-sources", Fe);
const Je = M`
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
`, Ye = "Plan", Ke = "Control", Xe = "Savings", Qe = "Settings", et = "Diagnostics", tt = "Shadow Mode · automatic control off", it = "Refresh", nt = "Connecting to Home Assistant…", st = "Connection failed. Retry or check Diagnostics.", at = "No zones configured. Add sources and zones in Settings.", rt = "Measured history", ot = "Prediction", lt = "No qualified prediction yet. Requires weather coverage and enough valid learning samples.", ct = "Outside", dt = "Current tariff", ht = "Presence", pt = "Shower", ut = "Vacation", mt = "Unknown", gt = "Yes", vt = "No", ft = "Temperature", $t = "Humidity", _t = "CO₂", bt = "VOC", wt = "Proposed target", yt = "Actual target", xt = "Reason", kt = "Blocked by", zt = "Temporary proposal", St = "Duration (minutes)", At = "Apply", Ct = "Clear override", Et = "Save settings", jt = "Search settings", Nt = "Import configuration", Dt = "Restore defaults", Mt = "Zone", Ot = "Add zone", Pt = "Remove", Tt = "Name", Rt = "Actuator", Vt = "Open window", Ht = "Select stages (low to high, comma separated)", Ut = "Number device minimum", Bt = "Number device maximum", Wt = "Area", It = "Device", Zt = "Duration", Lt = "Observed intervals only; this is not a complete day total.", qt = "Savings are not established yet. Reference model and uncertainty need calibration; no financial claim is made.", Gt = "Observed consumption today", Ft = "Known cost of observed intervals", Jt = "Reference method", Yt = "Download CSV", Kt = "Anonymous diagnostics", Xt = "Mode", Qt = "Physical authority", ei = "Source checks", ti = "Decision and action log", ii = "Automatic control off", ni = "No configured-source issues detected.", si = "No action requests recorded.", ai = "Now", ri = "Source", oi = "Information", li = "Unit", ci = "Initial value", di = "Allowed range", hi = "Configuration imported in Shadow Mode.", pi = "Settings saved. Physical authority remains disabled.", ui = "Request failed", mi = "Restore defaults? Source selections and zones will be cleared. History remains stored.", gi = "No loaded integration entry. Add the integration under Devices & services.", vi = "Future", fi = "Past", $i = "Estimated sensible heat loss", _i = "Outdoor air is drier", bi = "Thermal learning", wi = "samples", yi = "Ready", xi = "Not ready", ki = "Observations and proposals", zi = "Beta · observe and validate", Si = "Tariff validity", Ai = "Available weather forecast", Ci = "Existing manual override has priority.", Ei = "New zone", ji = "Changing mode never arms physical control in this beta.", Ni = "Prediction is a simplified model, not an observed outcome. The band describes empirical rate spread.", Di = { comfort: "Comfort period", night: "Night setback", away: "Confirmed absence", vacation: "Vacation", manual_override: "Manual override", summer: "Summer mode", open_window: "Open window", frost: "Frost protection", missing_temperature: "Temperature unavailable", air_quality: "Air quality priority", shower_or_humidity: "Shower, cooking or humidity demand", drying: "Drying in progress", dry: "Dry conditions confirmed", base_ventilation: "Necessary base ventilation", missing_sensors: "Sensor failure fallback", boost_limit_check_sensors: "Boost timer limit: check sensors", minimum_switch_interval: "Minimum switching interval", shadow: "Shadow mode", monitoring: "Monitoring", paused: "Paused", not_armed: "Physical authority not granted", advice: "Advice", automatic: "Automatic", sensor_unavailable_or_stale: "Missing or stale measurement", competing_controller: "Another controller owns this actuator", entity: "Sensor or manual price", zephyr: "ZEPHYR · all-in quarter prices", source_missing: "Source does not exist", source_unavailable: "Source unknown or unavailable", source_invalid: "Invalid value or unit", source_timestamp_invalid: "Invalid sample time", source_stale: "Last report too old", insufficient_sources: "Insufficient valid sources", analysis_only: "Observation only · excluded from control", simulation: "Simulation recorded", skipped: "Skipped", approval_required: "Awaiting choice", zephyr_current_price_missing: "ZEPHYR has no valid current price", zephyr_not_loaded_or_ambiguous: "No unique loaded ZEPHYR instance", zephyr_prices_invalid: "ZEPHYR price format unusable", notification_service_unavailable: "Phone notification service unavailable; use panel", notification_delivery_failed: "Phone notification failed; use panel", service_failed: "Service failed; authority revoked", source_jump: "Sudden measurement jump", source_flatline_suspected: "Unchanged for a long time; check source", source_outlier: "Outlier against agreeing peers", source_disagreement: "Sources disagree", shared_physical_source: "Same device; not counted twice", sustained_source_outage: "Sustained source outage", manual_control: "Manual control temporarily has priority", manual_user: "Manual user action", external_or_device: "External system or device control", none: "No external controller declared", unknown: "Unknown; review first", node_red: "Node-RED (declared)", other: "Other external system (declared)", observation_only: "Observation only", weekly_schedule: "Weekly schedule", predictive_start: "Learned preheating", predictive_stop: "Learned early stop", learning: "Learning", insufficient_response_samples: "More heating and cooling samples needed", insufficient_temperature_spread: "More temperature variation needed", model_not_identifiable: "Model parameters not yet identifiable", response_coefficients_unphysical: "Model does not yet satisfy physical constraints", heating: "Heating", loss: "Heat loss", wind_loss: "Wind-dependent loss", cloud_solar_proxy: "Solar proxy from clouds", insufficient_drying_samples: "More qualified drying observations needed", drying_conditions_changed: "Fan stage or observation coverage changed", drying_trend_unreliable: "No reliable drying trend yet", no_drying_episode: "No suitable wet episode yet", observed_drying: "Expected drying at current observed fan stage", shower_sensor: "Existing shower detection", humidity_inferred: "Inferred from humidity; shower not proven", observation_gap: "Observation gap", episode_timeout: "Episode exceeded four hours; check conditions", drying_slower_than_reference: "Drying slower than learned reference", ventilator_power_anomaly: "Abnormal power at the same fan stage", insufficient_complete_days: "Not enough complete comparable days", outliers_reduce_coverage: "Insufficient days after outlier checking", no_fit: "No usable reference model yet", nonpositive_slope: "Reference model not plausible yet", learn_stage_power_first: "Learning fan power by stage", phone: "Phone", panel: "Panel", pending: "Awaiting feedback", confirmed: "Actual target confirmed", unconfirmed: "Target not confirmed; check device", failed: "Service failed", authority_revoked: "Automatic authority will be revoked", existing_controllers_retained: "Existing controllers are retained", recorded_history_retained: "Recorded history is retained", learning_context_changed: "Model context changes; recalibration required", observe: "Observe only", planned_return: "Planned return", calendar: "Calendar", manual_operations: "Manual operations", manual_raised_with_advice: "Raised manually with advice", manual_raised_without_advice: "Raised manually without advice", proposals: "Advice proposals", accepted: "Accepted", expired: "No response / expired", external_journal_writer: "Another journal or export writer is active", export_outcome_uncertain: "Export receipt uncertain; verify worksheet", thermostat_program: "Thermostat programme", thermostat_program_off: "Thermostat programme · off", tariff_unavailable: "Tariff is not available yet", tariff_source_missing: "The selected tariff source is missing", tariff_unit_invalid: "The tariff source has an invalid unit", tariff_source_unavailable: "The tariff source is unavailable; no price is assumed", tariff_validity_unknown: "The tariff validity period is unknown or expired", tariff_value_invalid: "The tariff source has no valid amount", configured: "Configured presence source", person_with_motion: "Person with supporting motion" }, Mi = "Floor", Oi = "Ground floor", Pi = "First floor", Ti = "Attic", Ri = "Unassigned", Vi = "Use this zone for control", Hi = "Control using these zones", Ui = "Empty selection: all enabled zones participate.", Bi = "Combine sensors", Wi = "Mean", Ii = "Median", Zi = "Minimum valid sources", Li = "Maximum age per source in seconds. Stale or invalid sources are excluded. The average requires a quorum of valid sources. A high local humidity or CO₂ peak retains priority.", qi = "Example: 20 Dec 2026 08:00. Start and end required; nonexistent or ambiguous DST times are rejected.", Gi = "Choices in this panel only", Fi = "Installed", Ji = "Latest", Yi = "Update available", Ki = "Up to date", Xi = "Marketplace version check unavailable", Qi = "Release notes", en = "Authority applies to this session. Restart, mode or configuration changes revoke it. Notifications require Execute before control. Shadow test choices remain simulations.", tn = "Shadow Mode · simulation only", nn = "Physical control without notifications", sn = "Physical control with actionable notifications", an = "Active choice", rn = "Proposal", on = "Shadow test", ln = "Simulate", cn = "Execute", dn = "Skip", hn = "Expires", pn = "Test actionable notification (simulation)", un = "Included", mn = "Excluded", gn = "Sample age / allowed", vn = "Electricity · ZEPHYR", fn = "Physical control is enabled with the selected authority.", $n = "Display floor", _n = "All floors", bn = "Source confidence (lowest)", wn = "Manual control until", yn = "Next planned target", xn = "Preheat lead", kn = "Room response", zn = "Drying model", Sn = "completed wet episodes", An = "Learned drying time", Cn = "Forecast validation", En = "Within uncertainty band", jn = "Controller/owner", Nn = "Reviewed", Dn = "Not reviewed", Mn = "Possible controllers", On = "Resume program", Pn = "Sources by room and floor", Tn = "spread", Rn = "Notification practice test", Vn = "Use a zone notification test. Simulate and Skip never change devices. Let a test expire too. Phone interaction is verified only after a response arrives from the phone.", Hn = "Submitted to notification service", Un = "Simulation chosen", Bn = "Skip chosen", Wn = "Expired proposal", In = "Not tested", Zn = "A successful notify call does not prove receipt on the phone. Panel and phone choices are recorded separately.", Ln = "Proposed and observed execution", qn = "Status", Gn = "No automatic device commands have been sent. Manual control is tracked separately.", Fn = "Shower and wet episode history", Jn = "Peak", Yn = "Drying time", Kn = "Consumption and reference", Xn = "Only complete days with sufficient meter, weather and context coverage qualify. Reference training uses earlier days with comparable presence and comfort. A difference is not proven savings; without a reference consumption profile the euro difference remains unknown.", Qn = "qualified days", es = "Reference difference", ts = "Reference before", is = "Reference uncertainty band", ns = "Validation without future training data", ss = "days", as = "Day", rs = "Daily data coverage", os = "Meter", ls = "Weather", cs = "Presence/comfort", ds = "Complete", hs = "Partial", ps = "Observed power by ventilation stage", us = "Weekly schedule, return and ownership", ms = "Calendar for this zone", gs = "Meaning of active calendar event", vs = "Planned return", fs = "Return target", $s = "External controller", _s = "I reviewed this device’s controller ownership", bs = "Observe-only is the default. An event means absence or comfort only when explicitly selected here. Dates use the Home Assistant timezone.", ws = "Existing HA actions are checked by entity, group, device, area, floor and label. Declare Node-RED and other external systems yourself; unreviewed ownership blocks automatic control.", ys = "Zone weekly schedule", xs = "Add schedule interval", ks = "From", zs = "Until", Ss = "Mon", As = "Tue", Cs = "Wed", Es = "Thu", js = "Fri", Ns = "Sat", Ds = "Sun", Ms = "Setup wizard", Os = "All settings", Ps = "Sources", Ts = "Rooms", Rs = "Controllers", Vs = "Source checks", Hs = "Impact", Us = "The wizard proposes settings and enables nothing. Save explicitly to persist changes; automatic control remains off after saving.", Bs = "Discovered rooms and sources", Ws = "No suitable room sources found", Is = "Previous", Zs = "Next", Ls = "items", qs = "Settings impact", Gs = "Preview changes", Fs = "No changes", Js = "Maintenance and attention", Ys = "No maintenance signals from available observations.", Ks = "Thermostat · manual control", Xs = "This card controls the existing thermostat directly when you change a setting. Automatic THERMIS control is separate. Manual changes take priority.", Qs = "Manual target", ea = "Set existing thermostat", ta = "Water consumption and shower", ia = "This is the whole-house water meter, not a dedicated shower measurement. The chart shows flow and both shower sources.", na = "Water today", sa = "Water flow", aa = "Shower text status", ra = "Shower detection", oa = { general: "General", advanced: "Advanced", sources: "Sources", tariffs: "Tariffs", comfort: "Comfort and planning", model: "Learning and reference", zones: "Zones", ventilation: "Ventilation", drying: "Drying", air_quality: "Air quality", physics: "House and airflow", airflow: "Airflow", safety: "Safety", journal: "Gas journal and export", previous_model: "Compare previous models", arrival: "Arrival and previous thermostat programme", presence: "Presence", decision_log: "Decision log and spreadsheet" }, la = {
  plan: Ye,
  control: Ke,
  savings: Xe,
  settings: Qe,
  diagnostics: et,
  shadow: tt,
  refresh: it,
  loading: nt,
  error: st,
  empty: at,
  observed: rt,
  predicted: ot,
  forecast_missing: lt,
  outside: ct,
  price: dt,
  presence: ht,
  shower: pt,
  vacation: ut,
  unknown: mt,
  yes: gt,
  no: vt,
  temperature: ft,
  humidity: $t,
  co2: _t,
  voc: bt,
  desired: wt,
  actual: yt,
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
  actuator: Rt,
  window: Vt,
  select_options: Ht,
  number_min: Ut,
  number_max: Bt,
  area: Wt,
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
  no_issues: ni,
  no_events: si,
  now: ai,
  source: ri,
  help: oi,
  unit: li,
  recommended: ci,
  allowed: di,
  imported: hi,
  saved: pi,
  failed: ui,
  confirm_reset: mi,
  no_entry: gi,
  future: vi,
  past: fi,
  heat_loss: $i,
  drying: _i,
  model: bi,
  samples: wi,
  ready: yi,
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
  unassigned: Ri,
  control_enabled: Vi,
  control_zones: Hi,
  all_when_empty: Ui,
  aggregation: Bi,
  mean: Wi,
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
  authority_help: en,
  authority_shadow: tn,
  authority_without_notifications: nn,
  authority_with_notifications: sn,
  active_authority: an,
  proposal: rn,
  simulation: on,
  simulate: ln,
  execute: cn,
  skip: dn,
  expires: hn,
  test_notification: pn,
  included: un,
  excluded: mn,
  sample_age: gn,
  electricity_zephyr: vn,
  active_control_notice: fn,
  display_floor: $n,
  all_floors: _n,
  source_confidence: bn,
  manual_until: wn,
  next_target: yn,
  preheat_lead: xn,
  response_model: kn,
  drying_model: zn,
  completed_episodes: Sn,
  learned_tail: An,
  forecast_validation: Cn,
  band_coverage: En,
  control_owner: jn,
  reviewed: Nn,
  not_reviewed: Dn,
  uncertain_targets: Mn,
  resume_program: On,
  source_overview: Pn,
  spread: Tn,
  practice: Rn,
  practice_help: Vn,
  practice_sent: Hn,
  practice_accepted: Un,
  practice_skipped: Bn,
  practice_expired: Wn,
  not_tested: In,
  phone_delivery_meaning: Zn,
  action_verification: Ln,
  status: qn,
  no_physical_actions: Gn,
  shower_history: Fn,
  peak: Jn,
  drying_time: Yn,
  reference_comparison: Kn,
  reference_help: Xn,
  qualified_days: Qn,
  reference_difference: es,
  reference_before: ts,
  reference_band: is,
  walk_forward: ns,
  days: ss,
  day: as,
  data_coverage: rs,
  meter_coverage: os,
  weather_coverage: ls,
  context_coverage: cs,
  complete: ds,
  partial: hs,
  stage_power: ps,
  planning_and_ownership: us,
  zone_calendar: ms,
  calendar_policy: gs,
  planned_return: vs,
  return_target: fs,
  external_controller: $s,
  ownership_reviewed: _s,
  calendar_help: bs,
  ownership_help: ws,
  weekly_schedule: ys,
  add_schedule: xs,
  from: ks,
  until: zs,
  mon: Ss,
  tue: As,
  wed: Cs,
  thu: Es,
  fri: js,
  sat: Ns,
  sun: Ds,
  setup_wizard: Ms,
  all_settings: Os,
  wizard_sources: Ps,
  wizard_zones: Ts,
  wizard_owners: Rs,
  wizard_check: Vs,
  wizard_review: Hs,
  wizard_unsaved: Us,
  discovered_rooms: Bs,
  no_candidates: Ws,
  previous: Is,
  next: Zs,
  items: Ls,
  settings_impact: qs,
  preview_changes: Gs,
  no_changes: Fs,
  maintenance: Js,
  no_maintenance: Ys,
  direct_thermostat: Ks,
  direct_thermostat_help: Xs,
  manual_temperature: Qs,
  set_existing_thermostat: ea,
  water_consumption: ta,
  household_water_help: ia,
  water_today: na,
  water_flow: sa,
  shower_status: aa,
  shower_detection: ra,
  groups: oa
}, ca = "Plan", da = "Regeling", ha = "Besparing", pa = "Instellingen", ua = "Diagnose", ma = "Shadow Mode · automatische aansturing uit", ga = "Vernieuwen", va = "Verbinden met Home Assistant…", fa = "Verbinding mislukt. Probeer opnieuw of controleer Diagnose.", $a = "Nog geen zones ingesteld. Voeg bronnen en zones toe via Instellingen.", _a = "Gemeten historie", ba = "Voorspelling", wa = "Nog geen onderbouwde voorspelling. Weersgegevens en voldoende geldige leermonsters zijn vereist.", ya = "Buiten", xa = "Actueel tarief", ka = "Aanwezigheid", za = "Douche", Sa = "Vakantie", Aa = "Onbekend", Ca = "Ja", Ea = "Nee", ja = "Temperatuur", Na = "Vochtigheid", Da = "CO₂", Ma = "VOC", Oa = "Voorgesteld doel", Pa = "Werkelijk doel", Ta = "Reden", Ra = "Geblokkeerd door", Va = "Tijdelijk voorstel", Ha = "Duur (minuten)", Ua = "Toepassen", Ba = "Override opheffen", Wa = "Instellingen opslaan", Ia = "Instellingen zoeken", Za = "Configuratie importeren", La = "Standaardwaarden herstellen", qa = "Zone", Ga = "Zone toevoegen", Fa = "Verwijderen", Ja = "Naam", Ya = "Apparaat voor aansturing", Ka = "Open raam", Xa = "Select-standen (laag naar hoog, met komma’s)", Qa = "Minimum number-apparaat", er = "Maximum number-apparaat", tr = "Ruimte", ir = "Apparaat", nr = "Duur", sr = "Alleen geobserveerde intervallen; dit is geen volledig dagtotaal.", ar = "Besparing is nog niet vastgesteld. Het referentiemodel en de onzekerheid moeten worden gekalibreerd; er wordt geen financiële claim gedaan.", rr = "Geobserveerd verbruik vandaag", or = "Bekende kosten van geobserveerde intervallen", lr = "Referentiemethode", cr = "CSV downloaden", dr = "Anonieme diagnose", hr = "Bedrijfsmodus", pr = "Fysieke aanstuurbevoegdheid", ur = "Broncontroles", mr = "Beslissingen en acties", gr = "Automatische aansturing uit", vr = "Geen problemen bij geconfigureerde bronnen gevonden.", fr = "Nog geen aanstuurverzoeken vastgelegd.", $r = "Nu", _r = "Bron", br = "Informatie", wr = "Eenheid", yr = "Beginwaarde", xr = "Toegestaan bereik", kr = "Configuratie geïmporteerd in Shadow Mode.", zr = "Instellingen opgeslagen. Fysieke aansturing blijft geblokkeerd.", Sr = "Verzoek mislukt", Ar = "Standaardwaarden herstellen? Bronselecties en zones worden gewist. Historie blijft bewaard.", Cr = "Geen geladen integratie. Voeg deze toe via Apparaten & diensten.", Er = "Toekomst", jr = "Verleden", Nr = "Geschat voelbaar warmteverlies", Dr = "Buitenlucht is droger", Mr = "Thermisch leren", Or = "monsters", Pr = "Gereed", Tr = "Nog niet gereed", Rr = "Metingen en voorstellen", Vr = "Bèta · observeren en valideren", Hr = "Tarief geldig", Ur = "Beschikbare weersverwachting", Br = "Bestaande handmatige override houdt voorrang.", Wr = "Nieuwe zone", Ir = "Een andere modus geeft in deze bèta nooit fysieke aanstuurbevoegdheid.", Zr = "Voorspelling uit een vereenvoudigd model, geen meting. De band toont empirische spreiding in geleerde snelheden.", Lr = { comfort: "Comfortperiode", night: "Nachtverlaging", away: "Bevestigd afwezig", vacation: "Vakantie", manual_override: "Handmatige override", summer: "Zomerstand", open_window: "Open raam", frost: "Vorstbescherming", missing_temperature: "Temperatuur ontbreekt", air_quality: "Luchtkwaliteit heeft voorrang", shower_or_humidity: "Douche, koken of vochtvraag", drying: "Badkamer droogt", dry: "Droge toestand bevestigd", base_ventilation: "Noodzakelijke basisventilatie", missing_sensors: "Terugval bij sensorstoring", boost_limit_check_sensors: "Boosttimer bereikt: controleer sensoren", minimum_switch_interval: "Minimale schakeltijd", shadow: "Shadow Mode", monitoring: "Monitoring", paused: "Gepauzeerd", not_armed: "Geen fysieke aanstuurbevoegdheid", advice: "Advies", automatic: "Automatisch", sensor_unavailable_or_stale: "Ontbrekende of oude meting", competing_controller: "Andere regeling bezit dit apparaat", entity: "Sensor of handmatige prijs", zephyr: "ZEPHYR · all-in kwartierprijzen", source_missing: "Bron bestaat niet", source_unavailable: "Bron is onbekend of niet beschikbaar", source_invalid: "Ongeldige waarde of eenheid", source_timestamp_invalid: "Ongeldige meettijd", source_stale: "Laatste rapportage is te oud", insufficient_sources: "Onvoldoende geldige bronnen", analysis_only: "Alleen meten · telt niet mee voor sturing", simulation: "Simulatie geregistreerd", skipped: "Overgeslagen", approval_required: "Wacht op keuze", zephyr_current_price_missing: "ZEPHYR heeft geen geldig actueel tarief", zephyr_not_loaded_or_ambiguous: "Geen unieke geladen ZEPHYR-installatie", zephyr_prices_invalid: "ZEPHYR-prijzen niet bruikbaar", notification_service_unavailable: "Telefoonnotificatiedienst niet beschikbaar; gebruik paneel", notification_delivery_failed: "Telefoonnotificatie mislukt; gebruik paneel", service_failed: "Aanroep mislukt; bevoegdheid ingetrokken", source_jump: "Plotselinge meetsprong", source_flatline_suspected: "Langdurig exact gelijk; controleer bron", source_outlier: "Uitschieter tegenover overeenstemmende bronnen", source_disagreement: "Bronnen verschillen sterk", shared_physical_source: "Zelfde apparaat; niet dubbel meegeteld", sustained_source_outage: "Bron langdurig onbruikbaar", manual_control: "Handbediening heeft tijdelijk voorrang", manual_user: "Handmatig door gebruiker", external_or_device: "Ander systeem of apparaatbediening", none: "Geen externe regeling opgegeven", unknown: "Onbekend; eerst controleren", node_red: "Node-RED (opgegeven)", other: "Ander extern systeem (opgegeven)", observation_only: "Alleen meten", weekly_schedule: "Weekprogramma", predictive_start: "Geleerd voorverwarmen", predictive_stop: "Geleerd eerder stoppen", learning: "Nog aan het leren", insufficient_response_samples: "Meer opwarm- en afkoelmetingen nodig", insufficient_temperature_spread: "Meer variatie in temperatuur nodig", model_not_identifiable: "Modelparameters nog niet onderscheidbaar", response_coefficients_unphysical: "Model voldoet nog niet aan natuurkundige grenzen", heating: "Verwarming", loss: "Warmteverlies", wind_loss: "Windafhankelijk verlies", cloud_solar_proxy: "Zonbenadering uit bewolking", insufficient_drying_samples: "Meer betrouwbare droogmetingen nodig", drying_conditions_changed: "Ventilatiestand of meetdekking veranderde", drying_trend_unreliable: "Nog geen betrouwbare droogtrend", no_drying_episode: "Nog geen geschikte vocht-episode", observed_drying: "Verwachte daling bij huidige gemeten ventilatie", shower_sensor: "Bestaande douche-detectie", humidity_inferred: "Afgeleid uit vocht; douche niet bewezen", observation_gap: "Onderbroken meetreeks", episode_timeout: "Episode langer dan vier uur; controle nodig", drying_slower_than_reference: "Drogen duurt langer dan de geleerde referentie", ventilator_power_anomaly: "Afwijkend ventilatorvermogen bij dezelfde stand", insufficient_complete_days: "Nog onvoldoende volledige, vergelijkbare dagen", outliers_reduce_coverage: "Te weinig dagen na uitschietercontrole", no_fit: "Nog geen bruikbaar referentiemodel", nonpositive_slope: "Referentiemodel nog niet plausibel", learn_stage_power_first: "Ventilatorvermogen per stand wordt nog geleerd", phone: "Telefoon", panel: "Paneel", pending: "Wacht op terugmelding", confirmed: "Werkelijke instelling bevestigd", unconfirmed: "Instelling niet bevestigd; controleer apparaat", failed: "Aanroep mislukt", authority_revoked: "Automatische bevoegdheid wordt ingetrokken", existing_controllers_retained: "Bestaande regelingen blijven bestaan", recorded_history_retained: "Gemeten historie blijft bewaard", learning_context_changed: "Modelcontext verandert; nieuwe kalibratie nodig", observe: "Alleen observeren", planned_return: "Geplande thuiskomst", calendar: "Agenda", manual_operations: "Handmatige bedieningen", manual_raised_with_advice: "Zelf hoger gezet met advies", manual_raised_without_advice: "Zelf hoger gezet zonder advies", proposals: "Adviesvoorstellen", accepted: "Geaccepteerd", expired: "Geen reactie / verlopen", external_journal_writer: "Andere dagboek- of exportschrijver actief", export_outcome_uncertain: "Exportontvangst onzeker; controleer werkblad", thermostat_program: "Thermostaatprogramma", thermostat_program_off: "Thermostaatprogramma · uit", tariff_unavailable: "Tarief nog niet beschikbaar", tariff_source_missing: "De ingestelde tariefbron ontbreekt", tariff_unit_invalid: "De tariefbron heeft een onjuiste eenheid", tariff_source_unavailable: "De tariefbron is nog niet beschikbaar; er wordt geen prijs aangenomen", tariff_validity_unknown: "De geldigheidsperiode van dit tarief is onbekend of verlopen", tariff_value_invalid: "De tariefbron levert geen geldig bedrag", configured: "Bestaande aanwezigheidsbron", person_with_motion: "Persoon met aanvullende beweging" }, qr = "Verdieping", Gr = "Begane grond", Fr = "Eerste verdieping", Jr = "Zolder", Yr = "Niet ingedeeld", Kr = "Deze zone gebruiken voor aansturing", Xr = "Sturen op deze zones", Qr = "Geen selectie: alle ingeschakelde zones tellen mee.", eo = "Sensoren combineren", to = "Gemiddelde", io = "Mediaan", no = "Minimaal geldige bronnen", so = "Maximale meetleeftijd per bron in seconden. Oudere of ongeldige bronnen tellen niet mee. De gemiddelde waarde wordt alleen gebruikt bij voldoende geldige bronnen. Een hoge lokale vocht- of CO₂-piek houdt voorrang.", ao = "Voorbeeld: 20-12-2026 08:00. Begin en einde verplicht; ongeldige of dubbelzinnige zomertijd wordt geweigerd.", ro = "Alleen keuzes in dit paneel", oo = "Geïnstalleerd", lo = "Nieuwste", co = "Update beschikbaar", ho = "Bijgewerkt", po = "Versiecontrole via Marketplace niet beschikbaar", uo = "Wijzigingen", mo = "Aanvragen gelden voor deze sessie. Herstart, modus- of configuratiewijziging trekt de bevoegdheid in. Met notificaties wordt pas na Uitvoeren gestuurd. Shadow-testkeuzes blijven simulaties.", go = "Shadow Mode · alleen simulatie", vo = "Fysieke aanstuurbevoegdheid zonder notificaties", fo = "Fysieke aanstuurbevoegdheid met notificaties (actionable)", $o = "Actieve keuze", _o = "Voorstel", bo = "Shadow-test", wo = "Simuleren", yo = "Uitvoeren", xo = "Overslaan", ko = "Geldig tot", zo = "Keuzenotificatie testen (simulatie)", So = "Telt mee", Ao = "Telt niet mee", Co = "Meetleeftijd / toegestaan", Eo = "Elektriciteit · ZEPHYR", jo = "Fysieke aansturing is ingeschakeld met de gekozen bevoegdheid.", No = "Verdieping weergeven", Do = "Alle verdiepingen", Mo = "Bronvertrouwen (laagste)", Oo = "Handbediening tot", Po = "Volgende geplande instelling", To = "Voorverwarmen", Ro = "Woningrespons", Vo = "Droogmodel", Ho = "voltooide vocht-episoden", Uo = "Geleerde nadroogtijd", Bo = "Voorspelling getoetst", Wo = "Binnen onzekerheidsband", Io = "Regeling/eigenaar", Zo = "Gecontroleerd", Lo = "Nog niet gecontroleerd", qo = "Mogelijke sturing", Go = "Handpauze opheffen", Fo = "Bronnen per ruimte en verdieping", Jo = "spreiding", Yo = "Praktijktest meldingen", Ko = "Gebruik een keuzenotificatie-test bij een zone. Simuleren en overslaan veranderen geen apparaten. Laat ook een test verlopen. De telefoontest is pas bevestigd als de keuze vanaf de telefoon is ontvangen.", Xo = "Aan meldingsdienst afgegeven", Qo = "Simulatie gekozen", el = "Overslaan gekozen", tl = "Verlopen voorstel", il = "Nog niet getest", nl = "Een geslaagde notify-aanroep bewijst nog geen ontvangst op de telefoon. Paneelkeuzes en telefoonkeuzes worden apart gelogd.", sl = "Voorstel en werkelijke uitvoering", al = "Status", rl = "Nog geen automatische apparaatopdrachten verstuurd. Handbediening blijft apart herkenbaar.", ol = "Douche- en vochtgeschiedenis", ll = "Piek", cl = "Droogtijd", dl = "Verbruik en referentie", hl = "Alleen volledige dagen met voldoende meter-, weer- en contextdekking tellen mee. De referentie gebruikt eerdere dagen met vergelijkbare aanwezigheid en comfort. Een verschil is geen bewezen besparing; zonder referentieprofiel blijft het euroverschil onbekend.", pl = "gekwalificeerde dagen", ul = "Verschil met referentie", ml = "Referentie vóór", gl = "Onzekerheidsband referentie", vl = "Toetsing zonder toekomstige trainingsdata", fl = "dagen", $l = "Dag", _l = "Meetdekking per dag", bl = "Meter", wl = "Weer", yl = "Aanwezigheid/comfort", xl = "Volledig", kl = "Onvolledig", zl = "Gemeten vermogen per ventilatiestand", Sl = "Weekprogramma, thuiskomst en eigenaarschap", Al = "Agenda voor deze zone", Cl = "Betekenis actieve agenda-afspraak", El = "Geplande thuiskomst", jl = "Gewenst bij thuiskomst", Nl = "Externe aansturing", Dl = "Ik heb het eigenaarschap van dit apparaat gecontroleerd", Ml = "Alleen observeren is standaard. Een afspraak betekent pas afwezigheid of comfort als je dat hier expliciet kiest. Datums volgen de Home Assistant-tijdzone.", Ol = "Bestaande HA-acties worden op entiteit, groep, apparaat, ruimte, verdieping en label gecontroleerd. Node-RED en andere externe systemen moet je zelf aangeven; onbekend eigenaarschap blokkeert automatische sturing.", Pl = "Weekprogramma van deze zone", Tl = "Tijdvak toevoegen", Rl = "Vanaf", Vl = "Tot", Hl = "Ma", Ul = "Di", Bl = "Wo", Wl = "Do", Il = "Vr", Zl = "Za", Ll = "Zo", ql = "Installatiewizard", Gl = "Alle instellingen", Fl = "Bronnen", Jl = "Ruimtes", Yl = "Regelingen", Kl = "Broncontrole", Xl = "Gevolgen", Ql = "De wizard geeft voorstellen en schakelt niets in. Instellingen worden pas bewaard met Instellingen opslaan; automatische aansturing blijft daarna uit.", ec = "Gevonden ruimtes en bronnen", tc = "Geen bruikbare ruimtebronnen gevonden", ic = "Vorige", nc = "Volgende", sc = "onderdelen", ac = "Gevolgen van wijzigingen", rc = "Wijzigingen bekijken", oc = "Geen wijzigingen", lc = "Onderhoud en aandachtspunten", cc = "Geen onderhoudssignalen uit de beschikbare metingen.", dc = "Thermostaat · handbediening", hc = "Deze kaart bedient de bestaande thermostaat rechtstreeks wanneer jij iets instelt. Automatische THERMIS-sturing blijft apart geregeld. Een handmatige wijziging krijgt voorrang.", pc = "Handmatig gewenst", uc = "Bestaande thermostaat instellen", mc = "Waterverbruik en douche", gc = "Dit is de watermeter van de hele woning, geen afzonderlijke douchemeting. De grafiek toont debiet en beide douchebronnen.", vc = "Water vandaag", fc = "Waterstroom", $c = "Tekststatus douche", _c = "Douche-detectie", bc = { general: "Algemeen", advanced: "Geavanceerd", sources: "Bronnen", tariffs: "Tarieven", comfort: "Comfort en planning", model: "Leren en referentie", zones: "Zones", ventilation: "Ventilatie", drying: "Drogen", air_quality: "Luchtkwaliteit", physics: "Woning en luchtstromen", airflow: "Luchtstromen", safety: "Veiligheid", journal: "Gasdagboek en export", previous_model: "Vorige modellen vergelijken", arrival: "Aankomst en oud thermostaatprogramma", presence: "Aanwezigheid", decision_log: "Beslislog en spreadsheet" }, wc = {
  plan: ca,
  control: da,
  savings: ha,
  settings: pa,
  diagnostics: ua,
  shadow: ma,
  refresh: ga,
  loading: va,
  error: fa,
  empty: $a,
  observed: _a,
  predicted: ba,
  forecast_missing: wa,
  outside: ya,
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
  blocked: Ra,
  override: Va,
  minutes: Ha,
  apply: Ua,
  clear: Ba,
  save: Wa,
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
  duration: nr,
  coverage: sr,
  no_savings: ar,
  consumption: rr,
  cost: or,
  reference: lr,
  csv: cr,
  diagnostic_export: dr,
  mode: hr,
  armed: pr,
  issues: ur,
  events: mr,
  safe: gr,
  no_issues: vr,
  no_events: fr,
  now: $r,
  source: _r,
  help: br,
  unit: wr,
  recommended: yr,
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
  table: Rr,
  beta: Vr,
  tariff_period: Hr,
  weather: Ur,
  manual: Br,
  default_name: Wr,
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
  minimum_sources: no,
  source_age_help: so,
  date_example: ao,
  panel_only: ro,
  installed: oo,
  latest: lo,
  update_available: co,
  up_to_date: ho,
  version_unavailable: po,
  release_notes: uo,
  authority_help: mo,
  authority_shadow: go,
  authority_without_notifications: vo,
  authority_with_notifications: fo,
  active_authority: $o,
  proposal: _o,
  simulation: bo,
  simulate: wo,
  execute: yo,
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
  response_model: Ro,
  drying_model: Vo,
  completed_episodes: Ho,
  learned_tail: Uo,
  forecast_validation: Bo,
  band_coverage: Wo,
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
  phone_delivery_meaning: nl,
  action_verification: sl,
  status: al,
  no_physical_actions: rl,
  shower_history: ol,
  peak: ll,
  drying_time: cl,
  reference_comparison: dl,
  reference_help: hl,
  qualified_days: pl,
  reference_difference: ul,
  reference_before: ml,
  reference_band: gl,
  walk_forward: vl,
  days: fl,
  day: $l,
  data_coverage: _l,
  meter_coverage: bl,
  weather_coverage: wl,
  context_coverage: yl,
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
  from: Rl,
  until: Vl,
  mon: Hl,
  tue: Ul,
  wed: Bl,
  thu: Wl,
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
  next: nc,
  items: sc,
  settings_impact: ac,
  preview_changes: rc,
  no_changes: oc,
  maintenance: lc,
  no_maintenance: cc,
  direct_thermostat: dc,
  direct_thermostat_help: hc,
  manual_temperature: pc,
  set_existing_thermostat: uc,
  water_consumption: mc,
  household_water_help: gc,
  water_today: vc,
  water_flow: fc,
  shower_status: $c,
  shower_detection: _c,
  groups: bc
}, ge = { nl: wc, en: la };
function R(o) {
  return o?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function V(o, e, t = {}) {
  const i = (s) => {
    let r = s;
    for (const l of e.split(".")) {
      if (r === null || typeof r != "object") return;
      r = r[l];
    }
    return typeof r == "string" ? r : void 0;
  };
  return (i(ge[o]) ?? i(ge.en) ?? e).replace(
    /\{(\w+)\}/g,
    (s, r) => r in t ? String(t[r]) : s
  );
}
function yc(o, e) {
  let t = o.trim().replace(/\s/g, "");
  if (!t || ((new Intl.NumberFormat(e).format(1.5).includes(",") ? "," : ".") === "," ? t = t.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".") : t = t.replace(/,(?=\d{3}(\D|$))/g, ""), !/^[-+]?\d*\.?\d+$/.test(t))) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}
function ve(o, e) {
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
  }).formatToParts(t).map((n) => [n.type, n.value]));
  return `${i.year}-${i.month}-${i.day}T${i.hour}:${i.minute}`;
}
function Y(o, e, t, i, n, s = 900) {
  const r = [];
  let l = [], h = null;
  for (const p of o)
    p.at < e || p.at > t || ((p.value === null || !Number.isFinite(p.value) || h !== null && p.at - h > 7200) && (l.length && r.push(l.join(" ")), l = []), p.value !== null && Number.isFinite(p.value) && l.push(`${((p.at - e) / (t - e) * s).toFixed(2)},${(180 - (p.value - i) / (n - i || 1) * 160).toFixed(2)}`), h = p.at);
  return l.length && r.push(l.join(" ")), r;
}
class xc extends w {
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
    this.styles = M`:host{display:block}svg{width:100%;height:auto;min-height:180px;overflow:visible}.measured{stroke:var(--accent,#c35b21);stroke-width:2.5;fill:none}.predicted{stroke:var(--accent,#c35b21);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:#788a89;stroke-dasharray:3 5;fill:none}.band{fill:var(--accent,#c35b21);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}rect.event{fill:#2082ad;opacity:.10}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
  }
  render() {
    const e = this.plotWidth, t = this.history.filter((c) => c.zone === this.zone), i = this.forecast, n = this.metric === "water_flow" ? this.now : this.now + this.hours * 3600 / 2, s = n - this.hours * 3600, r = t.map((c) => ({ at: c.at, value: this.metric === "temperature" ? c.temperature ?? null : this.metric === "water_flow" ? c.water_flow ?? null : c.humidity ?? null })), l = i.map((c) => ({ at: Date.parse(c.at) / 1e3, value: (this.metric === "temperature" ? c.temperature : c.humidity) ?? null })), h = [...r, ...l, ...i.flatMap((c) => [{ at: Date.parse(c.at) / 1e3, value: c.low }, { at: Date.parse(c.at) / 1e3, value: c.high }])].filter((c) => c.at >= s && c.at <= n).flatMap((c) => c.value === null ? [] : [c.value]), p = h.length ? Math.floor(Math.min(...h) - 2) : 0, m = h.length ? Math.ceil(Math.max(...h) + 2) : 100, u = Y(r, s, n, p, m, e), f = Y(l, s, n, p, m, e), $ = Y(t.map((c) => ({ at: c.at, value: this.metric === "temperature" ? c.desired : this.metric === "water_flow" ? null : c.humidity_target ?? null })), s, n, p, m, e), x = i.filter((c) => Date.parse(c.at) / 1e3 >= s && Date.parse(c.at) / 1e3 <= n), ne = x.map((c) => ({ at: Date.parse(c.at) / 1e3, value: c.high })).concat([...x].reverse().map((c) => ({ at: Date.parse(c.at) / 1e3, value: c.low }))).map((c) => `${(c.at - s) / (n - s) * e},${180 - (c.value - p) / (m - p || 1) * 160}`).join(" "), I = [];
    for (let c = 0; c < t.length; c++) {
      const _ = t[c], A = Math.min(n, _.at + 180, t[c + 1]?.at ?? this.now);
      if (A <= s || _.at > n) continue;
      const b = I.at(-1), C = _.shower_status ?? null;
      b && b.shower === _.shower && b.status === C && _.at - b.end <= 300 ? b.end = A : I.push({ at: Math.max(s, _.at), end: A, shower: _.shower, status: C });
    }
    const O = (c) => new Date(c * 1e3).toLocaleString(this.locale, { timeZone: this.timezone, weekday: "short", hour: "2-digit", minute: "2-digit" });
    return a`<svg viewBox=${`-42 0 ${e + 80} 285`} role="img" aria-label=${this.metric} @pointermove=${(c) => {
      const _ = c.currentTarget.getBoundingClientRect(), A = s + (c.clientX - _.left) / _.width * (n - s), b = [...r, ...l].filter((C) => C.value !== null).sort((C, ke) => Math.abs(C.at - A) - Math.abs(ke.at - A))[0];
      this.hover = b ? `${O(b.at)} · ${b.value?.toFixed(1)} ${this.metric === "temperature" ? "°C" : this.metric === "water_flow" ? "L/min" : "%"}` : "";
    }}>
   ${[0, 1, 2, 3, 4].map((c) => v`<line x1="0" x2=${e} y1=${20 + c * 40} y2=${20 + c * 40} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${24 + c * 40}>${(m - (m - p) * c / 4).toFixed(0)}</text>`)}
   ${t.filter((c) => c.at >= s && c.at <= n && (c.shower || c.heating || c.presence === !1)).map((c) => v`<rect class="event" x=${(c.at - s) / (n - s) * e} y="20" width=${Math.max(1, 60 / (n - s) * e)} height="160"><title>${c.shower ? "Shower" : c.heating ? "Heating" : "Away"} · ${O(c.at)}</title></rect>`)}
   ${ne ? v`<polygon class="band" points=${ne}/>` : ""}
   ${$.map((c) => v`<polyline class="target" points=${c}/>`)}${u.map((c) => v`<polyline class="measured" points=${c}/>`)}${f.map((c) => v`<polyline class="predicted" points=${c}/>`)}
   <line class="now" x1=${(this.now - s) / (n - s) * e} x2=${(this.now - s) / (n - s) * e} y1="16" y2="185"/>
   ${(e < 500 ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((c) => v`<text class="axis" x=${c * e / 4} y="207" text-anchor=${c === 0 ? "start" : c === 4 ? "end" : "middle"}>${O(s + (n - s) * c / 4)}</text>`)}
   <text class="axis" x="-38" y="239">${this.locale.startsWith("nl") ? "Douche" : "Shower"}</text>
   ${I.map((c) => v`<rect x=${(c.at - s) / (n - s) * e} y="226" width=${Math.max(1, (c.end - c.at) / (n - s) * e)} height="16" fill=${c.shower === !0 ? "#2082ad" : c.shower === !1 ? "#88918d" : "#ce9e30"} opacity=".55"><title>${this.locale.startsWith("nl") ? "Douche-detectie" : "Shower detection"}: ${c.shower === null ? "?" : c.shower ? "on" : "off"} · ${O(c.at)}</title></rect>`)}
   <text class="axis" x="-38" y="263">${this.locale.startsWith("nl"), "Status"}</text>
   ${I.map((c) => v`<rect x=${(c.at - s) / (n - s) * e} y="250" width=${Math.max(1, (c.end - c.at) / (n - s) * e)} height="16" fill="#2082ad" opacity=${c.status ? ".15" : ".04"}><title>${c.status ?? (this.locale.startsWith("nl") ? "Onbekend" : "Unknown")} · ${O(c.at)}</title></rect>${(c.end - c.at) / (n - s) * e > 85 ? v`<text class="axis" x=${(c.at - s) / (n - s) * e + 3} y="262">${c.status ?? "?"}</text>` : ""}`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
  }
}
customElements.get("thermis-timeline") || customElements.define("thermis-timeline", xc);
class kc extends w {
  constructor() {
    super(...arguments), this.entity = "", this.value = null, this.error = "", this.busy = !1, this.nativeAttempted = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, entity: {}, value: { state: !0 }, error: { state: !0 }, busy: { state: !0 } };
  }
  static {
    this.styles = M`:host{display:block;margin:16px 0}section{border:1px solid var(--z-border,#ddd);border-radius:16px;padding:20px;max-width:460px;margin:auto}h3{margin:0 0 10px}.temperature{font-size:30px;font-weight:600;margin:12px 0}p{line-height:1.5}label{display:block}input,button{font:inherit;padding:12px;border:1px solid var(--z-border,#ccc);border-radius:8px;background:var(--z-card,#fff);color:var(--z-text,#222);max-width:100%;box-sizing:border-box}input{width:100%;margin:8px 0}button{cursor:pointer;min-height:44px}.error{color:var(--z-bad-text,#a00)}.muted{color:var(--z-muted,#666);font-size:13px}`;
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
    const e = this.hass?.states[this.entity], t = this.value, i = Number(e?.attributes.min_temp ?? 5), n = Number(e?.attributes.max_temp ?? 35);
    if (!(this.busy || !e || ["unknown", "unavailable"].includes(e.state) || !Number.isFinite(i) || !Number.isFinite(n) || !this.entity.startsWith("climate.") || t === null || !Number.isFinite(t) || t < i || t > n)) {
      this.busy = !0, this.error = "";
      try {
        await this.hass?.callWS({ type: "call_service", domain: "climate", service: "set_temperature", service_data: { entity_id: this.entity, temperature: t } });
      } catch (s) {
        this.error = String(s.message ?? s);
      } finally {
        this.busy = !1;
      }
    }
  }
  render() {
    const e = R(this.hass?.language), t = (r) => V(e, r), i = this.hass?.states[this.entity], n = !i || ["unknown", "unavailable"].includes(i.state), s = this.value ?? Number(i?.attributes.temperature ?? 20);
    return a`<section><h3>${t("direct_thermostat")}</h3><p class="muted">${t("direct_thermostat_help")}</p>${this.native ? this.native : a`<p>${String(i?.attributes.friendly_name ?? this.entity)}</p><div class="temperature">${Number.isFinite(s) ? s.toLocaleString(e) : "—"} °C</div><p>${t("actual")}: ${String(i?.attributes.current_temperature ?? "—")} °C</p><form @submit=${(r) => {
      r.preventDefault(), this.apply();
    }}><label>${t("manual_temperature")}<input type="number" step=${Number(i?.attributes.target_temp_step ?? 0.5)} min=${Number(i?.attributes.min_temp ?? 5)} max=${Number(i?.attributes.max_temp ?? 35)} .value=${String(s)} ?disabled=${n || this.busy} @input=${(r) => this.value = Number(r.target.value)}></label><button ?disabled=${n || this.busy}>${t("set_existing_thermostat")}</button></form>`}${this.error ? a`<p class="error" role="alert">${this.error}</p>` : d}</section>`;
  }
}
customElements.get("thermis-manual-thermostat") || customElements.define("thermis-manual-thermostat", kc);
const g = "thermis";
function E(o, e, t) {
  const i = URL.createObjectURL(new Blob([e], { type: t })), n = document.createElement("a");
  n.href = i, n.download = o, n.click(), setTimeout(() => URL.revokeObjectURL(i), 2e3);
}
class zc extends w {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "plan", this.entry = "", this.error = "", this.draft = {}, this.query = "", this.hours = 24, this.notice = "", this.busy = !1, this.selectedControl = "shadow", this.floorFilter = "", this.wizardStep = -1, this.settingsSection = "general", this.controlEdited = !1, this.fetching = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, narrow: { type: Boolean }, panel: { attribute: !1 }, data: { state: !0 }, view: { state: !0 }, entry: { state: !0 }, error: { state: !0 }, settingsView: { state: !0 }, draft: { state: !0 }, query: { state: !0 }, hours: { state: !0 }, notice: { state: !0 }, busy: { state: !0 }, selectedControl: { state: !0 }, floorFilter: { state: !0 }, wizardStep: { state: !0 }, impact: { state: !0 }, setupView: { state: !0 }, settingsSection: { state: !0 } };
  }
  get lang() {
    return R(this.hass?.language);
  }
  tr(e) {
    return V(this.lang, e);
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
    this.change("zones", this.zones().map((n, s) => s === e ? { ...n, [t]: i } : n));
  }
  static {
    this.styles = [Je, M`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#bd5620;--tint:#fff2e9}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.source-ok{color:var(--z-good-text);font-weight:600}.source-attention{color:var(--z-bad-text);font-weight:600}.reset-field{min-height:28px;padding:2px 6px;font-size:12px;border:0;text-decoration:underline}.owner-details>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.automatic-advice{border-left:3px solid var(--z-border);padding-left:12px;margin:18px 0}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}a{color:var(--accent)}.source-summary summary{width:auto;height:auto;border-radius:8px;text-align:left;padding:8px;line-height:1.5}.zone-fields small{display:block}select[multiple]{min-height:110px}.field>*{min-width:0;overflow-wrap:anywhere}.advanced-zone{margin-top:16px}.advanced-zone>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.schedule-row{border:1px solid var(--z-border);border-radius:8px;padding:12px;margin:12px 0}.schedule-row .actions label{display:flex;align-items:center;gap:6px}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select,.field>div,.field>ha-selector{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `, Ge];
  }
  render() {
    const e = this.data;
    return a`<header class="app-header"><div class="brand">${qe(g)}<h1>${g.toUpperCase()}</h1></div><nav class="app-tabs" aria-label="Navigation">${["plan", "control", "savings", "settings", "diagnostics"].map((t) => a`<button class=${this.view === t ? "active" : ""} aria-current=${this.view === t ? "page" : d} @click=${() => this.view = t}>${t === "control" ? this.lang === "nl" ? "Thermostaat" : "Thermostat" : this.tr(t)}</button>`)}</nav><div class="header-tools"><span class="header-status" title=${e?.armed ? this.reason(e.mode) : this.tr("shadow")}>${e?.armed ? this.reason(e.mode) : "Shadow Mode"}</span><button class="header-refresh" aria-label=${this.tr("refresh")} @click=${() => this.load()}>↻</button><details class="version-details"><summary aria-label=${this.lang === "nl" ? "Versie en updates" : "Version and updates"}>v${e?.version ?? "—"}</summary><div class="version-popover"><strong>${g.toUpperCase()}</strong><p>${this.tr("beta")}</p>${this.versionCheck()}</div></details></div></header><main>
  ${this.error ? a`<p class="error" role="alert">${this.tr("failed")}: ${this.error}</p>` : d}${this.notice ? a`<p class="banner" role="status">${this.notice}</p>` : d}
  ${e ? this.view === "plan" ? this.plan(e) : this.view === "control" ? this.control(e) : this.view === "savings" ? this.savings(e) : this.view === "settings" ? this.settings() : this.diagnostics(e) : a`<p class="empty">${this.tr("loading")}</p>`}
  <footer>${g.toUpperCase()} · ${e?.armed ? this.reason(e.mode) : this.tr("safe")} · ${e?.at ? new Date(e.at).toLocaleString(this.lang) : ""}</footer></main>`;
  }
  priceCard(e) {
    const t = this.lang === "nl", i = e.price_info;
    return a`<div class="card metric"><span class="muted">${t ? "Gastarief · all-in" : "Gas tariff · all-in"}</span><div class="value">${this.num(e.price, "€/m³")}</div><small>${t ? "Bron" : "Source"}: ${i?.source && i.source !== "manual" ? this.entityName(i.source) : t ? "Handmatig ingesteld" : "Manually configured"}</small>${e.price === null ? a`<p class="error">${this.reason(i?.reason ?? "tariff_unavailable")}</p>` : i?.valid_to ? a`<p class="muted">${t ? "Geldig tot" : "Valid until"} ${this.clock(i.valid_to)}</p>` : d}</div>`;
  }
  metric(e, t, i = "") {
    return a`<div class="card metric"><span class="muted">${e}</span><div class="value">${typeof t == "boolean" ? this.bool(t) : this.num(t, i)}</div></div>`;
  }
  journalView(e) {
    const t = e.journal;
    if (!t) return d;
    const i = t.today, n = (s, r) => this.lang === "nl" ? s : r;
    return a`<section class="card"><h2>${n("Gasdagboek en overdracht", "Gas journal and migration")}</h2><p class="muted">${n("Gemeten verbruik, conservatieve classificatie en comfort. Vaste referentie- en woningmodellen blijven voorlopig; verschillen zijn geen bewezen besparing. Definitieve historische records blijven ongewijzigd.", "Measured consumption, conservative classification and comfort. Fixed reference and dwelling models remain provisional; differences are not proven savings. Final historical records remain unchanged.")}</p><p>${n("Eigen dagboek", "Owned journal")}: ${this.bool(t.enabled)} · ${n("Export", "Export")}: ${this.bool(t.export_enabled)}${t.external_writers.length ? a` · ${n("Wacht op andere schrijvers", "Waiting for other writers")}: ${t.external_writers.map((s) => this.entityName(s)).join(", ")}` : d}</p>
 ${i ? a`<div class="grid">${this.metric(n("Gas vandaag", "Gas today"), i.verbruik_m3, "m³")}${this.metric(n("Variabele kosten", "Variable cost"), i.kosten_variabel_eur, "€")}${this.metric(n("Verwarming", "Heating"), i.verwarming_m3, "m³")}${this.metric(n("Douche", "Shower"), i.douche_m3, "m³")}${this.metric(n("Overig tapwater", "Other hot water"), i.tapwater_overig_m3, "m³")}${this.metric(n("Onbekend", "Unknown"), i.onbekend_m3, "m³")}</div><div class="zone-fields">${[["comfort_graaduren", "Comforttekort", "Comfort deficit", "K·h"], ["minuten_onder_comfort", "Onder comfort", "Below comfort", "min"], ["warmtevraag_min", "Warmtevraag", "Heat demand", "min"], ["warmtevraag_cycli", "Warmtecycli", "Heat cycles", ""], ["korte_cycli", "Korte cycli", "Short cycles", ""], ["max_cyclus_min", "Langste cyclus", "Longest cycle", "min"], ["retour_gem_verwarming", "Gemiddelde CV-retour", "Mean heating return", "°C"], ["meetdekking", "Meetdekking volledige dag", "Full-day coverage", "%"], ["referentie_m3", "Vorige vaste referentie", "Previous fixed reference", "m³"], ["gesimuleerd_m3", "Vorige woningmodelsimulatie", "Previous dwelling simulation", "m³"]].map(([s, r, l, h]) => a`<div class="stat"><span>${n(r, l)}</span><strong>${this.num(i[s], h)}</strong></div>`)}</div>` : d}
 ${t.annual ? a`<p>${n("Overgenomen jaarteller", "Imported annual counter")} ${t.annual.year}: <strong>${this.num(t.annual.gas, "m³")}</strong> · ${n("Dekking vóór de overdracht is niet opnieuw vastgesteld.", "Coverage before migration has not been re-established.")}</p>` : d}${t.tomorrow ? a`<p>${n("Weersverwachting morgen", "Tomorrow forecast")}: ${this.num(t.tomorrow.mean, "°C")} · ${n("Vaste referentie (voorlopig)", "Fixed reference (provisional)")}: ${this.num(t.tomorrow.reference_m3, "m³")}</p>` : d}<h3>${n("Dag- en maandrecords", "Daily and monthly records")}</h3><div class="table-scroll"><table><thead><tr><th>${n("Periode", "Period")}</th><th>${n("Status", "Status")}</th><th>m³</th><th>€</th><th>${n("Referentie", "Reference")}</th><th>${n("Simulatie", "Simulation")}</th><th>${n("Dekking", "Coverage")}</th><th>Export</th></tr></thead><tbody>${[...t.records, ...t.months].sort((s, r) => String(r.record_id).localeCompare(String(s.record_id))).slice(0, 100).map((s) => {
      const r = String(s.record_id), l = t.delivery[r];
      return a`<tr><td>${String(s.datum ?? s.maand ?? r)}</td><td>${String(s.status ?? "—")}</td><td>${this.num(s.verbruik_m3)}</td><td>${this.num(s.kosten_variabel_eur)}</td><td>${this.num(s.referentie_m3)}</td><td>${this.num(s.gesimuleerd_m3)}</td><td>${this.num(s.meetdekking, "%")}</td><td>${l?.status ?? "—"}${this.hass?.user?.is_admin && ["uncertain", "inflight"].includes(l?.status ?? "") ? a`<button @click=${() => {
        confirm(n("Controleer eerst in Google Sheets dat dit record al is ontvangen. Daarna wordt het lokaal als geëxporteerd gemarkeerd.", "First verify in Google Sheets that this record was received. Then it is marked exported locally.")) && this.mutate("journal_delivery", { record_id: r, choice: "already_exported" });
      }}>${n("Ontvangst bevestigd", "Receipt verified")}</button><button @click=${() => {
        confirm(n("Alleen opnieuw proberen nadat je in Google Sheets hebt vastgesteld dat dit record ontbreekt. Een verkeerde keuze kan een dubbele rij maken.", "Retry only after verifying that this record is missing in Google Sheets. An incorrect choice can create a duplicate row.")) && this.mutate("journal_delivery", { record_id: r, choice: "retry_after_verification" });
      }}>${n("Ontbreekt · opnieuw proberen", "Missing · retry")}</button>` : d}</td></tr>`;
    })}</tbody></table></div>
 ${t.migration_metadata ? a`<details><summary>${n("Overgenomen uitvoeringsstatus", "Imported execution status")}</summary>${Object.entries(t.migration_metadata).map(([s, r]) => a`<p>${this.reason(s)}: ${r ?? "—"}</p>`)}</details>` : d}<h3>${n("Advies en handbediening", "Advice and manual operation")}</h3><div class="zone-fields">${Object.entries(t.counters).map(([s, r]) => a`<div class="stat"><span>${this.reason(s)}</span><strong>${this.num(r)}</strong></div>`)}</div><p>${n("Laatste export", "Last export")}: ${t.last_success ? this.clock(t.last_success) : "—"} · ${n("Laatste fout", "Last error")}: ${t.last_error ?? "—"}</p><p>${n("Validatie", "Validation")}: ${t.validation.status}${t.validation.issues.length ? " · " + t.validation.issues.map((s) => this.reason(s)).join(", ") : ""}</p><div class="actions"><button @click=${() => E("thermis-journal.json", JSON.stringify(t, null, 2), "application/json")}>${n("Dagboek downloaden", "Download journal")}</button><button @click=${async () => {
      try {
        const s = await this.ws("read", { view: "journal_csv" });
        E("thermis-day-month-records.csv", s.csv, "text/csv");
      } catch (s) {
        this.error = String(s);
      }
    }}>CSV</button></div>
 ${this.hass?.user?.is_admin ? a`<h3>${n("Ontbrekende dag reconstrueren", "Reconstruct a missing day")}</h3><p class="muted">${n("Een reconstructie uit Recorder blijft voorlopig. Definitieve records worden nooit overschreven; ontbrekende dekking of tarieven worden niet ingevuld.", "A reconstruction from Recorder remains provisional. Final records are never overwritten; missing coverage or prices are not invented.")}</p><form class="control-row" @submit=${(s) => {
      s.preventDefault();
      const r = new FormData(s.target);
      this.mutate("journal_repair", { day: String(r.get("day")) });
    }}><label>${n("Datum", "Date")}<input type="date" name="day" required></label><button ?disabled=${this.busy}>${n("Dag reconstrueren", "Reconstruct day")}</button></form><h3>${n("Ontbrekende graaddagen aanvullen", "Fill missing degree days")}</h3><p class="muted">${n("Bestaande externe statistiek-ID’s blijven behouden. Alleen ontbrekende dagen toevoegen; geen bestaande statistieken overschrijven.", "Existing external statistic IDs are retained. Add missing days only; never overwrite existing statistics.")}</p><form class="control-row" @submit=${(s) => {
      s.preventDefault();
      const r = new FormData(s.target);
      this.mutate("journal_degree_days", { from_day: String(r.get("day")) });
    }}><label>${n("Vanaf", "From")}<input type="date" name="day" required></label><button ?disabled=${this.busy}>${n("Ontbrekende dagen aanvullen", "Fill missing days")}</button></form>` : d}</section>`;
  }
  zoneInsights(e) {
    const t = Object.values(e.samples ?? {}).filter((n) => n.sources.length), i = t.length ? Math.min(...t.map((n) => n.confidence ?? 0)) : null;
    return a`
 <div class="row"><span class="pill">${this.tr("source_confidence")}: ${this.num(i === null ? null : i * 100, "%")}</span>${e.manual_hold ? a`<span class="pill">${this.tr("manual_until")}: ${this.clock(e.manual_hold.until * 1e3)}</span>` : d}</div>
 ${e.planning?.advice_estimate ? a`<p class="muted">${this.lang === "nl" ? "Aankomst / opwarmadvies (schatting)" : "Arrival / warm-up advice (estimate)"}: ${this.num(e.planning.advice_estimate.arrival_minutes, "min")} / ${this.num(e.planning.advice_estimate.warming_minutes, "min")} · ${this.num(e.planning.advice_estimate.gas_m3, "m³")} · ${this.num(e.planning.advice_estimate.cost_eur, "€")} · ${this.reason(e.planning.advice_estimate.warming_source)}</p>` : d}
 ${e.planning?.next ? a`<p class="muted">${this.tr("next_target")}: ${this.clock(e.planning.next.at)} · ${this.num(e.planning.next.target, "°C")}${e.planning.lead_minutes !== null && e.planning.lead_minutes !== void 0 ? a` · ${this.tr("preheat_lead")}: ${this.num(e.planning.lead_minutes, "min")}` : d}</p>` : d}
 ${e.environment_model ? a`<p class="muted">${this.tr("response_model")}: ${this.reason(e.environment_model.reason)} · ${e.environment_model.samples ?? 0} ${this.tr("samples")}${e.environment_model.features?.length ? a` · ${e.environment_model.features.map((n) => this.reason(n)).join(", ")}` : d}</p>` : d}
 ${e.drying_model ? a`<p class="muted">${this.tr("drying_model")}: ${this.reason(e.drying_model.model?.reason ?? "learning")} · ${e.drying_model.completed_samples ?? 0} ${this.tr("completed_episodes")}${e.drying_model.learned_minutes !== null && e.drying_model.learned_minutes !== void 0 ? a` · ${this.tr("learned_tail")}: ${this.num(e.drying_model.learned_minutes, "min")}` : d}</p>` : d}
 ${e.forecast_validation ? a`<p class="muted">${this.tr("forecast_validation")}: ${e.forecast_validation.samples} ${this.tr("samples")} · MAE ${this.num(e.forecast_validation.mae, e.forecast_validation.unit)} · ${this.tr("band_coverage")}: ${this.num(e.forecast_validation.band_coverage === null ? null : e.forecast_validation.band_coverage * 100, "%")}</p>` : d}
 ${e.owners ? a`<p class="muted">${this.lang === "nl" ? "Regeling" : "Controller"}: ${e.owners.owners.map((n) => this.entityName(n)).join(", ") || (e.actuator ? this.lang === "nl" ? "Eigenaar nog niet bevestigd" : "Owner not confirmed" : this.lang === "nl" ? "Alleen meten" : "Observation only")}${e.actuator ? a`<br>${this.lang === "nl" ? "Automatische overname" : "Automatic handover"}: ${this.tr(e.owners.reviewed && !e.owners.blocked ? "reviewed" : "not_reviewed")}. ${e.owners.uncertain.length ? this.lang === "nl" ? "Details van onzekere verwijzingen staan in Diagnose." : "Uncertain reference details are in Diagnostics." : ""}` : d}</p>` : d}
 ${e.manual_hold && this.hass?.user?.is_admin ? a`<button ?disabled=${this.busy} @click=${() => this.mutate("resume_zone", { zone: e.id })}>${this.tr("resume_program")}</button>` : d}`;
  }
  clock(e) {
    return new Date(e).toLocaleString(this.lang, { timeZone: this.data?.timezone ?? this.settingsView?.timezone ?? "UTC" });
  }
  overview(e) {
    return a`<section class="card"><h2>${this.tr("source_overview")}</h2><div class="zone-fields">${this.visibleZones(e).map((t) => a`<div><h3>${t.name || t.id}</h3><span>${t.floor ? this.tr(t.floor) : this.tr("unassigned")}</span>${Object.entries(t.samples ?? {}).filter(([, i]) => i.sources.length).map(([i, n]) => a`<p class="muted">${this.tr(i)}: <span class=${n.valid_sources === n.sources.length ? "source-ok" : "source-attention"}>${n.valid_sources === n.sources.length ? "✓" : "⚠"} ${n.valid_sources}/${n.sources.length}${n.valid_sources === n.sources.length ? "" : this.lang === "nl" ? " · aandacht nodig" : " · attention needed"}</span> · ${this.num(n.spread, i === "temperature" ? "°C" : i === "co2" ? "ppm" : i === "voc" ? "µg/m³" : "%")} ${this.tr("spread")}</p>`)}</div>`)}</div></section>`;
  }
  practiceView(e) {
    return a`<section class="card"><h2>${this.tr("practice")}</h2><p>${this.tr("practice_help")}</p><div class="zone-fields">${["sent", "accepted", "skipped", "expired"].map((t) => {
      const i = e.practice?.[t];
      return a`<div class="stat"><span>${this.tr("practice_" + t)}</span><strong>${i?.verified ? this.clock(i.at) + (i.via ? " · " + this.reason(i.via) : "") : this.tr("not_tested")}</strong></div>`;
    })}</div><p class="muted">${this.tr("phone_delivery_meaning")}</p></section>`;
  }
  auditView(e) {
    return a`${this.practiceView(e)}<section class="card"><h2>${this.tr("action_verification")}</h2>${e.action_audit?.length ? a`<div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("desired")}</th><th>${this.tr("actual")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${[...e.action_audit].reverse().map((t) => a`<tr><td>${this.clock(t.sent_at * 1e3)}</td><td>${e.zones.find((i) => i.id === t.zone)?.name ?? t.zone}</td><td>${this.num(t.requested)}</td><td>${this.num(t.actual)}</td><td>${this.reason(t.status)}</td></tr>`)}</tbody></table></div>` : a`<p>${this.tr("no_physical_actions")}</p>`}</section>${e.shower_history?.length ? a`<section class="card"><h2>${this.tr("shower_history")}</h2>${[...e.shower_history].reverse().slice(0, 10).map((t) => a`<p>${e.zones.find((i) => i.id === t.zone)?.name ?? t.zone} · ${this.clock(t.started * 1e3)} · ${this.tr("peak")}: ${this.num(t.peak, "%")} · ${this.tr("drying_time")}: ${this.num(t.dry_minutes, "min")} · ${this.reason(t.origin)} · ${this.reason(t.reason ?? "learning")}</p>`)}</section>` : d}`;
  }
  ownershipDetails(e) {
    return a`<section class="card"><h2>${this.lang === "nl" ? "Regelverantwoordelijkheid · details" : "Controller ownership · details"}</h2><p class="muted">${this.lang === "nl" ? "Onzekere verwijzingen zijn geen bewijs dat een automatisering dit apparaat bedient. Ze blijven wel blokkeren totdat sturing expliciet is beoordeeld." : "Uncertain references are not proof that an automation controls this device. They remain blocking until ownership is explicitly reviewed."}</p>${e.zones.filter((t) => t.actuator && t.owners).map((t) => a`<details class="owner-details"><summary>${t.name} · ${t.owners?.owners.length ?? 0} ${this.lang === "nl" ? "gevonden" : "found"} · ${t.owners?.uncertain.length ?? 0} ${this.lang === "nl" ? "onzeker" : "uncertain"}</summary><p>${t.owners?.owners.map((i) => this.entityName(i)).join(", ") || "—"}</p><p>${t.owners?.uncertain.map((i) => this.entityName(i)).join(", ") || "—"}</p></details>`)}</section>`;
  }
  maintenanceView(e) {
    return a`<section class="card"><h2>${this.tr("maintenance")}</h2>${e.maintenance?.length ? e.maintenance.map((t) => a`<p class="banner">${this.reason(t.code)} · ${t.entity ? this.entityName(t.entity) : e.zones.find((i) => i.id === t.zone)?.name ?? ""}${t.minutes !== void 0 ? a` · ${this.num(t.minutes, "min")}` : d}</p>`) : a`<p class="good">${this.tr("no_maintenance")}</p>`}</section>`;
  }
  referenceView(e) {
    const t = e.reference;
    return a`<section class="card"><h2>${this.tr("reference_comparison")}</h2><p>${this.tr("reference_help")}</p><p>${this.reason(t?.reason ?? "learning")} · ${t?.qualified_days ?? 0}/${t?.required_days ?? 15} ${this.tr("qualified_days")}</p>${t?.comparison ? a`<div class="grid">${this.metric(this.tr("observed"), t.comparison.observed, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference"), t.comparison.reference, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference_difference"), t.comparison.difference, t.comparison.unit ?? "m³")}</div><p class="muted">${t.comparison.day} · ${this.tr("reference_before")}: ${t.comparison.reference_before} · ${this.tr("reference_band")}: ${this.num(t.comparison.low)}–${this.num(t.comparison.high, t.comparison.unit ?? "m³")}</p>` : d}${t?.backtest ? a`<p class="muted">${this.tr("walk_forward")}: ${t.backtest.days} ${this.tr("days")} · MAE ${this.num(t.backtest.mae, "m³")}</p>` : d}
 ${e.daily_coverage?.length ? a`<h3>${this.tr("data_coverage")}</h3><div class="table-scroll"><table><thead><tr><th>${this.tr("day")}</th><th>${this.tr("meter_coverage")}</th><th>${this.tr("weather_coverage")}</th><th>${this.tr("context_coverage")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${e.daily_coverage.map((i) => a`<tr><td>${i.day}</td><td>${this.num(i.meter_coverage * 100, "%")}</td><td>${this.num(i.weather_coverage * 100, "%")}</td><td>${this.num(i.context_coverage * 100, "%")}</td><td>${this.tr(i.complete ? "complete" : "partial")}</td></tr>`)}</tbody></table></div>` : d}
 ${e.stage_models && Object.keys(e.stage_models).length ? a`<h3>${this.tr("stage_power")}</h3>${Object.entries(e.stage_models).map(([i, n]) => a`<p>${i}% · ${this.num(n.watts, "W")} · ${this.num(n.covered_minutes, "min")} · ${this.tr(n.ready ? "ready" : "not_ready")}</p>`)}` : d}</section>`;
  }
  advancedZone(e, t) {
    const i = e.schedule ?? [];
    return a`<details class="advanced-zone"><summary>${this.tr("planning_and_ownership")}</summary><div class="zone-fields">
 <label>${this.tr("zone_calendar")}${this.entityPicker(e.calendar, ["calendar"], (n) => this.updateZone(t, "calendar", n))}</label>
 <label>${this.tr("calendar_policy")}<select @change=${(n) => this.updateZone(t, "calendar_policy", n.target.value)}>${["observe", "away", "comfort"].map((n) => a`<option value=${n} .selected=${(e.calendar_policy ?? "observe") === n}>${this.reason(n)}</option>`)}</select></label>
 <label>${this.tr("planned_return")}<input type="datetime-local" .value=${ve(String(e.planned_return ?? ""), this.settingsView?.timezone ?? "UTC")} @change=${(n) => this.updateZone(t, "planned_return", n.target.value)}></label>
 <label>${this.tr("return_target")}<input type="number" min="5" max=${32} step="0.5" .value=${String(e.return_target ?? 20)} @change=${(n) => this.updateZone(t, "return_target", Number(n.target.value))}></label>
 ${e.actuator ? a`<label>${this.tr("external_controller")}<select @change=${(n) => this.updateZone(t, "external_controller", n.target.value)}>${["unknown", "none", "node_red", "other"].map((n) => a`<option value=${n} .selected=${(e.external_controller ?? "unknown") === n}>${this.reason(n)}</option>`)}</select></label><label><input type="checkbox" .checked=${e.ownership_reviewed === !0} @change=${(n) => this.updateZone(t, "ownership_reviewed", n.target.checked)}> ${this.tr("ownership_reviewed")}</label>` : d}
 </div><p class="muted">${this.tr("calendar_help")} ${this.tr("ownership_help")}</p><h3>${this.tr("weekly_schedule")}</h3>
 ${i.map((n, s) => a`<div class="schedule-row"><div class="actions">${["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map((r, l) => a`<label><input type="checkbox" .checked=${n.days.includes(l)} @change=${(h) => this.updateZone(t, "schedule", i.map((p, m) => m === s ? { ...p, days: h.target.checked ? [...p.days, l].sort() : p.days.filter((u) => u !== l) } : p))}>${this.tr(r)}</label>`)}</div><div class="zone-fields"><label>${this.tr("from")}<input type="time" .value=${n.start} @change=${(r) => this.updateSchedule(t, s, "start", r.target.value)}></label><label>${this.tr("until")}<input type="time" .value=${n.end} @change=${(r) => this.updateSchedule(t, s, "end", r.target.value)}></label><label>${this.tr("desired")}<input type="number" min="5" max=${32} step="0.5" .value=${String(n.target)} @change=${(r) => this.updateSchedule(t, s, "target", Number(r.target.value))}></label></div><button @click=${() => this.updateZone(t, "schedule", i.filter((r, l) => l !== s))}>${this.tr("remove")}</button></div>`)}
 <button @click=${() => this.updateZone(t, "schedule", [...i, { days: [0, 1, 2, 3, 4], start: "06:30", end: "21:00", target: 20 }])}>${this.tr("add_schedule")}</button><div class="zone-fields"><label><input type="checkbox" .checked=${!!e.hvac_program_enabled} @change=${(n) => this.updateZone(t, "hvac_program_enabled", n.target.checked)}>${this.lang === "nl" ? "Oud aan/uit-programma gebruiken (optioneel)" : "Use previous on/off programme (optional)"}</label><label>${this.lang === "nl" ? "Verwarmen vanaf" : "Heat from"}<input type="time" .value=${String(e.hvac_on_time ?? "06:30")} @change=${(n) => this.updateZone(t, "hvac_on_time", n.target.value)}></label><label>${this.lang === "nl" ? "Uit vanaf" : "Off from"}<input type="time" .value=${String(e.hvac_off_time ?? "21:00")} @change=${(n) => this.updateZone(t, "hvac_off_time", n.target.value)}></label><label>${this.lang === "nl" ? "Programmatemperatuur" : "Programme temperature"}<input type="number" min="5" max="32" step="0.5" .value=${String(e.hvac_program_temperature ?? 19)} @change=${(n) => this.updateZone(t, "hvac_program_temperature", Number(n.target.value))}></label></div><p class="muted">${this.lang === "nl" ? "Dit programma was gekoppeld aan de oude thermostaat. Overname blijft uitgeschakeld tot je het bewust kiest; automatische bevoegdheid blijft afzonderlijk nodig." : "This programme belonged to the previous thermostat. It stays disabled until explicitly selected; automatic authority is still separately required."}</p></details>`;
  }
  updateSchedule(e, t, i, n) {
    const s = this.zones()[e].schedule ?? [];
    this.updateZone(e, "schedule", s.map((r, l) => l === t ? { ...r, [i]: n } : r));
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
    return a`<section class="card"><div class="row"><h2>${this.tr("setup_wizard")}</h2><button @click=${() => this.wizardStep = -1}>${this.tr("all_settings")}</button></div><div class="actions">${["wizard_sources", "wizard_zones", "wizard_owners", "wizard_check", "wizard_review"].map((e, t) => a`<button class=${this.wizardStep === t ? "primary" : ""} @click=${() => {
      this.wizardStep = t, t === 4 && this.previewSettings();
    }}>${t + 1}. ${this.tr(e)}</button>`)}</div><p>${this.tr("wizard_unsaved")}</p>
 ${this.wizardStep === 1 ? a`<h3>${this.tr("discovered_rooms")}</h3>${this.setupView?.candidates?.map((e) => a`<div class="stat"><span>${e.name} · ${e.temperature_sources.length} ${this.tr("temperature")} · ${e.humidity_sources.length} ${this.tr("humidity")}</span><button ?disabled=${this.zones().some((t) => t.id === e.id)} @click=${() => this.change("zones", [...this.zones(), { id: e.id, name: e.name, area: e.area, temperature_sources: e.temperature_sources, humidity_sources: e.humidity_sources, co2_sources: e.co2_sources, voc_sources: e.voc_sources, actuator: e.actuators.length === 1 ? e.actuators[0] : "", control_enabled: !1, external_controller: "unknown", ownership_reviewed: !1 }])}>${this.tr("add")}</button></div>`) ?? this.tr("no_candidates")}` : d}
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
    return e ? a`<section class="card"><h2>${this.tr("settings_impact")}</h2><p>${e.effects.map((t) => this.reason(t)).join(" · ")}</p>${e.changes.map((t) => a`<p><b>${this.settingsView?.fields.find((i) => i.key === t.key)?.label[this.lang] ?? t.key}</b>: ${this.settingValue(t.before)} → ${this.settingValue(t.after)}</p>`)}${e.changes.length ? d : a`<p>${this.tr("no_changes")}</p>`}</section>` : d;
  }
  visibleZones(e) {
    return e.zones.filter((t) => !this.floorFilter || t.floor === this.floorFilter);
  }
  floorChoice() {
    return a`<label class="search">${this.tr("display_floor")}<select .value=${this.floorFilter} @change=${(e) => this.floorFilter = e.target.value}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((e) => a`<option value=${e} .selected=${this.floorFilter === e}>${this.tr(e || "all_floors")}</option>`)}</select></label>`;
  }
  plan(e) {
    return a`${this.presenceInfo(e)}${this.floorChoice()}${this.overview(e)}<div class="grid">${this.metric(this.tr("outside"), e.outside, "°C")}${this.priceCard(e)}${this.metric(this.tr("presence"), e.presence)}${this.metric(this.tr("shower"), e.shower)}${e.electricity_source === "zephyr" ? this.metric(this.tr("electricity_zephyr"), e.electricity_price, "€/kWh") : d}</div>
  <div class="row"><h2>${this.tr("table")}</h2><div class="actions">${[24, 48, 72].map((t) => a`<button class=${t === this.hours ? "primary" : ""} @click=${() => this.hours = t}>${t} h</button>`)}</div></div>
  ${e.zones.length ? this.visibleZones(e).map((t) => a`<article class="card"><div class="row"><div><h2>${t.name || t.id}</h2>${t.floor ? a`<span class="muted">${this.tr(t.floor)}</span>` : d}<div class="muted">${this.num(t.temperature, "°C")} · ${this.num(t.humidity, "%")} · ${this.num(t.co2, "ppm")}</div></div><span class="pill">${this.reason(t.decision.reason)}</span></div>
   <thermis-timeline .timezone=${e.timezone ?? "UTC"} .history=${e.history} .forecast=${t.forecast} .zone=${t.id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"temperature"} .locale=${this.lang}></thermis-timeline>
   <div class="legend"><span><i class="line"></i>${this.tr("observed")}</span><span><i class="line dash"></i>${this.tr("predicted")}</span><span>${this.tr("desired")}: ${this.num(t.decision.desired, "°C")}</span></div>
   <p class="muted">${t.forecast.length ? this.tr("forecast_disclaimer") : this.tr("forecast_missing")}</p>${this.zoneInsights(t)}</article>`) : a`<p class="card empty">${this.tr("empty")}</p>`}
   ${e.tariffs.map((t) => a`<p class="muted">${this.tr("tariff_period")}: ${new Date(t.start).toLocaleString(this.lang)} → ${new Date(t.end).toLocaleString(this.lang)}</p>`)}`;
  }
  control(e) {
    return a`${this.authority(e)}${this.floorChoice()}<p class="banner">${e.armed ? this.tr("active_control_notice") : this.tr("mode_notice")} ${this.tr("manual")}</p>${this.visibleZones(e).map((t) => a`<section class="card"><div class="row"><h2>${t.name || t.id}</h2>${t.floor ? a`<span class="muted">${this.tr(t.floor)}</span>` : d}<span class="pill">${this.reason(t.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr("actual"), t.decision.actual, "°C")}${this.metric(this.tr("desired"), t.decision.desired, "°C")}</div>${t.actuator?.startsWith("climate.") ? a`<thermis-manual-thermostat .hass=${this.hass} .entity=${t.actuator}></thermis-manual-thermostat>` : d}<div class="automatic-advice"><h3>${this.lang === "nl" ? "Automatisch advies" : "Automatic advice"}</h3><p>${this.reason(t.decision.reason)}</p></div>${this.sourceSummary(t)}${this.zoneInsights(t)}${this.hass?.user?.is_admin ? a`<button ?disabled=${this.busy} @click=${() => this.mutate("test_proposal", { zone: t.id })}>${this.tr("test_notification")}</button>` : d}
  <div class="stat"><span>${this.tr("humidity")}</span><span>${this.num(t.humidity, "%")} · ${this.num(t.absolute_humidity, "g/m³")}</span></div><div class="stat"><span>${this.tr("co2")} / ${this.tr("voc")}</span><span>${this.num(t.co2, "ppm")} / ${this.num(t.voc, "µg/m³")}</span></div>
  ${t.heat_loss_w_estimated !== null && t.heat_loss_w_estimated !== void 0 ? a`<div class="stat"><span>${this.tr("heat_loss")}</span><span>${this.num(t.heat_loss_w_estimated, "W")}</span></div>` : d}
  ${t.rates ? Object.entries(t.rates).map(([i, n]) => a`<p class="muted">${this.tr("model")} · ${i}: ${this.num(n.value, "°C/h")} · ${n.samples} ${this.tr("samples")} · ${this.tr(n.ready ? "ready" : "not_ready")}</p>`) : d}
  ${this.hass?.user?.is_admin ? a`<form class="control-row" @submit=${(i) => {
      i.preventDefault();
      const n = new FormData(i.target);
      this.mutate("override", { zone: t.id, value: Number(n.get("value")), minutes: Number(n.get("minutes")) });
    }}><label>${this.tr("override")}<input name="value" type="number" step="0.5" min=${5} max=${32} .value=${String(t.decision.desired ?? 20)} required></label><label>${this.tr("minutes")}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr("apply")}</button><button type="button" @click=${() => this.mutate("clear_override", { zone: t.id })}>${this.tr("clear")}</button></form>` : d}</section>`)}${this.auditView(e)}`;
  }
  presenceInfo(e) {
    const t = e.presence_status;
    if (!t) return d;
    const i = this.lang === "nl";
    return a`<p class="muted presence-evidence">${i ? "Persoon thuis" : "Person home"}: <strong>${this.bool(t.person_home)}</strong> · ${i ? "Woning bezet" : "House occupied"}: ${this.bool(t.occupied)}${t.motion_recent ? a` · ${i ? "Recente binnenbeweging" : "Recent indoor motion"}` : d}${t.office_expected_away ? a` · ${i ? "Kantoor verwacht (geen bewijs van afwezigheid)" : "Office expected (not proof of absence)"}` : d}</p>`;
  }
  decisionLogView(e) {
    const t = e.decision_log;
    if (!t) return d;
    const i = this.lang === "nl";
    return a`<section class="card"><h2>${i ? "Beslislog en spreadsheet" : "Decision log and spreadsheet"}</h2><p>${t.enabled ? i ? "Adviezen en onderbouwing worden vastgelegd, ook in Shadow Mode." : "Advice and evidence are recorded, including in Shadow Mode." : i ? "Schakel de beslislog in via Instellingen om adviezen naar je spreadsheet te schrijven." : "Enable decision logging in Settings to write advice to your spreadsheet."}</p><p>${i ? "Bevestigd in spreadsheet" : "Confirmed in spreadsheet"}: ${t.sent} · ${i ? "Wachtrij" : "Queue"}: ${t.pending} · ${i ? "Ontvangst onzeker" : "Receipt uncertain"}: ${t.uncertain}</p>${t.last_success ? a`<p class="muted">${i ? "Laatst bevestigd" : "Last confirmed"}: ${this.clock(t.last_success)}</p>` : d}${t.last_error || t.overflow ? a`<p class="error">${t.last_error ?? ""} ${t.overflow ? `${i ? "Logregels niet opgenomen wegens volle wachtrij" : "Rows not recorded due to full queue"}: ${t.overflow}` : ""}</p>` : d}<p class="muted">${i ? "Het regeladvies, effectieve voorstel, werkelijke stand en blokkades staan apart. Het effect van een niet-uitgevoerde opdracht is niet gemeten. Bij onzekere ontvangst wordt niet blind opnieuw geschreven." : "Policy advice, effective proposal, actual operation and blockers are separate. The effect of an unexecuted command is not measured. Uncertain delivery is not blindly retried."}</p><div class="actions">${t.spreadsheet_url?.startsWith("https://docs.google.com/spreadsheets/d/") ? a`<a href=${t.spreadsheet_url} target="_blank" rel="noopener">${i ? "Open beslislog" : "Open decision log"}</a>` : d}${this.hass?.user?.is_admin ? a`<button @click=${async () => {
      try {
        const n = await this.ws("read", { view: "decision_log" });
        E(g + "-decision-evidence.json", JSON.stringify(n, null, 2), "application/json");
      } catch (n) {
        this.error = String(n);
      }
    }}>${i ? "Loggegevens downloaden" : "Download evidence"}</button>` : d}</div></section>`;
  }
  savings(e) {
    return a`${this.decisionLogView(e)}${this.journalView(e)}<div class="grid">${this.metric(this.tr("consumption"), e.totals.amount_observed_today, "m³")}${this.metric(this.tr("cost"), e.totals.cost_observed_today, "€")}</div>${this.referenceView(e)}<section class="card"><p>${this.tr("coverage")}</p><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "csv" });
        E(g + "-intervals.csv", t.csv, "text/csv");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("csv")}</button></section>`;
  }
  entityPicker(e, t, i, n = !1, s) {
    return a`<ha-selector .hass=${this.hass} .selector=${{ entity: { domain: t, ...s ? { device_class: s } : {}, multiple: n } }} .value=${e ?? (n ? [] : "")} @value-changed=${(r) => {
      r.stopPropagation(), i(r.detail.value ?? (n ? [] : ""));
    }}></ha-selector>`;
  }
  field(e) {
    const t = this.draft[e.key], i = e.label[this.lang], n = e.kind === "sheet_entry" ? a`<ha-selector aria-label=${i} .hass=${this.hass} .selector=${{ config_entry: { integration: "google_sheets" } }} .value=${String(t ?? "")} @value-changed=${(l) => this.change(e.key, l.detail.value ?? "")}></ha-selector>` : e.kind === "weekdays" ? a`<div class="weekday-choices">${(e.options ?? []).map((l) => a`<label><input type="checkbox" .checked=${(t ?? []).includes(l)} @change=${(h) => this.change(e.key, h.target.checked ? [...t ?? [], l] : (t ?? []).filter((p) => p !== l))}>${this.tr(l)}</label>`)}</div>` : e.kind === "integration" ? a`<ha-selector .hass=${this.hass} .selector=${{ config_entry: { integration: "google_sheets" } }} .value=${t ?? ""} @value-changed=${(l) => this.change(e.key, l.detail.value ?? "")}></ha-selector>` : e.kind === "entities" ? this.entityPicker(t, e.domains ?? [], (l) => this.change(e.key, l), !0) : e.kind === "entity" ? this.entityPicker(t, e.domains ?? [], (l) => this.change(e.key, l)) : e.key === "notification_service" ? a`<select aria-label=${i} .value=${String(t ?? "")} @change=${(l) => this.change(e.key, l.target.value)}><option value="" .selected=${!t}>${this.tr("panel_only")}</option>${this.settingsView?.notification_services?.map((l) => a`<option value=${l} .selected=${t === l}>${l.replace("notify.mobile_app_", "")}</option>`)}</select>` : e.kind === "boolean" ? a`<input type="checkbox" aria-label=${i} .checked=${!!t} @change=${(l) => this.change(e.key, l.target.checked)}>` : e.kind === "select" ? a`<select aria-label=${i} .value=${String(t ?? "")} @change=${(l) => this.change(e.key, l.target.value)}>${e.options?.map((l) => a`<option value=${l} .selected=${t === l}>${this.reason(l)}</option>`)}</select>` : a`<div><input aria-label=${i} type=${e.kind === "time" ? "time" : e.kind === "datetime" ? "datetime-local" : e.kind === "number" ? "number" : "text"} step=${e.kind === "number" ? "any" : d} min=${e.minimum ?? d} max=${e.maximum ?? d} .value=${e.kind === "datetime" ? ve(String(t ?? ""), this.settingsView?.timezone ?? this.data?.timezone ?? "UTC") : String(t ?? "")} @change=${(l) => {
      const h = l.target.value;
      this.change(e.key, e.kind === "number" ? yc(h, this.lang) : h);
    }}>${e.kind === "datetime" ? a`<small class="muted">${this.settingsView?.timezone ?? this.data?.timezone ?? "UTC"} · ${this.tr("date_example")}</small>` : d}</div>`, s = JSON.stringify(t) !== JSON.stringify(e.default), r = typeof e.default == "boolean" ? this.lang === "nl" ? e.default ? "aan" : "uit" : e.default ? "on" : "off" : Array.isArray(e.default) ? e.default.length ? JSON.stringify(e.default) : "—" : String(e.default ?? "—");
    return a`<div class="field"><div class="field-copy"><div class="field-title"><label>${i}</label><details class="field-info"><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("recommended")}: ${r} ${e.unit ?? ""}${e.minimum !== void 0 ? a`<br>${this.tr("allowed")}: ${e.minimum}–${e.maximum} ${e.unit ?? ""}` : d}</p></details></div><p class="field-help">${e.help[this.lang]}</p><small class="field-default">${s ? this.lang === "nl" ? "Eigen waarde" : "Own value" : this.lang === "nl" ? "Standaardwaarde" : "Default value"}${s ? a` · <button type="button" class="reset-field" @click=${() => this.change(e.key, structuredClone(e.default))}>${this.lang === "nl" ? "terug naar de standaard" : "back to default"} (${r})</button>` : d}</small></div><div class="field-control"><div>${n}</div>${e.unit ? a`<span class="field-unit">${e.unit}</span>` : d}</div></div>`;
  }
  zoneEditor(e, t) {
    return a`<div class="zone-editor"><div class="row"><h3>${String(e.name || e.id)}</h3><button @click=${() => this.change("zones", this.zones().filter((i, n) => n !== t).map((i) => ({ ...i, control_zones: (i.control_zones ?? []).filter((n) => n !== e.id) })))}>${this.tr("remove")}</button></div><div class="zone-fields">
  <label>${this.tr("name")}<input .value=${String(e.name ?? "")} @change=${(i) => this.updateZone(t, "name", i.target.value)}></label>
  <label>${this.tr("floor")}<select .value=${String(e.floor ?? "")} @change=${(i) => this.updateZone(t, "floor", i.target.value)}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((i) => a`<option value=${i} .selected=${(e.floor ?? "") === i}>${this.tr(i || "unassigned")}</option>`)}</select></label>
  <label><input type="checkbox" .checked=${e.control_enabled !== !1} @change=${(i) => this.updateZone(t, "control_enabled", i.target.checked)}> ${this.tr("control_enabled")}</label>
  ${["temperature", "humidity", "co2", "voc"].map((i) => a`<label>${this.tr(i)}${this.entityPicker(e[i + "_sources"] ?? (e[i] ? [e[i]] : []), ["sensor"], (n) => {
      this.updateZone(t, i + "_sources", n), this.updateZone(t, i, "");
    }, !0, i === "voc" ? void 0 : i === "co2" ? "carbon_dioxide" : i)}</label>`)}
  <label>${this.tr("aggregation")}<select .value=${String(e.aggregation ?? "mean")} @change=${(i) => this.updateZone(t, "aggregation", i.target.value)}>${["mean", "median"].map((i) => a`<option value=${i} .selected=${(e.aggregation ?? "mean") === i}>${this.tr(i)}</option>`)}</select></label>
  <label>${this.tr("minimum_sources")}<input type="number" min="1" max="20" .value=${String(e.minimum_sources ?? 1)} @change=${(i) => this.updateZone(t, "minimum_sources", Number(i.target.value))}></label>
  <label>${this.tr("actuator")}${this.entityPicker(e.actuator, ["climate"], (i) => this.updateZone(t, "actuator", i))}</label>
  <label>${this.tr("window")}${this.entityPicker(e.window, ["binary_sensor", "input_boolean"], (i) => this.updateZone(t, "window", i))}</label>
  ${d}
  ${d}
  </div><details><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("source_age_help")}</p><div class="zone-fields">${[...new Set(["temperature", "humidity", "co2", "voc"].flatMap((i) => e[i + "_sources"] ?? (e[i] ? [e[i]] : [])))].map((i) => a`<label>${this.entityName(i)}<small class="muted">${i}</small><input type="number" min="60" max="86400" .value=${String(e.source_max_age?.[i] ?? this.draft.stale_seconds ?? 900)} @change=${(n) => this.updateZone(t, "source_max_age", { ...e.source_max_age ?? {}, [i]: Number(n.target.value) })}></label>`)}</div></details>${this.advancedZone(e, t)}</div>`;
  }
  entityName(e) {
    return String(this.hass?.states[e]?.attributes.friendly_name ?? e);
  }
  versionCheck() {
    const e = this.hass?.states["update." + g], t = e?.attributes;
    return a`<p class="muted">${this.tr("installed")}: ${this.data?.version ?? "—"} · ${t ? a`${this.tr("latest")}: ${String(t.latest_version ?? "—")} · ${this.tr(e?.state === "on" ? "update_available" : "up_to_date")}` : this.tr("version_unavailable")} <a href="/config/marketplace">Marketplace</a>${typeof t?.release_url == "string" && t.release_url.startsWith("https://github.com/remb0/") ? a` · <a href=${t.release_url} target="_blank" rel="noopener">${this.tr("release_notes")}</a>` : d}</p>`;
  }
  authority(e) {
    return a`<section class="card"><h2>${this.tr("armed")}</h2><p class="muted">${this.tr("authority_help")}</p>${this.hass?.user?.is_admin ? a`<div class="control-row"><label>${this.tr("armed")}<select .value=${this.selectedControl} @change=${(t) => {
      this.selectedControl = t.target.value, this.controlEdited = !0;
    }}>${["shadow", "without_notifications", "with_notifications"].map((t) => a`<option value=${t} .selected=${this.selectedControl === t}>${this.tr("authority_" + t)}</option>`)}</select></label><button ?disabled=${this.busy} @click=${() => this.mutate("control", { control: this.selectedControl })}>${this.tr("apply")}</button></div>` : d}<p>${this.tr("active_authority")}: ${this.tr("authority_" + (e.control ?? "shadow"))}</p></section>
  ${(e.proposals ?? []).map((t) => a`<section class="card"><h3>${t.simulation ? this.tr("simulation") : this.tr("proposal")} · ${t.name}</h3><p>${this.num(t.value, "°C")} ${t.hvac_mode ?? ""} · ${this.tr("expires")}: ${new Date(t.expires * 1e3).toLocaleString(this.lang)}</p>${this.hass?.user?.is_admin ? a`<div class="actions"><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "accept" })}>${this.tr(t.simulation ? "simulate" : "execute")}</button><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "skip" })}>${this.tr("skip")}</button></div>` : d}</section>`)}`;
  }
  sourceSummary(e) {
    return a`${Object.entries(e.samples ?? {}).filter(([, t]) => t.sources.length).map(([t, i]) => a`<details class="source-summary"><summary>${this.tr(t)} · <span class=${i.valid_sources === i.sources.length ? "source-ok" : "source-attention"}>${i.valid_sources === i.sources.length ? "✓" : "⚠"} ${i.valid_sources}/${i.sources.length}${i.valid_sources === i.sources.length ? "" : this.lang === "nl" ? " · aandacht nodig" : " · attention needed"}</span> · ${this.tr("minimum_sources")}: ${i.required_sources} · ${this.tr("source_confidence")}: ${this.num((i.confidence ?? 0) * 100, "%")} · ${this.tr("spread")}: ${this.num(i.spread)}</summary>${i.sources.map((n) => a`<p>${n.name}: ${this.num(n.value)} · ${this.tr(n.included ? "included" : "excluded")} · ${this.tr("sample_age")}: ${this.num(n.age_seconds === null ? null : n.age_seconds / 60, "min")} / ${this.num(n.maximum_age_seconds / 60, "min")} · ${n.flags?.map((s) => this.reason(s)).join(", ") ?? ""}</p>`)}</details>`)}`;
  }
  settingGroup(e) {
    return e.key.startsWith("vacation") || e.key === "home_zone" ? "vacation" : e.group;
  }
  groupDescription(e) {
    return { presence: ["persoon, beweging en kantoor", "person, motion and office"], decision_log: ["adviezen, onderbouwing en export", "advice, evidence and export"], general: ["modus, meldingen, pauze", "mode, notifications, pause"], sources: ["sensoren, weer en aanwezigheid", "sensors, weather and presence"], tariffs: ["leverancier, prijzen en kosten", "supplier, prices and costs"], comfort: ["temperaturen en tijdvakken", "temperatures and schedules"], ventilation: ["standen, capaciteit en grenzen", "stages, capacity and limits"], drying: ["vocht, douche en nadrogen", "humidity, shower and drying"], air_quality: ["CO₂ en luchtkwaliteit", "CO₂ and air quality"], shower: ["beweging, water en maximale duur", "motion, water and maximum duration"], vacation: ["niemand thuis, begin en einde", "nobody home, start and end"], zones: ["ruimtes, verdiepingen en apparaten", "rooms, floors and devices"], model: ["leren, kwaliteit en referentie", "learning, quality and reference"], safety: ["bevoegdheid en grenzen", "authority and limits"], journal: ["dagrecords, export en herstel", "day records, export and recovery"], previous_model: ["oude modellen en aannames", "previous models and assumptions"], arrival: ["thuiskomst en opwarmen", "arrival and warming"], physics: ["woning en luchtstromen", "house and airflow"], airflow: ["ventilatie en luchtstromen", "ventilation and airflow"], advanced: ["overige instellingen", "other settings"] }[e]?.[this.lang === "nl" ? 0 : 1] ?? "";
  }
  groupLabel(e) {
    return e === "vacation" ? this.tr("vacation") : e === "zones" ? this.lang === "nl" ? "Ruimtes en apparaten" : "Rooms and devices" : this.tr("groups." + e);
  }
  settings() {
    const e = this.settingsView;
    if (!e) return a`<p>${this.tr("loading")}</p>`;
    const t = ["general", "presence", "sources", "tariffs", "comfort", "ventilation", "shower", "vacation", "zones", "drying", "air_quality", "model", "journal", "decision_log", "previous_model", "arrival", "physics", "airflow", "safety", "advanced"], i = [...new Set(e.fields.filter((r) => r.kind !== "zones").map((r) => this.settingGroup(r))), "zones"].sort((r, l) => (t.includes(r) ? t.indexOf(r) : 99) - (t.includes(l) ? t.indexOf(l) : 99)), n = i.includes(this.settingsSection) ? this.settingsSection : i[0], s = !!this.query.trim();
    return a`<div class="settings-top"><div><h2>${this.tr("settings")}</h2><p class="muted">${this.lang === "nl" ? "Wijzigingen worden bewaard met Instellingen opslaan." : "Changes persist when you Save settings."}</p></div><input class="search" type="search" aria-label=${this.tr("search")} placeholder=${this.tr("search")} .value=${this.query} @input=${(r) => this.query = r.target.value}></div><div class="settings-layout"><nav class="settings-nav" aria-label=${this.lang === "nl" ? "Instellingencategorieën" : "Settings categories"}>${i.map((r) => a`<button class=${!s && n === r ? "active" : ""} aria-current=${!s && n === r ? "page" : d} @click=${() => {
      this.settingsSection = r, this.query = "", this.wizardStep = -1;
    }}><strong>${this.groupLabel(r)}</strong><small>${this.groupDescription(r)}</small></button>`)}</nav><div class="settings-content"><div class="settings-tools">${this.wizardStep >= 0 ? this.wizard() : a`<button @click=${() => this.startWizard()}>${this.tr("setup_wizard")}</button>`}</div>${this.impactView()}
  ${(this.wizardStep < 0 || this.wizardStep === 0 ? i : []).filter((r) => r !== "zones" && (s || r === n)).map((r) => {
      const l = e.fields.filter((h) => h.kind !== "zones" && this.settingGroup(h) === r && (!s || (h.label[this.lang] + " " + h.help[this.lang]).toLowerCase().includes(this.query.toLowerCase())));
      return l.length ? a`<section class="card"><h2>${this.groupLabel(r)}</h2>${l.map((h) => this.field(h))}</section>` : d;
    })}
  ${this.wizardStep < 0 && (n === "zones" || s) || [1, 2].includes(this.wizardStep) ? a`<section class="card"><h2>${this.tr("zone")}</h2>${this.zones().map((r, l) => this.zoneEditor(r, l))}<button @click=${() => this.change("zones", [...this.zones(), { id: "zone_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12), name: this.tr("default_name") }])}>+ ${this.tr("add")}</button></section>` : d}
  <div class="settings-actions"><button @click=${() => this.previewSettings()}>${this.tr("preview_changes")}</button><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("settings", this.draft)}>${this.tr("save")}</button><button @click=${() => E(g + "-config.json", JSON.stringify({ domain: g, version: 1, settings: this.draft }, null, 2), "application/json")}>${this.tr("export")}</button><label><button @click=${() => this.renderRoot.querySelector("#import")?.click()}>${this.tr("import_config")}</button><input id="import" type="file" accept="application/json" hidden @change=${async (r) => {
      try {
        const l = r.target.files?.[0];
        if (!l) return;
        if (l.size > 5e5) throw Error("Configuration too large");
        await this.mutate("import", JSON.parse(await l.text()));
      } catch (l) {
        this.error = String(l);
      }
    }}></label><button @click=${() => {
      confirm(this.tr("confirm_reset")) && this.mutate("reset");
    }}>${this.tr("reset")}</button></div></div></div>`;
  }
  diagnostics(e) {
    return a`<thermis-context-sources .hass=${this.hass} .entities=${e.context_sources ?? []} .cvEntities=${e.cv_comparison_sources ?? []}></thermis-context-sources>${this.maintenanceView(e)}${this.ownershipDetails(e)}${this.practiceView(e)}<section class="card"><h2>${this.tr("diagnostics")}</h2><div class="stat"><span>${this.tr("mode")}</span><strong>${this.reason(e.mode)}</strong></div><div class="stat"><span>${this.tr("armed")}</span><strong>${this.tr("authority_" + (e.control ?? "shadow"))}</strong></div><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "diagnostics" });
        E(g + "-diagnostics.json", JSON.stringify(t, null, 2), "application/json");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("diagnostic_export")}</button></section>
  <section class="card"><h2>${this.tr("issues")}</h2>${e.issues.length ? e.issues.map((t) => a`<p class="banner">${this.tr(t.role ?? "source")} · ${t.entity ? this.entityName(t.entity) : t.zone ?? ""}<br><span class="muted">${this.reason(t.code)}${t.age_seconds !== void 0 ? a` · ${this.tr("sample_age")}: ${this.num(t.age_seconds / 60, "min")} / ${this.num((t.maximum_age_seconds ?? 0) / 60, "min")}` : d}${t.required_sources !== void 0 ? a` · ${t.valid_sources}/${t.required_sources}` : d}</span></p>`) : a`<p class="good">${this.tr("no_issues")}</p>`}</section><section class="card"><h2>${this.tr("events")}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("reason")}</th></tr></thead><tbody>${[...e.events].reverse().map((t) => a`<tr><td>${new Date(t.at).toLocaleString(this.lang)}</td><td>${t.zone ?? "—"}</td><td>${t.code} · ${this.reason(t.reason ?? null)}</td></tr>`)}</tbody></table>${e.events.length ? d : a`<p class="muted">${this.tr("no_events")}</p>`}</div></section>`;
  }
}
function Sc() {
  const o = g + "-fonts";
  if (document.getElementById(o)) return;
  const e = document.createElement("style");
  e.id = o, e.textContent = [["Inter", 400, "inter-latin-400-normal.woff2"], ["Inter", 600, "inter-latin-600-normal.woff2"], ["Inter", 700, "inter-latin-700-normal.woff2"], ["Space Grotesk", 700, "space-grotesk-latin-700-normal.woff2"]].map(([t, i, n]) => `@font-face{font-family:'${t}';font-weight:${i};font-display:swap;src:url('/${g}_static/fonts/${n}') format('woff2')}`).join(""), document.head.append(e);
}
Sc();
customElements.get(g + "-panel") || customElements.define(g + "-panel", zc);
class Ac extends w {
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
    return a`<ha-card header=${g.toUpperCase()}><div style="padding:16px"><p>${V(R(this.hass?.language), this.data?.armed ? "reasons." + this.data.mode : "shadow")}</p>${this.error ? a`<p>${this.error}</p>` : d}${e.map((t) => a`<p><b>${t.name || t.id}</b> · ${t.temperature ?? "—"} °C · ${t.humidity ?? "—"} %<br>${V(R(this.hass?.language), "desired")}: ${t.decision.desired ?? "—"} · ${V(R(this.hass?.language), "reasons." + t.decision.reason)}</p>`)}</div></ha-card>`;
  }
}
customElements.get(g + "-card") || customElements.define(g + "-card", Ac);
const q = window;
q.customCards = q.customCards ?? [];
q.customCards.some((o) => o.type === g + "-card") || q.customCards.push({ type: g + "-card", name: g.toUpperCase(), description: "Qualified observations and shadow proposals" });
export {
  zc as Panel
};
