const W = globalThis, X = W.ShadowRoot && (W.ShadyCSS === void 0 || W.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Q = /* @__PURE__ */ Symbol(), ne = /* @__PURE__ */ new WeakMap();
let _e = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== Q) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (X && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = ne.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && ne.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ze = (r) => new _e(typeof r == "string" ? r : r + "", void 0, Q), L = (r, ...e) => {
  const t = r.length === 1 ? r[0] : e.reduce((s, i, n) => s + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + r[n + 1], r[0]);
  return new _e(t, r, Q);
}, Se = (r, e) => {
  if (X) r.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), i = W.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = t.cssText, r.appendChild(s);
  }
}, oe = X ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return ze(t);
})(r) : r;
const { is: Ae, defineProperty: Ee, getOwnPropertyDescriptor: Ce, getOwnPropertyNames: Ne, getOwnPropertySymbols: Me, getPrototypeOf: Pe } = Object, q = globalThis, re = q.trustedTypes, je = re ? re.emptyScript : "", De = q.reactiveElementPolyfillSupport, D = (r, e) => r, K = { toAttribute(r, e) {
  switch (e) {
    case Boolean:
      r = r ? je : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, e) {
  let t = r;
  switch (e) {
    case Boolean:
      t = r !== null;
      break;
    case Number:
      t = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(r);
      } catch {
        t = null;
      }
  }
  return t;
} }, fe = (r, e) => !Ae(r, e), ae = { attribute: !0, type: String, converter: K, reflect: !1, useDefault: !1, hasChanged: fe };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), q.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let C = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ae) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(e, s, t);
      i !== void 0 && Ee(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: i, set: n } = Ce(this.prototype, e) ?? { get() {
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
    if (this.hasOwnProperty(D("elementProperties"))) return;
    const e = Pe(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(D("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(D("properties"))) {
      const t = this.properties, s = [...Ne(t), ...Me(t)];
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
      for (const i of s) t.unshift(oe(i));
    } else e !== void 0 && t.push(oe(e));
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
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    const s = this.constructor.elementProperties.get(e), i = this.constructor._$Eu(e, s);
    if (i !== void 0 && s.reflect === !0) {
      const n = (s.converter?.toAttribute !== void 0 ? s.converter : K).toAttribute(t, s.type);
      this._$Em = e, n == null ? this.removeAttribute(i) : this.setAttribute(i, n), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const s = this.constructor, i = s._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const n = s.getPropertyOptions(i), a = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : K;
      this._$Em = i;
      const u = a.fromAttribute(t, n.type);
      this[i] = u ?? this._$Ej?.get(i) ?? u, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, i = !1, n) {
    if (e !== void 0) {
      const a = this.constructor;
      if (i === !1 && (n = this[e]), s ??= a.getPropertyOptions(e), !((s.hasChanged ?? fe)(n, t) || s.useDefault && s.reflect && n === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, s)))) return;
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
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[D("elementProperties")] = /* @__PURE__ */ new Map(), C[D("finalized")] = /* @__PURE__ */ new Map(), De?.({ ReactiveElement: C }), (q.reactiveElementVersions ??= []).push("2.1.2");
const ee = globalThis, ce = (r) => r, B = ee.trustedTypes, le = B ? B.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, ve = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, be = "?" + y, Te = `<${be}>`, S = document, R = () => S.createComment(""), V = (r) => r === null || typeof r != "object" && typeof r != "function", te = Array.isArray, Oe = (r) => te(r) || typeof r?.[Symbol.iterator] == "function", G = `[ 	
\f\r]`, j = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, de = /-->/g, he = />/g, k = RegExp(`>|${G}(?:([^\\s"'>=/]+)(${G}*=${G}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ue = /'/g, pe = /"/g, ye = /^(?:script|style|textarea|title)$/i, we = (r) => (e, ...t) => ({ _$litType$: r, strings: e, values: t }), o = we(1), v = we(2), N = /* @__PURE__ */ Symbol.for("lit-noChange"), l = /* @__PURE__ */ Symbol.for("lit-nothing"), me = /* @__PURE__ */ new WeakMap(), z = S.createTreeWalker(S, 129);
function xe(r, e) {
  if (!te(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return le !== void 0 ? le.createHTML(e) : e;
}
const Re = (r, e) => {
  const t = r.length - 1, s = [];
  let i, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = j;
  for (let u = 0; u < t; u++) {
    const d = r[u];
    let h, m, p = -1, $ = 0;
    for (; $ < d.length && (a.lastIndex = $, m = a.exec(d), m !== null); ) $ = a.lastIndex, a === j ? m[1] === "!--" ? a = de : m[1] !== void 0 ? a = he : m[2] !== void 0 ? (ye.test(m[2]) && (i = RegExp("</" + m[2], "g")), a = k) : m[3] !== void 0 && (a = k) : a === k ? m[0] === ">" ? (a = i ?? j, p = -1) : m[1] === void 0 ? p = -2 : (p = a.lastIndex - m[2].length, h = m[1], a = m[3] === void 0 ? k : m[3] === '"' ? pe : ue) : a === pe || a === ue ? a = k : a === de || a === he ? a = j : (a = k, i = void 0);
    const _ = a === k && r[u + 1].startsWith("/>") ? " " : "";
    n += a === j ? d + Te : p >= 0 ? (s.push(h), d.slice(0, p) + ve + d.slice(p) + y + _) : d + y + (p === -2 ? u : _);
  }
  return [xe(r, n + (r[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class U {
  constructor({ strings: e, _$litType$: t }, s) {
    let i;
    this.parts = [];
    let n = 0, a = 0;
    const u = e.length - 1, d = this.parts, [h, m] = Re(e, t);
    if (this.el = U.createElement(h, s), z.currentNode = this.el.content, t === 2 || t === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (i = z.nextNode()) !== null && d.length < u; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const p of i.getAttributeNames()) if (p.endsWith(ve)) {
          const $ = m[a++], _ = i.getAttribute(p).split(y), x = /([.?@])?(.*)/.exec($);
          d.push({ type: 1, index: n, name: x[2], strings: _, ctor: x[1] === "." ? Ue : x[1] === "?" ? He : x[1] === "@" ? Ie : F }), i.removeAttribute(p);
        } else p.startsWith(y) && (d.push({ type: 6, index: n }), i.removeAttribute(p));
        if (ye.test(i.tagName)) {
          const p = i.textContent.split(y), $ = p.length - 1;
          if ($ > 0) {
            i.textContent = B ? B.emptyScript : "";
            for (let _ = 0; _ < $; _++) i.append(p[_], R()), z.nextNode(), d.push({ type: 2, index: ++n });
            i.append(p[$], R());
          }
        }
      } else if (i.nodeType === 8) if (i.data === be) d.push({ type: 2, index: n });
      else {
        let p = -1;
        for (; (p = i.data.indexOf(y, p + 1)) !== -1; ) d.push({ type: 7, index: n }), p += y.length - 1;
      }
      n++;
    }
  }
  static createElement(e, t) {
    const s = S.createElement("template");
    return s.innerHTML = e, s;
  }
}
function M(r, e, t = r, s) {
  if (e === N) return e;
  let i = s !== void 0 ? t._$Co?.[s] : t._$Cl;
  const n = V(e) ? void 0 : e._$litDirective$;
  return i?.constructor !== n && (i?._$AO?.(!1), n === void 0 ? i = void 0 : (i = new n(r), i._$AT(r, t, s)), s !== void 0 ? (t._$Co ??= [])[s] = i : t._$Cl = i), i !== void 0 && (e = M(r, i._$AS(r, e.values), i, s)), e;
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
    const { el: { content: t }, parts: s } = this._$AD, i = (e?.creationScope ?? S).importNode(t, !0);
    z.currentNode = i;
    let n = z.nextNode(), a = 0, u = 0, d = s[0];
    for (; d !== void 0; ) {
      if (a === d.index) {
        let h;
        d.type === 2 ? h = new H(n, n.nextSibling, this, e) : d.type === 1 ? h = new d.ctor(n, d.name, d.strings, this, e) : d.type === 6 && (h = new We(n, this, e)), this._$AV.push(h), d = s[++u];
      }
      a !== d?.index && (n = z.nextNode(), a++);
    }
    return z.currentNode = S, i;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class H {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, s, i) {
    this.type = 2, this._$AH = l, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = i, this._$Cv = i?.isConnected ?? !0;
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
    e = M(this, e, t), V(e) ? e === l || e == null || e === "" ? (this._$AH !== l && this._$AR(), this._$AH = l) : e !== this._$AH && e !== N && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Oe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== l && V(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: s } = e, i = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = U.createElement(xe(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === i) this._$AH.p(t);
    else {
      const n = new Ve(i, this), a = n.u(this.options);
      n.p(t), this.T(a), this._$AH = n;
    }
  }
  _$AC(e) {
    let t = me.get(e.strings);
    return t === void 0 && me.set(e.strings, t = new U(e)), t;
  }
  k(e) {
    te(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, i = 0;
    for (const n of e) i === t.length ? t.push(s = new H(this.O(R()), this.O(R()), this, this.options)) : s = t[i], s._$AI(n), i++;
    i < t.length && (this._$AR(s && s._$AB.nextSibling, i), t.length = i);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const s = ce(e).nextSibling;
      ce(e).remove(), e = s;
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
  constructor(e, t, s, i, n) {
    this.type = 1, this._$AH = l, this._$AN = void 0, this.element = e, this.name = t, this._$AM = i, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = l;
  }
  _$AI(e, t = this, s, i) {
    const n = this.strings;
    let a = !1;
    if (n === void 0) e = M(this, e, t, 0), a = !V(e) || e !== this._$AH && e !== N, a && (this._$AH = e);
    else {
      const u = e;
      let d, h;
      for (e = n[0], d = 0; d < n.length - 1; d++) h = M(this, u[s + d], t, d), h === N && (h = this._$AH[d]), a ||= !V(h) || h !== this._$AH[d], h === l ? e = l : e !== l && (e += (h ?? "") + n[d + 1]), this._$AH[d] = h;
    }
    a && !i && this.j(e);
  }
  j(e) {
    e === l ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ue extends F {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === l ? void 0 : e;
  }
}
class He extends F {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== l);
  }
}
class Ie extends F {
  constructor(e, t, s, i, n) {
    super(e, t, s, i, n), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = M(this, e, t, 0) ?? l) === N) return;
    const s = this._$AH, i = e === l && s !== l || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, n = e !== l && (s === l || i);
    i && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class We {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    M(this, e);
  }
}
const Be = ee.litHtmlPolyfillSupport;
Be?.(U, H), (ee.litHtmlVersions ??= []).push("3.3.3");
const Ze = (r, e, t) => {
  const s = t?.renderBefore ?? e;
  let i = s._$litPart$;
  if (i === void 0) {
    const n = t?.renderBefore ?? null;
    s._$litPart$ = i = new H(e.insertBefore(R(), n), n, void 0, t ?? {});
  }
  return i._$AI(r), i;
};
const se = globalThis;
class w extends C {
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
w._$litElement$ = !0, w.finalized = !0, se.litElementHydrateSupport?.({ LitElement: w });
const Le = se.litElementPolyfillSupport;
Le?.({ LitElement: w });
(se.litElementVersions ??= []).push("4.2.2");
const qe = L`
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
`, Fe = "Plan", Ge = "Control", Ye = "Savings", Je = "Settings", Ke = "Diagnostics", Xe = "Shadow Mode · automatic control off", Qe = "Refresh", et = "Connecting to Home Assistant…", tt = "Connection failed. Retry or check Diagnostics.", st = "No zones configured. Add sources and zones in Settings.", it = "Measured history", nt = "Prediction", ot = "No qualified prediction yet. Requires weather coverage and enough valid learning samples.", rt = "Outside", at = "Current tariff", ct = "Presence", lt = "Shower", dt = "Vacation", ht = "Unknown", ut = "Yes", pt = "No", mt = "Temperature", gt = "Humidity", $t = "CO₂", _t = "VOC", ft = "Proposed target", vt = "Actual target", bt = "Reason", yt = "Blocked by", wt = "Temporary proposal", xt = "Duration (minutes)", kt = "Apply", zt = "Clear override", St = "Save settings", At = "Search settings", Et = "Import configuration", Ct = "Restore defaults", Nt = "Zone", Mt = "Add zone", Pt = "Remove", jt = "Name", Dt = "Actuator", Tt = "Open window", Ot = "Select stages (low to high, comma separated)", Rt = "Number device minimum", Vt = "Number device maximum", Ut = "Area", Ht = "Device", It = "Duration", Wt = "Observed intervals only; this is not a complete day total.", Bt = "Savings are not established yet. Reference model and uncertainty need calibration; no financial claim is made.", Zt = "Observed consumption today", Lt = "Known cost of observed intervals", qt = "Reference method", Ft = "Download CSV", Gt = "Anonymous diagnostics", Yt = "Mode", Jt = "Physical authority", Kt = "Source checks", Xt = "Decision and action log", Qt = "Automatic control off", es = "No configured-source issues detected.", ts = "No action requests recorded.", ss = "Now", is = "Source", ns = "Information", os = "Unit", rs = "Initial value", as = "Allowed range", cs = "Configuration imported in Shadow Mode.", ls = "Settings saved. Physical authority remains disabled.", ds = "Request failed", hs = "Restore defaults? Source selections and zones will be cleared. History remains stored.", us = "No loaded integration entry. Add the integration under Devices & services.", ps = "Future", ms = "Past", gs = "Estimated sensible heat loss", $s = "Outdoor air is drier", _s = "Thermal learning", fs = "samples", vs = "Ready", bs = "Not ready", ys = "Observations and proposals", ws = "Beta · observe and validate", xs = "Tariff validity", ks = "Available weather forecast", zs = "Existing manual override has priority.", Ss = "New zone", As = "Changing mode never arms physical control in this beta.", Es = "Prediction is a simplified model, not an observed outcome. The band describes empirical rate spread.", Cs = { comfort: "Comfort period", night: "Night setback", away: "Confirmed absence", vacation: "Vacation", manual_override: "Manual override", summer: "Summer mode", open_window: "Open window", frost: "Frost protection", missing_temperature: "Temperature unavailable", air_quality: "Air quality priority", shower_or_humidity: "Shower, cooking or humidity demand", drying: "Drying in progress", dry: "Dry conditions confirmed", base_ventilation: "Necessary base ventilation", missing_sensors: "Sensor failure fallback", boost_limit_check_sensors: "Boost timer limit: check sensors", minimum_switch_interval: "Minimum switching interval", shadow: "Shadow mode", monitoring: "Monitoring", paused: "Paused", not_armed: "Physical authority not granted", advice: "Advice", automatic: "Automatic", sensor_unavailable_or_stale: "Missing or stale measurement", competing_controller: "Another controller owns this actuator", entity: "Sensor or manual price", zephyr: "ZEPHYR · all-in quarter prices", source_missing: "Source does not exist", source_unavailable: "Source unknown or unavailable", source_invalid: "Invalid value or unit", source_timestamp_invalid: "Invalid sample time", source_stale: "Last report too old", insufficient_sources: "Insufficient valid sources", analysis_only: "Observation only · excluded from control", simulation: "Simulation recorded", skipped: "Skipped", approval_required: "Awaiting choice", zephyr_current_price_missing: "ZEPHYR has no valid current price", zephyr_not_loaded_or_ambiguous: "No unique loaded ZEPHYR instance", zephyr_prices_invalid: "ZEPHYR price format unusable", notification_service_unavailable: "Phone notification service unavailable; use panel", notification_delivery_failed: "Phone notification failed; use panel", service_failed: "Service failed; authority revoked", source_jump: "Sudden measurement jump", source_flatline_suspected: "Unchanged for a long time; check source", source_outlier: "Outlier against agreeing peers", source_disagreement: "Sources disagree", shared_physical_source: "Same device; not counted twice", sustained_source_outage: "Sustained source outage", manual_control: "Manual control temporarily has priority", manual_user: "Manual user action", external_or_device: "External system or device control", none: "No external controller declared", unknown: "Unknown; review first", node_red: "Node-RED (declared)", other: "Other external system (declared)", observation_only: "Observation only", weekly_schedule: "Weekly schedule", predictive_start: "Learned preheating", predictive_stop: "Learned early stop", learning: "Learning", insufficient_response_samples: "More heating and cooling samples needed", insufficient_temperature_spread: "More temperature variation needed", model_not_identifiable: "Model parameters not yet identifiable", response_coefficients_unphysical: "Model does not yet satisfy physical constraints", heating: "Heating", loss: "Heat loss", wind_loss: "Wind-dependent loss", cloud_solar_proxy: "Solar proxy from clouds", insufficient_drying_samples: "More qualified drying observations needed", drying_conditions_changed: "Fan stage or observation coverage changed", drying_trend_unreliable: "No reliable drying trend yet", no_drying_episode: "No suitable wet episode yet", observed_drying: "Expected drying at current observed fan stage", shower_sensor: "Existing shower detection", humidity_inferred: "Inferred from humidity; shower not proven", observation_gap: "Observation gap", episode_timeout: "Episode exceeded four hours; check conditions", drying_slower_than_reference: "Drying slower than learned reference", ventilator_power_anomaly: "Abnormal power at the same fan stage", insufficient_complete_days: "Not enough complete comparable days", outliers_reduce_coverage: "Insufficient days after outlier checking", no_fit: "No usable reference model yet", nonpositive_slope: "Reference model not plausible yet", learn_stage_power_first: "Learning fan power by stage", phone: "Phone", panel: "Panel", pending: "Awaiting feedback", confirmed: "Actual target confirmed", unconfirmed: "Target not confirmed; check device", failed: "Service failed", authority_revoked: "Automatic authority will be revoked", existing_controllers_retained: "Existing controllers are retained", recorded_history_retained: "Recorded history is retained", learning_context_changed: "Model context changes; recalibration required", observe: "Observe only", planned_return: "Planned return", calendar: "Calendar" }, Ns = "Floor", Ms = "Ground floor", Ps = "First floor", js = "Attic", Ds = "Unassigned", Ts = "Use this zone for control", Os = "Control using these zones", Rs = "Empty selection: all enabled zones participate.", Vs = "Combine sensors", Us = "Mean", Hs = "Median", Is = "Minimum valid sources", Ws = "Maximum age per source in seconds. Stale or invalid sources are excluded. The average requires a quorum of valid sources. A high local humidity or CO₂ peak retains priority.", Bs = "Example: 20 Dec 2026 08:00. Start and end required; nonexistent or ambiguous DST times are rejected.", Zs = "Choices in this panel only", Ls = "Installed", qs = "Latest", Fs = "Update available", Gs = "Up to date", Ys = "Marketplace version check unavailable", Js = "Release notes", Ks = "Authority applies to this session. Restart, mode or configuration changes revoke it. Notifications require Execute before control. Shadow test choices remain simulations.", Xs = "Shadow Mode · simulation only", Qs = "Physical control without notifications", ei = "Physical control with actionable notifications", ti = "Active choice", si = "Proposal", ii = "Shadow test", ni = "Simulate", oi = "Execute", ri = "Skip", ai = "Expires", ci = "Test actionable notification (simulation)", li = "Included", di = "Excluded", hi = "Sample age / allowed", ui = "Electricity · ZEPHYR", pi = "Physical control is enabled with the selected authority.", mi = "Display floor", gi = "All floors", $i = "Source confidence (lowest)", _i = "Manual control until", fi = "Next planned target", vi = "Preheat lead", bi = "Room response", yi = "Drying model", wi = "completed wet episodes", xi = "Learned drying time", ki = "Forecast validation", zi = "Within uncertainty band", Si = "Controller/owner", Ai = "Reviewed", Ei = "Not reviewed", Ci = "Possible controllers", Ni = "Resume program", Mi = "Sources by room and floor", Pi = "spread", ji = "Notification practice test", Di = "Use a zone notification test. Simulate and Skip never change devices. Let a test expire too. Phone interaction is verified only after a response arrives from the phone.", Ti = "Submitted to notification service", Oi = "Simulation chosen", Ri = "Skip chosen", Vi = "Expired proposal", Ui = "Not tested", Hi = "A successful notify call does not prove receipt on the phone. Panel and phone choices are recorded separately.", Ii = "Proposed and observed execution", Wi = "Status", Bi = "No automatic device commands have been sent. Manual control is tracked separately.", Zi = "Shower and wet episode history", Li = "Peak", qi = "Drying time", Fi = "Consumption and reference", Gi = "Only complete days with sufficient meter, weather and context coverage qualify. Reference training uses earlier days with comparable presence and comfort. A difference is not proven savings; without a reference consumption profile the euro difference remains unknown.", Yi = "qualified days", Ji = "Reference difference", Ki = "Reference before", Xi = "Reference uncertainty band", Qi = "Validation without future training data", en = "days", tn = "Day", sn = "Daily data coverage", nn = "Meter", on = "Weather", rn = "Presence/comfort", an = "Complete", cn = "Partial", ln = "Observed power by ventilation stage", dn = "Weekly schedule, return and ownership", hn = "Calendar for this zone", un = "Meaning of active calendar event", pn = "Planned return", mn = "Return target", gn = "External controller", $n = "I reviewed this device’s controller ownership", _n = "Observe-only is the default. An event means absence or comfort only when explicitly selected here. Dates use the Home Assistant timezone.", fn = "Existing HA actions are checked by entity, group, device, area, floor and label. Declare Node-RED and other external systems yourself; unreviewed ownership blocks automatic control.", vn = "Zone weekly schedule", bn = "Add schedule interval", yn = "From", wn = "Until", xn = "Mon", kn = "Tue", zn = "Wed", Sn = "Thu", An = "Fri", En = "Sat", Cn = "Sun", Nn = "Setup wizard", Mn = "All settings", Pn = "Sources", jn = "Rooms", Dn = "Controllers", Tn = "Source checks", On = "Impact", Rn = "The wizard proposes settings and enables nothing. Save explicitly to persist changes; automatic control remains off after saving.", Vn = "Discovered rooms and sources", Un = "No suitable room sources found", Hn = "Previous", In = "Next", Wn = "items", Bn = "Settings impact", Zn = "Preview changes", Ln = "No changes", qn = "Maintenance and attention", Fn = "No maintenance signals from available observations.", Gn = "Thermostat · manual control", Yn = "This card controls the existing thermostat directly when you change a setting. Automatic THERMIS control is separate. Manual changes take priority.", Jn = "Manual target", Kn = "Set existing thermostat", Xn = "Water consumption and shower", Qn = "This is the whole-house water meter, not a dedicated shower measurement. The chart shows flow and both shower sources.", eo = "Water today", to = "Water flow", so = "Shower text status", io = "Shower detection", no = { general: "General", advanced: "Advanced", sources: "Sources", tariffs: "Tariffs", comfort: "Comfort and planning", model: "Learning and reference", zones: "Zones", ventilation: "Ventilation", drying: "Drying", air_quality: "Air quality", physics: "House and airflow", airflow: "Airflow", safety: "Safety" }, oo = {
  plan: Fe,
  control: Ge,
  savings: Ye,
  settings: Je,
  diagnostics: Ke,
  shadow: Xe,
  refresh: Qe,
  loading: et,
  error: tt,
  empty: st,
  observed: it,
  predicted: nt,
  forecast_missing: ot,
  outside: rt,
  price: at,
  presence: ct,
  shower: lt,
  vacation: dt,
  unknown: ht,
  yes: ut,
  no: pt,
  temperature: mt,
  humidity: gt,
  co2: $t,
  voc: _t,
  desired: ft,
  actual: vt,
  reason: bt,
  blocked: yt,
  override: wt,
  minutes: xt,
  apply: kt,
  clear: zt,
  save: St,
  search: At,
  export: "Export configuration",
  import_config: Et,
  reset: Ct,
  zone: Nt,
  add: Mt,
  remove: Pt,
  name: jt,
  actuator: Dt,
  window: Tt,
  select_options: Ot,
  number_min: Rt,
  number_max: Vt,
  area: Ut,
  device: Ht,
  duration: It,
  coverage: Wt,
  no_savings: Bt,
  consumption: Zt,
  cost: Lt,
  reference: qt,
  csv: Ft,
  diagnostic_export: Gt,
  mode: Yt,
  armed: Jt,
  issues: Kt,
  events: Xt,
  safe: Qt,
  no_issues: es,
  no_events: ts,
  now: ss,
  source: is,
  help: ns,
  unit: os,
  recommended: rs,
  allowed: as,
  imported: cs,
  saved: ls,
  failed: ds,
  confirm_reset: hs,
  no_entry: us,
  future: ps,
  past: ms,
  heat_loss: gs,
  drying: $s,
  model: _s,
  samples: fs,
  ready: vs,
  not_ready: bs,
  table: ys,
  beta: ws,
  tariff_period: xs,
  weather: ks,
  manual: zs,
  default_name: Ss,
  mode_notice: As,
  forecast_disclaimer: Es,
  reasons: Cs,
  floor: Ns,
  begane_grond: Ms,
  eerste_verdieping: Ps,
  zolder: js,
  unassigned: Ds,
  control_enabled: Ts,
  control_zones: Os,
  all_when_empty: Rs,
  aggregation: Vs,
  mean: Us,
  median: Hs,
  minimum_sources: Is,
  source_age_help: Ws,
  date_example: Bs,
  panel_only: Zs,
  installed: Ls,
  latest: qs,
  update_available: Fs,
  up_to_date: Gs,
  version_unavailable: Ys,
  release_notes: Js,
  authority_help: Ks,
  authority_shadow: Xs,
  authority_without_notifications: Qs,
  authority_with_notifications: ei,
  active_authority: ti,
  proposal: si,
  simulation: ii,
  simulate: ni,
  execute: oi,
  skip: ri,
  expires: ai,
  test_notification: ci,
  included: li,
  excluded: di,
  sample_age: hi,
  electricity_zephyr: ui,
  active_control_notice: pi,
  display_floor: mi,
  all_floors: gi,
  source_confidence: $i,
  manual_until: _i,
  next_target: fi,
  preheat_lead: vi,
  response_model: bi,
  drying_model: yi,
  completed_episodes: wi,
  learned_tail: xi,
  forecast_validation: ki,
  band_coverage: zi,
  control_owner: Si,
  reviewed: Ai,
  not_reviewed: Ei,
  uncertain_targets: Ci,
  resume_program: Ni,
  source_overview: Mi,
  spread: Pi,
  practice: ji,
  practice_help: Di,
  practice_sent: Ti,
  practice_accepted: Oi,
  practice_skipped: Ri,
  practice_expired: Vi,
  not_tested: Ui,
  phone_delivery_meaning: Hi,
  action_verification: Ii,
  status: Wi,
  no_physical_actions: Bi,
  shower_history: Zi,
  peak: Li,
  drying_time: qi,
  reference_comparison: Fi,
  reference_help: Gi,
  qualified_days: Yi,
  reference_difference: Ji,
  reference_before: Ki,
  reference_band: Xi,
  walk_forward: Qi,
  days: en,
  day: tn,
  data_coverage: sn,
  meter_coverage: nn,
  weather_coverage: on,
  context_coverage: rn,
  complete: an,
  partial: cn,
  stage_power: ln,
  planning_and_ownership: dn,
  zone_calendar: hn,
  calendar_policy: un,
  planned_return: pn,
  return_target: mn,
  external_controller: gn,
  ownership_reviewed: $n,
  calendar_help: _n,
  ownership_help: fn,
  weekly_schedule: vn,
  add_schedule: bn,
  from: yn,
  until: wn,
  mon: xn,
  tue: kn,
  wed: zn,
  thu: Sn,
  fri: An,
  sat: En,
  sun: Cn,
  setup_wizard: Nn,
  all_settings: Mn,
  wizard_sources: Pn,
  wizard_zones: jn,
  wizard_owners: Dn,
  wizard_check: Tn,
  wizard_review: On,
  wizard_unsaved: Rn,
  discovered_rooms: Vn,
  no_candidates: Un,
  previous: Hn,
  next: In,
  items: Wn,
  settings_impact: Bn,
  preview_changes: Zn,
  no_changes: Ln,
  maintenance: qn,
  no_maintenance: Fn,
  direct_thermostat: Gn,
  direct_thermostat_help: Yn,
  manual_temperature: Jn,
  set_existing_thermostat: Kn,
  water_consumption: Xn,
  household_water_help: Qn,
  water_today: eo,
  water_flow: to,
  shower_status: so,
  shower_detection: io,
  groups: no
}, ro = "Plan", ao = "Regeling", co = "Besparing", lo = "Instellingen", ho = "Diagnose", uo = "Shadow Mode · automatische aansturing uit", po = "Vernieuwen", mo = "Verbinden met Home Assistant…", go = "Verbinding mislukt. Probeer opnieuw of controleer Diagnose.", $o = "Nog geen zones ingesteld. Voeg bronnen en zones toe via Instellingen.", _o = "Gemeten historie", fo = "Voorspelling", vo = "Nog geen onderbouwde voorspelling. Weersgegevens en voldoende geldige leermonsters zijn vereist.", bo = "Buiten", yo = "Actueel tarief", wo = "Aanwezigheid", xo = "Douche", ko = "Vakantie", zo = "Onbekend", So = "Ja", Ao = "Nee", Eo = "Temperatuur", Co = "Vochtigheid", No = "CO₂", Mo = "VOC", Po = "Voorgesteld doel", jo = "Werkelijk doel", Do = "Reden", To = "Geblokkeerd door", Oo = "Tijdelijk voorstel", Ro = "Duur (minuten)", Vo = "Toepassen", Uo = "Override opheffen", Ho = "Instellingen opslaan", Io = "Instellingen zoeken", Wo = "Configuratie importeren", Bo = "Standaardwaarden herstellen", Zo = "Zone", Lo = "Zone toevoegen", qo = "Verwijderen", Fo = "Naam", Go = "Apparaat voor aansturing", Yo = "Open raam", Jo = "Select-standen (laag naar hoog, met komma’s)", Ko = "Minimum number-apparaat", Xo = "Maximum number-apparaat", Qo = "Ruimte", er = "Apparaat", tr = "Duur", sr = "Alleen geobserveerde intervallen; dit is geen volledig dagtotaal.", ir = "Besparing is nog niet vastgesteld. Het referentiemodel en de onzekerheid moeten worden gekalibreerd; er wordt geen financiële claim gedaan.", nr = "Geobserveerd verbruik vandaag", or = "Bekende kosten van geobserveerde intervallen", rr = "Referentiemethode", ar = "CSV downloaden", cr = "Anonieme diagnose", lr = "Bedrijfsmodus", dr = "Fysieke aanstuurbevoegdheid", hr = "Broncontroles", ur = "Beslissingen en acties", pr = "Automatische aansturing uit", mr = "Geen problemen bij geconfigureerde bronnen gevonden.", gr = "Nog geen aanstuurverzoeken vastgelegd.", $r = "Nu", _r = "Bron", fr = "Informatie", vr = "Eenheid", br = "Beginwaarde", yr = "Toegestaan bereik", wr = "Configuratie geïmporteerd in Shadow Mode.", xr = "Instellingen opgeslagen. Fysieke aansturing blijft geblokkeerd.", kr = "Verzoek mislukt", zr = "Standaardwaarden herstellen? Bronselecties en zones worden gewist. Historie blijft bewaard.", Sr = "Geen geladen integratie. Voeg deze toe via Apparaten & diensten.", Ar = "Toekomst", Er = "Verleden", Cr = "Geschat voelbaar warmteverlies", Nr = "Buitenlucht is droger", Mr = "Thermisch leren", Pr = "monsters", jr = "Gereed", Dr = "Nog niet gereed", Tr = "Metingen en voorstellen", Or = "Bèta · observeren en valideren", Rr = "Tarief geldig", Vr = "Beschikbare weersverwachting", Ur = "Bestaande handmatige override houdt voorrang.", Hr = "Nieuwe zone", Ir = "Een andere modus geeft in deze bèta nooit fysieke aanstuurbevoegdheid.", Wr = "Voorspelling uit een vereenvoudigd model, geen meting. De band toont empirische spreiding in geleerde snelheden.", Br = { comfort: "Comfortperiode", night: "Nachtverlaging", away: "Bevestigd afwezig", vacation: "Vakantie", manual_override: "Handmatige override", summer: "Zomerstand", open_window: "Open raam", frost: "Vorstbescherming", missing_temperature: "Temperatuur ontbreekt", air_quality: "Luchtkwaliteit heeft voorrang", shower_or_humidity: "Douche, koken of vochtvraag", drying: "Badkamer droogt", dry: "Droge toestand bevestigd", base_ventilation: "Noodzakelijke basisventilatie", missing_sensors: "Terugval bij sensorstoring", boost_limit_check_sensors: "Boosttimer bereikt: controleer sensoren", minimum_switch_interval: "Minimale schakeltijd", shadow: "Shadow Mode", monitoring: "Monitoring", paused: "Gepauzeerd", not_armed: "Geen fysieke aanstuurbevoegdheid", advice: "Advies", automatic: "Automatisch", sensor_unavailable_or_stale: "Ontbrekende of oude meting", competing_controller: "Andere regeling bezit dit apparaat", entity: "Sensor of handmatige prijs", zephyr: "ZEPHYR · all-in kwartierprijzen", source_missing: "Bron bestaat niet", source_unavailable: "Bron is onbekend of niet beschikbaar", source_invalid: "Ongeldige waarde of eenheid", source_timestamp_invalid: "Ongeldige meettijd", source_stale: "Laatste rapportage is te oud", insufficient_sources: "Onvoldoende geldige bronnen", analysis_only: "Alleen meten · telt niet mee voor sturing", simulation: "Simulatie geregistreerd", skipped: "Overgeslagen", approval_required: "Wacht op keuze", zephyr_current_price_missing: "ZEPHYR heeft geen geldig actueel tarief", zephyr_not_loaded_or_ambiguous: "Geen unieke geladen ZEPHYR-installatie", zephyr_prices_invalid: "ZEPHYR-prijzen niet bruikbaar", notification_service_unavailable: "Telefoonnotificatiedienst niet beschikbaar; gebruik paneel", notification_delivery_failed: "Telefoonnotificatie mislukt; gebruik paneel", service_failed: "Aanroep mislukt; bevoegdheid ingetrokken", source_jump: "Plotselinge meetsprong", source_flatline_suspected: "Langdurig exact gelijk; controleer bron", source_outlier: "Uitschieter tegenover overeenstemmende bronnen", source_disagreement: "Bronnen verschillen sterk", shared_physical_source: "Zelfde apparaat; niet dubbel meegeteld", sustained_source_outage: "Bron langdurig onbruikbaar", manual_control: "Handbediening heeft tijdelijk voorrang", manual_user: "Handmatig door gebruiker", external_or_device: "Ander systeem of apparaatbediening", none: "Geen externe regeling opgegeven", unknown: "Onbekend; eerst controleren", node_red: "Node-RED (opgegeven)", other: "Ander extern systeem (opgegeven)", observation_only: "Alleen meten", weekly_schedule: "Weekprogramma", predictive_start: "Geleerd voorverwarmen", predictive_stop: "Geleerd eerder stoppen", learning: "Nog aan het leren", insufficient_response_samples: "Meer opwarm- en afkoelmetingen nodig", insufficient_temperature_spread: "Meer variatie in temperatuur nodig", model_not_identifiable: "Modelparameters nog niet onderscheidbaar", response_coefficients_unphysical: "Model voldoet nog niet aan natuurkundige grenzen", heating: "Verwarming", loss: "Warmteverlies", wind_loss: "Windafhankelijk verlies", cloud_solar_proxy: "Zonbenadering uit bewolking", insufficient_drying_samples: "Meer betrouwbare droogmetingen nodig", drying_conditions_changed: "Ventilatiestand of meetdekking veranderde", drying_trend_unreliable: "Nog geen betrouwbare droogtrend", no_drying_episode: "Nog geen geschikte vocht-episode", observed_drying: "Verwachte daling bij huidige gemeten ventilatie", shower_sensor: "Bestaande douche-detectie", humidity_inferred: "Afgeleid uit vocht; douche niet bewezen", observation_gap: "Onderbroken meetreeks", episode_timeout: "Episode langer dan vier uur; controle nodig", drying_slower_than_reference: "Drogen duurt langer dan de geleerde referentie", ventilator_power_anomaly: "Afwijkend ventilatorvermogen bij dezelfde stand", insufficient_complete_days: "Nog onvoldoende volledige, vergelijkbare dagen", outliers_reduce_coverage: "Te weinig dagen na uitschietercontrole", no_fit: "Nog geen bruikbaar referentiemodel", nonpositive_slope: "Referentiemodel nog niet plausibel", learn_stage_power_first: "Ventilatorvermogen per stand wordt nog geleerd", phone: "Telefoon", panel: "Paneel", pending: "Wacht op terugmelding", confirmed: "Werkelijke instelling bevestigd", unconfirmed: "Instelling niet bevestigd; controleer apparaat", failed: "Aanroep mislukt", authority_revoked: "Automatische bevoegdheid wordt ingetrokken", existing_controllers_retained: "Bestaande regelingen blijven bestaan", recorded_history_retained: "Gemeten historie blijft bewaard", learning_context_changed: "Modelcontext verandert; nieuwe kalibratie nodig", observe: "Alleen observeren", planned_return: "Geplande thuiskomst", calendar: "Agenda" }, Zr = "Verdieping", Lr = "Begane grond", qr = "Eerste verdieping", Fr = "Zolder", Gr = "Niet ingedeeld", Yr = "Deze zone gebruiken voor aansturing", Jr = "Sturen op deze zones", Kr = "Geen selectie: alle ingeschakelde zones tellen mee.", Xr = "Sensoren combineren", Qr = "Gemiddelde", ea = "Mediaan", ta = "Minimaal geldige bronnen", sa = "Maximale meetleeftijd per bron in seconden. Oudere of ongeldige bronnen tellen niet mee. De gemiddelde waarde wordt alleen gebruikt bij voldoende geldige bronnen. Een hoge lokale vocht- of CO₂-piek houdt voorrang.", ia = "Voorbeeld: 20-12-2026 08:00. Begin en einde verplicht; ongeldige of dubbelzinnige zomertijd wordt geweigerd.", na = "Alleen keuzes in dit paneel", oa = "Geïnstalleerd", ra = "Nieuwste", aa = "Update beschikbaar", ca = "Bijgewerkt", la = "Versiecontrole via Marketplace niet beschikbaar", da = "Wijzigingen", ha = "Aanvragen gelden voor deze sessie. Herstart, modus- of configuratiewijziging trekt de bevoegdheid in. Met notificaties wordt pas na Uitvoeren gestuurd. Shadow-testkeuzes blijven simulaties.", ua = "Shadow Mode · alleen simulatie", pa = "Fysieke aanstuurbevoegdheid zonder notificaties", ma = "Fysieke aanstuurbevoegdheid met notificaties (actionable)", ga = "Actieve keuze", $a = "Voorstel", _a = "Shadow-test", fa = "Simuleren", va = "Uitvoeren", ba = "Overslaan", ya = "Geldig tot", wa = "Keuzenotificatie testen (simulatie)", xa = "Telt mee", ka = "Telt niet mee", za = "Meetleeftijd / toegestaan", Sa = "Stroomprijs · ZEPHYR", Aa = "Fysieke aansturing is ingeschakeld met de gekozen bevoegdheid.", Ea = "Verdieping weergeven", Ca = "Alle verdiepingen", Na = "Bronvertrouwen (laagste)", Ma = "Handbediening tot", Pa = "Volgende geplande instelling", ja = "Voorverwarmen", Da = "Woningrespons", Ta = "Droogmodel", Oa = "voltooide vocht-episoden", Ra = "Geleerde nadroogtijd", Va = "Voorspelling getoetst", Ua = "Binnen onzekerheidsband", Ha = "Regeling/eigenaar", Ia = "Gecontroleerd", Wa = "Nog niet gecontroleerd", Ba = "Mogelijke sturing", Za = "Handpauze opheffen", La = "Bronnen per ruimte en verdieping", qa = "spreiding", Fa = "Praktijktest meldingen", Ga = "Gebruik een keuzenotificatie-test bij een zone. Simuleren en overslaan veranderen geen apparaten. Laat ook een test verlopen. De telefoontest is pas bevestigd als de keuze vanaf de telefoon is ontvangen.", Ya = "Aan meldingsdienst afgegeven", Ja = "Simulatie gekozen", Ka = "Overslaan gekozen", Xa = "Verlopen voorstel", Qa = "Nog niet getest", ec = "Een geslaagde notify-aanroep bewijst nog geen ontvangst op de telefoon. Paneelkeuzes en telefoonkeuzes worden apart gelogd.", tc = "Voorstel en werkelijke uitvoering", sc = "Status", ic = "Nog geen automatische apparaatopdrachten verstuurd. Handbediening blijft apart herkenbaar.", nc = "Douche- en vochtgeschiedenis", oc = "Piek", rc = "Droogtijd", ac = "Verbruik en referentie", cc = "Alleen volledige dagen met voldoende meter-, weer- en contextdekking tellen mee. De referentie gebruikt eerdere dagen met vergelijkbare aanwezigheid en comfort. Een verschil is geen bewezen besparing; zonder referentieprofiel blijft het euroverschil onbekend.", lc = "gekwalificeerde dagen", dc = "Verschil met referentie", hc = "Referentie vóór", uc = "Onzekerheidsband referentie", pc = "Toetsing zonder toekomstige trainingsdata", mc = "dagen", gc = "Dag", $c = "Meetdekking per dag", _c = "Meter", fc = "Weer", vc = "Aanwezigheid/comfort", bc = "Volledig", yc = "Onvolledig", wc = "Gemeten vermogen per ventilatiestand", xc = "Weekprogramma, thuiskomst en eigenaarschap", kc = "Agenda voor deze zone", zc = "Betekenis actieve agenda-afspraak", Sc = "Geplande thuiskomst", Ac = "Gewenst bij thuiskomst", Ec = "Externe aansturing", Cc = "Ik heb het eigenaarschap van dit apparaat gecontroleerd", Nc = "Alleen observeren is standaard. Een afspraak betekent pas afwezigheid of comfort als je dat hier expliciet kiest. Datums volgen de Home Assistant-tijdzone.", Mc = "Bestaande HA-acties worden op entiteit, groep, apparaat, ruimte, verdieping en label gecontroleerd. Node-RED en andere externe systemen moet je zelf aangeven; onbekend eigenaarschap blokkeert automatische sturing.", Pc = "Weekprogramma van deze zone", jc = "Tijdvak toevoegen", Dc = "Vanaf", Tc = "Tot", Oc = "Ma", Rc = "Di", Vc = "Wo", Uc = "Do", Hc = "Vr", Ic = "Za", Wc = "Zo", Bc = "Installatiewizard", Zc = "Alle instellingen", Lc = "Bronnen", qc = "Ruimtes", Fc = "Regelingen", Gc = "Broncontrole", Yc = "Gevolgen", Jc = "De wizard geeft voorstellen en schakelt niets in. Instellingen worden pas bewaard met Instellingen opslaan; automatische aansturing blijft daarna uit.", Kc = "Gevonden ruimtes en bronnen", Xc = "Geen bruikbare ruimtebronnen gevonden", Qc = "Vorige", el = "Volgende", tl = "onderdelen", sl = "Gevolgen van wijzigingen", il = "Wijzigingen bekijken", nl = "Geen wijzigingen", ol = "Onderhoud en aandachtspunten", rl = "Geen onderhoudssignalen uit de beschikbare metingen.", al = "Thermostaat · handbediening", cl = "Deze kaart bedient de bestaande thermostaat rechtstreeks wanneer jij iets instelt. Automatische THERMIS-sturing blijft apart geregeld. Een handmatige wijziging krijgt voorrang.", ll = "Handmatig gewenst", dl = "Bestaande thermostaat instellen", hl = "Waterverbruik en douche", ul = "Dit is de watermeter van de hele woning, geen afzonderlijke douchemeting. De grafiek toont debiet en beide douchebronnen.", pl = "Water vandaag", ml = "Waterstroom", gl = "Tekststatus douche", $l = "Douche-detectie", _l = { general: "Algemeen", advanced: "Geavanceerd", sources: "Bronnen", tariffs: "Tarieven", comfort: "Comfort en planning", model: "Leren en referentie", zones: "Zones", ventilation: "Ventilatie", drying: "Drogen", air_quality: "Luchtkwaliteit", physics: "Woning en luchtstromen", airflow: "Luchtstromen", safety: "Veiligheid" }, fl = {
  plan: ro,
  control: ao,
  savings: co,
  settings: lo,
  diagnostics: ho,
  shadow: uo,
  refresh: po,
  loading: mo,
  error: go,
  empty: $o,
  observed: _o,
  predicted: fo,
  forecast_missing: vo,
  outside: bo,
  price: yo,
  presence: wo,
  shower: xo,
  vacation: ko,
  unknown: zo,
  yes: So,
  no: Ao,
  temperature: Eo,
  humidity: Co,
  co2: No,
  voc: Mo,
  desired: Po,
  actual: jo,
  reason: Do,
  blocked: To,
  override: Oo,
  minutes: Ro,
  apply: Vo,
  clear: Uo,
  save: Ho,
  search: Io,
  export: "Configuratie exporteren",
  import_config: Wo,
  reset: Bo,
  zone: Zo,
  add: Lo,
  remove: qo,
  name: Fo,
  actuator: Go,
  window: Yo,
  select_options: Jo,
  number_min: Ko,
  number_max: Xo,
  area: Qo,
  device: er,
  duration: tr,
  coverage: sr,
  no_savings: ir,
  consumption: nr,
  cost: or,
  reference: rr,
  csv: ar,
  diagnostic_export: cr,
  mode: lr,
  armed: dr,
  issues: hr,
  events: ur,
  safe: pr,
  no_issues: mr,
  no_events: gr,
  now: $r,
  source: _r,
  help: fr,
  unit: vr,
  recommended: br,
  allowed: yr,
  imported: wr,
  saved: xr,
  failed: kr,
  confirm_reset: zr,
  no_entry: Sr,
  future: Ar,
  past: Er,
  heat_loss: Cr,
  drying: Nr,
  model: Mr,
  samples: Pr,
  ready: jr,
  not_ready: Dr,
  table: Tr,
  beta: Or,
  tariff_period: Rr,
  weather: Vr,
  manual: Ur,
  default_name: Hr,
  mode_notice: Ir,
  forecast_disclaimer: Wr,
  reasons: Br,
  floor: Zr,
  begane_grond: Lr,
  eerste_verdieping: qr,
  zolder: Fr,
  unassigned: Gr,
  control_enabled: Yr,
  control_zones: Jr,
  all_when_empty: Kr,
  aggregation: Xr,
  mean: Qr,
  median: ea,
  minimum_sources: ta,
  source_age_help: sa,
  date_example: ia,
  panel_only: na,
  installed: oa,
  latest: ra,
  update_available: aa,
  up_to_date: ca,
  version_unavailable: la,
  release_notes: da,
  authority_help: ha,
  authority_shadow: ua,
  authority_without_notifications: pa,
  authority_with_notifications: ma,
  active_authority: ga,
  proposal: $a,
  simulation: _a,
  simulate: fa,
  execute: va,
  skip: ba,
  expires: ya,
  test_notification: wa,
  included: xa,
  excluded: ka,
  sample_age: za,
  electricity_zephyr: Sa,
  active_control_notice: Aa,
  display_floor: Ea,
  all_floors: Ca,
  source_confidence: Na,
  manual_until: Ma,
  next_target: Pa,
  preheat_lead: ja,
  response_model: Da,
  drying_model: Ta,
  completed_episodes: Oa,
  learned_tail: Ra,
  forecast_validation: Va,
  band_coverage: Ua,
  control_owner: Ha,
  reviewed: Ia,
  not_reviewed: Wa,
  uncertain_targets: Ba,
  resume_program: Za,
  source_overview: La,
  spread: qa,
  practice: Fa,
  practice_help: Ga,
  practice_sent: Ya,
  practice_accepted: Ja,
  practice_skipped: Ka,
  practice_expired: Xa,
  not_tested: Qa,
  phone_delivery_meaning: ec,
  action_verification: tc,
  status: sc,
  no_physical_actions: ic,
  shower_history: nc,
  peak: oc,
  drying_time: rc,
  reference_comparison: ac,
  reference_help: cc,
  qualified_days: lc,
  reference_difference: dc,
  reference_before: hc,
  reference_band: uc,
  walk_forward: pc,
  days: mc,
  day: gc,
  data_coverage: $c,
  meter_coverage: _c,
  weather_coverage: fc,
  context_coverage: vc,
  complete: bc,
  partial: yc,
  stage_power: wc,
  planning_and_ownership: xc,
  zone_calendar: kc,
  calendar_policy: zc,
  planned_return: Sc,
  return_target: Ac,
  external_controller: Ec,
  ownership_reviewed: Cc,
  calendar_help: Nc,
  ownership_help: Mc,
  weekly_schedule: Pc,
  add_schedule: jc,
  from: Dc,
  until: Tc,
  mon: Oc,
  tue: Rc,
  wed: Vc,
  thu: Uc,
  fri: Hc,
  sat: Ic,
  sun: Wc,
  setup_wizard: Bc,
  all_settings: Zc,
  wizard_sources: Lc,
  wizard_zones: qc,
  wizard_owners: Fc,
  wizard_check: Gc,
  wizard_review: Yc,
  wizard_unsaved: Jc,
  discovered_rooms: Kc,
  no_candidates: Xc,
  previous: Qc,
  next: el,
  items: tl,
  settings_impact: sl,
  preview_changes: il,
  no_changes: nl,
  maintenance: ol,
  no_maintenance: rl,
  direct_thermostat: al,
  direct_thermostat_help: cl,
  manual_temperature: ll,
  set_existing_thermostat: dl,
  water_consumption: hl,
  household_water_help: ul,
  water_today: pl,
  water_flow: ml,
  shower_status: gl,
  shower_detection: $l,
  groups: _l
}, ge = { nl: fl, en: oo };
function T(r) {
  return r?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function O(r, e, t = {}) {
  const s = (n) => {
    let a = n;
    for (const u of e.split(".")) {
      if (a === null || typeof a != "object") return;
      a = a[u];
    }
    return typeof a == "string" ? a : void 0;
  };
  return (s(ge[r]) ?? s(ge.en) ?? e).replace(
    /\{(\w+)\}/g,
    (n, a) => a in t ? String(t[a]) : n
  );
}
function vl(r, e) {
  let t = r.trim().replace(/\s/g, "");
  if (!t || ((new Intl.NumberFormat(e).format(1.5).includes(",") ? "," : ".") === "," ? t = t.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".") : t = t.replace(/,(?=\d{3}(\D|$))/g, ""), !/^[-+]?\d*\.?\d+$/.test(t))) return null;
  const i = Number(t);
  return Number.isFinite(i) ? i : null;
}
function $e(r, e) {
  if (!r || !/(Z|[+-]\d{2}:\d{2})$/.test(r)) return r;
  const t = new Date(r);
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
function Y(r, e, t, s, i, n = 900) {
  const a = [];
  let u = [], d = null;
  for (const h of r)
    h.at < e || h.at > t || ((h.value === null || !Number.isFinite(h.value) || d !== null && h.at - d > 7200) && (u.length && a.push(u.join(" ")), u = []), h.value !== null && Number.isFinite(h.value) && u.push(`${((h.at - e) / (t - e) * n).toFixed(2)},${(180 - (h.value - s) / (i - s || 1) * 160).toFixed(2)}`), d = h.at);
  return u.length && a.push(u.join(" ")), a;
}
class bl extends w {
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
    this.styles = L`:host{display:block}svg{width:100%;height:auto;min-height:180px;overflow:visible}.measured{stroke:var(--accent,#c35b21);stroke-width:2.5;fill:none}.predicted{stroke:var(--accent,#c35b21);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:#788a89;stroke-dasharray:3 5;fill:none}.band{fill:var(--accent,#c35b21);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}rect.event{fill:#2082ad;opacity:.10}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
  }
  render() {
    const e = this.plotWidth, t = this.history.filter((c) => c.zone === this.zone), s = this.forecast, i = this.metric === "water_flow" ? this.now : this.now + this.hours * 3600 / 2, n = i - this.hours * 3600, a = t.map((c) => ({ at: c.at, value: this.metric === "temperature" ? c.temperature ?? null : this.metric === "water_flow" ? c.water_flow ?? null : c.humidity ?? null })), u = s.map((c) => ({ at: Date.parse(c.at) / 1e3, value: (this.metric === "temperature" ? c.temperature : c.humidity) ?? null })), d = [...a, ...u, ...s.flatMap((c) => [{ at: Date.parse(c.at) / 1e3, value: c.low }, { at: Date.parse(c.at) / 1e3, value: c.high }])].filter((c) => c.at >= n && c.at <= i).flatMap((c) => c.value === null ? [] : [c.value]), h = d.length ? Math.floor(Math.min(...d) - 2) : 0, m = d.length ? Math.ceil(Math.max(...d) + 2) : 100, p = Y(a, n, i, h, m, e), $ = Y(u, n, i, h, m, e), _ = Y(t.map((c) => ({ at: c.at, value: this.metric === "temperature" ? c.desired : this.metric === "water_flow" ? null : c.humidity_target ?? null })), n, i, h, m, e), x = s.filter((c) => Date.parse(c.at) / 1e3 >= n && Date.parse(c.at) / 1e3 <= i), ie = x.map((c) => ({ at: Date.parse(c.at) / 1e3, value: c.high })).concat([...x].reverse().map((c) => ({ at: Date.parse(c.at) / 1e3, value: c.low }))).map((c) => `${(c.at - n) / (i - n) * e},${180 - (c.value - h) / (m - h || 1) * 160}`).join(" "), I = [];
    for (let c = 0; c < t.length; c++) {
      const f = t[c], A = Math.min(i, f.at + 180, t[c + 1]?.at ?? this.now);
      if (A <= n || f.at > i) continue;
      const b = I.at(-1), E = f.shower_status ?? null;
      b && b.shower === f.shower && b.status === E && f.at - b.end <= 300 ? b.end = A : I.push({ at: Math.max(n, f.at), end: A, shower: f.shower, status: E });
    }
    const P = (c) => new Date(c * 1e3).toLocaleString(this.locale, { timeZone: this.timezone, weekday: "short", hour: "2-digit", minute: "2-digit" });
    return o`<svg viewBox=${`-42 0 ${e + 80} 285`} role="img" aria-label=${this.metric} @pointermove=${(c) => {
      const f = c.currentTarget.getBoundingClientRect(), A = n + (c.clientX - f.left) / f.width * (i - n), b = [...a, ...u].filter((E) => E.value !== null).sort((E, ke) => Math.abs(E.at - A) - Math.abs(ke.at - A))[0];
      this.hover = b ? `${P(b.at)} · ${b.value?.toFixed(1)} ${this.metric === "temperature" ? "°C" : this.metric === "water_flow" ? "L/min" : "%"}` : "";
    }}>
   ${[0, 1, 2, 3, 4].map((c) => v`<line x1="0" x2=${e} y1=${20 + c * 40} y2=${20 + c * 40} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${24 + c * 40}>${(m - (m - h) * c / 4).toFixed(0)}</text>`)}
   ${t.filter((c) => c.at >= n && c.at <= i && (c.shower || c.heating || c.presence === !1)).map((c) => v`<rect class="event" x=${(c.at - n) / (i - n) * e} y="20" width=${Math.max(1, 60 / (i - n) * e)} height="160"><title>${c.shower ? "Shower" : c.heating ? "Heating" : "Away"} · ${P(c.at)}</title></rect>`)}
   ${ie ? v`<polygon class="band" points=${ie}/>` : ""}
   ${_.map((c) => v`<polyline class="target" points=${c}/>`)}${p.map((c) => v`<polyline class="measured" points=${c}/>`)}${$.map((c) => v`<polyline class="predicted" points=${c}/>`)}
   <line class="now" x1=${(this.now - n) / (i - n) * e} x2=${(this.now - n) / (i - n) * e} y1="16" y2="185"/>
   ${(e < 500 ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((c) => v`<text class="axis" x=${c * e / 4} y="207" text-anchor=${c === 0 ? "start" : c === 4 ? "end" : "middle"}>${P(n + (i - n) * c / 4)}</text>`)}
   <text class="axis" x="-38" y="239">${this.locale.startsWith("nl") ? "Douche" : "Shower"}</text>
   ${I.map((c) => v`<rect x=${(c.at - n) / (i - n) * e} y="226" width=${Math.max(1, (c.end - c.at) / (i - n) * e)} height="16" fill=${c.shower === !0 ? "#2082ad" : c.shower === !1 ? "#88918d" : "#ce9e30"} opacity=".55"><title>${this.locale.startsWith("nl") ? "Douche-detectie" : "Shower detection"}: ${c.shower === null ? "?" : c.shower ? "on" : "off"} · ${P(c.at)}</title></rect>`)}
   <text class="axis" x="-38" y="263">${this.locale.startsWith("nl"), "Status"}</text>
   ${I.map((c) => v`<rect x=${(c.at - n) / (i - n) * e} y="250" width=${Math.max(1, (c.end - c.at) / (i - n) * e)} height="16" fill="#2082ad" opacity=${c.status ? ".15" : ".04"}><title>${c.status ?? (this.locale.startsWith("nl") ? "Onbekend" : "Unknown")} · ${P(c.at)}</title></rect>${(c.end - c.at) / (i - n) * e > 85 ? v`<text class="axis" x=${(c.at - n) / (i - n) * e + 3} y="262">${c.status ?? "?"}</text>` : ""}`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
  }
}
customElements.get("thermis-timeline") || customElements.define("thermis-timeline", bl);
class yl extends w {
  constructor() {
    super(...arguments), this.entity = "", this.value = null, this.error = "", this.busy = !1, this.nativeAttempted = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, entity: {}, value: { state: !0 }, error: { state: !0 }, busy: { state: !0 } };
  }
  static {
    this.styles = L`:host{display:block;margin:16px 0}section{border:1px solid var(--z-border,#ddd);border-radius:16px;padding:20px;max-width:460px;margin:auto}h3{margin:0 0 10px}.temperature{font-size:30px;font-weight:600;margin:12px 0}p{line-height:1.5}label{display:block}input,button{font:inherit;padding:12px;border:1px solid var(--z-border,#ccc);border-radius:8px;background:var(--z-card,#fff);color:var(--z-text,#222);max-width:100%;box-sizing:border-box}input{width:100%;margin:8px 0}button{cursor:pointer;min-height:44px}.error{color:var(--z-bad-text,#a00)}.muted{color:var(--z-muted,#666);font-size:13px}`;
  }
  updated(e) {
    e.has("entity") && (this.value = null, this.native = void 0, this.nativeAttempted = !1), this.native ? this.native.hass = this.hass : !this.nativeAttempted && this.entity && this.loadNative();
  }
  async loadNative() {
    this.nativeAttempted = !0;
    const e = window;
    if (e.loadCardHelpers)
      try {
        const s = (await e.loadCardHelpers()).createCardElement({ type: "thermostat", entity: this.entity });
        this.native = s, this.native.hass = this.hass, this.requestUpdate();
      } catch {
        this.native = void 0;
      }
  }
  async apply() {
    const e = this.hass?.states[this.entity], t = this.value, s = Number(e?.attributes.min_temp ?? 5), i = Number(e?.attributes.max_temp ?? 35);
    if (!(this.busy || !e || ["unknown", "unavailable"].includes(e.state) || !Number.isFinite(s) || !Number.isFinite(i) || !this.entity.startsWith("climate.") || t === null || !Number.isFinite(t) || t < s || t > i)) {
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
    const e = T(this.hass?.language), t = (a) => O(e, a), s = this.hass?.states[this.entity], i = !s || ["unknown", "unavailable"].includes(s.state), n = this.value ?? Number(s?.attributes.temperature ?? 20);
    return o`<section><h3>${t("direct_thermostat")}</h3><p class="muted">${t("direct_thermostat_help")}</p>${this.native ? this.native : o`<p>${String(s?.attributes.friendly_name ?? this.entity)}</p><div class="temperature">${Number.isFinite(n) ? n.toLocaleString(e) : "—"} °C</div><p>${t("actual")}: ${String(s?.attributes.current_temperature ?? "—")} °C</p><form @submit=${(a) => {
      a.preventDefault(), this.apply();
    }}><label>${t("manual_temperature")}<input type="number" step=${Number(s?.attributes.target_temp_step ?? 0.5)} min=${Number(s?.attributes.min_temp ?? 5)} max=${Number(s?.attributes.max_temp ?? 35)} .value=${String(n)} ?disabled=${i || this.busy} @input=${(a) => this.value = Number(a.target.value)}></label><button ?disabled=${i || this.busy}>${t("set_existing_thermostat")}</button></form>`}${this.error ? o`<p class="error" role="alert">${this.error}</p>` : l}</section>`;
  }
}
customElements.get("thermis-manual-thermostat") || customElements.define("thermis-manual-thermostat", yl);
const g = "thermis";
function J(r, e, t) {
  const s = URL.createObjectURL(new Blob([e], { type: t })), i = document.createElement("a");
  i.href = s, i.download = r, i.click(), setTimeout(() => URL.revokeObjectURL(s), 2e3);
}
class wl extends w {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "plan", this.entry = "", this.error = "", this.draft = {}, this.query = "", this.hours = 24, this.notice = "", this.busy = !1, this.selectedControl = "shadow", this.floorFilter = "", this.wizardStep = -1, this.controlEdited = !1, this.fetching = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, narrow: { type: Boolean }, panel: { attribute: !1 }, data: { state: !0 }, view: { state: !0 }, entry: { state: !0 }, error: { state: !0 }, settingsView: { state: !0 }, draft: { state: !0 }, query: { state: !0 }, hours: { state: !0 }, notice: { state: !0 }, busy: { state: !0 }, selectedControl: { state: !0 }, floorFilter: { state: !0 }, wizardStep: { state: !0 }, impact: { state: !0 }, setupView: { state: !0 } };
  }
  get lang() {
    return T(this.hass?.language);
  }
  tr(e) {
    return O(this.lang, e);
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
      const s = await this.ws("mutate", { action: e, data: t });
      e === "control" && (this.controlEdited = !1), this.notice = s.blocked ? this.reason(s.blocked) : this.tr("saved"), await this.load(), this.view === "settings" && await this.loadSettings();
    } catch (s) {
      this.error = String(s.message ?? s);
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
  updateZone(e, t, s) {
    this.change("zones", this.zones().map((i, n) => n === e ? { ...i, [t]: s } : i));
  }
  static {
    this.styles = [qe, L`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#bd5620;--tint:#fff2e9}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}a{color:var(--accent)}.source-summary summary{width:auto;height:auto;border-radius:8px;text-align:left;padding:8px;line-height:1.5}.zone-fields small{display:block}select[multiple]{min-height:110px}.field>*{min-width:0;overflow-wrap:anywhere}.advanced-zone{margin-top:16px}.advanced-zone>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.schedule-row{border:1px solid var(--z-border);border-radius:8px;padding:12px;margin:12px 0}.schedule-row .actions label{display:flex;align-items:center;gap:6px}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select,.field>div,.field>ha-selector{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `];
  }
  render() {
    const e = this.data;
    return o`<main><header><div><div class="eyebrow">INTELLIGENT HEATING</div><h1>${g.toUpperCase()}</h1><span class="muted">${this.tr("beta")} · ${e?.version ?? ""}</span>${this.versionCheck()}</div><div class="actions"><span class="badge">${e?.armed ? this.reason(e.mode) : this.tr("shadow")}</span><button aria-label=${this.tr("refresh")} @click=${() => this.load()}>↻</button></div></header>
  <nav aria-label="Navigation">${["plan", "control", "savings", "settings", "diagnostics"].map((t) => o`<button class=${this.view === t ? "active" : ""} aria-current=${this.view === t ? "page" : l} @click=${() => this.view = t}>${t === "control" ? this.lang === "nl" ? "Thermostaat" : "Thermostat" : this.tr(t)}</button>`)}</nav>
  ${this.error ? o`<p class="error" role="alert">${this.tr("failed")}: ${this.error}</p>` : l}${this.notice ? o`<p class="banner" role="status">${this.notice}</p>` : l}
  ${e ? this.view === "plan" ? this.plan(e) : this.view === "control" ? this.control(e) : this.view === "savings" ? this.savings(e) : this.view === "settings" ? this.settings() : this.diagnostics(e) : o`<p class="empty">${this.tr("loading")}</p>`}
  <footer>${g.toUpperCase()} · ${e?.armed ? this.reason(e.mode) : this.tr("safe")} · ${e?.at ? new Date(e.at).toLocaleString(this.lang) : ""}</footer></main>`;
  }
  metric(e, t, s = "") {
    return o`<div class="card metric"><span class="muted">${e}</span><div class="value">${typeof t == "boolean" ? this.bool(t) : this.num(t, s)}</div></div>`;
  }
  zoneInsights(e) {
    const t = Object.values(e.samples ?? {}).filter((i) => i.sources.length), s = t.length ? Math.min(...t.map((i) => i.confidence ?? 0)) : null;
    return o`
 <div class="row"><span class="pill">${this.tr("source_confidence")}: ${this.num(s === null ? null : s * 100, "%")}</span>${e.manual_hold ? o`<span class="pill">${this.tr("manual_until")}: ${this.clock(e.manual_hold.until * 1e3)}</span>` : l}</div>
 ${e.planning?.next ? o`<p class="muted">${this.tr("next_target")}: ${this.clock(e.planning.next.at)} · ${this.num(e.planning.next.target, "°C")}${e.planning.lead_minutes !== null && e.planning.lead_minutes !== void 0 ? o` · ${this.tr("preheat_lead")}: ${this.num(e.planning.lead_minutes, "min")}` : l}</p>` : l}
 ${e.environment_model ? o`<p class="muted">${this.tr("response_model")}: ${this.reason(e.environment_model.reason)} · ${e.environment_model.samples ?? 0} ${this.tr("samples")}${e.environment_model.features?.length ? o` · ${e.environment_model.features.map((i) => this.reason(i)).join(", ")}` : l}</p>` : l}
 ${e.drying_model ? o`<p class="muted">${this.tr("drying_model")}: ${this.reason(e.drying_model.model?.reason ?? "learning")} · ${e.drying_model.completed_samples ?? 0} ${this.tr("completed_episodes")}${e.drying_model.learned_minutes !== null && e.drying_model.learned_minutes !== void 0 ? o` · ${this.tr("learned_tail")}: ${this.num(e.drying_model.learned_minutes, "min")}` : l}</p>` : l}
 ${e.forecast_validation ? o`<p class="muted">${this.tr("forecast_validation")}: ${e.forecast_validation.samples} ${this.tr("samples")} · MAE ${this.num(e.forecast_validation.mae, e.forecast_validation.unit)} · ${this.tr("band_coverage")}: ${this.num(e.forecast_validation.band_coverage === null ? null : e.forecast_validation.band_coverage * 100, "%")}</p>` : l}
 ${e.owners ? o`<p class="muted">${this.tr("control_owner")}: ${e.owners.owners.map((i) => this.entityName(i)).join(", ") || this.reason(e.owners.external)} · ${this.tr(e.owners.reviewed ? "reviewed" : "not_reviewed")}${e.owners.uncertain.length ? o` · ${this.tr("uncertain_targets")}: ${e.owners.uncertain.map((i) => this.entityName(i)).join(", ")}` : l}</p>` : l}
 ${e.manual_hold && this.hass?.user?.is_admin ? o`<button ?disabled=${this.busy} @click=${() => this.mutate("resume_zone", { zone: e.id })}>${this.tr("resume_program")}</button>` : l}`;
  }
  clock(e) {
    return new Date(e).toLocaleString(this.lang, { timeZone: this.data?.timezone ?? this.settingsView?.timezone ?? "UTC" });
  }
  overview(e) {
    return o`<section class="card"><h2>${this.tr("source_overview")}</h2><div class="zone-fields">${this.visibleZones(e).map((t) => o`<div><h3>${t.name || t.id}</h3><span>${t.floor ? this.tr(t.floor) : this.tr("unassigned")}</span>${Object.entries(t.samples ?? {}).filter(([, s]) => s.sources.length).map(([s, i]) => o`<p class="muted">${this.tr(s)}: ${i.valid_sources}/${i.sources.length} · ${this.num(i.spread, s === "temperature" ? "°C" : s === "co2" ? "ppm" : s === "voc" ? "µg/m³" : "%")} ${this.tr("spread")}</p>`)}</div>`)}</div></section>`;
  }
  practiceView(e) {
    return o`<section class="card"><h2>${this.tr("practice")}</h2><p>${this.tr("practice_help")}</p><div class="zone-fields">${["sent", "accepted", "skipped", "expired"].map((t) => {
      const s = e.practice?.[t];
      return o`<div class="stat"><span>${this.tr("practice_" + t)}</span><strong>${s?.verified ? this.clock(s.at) + (s.via ? " · " + this.reason(s.via) : "") : this.tr("not_tested")}</strong></div>`;
    })}</div><p class="muted">${this.tr("phone_delivery_meaning")}</p></section>`;
  }
  auditView(e) {
    return o`${this.practiceView(e)}<section class="card"><h2>${this.tr("action_verification")}</h2>${e.action_audit?.length ? o`<div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("desired")}</th><th>${this.tr("actual")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${[...e.action_audit].reverse().map((t) => o`<tr><td>${this.clock(t.sent_at * 1e3)}</td><td>${e.zones.find((s) => s.id === t.zone)?.name ?? t.zone}</td><td>${this.num(t.requested)}</td><td>${this.num(t.actual)}</td><td>${this.reason(t.status)}</td></tr>`)}</tbody></table></div>` : o`<p>${this.tr("no_physical_actions")}</p>`}</section>${e.shower_history?.length ? o`<section class="card"><h2>${this.tr("shower_history")}</h2>${[...e.shower_history].reverse().slice(0, 10).map((t) => o`<p>${e.zones.find((s) => s.id === t.zone)?.name ?? t.zone} · ${this.clock(t.started * 1e3)} · ${this.tr("peak")}: ${this.num(t.peak, "%")} · ${this.tr("drying_time")}: ${this.num(t.dry_minutes, "min")} · ${this.reason(t.origin)} · ${this.reason(t.reason ?? "learning")}</p>`)}</section>` : l}`;
  }
  maintenanceView(e) {
    return o`<section class="card"><h2>${this.tr("maintenance")}</h2>${e.maintenance?.length ? e.maintenance.map((t) => o`<p class="banner">${this.reason(t.code)} · ${t.entity ? this.entityName(t.entity) : e.zones.find((s) => s.id === t.zone)?.name ?? ""}${t.minutes !== void 0 ? o` · ${this.num(t.minutes, "min")}` : l}</p>`) : o`<p class="good">${this.tr("no_maintenance")}</p>`}</section>`;
  }
  referenceView(e) {
    const t = e.reference;
    return o`<section class="card"><h2>${this.tr("reference_comparison")}</h2><p>${this.tr("reference_help")}</p><p>${this.reason(t?.reason ?? "learning")} · ${t?.qualified_days ?? 0}/${t?.required_days ?? 15} ${this.tr("qualified_days")}</p>${t?.comparison ? o`<div class="grid">${this.metric(this.tr("observed"), t.comparison.observed, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference"), t.comparison.reference, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference_difference"), t.comparison.difference, t.comparison.unit ?? "m³")}</div><p class="muted">${t.comparison.day} · ${this.tr("reference_before")}: ${t.comparison.reference_before} · ${this.tr("reference_band")}: ${this.num(t.comparison.low)}–${this.num(t.comparison.high, t.comparison.unit ?? "m³")}</p>` : l}${t?.backtest ? o`<p class="muted">${this.tr("walk_forward")}: ${t.backtest.days} ${this.tr("days")} · MAE ${this.num(t.backtest.mae, "m³")}</p>` : l}
 ${e.daily_coverage?.length ? o`<h3>${this.tr("data_coverage")}</h3><div class="table-scroll"><table><thead><tr><th>${this.tr("day")}</th><th>${this.tr("meter_coverage")}</th><th>${this.tr("weather_coverage")}</th><th>${this.tr("context_coverage")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${e.daily_coverage.map((s) => o`<tr><td>${s.day}</td><td>${this.num(s.meter_coverage * 100, "%")}</td><td>${this.num(s.weather_coverage * 100, "%")}</td><td>${this.num(s.context_coverage * 100, "%")}</td><td>${this.tr(s.complete ? "complete" : "partial")}</td></tr>`)}</tbody></table></div>` : l}
 ${e.stage_models && Object.keys(e.stage_models).length ? o`<h3>${this.tr("stage_power")}</h3>${Object.entries(e.stage_models).map(([s, i]) => o`<p>${s}% · ${this.num(i.watts, "W")} · ${this.num(i.covered_minutes, "min")} · ${this.tr(i.ready ? "ready" : "not_ready")}</p>`)}` : l}</section>`;
  }
  advancedZone(e, t) {
    const s = e.schedule ?? [];
    return o`<details class="advanced-zone"><summary>${this.tr("planning_and_ownership")}</summary><div class="zone-fields">
 <label>${this.tr("zone_calendar")}${this.entityPicker(e.calendar, ["calendar"], (i) => this.updateZone(t, "calendar", i))}</label>
 <label>${this.tr("calendar_policy")}<select @change=${(i) => this.updateZone(t, "calendar_policy", i.target.value)}>${["observe", "away", "comfort"].map((i) => o`<option value=${i} .selected=${(e.calendar_policy ?? "observe") === i}>${this.reason(i)}</option>`)}</select></label>
 <label>${this.tr("planned_return")}<input type="datetime-local" .value=${$e(String(e.planned_return ?? ""), this.settingsView?.timezone ?? "UTC")} @change=${(i) => this.updateZone(t, "planned_return", i.target.value)}></label>
 <label>${this.tr("return_target")}<input type="number" min="5" max=${32} step="0.5" .value=${String(e.return_target ?? 20)} @change=${(i) => this.updateZone(t, "return_target", Number(i.target.value))}></label>
 ${e.actuator ? o`<label>${this.tr("external_controller")}<select @change=${(i) => this.updateZone(t, "external_controller", i.target.value)}>${["unknown", "none", "node_red", "other"].map((i) => o`<option value=${i} .selected=${(e.external_controller ?? "unknown") === i}>${this.reason(i)}</option>`)}</select></label><label><input type="checkbox" .checked=${e.ownership_reviewed === !0} @change=${(i) => this.updateZone(t, "ownership_reviewed", i.target.checked)}> ${this.tr("ownership_reviewed")}</label>` : l}
 </div><p class="muted">${this.tr("calendar_help")} ${this.tr("ownership_help")}</p><h3>${this.tr("weekly_schedule")}</h3>
 ${s.map((i, n) => o`<div class="schedule-row"><div class="actions">${["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map((a, u) => o`<label><input type="checkbox" .checked=${i.days.includes(u)} @change=${(d) => this.updateZone(t, "schedule", s.map((h, m) => m === n ? { ...h, days: d.target.checked ? [...h.days, u].sort() : h.days.filter((p) => p !== u) } : h))}>${this.tr(a)}</label>`)}</div><div class="zone-fields"><label>${this.tr("from")}<input type="time" .value=${i.start} @change=${(a) => this.updateSchedule(t, n, "start", a.target.value)}></label><label>${this.tr("until")}<input type="time" .value=${i.end} @change=${(a) => this.updateSchedule(t, n, "end", a.target.value)}></label><label>${this.tr("desired")}<input type="number" min="5" max=${32} step="0.5" .value=${String(i.target)} @change=${(a) => this.updateSchedule(t, n, "target", Number(a.target.value))}></label></div><button @click=${() => this.updateZone(t, "schedule", s.filter((a, u) => u !== n))}>${this.tr("remove")}</button></div>`)}
 <button @click=${() => this.updateZone(t, "schedule", [...s, { days: [0, 1, 2, 3, 4], start: "06:30", end: "21:00", target: 20 }])}>${this.tr("add_schedule")}</button></details>`;
  }
  updateSchedule(e, t, s, i) {
    const n = this.zones()[e].schedule ?? [];
    this.updateZone(e, "schedule", n.map((a, u) => u === t ? { ...a, [s]: i } : a));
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
    return o`<section class="card"><div class="row"><h2>${this.tr("setup_wizard")}</h2><button @click=${() => this.wizardStep = -1}>${this.tr("all_settings")}</button></div><div class="actions">${["wizard_sources", "wizard_zones", "wizard_owners", "wizard_check", "wizard_review"].map((e, t) => o`<button class=${this.wizardStep === t ? "primary" : ""} @click=${() => {
      this.wizardStep = t, t === 4 && this.previewSettings();
    }}>${t + 1}. ${this.tr(e)}</button>`)}</div><p>${this.tr("wizard_unsaved")}</p>
 ${this.wizardStep === 1 ? o`<h3>${this.tr("discovered_rooms")}</h3>${this.setupView?.candidates?.map((e) => o`<div class="stat"><span>${e.name} · ${e.temperature_sources.length} ${this.tr("temperature")} · ${e.humidity_sources.length} ${this.tr("humidity")}</span><button ?disabled=${this.zones().some((t) => t.id === e.id)} @click=${() => this.change("zones", [...this.zones(), { id: e.id, name: e.name, area: e.area, temperature_sources: e.temperature_sources, humidity_sources: e.humidity_sources, co2_sources: e.co2_sources, voc_sources: e.voc_sources, actuator: e.actuators.length === 1 ? e.actuators[0] : "", control_enabled: !1, external_controller: "unknown", ownership_reviewed: !1 }])}>${this.tr("add")}</button></div>`) ?? this.tr("no_candidates")}` : l}
 ${this.wizardStep === 3 && this.data ? this.overview(this.data) : l}${this.wizardStep === 4 ? this.impactView() : l}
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
    return e ? o`<section class="card"><h2>${this.tr("settings_impact")}</h2><p>${e.effects.map((t) => this.reason(t)).join(" · ")}</p>${e.changes.map((t) => o`<p><b>${this.settingsView?.fields.find((s) => s.key === t.key)?.label[this.lang] ?? t.key}</b>: ${this.settingValue(t.before)} → ${this.settingValue(t.after)}</p>`)}${e.changes.length ? l : o`<p>${this.tr("no_changes")}</p>`}</section>` : l;
  }
  visibleZones(e) {
    return e.zones.filter((t) => !this.floorFilter || t.floor === this.floorFilter);
  }
  floorChoice() {
    return o`<label class="search">${this.tr("display_floor")}<select .value=${this.floorFilter} @change=${(e) => this.floorFilter = e.target.value}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((e) => o`<option value=${e} .selected=${this.floorFilter === e}>${this.tr(e || "all_floors")}</option>`)}</select></label>`;
  }
  plan(e) {
    return o`${this.floorChoice()}${this.overview(e)}<div class="grid">${this.metric(this.tr("outside"), e.outside, "°C")}${this.metric(this.tr("price"), e.price, "€/m³")}${this.metric(this.tr("presence"), e.presence)}${this.metric(this.tr("shower"), e.shower)}${e.electricity_source === "zephyr" ? this.metric(this.tr("electricity_zephyr"), e.electricity_price, "€/kWh") : l}</div>
  <div class="row"><h2>${this.tr("table")}</h2><div class="actions">${[24, 48, 72].map((t) => o`<button class=${t === this.hours ? "primary" : ""} @click=${() => this.hours = t}>${t} h</button>`)}</div></div>
  ${e.zones.length ? this.visibleZones(e).map((t) => o`<article class="card"><div class="row"><div><h2>${t.name || t.id}</h2>${t.floor ? o`<span class="muted">${this.tr(t.floor)}</span>` : l}<div class="muted">${this.num(t.temperature, "°C")} · ${this.num(t.humidity, "%")} · ${this.num(t.co2, "ppm")}</div></div><span class="pill">${this.reason(t.decision.reason)}</span></div>
   <thermis-timeline .timezone=${e.timezone ?? "UTC"} .history=${e.history} .forecast=${t.forecast} .zone=${t.id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"temperature"} .locale=${this.lang}></thermis-timeline>
   <div class="legend"><span><i class="line"></i>${this.tr("observed")}</span><span><i class="line dash"></i>${this.tr("predicted")}</span><span>${this.tr("desired")}: ${this.num(t.decision.desired, "°C")}</span></div>
   <p class="muted">${t.forecast.length ? this.tr("forecast_disclaimer") : this.tr("forecast_missing")}</p>${this.zoneInsights(t)}</article>`) : o`<p class="card empty">${this.tr("empty")}</p>`}
   ${e.tariffs.map((t) => o`<p class="muted">${this.tr("tariff_period")}: ${new Date(t.start).toLocaleString(this.lang)} → ${new Date(t.end).toLocaleString(this.lang)}</p>`)}`;
  }
  control(e) {
    return o`${this.authority(e)}${this.floorChoice()}<p class="banner">${e.armed ? this.tr("active_control_notice") : this.tr("mode_notice")} ${this.tr("manual")}</p>${this.visibleZones(e).map((t) => o`<section class="card"><div class="row"><h2>${t.name || t.id}</h2>${t.floor ? o`<span class="muted">${this.tr(t.floor)}</span>` : l}<span class="pill">${this.reason(t.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr("actual"), t.decision.actual, "°C")}${this.metric(this.tr("desired"), t.decision.desired, "°C")}</div><p>${this.reason(t.decision.reason)}</p>${t.actuator?.startsWith("climate.") ? o`<thermis-manual-thermostat .hass=${this.hass} .entity=${t.actuator}></thermis-manual-thermostat>` : l}${this.sourceSummary(t)}${this.zoneInsights(t)}${this.hass?.user?.is_admin ? o`<button ?disabled=${this.busy} @click=${() => this.mutate("test_proposal", { zone: t.id })}>${this.tr("test_notification")}</button>` : l}
  <div class="stat"><span>${this.tr("humidity")}</span><span>${this.num(t.humidity, "%")} · ${this.num(t.absolute_humidity, "g/m³")}</span></div><div class="stat"><span>${this.tr("co2")} / ${this.tr("voc")}</span><span>${this.num(t.co2, "ppm")} / ${this.num(t.voc, "µg/m³")}</span></div>
  ${t.heat_loss_w_estimated !== null && t.heat_loss_w_estimated !== void 0 ? o`<div class="stat"><span>${this.tr("heat_loss")}</span><span>${this.num(t.heat_loss_w_estimated, "W")}</span></div>` : l}
  ${t.rates ? Object.entries(t.rates).map(([s, i]) => o`<p class="muted">${this.tr("model")} · ${s}: ${this.num(i.value, "°C/h")} · ${i.samples} ${this.tr("samples")} · ${this.tr(i.ready ? "ready" : "not_ready")}</p>`) : l}
  ${this.hass?.user?.is_admin ? o`<form class="control-row" @submit=${(s) => {
      s.preventDefault();
      const i = new FormData(s.target);
      this.mutate("override", { zone: t.id, value: Number(i.get("value")), minutes: Number(i.get("minutes")) });
    }}><label>${this.tr("override")}<input name="value" type="number" step="0.5" min=${5} max=${32} .value=${String(t.decision.desired ?? 20)} required></label><label>${this.tr("minutes")}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr("apply")}</button><button type="button" @click=${() => this.mutate("clear_override", { zone: t.id })}>${this.tr("clear")}</button></form>` : l}</section>`)}${this.auditView(e)}`;
  }
  savings(e) {
    return o`<div class="grid">${this.metric(this.tr("consumption"), e.totals.amount_observed_today, "m³")}${this.metric(this.tr("cost"), e.totals.cost_observed_today, "€")}</div>${this.referenceView(e)}<section class="card"><p>${this.tr("coverage")}</p><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "csv" });
        J(g + "-intervals.csv", t.csv, "text/csv");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("csv")}</button></section>`;
  }
  entityPicker(e, t, s, i = !1, n) {
    return o`<ha-selector .hass=${this.hass} .selector=${{ entity: { domain: t, ...n ? { device_class: n } : {}, multiple: i } }} .value=${e ?? (i ? [] : "")} @value-changed=${(a) => {
      a.stopPropagation(), s(a.detail.value ?? (i ? [] : ""));
    }}></ha-selector>`;
  }
  field(e) {
    const t = this.draft[e.key], s = e.label[this.lang], i = e.kind === "entity" ? this.entityPicker(t, e.domains ?? [], (n) => this.change(e.key, n)) : e.key === "notification_service" ? o`<select aria-label=${s} .value=${String(t ?? "")} @change=${(n) => this.change(e.key, n.target.value)}><option value="" .selected=${!t}>${this.tr("panel_only")}</option>${this.settingsView?.notification_services?.map((n) => o`<option value=${n} .selected=${t === n}>${n.replace("notify.mobile_app_", "")}</option>`)}</select>` : e.kind === "boolean" ? o`<input type="checkbox" aria-label=${s} .checked=${!!t} @change=${(n) => this.change(e.key, n.target.checked)}>` : e.kind === "select" ? o`<select aria-label=${s} .value=${String(t ?? "")} @change=${(n) => this.change(e.key, n.target.value)}>${e.options?.map((n) => o`<option value=${n} .selected=${t === n}>${this.reason(n)}</option>`)}</select>` : o`<div><input aria-label=${s} type=${e.kind === "time" ? "time" : e.kind === "datetime" ? "datetime-local" : e.kind === "number" ? "number" : "text"} step=${e.kind === "number" ? "any" : l} min=${e.minimum ?? l} max=${e.maximum ?? l} .value=${e.kind === "datetime" ? $e(String(t ?? ""), this.settingsView?.timezone ?? this.data?.timezone ?? "UTC") : String(t ?? "")} @change=${(n) => {
      const a = n.target.value;
      this.change(e.key, e.kind === "number" ? vl(a, this.lang) : a);
    }}>${e.kind === "datetime" ? o`<small class="muted">${this.settingsView?.timezone ?? this.data?.timezone ?? "UTC"} · ${this.tr("date_example")}</small>` : l}</div>`;
    return o`<div class="field"><label>${s}<div class="muted">${e.unit ?? ""}</div></label>${i}<details><summary aria-label=${this.tr("help")}>i</summary><p>${e.help[this.lang]}<br>${this.tr("recommended")}: ${String(e.default)} ${e.unit ?? ""}${e.minimum !== void 0 ? o`<br>${this.tr("allowed")}: ${e.minimum}–${e.maximum} ${e.unit ?? ""}` : l}</p></details></div>`;
  }
  zoneEditor(e, t) {
    return o`<div class="zone-editor"><div class="row"><h3>${String(e.name || e.id)}</h3><button @click=${() => this.change("zones", this.zones().filter((s, i) => i !== t).map((s) => ({ ...s, control_zones: (s.control_zones ?? []).filter((i) => i !== e.id) })))}>${this.tr("remove")}</button></div><div class="zone-fields">
  <label>${this.tr("name")}<input .value=${String(e.name ?? "")} @change=${(s) => this.updateZone(t, "name", s.target.value)}></label>
  <label>${this.tr("floor")}<select .value=${String(e.floor ?? "")} @change=${(s) => this.updateZone(t, "floor", s.target.value)}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((s) => o`<option value=${s} .selected=${(e.floor ?? "") === s}>${this.tr(s || "unassigned")}</option>`)}</select></label>
  <label><input type="checkbox" .checked=${e.control_enabled !== !1} @change=${(s) => this.updateZone(t, "control_enabled", s.target.checked)}> ${this.tr("control_enabled")}</label>
  ${["temperature", "humidity", "co2", "voc"].map((s) => o`<label>${this.tr(s)}${this.entityPicker(e[s + "_sources"] ?? (e[s] ? [e[s]] : []), ["sensor"], (i) => {
      this.updateZone(t, s + "_sources", i), this.updateZone(t, s, "");
    }, !0, s === "voc" ? void 0 : s === "co2" ? "carbon_dioxide" : s)}</label>`)}
  <label>${this.tr("aggregation")}<select .value=${String(e.aggregation ?? "mean")} @change=${(s) => this.updateZone(t, "aggregation", s.target.value)}>${["mean", "median"].map((s) => o`<option value=${s} .selected=${(e.aggregation ?? "mean") === s}>${this.tr(s)}</option>`)}</select></label>
  <label>${this.tr("minimum_sources")}<input type="number" min="1" max="20" .value=${String(e.minimum_sources ?? 1)} @change=${(s) => this.updateZone(t, "minimum_sources", Number(s.target.value))}></label>
  <label>${this.tr("actuator")}${this.entityPicker(e.actuator, ["climate"], (s) => this.updateZone(t, "actuator", s))}</label>
  <label>${this.tr("window")}${this.entityPicker(e.window, ["binary_sensor", "input_boolean"], (s) => this.updateZone(t, "window", s))}</label>
  ${l}
  ${l}
  </div><details><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("source_age_help")}</p><div class="zone-fields">${[...new Set(["temperature", "humidity", "co2", "voc"].flatMap((s) => e[s + "_sources"] ?? (e[s] ? [e[s]] : [])))].map((s) => o`<label>${this.entityName(s)}<small class="muted">${s}</small><input type="number" min="60" max="86400" .value=${String(e.source_max_age?.[s] ?? this.draft.stale_seconds ?? 900)} @change=${(i) => this.updateZone(t, "source_max_age", { ...e.source_max_age ?? {}, [s]: Number(i.target.value) })}></label>`)}</div></details>${this.advancedZone(e, t)}</div>`;
  }
  entityName(e) {
    return String(this.hass?.states[e]?.attributes.friendly_name ?? e);
  }
  versionCheck() {
    const e = this.hass?.states["update." + g], t = e?.attributes;
    return o`<p class="muted">${this.tr("installed")}: ${this.data?.version ?? "—"} · ${t ? o`${this.tr("latest")}: ${String(t.latest_version ?? "—")} · ${this.tr(e?.state === "on" ? "update_available" : "up_to_date")}` : this.tr("version_unavailable")} <a href="/config/marketplace">Marketplace</a>${typeof t?.release_url == "string" && t.release_url.startsWith("https://github.com/remb0/") ? o` · <a href=${t.release_url} target="_blank" rel="noopener">${this.tr("release_notes")}</a>` : l}</p>`;
  }
  authority(e) {
    return o`<section class="card"><h2>${this.tr("armed")}</h2><p class="muted">${this.tr("authority_help")}</p>${this.hass?.user?.is_admin ? o`<div class="control-row"><label>${this.tr("armed")}<select .value=${this.selectedControl} @change=${(t) => {
      this.selectedControl = t.target.value, this.controlEdited = !0;
    }}>${["shadow", "without_notifications", "with_notifications"].map((t) => o`<option value=${t} .selected=${this.selectedControl === t}>${this.tr("authority_" + t)}</option>`)}</select></label><button ?disabled=${this.busy} @click=${() => this.mutate("control", { control: this.selectedControl })}>${this.tr("apply")}</button></div>` : l}<p>${this.tr("active_authority")}: ${this.tr("authority_" + (e.control ?? "shadow"))}</p></section>
  ${(e.proposals ?? []).map((t) => o`<section class="card"><h3>${t.simulation ? this.tr("simulation") : this.tr("proposal")} · ${t.name}</h3><p>${this.num(t.value, "°C")} · ${this.tr("expires")}: ${new Date(t.expires * 1e3).toLocaleString(this.lang)}</p>${this.hass?.user?.is_admin ? o`<div class="actions"><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "accept" })}>${this.tr(t.simulation ? "simulate" : "execute")}</button><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "skip" })}>${this.tr("skip")}</button></div>` : l}</section>`)}`;
  }
  sourceSummary(e) {
    return o`${Object.entries(e.samples ?? {}).filter(([, t]) => t.sources.length).map(([t, s]) => o`<details class="source-summary"><summary>${this.tr(t)} · ${s.valid_sources}/${s.sources.length} · ${this.tr("minimum_sources")}: ${s.required_sources} · ${this.tr("source_confidence")}: ${this.num((s.confidence ?? 0) * 100, "%")} · ${this.tr("spread")}: ${this.num(s.spread)}</summary>${s.sources.map((i) => o`<p>${i.name}: ${this.num(i.value)} · ${this.tr(i.included ? "included" : "excluded")} · ${this.tr("sample_age")}: ${this.num(i.age_seconds === null ? null : i.age_seconds / 60, "min")} / ${this.num(i.maximum_age_seconds / 60, "min")} · ${i.flags?.map((n) => this.reason(n)).join(", ") ?? ""}</p>`)}</details>`)}`;
  }
  settings() {
    const e = this.settingsView;
    if (!e) return o`<p>${this.tr("loading")}</p>`;
    const t = [...new Set(e.fields.filter((s) => s.kind !== "zones").map((s) => s.group))];
    return o`${this.wizardStep >= 0 ? this.wizard() : o`<button @click=${() => this.startWizard()}>${this.tr("setup_wizard")}</button>`}${this.impactView()}<div class="actions"><button @click=${() => this.previewSettings()}>${this.tr("preview_changes")}</button><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("settings", this.draft)}>${this.tr("save")}</button><button @click=${() => J(g + "-config.json", JSON.stringify({ domain: g, version: 1, settings: this.draft }, null, 2), "application/json")}>${this.tr("export")}</button><label><button @click=${() => this.renderRoot.querySelector("#import")?.click()}>${this.tr("import_config")}</button><input id="import" type="file" accept="application/json" hidden @change=${async (s) => {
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
  ${(this.wizardStep < 0 || this.wizardStep === 0 ? t : []).map((s) => {
      const i = e.fields.filter((n) => n.group === s && n.kind !== "zones" && (!this.query || (n.label[this.lang] + " " + n.help[this.lang]).toLowerCase().includes(this.query.toLowerCase())));
      return i.length ? o`<section class="card"><h2>${this.tr("groups." + s)}</h2>${i.map((n) => this.field(n))}</section>` : l;
    })}
  ${this.wizardStep < 0 || [1, 2].includes(this.wizardStep) ? o`<section class="card"><h2>${this.tr("zone")}</h2>${this.zones().map((s, i) => this.zoneEditor(s, i))}<button @click=${() => this.change("zones", [...this.zones(), { id: "zone_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12), name: this.tr("default_name") }])}>+ ${this.tr("add")}</button></section>` : l}`;
  }
  diagnostics(e) {
    return o`${this.maintenanceView(e)}${this.practiceView(e)}<section class="card"><h2>${this.tr("diagnostics")}</h2><div class="stat"><span>${this.tr("mode")}</span><strong>${this.reason(e.mode)}</strong></div><div class="stat"><span>${this.tr("armed")}</span><strong>${this.tr("authority_" + (e.control ?? "shadow"))}</strong></div><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "diagnostics" });
        J(g + "-diagnostics.json", JSON.stringify(t, null, 2), "application/json");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("diagnostic_export")}</button></section>
  <section class="card"><h2>${this.tr("issues")}</h2>${e.issues.length ? e.issues.map((t) => o`<p class="banner">${this.tr(t.role ?? "source")} · ${t.entity ? this.entityName(t.entity) : t.zone ?? ""}<br><span class="muted">${this.reason(t.code)}${t.age_seconds !== void 0 ? o` · ${this.tr("sample_age")}: ${this.num(t.age_seconds / 60, "min")} / ${this.num((t.maximum_age_seconds ?? 0) / 60, "min")}` : l}${t.required_sources !== void 0 ? o` · ${t.valid_sources}/${t.required_sources}` : l}</span></p>`) : o`<p class="good">${this.tr("no_issues")}</p>`}</section><section class="card"><h2>${this.tr("events")}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("reason")}</th></tr></thead><tbody>${[...e.events].reverse().map((t) => o`<tr><td>${new Date(t.at).toLocaleString(this.lang)}</td><td>${t.zone ?? "—"}</td><td>${t.code} · ${this.reason(t.reason ?? null)}</td></tr>`)}</tbody></table>${e.events.length ? l : o`<p class="muted">${this.tr("no_events")}</p>`}</div></section>`;
  }
}
function xl() {
  const r = g + "-fonts";
  if (document.getElementById(r)) return;
  const e = document.createElement("style");
  e.id = r, e.textContent = [["Inter", 400, "inter-latin-400-normal.woff2"], ["Inter", 600, "inter-latin-600-normal.woff2"], ["Inter", 700, "inter-latin-700-normal.woff2"], ["Space Grotesk", 700, "space-grotesk-latin-700-normal.woff2"]].map(([t, s, i]) => `@font-face{font-family:'${t}';font-weight:${s};font-display:swap;src:url('/${g}_static/fonts/${i}') format('woff2')}`).join(""), document.head.append(e);
}
xl();
customElements.get(g + "-panel") || customElements.define(g + "-panel", wl);
class kl extends w {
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
    return o`<ha-card header=${g.toUpperCase()}><div style="padding:16px"><p>${O(T(this.hass?.language), this.data?.armed ? "reasons." + this.data.mode : "shadow")}</p>${this.error ? o`<p>${this.error}</p>` : l}${e.map((t) => o`<p><b>${t.name || t.id}</b> · ${t.temperature ?? "—"} °C · ${t.humidity ?? "—"} %<br>${O(T(this.hass?.language), "desired")}: ${t.decision.desired ?? "—"} · ${O(T(this.hass?.language), "reasons." + t.decision.reason)}</p>`)}</div></ha-card>`;
  }
}
customElements.get(g + "-card") || customElements.define(g + "-card", kl);
const Z = window;
Z.customCards = Z.customCards ?? [];
Z.customCards.some((r) => r.type === g + "-card") || Z.customCards.push({ type: g + "-card", name: g.toUpperCase(), description: "Qualified observations and shadow proposals" });
export {
  wl as Panel
};
