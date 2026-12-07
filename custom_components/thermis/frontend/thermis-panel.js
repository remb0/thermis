const Z = globalThis, X = Z.ShadowRoot && (Z.ShadyCSS === void 0 || Z.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Q = /* @__PURE__ */ Symbol(), ne = /* @__PURE__ */ new WeakMap();
let ve = class {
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
const ze = (o) => new ve(typeof o == "string" ? o : o + "", void 0, Q), I = (o, ...e) => {
  const t = o.length === 1 ? o[0] : e.reduce((s, i, n) => s + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + o[n + 1], o[0]);
  return new ve(t, o, Q);
}, Se = (o, e) => {
  if (X) o.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), i = Z.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = t.cssText, o.appendChild(s);
  }
}, ae = X ? (o) => o : (o) => o instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return ze(t);
})(o) : o;
const { is: Ae, defineProperty: Ee, getOwnPropertyDescriptor: Ce, getOwnPropertyNames: je, getOwnPropertySymbols: Ne, getPrototypeOf: De } = Object, q = globalThis, re = q.trustedTypes, Me = re ? re.emptyScript : "", Oe = q.reactiveElementPolyfillSupport, P = (o, e) => o, K = { toAttribute(o, e) {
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
} }, _e = (o, e) => !Ae(o, e), oe = { attribute: !0, type: String, converter: K, reflect: !1, useDefault: !1, hasChanged: _e };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), q.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let C = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = oe) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(e, s, t);
      i !== void 0 && Ee(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: i, set: n } = Ce(this.prototype, e) ?? { get() {
      return this[t];
    }, set(r) {
      this[t] = r;
    } };
    return { get: i, set(r) {
      const d = i?.call(this);
      n?.call(this, r), this.requestUpdate(e, d, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? oe;
  }
  static _$Ei() {
    if (this.hasOwnProperty(P("elementProperties"))) return;
    const e = De(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(P("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(P("properties"))) {
      const t = this.properties, s = [...je(t), ...Ne(t)];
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
      for (const i of s) t.unshift(ae(i));
    } else e !== void 0 && t.push(ae(e));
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
      const n = s.getPropertyOptions(i), r = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : K;
      this._$Em = i;
      const d = r.fromAttribute(t, n.type);
      this[i] = d ?? this._$Ej?.get(i) ?? d, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, i = !1, n) {
    if (e !== void 0) {
      const r = this.constructor;
      if (i === !1 && (n = this[e]), s ??= r.getPropertyOptions(e), !((s.hasChanged ?? _e)(n, t) || s.useDefault && s.reflect && n === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: i, wrapped: n }, r) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? t ?? this[e]), n !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), i === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        const { wrapped: r } = n, d = this[i];
        r !== !0 || this._$AL.has(i) || d === void 0 || this.C(i, void 0, n, d);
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
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[P("elementProperties")] = /* @__PURE__ */ new Map(), C[P("finalized")] = /* @__PURE__ */ new Map(), Oe?.({ ReactiveElement: C }), (q.reactiveElementVersions ??= []).push("2.1.2");
const ee = globalThis, le = (o) => o, L = ee.trustedTypes, ce = L ? L.createPolicy("lit-html", { createHTML: (o) => o }) : void 0, fe = "$lit$", w = `lit$${Math.random().toFixed(9).slice(2)}$`, be = "?" + w, Pe = `<${be}>`, S = document, R = () => S.createComment(""), H = (o) => o === null || typeof o != "object" && typeof o != "function", te = Array.isArray, Te = (o) => te(o) || typeof o?.[Symbol.iterator] == "function", J = `[ 	
\f\r]`, M = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, de = /-->/g, he = />/g, x = RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ue = /'/g, pe = /"/g, ye = /^(?:script|style|textarea|title)$/i, we = (o) => (e, ...t) => ({ _$litType$: o, strings: e, values: t }), a = we(1), f = we(2), j = /* @__PURE__ */ Symbol.for("lit-noChange"), c = /* @__PURE__ */ Symbol.for("lit-nothing"), me = /* @__PURE__ */ new WeakMap(), z = S.createTreeWalker(S, 129);
function ke(o, e) {
  if (!te(o) || !o.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ce !== void 0 ? ce.createHTML(e) : e;
}
const Ve = (o, e) => {
  const t = o.length - 1, s = [];
  let i, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = M;
  for (let d = 0; d < t; d++) {
    const h = o[d];
    let u, m, p = -1, $ = 0;
    for (; $ < h.length && (r.lastIndex = $, m = r.exec(h), m !== null); ) $ = r.lastIndex, r === M ? m[1] === "!--" ? r = de : m[1] !== void 0 ? r = he : m[2] !== void 0 ? (ye.test(m[2]) && (i = RegExp("</" + m[2], "g")), r = x) : m[3] !== void 0 && (r = x) : r === x ? m[0] === ">" ? (r = i ?? M, p = -1) : m[1] === void 0 ? p = -2 : (p = r.lastIndex - m[2].length, u = m[1], r = m[3] === void 0 ? x : m[3] === '"' ? pe : ue) : r === pe || r === ue ? r = x : r === de || r === he ? r = M : (r = x, i = void 0);
    const v = r === x && o[d + 1].startsWith("/>") ? " " : "";
    n += r === M ? h + Pe : p >= 0 ? (s.push(u), h.slice(0, p) + fe + h.slice(p) + w + v) : h + w + (p === -2 ? d : v);
  }
  return [ke(o, n + (o[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class U {
  constructor({ strings: e, _$litType$: t }, s) {
    let i;
    this.parts = [];
    let n = 0, r = 0;
    const d = e.length - 1, h = this.parts, [u, m] = Ve(e, t);
    if (this.el = U.createElement(u, s), z.currentNode = this.el.content, t === 2 || t === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (i = z.nextNode()) !== null && h.length < d; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const p of i.getAttributeNames()) if (p.endsWith(fe)) {
          const $ = m[r++], v = i.getAttribute(p).split(w), k = /([.?@])?(.*)/.exec($);
          h.push({ type: 1, index: n, name: k[2], strings: v, ctor: k[1] === "." ? He : k[1] === "?" ? Ue : k[1] === "@" ? Ie : F }), i.removeAttribute(p);
        } else p.startsWith(w) && (h.push({ type: 6, index: n }), i.removeAttribute(p));
        if (ye.test(i.tagName)) {
          const p = i.textContent.split(w), $ = p.length - 1;
          if ($ > 0) {
            i.textContent = L ? L.emptyScript : "";
            for (let v = 0; v < $; v++) i.append(p[v], R()), z.nextNode(), h.push({ type: 2, index: ++n });
            i.append(p[$], R());
          }
        }
      } else if (i.nodeType === 8) if (i.data === be) h.push({ type: 2, index: n });
      else {
        let p = -1;
        for (; (p = i.data.indexOf(w, p + 1)) !== -1; ) h.push({ type: 7, index: n }), p += w.length - 1;
      }
      n++;
    }
  }
  static createElement(e, t) {
    const s = S.createElement("template");
    return s.innerHTML = e, s;
  }
}
function N(o, e, t = o, s) {
  if (e === j) return e;
  let i = s !== void 0 ? t._$Co?.[s] : t._$Cl;
  const n = H(e) ? void 0 : e._$litDirective$;
  return i?.constructor !== n && (i?._$AO?.(!1), n === void 0 ? i = void 0 : (i = new n(o), i._$AT(o, t, s)), s !== void 0 ? (t._$Co ??= [])[s] = i : t._$Cl = i), i !== void 0 && (e = N(o, i._$AS(o, e.values), i, s)), e;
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
    const { el: { content: t }, parts: s } = this._$AD, i = (e?.creationScope ?? S).importNode(t, !0);
    z.currentNode = i;
    let n = z.nextNode(), r = 0, d = 0, h = s[0];
    for (; h !== void 0; ) {
      if (r === h.index) {
        let u;
        h.type === 2 ? u = new W(n, n.nextSibling, this, e) : h.type === 1 ? u = new h.ctor(n, h.name, h.strings, this, e) : h.type === 6 && (u = new We(n, this, e)), this._$AV.push(u), h = s[++d];
      }
      r !== h?.index && (n = z.nextNode(), r++);
    }
    return z.currentNode = S, i;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class W {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, s, i) {
    this.type = 2, this._$AH = c, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = i, this._$Cv = i?.isConnected ?? !0;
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
    e = N(this, e, t), H(e) ? e === c || e == null || e === "" ? (this._$AH !== c && this._$AR(), this._$AH = c) : e !== this._$AH && e !== j && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Te(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== c && H(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: s } = e, i = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = U.createElement(ke(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === i) this._$AH.p(t);
    else {
      const n = new Re(i, this), r = n.u(this.options);
      n.p(t), this.T(r), this._$AH = n;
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
    for (const n of e) i === t.length ? t.push(s = new W(this.O(R()), this.O(R()), this, this.options)) : s = t[i], s._$AI(n), i++;
    i < t.length && (this._$AR(s && s._$AB.nextSibling, i), t.length = i);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const s = le(e).nextSibling;
      le(e).remove(), e = s;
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
    this.type = 1, this._$AH = c, this._$AN = void 0, this.element = e, this.name = t, this._$AM = i, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = c;
  }
  _$AI(e, t = this, s, i) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) e = N(this, e, t, 0), r = !H(e) || e !== this._$AH && e !== j, r && (this._$AH = e);
    else {
      const d = e;
      let h, u;
      for (e = n[0], h = 0; h < n.length - 1; h++) u = N(this, d[s + h], t, h), u === j && (u = this._$AH[h]), r ||= !H(u) || u !== this._$AH[h], u === c ? e = c : e !== c && (e += (u ?? "") + n[h + 1]), this._$AH[h] = u;
    }
    r && !i && this.j(e);
  }
  j(e) {
    e === c ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class He extends F {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === c ? void 0 : e;
  }
}
class Ue extends F {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== c);
  }
}
class Ie extends F {
  constructor(e, t, s, i, n) {
    super(e, t, s, i, n), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = N(this, e, t, 0) ?? c) === j) return;
    const s = this._$AH, i = e === c && s !== c || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, n = e !== c && (s === c || i);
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
    N(this, e);
  }
}
const Be = ee.litHtmlPolyfillSupport;
Be?.(U, W), (ee.litHtmlVersions ??= []).push("3.3.3");
const Ze = (o, e, t) => {
  const s = t?.renderBefore ?? e;
  let i = s._$litPart$;
  if (i === void 0) {
    const n = t?.renderBefore ?? null;
    s._$litPart$ = i = new W(e.insertBefore(R(), n), n, void 0, t ?? {});
  }
  return i._$AI(o), i;
};
const se = globalThis;
class y extends C {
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
y._$litElement$ = !0, y.finalized = !0, se.litElementHydrateSupport?.({ LitElement: y });
const Le = se.litElementPolyfillSupport;
Le?.({ LitElement: y });
(se.litElementVersions ??= []).push("4.2.2");
class Ge extends y {
  constructor() {
    super(...arguments), this.entities = [], this.cvEntities = [], this.cards = [], this.generation = 0, this.signature = "";
  }
  static {
    this.properties = { hass: { attribute: !1 }, entities: { attribute: !1 }, cvEntities: { attribute: !1 }, cards: { state: !0 } };
  }
  static {
    this.styles = I`:host{display:block}section{margin:18px 0;border:1px solid var(--z-border,#ddd);border-radius:14px;padding:18px}table{width:100%;border-collapse:collapse;font-size:13px;overflow-wrap:anywhere}td,th{text-align:left;padding:9px 5px;border-bottom:1px solid var(--z-border,#ddd)}.scroll{overflow:auto}p{line-height:1.5}.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin-top:16px}`;
  }
  updated(e) {
    for (const s of this.cards) s.hass = this.hass;
    const t = JSON.stringify(this.entities.map((s) => [s, this.hass?.states[s]?.attributes.unit_of_measurement, this.cvEntities.includes(s)]));
    (e.has("entities") || e.has("cvEntities") || e.has("hass")) && t !== this.signature && (this.signature = t, this.loadCards());
  }
  async loadCards() {
    const e = ++this.generation, t = window;
    if (t.loadCardHelpers)
      try {
        const s = await t.loadCardHelpers(), i = /* @__PURE__ */ new Map();
        for (const r of this.entities) {
          const d = this.hass?.states[r]?.attributes.unit_of_measurement;
          if (typeof d == "string" && ["°C", "°F", "%"].includes(d)) {
            const h = (this.cvEntities.includes(r) ? "CV · " : "") + d;
            i.set(h, [...i.get(h) ?? [], r]);
          }
        }
        const n = Array.from(i, ([r, d]) => s.createCardElement({ type: "history-graph", title: `${this.hass?.language?.startsWith("nl") ? "Bronvergelijking" : "Source comparison"} · ${r}`, hours_to_show: 24, entities: d }));
        if (e !== this.generation) return;
        for (const r of n) r.hass = this.hass;
        this.cards = n;
      } catch {
        this.cards = [];
      }
  }
  render() {
    const e = this.hass?.language?.startsWith("nl");
    return this.entities.length ? a`<section><h2>${e ? "Bronnen en aanvullende metingen" : "Sources and supporting measurements"}</h2><p>${e ? "Deze bronnen zijn zichtbaar als context en vergelijking. Alleen de geselecteerde zonebronnen bepalen het regelgemiddelde. Onbekende waarden worden niet door nul vervangen." : "These sources provide context and comparison. Only selected zone sources determine the control aggregate. Unknown values are not replaced with zero."}</p><div class="scroll"><table><thead><tr><th>${e ? "Bron" : "Source"}</th><th>${e ? "Waarde" : "Value"}</th></tr></thead><tbody>${this.entities.map((t) => {
      const s = this.hass?.states[t];
      return a`<tr><td>${String(s?.attributes.friendly_name ?? t)}</td><td>${s?.state ?? "unknown"} ${String(s?.attributes.unit_of_measurement ?? "")}</td></tr>`;
    })}</tbody></table></div><div class="charts">${this.cards}</div></section>` : "";
  }
}
customElements.get("thermis-context-sources") || customElements.define("thermis-context-sources", Ge);
const qe = I`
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
`, Fe = "Plan", Je = "Control", Ye = "Savings", Ke = "Settings", Xe = "Diagnostics", Qe = "Shadow Mode · automatic control off", et = "Refresh", tt = "Connecting to Home Assistant…", st = "Connection failed. Retry or check Diagnostics.", it = "No zones configured. Add sources and zones in Settings.", nt = "Measured history", at = "Prediction", rt = "No qualified prediction yet. Requires weather coverage and enough valid learning samples.", ot = "Outside", lt = "Current tariff", ct = "Presence", dt = "Shower", ht = "Vacation", ut = "Unknown", pt = "Yes", mt = "No", gt = "Temperature", $t = "Humidity", vt = "CO₂", _t = "VOC", ft = "Proposed target", bt = "Actual target", yt = "Reason", wt = "Blocked by", kt = "Temporary proposal", xt = "Duration (minutes)", zt = "Apply", St = "Clear override", At = "Save settings", Et = "Search settings", Ct = "Import configuration", jt = "Restore defaults", Nt = "Zone", Dt = "Add zone", Mt = "Remove", Ot = "Name", Pt = "Actuator", Tt = "Open window", Vt = "Select stages (low to high, comma separated)", Rt = "Number device minimum", Ht = "Number device maximum", Ut = "Area", It = "Device", Wt = "Duration", Bt = "Observed intervals only; this is not a complete day total.", Zt = "Savings are not established yet. Reference model and uncertainty need calibration; no financial claim is made.", Lt = "Observed consumption today", Gt = "Known cost of observed intervals", qt = "Reference method", Ft = "Download CSV", Jt = "Anonymous diagnostics", Yt = "Mode", Kt = "Physical authority", Xt = "Source checks", Qt = "Decision and action log", es = "Automatic control off", ts = "No configured-source issues detected.", ss = "No action requests recorded.", is = "Now", ns = "Source", as = "Information", rs = "Unit", os = "Initial value", ls = "Allowed range", cs = "Configuration imported in Shadow Mode.", ds = "Settings saved. Physical authority remains disabled.", hs = "Request failed", us = "Restore defaults? Source selections and zones will be cleared. History remains stored.", ps = "No loaded integration entry. Add the integration under Devices & services.", ms = "Future", gs = "Past", $s = "Estimated sensible heat loss", vs = "Outdoor air is drier", _s = "Thermal learning", fs = "samples", bs = "Ready", ys = "Not ready", ws = "Observations and proposals", ks = "Beta · observe and validate", xs = "Tariff validity", zs = "Available weather forecast", Ss = "Existing manual override has priority.", As = "New zone", Es = "Changing mode never arms physical control in this beta.", Cs = "Prediction is a simplified model, not an observed outcome. The band describes empirical rate spread.", js = { comfort: "Comfort period", night: "Night setback", away: "Confirmed absence", vacation: "Vacation", manual_override: "Manual override", summer: "Summer mode", open_window: "Open window", frost: "Frost protection", missing_temperature: "Temperature unavailable", air_quality: "Air quality priority", shower_or_humidity: "Shower, cooking or humidity demand", drying: "Drying in progress", dry: "Dry conditions confirmed", base_ventilation: "Necessary base ventilation", missing_sensors: "Sensor failure fallback", boost_limit_check_sensors: "Boost timer limit: check sensors", minimum_switch_interval: "Minimum switching interval", shadow: "Shadow mode", monitoring: "Monitoring", paused: "Paused", not_armed: "Physical authority not granted", advice: "Advice", automatic: "Automatic", sensor_unavailable_or_stale: "Missing or stale measurement", competing_controller: "Another controller owns this actuator", entity: "Sensor or manual price", zephyr: "ZEPHYR · all-in quarter prices", source_missing: "Source does not exist", source_unavailable: "Source unknown or unavailable", source_invalid: "Invalid value or unit", source_timestamp_invalid: "Invalid sample time", source_stale: "Last report too old", insufficient_sources: "Insufficient valid sources", analysis_only: "Observation only · excluded from control", simulation: "Simulation recorded", skipped: "Skipped", approval_required: "Awaiting choice", zephyr_current_price_missing: "ZEPHYR has no valid current price", zephyr_not_loaded_or_ambiguous: "No unique loaded ZEPHYR instance", zephyr_prices_invalid: "ZEPHYR price format unusable", notification_service_unavailable: "Phone notification service unavailable; use panel", notification_delivery_failed: "Phone notification failed; use panel", service_failed: "Service failed; authority revoked", source_jump: "Sudden measurement jump", source_flatline_suspected: "Unchanged for a long time; check source", source_outlier: "Outlier against agreeing peers", source_disagreement: "Sources disagree", shared_physical_source: "Same device; not counted twice", sustained_source_outage: "Sustained source outage", manual_control: "Manual control temporarily has priority", manual_user: "Manual user action", external_or_device: "External system or device control", none: "No external controller declared", unknown: "Unknown; review first", node_red: "Node-RED (declared)", other: "Other external system (declared)", observation_only: "Observation only", weekly_schedule: "Weekly schedule", predictive_start: "Learned preheating", predictive_stop: "Learned early stop", learning: "Learning", insufficient_response_samples: "More heating and cooling samples needed", insufficient_temperature_spread: "More temperature variation needed", model_not_identifiable: "Model parameters not yet identifiable", response_coefficients_unphysical: "Model does not yet satisfy physical constraints", heating: "Heating", loss: "Heat loss", wind_loss: "Wind-dependent loss", cloud_solar_proxy: "Solar proxy from clouds", insufficient_drying_samples: "More qualified drying observations needed", drying_conditions_changed: "Fan stage or observation coverage changed", drying_trend_unreliable: "No reliable drying trend yet", no_drying_episode: "No suitable wet episode yet", observed_drying: "Expected drying at current observed fan stage", shower_sensor: "Existing shower detection", humidity_inferred: "Inferred from humidity; shower not proven", observation_gap: "Observation gap", episode_timeout: "Episode exceeded four hours; check conditions", drying_slower_than_reference: "Drying slower than learned reference", ventilator_power_anomaly: "Abnormal power at the same fan stage", insufficient_complete_days: "Not enough complete comparable days", outliers_reduce_coverage: "Insufficient days after outlier checking", no_fit: "No usable reference model yet", nonpositive_slope: "Reference model not plausible yet", learn_stage_power_first: "Learning fan power by stage", phone: "Phone", panel: "Panel", pending: "Awaiting feedback", confirmed: "Actual target confirmed", unconfirmed: "Target not confirmed; check device", failed: "Service failed", authority_revoked: "Automatic authority will be revoked", existing_controllers_retained: "Existing controllers are retained", recorded_history_retained: "Recorded history is retained", learning_context_changed: "Model context changes; recalibration required", observe: "Observe only", planned_return: "Planned return", calendar: "Calendar", manual_operations: "Manual operations", manual_raised_with_advice: "Raised manually with advice", manual_raised_without_advice: "Raised manually without advice", proposals: "Advice proposals", accepted: "Accepted", expired: "No response / expired", external_journal_writer: "Another journal or export writer is active", export_outcome_uncertain: "Export receipt uncertain; verify worksheet", thermostat_program: "Thermostat programme", thermostat_program_off: "Thermostat programme · off", tariff_unavailable: "Tariff is not available yet", tariff_source_missing: "The selected tariff source is missing", tariff_unit_invalid: "The tariff source has an invalid unit", tariff_source_unavailable: "The tariff source is unavailable; no price is assumed", tariff_validity_unknown: "The tariff validity period is unknown or expired", tariff_value_invalid: "The tariff source has no valid amount" }, Ns = "Floor", Ds = "Ground floor", Ms = "First floor", Os = "Attic", Ps = "Unassigned", Ts = "Use this zone for control", Vs = "Control using these zones", Rs = "Empty selection: all enabled zones participate.", Hs = "Combine sensors", Us = "Mean", Is = "Median", Ws = "Minimum valid sources", Bs = "Maximum age per source in seconds. Stale or invalid sources are excluded. The average requires a quorum of valid sources. A high local humidity or CO₂ peak retains priority.", Zs = "Example: 20 Dec 2026 08:00. Start and end required; nonexistent or ambiguous DST times are rejected.", Ls = "Choices in this panel only", Gs = "Installed", qs = "Latest", Fs = "Update available", Js = "Up to date", Ys = "Marketplace version check unavailable", Ks = "Release notes", Xs = "Authority applies to this session. Restart, mode or configuration changes revoke it. Notifications require Execute before control. Shadow test choices remain simulations.", Qs = "Shadow Mode · simulation only", ei = "Physical control without notifications", ti = "Physical control with actionable notifications", si = "Active choice", ii = "Proposal", ni = "Shadow test", ai = "Simulate", ri = "Execute", oi = "Skip", li = "Expires", ci = "Test actionable notification (simulation)", di = "Included", hi = "Excluded", ui = "Sample age / allowed", pi = "Electricity · ZEPHYR", mi = "Physical control is enabled with the selected authority.", gi = "Display floor", $i = "All floors", vi = "Source confidence (lowest)", _i = "Manual control until", fi = "Next planned target", bi = "Preheat lead", yi = "Room response", wi = "Drying model", ki = "completed wet episodes", xi = "Learned drying time", zi = "Forecast validation", Si = "Within uncertainty band", Ai = "Controller/owner", Ei = "Reviewed", Ci = "Not reviewed", ji = "Possible controllers", Ni = "Resume program", Di = "Sources by room and floor", Mi = "spread", Oi = "Notification practice test", Pi = "Use a zone notification test. Simulate and Skip never change devices. Let a test expire too. Phone interaction is verified only after a response arrives from the phone.", Ti = "Submitted to notification service", Vi = "Simulation chosen", Ri = "Skip chosen", Hi = "Expired proposal", Ui = "Not tested", Ii = "A successful notify call does not prove receipt on the phone. Panel and phone choices are recorded separately.", Wi = "Proposed and observed execution", Bi = "Status", Zi = "No automatic device commands have been sent. Manual control is tracked separately.", Li = "Shower and wet episode history", Gi = "Peak", qi = "Drying time", Fi = "Consumption and reference", Ji = "Only complete days with sufficient meter, weather and context coverage qualify. Reference training uses earlier days with comparable presence and comfort. A difference is not proven savings; without a reference consumption profile the euro difference remains unknown.", Yi = "qualified days", Ki = "Reference difference", Xi = "Reference before", Qi = "Reference uncertainty band", en = "Validation without future training data", tn = "days", sn = "Day", nn = "Daily data coverage", an = "Meter", rn = "Weather", on = "Presence/comfort", ln = "Complete", cn = "Partial", dn = "Observed power by ventilation stage", hn = "Weekly schedule, return and ownership", un = "Calendar for this zone", pn = "Meaning of active calendar event", mn = "Planned return", gn = "Return target", $n = "External controller", vn = "I reviewed this device’s controller ownership", _n = "Observe-only is the default. An event means absence or comfort only when explicitly selected here. Dates use the Home Assistant timezone.", fn = "Existing HA actions are checked by entity, group, device, area, floor and label. Declare Node-RED and other external systems yourself; unreviewed ownership blocks automatic control.", bn = "Zone weekly schedule", yn = "Add schedule interval", wn = "From", kn = "Until", xn = "Mon", zn = "Tue", Sn = "Wed", An = "Thu", En = "Fri", Cn = "Sat", jn = "Sun", Nn = "Setup wizard", Dn = "All settings", Mn = "Sources", On = "Rooms", Pn = "Controllers", Tn = "Source checks", Vn = "Impact", Rn = "The wizard proposes settings and enables nothing. Save explicitly to persist changes; automatic control remains off after saving.", Hn = "Discovered rooms and sources", Un = "No suitable room sources found", In = "Previous", Wn = "Next", Bn = "items", Zn = "Settings impact", Ln = "Preview changes", Gn = "No changes", qn = "Maintenance and attention", Fn = "No maintenance signals from available observations.", Jn = "Thermostat · manual control", Yn = "This card controls the existing thermostat directly when you change a setting. Automatic THERMIS control is separate. Manual changes take priority.", Kn = "Manual target", Xn = "Set existing thermostat", Qn = "Water consumption and shower", ea = "This is the whole-house water meter, not a dedicated shower measurement. The chart shows flow and both shower sources.", ta = "Water today", sa = "Water flow", ia = "Shower text status", na = "Shower detection", aa = { general: "General", advanced: "Advanced", sources: "Sources", tariffs: "Tariffs", comfort: "Comfort and planning", model: "Learning and reference", zones: "Zones", ventilation: "Ventilation", drying: "Drying", air_quality: "Air quality", physics: "House and airflow", airflow: "Airflow", safety: "Safety", journal: "Gas journal and export", previous_model: "Compare previous models", arrival: "Arrival and previous thermostat programme" }, ra = {
  plan: Fe,
  control: Je,
  savings: Ye,
  settings: Ke,
  diagnostics: Xe,
  shadow: Qe,
  refresh: et,
  loading: tt,
  error: st,
  empty: it,
  observed: nt,
  predicted: at,
  forecast_missing: rt,
  outside: ot,
  price: lt,
  presence: ct,
  shower: dt,
  vacation: ht,
  unknown: ut,
  yes: pt,
  no: mt,
  temperature: gt,
  humidity: $t,
  co2: vt,
  voc: _t,
  desired: ft,
  actual: bt,
  reason: yt,
  blocked: wt,
  override: kt,
  minutes: xt,
  apply: zt,
  clear: St,
  save: At,
  search: Et,
  export: "Export configuration",
  import_config: Ct,
  reset: jt,
  zone: Nt,
  add: Dt,
  remove: Mt,
  name: Ot,
  actuator: Pt,
  window: Tt,
  select_options: Vt,
  number_min: Rt,
  number_max: Ht,
  area: Ut,
  device: It,
  duration: Wt,
  coverage: Bt,
  no_savings: Zt,
  consumption: Lt,
  cost: Gt,
  reference: qt,
  csv: Ft,
  diagnostic_export: Jt,
  mode: Yt,
  armed: Kt,
  issues: Xt,
  events: Qt,
  safe: es,
  no_issues: ts,
  no_events: ss,
  now: is,
  source: ns,
  help: as,
  unit: rs,
  recommended: os,
  allowed: ls,
  imported: cs,
  saved: ds,
  failed: hs,
  confirm_reset: us,
  no_entry: ps,
  future: ms,
  past: gs,
  heat_loss: $s,
  drying: vs,
  model: _s,
  samples: fs,
  ready: bs,
  not_ready: ys,
  table: ws,
  beta: ks,
  tariff_period: xs,
  weather: zs,
  manual: Ss,
  default_name: As,
  mode_notice: Es,
  forecast_disclaimer: Cs,
  reasons: js,
  floor: Ns,
  begane_grond: Ds,
  eerste_verdieping: Ms,
  zolder: Os,
  unassigned: Ps,
  control_enabled: Ts,
  control_zones: Vs,
  all_when_empty: Rs,
  aggregation: Hs,
  mean: Us,
  median: Is,
  minimum_sources: Ws,
  source_age_help: Bs,
  date_example: Zs,
  panel_only: Ls,
  installed: Gs,
  latest: qs,
  update_available: Fs,
  up_to_date: Js,
  version_unavailable: Ys,
  release_notes: Ks,
  authority_help: Xs,
  authority_shadow: Qs,
  authority_without_notifications: ei,
  authority_with_notifications: ti,
  active_authority: si,
  proposal: ii,
  simulation: ni,
  simulate: ai,
  execute: ri,
  skip: oi,
  expires: li,
  test_notification: ci,
  included: di,
  excluded: hi,
  sample_age: ui,
  electricity_zephyr: pi,
  active_control_notice: mi,
  display_floor: gi,
  all_floors: $i,
  source_confidence: vi,
  manual_until: _i,
  next_target: fi,
  preheat_lead: bi,
  response_model: yi,
  drying_model: wi,
  completed_episodes: ki,
  learned_tail: xi,
  forecast_validation: zi,
  band_coverage: Si,
  control_owner: Ai,
  reviewed: Ei,
  not_reviewed: Ci,
  uncertain_targets: ji,
  resume_program: Ni,
  source_overview: Di,
  spread: Mi,
  practice: Oi,
  practice_help: Pi,
  practice_sent: Ti,
  practice_accepted: Vi,
  practice_skipped: Ri,
  practice_expired: Hi,
  not_tested: Ui,
  phone_delivery_meaning: Ii,
  action_verification: Wi,
  status: Bi,
  no_physical_actions: Zi,
  shower_history: Li,
  peak: Gi,
  drying_time: qi,
  reference_comparison: Fi,
  reference_help: Ji,
  qualified_days: Yi,
  reference_difference: Ki,
  reference_before: Xi,
  reference_band: Qi,
  walk_forward: en,
  days: tn,
  day: sn,
  data_coverage: nn,
  meter_coverage: an,
  weather_coverage: rn,
  context_coverage: on,
  complete: ln,
  partial: cn,
  stage_power: dn,
  planning_and_ownership: hn,
  zone_calendar: un,
  calendar_policy: pn,
  planned_return: mn,
  return_target: gn,
  external_controller: $n,
  ownership_reviewed: vn,
  calendar_help: _n,
  ownership_help: fn,
  weekly_schedule: bn,
  add_schedule: yn,
  from: wn,
  until: kn,
  mon: xn,
  tue: zn,
  wed: Sn,
  thu: An,
  fri: En,
  sat: Cn,
  sun: jn,
  setup_wizard: Nn,
  all_settings: Dn,
  wizard_sources: Mn,
  wizard_zones: On,
  wizard_owners: Pn,
  wizard_check: Tn,
  wizard_review: Vn,
  wizard_unsaved: Rn,
  discovered_rooms: Hn,
  no_candidates: Un,
  previous: In,
  next: Wn,
  items: Bn,
  settings_impact: Zn,
  preview_changes: Ln,
  no_changes: Gn,
  maintenance: qn,
  no_maintenance: Fn,
  direct_thermostat: Jn,
  direct_thermostat_help: Yn,
  manual_temperature: Kn,
  set_existing_thermostat: Xn,
  water_consumption: Qn,
  household_water_help: ea,
  water_today: ta,
  water_flow: sa,
  shower_status: ia,
  shower_detection: na,
  groups: aa
}, oa = "Plan", la = "Regeling", ca = "Besparing", da = "Instellingen", ha = "Diagnose", ua = "Shadow Mode · automatische aansturing uit", pa = "Vernieuwen", ma = "Verbinden met Home Assistant…", ga = "Verbinding mislukt. Probeer opnieuw of controleer Diagnose.", $a = "Nog geen zones ingesteld. Voeg bronnen en zones toe via Instellingen.", va = "Gemeten historie", _a = "Voorspelling", fa = "Nog geen onderbouwde voorspelling. Weersgegevens en voldoende geldige leermonsters zijn vereist.", ba = "Buiten", ya = "Actueel tarief", wa = "Aanwezigheid", ka = "Douche", xa = "Vakantie", za = "Onbekend", Sa = "Ja", Aa = "Nee", Ea = "Temperatuur", Ca = "Vochtigheid", ja = "CO₂", Na = "VOC", Da = "Voorgesteld doel", Ma = "Werkelijk doel", Oa = "Reden", Pa = "Geblokkeerd door", Ta = "Tijdelijk voorstel", Va = "Duur (minuten)", Ra = "Toepassen", Ha = "Override opheffen", Ua = "Instellingen opslaan", Ia = "Instellingen zoeken", Wa = "Configuratie importeren", Ba = "Standaardwaarden herstellen", Za = "Zone", La = "Zone toevoegen", Ga = "Verwijderen", qa = "Naam", Fa = "Apparaat voor aansturing", Ja = "Open raam", Ya = "Select-standen (laag naar hoog, met komma’s)", Ka = "Minimum number-apparaat", Xa = "Maximum number-apparaat", Qa = "Ruimte", er = "Apparaat", tr = "Duur", sr = "Alleen geobserveerde intervallen; dit is geen volledig dagtotaal.", ir = "Besparing is nog niet vastgesteld. Het referentiemodel en de onzekerheid moeten worden gekalibreerd; er wordt geen financiële claim gedaan.", nr = "Geobserveerd verbruik vandaag", ar = "Bekende kosten van geobserveerde intervallen", rr = "Referentiemethode", or = "CSV downloaden", lr = "Anonieme diagnose", cr = "Bedrijfsmodus", dr = "Fysieke aanstuurbevoegdheid", hr = "Broncontroles", ur = "Beslissingen en acties", pr = "Automatische aansturing uit", mr = "Geen problemen bij geconfigureerde bronnen gevonden.", gr = "Nog geen aanstuurverzoeken vastgelegd.", $r = "Nu", vr = "Bron", _r = "Informatie", fr = "Eenheid", br = "Beginwaarde", yr = "Toegestaan bereik", wr = "Configuratie geïmporteerd in Shadow Mode.", kr = "Instellingen opgeslagen. Fysieke aansturing blijft geblokkeerd.", xr = "Verzoek mislukt", zr = "Standaardwaarden herstellen? Bronselecties en zones worden gewist. Historie blijft bewaard.", Sr = "Geen geladen integratie. Voeg deze toe via Apparaten & diensten.", Ar = "Toekomst", Er = "Verleden", Cr = "Geschat voelbaar warmteverlies", jr = "Buitenlucht is droger", Nr = "Thermisch leren", Dr = "monsters", Mr = "Gereed", Or = "Nog niet gereed", Pr = "Metingen en voorstellen", Tr = "Bèta · observeren en valideren", Vr = "Tarief geldig", Rr = "Beschikbare weersverwachting", Hr = "Bestaande handmatige override houdt voorrang.", Ur = "Nieuwe zone", Ir = "Een andere modus geeft in deze bèta nooit fysieke aanstuurbevoegdheid.", Wr = "Voorspelling uit een vereenvoudigd model, geen meting. De band toont empirische spreiding in geleerde snelheden.", Br = { comfort: "Comfortperiode", night: "Nachtverlaging", away: "Bevestigd afwezig", vacation: "Vakantie", manual_override: "Handmatige override", summer: "Zomerstand", open_window: "Open raam", frost: "Vorstbescherming", missing_temperature: "Temperatuur ontbreekt", air_quality: "Luchtkwaliteit heeft voorrang", shower_or_humidity: "Douche, koken of vochtvraag", drying: "Badkamer droogt", dry: "Droge toestand bevestigd", base_ventilation: "Noodzakelijke basisventilatie", missing_sensors: "Terugval bij sensorstoring", boost_limit_check_sensors: "Boosttimer bereikt: controleer sensoren", minimum_switch_interval: "Minimale schakeltijd", shadow: "Shadow Mode", monitoring: "Monitoring", paused: "Gepauzeerd", not_armed: "Geen fysieke aanstuurbevoegdheid", advice: "Advies", automatic: "Automatisch", sensor_unavailable_or_stale: "Ontbrekende of oude meting", competing_controller: "Andere regeling bezit dit apparaat", entity: "Sensor of handmatige prijs", zephyr: "ZEPHYR · all-in kwartierprijzen", source_missing: "Bron bestaat niet", source_unavailable: "Bron is onbekend of niet beschikbaar", source_invalid: "Ongeldige waarde of eenheid", source_timestamp_invalid: "Ongeldige meettijd", source_stale: "Laatste rapportage is te oud", insufficient_sources: "Onvoldoende geldige bronnen", analysis_only: "Alleen meten · telt niet mee voor sturing", simulation: "Simulatie geregistreerd", skipped: "Overgeslagen", approval_required: "Wacht op keuze", zephyr_current_price_missing: "ZEPHYR heeft geen geldig actueel tarief", zephyr_not_loaded_or_ambiguous: "Geen unieke geladen ZEPHYR-installatie", zephyr_prices_invalid: "ZEPHYR-prijzen niet bruikbaar", notification_service_unavailable: "Telefoonnotificatiedienst niet beschikbaar; gebruik paneel", notification_delivery_failed: "Telefoonnotificatie mislukt; gebruik paneel", service_failed: "Aanroep mislukt; bevoegdheid ingetrokken", source_jump: "Plotselinge meetsprong", source_flatline_suspected: "Langdurig exact gelijk; controleer bron", source_outlier: "Uitschieter tegenover overeenstemmende bronnen", source_disagreement: "Bronnen verschillen sterk", shared_physical_source: "Zelfde apparaat; niet dubbel meegeteld", sustained_source_outage: "Bron langdurig onbruikbaar", manual_control: "Handbediening heeft tijdelijk voorrang", manual_user: "Handmatig door gebruiker", external_or_device: "Ander systeem of apparaatbediening", none: "Geen externe regeling opgegeven", unknown: "Onbekend; eerst controleren", node_red: "Node-RED (opgegeven)", other: "Ander extern systeem (opgegeven)", observation_only: "Alleen meten", weekly_schedule: "Weekprogramma", predictive_start: "Geleerd voorverwarmen", predictive_stop: "Geleerd eerder stoppen", learning: "Nog aan het leren", insufficient_response_samples: "Meer opwarm- en afkoelmetingen nodig", insufficient_temperature_spread: "Meer variatie in temperatuur nodig", model_not_identifiable: "Modelparameters nog niet onderscheidbaar", response_coefficients_unphysical: "Model voldoet nog niet aan natuurkundige grenzen", heating: "Verwarming", loss: "Warmteverlies", wind_loss: "Windafhankelijk verlies", cloud_solar_proxy: "Zonbenadering uit bewolking", insufficient_drying_samples: "Meer betrouwbare droogmetingen nodig", drying_conditions_changed: "Ventilatiestand of meetdekking veranderde", drying_trend_unreliable: "Nog geen betrouwbare droogtrend", no_drying_episode: "Nog geen geschikte vocht-episode", observed_drying: "Verwachte daling bij huidige gemeten ventilatie", shower_sensor: "Bestaande douche-detectie", humidity_inferred: "Afgeleid uit vocht; douche niet bewezen", observation_gap: "Onderbroken meetreeks", episode_timeout: "Episode langer dan vier uur; controle nodig", drying_slower_than_reference: "Drogen duurt langer dan de geleerde referentie", ventilator_power_anomaly: "Afwijkend ventilatorvermogen bij dezelfde stand", insufficient_complete_days: "Nog onvoldoende volledige, vergelijkbare dagen", outliers_reduce_coverage: "Te weinig dagen na uitschietercontrole", no_fit: "Nog geen bruikbaar referentiemodel", nonpositive_slope: "Referentiemodel nog niet plausibel", learn_stage_power_first: "Ventilatorvermogen per stand wordt nog geleerd", phone: "Telefoon", panel: "Paneel", pending: "Wacht op terugmelding", confirmed: "Werkelijke instelling bevestigd", unconfirmed: "Instelling niet bevestigd; controleer apparaat", failed: "Aanroep mislukt", authority_revoked: "Automatische bevoegdheid wordt ingetrokken", existing_controllers_retained: "Bestaande regelingen blijven bestaan", recorded_history_retained: "Gemeten historie blijft bewaard", learning_context_changed: "Modelcontext verandert; nieuwe kalibratie nodig", observe: "Alleen observeren", planned_return: "Geplande thuiskomst", calendar: "Agenda", manual_operations: "Handmatige bedieningen", manual_raised_with_advice: "Zelf hoger gezet met advies", manual_raised_without_advice: "Zelf hoger gezet zonder advies", proposals: "Adviesvoorstellen", accepted: "Geaccepteerd", expired: "Geen reactie / verlopen", external_journal_writer: "Andere dagboek- of exportschrijver actief", export_outcome_uncertain: "Exportontvangst onzeker; controleer werkblad", thermostat_program: "Thermostaatprogramma", thermostat_program_off: "Thermostaatprogramma · uit", tariff_unavailable: "Tarief nog niet beschikbaar", tariff_source_missing: "De ingestelde tariefbron ontbreekt", tariff_unit_invalid: "De tariefbron heeft een onjuiste eenheid", tariff_source_unavailable: "De tariefbron is nog niet beschikbaar; er wordt geen prijs aangenomen", tariff_validity_unknown: "De geldigheidsperiode van dit tarief is onbekend of verlopen", tariff_value_invalid: "De tariefbron levert geen geldig bedrag" }, Zr = "Verdieping", Lr = "Begane grond", Gr = "Eerste verdieping", qr = "Zolder", Fr = "Niet ingedeeld", Jr = "Deze zone gebruiken voor aansturing", Yr = "Sturen op deze zones", Kr = "Geen selectie: alle ingeschakelde zones tellen mee.", Xr = "Sensoren combineren", Qr = "Gemiddelde", eo = "Mediaan", to = "Minimaal geldige bronnen", so = "Maximale meetleeftijd per bron in seconden. Oudere of ongeldige bronnen tellen niet mee. De gemiddelde waarde wordt alleen gebruikt bij voldoende geldige bronnen. Een hoge lokale vocht- of CO₂-piek houdt voorrang.", io = "Voorbeeld: 20-12-2026 08:00. Begin en einde verplicht; ongeldige of dubbelzinnige zomertijd wordt geweigerd.", no = "Alleen keuzes in dit paneel", ao = "Geïnstalleerd", ro = "Nieuwste", oo = "Update beschikbaar", lo = "Bijgewerkt", co = "Versiecontrole via Marketplace niet beschikbaar", ho = "Wijzigingen", uo = "Aanvragen gelden voor deze sessie. Herstart, modus- of configuratiewijziging trekt de bevoegdheid in. Met notificaties wordt pas na Uitvoeren gestuurd. Shadow-testkeuzes blijven simulaties.", po = "Shadow Mode · alleen simulatie", mo = "Fysieke aanstuurbevoegdheid zonder notificaties", go = "Fysieke aanstuurbevoegdheid met notificaties (actionable)", $o = "Actieve keuze", vo = "Voorstel", _o = "Shadow-test", fo = "Simuleren", bo = "Uitvoeren", yo = "Overslaan", wo = "Geldig tot", ko = "Keuzenotificatie testen (simulatie)", xo = "Telt mee", zo = "Telt niet mee", So = "Meetleeftijd / toegestaan", Ao = "Elektriciteit · ZEPHYR", Eo = "Fysieke aansturing is ingeschakeld met de gekozen bevoegdheid.", Co = "Verdieping weergeven", jo = "Alle verdiepingen", No = "Bronvertrouwen (laagste)", Do = "Handbediening tot", Mo = "Volgende geplande instelling", Oo = "Voorverwarmen", Po = "Woningrespons", To = "Droogmodel", Vo = "voltooide vocht-episoden", Ro = "Geleerde nadroogtijd", Ho = "Voorspelling getoetst", Uo = "Binnen onzekerheidsband", Io = "Regeling/eigenaar", Wo = "Gecontroleerd", Bo = "Nog niet gecontroleerd", Zo = "Mogelijke sturing", Lo = "Handpauze opheffen", Go = "Bronnen per ruimte en verdieping", qo = "spreiding", Fo = "Praktijktest meldingen", Jo = "Gebruik een keuzenotificatie-test bij een zone. Simuleren en overslaan veranderen geen apparaten. Laat ook een test verlopen. De telefoontest is pas bevestigd als de keuze vanaf de telefoon is ontvangen.", Yo = "Aan meldingsdienst afgegeven", Ko = "Simulatie gekozen", Xo = "Overslaan gekozen", Qo = "Verlopen voorstel", el = "Nog niet getest", tl = "Een geslaagde notify-aanroep bewijst nog geen ontvangst op de telefoon. Paneelkeuzes en telefoonkeuzes worden apart gelogd.", sl = "Voorstel en werkelijke uitvoering", il = "Status", nl = "Nog geen automatische apparaatopdrachten verstuurd. Handbediening blijft apart herkenbaar.", al = "Douche- en vochtgeschiedenis", rl = "Piek", ol = "Droogtijd", ll = "Verbruik en referentie", cl = "Alleen volledige dagen met voldoende meter-, weer- en contextdekking tellen mee. De referentie gebruikt eerdere dagen met vergelijkbare aanwezigheid en comfort. Een verschil is geen bewezen besparing; zonder referentieprofiel blijft het euroverschil onbekend.", dl = "gekwalificeerde dagen", hl = "Verschil met referentie", ul = "Referentie vóór", pl = "Onzekerheidsband referentie", ml = "Toetsing zonder toekomstige trainingsdata", gl = "dagen", $l = "Dag", vl = "Meetdekking per dag", _l = "Meter", fl = "Weer", bl = "Aanwezigheid/comfort", yl = "Volledig", wl = "Onvolledig", kl = "Gemeten vermogen per ventilatiestand", xl = "Weekprogramma, thuiskomst en eigenaarschap", zl = "Agenda voor deze zone", Sl = "Betekenis actieve agenda-afspraak", Al = "Geplande thuiskomst", El = "Gewenst bij thuiskomst", Cl = "Externe aansturing", jl = "Ik heb het eigenaarschap van dit apparaat gecontroleerd", Nl = "Alleen observeren is standaard. Een afspraak betekent pas afwezigheid of comfort als je dat hier expliciet kiest. Datums volgen de Home Assistant-tijdzone.", Dl = "Bestaande HA-acties worden op entiteit, groep, apparaat, ruimte, verdieping en label gecontroleerd. Node-RED en andere externe systemen moet je zelf aangeven; onbekend eigenaarschap blokkeert automatische sturing.", Ml = "Weekprogramma van deze zone", Ol = "Tijdvak toevoegen", Pl = "Vanaf", Tl = "Tot", Vl = "Ma", Rl = "Di", Hl = "Wo", Ul = "Do", Il = "Vr", Wl = "Za", Bl = "Zo", Zl = "Installatiewizard", Ll = "Alle instellingen", Gl = "Bronnen", ql = "Ruimtes", Fl = "Regelingen", Jl = "Broncontrole", Yl = "Gevolgen", Kl = "De wizard geeft voorstellen en schakelt niets in. Instellingen worden pas bewaard met Instellingen opslaan; automatische aansturing blijft daarna uit.", Xl = "Gevonden ruimtes en bronnen", Ql = "Geen bruikbare ruimtebronnen gevonden", ec = "Vorige", tc = "Volgende", sc = "onderdelen", ic = "Gevolgen van wijzigingen", nc = "Wijzigingen bekijken", ac = "Geen wijzigingen", rc = "Onderhoud en aandachtspunten", oc = "Geen onderhoudssignalen uit de beschikbare metingen.", lc = "Thermostaat · handbediening", cc = "Deze kaart bedient de bestaande thermostaat rechtstreeks wanneer jij iets instelt. Automatische THERMIS-sturing blijft apart geregeld. Een handmatige wijziging krijgt voorrang.", dc = "Handmatig gewenst", hc = "Bestaande thermostaat instellen", uc = "Waterverbruik en douche", pc = "Dit is de watermeter van de hele woning, geen afzonderlijke douchemeting. De grafiek toont debiet en beide douchebronnen.", mc = "Water vandaag", gc = "Waterstroom", $c = "Tekststatus douche", vc = "Douche-detectie", _c = { general: "Algemeen", advanced: "Geavanceerd", sources: "Bronnen", tariffs: "Tarieven", comfort: "Comfort en planning", model: "Leren en referentie", zones: "Zones", ventilation: "Ventilatie", drying: "Drogen", air_quality: "Luchtkwaliteit", physics: "Woning en luchtstromen", airflow: "Luchtstromen", safety: "Veiligheid", journal: "Gasdagboek en export", previous_model: "Vorige modellen vergelijken", arrival: "Aankomst en oud thermostaatprogramma" }, fc = {
  plan: oa,
  control: la,
  savings: ca,
  settings: da,
  diagnostics: ha,
  shadow: ua,
  refresh: pa,
  loading: ma,
  error: ga,
  empty: $a,
  observed: va,
  predicted: _a,
  forecast_missing: fa,
  outside: ba,
  price: ya,
  presence: wa,
  shower: ka,
  vacation: xa,
  unknown: za,
  yes: Sa,
  no: Aa,
  temperature: Ea,
  humidity: Ca,
  co2: ja,
  voc: Na,
  desired: Da,
  actual: Ma,
  reason: Oa,
  blocked: Pa,
  override: Ta,
  minutes: Va,
  apply: Ra,
  clear: Ha,
  save: Ua,
  search: Ia,
  export: "Configuratie exporteren",
  import_config: Wa,
  reset: Ba,
  zone: Za,
  add: La,
  remove: Ga,
  name: qa,
  actuator: Fa,
  window: Ja,
  select_options: Ya,
  number_min: Ka,
  number_max: Xa,
  area: Qa,
  device: er,
  duration: tr,
  coverage: sr,
  no_savings: ir,
  consumption: nr,
  cost: ar,
  reference: rr,
  csv: or,
  diagnostic_export: lr,
  mode: cr,
  armed: dr,
  issues: hr,
  events: ur,
  safe: pr,
  no_issues: mr,
  no_events: gr,
  now: $r,
  source: vr,
  help: _r,
  unit: fr,
  recommended: br,
  allowed: yr,
  imported: wr,
  saved: kr,
  failed: xr,
  confirm_reset: zr,
  no_entry: Sr,
  future: Ar,
  past: Er,
  heat_loss: Cr,
  drying: jr,
  model: Nr,
  samples: Dr,
  ready: Mr,
  not_ready: Or,
  table: Pr,
  beta: Tr,
  tariff_period: Vr,
  weather: Rr,
  manual: Hr,
  default_name: Ur,
  mode_notice: Ir,
  forecast_disclaimer: Wr,
  reasons: Br,
  floor: Zr,
  begane_grond: Lr,
  eerste_verdieping: Gr,
  zolder: qr,
  unassigned: Fr,
  control_enabled: Jr,
  control_zones: Yr,
  all_when_empty: Kr,
  aggregation: Xr,
  mean: Qr,
  median: eo,
  minimum_sources: to,
  source_age_help: so,
  date_example: io,
  panel_only: no,
  installed: ao,
  latest: ro,
  update_available: oo,
  up_to_date: lo,
  version_unavailable: co,
  release_notes: ho,
  authority_help: uo,
  authority_shadow: po,
  authority_without_notifications: mo,
  authority_with_notifications: go,
  active_authority: $o,
  proposal: vo,
  simulation: _o,
  simulate: fo,
  execute: bo,
  skip: yo,
  expires: wo,
  test_notification: ko,
  included: xo,
  excluded: zo,
  sample_age: So,
  electricity_zephyr: Ao,
  active_control_notice: Eo,
  display_floor: Co,
  all_floors: jo,
  source_confidence: No,
  manual_until: Do,
  next_target: Mo,
  preheat_lead: Oo,
  response_model: Po,
  drying_model: To,
  completed_episodes: Vo,
  learned_tail: Ro,
  forecast_validation: Ho,
  band_coverage: Uo,
  control_owner: Io,
  reviewed: Wo,
  not_reviewed: Bo,
  uncertain_targets: Zo,
  resume_program: Lo,
  source_overview: Go,
  spread: qo,
  practice: Fo,
  practice_help: Jo,
  practice_sent: Yo,
  practice_accepted: Ko,
  practice_skipped: Xo,
  practice_expired: Qo,
  not_tested: el,
  phone_delivery_meaning: tl,
  action_verification: sl,
  status: il,
  no_physical_actions: nl,
  shower_history: al,
  peak: rl,
  drying_time: ol,
  reference_comparison: ll,
  reference_help: cl,
  qualified_days: dl,
  reference_difference: hl,
  reference_before: ul,
  reference_band: pl,
  walk_forward: ml,
  days: gl,
  day: $l,
  data_coverage: vl,
  meter_coverage: _l,
  weather_coverage: fl,
  context_coverage: bl,
  complete: yl,
  partial: wl,
  stage_power: kl,
  planning_and_ownership: xl,
  zone_calendar: zl,
  calendar_policy: Sl,
  planned_return: Al,
  return_target: El,
  external_controller: Cl,
  ownership_reviewed: jl,
  calendar_help: Nl,
  ownership_help: Dl,
  weekly_schedule: Ml,
  add_schedule: Ol,
  from: Pl,
  until: Tl,
  mon: Vl,
  tue: Rl,
  wed: Hl,
  thu: Ul,
  fri: Il,
  sat: Wl,
  sun: Bl,
  setup_wizard: Zl,
  all_settings: Ll,
  wizard_sources: Gl,
  wizard_zones: ql,
  wizard_owners: Fl,
  wizard_check: Jl,
  wizard_review: Yl,
  wizard_unsaved: Kl,
  discovered_rooms: Xl,
  no_candidates: Ql,
  previous: ec,
  next: tc,
  items: sc,
  settings_impact: ic,
  preview_changes: nc,
  no_changes: ac,
  maintenance: rc,
  no_maintenance: oc,
  direct_thermostat: lc,
  direct_thermostat_help: cc,
  manual_temperature: dc,
  set_existing_thermostat: hc,
  water_consumption: uc,
  household_water_help: pc,
  water_today: mc,
  water_flow: gc,
  shower_status: $c,
  shower_detection: vc,
  groups: _c
}, ge = { nl: fc, en: ra };
function T(o) {
  return o?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function V(o, e, t = {}) {
  const s = (n) => {
    let r = n;
    for (const d of e.split(".")) {
      if (r === null || typeof r != "object") return;
      r = r[d];
    }
    return typeof r == "string" ? r : void 0;
  };
  return (s(ge[o]) ?? s(ge.en) ?? e).replace(
    /\{(\w+)\}/g,
    (n, r) => r in t ? String(t[r]) : n
  );
}
function bc(o, e) {
  let t = o.trim().replace(/\s/g, "");
  if (!t || ((new Intl.NumberFormat(e).format(1.5).includes(",") ? "," : ".") === "," ? t = t.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".") : t = t.replace(/,(?=\d{3}(\D|$))/g, ""), !/^[-+]?\d*\.?\d+$/.test(t))) return null;
  const i = Number(t);
  return Number.isFinite(i) ? i : null;
}
function $e(o, e) {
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
function Y(o, e, t, s, i, n = 900) {
  const r = [];
  let d = [], h = null;
  for (const u of o)
    u.at < e || u.at > t || ((u.value === null || !Number.isFinite(u.value) || h !== null && u.at - h > 7200) && (d.length && r.push(d.join(" ")), d = []), u.value !== null && Number.isFinite(u.value) && d.push(`${((u.at - e) / (t - e) * n).toFixed(2)},${(180 - (u.value - s) / (i - s || 1) * 160).toFixed(2)}`), h = u.at);
  return d.length && r.push(d.join(" ")), r;
}
class yc extends y {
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
    this.styles = I`:host{display:block}svg{width:100%;height:auto;min-height:180px;overflow:visible}.measured{stroke:var(--accent,#c35b21);stroke-width:2.5;fill:none}.predicted{stroke:var(--accent,#c35b21);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:#788a89;stroke-dasharray:3 5;fill:none}.band{fill:var(--accent,#c35b21);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}rect.event{fill:#2082ad;opacity:.10}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
  }
  render() {
    const e = this.plotWidth, t = this.history.filter((l) => l.zone === this.zone), s = this.forecast, i = this.metric === "water_flow" ? this.now : this.now + this.hours * 3600 / 2, n = i - this.hours * 3600, r = t.map((l) => ({ at: l.at, value: this.metric === "temperature" ? l.temperature ?? null : this.metric === "water_flow" ? l.water_flow ?? null : l.humidity ?? null })), d = s.map((l) => ({ at: Date.parse(l.at) / 1e3, value: (this.metric === "temperature" ? l.temperature : l.humidity) ?? null })), h = [...r, ...d, ...s.flatMap((l) => [{ at: Date.parse(l.at) / 1e3, value: l.low }, { at: Date.parse(l.at) / 1e3, value: l.high }])].filter((l) => l.at >= n && l.at <= i).flatMap((l) => l.value === null ? [] : [l.value]), u = h.length ? Math.floor(Math.min(...h) - 2) : 0, m = h.length ? Math.ceil(Math.max(...h) + 2) : 100, p = Y(r, n, i, u, m, e), $ = Y(d, n, i, u, m, e), v = Y(t.map((l) => ({ at: l.at, value: this.metric === "temperature" ? l.desired : this.metric === "water_flow" ? null : l.humidity_target ?? null })), n, i, u, m, e), k = s.filter((l) => Date.parse(l.at) / 1e3 >= n && Date.parse(l.at) / 1e3 <= i), ie = k.map((l) => ({ at: Date.parse(l.at) / 1e3, value: l.high })).concat([...k].reverse().map((l) => ({ at: Date.parse(l.at) / 1e3, value: l.low }))).map((l) => `${(l.at - n) / (i - n) * e},${180 - (l.value - u) / (m - u || 1) * 160}`).join(" "), B = [];
    for (let l = 0; l < t.length; l++) {
      const _ = t[l], A = Math.min(i, _.at + 180, t[l + 1]?.at ?? this.now);
      if (A <= n || _.at > i) continue;
      const b = B.at(-1), E = _.shower_status ?? null;
      b && b.shower === _.shower && b.status === E && _.at - b.end <= 300 ? b.end = A : B.push({ at: Math.max(n, _.at), end: A, shower: _.shower, status: E });
    }
    const D = (l) => new Date(l * 1e3).toLocaleString(this.locale, { timeZone: this.timezone, weekday: "short", hour: "2-digit", minute: "2-digit" });
    return a`<svg viewBox=${`-42 0 ${e + 80} 285`} role="img" aria-label=${this.metric} @pointermove=${(l) => {
      const _ = l.currentTarget.getBoundingClientRect(), A = n + (l.clientX - _.left) / _.width * (i - n), b = [...r, ...d].filter((E) => E.value !== null).sort((E, xe) => Math.abs(E.at - A) - Math.abs(xe.at - A))[0];
      this.hover = b ? `${D(b.at)} · ${b.value?.toFixed(1)} ${this.metric === "temperature" ? "°C" : this.metric === "water_flow" ? "L/min" : "%"}` : "";
    }}>
   ${[0, 1, 2, 3, 4].map((l) => f`<line x1="0" x2=${e} y1=${20 + l * 40} y2=${20 + l * 40} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${24 + l * 40}>${(m - (m - u) * l / 4).toFixed(0)}</text>`)}
   ${t.filter((l) => l.at >= n && l.at <= i && (l.shower || l.heating || l.presence === !1)).map((l) => f`<rect class="event" x=${(l.at - n) / (i - n) * e} y="20" width=${Math.max(1, 60 / (i - n) * e)} height="160"><title>${l.shower ? "Shower" : l.heating ? "Heating" : "Away"} · ${D(l.at)}</title></rect>`)}
   ${ie ? f`<polygon class="band" points=${ie}/>` : ""}
   ${v.map((l) => f`<polyline class="target" points=${l}/>`)}${p.map((l) => f`<polyline class="measured" points=${l}/>`)}${$.map((l) => f`<polyline class="predicted" points=${l}/>`)}
   <line class="now" x1=${(this.now - n) / (i - n) * e} x2=${(this.now - n) / (i - n) * e} y1="16" y2="185"/>
   ${(e < 500 ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((l) => f`<text class="axis" x=${l * e / 4} y="207" text-anchor=${l === 0 ? "start" : l === 4 ? "end" : "middle"}>${D(n + (i - n) * l / 4)}</text>`)}
   <text class="axis" x="-38" y="239">${this.locale.startsWith("nl") ? "Douche" : "Shower"}</text>
   ${B.map((l) => f`<rect x=${(l.at - n) / (i - n) * e} y="226" width=${Math.max(1, (l.end - l.at) / (i - n) * e)} height="16" fill=${l.shower === !0 ? "#2082ad" : l.shower === !1 ? "#88918d" : "#ce9e30"} opacity=".55"><title>${this.locale.startsWith("nl") ? "Douche-detectie" : "Shower detection"}: ${l.shower === null ? "?" : l.shower ? "on" : "off"} · ${D(l.at)}</title></rect>`)}
   <text class="axis" x="-38" y="263">${this.locale.startsWith("nl"), "Status"}</text>
   ${B.map((l) => f`<rect x=${(l.at - n) / (i - n) * e} y="250" width=${Math.max(1, (l.end - l.at) / (i - n) * e)} height="16" fill="#2082ad" opacity=${l.status ? ".15" : ".04"}><title>${l.status ?? (this.locale.startsWith("nl") ? "Onbekend" : "Unknown")} · ${D(l.at)}</title></rect>${(l.end - l.at) / (i - n) * e > 85 ? f`<text class="axis" x=${(l.at - n) / (i - n) * e + 3} y="262">${l.status ?? "?"}</text>` : ""}`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
  }
}
customElements.get("thermis-timeline") || customElements.define("thermis-timeline", yc);
class wc extends y {
  constructor() {
    super(...arguments), this.entity = "", this.value = null, this.error = "", this.busy = !1, this.nativeAttempted = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, entity: {}, value: { state: !0 }, error: { state: !0 }, busy: { state: !0 } };
  }
  static {
    this.styles = I`:host{display:block;margin:16px 0}section{border:1px solid var(--z-border,#ddd);border-radius:16px;padding:20px;max-width:460px;margin:auto}h3{margin:0 0 10px}.temperature{font-size:30px;font-weight:600;margin:12px 0}p{line-height:1.5}label{display:block}input,button{font:inherit;padding:12px;border:1px solid var(--z-border,#ccc);border-radius:8px;background:var(--z-card,#fff);color:var(--z-text,#222);max-width:100%;box-sizing:border-box}input{width:100%;margin:8px 0}button{cursor:pointer;min-height:44px}.error{color:var(--z-bad-text,#a00)}.muted{color:var(--z-muted,#666);font-size:13px}`;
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
    const e = T(this.hass?.language), t = (r) => V(e, r), s = this.hass?.states[this.entity], i = !s || ["unknown", "unavailable"].includes(s.state), n = this.value ?? Number(s?.attributes.temperature ?? 20);
    return a`<section><h3>${t("direct_thermostat")}</h3><p class="muted">${t("direct_thermostat_help")}</p>${this.native ? this.native : a`<p>${String(s?.attributes.friendly_name ?? this.entity)}</p><div class="temperature">${Number.isFinite(n) ? n.toLocaleString(e) : "—"} °C</div><p>${t("actual")}: ${String(s?.attributes.current_temperature ?? "—")} °C</p><form @submit=${(r) => {
      r.preventDefault(), this.apply();
    }}><label>${t("manual_temperature")}<input type="number" step=${Number(s?.attributes.target_temp_step ?? 0.5)} min=${Number(s?.attributes.min_temp ?? 5)} max=${Number(s?.attributes.max_temp ?? 35)} .value=${String(n)} ?disabled=${i || this.busy} @input=${(r) => this.value = Number(r.target.value)}></label><button ?disabled=${i || this.busy}>${t("set_existing_thermostat")}</button></form>`}${this.error ? a`<p class="error" role="alert">${this.error}</p>` : c}</section>`;
  }
}
customElements.get("thermis-manual-thermostat") || customElements.define("thermis-manual-thermostat", wc);
const g = "thermis";
function O(o, e, t) {
  const s = URL.createObjectURL(new Blob([e], { type: t })), i = document.createElement("a");
  i.href = s, i.download = o, i.click(), setTimeout(() => URL.revokeObjectURL(s), 2e3);
}
class kc extends y {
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
    this.styles = [qe, I`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#bd5620;--tint:#fff2e9}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.source-ok{color:var(--z-good-text);font-weight:600}.source-attention{color:var(--z-bad-text);font-weight:600}.reset-field{min-height:28px;padding:2px 6px;font-size:12px;border:0;text-decoration:underline}.owner-details>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.automatic-advice{border-left:3px solid var(--z-border);padding-left:12px;margin:18px 0}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}a{color:var(--accent)}.source-summary summary{width:auto;height:auto;border-radius:8px;text-align:left;padding:8px;line-height:1.5}.zone-fields small{display:block}select[multiple]{min-height:110px}.field>*{min-width:0;overflow-wrap:anywhere}.advanced-zone{margin-top:16px}.advanced-zone>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.schedule-row{border:1px solid var(--z-border);border-radius:8px;padding:12px;margin:12px 0}.schedule-row .actions label{display:flex;align-items:center;gap:6px}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select,.field>div,.field>ha-selector{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `];
  }
  render() {
    const e = this.data;
    return a`<main><header><div><div class="eyebrow">INTELLIGENT HEATING</div><h1>${g.toUpperCase()}</h1><span class="muted">${this.tr("beta")} · ${e?.version ?? ""}</span>${this.versionCheck()}</div><div class="actions"><span class="badge">${e?.armed ? this.reason(e.mode) : this.tr("shadow")}</span><button aria-label=${this.tr("refresh")} @click=${() => this.load()}>↻</button></div></header>
  <nav aria-label="Navigation">${["plan", "control", "savings", "settings", "diagnostics"].map((t) => a`<button class=${this.view === t ? "active" : ""} aria-current=${this.view === t ? "page" : c} @click=${() => this.view = t}>${t === "control" ? this.lang === "nl" ? "Thermostaat" : "Thermostat" : this.tr(t)}</button>`)}</nav>
  ${this.error ? a`<p class="error" role="alert">${this.tr("failed")}: ${this.error}</p>` : c}${this.notice ? a`<p class="banner" role="status">${this.notice}</p>` : c}
  ${e ? this.view === "plan" ? this.plan(e) : this.view === "control" ? this.control(e) : this.view === "savings" ? this.savings(e) : this.view === "settings" ? this.settings() : this.diagnostics(e) : a`<p class="empty">${this.tr("loading")}</p>`}
  <footer>${g.toUpperCase()} · ${e?.armed ? this.reason(e.mode) : this.tr("safe")} · ${e?.at ? new Date(e.at).toLocaleString(this.lang) : ""}</footer></main>`;
  }
  priceCard(e) {
    const t = this.lang === "nl", s = e.price_info;
    return a`<div class="card metric"><span class="muted">${t ? "Gastarief · all-in" : "Gas tariff · all-in"}</span><div class="value">${this.num(e.price, "€/m³")}</div><small>${t ? "Bron" : "Source"}: ${s?.source && s.source !== "manual" ? this.entityName(s.source) : t ? "Handmatig ingesteld" : "Manually configured"}</small>${e.price === null ? a`<p class="error">${this.reason(s?.reason ?? "tariff_unavailable")}</p>` : s?.valid_to ? a`<p class="muted">${t ? "Geldig tot" : "Valid until"} ${this.clock(s.valid_to)}</p>` : c}</div>`;
  }
  metric(e, t, s = "") {
    return a`<div class="card metric"><span class="muted">${e}</span><div class="value">${typeof t == "boolean" ? this.bool(t) : this.num(t, s)}</div></div>`;
  }
  journalView(e) {
    const t = e.journal;
    if (!t) return c;
    const s = t.today, i = (n, r) => this.lang === "nl" ? n : r;
    return a`<section class="card"><h2>${i("Gasdagboek en overdracht", "Gas journal and migration")}</h2><p class="muted">${i("Gemeten verbruik, conservatieve classificatie en comfort. Vaste referentie- en woningmodellen blijven voorlopig; verschillen zijn geen bewezen besparing. Definitieve historische records blijven ongewijzigd.", "Measured consumption, conservative classification and comfort. Fixed reference and dwelling models remain provisional; differences are not proven savings. Final historical records remain unchanged.")}</p><p>${i("Eigen dagboek", "Owned journal")}: ${this.bool(t.enabled)} · ${i("Export", "Export")}: ${this.bool(t.export_enabled)}${t.external_writers.length ? a` · ${i("Wacht op andere schrijvers", "Waiting for other writers")}: ${t.external_writers.map((n) => this.entityName(n)).join(", ")}` : c}</p>
 ${s ? a`<div class="grid">${this.metric(i("Gas vandaag", "Gas today"), s.verbruik_m3, "m³")}${this.metric(i("Variabele kosten", "Variable cost"), s.kosten_variabel_eur, "€")}${this.metric(i("Verwarming", "Heating"), s.verwarming_m3, "m³")}${this.metric(i("Douche", "Shower"), s.douche_m3, "m³")}${this.metric(i("Overig tapwater", "Other hot water"), s.tapwater_overig_m3, "m³")}${this.metric(i("Onbekend", "Unknown"), s.onbekend_m3, "m³")}</div><div class="zone-fields">${[["comfort_graaduren", "Comforttekort", "Comfort deficit", "K·h"], ["minuten_onder_comfort", "Onder comfort", "Below comfort", "min"], ["warmtevraag_min", "Warmtevraag", "Heat demand", "min"], ["warmtevraag_cycli", "Warmtecycli", "Heat cycles", ""], ["korte_cycli", "Korte cycli", "Short cycles", ""], ["max_cyclus_min", "Langste cyclus", "Longest cycle", "min"], ["retour_gem_verwarming", "Gemiddelde CV-retour", "Mean heating return", "°C"], ["meetdekking", "Meetdekking volledige dag", "Full-day coverage", "%"], ["referentie_m3", "Vorige vaste referentie", "Previous fixed reference", "m³"], ["gesimuleerd_m3", "Vorige woningmodelsimulatie", "Previous dwelling simulation", "m³"]].map(([n, r, d, h]) => a`<div class="stat"><span>${i(r, d)}</span><strong>${this.num(s[n], h)}</strong></div>`)}</div>` : c}
 ${t.annual ? a`<p>${i("Overgenomen jaarteller", "Imported annual counter")} ${t.annual.year}: <strong>${this.num(t.annual.gas, "m³")}</strong> · ${i("Dekking vóór de overdracht is niet opnieuw vastgesteld.", "Coverage before migration has not been re-established.")}</p>` : c}${t.tomorrow ? a`<p>${i("Weersverwachting morgen", "Tomorrow forecast")}: ${this.num(t.tomorrow.mean, "°C")} · ${i("Vaste referentie (voorlopig)", "Fixed reference (provisional)")}: ${this.num(t.tomorrow.reference_m3, "m³")}</p>` : c}<h3>${i("Dag- en maandrecords", "Daily and monthly records")}</h3><div class="table-scroll"><table><thead><tr><th>${i("Periode", "Period")}</th><th>${i("Status", "Status")}</th><th>m³</th><th>€</th><th>${i("Referentie", "Reference")}</th><th>${i("Simulatie", "Simulation")}</th><th>${i("Dekking", "Coverage")}</th><th>Export</th></tr></thead><tbody>${[...t.records, ...t.months].sort((n, r) => String(r.record_id).localeCompare(String(n.record_id))).slice(0, 100).map((n) => {
      const r = String(n.record_id), d = t.delivery[r];
      return a`<tr><td>${String(n.datum ?? n.maand ?? r)}</td><td>${String(n.status ?? "—")}</td><td>${this.num(n.verbruik_m3)}</td><td>${this.num(n.kosten_variabel_eur)}</td><td>${this.num(n.referentie_m3)}</td><td>${this.num(n.gesimuleerd_m3)}</td><td>${this.num(n.meetdekking, "%")}</td><td>${d?.status ?? "—"}${this.hass?.user?.is_admin && ["uncertain", "inflight"].includes(d?.status ?? "") ? a`<button @click=${() => {
        confirm(i("Controleer eerst in Google Sheets dat dit record al is ontvangen. Daarna wordt het lokaal als geëxporteerd gemarkeerd.", "First verify in Google Sheets that this record was received. Then it is marked exported locally.")) && this.mutate("journal_delivery", { record_id: r, choice: "already_exported" });
      }}>${i("Ontvangst bevestigd", "Receipt verified")}</button><button @click=${() => {
        confirm(i("Alleen opnieuw proberen nadat je in Google Sheets hebt vastgesteld dat dit record ontbreekt. Een verkeerde keuze kan een dubbele rij maken.", "Retry only after verifying that this record is missing in Google Sheets. An incorrect choice can create a duplicate row.")) && this.mutate("journal_delivery", { record_id: r, choice: "retry_after_verification" });
      }}>${i("Ontbreekt · opnieuw proberen", "Missing · retry")}</button>` : c}</td></tr>`;
    })}</tbody></table></div>
 ${t.migration_metadata ? a`<details><summary>${i("Overgenomen uitvoeringsstatus", "Imported execution status")}</summary>${Object.entries(t.migration_metadata).map(([n, r]) => a`<p>${this.reason(n)}: ${r ?? "—"}</p>`)}</details>` : c}<h3>${i("Advies en handbediening", "Advice and manual operation")}</h3><div class="zone-fields">${Object.entries(t.counters).map(([n, r]) => a`<div class="stat"><span>${this.reason(n)}</span><strong>${this.num(r)}</strong></div>`)}</div><p>${i("Laatste export", "Last export")}: ${t.last_success ? this.clock(t.last_success) : "—"} · ${i("Laatste fout", "Last error")}: ${t.last_error ?? "—"}</p><p>${i("Validatie", "Validation")}: ${t.validation.status}${t.validation.issues.length ? " · " + t.validation.issues.map((n) => this.reason(n)).join(", ") : ""}</p><div class="actions"><button @click=${() => O("thermis-journal.json", JSON.stringify(t, null, 2), "application/json")}>${i("Dagboek downloaden", "Download journal")}</button><button @click=${async () => {
      try {
        const n = await this.ws("read", { view: "journal_csv" });
        O("thermis-day-month-records.csv", n.csv, "text/csv");
      } catch (n) {
        this.error = String(n);
      }
    }}>CSV</button></div>
 ${this.hass?.user?.is_admin ? a`<h3>${i("Ontbrekende dag reconstrueren", "Reconstruct a missing day")}</h3><p class="muted">${i("Een reconstructie uit Recorder blijft voorlopig. Definitieve records worden nooit overschreven; ontbrekende dekking of tarieven worden niet ingevuld.", "A reconstruction from Recorder remains provisional. Final records are never overwritten; missing coverage or prices are not invented.")}</p><form class="control-row" @submit=${(n) => {
      n.preventDefault();
      const r = new FormData(n.target);
      this.mutate("journal_repair", { day: String(r.get("day")) });
    }}><label>${i("Datum", "Date")}<input type="date" name="day" required></label><button ?disabled=${this.busy}>${i("Dag reconstrueren", "Reconstruct day")}</button></form><h3>${i("Ontbrekende graaddagen aanvullen", "Fill missing degree days")}</h3><p class="muted">${i("Bestaande externe statistiek-ID’s blijven behouden. Alleen ontbrekende dagen toevoegen; geen bestaande statistieken overschrijven.", "Existing external statistic IDs are retained. Add missing days only; never overwrite existing statistics.")}</p><form class="control-row" @submit=${(n) => {
      n.preventDefault();
      const r = new FormData(n.target);
      this.mutate("journal_degree_days", { from_day: String(r.get("day")) });
    }}><label>${i("Vanaf", "From")}<input type="date" name="day" required></label><button ?disabled=${this.busy}>${i("Ontbrekende dagen aanvullen", "Fill missing days")}</button></form>` : c}</section>`;
  }
  zoneInsights(e) {
    const t = Object.values(e.samples ?? {}).filter((i) => i.sources.length), s = t.length ? Math.min(...t.map((i) => i.confidence ?? 0)) : null;
    return a`
 <div class="row"><span class="pill">${this.tr("source_confidence")}: ${this.num(s === null ? null : s * 100, "%")}</span>${e.manual_hold ? a`<span class="pill">${this.tr("manual_until")}: ${this.clock(e.manual_hold.until * 1e3)}</span>` : c}</div>
 ${e.planning?.advice_estimate ? a`<p class="muted">${this.lang === "nl" ? "Aankomst / opwarmadvies (schatting)" : "Arrival / warm-up advice (estimate)"}: ${this.num(e.planning.advice_estimate.arrival_minutes, "min")} / ${this.num(e.planning.advice_estimate.warming_minutes, "min")} · ${this.num(e.planning.advice_estimate.gas_m3, "m³")} · ${this.num(e.planning.advice_estimate.cost_eur, "€")} · ${this.reason(e.planning.advice_estimate.warming_source)}</p>` : c}
 ${e.planning?.next ? a`<p class="muted">${this.tr("next_target")}: ${this.clock(e.planning.next.at)} · ${this.num(e.planning.next.target, "°C")}${e.planning.lead_minutes !== null && e.planning.lead_minutes !== void 0 ? a` · ${this.tr("preheat_lead")}: ${this.num(e.planning.lead_minutes, "min")}` : c}</p>` : c}
 ${e.environment_model ? a`<p class="muted">${this.tr("response_model")}: ${this.reason(e.environment_model.reason)} · ${e.environment_model.samples ?? 0} ${this.tr("samples")}${e.environment_model.features?.length ? a` · ${e.environment_model.features.map((i) => this.reason(i)).join(", ")}` : c}</p>` : c}
 ${e.drying_model ? a`<p class="muted">${this.tr("drying_model")}: ${this.reason(e.drying_model.model?.reason ?? "learning")} · ${e.drying_model.completed_samples ?? 0} ${this.tr("completed_episodes")}${e.drying_model.learned_minutes !== null && e.drying_model.learned_minutes !== void 0 ? a` · ${this.tr("learned_tail")}: ${this.num(e.drying_model.learned_minutes, "min")}` : c}</p>` : c}
 ${e.forecast_validation ? a`<p class="muted">${this.tr("forecast_validation")}: ${e.forecast_validation.samples} ${this.tr("samples")} · MAE ${this.num(e.forecast_validation.mae, e.forecast_validation.unit)} · ${this.tr("band_coverage")}: ${this.num(e.forecast_validation.band_coverage === null ? null : e.forecast_validation.band_coverage * 100, "%")}</p>` : c}
 ${e.owners ? a`<p class="muted">${this.lang === "nl" ? "Regeling" : "Controller"}: ${e.owners.owners.map((i) => this.entityName(i)).join(", ") || (e.actuator ? this.lang === "nl" ? "Eigenaar nog niet bevestigd" : "Owner not confirmed" : this.lang === "nl" ? "Alleen meten" : "Observation only")}${e.actuator ? a`<br>${this.lang === "nl" ? "Automatische overname" : "Automatic handover"}: ${this.tr(e.owners.reviewed && !e.owners.blocked ? "reviewed" : "not_reviewed")}. ${e.owners.uncertain.length ? this.lang === "nl" ? "Details van onzekere verwijzingen staan in Diagnose." : "Uncertain reference details are in Diagnostics." : ""}` : c}</p>` : c}
 ${e.manual_hold && this.hass?.user?.is_admin ? a`<button ?disabled=${this.busy} @click=${() => this.mutate("resume_zone", { zone: e.id })}>${this.tr("resume_program")}</button>` : c}`;
  }
  clock(e) {
    return new Date(e).toLocaleString(this.lang, { timeZone: this.data?.timezone ?? this.settingsView?.timezone ?? "UTC" });
  }
  overview(e) {
    return a`<section class="card"><h2>${this.tr("source_overview")}</h2><div class="zone-fields">${this.visibleZones(e).map((t) => a`<div><h3>${t.name || t.id}</h3><span>${t.floor ? this.tr(t.floor) : this.tr("unassigned")}</span>${Object.entries(t.samples ?? {}).filter(([, s]) => s.sources.length).map(([s, i]) => a`<p class="muted">${this.tr(s)}: <span class=${i.valid_sources === i.sources.length ? "source-ok" : "source-attention"}>${i.valid_sources === i.sources.length ? "✓" : "⚠"} ${i.valid_sources}/${i.sources.length}${i.valid_sources === i.sources.length ? "" : this.lang === "nl" ? " · aandacht nodig" : " · attention needed"}</span> · ${this.num(i.spread, s === "temperature" ? "°C" : s === "co2" ? "ppm" : s === "voc" ? "µg/m³" : "%")} ${this.tr("spread")}</p>`)}</div>`)}</div></section>`;
  }
  practiceView(e) {
    return a`<section class="card"><h2>${this.tr("practice")}</h2><p>${this.tr("practice_help")}</p><div class="zone-fields">${["sent", "accepted", "skipped", "expired"].map((t) => {
      const s = e.practice?.[t];
      return a`<div class="stat"><span>${this.tr("practice_" + t)}</span><strong>${s?.verified ? this.clock(s.at) + (s.via ? " · " + this.reason(s.via) : "") : this.tr("not_tested")}</strong></div>`;
    })}</div><p class="muted">${this.tr("phone_delivery_meaning")}</p></section>`;
  }
  auditView(e) {
    return a`${this.practiceView(e)}<section class="card"><h2>${this.tr("action_verification")}</h2>${e.action_audit?.length ? a`<div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("desired")}</th><th>${this.tr("actual")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${[...e.action_audit].reverse().map((t) => a`<tr><td>${this.clock(t.sent_at * 1e3)}</td><td>${e.zones.find((s) => s.id === t.zone)?.name ?? t.zone}</td><td>${this.num(t.requested)}</td><td>${this.num(t.actual)}</td><td>${this.reason(t.status)}</td></tr>`)}</tbody></table></div>` : a`<p>${this.tr("no_physical_actions")}</p>`}</section>${e.shower_history?.length ? a`<section class="card"><h2>${this.tr("shower_history")}</h2>${[...e.shower_history].reverse().slice(0, 10).map((t) => a`<p>${e.zones.find((s) => s.id === t.zone)?.name ?? t.zone} · ${this.clock(t.started * 1e3)} · ${this.tr("peak")}: ${this.num(t.peak, "%")} · ${this.tr("drying_time")}: ${this.num(t.dry_minutes, "min")} · ${this.reason(t.origin)} · ${this.reason(t.reason ?? "learning")}</p>`)}</section>` : c}`;
  }
  ownershipDetails(e) {
    return a`<section class="card"><h2>${this.lang === "nl" ? "Regelverantwoordelijkheid · details" : "Controller ownership · details"}</h2><p class="muted">${this.lang === "nl" ? "Onzekere verwijzingen zijn geen bewijs dat een automatisering dit apparaat bedient. Ze blijven wel blokkeren totdat sturing expliciet is beoordeeld." : "Uncertain references are not proof that an automation controls this device. They remain blocking until ownership is explicitly reviewed."}</p>${e.zones.filter((t) => t.actuator && t.owners).map((t) => a`<details class="owner-details"><summary>${t.name} · ${t.owners?.owners.length ?? 0} ${this.lang === "nl" ? "gevonden" : "found"} · ${t.owners?.uncertain.length ?? 0} ${this.lang === "nl" ? "onzeker" : "uncertain"}</summary><p>${t.owners?.owners.map((s) => this.entityName(s)).join(", ") || "—"}</p><p>${t.owners?.uncertain.map((s) => this.entityName(s)).join(", ") || "—"}</p></details>`)}</section>`;
  }
  maintenanceView(e) {
    return a`<section class="card"><h2>${this.tr("maintenance")}</h2>${e.maintenance?.length ? e.maintenance.map((t) => a`<p class="banner">${this.reason(t.code)} · ${t.entity ? this.entityName(t.entity) : e.zones.find((s) => s.id === t.zone)?.name ?? ""}${t.minutes !== void 0 ? a` · ${this.num(t.minutes, "min")}` : c}</p>`) : a`<p class="good">${this.tr("no_maintenance")}</p>`}</section>`;
  }
  referenceView(e) {
    const t = e.reference;
    return a`<section class="card"><h2>${this.tr("reference_comparison")}</h2><p>${this.tr("reference_help")}</p><p>${this.reason(t?.reason ?? "learning")} · ${t?.qualified_days ?? 0}/${t?.required_days ?? 15} ${this.tr("qualified_days")}</p>${t?.comparison ? a`<div class="grid">${this.metric(this.tr("observed"), t.comparison.observed, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference"), t.comparison.reference, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference_difference"), t.comparison.difference, t.comparison.unit ?? "m³")}</div><p class="muted">${t.comparison.day} · ${this.tr("reference_before")}: ${t.comparison.reference_before} · ${this.tr("reference_band")}: ${this.num(t.comparison.low)}–${this.num(t.comparison.high, t.comparison.unit ?? "m³")}</p>` : c}${t?.backtest ? a`<p class="muted">${this.tr("walk_forward")}: ${t.backtest.days} ${this.tr("days")} · MAE ${this.num(t.backtest.mae, "m³")}</p>` : c}
 ${e.daily_coverage?.length ? a`<h3>${this.tr("data_coverage")}</h3><div class="table-scroll"><table><thead><tr><th>${this.tr("day")}</th><th>${this.tr("meter_coverage")}</th><th>${this.tr("weather_coverage")}</th><th>${this.tr("context_coverage")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${e.daily_coverage.map((s) => a`<tr><td>${s.day}</td><td>${this.num(s.meter_coverage * 100, "%")}</td><td>${this.num(s.weather_coverage * 100, "%")}</td><td>${this.num(s.context_coverage * 100, "%")}</td><td>${this.tr(s.complete ? "complete" : "partial")}</td></tr>`)}</tbody></table></div>` : c}
 ${e.stage_models && Object.keys(e.stage_models).length ? a`<h3>${this.tr("stage_power")}</h3>${Object.entries(e.stage_models).map(([s, i]) => a`<p>${s}% · ${this.num(i.watts, "W")} · ${this.num(i.covered_minutes, "min")} · ${this.tr(i.ready ? "ready" : "not_ready")}</p>`)}` : c}</section>`;
  }
  advancedZone(e, t) {
    const s = e.schedule ?? [];
    return a`<details class="advanced-zone"><summary>${this.tr("planning_and_ownership")}</summary><div class="zone-fields">
 <label>${this.tr("zone_calendar")}${this.entityPicker(e.calendar, ["calendar"], (i) => this.updateZone(t, "calendar", i))}</label>
 <label>${this.tr("calendar_policy")}<select @change=${(i) => this.updateZone(t, "calendar_policy", i.target.value)}>${["observe", "away", "comfort"].map((i) => a`<option value=${i} .selected=${(e.calendar_policy ?? "observe") === i}>${this.reason(i)}</option>`)}</select></label>
 <label>${this.tr("planned_return")}<input type="datetime-local" .value=${$e(String(e.planned_return ?? ""), this.settingsView?.timezone ?? "UTC")} @change=${(i) => this.updateZone(t, "planned_return", i.target.value)}></label>
 <label>${this.tr("return_target")}<input type="number" min="5" max=${32} step="0.5" .value=${String(e.return_target ?? 20)} @change=${(i) => this.updateZone(t, "return_target", Number(i.target.value))}></label>
 ${e.actuator ? a`<label>${this.tr("external_controller")}<select @change=${(i) => this.updateZone(t, "external_controller", i.target.value)}>${["unknown", "none", "node_red", "other"].map((i) => a`<option value=${i} .selected=${(e.external_controller ?? "unknown") === i}>${this.reason(i)}</option>`)}</select></label><label><input type="checkbox" .checked=${e.ownership_reviewed === !0} @change=${(i) => this.updateZone(t, "ownership_reviewed", i.target.checked)}> ${this.tr("ownership_reviewed")}</label>` : c}
 </div><p class="muted">${this.tr("calendar_help")} ${this.tr("ownership_help")}</p><h3>${this.tr("weekly_schedule")}</h3>
 ${s.map((i, n) => a`<div class="schedule-row"><div class="actions">${["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map((r, d) => a`<label><input type="checkbox" .checked=${i.days.includes(d)} @change=${(h) => this.updateZone(t, "schedule", s.map((u, m) => m === n ? { ...u, days: h.target.checked ? [...u.days, d].sort() : u.days.filter((p) => p !== d) } : u))}>${this.tr(r)}</label>`)}</div><div class="zone-fields"><label>${this.tr("from")}<input type="time" .value=${i.start} @change=${(r) => this.updateSchedule(t, n, "start", r.target.value)}></label><label>${this.tr("until")}<input type="time" .value=${i.end} @change=${(r) => this.updateSchedule(t, n, "end", r.target.value)}></label><label>${this.tr("desired")}<input type="number" min="5" max=${32} step="0.5" .value=${String(i.target)} @change=${(r) => this.updateSchedule(t, n, "target", Number(r.target.value))}></label></div><button @click=${() => this.updateZone(t, "schedule", s.filter((r, d) => d !== n))}>${this.tr("remove")}</button></div>`)}
 <button @click=${() => this.updateZone(t, "schedule", [...s, { days: [0, 1, 2, 3, 4], start: "06:30", end: "21:00", target: 20 }])}>${this.tr("add_schedule")}</button><div class="zone-fields"><label><input type="checkbox" .checked=${!!e.hvac_program_enabled} @change=${(i) => this.updateZone(t, "hvac_program_enabled", i.target.checked)}>${this.lang === "nl" ? "Oud aan/uit-programma gebruiken (optioneel)" : "Use previous on/off programme (optional)"}</label><label>${this.lang === "nl" ? "Verwarmen vanaf" : "Heat from"}<input type="time" .value=${String(e.hvac_on_time ?? "06:30")} @change=${(i) => this.updateZone(t, "hvac_on_time", i.target.value)}></label><label>${this.lang === "nl" ? "Uit vanaf" : "Off from"}<input type="time" .value=${String(e.hvac_off_time ?? "21:00")} @change=${(i) => this.updateZone(t, "hvac_off_time", i.target.value)}></label><label>${this.lang === "nl" ? "Programmatemperatuur" : "Programme temperature"}<input type="number" min="5" max="32" step="0.5" .value=${String(e.hvac_program_temperature ?? 19)} @change=${(i) => this.updateZone(t, "hvac_program_temperature", Number(i.target.value))}></label></div><p class="muted">${this.lang === "nl" ? "Dit programma was gekoppeld aan de oude thermostaat. Overname blijft uitgeschakeld tot je het bewust kiest; automatische bevoegdheid blijft afzonderlijk nodig." : "This programme belonged to the previous thermostat. It stays disabled until explicitly selected; automatic authority is still separately required."}</p></details>`;
  }
  updateSchedule(e, t, s, i) {
    const n = this.zones()[e].schedule ?? [];
    this.updateZone(e, "schedule", n.map((r, d) => d === t ? { ...r, [s]: i } : r));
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
 ${this.wizardStep === 1 ? a`<h3>${this.tr("discovered_rooms")}</h3>${this.setupView?.candidates?.map((e) => a`<div class="stat"><span>${e.name} · ${e.temperature_sources.length} ${this.tr("temperature")} · ${e.humidity_sources.length} ${this.tr("humidity")}</span><button ?disabled=${this.zones().some((t) => t.id === e.id)} @click=${() => this.change("zones", [...this.zones(), { id: e.id, name: e.name, area: e.area, temperature_sources: e.temperature_sources, humidity_sources: e.humidity_sources, co2_sources: e.co2_sources, voc_sources: e.voc_sources, actuator: e.actuators.length === 1 ? e.actuators[0] : "", control_enabled: !1, external_controller: "unknown", ownership_reviewed: !1 }])}>${this.tr("add")}</button></div>`) ?? this.tr("no_candidates")}` : c}
 ${this.wizardStep === 3 && this.data ? this.overview(this.data) : c}${this.wizardStep === 4 ? this.impactView() : c}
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
    return e ? a`<section class="card"><h2>${this.tr("settings_impact")}</h2><p>${e.effects.map((t) => this.reason(t)).join(" · ")}</p>${e.changes.map((t) => a`<p><b>${this.settingsView?.fields.find((s) => s.key === t.key)?.label[this.lang] ?? t.key}</b>: ${this.settingValue(t.before)} → ${this.settingValue(t.after)}</p>`)}${e.changes.length ? c : a`<p>${this.tr("no_changes")}</p>`}</section>` : c;
  }
  visibleZones(e) {
    return e.zones.filter((t) => !this.floorFilter || t.floor === this.floorFilter);
  }
  floorChoice() {
    return a`<label class="search">${this.tr("display_floor")}<select .value=${this.floorFilter} @change=${(e) => this.floorFilter = e.target.value}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((e) => a`<option value=${e} .selected=${this.floorFilter === e}>${this.tr(e || "all_floors")}</option>`)}</select></label>`;
  }
  plan(e) {
    return a`${this.floorChoice()}${this.overview(e)}<div class="grid">${this.metric(this.tr("outside"), e.outside, "°C")}${this.priceCard(e)}${this.metric(this.tr("presence"), e.presence)}${this.metric(this.tr("shower"), e.shower)}${e.electricity_source === "zephyr" ? this.metric(this.tr("electricity_zephyr"), e.electricity_price, "€/kWh") : c}</div>
  <div class="row"><h2>${this.tr("table")}</h2><div class="actions">${[24, 48, 72].map((t) => a`<button class=${t === this.hours ? "primary" : ""} @click=${() => this.hours = t}>${t} h</button>`)}</div></div>
  ${e.zones.length ? this.visibleZones(e).map((t) => a`<article class="card"><div class="row"><div><h2>${t.name || t.id}</h2>${t.floor ? a`<span class="muted">${this.tr(t.floor)}</span>` : c}<div class="muted">${this.num(t.temperature, "°C")} · ${this.num(t.humidity, "%")} · ${this.num(t.co2, "ppm")}</div></div><span class="pill">${this.reason(t.decision.reason)}</span></div>
   <thermis-timeline .timezone=${e.timezone ?? "UTC"} .history=${e.history} .forecast=${t.forecast} .zone=${t.id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"temperature"} .locale=${this.lang}></thermis-timeline>
   <div class="legend"><span><i class="line"></i>${this.tr("observed")}</span><span><i class="line dash"></i>${this.tr("predicted")}</span><span>${this.tr("desired")}: ${this.num(t.decision.desired, "°C")}</span></div>
   <p class="muted">${t.forecast.length ? this.tr("forecast_disclaimer") : this.tr("forecast_missing")}</p>${this.zoneInsights(t)}</article>`) : a`<p class="card empty">${this.tr("empty")}</p>`}
   ${e.tariffs.map((t) => a`<p class="muted">${this.tr("tariff_period")}: ${new Date(t.start).toLocaleString(this.lang)} → ${new Date(t.end).toLocaleString(this.lang)}</p>`)}`;
  }
  control(e) {
    return a`${this.authority(e)}${this.floorChoice()}<p class="banner">${e.armed ? this.tr("active_control_notice") : this.tr("mode_notice")} ${this.tr("manual")}</p>${this.visibleZones(e).map((t) => a`<section class="card"><div class="row"><h2>${t.name || t.id}</h2>${t.floor ? a`<span class="muted">${this.tr(t.floor)}</span>` : c}<span class="pill">${this.reason(t.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr("actual"), t.decision.actual, "°C")}${this.metric(this.tr("desired"), t.decision.desired, "°C")}</div>${t.actuator?.startsWith("climate.") ? a`<thermis-manual-thermostat .hass=${this.hass} .entity=${t.actuator}></thermis-manual-thermostat>` : c}<div class="automatic-advice"><h3>${this.lang === "nl" ? "Automatisch advies" : "Automatic advice"}</h3><p>${this.reason(t.decision.reason)}</p></div>${this.sourceSummary(t)}${this.zoneInsights(t)}${this.hass?.user?.is_admin ? a`<button ?disabled=${this.busy} @click=${() => this.mutate("test_proposal", { zone: t.id })}>${this.tr("test_notification")}</button>` : c}
  <div class="stat"><span>${this.tr("humidity")}</span><span>${this.num(t.humidity, "%")} · ${this.num(t.absolute_humidity, "g/m³")}</span></div><div class="stat"><span>${this.tr("co2")} / ${this.tr("voc")}</span><span>${this.num(t.co2, "ppm")} / ${this.num(t.voc, "µg/m³")}</span></div>
  ${t.heat_loss_w_estimated !== null && t.heat_loss_w_estimated !== void 0 ? a`<div class="stat"><span>${this.tr("heat_loss")}</span><span>${this.num(t.heat_loss_w_estimated, "W")}</span></div>` : c}
  ${t.rates ? Object.entries(t.rates).map(([s, i]) => a`<p class="muted">${this.tr("model")} · ${s}: ${this.num(i.value, "°C/h")} · ${i.samples} ${this.tr("samples")} · ${this.tr(i.ready ? "ready" : "not_ready")}</p>`) : c}
  ${this.hass?.user?.is_admin ? a`<form class="control-row" @submit=${(s) => {
      s.preventDefault();
      const i = new FormData(s.target);
      this.mutate("override", { zone: t.id, value: Number(i.get("value")), minutes: Number(i.get("minutes")) });
    }}><label>${this.tr("override")}<input name="value" type="number" step="0.5" min=${5} max=${32} .value=${String(t.decision.desired ?? 20)} required></label><label>${this.tr("minutes")}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr("apply")}</button><button type="button" @click=${() => this.mutate("clear_override", { zone: t.id })}>${this.tr("clear")}</button></form>` : c}</section>`)}${this.auditView(e)}`;
  }
  savings(e) {
    return a`${this.journalView(e)}<div class="grid">${this.metric(this.tr("consumption"), e.totals.amount_observed_today, "m³")}${this.metric(this.tr("cost"), e.totals.cost_observed_today, "€")}</div>${this.referenceView(e)}<section class="card"><p>${this.tr("coverage")}</p><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "csv" });
        O(g + "-intervals.csv", t.csv, "text/csv");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("csv")}</button></section>`;
  }
  entityPicker(e, t, s, i = !1, n) {
    return a`<ha-selector .hass=${this.hass} .selector=${{ entity: { domain: t, ...n ? { device_class: n } : {}, multiple: i } }} .value=${e ?? (i ? [] : "")} @value-changed=${(r) => {
      r.stopPropagation(), s(r.detail.value ?? (i ? [] : ""));
    }}></ha-selector>`;
  }
  field(e) {
    const t = this.draft[e.key], s = e.label[this.lang], i = e.kind === "integration" ? a`<ha-selector .hass=${this.hass} .selector=${{ config_entry: { integration: "google_sheets" } }} .value=${t ?? ""} @value-changed=${(n) => this.change(e.key, n.detail.value ?? "")}></ha-selector>` : e.kind === "entities" ? this.entityPicker(t, e.domains ?? [], (n) => this.change(e.key, n), !0) : e.kind === "entity" ? this.entityPicker(t, e.domains ?? [], (n) => this.change(e.key, n)) : e.key === "notification_service" ? a`<select aria-label=${s} .value=${String(t ?? "")} @change=${(n) => this.change(e.key, n.target.value)}><option value="" .selected=${!t}>${this.tr("panel_only")}</option>${this.settingsView?.notification_services?.map((n) => a`<option value=${n} .selected=${t === n}>${n.replace("notify.mobile_app_", "")}</option>`)}</select>` : e.kind === "boolean" ? a`<input type="checkbox" aria-label=${s} .checked=${!!t} @change=${(n) => this.change(e.key, n.target.checked)}>` : e.kind === "select" ? a`<select aria-label=${s} .value=${String(t ?? "")} @change=${(n) => this.change(e.key, n.target.value)}>${e.options?.map((n) => a`<option value=${n} .selected=${t === n}>${this.reason(n)}</option>`)}</select>` : a`<div><input aria-label=${s} type=${e.kind === "time" ? "time" : e.kind === "datetime" ? "datetime-local" : e.kind === "number" ? "number" : "text"} step=${e.kind === "number" ? "any" : c} min=${e.minimum ?? c} max=${e.maximum ?? c} .value=${e.kind === "datetime" ? $e(String(t ?? ""), this.settingsView?.timezone ?? this.data?.timezone ?? "UTC") : String(t ?? "")} @change=${(n) => {
      const r = n.target.value;
      this.change(e.key, e.kind === "number" ? bc(r, this.lang) : r);
    }}>${e.kind === "datetime" ? a`<small class="muted">${this.settingsView?.timezone ?? this.data?.timezone ?? "UTC"} · ${this.tr("date_example")}</small>` : c}</div>`;
    return a`<div class="field"><label>${s}<div class="muted">${e.unit ?? ""}</div></label><div>${i}<small class="muted">${JSON.stringify(t) === JSON.stringify(e.default) ? this.lang === "nl" ? "Standaardwaarde" : "Default value" : this.lang === "nl" ? "Eigen waarde" : "Own value"} · <button type="button" class="reset-field" @click=${() => this.change(e.key, structuredClone(e.default))}>${this.lang === "nl" ? "terug naar de standaard" : "back to default"} (${typeof e.default == "boolean" ? this.lang === "nl" ? e.default ? "aan" : "uit" : e.default ? "on" : "off" : Array.isArray(e.default) ? e.default.length ? JSON.stringify(e.default) : "—" : String(e.default || "—")})</button></small></div><details><summary aria-label=${this.tr("help")}>i</summary><p>${e.help[this.lang]}<br>${this.tr("recommended")}: ${String(e.default)} ${e.unit ?? ""}${e.minimum !== void 0 ? a`<br>${this.tr("allowed")}: ${e.minimum}–${e.maximum} ${e.unit ?? ""}` : c}</p></details></div>`;
  }
  zoneEditor(e, t) {
    return a`<div class="zone-editor"><div class="row"><h3>${String(e.name || e.id)}</h3><button @click=${() => this.change("zones", this.zones().filter((s, i) => i !== t).map((s) => ({ ...s, control_zones: (s.control_zones ?? []).filter((i) => i !== e.id) })))}>${this.tr("remove")}</button></div><div class="zone-fields">
  <label>${this.tr("name")}<input .value=${String(e.name ?? "")} @change=${(s) => this.updateZone(t, "name", s.target.value)}></label>
  <label>${this.tr("floor")}<select .value=${String(e.floor ?? "")} @change=${(s) => this.updateZone(t, "floor", s.target.value)}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((s) => a`<option value=${s} .selected=${(e.floor ?? "") === s}>${this.tr(s || "unassigned")}</option>`)}</select></label>
  <label><input type="checkbox" .checked=${e.control_enabled !== !1} @change=${(s) => this.updateZone(t, "control_enabled", s.target.checked)}> ${this.tr("control_enabled")}</label>
  ${["temperature", "humidity", "co2", "voc"].map((s) => a`<label>${this.tr(s)}${this.entityPicker(e[s + "_sources"] ?? (e[s] ? [e[s]] : []), ["sensor"], (i) => {
      this.updateZone(t, s + "_sources", i), this.updateZone(t, s, "");
    }, !0, s === "voc" ? void 0 : s === "co2" ? "carbon_dioxide" : s)}</label>`)}
  <label>${this.tr("aggregation")}<select .value=${String(e.aggregation ?? "mean")} @change=${(s) => this.updateZone(t, "aggregation", s.target.value)}>${["mean", "median"].map((s) => a`<option value=${s} .selected=${(e.aggregation ?? "mean") === s}>${this.tr(s)}</option>`)}</select></label>
  <label>${this.tr("minimum_sources")}<input type="number" min="1" max="20" .value=${String(e.minimum_sources ?? 1)} @change=${(s) => this.updateZone(t, "minimum_sources", Number(s.target.value))}></label>
  <label>${this.tr("actuator")}${this.entityPicker(e.actuator, ["climate"], (s) => this.updateZone(t, "actuator", s))}</label>
  <label>${this.tr("window")}${this.entityPicker(e.window, ["binary_sensor", "input_boolean"], (s) => this.updateZone(t, "window", s))}</label>
  ${c}
  ${c}
  </div><details><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("source_age_help")}</p><div class="zone-fields">${[...new Set(["temperature", "humidity", "co2", "voc"].flatMap((s) => e[s + "_sources"] ?? (e[s] ? [e[s]] : [])))].map((s) => a`<label>${this.entityName(s)}<small class="muted">${s}</small><input type="number" min="60" max="86400" .value=${String(e.source_max_age?.[s] ?? this.draft.stale_seconds ?? 900)} @change=${(i) => this.updateZone(t, "source_max_age", { ...e.source_max_age ?? {}, [s]: Number(i.target.value) })}></label>`)}</div></details>${this.advancedZone(e, t)}</div>`;
  }
  entityName(e) {
    return String(this.hass?.states[e]?.attributes.friendly_name ?? e);
  }
  versionCheck() {
    const e = this.hass?.states["update." + g], t = e?.attributes;
    return a`<p class="muted">${this.tr("installed")}: ${this.data?.version ?? "—"} · ${t ? a`${this.tr("latest")}: ${String(t.latest_version ?? "—")} · ${this.tr(e?.state === "on" ? "update_available" : "up_to_date")}` : this.tr("version_unavailable")} <a href="/config/marketplace">Marketplace</a>${typeof t?.release_url == "string" && t.release_url.startsWith("https://github.com/remb0/") ? a` · <a href=${t.release_url} target="_blank" rel="noopener">${this.tr("release_notes")}</a>` : c}</p>`;
  }
  authority(e) {
    return a`<section class="card"><h2>${this.tr("armed")}</h2><p class="muted">${this.tr("authority_help")}</p>${this.hass?.user?.is_admin ? a`<div class="control-row"><label>${this.tr("armed")}<select .value=${this.selectedControl} @change=${(t) => {
      this.selectedControl = t.target.value, this.controlEdited = !0;
    }}>${["shadow", "without_notifications", "with_notifications"].map((t) => a`<option value=${t} .selected=${this.selectedControl === t}>${this.tr("authority_" + t)}</option>`)}</select></label><button ?disabled=${this.busy} @click=${() => this.mutate("control", { control: this.selectedControl })}>${this.tr("apply")}</button></div>` : c}<p>${this.tr("active_authority")}: ${this.tr("authority_" + (e.control ?? "shadow"))}</p></section>
  ${(e.proposals ?? []).map((t) => a`<section class="card"><h3>${t.simulation ? this.tr("simulation") : this.tr("proposal")} · ${t.name}</h3><p>${this.num(t.value, "°C")} ${t.hvac_mode ?? ""} · ${this.tr("expires")}: ${new Date(t.expires * 1e3).toLocaleString(this.lang)}</p>${this.hass?.user?.is_admin ? a`<div class="actions"><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "accept" })}>${this.tr(t.simulation ? "simulate" : "execute")}</button><button ?disabled=${this.busy} @click=${() => this.mutate("respond", { id: t.id, choice: "skip" })}>${this.tr("skip")}</button></div>` : c}</section>`)}`;
  }
  sourceSummary(e) {
    return a`${Object.entries(e.samples ?? {}).filter(([, t]) => t.sources.length).map(([t, s]) => a`<details class="source-summary"><summary>${this.tr(t)} · <span class=${s.valid_sources === s.sources.length ? "source-ok" : "source-attention"}>${s.valid_sources === s.sources.length ? "✓" : "⚠"} ${s.valid_sources}/${s.sources.length}${s.valid_sources === s.sources.length ? "" : this.lang === "nl" ? " · aandacht nodig" : " · attention needed"}</span> · ${this.tr("minimum_sources")}: ${s.required_sources} · ${this.tr("source_confidence")}: ${this.num((s.confidence ?? 0) * 100, "%")} · ${this.tr("spread")}: ${this.num(s.spread)}</summary>${s.sources.map((i) => a`<p>${i.name}: ${this.num(i.value)} · ${this.tr(i.included ? "included" : "excluded")} · ${this.tr("sample_age")}: ${this.num(i.age_seconds === null ? null : i.age_seconds / 60, "min")} / ${this.num(i.maximum_age_seconds / 60, "min")} · ${i.flags?.map((n) => this.reason(n)).join(", ") ?? ""}</p>`)}</details>`)}`;
  }
  settings() {
    const e = this.settingsView;
    if (!e) return a`<p>${this.tr("loading")}</p>`;
    const t = [...new Set(e.fields.filter((s) => s.kind !== "zones").map((s) => s.group))];
    return a`${this.wizardStep >= 0 ? this.wizard() : a`<button @click=${() => this.startWizard()}>${this.tr("setup_wizard")}</button>`}${this.impactView()}<div class="actions"><button @click=${() => this.previewSettings()}>${this.tr("preview_changes")}</button><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("settings", this.draft)}>${this.tr("save")}</button><button @click=${() => O(g + "-config.json", JSON.stringify({ domain: g, version: 1, settings: this.draft }, null, 2), "application/json")}>${this.tr("export")}</button><label><button @click=${() => this.renderRoot.querySelector("#import")?.click()}>${this.tr("import_config")}</button><input id="import" type="file" accept="application/json" hidden @change=${async (s) => {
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
      return i.length ? a`<section class="card"><h2>${this.tr("groups." + s)}</h2>${i.map((n) => this.field(n))}</section>` : c;
    })}
  ${this.wizardStep < 0 || [1, 2].includes(this.wizardStep) ? a`<section class="card"><h2>${this.tr("zone")}</h2>${this.zones().map((s, i) => this.zoneEditor(s, i))}<button @click=${() => this.change("zones", [...this.zones(), { id: "zone_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12), name: this.tr("default_name") }])}>+ ${this.tr("add")}</button></section>` : c}`;
  }
  diagnostics(e) {
    return a`<thermis-context-sources .hass=${this.hass} .entities=${e.context_sources ?? []} .cvEntities=${e.cv_comparison_sources ?? []}></thermis-context-sources>${this.maintenanceView(e)}${this.ownershipDetails(e)}${this.practiceView(e)}<section class="card"><h2>${this.tr("diagnostics")}</h2><div class="stat"><span>${this.tr("mode")}</span><strong>${this.reason(e.mode)}</strong></div><div class="stat"><span>${this.tr("armed")}</span><strong>${this.tr("authority_" + (e.control ?? "shadow"))}</strong></div><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "diagnostics" });
        O(g + "-diagnostics.json", JSON.stringify(t, null, 2), "application/json");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("diagnostic_export")}</button></section>
  <section class="card"><h2>${this.tr("issues")}</h2>${e.issues.length ? e.issues.map((t) => a`<p class="banner">${this.tr(t.role ?? "source")} · ${t.entity ? this.entityName(t.entity) : t.zone ?? ""}<br><span class="muted">${this.reason(t.code)}${t.age_seconds !== void 0 ? a` · ${this.tr("sample_age")}: ${this.num(t.age_seconds / 60, "min")} / ${this.num((t.maximum_age_seconds ?? 0) / 60, "min")}` : c}${t.required_sources !== void 0 ? a` · ${t.valid_sources}/${t.required_sources}` : c}</span></p>`) : a`<p class="good">${this.tr("no_issues")}</p>`}</section><section class="card"><h2>${this.tr("events")}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("reason")}</th></tr></thead><tbody>${[...e.events].reverse().map((t) => a`<tr><td>${new Date(t.at).toLocaleString(this.lang)}</td><td>${t.zone ?? "—"}</td><td>${t.code} · ${this.reason(t.reason ?? null)}</td></tr>`)}</tbody></table>${e.events.length ? c : a`<p class="muted">${this.tr("no_events")}</p>`}</div></section>`;
  }
}
function xc() {
  const o = g + "-fonts";
  if (document.getElementById(o)) return;
  const e = document.createElement("style");
  e.id = o, e.textContent = [["Inter", 400, "inter-latin-400-normal.woff2"], ["Inter", 600, "inter-latin-600-normal.woff2"], ["Inter", 700, "inter-latin-700-normal.woff2"], ["Space Grotesk", 700, "space-grotesk-latin-700-normal.woff2"]].map(([t, s, i]) => `@font-face{font-family:'${t}';font-weight:${s};font-display:swap;src:url('/${g}_static/fonts/${i}') format('woff2')}`).join(""), document.head.append(e);
}
xc();
customElements.get(g + "-panel") || customElements.define(g + "-panel", kc);
class zc extends y {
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
    return a`<ha-card header=${g.toUpperCase()}><div style="padding:16px"><p>${V(T(this.hass?.language), this.data?.armed ? "reasons." + this.data.mode : "shadow")}</p>${this.error ? a`<p>${this.error}</p>` : c}${e.map((t) => a`<p><b>${t.name || t.id}</b> · ${t.temperature ?? "—"} °C · ${t.humidity ?? "—"} %<br>${V(T(this.hass?.language), "desired")}: ${t.decision.desired ?? "—"} · ${V(T(this.hass?.language), "reasons." + t.decision.reason)}</p>`)}</div></ha-card>`;
  }
}
customElements.get(g + "-card") || customElements.define(g + "-card", zc);
const G = window;
G.customCards = G.customCards ?? [];
G.customCards.some((o) => o.type === g + "-card") || G.customCards.push({ type: g + "-card", name: g.toUpperCase(), description: "Qualified observations and shadow proposals" });
export {
  kc as Panel
};
