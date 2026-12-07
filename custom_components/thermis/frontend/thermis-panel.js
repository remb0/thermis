const T = globalThis, Z = T.ShadowRoot && (T.ShadyCSS === void 0 || T.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, J = /* @__PURE__ */ Symbol(), ie = /* @__PURE__ */ new WeakMap();
let ge = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== J) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Z && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = ie.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && ie.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const xe = (o) => new ge(typeof o == "string" ? o : o + "", void 0, J), K = (o, ...e) => {
  const t = o.length === 1 ? o[0] : e.reduce((s, i, n) => s + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + o[n + 1], o[0]);
  return new ge(t, o, J);
}, Ae = (o, e) => {
  if (Z) o.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), i = T.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = t.cssText, o.appendChild(s);
  }
}, ne = Z ? (o) => o : (o) => o instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return xe(t);
})(o) : o;
const { is: ke, defineProperty: ze, getOwnPropertyDescriptor: Se, getOwnPropertyNames: Ce, getOwnPropertySymbols: Ee, getPrototypeOf: Ne } = Object, j = globalThis, oe = j.trustedTypes, Pe = oe ? oe.emptyScript : "", Oe = j.reactiveElementPolyfillSupport, E = (o, e) => o, G = { toAttribute(o, e) {
  switch (e) {
    case Boolean:
      o = o ? Pe : null;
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
} }, fe = (o, e) => !ke(o, e), re = { attribute: !0, type: String, converter: G, reflect: !1, useDefault: !1, hasChanged: fe };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), j.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let k = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = re) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(e, s, t);
      i !== void 0 && ze(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: i, set: n } = Se(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? re;
  }
  static _$Ei() {
    if (this.hasOwnProperty(E("elementProperties"))) return;
    const e = Ne(this);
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
    return Ae(e, this.constructor.elementStyles), e;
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
      const n = (s.converter?.toAttribute !== void 0 ? s.converter : G).toAttribute(t, s.type);
      this._$Em = e, n == null ? this.removeAttribute(i) : this.setAttribute(i, n), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const s = this.constructor, i = s._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const n = s.getPropertyOptions(i), r = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : G;
      this._$Em = i;
      const d = r.fromAttribute(t, n.type);
      this[i] = d ?? this._$Ej?.get(i) ?? d, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, i = !1, n) {
    if (e !== void 0) {
      const r = this.constructor;
      if (i === !1 && (n = this[e]), s ??= r.getPropertyOptions(e), !((s.hasChanged ?? fe)(n, t) || s.useDefault && s.reflect && n === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, s)))) return;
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
k.elementStyles = [], k.shadowRootOptions = { mode: "open" }, k[E("elementProperties")] = /* @__PURE__ */ new Map(), k[E("finalized")] = /* @__PURE__ */ new Map(), Oe?.({ ReactiveElement: k }), (j.reactiveElementVersions ??= []).push("2.1.2");
const X = globalThis, ae = (o) => o, R = X.trustedTypes, ce = R ? R.createPolicy("lit-html", { createHTML: (o) => o }) : void 0, $e = "$lit$", v = `lit$${Math.random().toFixed(9).slice(2)}$`, ve = "?" + v, Me = `<${ve}>`, A = document, N = () => A.createComment(""), P = (o) => o === null || typeof o != "object" && typeof o != "function", Q = Array.isArray, Te = (o) => Q(o) || typeof o?.[Symbol.iterator] == "function", W = `[ 	
\f\r]`, C = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, le = /-->/g, de = />/g, y = RegExp(`>|${W}(?:([^\\s"'>=/]+)(${W}*=${W}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), he = /'/g, pe = /"/g, be = /^(?:script|style|textarea|title)$/i, ye = (o) => (e, ...t) => ({ _$litType$: o, strings: e, values: t }), l = ye(1), w = ye(2), z = /* @__PURE__ */ Symbol.for("lit-noChange"), p = /* @__PURE__ */ Symbol.for("lit-nothing"), ue = /* @__PURE__ */ new WeakMap(), _ = A.createTreeWalker(A, 129);
function we(o, e) {
  if (!Q(o) || !o.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ce !== void 0 ? ce.createHTML(e) : e;
}
const Ue = (o, e) => {
  const t = o.length - 1, s = [];
  let i, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = C;
  for (let d = 0; d < t; d++) {
    const c = o[d];
    let h, m, u = -1, f = 0;
    for (; f < c.length && (r.lastIndex = f, m = r.exec(c), m !== null); ) f = r.lastIndex, r === C ? m[1] === "!--" ? r = le : m[1] !== void 0 ? r = de : m[2] !== void 0 ? (be.test(m[2]) && (i = RegExp("</" + m[2], "g")), r = y) : m[3] !== void 0 && (r = y) : r === y ? m[0] === ">" ? (r = i ?? C, u = -1) : m[1] === void 0 ? u = -2 : (u = r.lastIndex - m[2].length, h = m[1], r = m[3] === void 0 ? y : m[3] === '"' ? pe : he) : r === pe || r === he ? r = y : r === le || r === de ? r = C : (r = y, i = void 0);
    const $ = r === y && o[d + 1].startsWith("/>") ? " " : "";
    n += r === C ? c + Me : u >= 0 ? (s.push(h), c.slice(0, u) + $e + c.slice(u) + v + $) : c + v + (u === -2 ? d : $);
  }
  return [we(o, n + (o[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class O {
  constructor({ strings: e, _$litType$: t }, s) {
    let i;
    this.parts = [];
    let n = 0, r = 0;
    const d = e.length - 1, c = this.parts, [h, m] = Ue(e, t);
    if (this.el = O.createElement(h, s), _.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (i = _.nextNode()) !== null && c.length < d; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const u of i.getAttributeNames()) if (u.endsWith($e)) {
          const f = m[r++], $ = i.getAttribute(u).split(v), b = /([.?@])?(.*)/.exec(f);
          c.push({ type: 1, index: n, name: b[2], strings: $, ctor: b[1] === "." ? Re : b[1] === "?" ? He : b[1] === "@" ? je : B }), i.removeAttribute(u);
        } else u.startsWith(v) && (c.push({ type: 6, index: n }), i.removeAttribute(u));
        if (be.test(i.tagName)) {
          const u = i.textContent.split(v), f = u.length - 1;
          if (f > 0) {
            i.textContent = R ? R.emptyScript : "";
            for (let $ = 0; $ < f; $++) i.append(u[$], N()), _.nextNode(), c.push({ type: 2, index: ++n });
            i.append(u[f], N());
          }
        }
      } else if (i.nodeType === 8) if (i.data === ve) c.push({ type: 2, index: n });
      else {
        let u = -1;
        for (; (u = i.data.indexOf(v, u + 1)) !== -1; ) c.push({ type: 7, index: n }), u += v.length - 1;
      }
      n++;
    }
  }
  static createElement(e, t) {
    const s = A.createElement("template");
    return s.innerHTML = e, s;
  }
}
function S(o, e, t = o, s) {
  if (e === z) return e;
  let i = s !== void 0 ? t._$Co?.[s] : t._$Cl;
  const n = P(e) ? void 0 : e._$litDirective$;
  return i?.constructor !== n && (i?._$AO?.(!1), n === void 0 ? i = void 0 : (i = new n(o), i._$AT(o, t, s)), s !== void 0 ? (t._$Co ??= [])[s] = i : t._$Cl = i), i !== void 0 && (e = S(o, i._$AS(o, e.values), i, s)), e;
}
class De {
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
    const { el: { content: t }, parts: s } = this._$AD, i = (e?.creationScope ?? A).importNode(t, !0);
    _.currentNode = i;
    let n = _.nextNode(), r = 0, d = 0, c = s[0];
    for (; c !== void 0; ) {
      if (r === c.index) {
        let h;
        c.type === 2 ? h = new M(n, n.nextSibling, this, e) : c.type === 1 ? h = new c.ctor(n, c.name, c.strings, this, e) : c.type === 6 && (h = new Be(n, this, e)), this._$AV.push(h), c = s[++d];
      }
      r !== c?.index && (n = _.nextNode(), r++);
    }
    return _.currentNode = A, i;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class M {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, s, i) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = i, this._$Cv = i?.isConnected ?? !0;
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
    e = S(this, e, t), P(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== z && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Te(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && P(this._$AH) ? this._$AA.nextSibling.data = e : this.T(A.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: s } = e, i = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = O.createElement(we(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === i) this._$AH.p(t);
    else {
      const n = new De(i, this), r = n.u(this.options);
      n.p(t), this.T(r), this._$AH = n;
    }
  }
  _$AC(e) {
    let t = ue.get(e.strings);
    return t === void 0 && ue.set(e.strings, t = new O(e)), t;
  }
  k(e) {
    Q(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, i = 0;
    for (const n of e) i === t.length ? t.push(s = new M(this.O(N()), this.O(N()), this, this.options)) : s = t[i], s._$AI(n), i++;
    i < t.length && (this._$AR(s && s._$AB.nextSibling, i), t.length = i);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const s = ae(e).nextSibling;
      ae(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class B {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, i, n) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = t, this._$AM = i, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = p;
  }
  _$AI(e, t = this, s, i) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) e = S(this, e, t, 0), r = !P(e) || e !== this._$AH && e !== z, r && (this._$AH = e);
    else {
      const d = e;
      let c, h;
      for (e = n[0], c = 0; c < n.length - 1; c++) h = S(this, d[s + c], t, c), h === z && (h = this._$AH[c]), r ||= !P(h) || h !== this._$AH[c], h === p ? e = p : e !== p && (e += (h ?? "") + n[c + 1]), this._$AH[c] = h;
    }
    r && !i && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Re extends B {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class He extends B {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class je extends B {
  constructor(e, t, s, i, n) {
    super(e, t, s, i, n), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = S(this, e, t, 0) ?? p) === z) return;
    const s = this._$AH, i = e === p && s !== p || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, n = e !== p && (s === p || i);
    i && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Be {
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
const Ie = X.litHtmlPolyfillSupport;
Ie?.(O, M), (X.litHtmlVersions ??= []).push("3.3.3");
const Ve = (o, e, t) => {
  const s = t?.renderBefore ?? e;
  let i = s._$litPart$;
  if (i === void 0) {
    const n = t?.renderBefore ?? null;
    s._$litPart$ = i = new M(e.insertBefore(N(), n), n, void 0, t ?? {});
  }
  return i._$AI(o), i;
};
const Y = globalThis;
class x extends k {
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
    return z;
  }
}
x._$litElement$ = !0, x.finalized = !0, Y.litElementHydrateSupport?.({ LitElement: x });
const Le = Y.litElementPolyfillSupport;
Le?.({ LitElement: x });
(Y.litElementVersions ??= []).push("4.2.2");
const We = K`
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
`, qe = "Plan", Fe = "Control", Ge = "Savings", Ze = "Settings", Je = "Diagnostics", Ke = "Shadow mode · physical control locked", Xe = "Refresh", Qe = "Connecting to Home Assistant…", Ye = "Connection failed. Retry or check Diagnostics.", et = "No zones configured. Add sources and zones in Settings.", tt = "Measured history", st = "Prediction", it = "No qualified prediction yet. Requires weather coverage and enough valid learning samples.", nt = "Outside", ot = "Current tariff", rt = "Presence", at = "Shower", ct = "Vacation", lt = "Unknown", dt = "Yes", ht = "No", pt = "Temperature", ut = "Humidity", mt = "CO₂", gt = "VOC", ft = "Proposed target", $t = "Actual target", vt = "Reason", bt = "Blocked by", yt = "Temporary proposal", wt = "Duration (minutes)", _t = "Apply", xt = "Clear override", At = "Save settings", kt = "Search settings", zt = "Import configuration", St = "Restore defaults", Ct = "Zone", Et = "Add zone", Nt = "Remove", Pt = "Name", Ot = "Actuator", Mt = "Open window", Tt = "Select stages (low to high, comma separated)", Ut = "Number device minimum", Dt = "Number device maximum", Rt = "Area", Ht = "Device", jt = "Duration", Bt = "Observed intervals only; this is not a complete day total.", It = "Savings are not established yet. Reference model and uncertainty need calibration; no financial claim is made.", Vt = "Observed consumption today", Lt = "Known cost of observed intervals", Wt = "Reference method", qt = "Download CSV", Ft = "Anonymous diagnostics", Gt = "Mode", Zt = "Physical authority", Jt = "Source checks", Kt = "Decision and action log", Xt = "Actuator lock active", Qt = "No configured-source issues detected.", Yt = "No action requests recorded.", es = "Now", ts = "Source", ss = "Information", is = "Unit", ns = "Initial value", os = "Allowed range", rs = "Configuration imported in Shadow Mode.", as = "Settings saved. Physical authority remains disabled.", cs = "Request failed", ls = "Restore defaults? Source selections and zones will be cleared. History remains stored.", ds = "No loaded integration entry. Add the integration under Devices & services.", hs = "Future", ps = "Past", us = "Estimated sensible heat loss", ms = "Outdoor air is drier", gs = "Thermal learning", fs = "samples", $s = "Ready", vs = "Not ready", bs = "Observations and proposals", ys = "Beta · observe and validate", ws = "Tariff validity", _s = "Available weather forecast", xs = "Existing manual override has priority.", As = "New zone", ks = "Changing mode never arms physical control in this beta.", zs = "Prediction is a simplified model, not an observed outcome. The band describes empirical rate spread.", Ss = { comfort: "Comfort period", night: "Night setback", away: "Confirmed absence", vacation: "Vacation", manual_override: "Manual override", summer: "Summer mode", open_window: "Open window", frost: "Frost protection", missing_temperature: "Temperature unavailable", air_quality: "Air quality priority", shower_or_humidity: "Shower, cooking or humidity demand", drying: "Drying in progress", dry: "Dry conditions confirmed", base_ventilation: "Necessary base ventilation", missing_sensors: "Sensor failure fallback", boost_limit_check_sensors: "Boost timer limit: check sensors", minimum_switch_interval: "Minimum switching interval", shadow: "Shadow mode", monitoring: "Monitoring", paused: "Paused", not_armed: "Physical authority not granted", advice: "Advice", automatic: "Automatic", sensor_unavailable_or_stale: "Missing or stale measurement", competing_controller: "Another controller owns this actuator" }, Cs = {
  plan: qe,
  control: Fe,
  savings: Ge,
  settings: Ze,
  diagnostics: Je,
  shadow: Ke,
  refresh: Xe,
  loading: Qe,
  error: Ye,
  empty: et,
  observed: tt,
  predicted: st,
  forecast_missing: it,
  outside: nt,
  price: ot,
  presence: rt,
  shower: at,
  vacation: ct,
  unknown: lt,
  yes: dt,
  no: ht,
  temperature: pt,
  humidity: ut,
  co2: mt,
  voc: gt,
  desired: ft,
  actual: $t,
  reason: vt,
  blocked: bt,
  override: yt,
  minutes: wt,
  apply: _t,
  clear: xt,
  save: At,
  search: kt,
  export: "Export configuration",
  import_config: zt,
  reset: St,
  zone: Ct,
  add: Et,
  remove: Nt,
  name: Pt,
  actuator: Ot,
  window: Mt,
  select_options: Tt,
  number_min: Ut,
  number_max: Dt,
  area: Rt,
  device: Ht,
  duration: jt,
  coverage: Bt,
  no_savings: It,
  consumption: Vt,
  cost: Lt,
  reference: Wt,
  csv: qt,
  diagnostic_export: Ft,
  mode: Gt,
  armed: Zt,
  issues: Jt,
  events: Kt,
  safe: Xt,
  no_issues: Qt,
  no_events: Yt,
  now: es,
  source: ts,
  help: ss,
  unit: is,
  recommended: ns,
  allowed: os,
  imported: rs,
  saved: as,
  failed: cs,
  confirm_reset: ls,
  no_entry: ds,
  future: hs,
  past: ps,
  heat_loss: us,
  drying: ms,
  model: gs,
  samples: fs,
  ready: $s,
  not_ready: vs,
  table: bs,
  beta: ys,
  tariff_period: ws,
  weather: _s,
  manual: xs,
  default_name: As,
  mode_notice: ks,
  forecast_disclaimer: zs,
  reasons: Ss
}, Es = "Plan", Ns = "Regeling", Ps = "Besparing", Os = "Instellingen", Ms = "Diagnose", Ts = "Shadow Mode · fysieke aansturing geblokkeerd", Us = "Vernieuwen", Ds = "Verbinden met Home Assistant…", Rs = "Verbinding mislukt. Probeer opnieuw of controleer Diagnose.", Hs = "Nog geen zones ingesteld. Voeg bronnen en zones toe via Instellingen.", js = "Gemeten historie", Bs = "Voorspelling", Is = "Nog geen onderbouwde voorspelling. Weersgegevens en voldoende geldige leermonsters zijn vereist.", Vs = "Buiten", Ls = "Actueel tarief", Ws = "Aanwezigheid", qs = "Douche", Fs = "Vakantie", Gs = "Onbekend", Zs = "Ja", Js = "Nee", Ks = "Temperatuur", Xs = "Vochtigheid", Qs = "CO₂", Ys = "VOC", ei = "Voorgesteld doel", ti = "Werkelijk doel", si = "Reden", ii = "Geblokkeerd door", ni = "Tijdelijk voorstel", oi = "Duur (minuten)", ri = "Toepassen", ai = "Override opheffen", ci = "Instellingen opslaan", li = "Instellingen zoeken", di = "Configuratie importeren", hi = "Standaardwaarden herstellen", pi = "Zone", ui = "Zone toevoegen", mi = "Verwijderen", gi = "Naam", fi = "Apparaat voor aansturing", $i = "Open raam", vi = "Select-standen (laag naar hoog, met komma’s)", bi = "Minimum number-apparaat", yi = "Maximum number-apparaat", wi = "Ruimte", _i = "Apparaat", xi = "Duur", Ai = "Alleen geobserveerde intervallen; dit is geen volledig dagtotaal.", ki = "Besparing is nog niet vastgesteld. Het referentiemodel en de onzekerheid moeten worden gekalibreerd; er wordt geen financiële claim gedaan.", zi = "Geobserveerd verbruik vandaag", Si = "Bekende kosten van geobserveerde intervallen", Ci = "Referentiemethode", Ei = "CSV downloaden", Ni = "Anonieme diagnose", Pi = "Bedrijfsmodus", Oi = "Fysieke aanstuurbevoegdheid", Mi = "Broncontroles", Ti = "Beslissingen en acties", Ui = "Apparaatblokkade actief", Di = "Geen problemen bij geconfigureerde bronnen gevonden.", Ri = "Nog geen aanstuurverzoeken vastgelegd.", Hi = "Nu", ji = "Bron", Bi = "Informatie", Ii = "Eenheid", Vi = "Beginwaarde", Li = "Toegestaan bereik", Wi = "Configuratie geïmporteerd in Shadow Mode.", qi = "Instellingen opgeslagen. Fysieke aansturing blijft geblokkeerd.", Fi = "Verzoek mislukt", Gi = "Standaardwaarden herstellen? Bronselecties en zones worden gewist. Historie blijft bewaard.", Zi = "Geen geladen integratie. Voeg deze toe via Apparaten & diensten.", Ji = "Toekomst", Ki = "Verleden", Xi = "Geschat voelbaar warmteverlies", Qi = "Buitenlucht is droger", Yi = "Thermisch leren", en = "monsters", tn = "Gereed", sn = "Nog niet gereed", nn = "Metingen en voorstellen", on = "Bèta · observeren en valideren", rn = "Tarief geldig", an = "Beschikbare weersverwachting", cn = "Bestaande handmatige override houdt voorrang.", ln = "Nieuwe zone", dn = "Een andere modus geeft in deze bèta nooit fysieke aanstuurbevoegdheid.", hn = "Voorspelling uit een vereenvoudigd model, geen meting. De band toont empirische spreiding in geleerde snelheden.", pn = { comfort: "Comfortperiode", night: "Nachtverlaging", away: "Bevestigd afwezig", vacation: "Vakantie", manual_override: "Handmatige override", summer: "Zomerstand", open_window: "Open raam", frost: "Vorstbescherming", missing_temperature: "Temperatuur ontbreekt", air_quality: "Luchtkwaliteit heeft voorrang", shower_or_humidity: "Douche, koken of vochtvraag", drying: "Badkamer droogt", dry: "Droge toestand bevestigd", base_ventilation: "Noodzakelijke basisventilatie", missing_sensors: "Terugval bij sensorstoring", boost_limit_check_sensors: "Boosttimer bereikt: controleer sensoren", minimum_switch_interval: "Minimale schakeltijd", shadow: "Shadow Mode", monitoring: "Monitoring", paused: "Gepauzeerd", not_armed: "Geen fysieke aanstuurbevoegdheid", advice: "Advies", automatic: "Automatisch", sensor_unavailable_or_stale: "Ontbrekende of oude meting", competing_controller: "Andere regeling bezit dit apparaat" }, un = {
  plan: Es,
  control: Ns,
  savings: Ps,
  settings: Os,
  diagnostics: Ms,
  shadow: Ts,
  refresh: Us,
  loading: Ds,
  error: Rs,
  empty: Hs,
  observed: js,
  predicted: Bs,
  forecast_missing: Is,
  outside: Vs,
  price: Ls,
  presence: Ws,
  shower: qs,
  vacation: Fs,
  unknown: Gs,
  yes: Zs,
  no: Js,
  temperature: Ks,
  humidity: Xs,
  co2: Qs,
  voc: Ys,
  desired: ei,
  actual: ti,
  reason: si,
  blocked: ii,
  override: ni,
  minutes: oi,
  apply: ri,
  clear: ai,
  save: ci,
  search: li,
  export: "Configuratie exporteren",
  import_config: di,
  reset: hi,
  zone: pi,
  add: ui,
  remove: mi,
  name: gi,
  actuator: fi,
  window: $i,
  select_options: vi,
  number_min: bi,
  number_max: yi,
  area: wi,
  device: _i,
  duration: xi,
  coverage: Ai,
  no_savings: ki,
  consumption: zi,
  cost: Si,
  reference: Ci,
  csv: Ei,
  diagnostic_export: Ni,
  mode: Pi,
  armed: Oi,
  issues: Mi,
  events: Ti,
  safe: Ui,
  no_issues: Di,
  no_events: Ri,
  now: Hi,
  source: ji,
  help: Bi,
  unit: Ii,
  recommended: Vi,
  allowed: Li,
  imported: Wi,
  saved: qi,
  failed: Fi,
  confirm_reset: Gi,
  no_entry: Zi,
  future: Ji,
  past: Ki,
  heat_loss: Xi,
  drying: Qi,
  model: Yi,
  samples: en,
  ready: tn,
  not_ready: sn,
  table: nn,
  beta: on,
  tariff_period: rn,
  weather: an,
  manual: cn,
  default_name: ln,
  mode_notice: dn,
  forecast_disclaimer: hn,
  reasons: pn
}, me = { nl: un, en: Cs };
function U(o) {
  return o?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function D(o, e, t = {}) {
  const s = (n) => {
    let r = n;
    for (const d of e.split(".")) {
      if (r === null || typeof r != "object") return;
      r = r[d];
    }
    return typeof r == "string" ? r : void 0;
  };
  return (s(me[o]) ?? s(me.en) ?? e).replace(
    /\{(\w+)\}/g,
    (n, r) => r in t ? String(t[r]) : n
  );
}
function mn(o, e) {
  let t = o.trim().replace(/\s/g, "");
  if (!t || ((new Intl.NumberFormat(e).format(1.5).includes(",") ? "," : ".") === "," ? t = t.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".") : t = t.replace(/,(?=\d{3}(\D|$))/g, ""), !/^[-+]?\d*\.?\d+$/.test(t))) return null;
  const i = Number(t);
  return Number.isFinite(i) ? i : null;
}
function gn(o, e, t) {
  return o ? Object.entries(o).filter(
    ([s, i]) => s.startsWith(`${e}.`) && !0
  ).map(([s, i]) => ({
    id: s,
    name: String(i.attributes?.friendly_name ?? s)
  })).sort((s, i) => s.name.localeCompare(i.name) || s.id.localeCompare(i.id)) : [];
}
function q(o, e, t, s, i, n = 900) {
  const r = [];
  let d = [], c = null;
  for (const h of o)
    h.at < e || h.at > t || ((h.value === null || !Number.isFinite(h.value) || c !== null && h.at - c > 7200) && (d.length && r.push(d.join(" ")), d = []), h.value !== null && Number.isFinite(h.value) && d.push(`${((h.at - e) / (t - e) * n).toFixed(2)},${(180 - (h.value - s) / (i - s || 1) * 160).toFixed(2)}`), c = h.at);
  return d.length && r.push(d.join(" ")), r;
}
class fn extends x {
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
    this.styles = K`:host{display:block}svg{width:100%;height:auto;min-height:180px;overflow:visible}.measured{stroke:var(--accent,#c35b21);stroke-width:2.5;fill:none}.predicted{stroke:var(--accent,#c35b21);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:#788a89;stroke-dasharray:3 5;fill:none}.band{fill:var(--accent,#c35b21);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}rect.event{fill:#2082ad;opacity:.10}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
  }
  render() {
    const e = this.plotWidth, t = this.history.filter((a) => a.zone === this.zone), s = this.metric === "temperature" ? this.forecast : [], i = this.now - this.hours * 3600 / 2, n = this.now + this.hours * 3600 / 2, r = t.map((a) => ({ at: a.at, value: this.metric === "temperature" ? a.temperature : a.humidity })), d = s.map((a) => ({ at: Date.parse(a.at) / 1e3, value: a.temperature })), c = [...r, ...d].filter((a) => a.at >= i && a.at <= n).flatMap((a) => a.value === null ? [] : [a.value]), h = c.length ? Math.floor(Math.min(...c) - 2) : 0, m = c.length ? Math.ceil(Math.max(...c) + 2) : 100, u = q(r, i, n, h, m, e), f = q(d, i, n, h, m, e), $ = q(t.map((a) => ({ at: a.at, value: a.desired })), i, n, h, m, e), b = s.filter((a) => Date.parse(a.at) / 1e3 >= i && Date.parse(a.at) / 1e3 <= n), ee = b.map((a) => ({ at: Date.parse(a.at) / 1e3, value: a.high })).concat([...b].reverse().map((a) => ({ at: Date.parse(a.at) / 1e3, value: a.low }))).map((a) => `${(a.at - i) / (n - i) * e},${180 - (a.value - h) / (m - h || 1) * 160}`).join(" "), I = (a) => new Date(a * 1e3).toLocaleString(this.locale, { weekday: "short", hour: "2-digit", minute: "2-digit" });
    return l`<svg viewBox=${`-42 0 ${e + 80} 220`} role="img" aria-label=${this.metric} @pointermove=${(a) => {
      const te = a.currentTarget.getBoundingClientRect(), se = i + (a.clientX - te.left) / te.width * (n - i), V = [...r, ...d].filter((L) => L.value !== null).sort((L, _e) => Math.abs(L.at - se) - Math.abs(_e.at - se))[0];
      this.hover = V ? `${I(V.at)} · ${V.value?.toFixed(1)} ${this.metric === "temperature" ? "°C" : "%"}` : "";
    }}>
   ${[0, 1, 2, 3, 4].map((a) => w`<line x1="0" x2=${e} y1=${20 + a * 40} y2=${20 + a * 40} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${24 + a * 40}>${(m - (m - h) * a / 4).toFixed(0)}</text>`)}
   ${t.filter((a) => a.at >= i && a.at <= n && (a.shower || a.heating || a.presence === !1)).map((a) => w`<rect class="event" x=${(a.at - i) / (n - i) * e} y="20" width=${Math.max(1, 60 / (n - i) * e)} height="160"><title>${a.shower ? "Shower" : a.heating ? "Heating" : "Away"} · ${I(a.at)}</title></rect>`)}
   ${ee ? w`<polygon class="band" points=${ee}/>` : ""}
   ${$.map((a) => w`<polyline class="target" points=${a}/>`)}${u.map((a) => w`<polyline class="measured" points=${a}/>`)}${f.map((a) => w`<polyline class="predicted" points=${a}/>`)}
   <line class="now" x1=${e / 2} x2=${e / 2} y1="16" y2="185"/>
   ${(e < 500 ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((a) => w`<text class="axis" x=${a * e / 4} y="207" text-anchor=${a === 0 ? "start" : a === 4 ? "end" : "middle"}>${I(i + (n - i) * a / 4)}</text>`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
  }
}
customElements.get("thermis-timeline") || customElements.define("thermis-timeline", fn);
const g = "thermis";
function F(o, e, t) {
  const s = URL.createObjectURL(new Blob([e], { type: t })), i = document.createElement("a");
  i.href = s, i.download = o, i.click(), setTimeout(() => URL.revokeObjectURL(s), 2e3);
}
class $n extends x {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "plan", this.entry = "", this.error = "", this.draft = {}, this.query = "", this.hours = 24, this.notice = "", this.busy = !1, this.fetching = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, narrow: { type: Boolean }, panel: { attribute: !1 }, data: { state: !0 }, view: { state: !0 }, entry: { state: !0 }, error: { state: !0 }, settingsView: { state: !0 }, draft: { state: !0 }, query: { state: !0 }, hours: { state: !0 }, notice: { state: !0 }, busy: { state: !0 } };
  }
  get lang() {
    return U(this.hass?.language);
  }
  tr(e) {
    return D(this.lang, e);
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
        this.data = await this.ws("read"), this.error = "";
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
    this.styles = [We, K`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#bd5620;--tint:#fff2e9}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `];
  }
  render() {
    const e = this.data;
    return l`<main><header><div><div class="eyebrow">INTELLIGENT HEATING</div><h1>${g.toUpperCase()}</h1><span class="muted">${this.tr("beta")} · ${e?.version ?? ""}</span></div><div class="actions"><span class="badge">${this.tr("shadow")}</span><button aria-label=${this.tr("refresh")} @click=${() => this.load()}>↻</button></div></header>
  <nav aria-label="Navigation">${["plan", "control", "savings", "settings", "diagnostics"].map((t) => l`<button class=${this.view === t ? "active" : ""} aria-current=${this.view === t ? "page" : p} @click=${() => this.view = t}>${t === "control" ? this.lang === "nl" ? "Thermostaat" : "Thermostat" : this.tr(t)}</button>`)}</nav>
  ${this.error ? l`<p class="error" role="alert">${this.tr("failed")}: ${this.error}</p>` : p}${this.notice ? l`<p class="banner" role="status">${this.notice}</p>` : p}
  ${e ? this.view === "plan" ? this.plan(e) : this.view === "control" ? this.control(e) : this.view === "savings" ? this.savings(e) : this.view === "settings" ? this.settings() : this.diagnostics(e) : l`<p class="empty">${this.tr("loading")}</p>`}
  <footer>${g.toUpperCase()} · ${this.tr("safe")} · ${e?.at ? new Date(e.at).toLocaleString(this.lang) : ""}</footer></main>`;
  }
  metric(e, t, s = "") {
    return l`<div class="card metric"><span class="muted">${e}</span><div class="value">${typeof t == "boolean" ? this.bool(t) : this.num(t, s)}</div></div>`;
  }
  plan(e) {
    return l`<div class="grid">${this.metric(this.tr("outside"), e.outside, "°C")}${this.metric(this.tr("price"), e.price, "€/m³")}${this.metric(this.tr("presence"), e.presence)}${this.metric(this.tr("shower"), e.shower)}</div>
  <div class="row"><h2>${this.tr("table")}</h2><div class="actions">${[24, 48, 72].map((t) => l`<button class=${t === this.hours ? "primary" : ""} @click=${() => this.hours = t}>${t} h</button>`)}</div></div>
  ${e.zones.length ? e.zones.map((t) => l`<article class="card"><div class="row"><div><h2>${t.name || t.id}</h2><div class="muted">${this.num(t.temperature, "°C")} · ${this.num(t.humidity, "%")} · ${this.num(t.co2, "ppm")}</div></div><span class="pill">${this.reason(t.decision.reason)}</span></div>
   <thermis-timeline .history=${e.history} .forecast=${t.forecast} .zone=${t.id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"temperature"} .locale=${this.lang}></thermis-timeline>
   <div class="legend"><span><i class="line"></i>${this.tr("observed")}</span><span><i class="line dash"></i>${this.tr("predicted")}</span><span>${this.tr("desired")}: ${this.num(t.decision.desired, "°C")}</span></div>
   <p class="muted">${t.forecast.length ? this.tr("forecast_disclaimer") : this.tr("forecast_missing")}</p></article>`) : l`<p class="card empty">${this.tr("empty")}</p>`}
   ${e.tariffs.map((t) => l`<p class="muted">${this.tr("tariff_period")}: ${new Date(t.start).toLocaleString(this.lang)} → ${new Date(t.end).toLocaleString(this.lang)}</p>`)}`;
  }
  control(e) {
    return l`<p class="banner">${this.tr("mode_notice")} ${this.tr("manual")}</p>${e.zones.map((t) => l`<section class="card"><div class="row"><h2>${t.name || t.id}</h2><span class="pill">${this.reason(t.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr("actual"), t.decision.actual, "°C")}${this.metric(this.tr("desired"), t.decision.desired, "°C")}</div><p>${this.reason(t.decision.reason)}</p>
  <div class="stat"><span>${this.tr("humidity")}</span><span>${this.num(t.humidity, "%")} · ${this.num(t.absolute_humidity, "g/m³")}</span></div><div class="stat"><span>${this.tr("co2")} / ${this.tr("voc")}</span><span>${this.num(t.co2, "ppm")} / ${this.num(t.voc, "µg/m³")}</span></div>
  ${t.heat_loss_w_estimated !== null && t.heat_loss_w_estimated !== void 0 ? l`<div class="stat"><span>${this.tr("heat_loss")}</span><span>${this.num(t.heat_loss_w_estimated, "W")}</span></div>` : p}
  ${t.rates ? Object.entries(t.rates).map(([s, i]) => l`<p class="muted">${this.tr("model")} · ${s}: ${this.num(i.value, "°C/h")} · ${i.samples} ${this.tr("samples")} · ${this.tr(i.ready ? "ready" : "not_ready")}</p>`) : p}
  ${this.hass?.user?.is_admin ? l`<form class="control-row" @submit=${(s) => {
      s.preventDefault();
      const i = new FormData(s.target);
      this.mutate("override", { zone: t.id, value: Number(i.get("value")), minutes: Number(i.get("minutes")) });
    }}><label>${this.tr("override")}<input name="value" type="number" step="0.5" min=${5} max=${32} .value=${String(t.decision.desired ?? 20)} required></label><label>${this.tr("minutes")}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr("apply")}</button><button type="button" @click=${() => this.mutate("clear_override", { zone: t.id })}>${this.tr("clear")}</button></form>` : p}</section>`)}`;
  }
  savings(e) {
    return l`<div class="grid">${this.metric(this.tr("consumption"), e.totals.amount_observed_today, "m³")}${this.metric(this.tr("cost"), e.totals.cost_observed_today, "€")}</div><section class="card"><h2>${this.tr("savings")}</h2><p>${this.tr("coverage")}</p><p>${this.tr("no_savings")}</p><p class="muted">${this.tr("reference")}: ${e.totals.reference_method}</p><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "csv" });
        F(g + "-intervals.csv", t.csv, "text/csv");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("csv")}</button></section>`;
  }
  field(e) {
    const t = this.draft[e.key], s = e.kind === "boolean" ? l`<input type="checkbox" aria-label=${e.label[this.lang]} .checked=${!!t} @change=${(i) => this.change(e.key, i.target.checked)}>` : e.kind === "select" ? l`<select aria-label=${e.label[this.lang]} .value=${String(t ?? "")} @change=${(i) => this.change(e.key, i.target.value)}>${e.options?.map((i) => l`<option value=${i}>${this.reason(i)}</option>`)}</select>` : l`<input aria-label=${e.label[this.lang]} type=${e.kind === "time" ? "time" : "text"} .value=${String(t ?? "")} list=${e.kind === "entity" ? "entities-" + e.key : p} @change=${(i) => {
      const n = i.target.value;
      this.change(e.key, e.kind === "number" ? mn(n, this.lang) : n);
    }}>${e.kind === "entity" ? l`<datalist id=${"entities-" + e.key}>${(e.domains ?? []).flatMap((i) => gn(this.hass?.states, i)).map((i) => l`<option value=${i.id}>${i.name}</option>`)}</datalist>` : p}`;
    return l`<div class="field"><label>${e.label[this.lang]}<div class="muted">${e.unit ?? ""}</div></label>${s}<details><summary aria-label=${this.tr("help")}>i</summary><p>${e.help[this.lang]}<br>${this.tr("recommended")}: ${String(e.default)} ${e.unit ?? ""}${e.minimum !== void 0 ? l`<br>${this.tr("allowed")}: ${e.minimum}–${e.maximum} ${e.unit ?? ""}` : p}</p></details></div>`;
  }
  settings() {
    const e = this.settingsView;
    if (!e) return l`<p>${this.tr("loading")}</p>`;
    const t = [...new Set(e.fields.filter((s) => s.kind !== "zones").map((s) => s.group))];
    return l`<div class="actions"><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("settings", this.draft)}>${this.tr("save")}</button><button @click=${() => F(g + "-config.json", JSON.stringify({ domain: g, version: 1, settings: this.draft }, null, 2), "application/json")}>${this.tr("export")}</button><label><button @click=${() => this.renderRoot.querySelector("#import")?.click()}>${this.tr("import_config")}</button><input id="import" type="file" accept="application/json" hidden @change=${async (s) => {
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
      return i.length ? l`<section class="card"><h2>${s}</h2>${i.map((n) => this.field(n))}</section>` : p;
    })}
  <section class="card"><h2>${this.tr("zone")}</h2>${this.zones().map((s, i) => l`<div class="zone-editor"><div class="row"><h3>${String(s.name || s.id)}</h3><button @click=${() => this.change("zones", this.zones().filter((n, r) => r !== i))}>${this.tr("remove")}</button></div><div class="zone-fields">${["name", "temperature", "humidity", "co2", "voc", "actuator", "window", "area", "device"].map((n) => l`<label>${this.tr(n)}<input .value=${Array.isArray(s[n]) ? s[n].join(", ") : String(s[n] ?? "")} list=${n + "-zones"} @change=${(r) => {
      const d = r.target.value;
      this.updateZone(i, n, n === "select_options" ? d.split(",").map((c) => c.trim()).filter(Boolean) : n.startsWith("number_") ? Number(d) : d);
    }}>${["name", "area", "device", "select_options", "number_min", "number_max"].includes(n) ? p : l`<datalist id=${n + "-zones"}>${Object.keys(this.hass?.states ?? {}).filter((r) => n === "actuator" ? r.startsWith("climate.") || g === "aeris" : n === "window" ? r.startsWith("binary_sensor.") : r.startsWith("sensor.")).map((r) => l`<option value=${r}></option>`)}</datalist>`}</label>`)}</div></div>`)}<button @click=${() => this.change("zones", [...this.zones(), { id: "zone_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12), name: this.tr("default_name") }])}>+ ${this.tr("add")}</button></section>`;
  }
  diagnostics(e) {
    return l`<section class="card"><h2>${this.tr("diagnostics")}</h2><div class="stat"><span>${this.tr("mode")}</span><strong>${this.reason(e.mode)}</strong></div><div class="stat"><span>${this.tr("armed")}</span><strong>${this.bool(e.armed)}</strong></div><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "diagnostics" });
        F(g + "-diagnostics.json", JSON.stringify(t, null, 2), "application/json");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("diagnostic_export")}</button></section>
  <section class="card"><h2>${this.tr("issues")}</h2>${e.issues.length ? e.issues.map((t) => l`<p class="banner">${t.role ?? ""} · ${t.entity ?? ""}<br><span class="muted">${t.code}</span></p>`) : l`<p class="good">${this.tr("no_issues")}</p>`}</section><section class="card"><h2>${this.tr("events")}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("reason")}</th></tr></thead><tbody>${[...e.events].reverse().map((t) => l`<tr><td>${new Date(t.at).toLocaleString(this.lang)}</td><td>${t.zone ?? "—"}</td><td>${t.code} · ${this.reason(t.reason ?? null)}</td></tr>`)}</tbody></table>${e.events.length ? p : l`<p class="muted">${this.tr("no_events")}</p>`}</div></section>`;
  }
}
function vn() {
  const o = g + "-fonts";
  if (document.getElementById(o)) return;
  const e = document.createElement("style");
  e.id = o, e.textContent = [["Inter", 400, "inter-latin-400-normal.woff2"], ["Inter", 600, "inter-latin-600-normal.woff2"], ["Inter", 700, "inter-latin-700-normal.woff2"], ["Space Grotesk", 700, "space-grotesk-latin-700-normal.woff2"]].map(([t, s, i]) => `@font-face{font-family:'${t}';font-weight:${s};font-display:swap;src:url('/${g}_static/fonts/${i}') format('woff2')}`).join(""), document.head.append(e);
}
vn();
customElements.get(g + "-panel") || customElements.define(g + "-panel", $n);
class bn extends x {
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
    return l`<ha-card header=${g.toUpperCase()}><div style="padding:16px"><p>${D(U(this.hass?.language), "shadow")}</p>${this.error ? l`<p>${this.error}</p>` : p}${e.map((t) => l`<p><b>${t.name || t.id}</b> · ${t.temperature ?? "—"} °C · ${t.humidity ?? "—"} %<br>${D(U(this.hass?.language), "desired")}: ${t.decision.desired ?? "—"} · ${D(U(this.hass?.language), "reasons." + t.decision.reason)}</p>`)}</div></ha-card>`;
  }
}
customElements.get(g + "-card") || customElements.define(g + "-card", bn);
const H = window;
H.customCards = H.customCards ?? [];
H.customCards.some((o) => o.type === g + "-card") || H.customCards.push({ type: g + "-card", name: g.toUpperCase(), description: "Qualified observations and shadow proposals" });
export {
  $n as Panel
};
