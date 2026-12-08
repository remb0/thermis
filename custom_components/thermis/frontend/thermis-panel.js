const L = globalThis, Q = L.ShadowRoot && (L.ShadyCSS === void 0 || L.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, X = /* @__PURE__ */ Symbol(), se = /* @__PURE__ */ new WeakMap();
let $e = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== X) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Q && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = se.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && se.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Se = (l) => new $e(typeof l == "string" ? l : l + "", void 0, X), A = (l, ...e) => {
  const t = l.length === 1 ? l[0] : e.reduce((i, n, s) => i + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + l[s + 1], l[0]);
  return new $e(t, l, X);
}, Ae = (l, e) => {
  if (Q) l.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), n = L.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = t.cssText, l.appendChild(i);
  }
}, ae = Q ? (l) => l : (l) => l instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return Se(t);
})(l) : l;
const { is: Ce, defineProperty: Ee, getOwnPropertyDescriptor: je, getOwnPropertyNames: Me, getOwnPropertySymbols: Ne, getPrototypeOf: De } = Object, q = globalThis, re = q.trustedTypes, Oe = re ? re.emptyScript : "", Pe = q.reactiveElementPolyfillSupport, T = (l, e) => l, Y = { toAttribute(l, e) {
  switch (e) {
    case Boolean:
      l = l ? Oe : null;
      break;
    case Object:
    case Array:
      l = l == null ? l : JSON.stringify(l);
  }
  return l;
}, fromAttribute(l, e) {
  let t = l;
  switch (e) {
    case Boolean:
      t = l !== null;
      break;
    case Number:
      t = l === null ? null : Number(l);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(l);
      } catch {
        t = null;
      }
  }
  return t;
} }, fe = (l, e) => !Ce(l, e), oe = { attribute: !0, type: String, converter: Y, reflect: !1, useDefault: !1, hasChanged: fe };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), q.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let M = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = oe) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), n = this.getPropertyDescriptor(e, i, t);
      n !== void 0 && Ee(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: n, set: s } = je(this.prototype, e) ?? { get() {
      return this[t];
    }, set(r) {
      this[t] = r;
    } };
    return { get: n, set(r) {
      const o = n?.call(this);
      s?.call(this, r), this.requestUpdate(e, o, i);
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
      const t = this.properties, i = [...Me(t), ...Ne(t)];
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
  attributeChangedCallback(e, t, i) {
    this._$AK(e, i);
  }
  _$ET(e, t) {
    const i = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, i);
    if (n !== void 0 && i.reflect === !0) {
      const s = (i.converter?.toAttribute !== void 0 ? i.converter : Y).toAttribute(t, i.type);
      this._$Em = e, s == null ? this.removeAttribute(n) : this.setAttribute(n, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const s = i.getPropertyOptions(n), r = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : Y;
      this._$Em = n;
      const o = r.fromAttribute(t, s.type);
      this[n] = o ?? this._$Ej?.get(n) ?? o, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, n = !1, s) {
    if (e !== void 0) {
      const r = this.constructor;
      if (n === !1 && (s = this[e]), i ??= r.getPropertyOptions(e), !((i.hasChanged ?? fe)(s, t) || i.useDefault && i.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, i)))) return;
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
        const { wrapped: r } = s, o = this[n];
        r !== !0 || this._$AL.has(n) || o === void 0 || this.C(n, void 0, s, o);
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
M.elementStyles = [], M.shadowRootOptions = { mode: "open" }, M[T("elementProperties")] = /* @__PURE__ */ new Map(), M[T("finalized")] = /* @__PURE__ */ new Map(), Pe?.({ ReactiveElement: M }), (q.reactiveElementVersions ??= []).push("2.1.2");
const ee = globalThis, le = (l) => l, Z = ee.trustedTypes, ce = Z ? Z.createPolicy("lit-html", { createHTML: (l) => l }) : void 0, be = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, _e = "?" + y, Te = `<${_e}>`, S = document, U = () => S.createComment(""), W = (l) => l === null || typeof l != "object" && typeof l != "function", te = Array.isArray, Re = (l) => te(l) || typeof l?.[Symbol.iterator] == "function", J = `[ 	
\f\r]`, P = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, de = /-->/g, he = />/g, k = RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), pe = /'/g, ue = /"/g, we = /^(?:script|style|textarea|title)$/i, ye = (l) => (e, ...t) => ({ _$litType$: l, strings: e, values: t }), a = ye(1), $ = ye(2), N = /* @__PURE__ */ Symbol.for("lit-noChange"), c = /* @__PURE__ */ Symbol.for("lit-nothing"), me = /* @__PURE__ */ new WeakMap(), z = S.createTreeWalker(S, 129);
function xe(l, e) {
  if (!te(l) || !l.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ce !== void 0 ? ce.createHTML(e) : e;
}
const Ve = (l, e) => {
  const t = l.length - 1, i = [];
  let n, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = P;
  for (let o = 0; o < t; o++) {
    const h = l[o];
    let p, u, m = -1, v = 0;
    for (; v < h.length && (r.lastIndex = v, u = r.exec(h), u !== null); ) v = r.lastIndex, r === P ? u[1] === "!--" ? r = de : u[1] !== void 0 ? r = he : u[2] !== void 0 ? (we.test(u[2]) && (n = RegExp("</" + u[2], "g")), r = k) : u[3] !== void 0 && (r = k) : r === k ? u[0] === ">" ? (r = n ?? P, m = -1) : u[1] === void 0 ? m = -2 : (m = r.lastIndex - u[2].length, p = u[1], r = u[3] === void 0 ? k : u[3] === '"' ? ue : pe) : r === ue || r === pe ? r = k : r === de || r === he ? r = P : (r = k, n = void 0);
    const f = r === k && l[o + 1].startsWith("/>") ? " " : "";
    s += r === P ? h + Te : m >= 0 ? (i.push(p), h.slice(0, m) + be + h.slice(m) + y + f) : h + y + (m === -2 ? o : f);
  }
  return [xe(l, s + (l[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class H {
  constructor({ strings: e, _$litType$: t }, i) {
    let n;
    this.parts = [];
    let s = 0, r = 0;
    const o = e.length - 1, h = this.parts, [p, u] = Ve(e, t);
    if (this.el = H.createElement(p, i), z.currentNode = this.el.content, t === 2 || t === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (n = z.nextNode()) !== null && h.length < o; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const m of n.getAttributeNames()) if (m.endsWith(be)) {
          const v = u[r++], f = n.getAttribute(m).split(y), x = /([.?@])?(.*)/.exec(v);
          h.push({ type: 1, index: s, name: x[2], strings: f, ctor: x[1] === "." ? We : x[1] === "?" ? He : x[1] === "@" ? Ie : F }), n.removeAttribute(m);
        } else m.startsWith(y) && (h.push({ type: 6, index: s }), n.removeAttribute(m));
        if (we.test(n.tagName)) {
          const m = n.textContent.split(y), v = m.length - 1;
          if (v > 0) {
            n.textContent = Z ? Z.emptyScript : "";
            for (let f = 0; f < v; f++) n.append(m[f], U()), z.nextNode(), h.push({ type: 2, index: ++s });
            n.append(m[v], U());
          }
        }
      } else if (n.nodeType === 8) if (n.data === _e) h.push({ type: 2, index: s });
      else {
        let m = -1;
        for (; (m = n.data.indexOf(y, m + 1)) !== -1; ) h.push({ type: 7, index: s }), m += y.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const i = S.createElement("template");
    return i.innerHTML = e, i;
  }
}
function D(l, e, t = l, i) {
  if (e === N) return e;
  let n = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const s = W(e) ? void 0 : e._$litDirective$;
  return n?.constructor !== s && (n?._$AO?.(!1), s === void 0 ? n = void 0 : (n = new s(l), n._$AT(l, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = n : t._$Cl = n), n !== void 0 && (e = D(l, n._$AS(l, e.values), n, i)), e;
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
    const { el: { content: t }, parts: i } = this._$AD, n = (e?.creationScope ?? S).importNode(t, !0);
    z.currentNode = n;
    let s = z.nextNode(), r = 0, o = 0, h = i[0];
    for (; h !== void 0; ) {
      if (r === h.index) {
        let p;
        h.type === 2 ? p = new I(s, s.nextSibling, this, e) : h.type === 1 ? p = new h.ctor(s, h.name, h.strings, this, e) : h.type === 6 && (p = new Be(s, this, e)), this._$AV.push(p), h = i[++o];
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
class I {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, n) {
    this.type = 2, this._$AH = c, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = n, this._$Cv = n?.isConnected ?? !0;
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
    e = D(this, e, t), W(e) ? e === c || e == null || e === "" ? (this._$AH !== c && this._$AR(), this._$AH = c) : e !== this._$AH && e !== N && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Re(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== c && W(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = H.createElement(xe(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === n) this._$AH.p(t);
    else {
      const s = new Ue(n, this), r = s.u(this.options);
      s.p(t), this.T(r), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = me.get(e.strings);
    return t === void 0 && me.set(e.strings, t = new H(e)), t;
  }
  k(e) {
    te(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, n = 0;
    for (const s of e) n === t.length ? t.push(i = new I(this.O(U()), this.O(U()), this, this.options)) : i = t[n], i._$AI(s), n++;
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
    this.type = 1, this._$AH = c, this._$AN = void 0, this.element = e, this.name = t, this._$AM = n, this.options = s, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = c;
  }
  _$AI(e, t = this, i, n) {
    const s = this.strings;
    let r = !1;
    if (s === void 0) e = D(this, e, t, 0), r = !W(e) || e !== this._$AH && e !== N, r && (this._$AH = e);
    else {
      const o = e;
      let h, p;
      for (e = s[0], h = 0; h < s.length - 1; h++) p = D(this, o[i + h], t, h), p === N && (p = this._$AH[h]), r ||= !W(p) || p !== this._$AH[h], p === c ? e = c : e !== c && (e += (p ?? "") + s[h + 1]), this._$AH[h] = p;
    }
    r && !n && this.j(e);
  }
  j(e) {
    e === c ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class We extends F {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === c ? void 0 : e;
  }
}
class He extends F {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== c);
  }
}
class Ie extends F {
  constructor(e, t, i, n, s) {
    super(e, t, i, n, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = D(this, e, t, 0) ?? c) === N) return;
    const i = this._$AH, n = e === c && i !== c || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, s = e !== c && (i === c || n);
    n && this.element.removeEventListener(this.name, this, i), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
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
    D(this, e);
  }
}
const Le = ee.litHtmlPolyfillSupport;
Le?.(H, I), (ee.litHtmlVersions ??= []).push("3.3.3");
const Ze = (l, e, t) => {
  const i = t?.renderBefore ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const s = t?.renderBefore ?? null;
    i._$litPart$ = n = new I(e.insertBefore(U(), s), s, void 0, t ?? {});
  }
  return n._$AI(l), n;
};
const ie = globalThis;
class b extends M {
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
b._$litElement$ = !0, b.finalized = !0, ie.litElementHydrateSupport?.({ LitElement: b });
const Ge = ie.litElementPolyfillSupport;
Ge?.({ LitElement: b });
(ie.litElementVersions ??= []).push("4.2.2");
const ke = A`:host{display:block;color:var(--z-text);font:inherit}*{box-sizing:border-box}.card{border:1px solid var(--z-border);border-radius:20px;background:var(--z-card);padding:24px;margin:0 0 20px;min-width:0}h2{font-size:22px;margin:0 0 12px}h3{margin:0 0 12px}.muted,small{color:var(--z-muted);line-height:1.6}p{line-height:1.6}.row{display:flex;gap:12px;flex-wrap:wrap;align-items:end}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:16px}.metric{border:1px solid var(--z-border);border-radius:12px;padding:14px}.metric strong{display:block;font-size:25px;margin-top:8px}label{display:block;font-size:14px}input,select,button{font:inherit;color:var(--z-text);background:var(--z-bg);border:1px solid var(--z-border);border-radius:9px;padding:10px;min-height:44px;max-width:100%}button{cursor:pointer}button.primary{background:var(--z-text);color:var(--z-on-text)}input[type=checkbox]{min-height:18px;width:18px;accent-color:var(--z-charge)}button:hover{border-color:var(--z-charge)}.days{display:flex;gap:8px;flex-wrap:wrap}.days label{display:flex;gap:3px;align-items:center}.info{border-left:3px solid var(--z-charge);background:var(--z-info-bg);padding:12px 16px;border-radius:8px}.state{display:inline-block;padding:5px 10px;border-radius:8px;background:var(--z-info-bg)}.state.dry{background:var(--z-good-bg)}.state.off{background:var(--z-track)}.table{overflow:auto}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:10px;border-bottom:1px solid var(--z-border)}a{color:var(--z-charge)}svg{width:100%;height:auto}.axis{fill:var(--z-muted);font:12px Inter,system-ui}.cool{stroke:var(--z-charge,#1f5fc4)}.humid{stroke:var(--z-export,#16917a)}.line{fill:none;stroke-width:2}.forecast{stroke-dasharray:5 4}.editor{border-top:1px solid var(--z-border);padding-top:20px;margin-top:20px}ha-selector{display:block;min-width:190px}details>summary{cursor:pointer;color:var(--z-charge)}@media(max-width:600px){.card{padding:18px}.row>*{max-width:100%}.grid{grid-template-columns:1fr 1fr}.metric strong{font-size:21px}}`;
class qe extends b {
  constructor() {
    super(...arguments), this.locale = "nl", this.timezone = "Europe/Amsterdam", this.controls = {}, this.authority = "shadow", this.plotWidth = 800;
  }
  static {
    this.properties = { data: { attribute: !1 }, hass: { attribute: !1 }, locale: {}, timezone: {}, controls: { state: !0 }, authority: { state: !0 }, plotWidth: { state: !0 } };
  }
  firstUpdated() {
    this.resize = new ResizeObserver(() => {
      this.plotWidth = Math.max(210, this.clientWidth - 110);
    }), this.resize.observe(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.resize?.disconnect();
  }
  static {
    this.styles = ke;
  }
  tr(e, t) {
    return this.locale.startsWith("nl") ? e : t;
  }
  label(e) {
    return e ? this.data?.labels[e] ?? e : "—";
  }
  num(e, t = "") {
    return typeof e == "number" ? new Intl.NumberFormat(this.locale, { maximumFractionDigits: 2 }).format(e) + " " + t : "—";
  }
  send(e, t) {
    this.dispatchEvent(new CustomEvent("airco-action", { detail: { action: e, data: t }, bubbles: !0, composed: !0 }));
  }
  clock(e) {
    return new Date(e * 1e3).toLocaleString(this.locale, { timeZone: this.timezone, weekday: "short", hour: "2-digit", minute: "2-digit" });
  }
  chart(e) {
    const t = Date.now() / 1e3 + 3600, i = t - 4 * 3600, n = (this.data?.history ?? []).filter((p) => p.unit === e.id && p.at >= i && p.at <= t), s = this.plotWidth, r = (p) => (p - i) / (t - i) * s, o = (p) => {
      let u = 0;
      return n.map((m) => {
        const v = m[p], f = !u || m.at - u > 180 ? "M" : "L";
        return u = v === null ? 0 : m.at, v === null ? "" : `${f}${r(m.at)},${180 - (p === "temperature" ? (v - 10) / 25 : v / 100) * 150}`;
      }).join(" ");
    }, h = e.forecast;
    return a`<svg viewBox=${`-40 0 ${s + 90} 245`} role="img" aria-label=${this.tr("Airco temperatuur en luchtvochtigheid", "AC temperature and humidity")}>
 ${[0, 1, 2, 3].map((p) => $`<line x1="0" x2=${s} y1=${30 + p * 50} y2=${30 + p * 50} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${35 + p * 50}>${Math.round(35 - p * 25 / 3)}°</text><text class="axis" x=${s + 10} y=${35 + p * 50}>${Math.round(100 - p * 100 / 3)}%</text>`)}
 ${n.slice(1).map((p, u) => n[u].actual_mode === "cool" || n[u].actual_mode === "dry" ? $`<rect x=${r(n[u].at)} y="30" width=${Math.max(0, Math.min(p.at - n[u].at, 180) / (t - i) * s)} height="150" fill=${n[u].actual_mode === "cool" ? "var(--z-charge)" : "var(--z-export)"} opacity=".07"/>` : c)}
 <path class="line cool" d=${o("temperature")}/><path class="line humid" d=${o("humidity")}/>
 ${h.ready ? $`<polyline class=${"line forecast " + (h.metric === "temperature" ? "cool" : "humid")} points=${h.points.map((p) => `${r(Date.parse(p.at) / 1e3)},${180 - (h.metric === "temperature" ? (p.value - 10) / 25 : p.value / 100) * 150}`).join(" ")}/>` : c}
 ${(s < 500 ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((p) => $`<text class="axis" x=${p * s / 4} y="215" text-anchor=${p === 0 ? "start" : p === 4 ? "end" : "middle"}>${this.clock(i + (t - i) * p / 4)}</text>`)}
 </svg><p class="muted">${this.tr("Blauw: temperatuur · groen: luchtvochtigheid · zachte vlakken: werkelijke koel-/ontvochtigingsmodus · stippellijn: voorwaardelijke voorspelling. Meetgaten blijven open.", "Blue: temperature · green: humidity · soft bands: observed cooling/drying mode · dashed: conditional forecast. Gaps remain visible.")}</p>`;
  }
  render() {
    const e = this.data;
    return e ? a`<section class="card"><h2>${this.tr("Airco · plan en bediening", "AC · plan and controls")}</h2><p class="muted">${this.tr("Eigen regeling voor koelen en ontvochtigen, los van de thermostaat. Een tijdelijk plan geeft geen fysieke bevoegdheid.", "Independent cooling and drying. A temporary plan does not grant physical authority.")}</p><p><strong>${this.tr("Actieve aircobevoegdheid", "Active AC authority")}: ${e.control === "shadow" ? "Shadow" : e.control === "with_notifications" ? this.tr("Toestemming per voorstel", "Approval per proposal") : this.tr("Automatisch", "Automatic")}</strong></p>${this.hass?.user?.is_admin ? a`<div class="row"><label>${this.tr("Airco bevoegdheid", "AC authority")}<select aria-label="Airco bevoegdheid" .value=${this.authority} @change=${(t) => this.authority = t.target.value}><option value="shadow">Shadow</option><option value="with_notifications">${this.tr("Fysiek met toestemming per melding", "Physical with approval per notification")}</option><option value="without_notifications">${this.tr("Fysiek automatisch", "Physical automatic")}</option></select></label><button @click=${() => this.send("airco_control", { control: this.authority })}>${this.tr("Bevoegdheid toepassen", "Apply authority")}</button></div>` : c}</section>
 ${e.units.length ? e.units.map((t) => {
      const i = this.controls[t.id] ?? { mode: t.override?.mode ?? "auto", target: t.override?.target ?? 24 }, n = (s) => this.controls = { ...this.controls, [t.id]: { ...i, ...s } };
      return a`<section class="card"><h2>${t.name}</h2><p><span class=${"state " + t.actual_mode}>${this.tr("Werkelijk", "Actual")}: ${t.actual_mode}</span> → <span class=${"state " + t.decision.mode}>${this.tr("Advies", "Advice")}: ${t.decision.mode} ${this.num(t.decision.target, "°C")}</span></p><p>${this.label(t.decision.reason)}${t.decision.blocked ? a` · <strong>${this.label(t.decision.blocked)}</strong>` : c}</p>
 <div class="grid">${[[this.tr("Temperatuur", "Temperature"), t.temperature, "°C"], [this.tr("Luchtvochtigheid", "Humidity"), t.humidity, "%"], [this.tr("Energiemeter", "Energy meter"), t.energy.meter_kwh, "kWh"], [this.tr("Waargenomen vandaag", "Observed today"), t.energy.observed_today_kwh, "kWh"], [this.tr("Vermogen (bron kan schatten)", "Power (source may estimate)"), t.energy.power_w, "W"], [this.tr("Kosten gemeten intervallen", "Observed interval cost"), t.energy.observed_cost_eur, "€"]].map(([s, r, o]) => a`<div class="metric"><small>${s}</small><strong>${this.num(r, String(o))}</strong></div>`)}</div>
 ${this.chart(t)}<p class="info">${this.label(t.forecast.reason)}${t.forecast.ready ? a` · ${this.tr("Doel geschat over", "Estimated time to target")}: ${this.num(t.forecast.minutes, "min")}` : c}. ${this.tr("Geen voorspeld verbruik of besparing zonder gemeten cycli. Kosten gelden alleen voor waargenomen intervallen.", "No invented energy or savings estimates; cost covers observed intervals only.")}</p>
 ${this.hass?.user?.is_admin ? a`<h3>${this.tr("Tijdelijk plan · 1 uur", "Temporary plan · 1 hour")}</h3><div class="row"><label>${this.tr("Modus", "Mode")}<select aria-label=${t.name + " modus"} .value=${i.mode} @change=${(s) => n({ mode: s.target.value })}>${["auto", "cool", "dry", "off"].map((s) => a`<option value=${s} .selected=${s === i.mode}>${this.tr(s === "auto" ? "Automatisch beleid" : s === "cool" ? "Koelen" : s === "dry" ? "Ontvochtigen" : "Uit", s)}</option>`)}</select></label><label>${this.tr("Koeldoel", "Cooling target")} °C<input type="number" min="16" max="30" step="0.5" aria-label=${t.name + " koeldoel"} .value=${String(i.target)} @change=${(s) => n({ target: Number(s.target.value) })}></label><button class="primary" @click=${() => this.send("airco_override", { unit: t.id, ...i })}>${this.tr("Tijdelijk plan toepassen", "Apply temporary plan")}</button><button @click=${() => this.send("airco_override", { unit: t.id, clear: !0 })}>${this.tr("Weekplan hervatten", "Resume schedule")}</button><button @click=${() => this.send("airco_test", { unit: t.id })}>${this.tr("Shadow-melding testen", "Test Shadow notification")}</button>${t.manual_hold_until ? a`<button @click=${() => this.send("airco_resume", { unit: t.id })}>${this.tr("Vrijgave na handbediening", "Resume after manual control")}</button>` : c}</div>` : c}
 <h3 style="margin-top:24px">${this.tr("Eigen weekplanning", "Independent weekly schedule")}</h3>${t.schedule?.length ? a`<div class="table"><table><thead><tr><th>${this.tr("Dagen", "Days")}</th><th>${this.tr("Tijdvak", "Interval")}</th><th>${this.tr("Modus", "Mode")}</th><th>°C</th></tr></thead><tbody>${t.schedule.map((s) => a`<tr><td>${s.days.map((r) => this.tr(["ma", "di", "wo", "do", "vr", "za", "zo"][r], ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][r])).join(", ")}</td><td>${s.start}–${s.end}</td><td>${s.mode}</td><td>${s.mode === "dry" || s.mode === "off" ? "—" : s.target}</td></tr>`)}</tbody></table></div>` : a`<p class="muted">${this.tr("Geen tijdvakken ingesteld: het standaard aircobeleid geldt. Bewerk de planning via Instellingen → Airco.", "No intervals: default AC policy applies. Edit in Settings → AC.")}</p>`}</section>`;
    }) : a`<section class="card"><p>${this.tr("Koppel een airco en meetzone via Instellingen → Airco.", "Link AC and source zone in Settings → AC.")}</p></section>`}
 ${(e.proposals ?? []).map((t) => a`<section class="card"><h3>${t.simulation ? "Shadow" : this.tr("Voorstel", "Proposal")} · ${t.name}</h3><p>${t.decision.mode} ${this.num(t.decision.target, "°C")} · ${this.clock(t.expires)}</p>${this.hass?.user?.is_admin ? a`<div class="row"><button @click=${() => this.send("airco_respond", { id: t.id, choice: "accept" })}>${t.simulation ? this.tr("Simuleren", "Simulate") : this.tr("Uitvoeren", "Execute")}</button><button @click=${() => this.send("airco_respond", { id: t.id, choice: "skip" })}>${this.tr("Overslaan", "Skip")}</button></div>` : c}</section>`)}
 <section class="card"><h3>${this.tr("Airco spreadsheet", "AC spreadsheet")}</h3><p>${e.log?.worksheet ?? "—"} · ${this.tr("Bevestigd", "Confirmed")}: ${e.log?.sent ?? 0} · ${this.tr("Wachtrij/onzeker", "Queued/uncertain")}: ${e.log?.pending ?? 0}</p>${e.log?.url?.startsWith("https://docs.google.com/spreadsheets/d/") ? a`<a href=${e.log.url} target="_blank" rel="noopener">${this.tr("Open aircolog", "Open AC log")}</a>` : c}</section>` : a`<p>Airco…</p>`;
  }
}
class Fe extends b {
  constructor() {
    super(...arguments), this.value = [], this.zones = [], this.locale = "nl";
  }
  static {
    this.properties = { value: { attribute: !1 }, zones: { attribute: !1 }, hass: { attribute: !1 }, locale: {} };
  }
  static {
    this.styles = ke;
  }
  tr(e, t) {
    return this.locale.startsWith("nl") ? e : t;
  }
  change(e) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: e }, bubbles: !0, composed: !0 }));
  }
  updateUnit(e, t, i) {
    this.change(this.value.map((n, s) => s === e ? { ...n, [t]: i } : n));
  }
  pick(e, t) {
    return a`<ha-selector aria-label=${t} .hass=${this.hass} .selector=${{ entity: { domain: t === "actuator" ? "climate" : t === "window" ? "binary_sensor" : "sensor" } }} .value=${this.value[e][t] ?? ""} @value-changed=${(i) => {
      i.stopPropagation(), this.updateUnit(e, t, i.detail.value ?? "");
    }}></ha-selector>`;
  }
  render() {
    return a`${this.value.map((e, t) => a`<div class="editor"><div class="row"><label>${this.tr("Naam", "Name")}<input .value=${String(e.name ?? "")} @change=${(i) => this.updateUnit(t, "name", i.target.value)}></label><label>${this.tr("Meetzone", "Source zone")}<select .value=${String(e.zone ?? "")} @change=${(i) => this.updateUnit(t, "zone", i.target.value)}><option value="">—</option>${this.zones.map((i) => a`<option value=${String(i.id)} .selected=${i.id === e.zone}>${i.name ?? i.id}</option>`)}</select></label><label><input type="checkbox" .checked=${e.enabled !== !1} @change=${(i) => this.updateUnit(t, "enabled", i.target.checked)}> ${this.tr("Meenemen", "Include")}</label><button @click=${() => this.change(this.value.filter((i, n) => t !== n))}>${this.tr("Verwijderen", "Remove")}</button></div><div class="grid">${[["actuator", "Airco"], ["energy", this.tr("Energiemeter (kWh/Wh)", "Energy meter (kWh/Wh)")], ["power", this.tr("Vermogen (W/kW)", "Power (W/kW)")], ["window", this.tr("Raam", "Window")]].map(([i, n]) => a`<label>${n}${this.pick(t, i)}</label>`)}</div><details><summary>${this.tr("Regelverantwoordelijkheid", "Controller ownership")}</summary><label>${this.tr("Andere controller", "External controller")}<select .value=${String(e.external_controller ?? "unknown")} @change=${(i) => this.updateUnit(t, "external_controller", i.target.value)}>${["unknown", "none", "node_red", "other"].map((i) => a`<option value=${i} .selected=${i === (e.external_controller ?? "unknown")}>${i}</option>`)}</select></label><label><input type="checkbox" .checked=${e.ownership_reviewed === !0} @change=${(i) => this.updateUnit(t, "ownership_reviewed", i.target.checked)}> ${this.tr("Eigenaarschap gecontroleerd", "Ownership reviewed")}</label></details><h3>${this.tr("Eigen weekplanning", "Independent weekly schedule")}</h3>${(e.schedule ?? []).map((i, n) => {
      const s = (r, o) => this.updateUnit(t, "schedule", (e.schedule ?? []).map((h, p) => p === n ? { ...h, [r]: o } : h));
      return a`<div class="editor"><div class="days">${[0, 1, 2, 3, 4, 5, 6].map((r) => a`<label><input type="checkbox" .checked=${(i.days ?? []).includes(r)} @change=${(o) => s("days", o.target.checked ? [...i.days ?? [], r] : (i.days ?? []).filter((h) => h !== r))}>${this.tr(["ma", "di", "wo", "do", "vr", "za", "zo"][r], ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][r])}</label>`)}</div><div class="row">${["start", "end"].map((r) => a`<label>${r}<input type="time" .value=${String(i[r])} @change=${(o) => s(r, o.target.value)}></label>`)}<label>${this.tr("Modus", "Mode")}<select .value=${String(i.mode)} @change=${(r) => s("mode", r.target.value)}>${["auto", "cool", "dry", "off"].map((r) => a`<option .selected=${r === i.mode}>${r}</option>`)}</select></label><label>°C<input type="number" min="16" max="30" step="0.5" .value=${String(i.target)} @change=${(r) => s("target", Number(r.target.value))}></label><button @click=${() => this.updateUnit(t, "schedule", (e.schedule ?? []).filter((r, o) => o !== n))}>−</button></div></div>`;
    })}<button @click=${() => this.updateUnit(t, "schedule", [...e.schedule ?? [], { days: [0, 1, 2, 3, 4, 5, 6], start: "09:00", end: "22:00", mode: "auto", target: 24 }])}>+ ${this.tr("Tijdvak", "Interval")}</button></div>`)}<button @click=${() => this.change([...this.value, { id: "airco_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12), name: "Airco", zone: "", actuator: "", enabled: !0, schedule: [], external_controller: "unknown", ownership_reviewed: !1 }])}>+ Airco</button>`;
  }
}
customElements.get("thermis-airco-page") || customElements.define("thermis-airco-page", qe);
customElements.get("thermis-airco-editor") || customElements.define("thermis-airco-editor", Fe);
function Je(l) {
  return l === "thermis" ? $`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="THERMIS logo"><path d="M22 3c3 10-7 12-4 20 1-4 4-6 7-8 0 5 8 8 7 15C30 42 7 39 8 26 8 16 19 14 22 3Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 24c-7 7-4 12 1 12 6 0 7-7 2-10" fill="currentColor" opacity=".55"/></svg>` : $`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="AERIS logo"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 15h23c10 0 10-12 3-12-5 0-7 5-4 7"/><path d="M6 22h26c9 0 9 13 1 13-5 0-7-5-4-7"/><path d="M2 29h15c7 0 7 8 1 8"/></g></svg>`;
}
const Ke = A`
:host{font-size:15px}main{max-width:1600px;padding:26px 48px 64px}h1,h2,h3{font-family:var(--z-font)}h2{font-size:22px;letter-spacing:-.3px}.app-header{display:flex;flex-wrap:wrap;align-items:center;gap:22px;padding:12px 26px;margin:0;background:var(--z-card);border-bottom:1px solid var(--z-border)}.brand{display:flex;align-items:center;gap:13px;flex-shrink:0}.brand-mark{display:block;width:34px;height:40px;color:var(--accent)}.brand h1{font-size:23px;letter-spacing:3px;line-height:1;margin:0;font-weight:650}.app-tabs{display:flex;gap:2px;align-items:center;flex:1;padding:0;margin:0;border:0;border-radius:0;background:none;min-width:0;overflow:auto}.app-tabs button{flex:0 0 auto;padding:12px 17px;border-radius:30px;font-size:15px;background:none;color:var(--z-text)}.app-tabs button.active{background:var(--z-text);color:var(--z-card);font-weight:600}.header-tools{display:flex;align-items:center;gap:12px;flex-shrink:0}.header-status{font-size:13px;border:1px solid var(--z-border);border-radius:24px;padding:9px 14px;white-space:nowrap}.header-refresh{min-height:36px;width:36px;padding:0;border-radius:50%;background:none}.version-details{position:relative}.version-details>summary{width:auto;height:auto;border:0;line-height:1.4;border-radius:6px;padding:7px 0;color:var(--z-muted);font-size:13px;font-weight:400;white-space:nowrap}.version-details[open]{grid-column:auto}.version-popover{position:absolute;z-index:10;right:0;top:100%;width:300px;max-width:80vw;padding:16px;background:var(--z-card);border:1px solid var(--z-border);border-radius:14px;box-shadow:0 8px 25px #0002;overflow-wrap:anywhere}.version-popover p{background:none;padding:0;margin:8px 0}.settings-layout{display:grid;grid-template-columns:260px minmax(0,1fr);gap:24px;align-items:start}.settings-nav{display:flex;flex-direction:column;gap:0;position:sticky;top:18px;max-height:calc(100vh - 40px);overflow-y:auto;border:1px solid var(--z-border);border-radius:20px;padding:10px;background:var(--z-card);margin:0;overflow-x:hidden;overflow-y:auto}.settings-nav button{flex:none;display:block;text-align:left;width:100%;padding:14px 15px;border:0;border-radius:12px;background:none;color:var(--z-text);white-space:normal;line-height:1.4}.settings-nav button strong{display:block;font-weight:500;font-size:15px}.settings-nav button small{display:block;font-size:12px;color:var(--z-muted);margin-top:2px}.settings-nav button.active{background:var(--z-text);color:var(--z-card)}.settings-nav button.active strong{font-weight:650}.settings-nav button.active small{color:inherit;opacity:.72}.settings-content{min-width:0}.settings-content>.card{padding:26px;border-radius:20px}.settings-content>.card>h2{margin-bottom:20px}.settings-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:24px}.settings-top .search{margin:0;max-width:360px}.settings-top h2{margin-bottom:5px}.settings-top p{margin:0}.settings-tools{margin-bottom:18px}.settings-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:14px 0;margin-top:8px;border-top:1px solid var(--z-border)}.field{grid-template-columns:minmax(0,1fr) minmax(150px,240px);gap:24px;padding:22px 0;align-items:start}.field:first-of-type{padding-top:10px}.field:last-child{border-bottom:0}.field-copy{min-width:0}.field-title{display:flex;gap:9px;align-items:center;margin-bottom:7px;font-size:16px;font-weight:600}.field-title label{font-size:inherit;font-weight:inherit}.field-help{margin:0;color:var(--z-muted);font-size:14px;line-height:1.5}.field-default{display:block;color:var(--z-muted);font-size:12px;margin-top:6px}.field .reset-field{min-height:24px;padding:0;font-size:12px;color:var(--z-muted);background:none;border:0}.field-control{display:flex;align-items:start;gap:10px;justify-content:flex-end;min-width:0}.field-control>div{flex:1;min-width:0}.field-control .field-unit{padding-top:12px;color:var(--z-muted);font-size:13px;white-space:nowrap}.field-control input:not([type=checkbox]){text-align:right;min-height:44px}.field-control:has(input[type=checkbox])>div{flex:0 0 auto}.field-control input[type=checkbox]{margin-top:10px;appearance:none;width:42px;height:24px;border-radius:20px;background:var(--z-track);position:relative;cursor:pointer}.field-control input[type=checkbox]::after{content:'';position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:var(--z-muted);transition:transform .15s}.field-control input[type=checkbox]:checked{background:var(--accent);border-color:var(--accent)}.field-control input[type=checkbox]:checked::after{transform:translateX(18px);background:#fff}.field-control ha-selector{display:block;width:100%}.field-info{display:inline-block}.field-info>summary{width:24px;height:24px;line-height:22px;border-color:#668eb8;color:#668eb8;font-family:serif;font-style:italic;font-weight:500}.field-info[open]{grid-column:auto}.field-info p{margin:8px 0;font-weight:400}.settings-content>.banner{margin-bottom:16px}.primary{background:var(--z-text);color:var(--z-card);border-color:var(--z-text)}
.weekday-choices{display:flex;flex-wrap:wrap;gap:8px}.weekday-choices label{display:flex;align-items:center;gap:5px}.weekday-choices input[type=checkbox]{appearance:auto;width:18px;height:18px;min-height:18px;margin:0;padding:0}.weekday-choices input[type=checkbox]::after{display:none}@media(max-width:1150px){.app-header{gap:12px 20px}.app-tabs{order:3;flex-basis:100%}.header-tools{margin-left:auto}main{padding:24px}.settings-layout{grid-template-columns:220px minmax(0,1fr);gap:18px}}
@media(max-width:700px){.app-header{padding:14px 16px;flex-direction:row;align-items:center}.brand h1{font-size:20px}.brand-mark{width:29px;height:32px}.header-tools{gap:8px}.header-status{font-size:11px;padding:7px 9px}.header-refresh{display:none}.version-details>summary{font-size:12px}.app-tabs{gap:2px}.app-tabs button{padding:10px 13px;font-size:14px}main{padding:20px 14px 40px}.settings-layout{grid-template-columns:minmax(0,1fr);gap:18px}.settings-nav{position:static;flex-direction:row;overflow-x:auto;border-radius:14px;padding:5px;max-width:100%}.settings-nav button{flex:0 0 auto;width:auto;padding:10px 13px;white-space:nowrap}.settings-nav button small{display:none}.settings-nav button strong{font-size:13px}.settings-content>.card{padding:20px}.field{grid-template-columns:minmax(0,1fr);gap:12px;padding:20px 0}.field>div{grid-column:1}.field-control{max-width:100%;justify-content:flex-start}.field-control>div{max-width:none}.field-control input:not([type=checkbox]){text-align:left}.settings-top{display:block}.settings-top .search{margin-top:16px;max-width:none}.field-title{font-size:15px}.settings-actions .primary{flex:1}.version-popover{right:0}}
@media(max-width:390px){.header-status{max-width:100px;overflow:hidden;text-overflow:ellipsis}.app-header{gap:10px}.brand{gap:8px}.header-tools{gap:7px}.brand h1{font-size:18px;letter-spacing:2px}}

/* Header, tabs and information affordance match the owning ZEPHYR components. */
.app-header{gap:12px 28px;padding:12px 32px}.brand{gap:10px;font-family:var(--z-font-head);font-weight:700;letter-spacing:.12em}.brand h1{font-family:var(--z-font-head);font-size:22px;letter-spacing:.12em;font-weight:700}.brand-mark{width:32px;height:32px}.app-tabs{gap:4px}.app-tabs button{min-height:44px;padding:0 16px;font-size:14px;border-radius:999px}.app-tabs button:hover{background:var(--z-track)}.app-tabs button.active{background:var(--z-text);color:var(--z-on-text)}.primary{background:var(--z-text);color:var(--z-on-text)}.field-info>summary{border-color:var(--z-charge);color:var(--z-charge);font-style:italic}.field-info[open]>summary{background:var(--z-charge);color:white}.field-info[open] p{position:static;background:var(--z-info-bg);border-radius:10px;padding:12px 14px;max-width:640px;line-height:1.6}.field-title:has(.field-info[open]){flex-wrap:wrap}.field-info[open]{flex-basis:100%}.airco-units-field{grid-template-columns:1fr}.airco-units-field .field-control,.airco-units-field .field-control>div{max-width:none;width:100%}.airco-units-field .field-control>div{display:block}

.plan-zone{background:linear-gradient(90deg,color-mix(in srgb,var(--z-charge) 4%,var(--z-card)),var(--z-card) 55%)}.plan-zone[data-state=hold]{background:linear-gradient(90deg,color-mix(in srgb,var(--z-hold) 6%,var(--z-card)),var(--z-card) 55%)}.plan-zone[data-state=ignored]{background:var(--z-card);border-style:dashed}.legend .line{border-color:var(--z-charge)}
`;
class Ye extends b {
  constructor() {
    super(...arguments), this.entities = [], this.cvEntities = [], this.cards = [], this.generation = 0, this.signature = "";
  }
  static {
    this.properties = { hass: { attribute: !1 }, entities: { attribute: !1 }, cvEntities: { attribute: !1 }, cards: { state: !0 } };
  }
  static {
    this.styles = A`:host{display:block}section{margin:18px 0;border:1px solid var(--z-border,#ddd);border-radius:14px;padding:18px}table{width:100%;border-collapse:collapse;font-size:13px;overflow-wrap:anywhere}td,th{text-align:left;padding:9px 5px;border-bottom:1px solid var(--z-border,#ddd)}.scroll{overflow:auto}p{line-height:1.5}.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin-top:16px}`;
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
          const o = this.hass?.states[r]?.attributes.unit_of_measurement;
          if (typeof o == "string" && ["°C", "°F", "%"].includes(o)) {
            const h = (this.cvEntities.includes(r) ? "CV · " : "") + o;
            n.set(h, [...n.get(h) ?? [], r]);
          }
        }
        const s = Array.from(n, ([r, o]) => i.createCardElement({ type: "history-graph", title: `${this.hass?.language?.startsWith("nl") ? "Bronvergelijking" : "Source comparison"} · ${r}`, hours_to_show: 24, entities: o }));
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
customElements.get("thermis-context-sources") || customElements.define("thermis-context-sources", Ye);
const Qe = A`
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
`, Xe = "Plan", et = "Control", tt = "Savings", it = "Settings", nt = "Diagnostics", st = "Shadow Mode · automatic control off", at = "Refresh", rt = "Connecting to Home Assistant…", ot = "Connection failed. Retry or check Diagnostics.", lt = "No zones configured. Add sources and zones in Settings.", ct = "Measured history", dt = "Prediction", ht = "No qualified prediction yet. Requires weather coverage and enough valid learning samples.", pt = "Outside", ut = "Current tariff", mt = "Presence", gt = "Shower", vt = "Vacation", $t = "Unknown", ft = "Yes", bt = "No", _t = "Temperature", wt = "Humidity", yt = "CO₂", xt = "VOC", kt = "Proposed target", zt = "Actual target", St = "Reason", At = "Blocked by", Ct = "Temporary proposal", Et = "Duration (minutes)", jt = "Apply", Mt = "Clear override", Nt = "Save settings", Dt = "Search settings", Ot = "Import configuration", Pt = "Restore defaults", Tt = "Zone", Rt = "Add zone", Vt = "Remove", Ut = "Name", Wt = "Actuator", Ht = "Open window", It = "Select stages (low to high, comma separated)", Bt = "Number device minimum", Lt = "Number device maximum", Zt = "Area", Gt = "Device", qt = "Duration", Ft = "Observed intervals only; this is not a complete day total.", Jt = "Savings are not established yet. Reference model and uncertainty need calibration; no financial claim is made.", Kt = "Observed consumption today", Yt = "Known cost of observed intervals", Qt = "Reference method", Xt = "Download CSV", ei = "Anonymous diagnostics", ti = "Mode", ii = "Physical authority", ni = "Source checks", si = "Decision and action log", ai = "Automatic control off", ri = "No configured-source issues detected.", oi = "No action requests recorded.", li = "Now", ci = "Source", di = "Information", hi = "Unit", pi = "Initial value", ui = "Allowed range", mi = "Configuration imported in Shadow Mode.", gi = "Settings saved. Physical authority remains disabled.", vi = "Request failed", $i = "Restore defaults? Source selections and zones will be cleared. History remains stored.", fi = "No loaded integration entry. Add the integration under Devices & services.", bi = "Future", _i = "Past", wi = "Estimated sensible heat loss", yi = "Outdoor air is drier", xi = "Thermal learning", ki = "samples", zi = "Ready", Si = "Not ready", Ai = "Observations and proposals", Ci = "Beta · observe and validate", Ei = "Tariff validity", ji = "Available weather forecast", Mi = "Existing manual override has priority.", Ni = "New zone", Di = "Changing mode never arms physical control in this beta.", Oi = "Prediction is a simplified model, not an observed outcome. The band describes empirical rate spread.", Pi = { comfort: "Comfort period", night: "Night setback", away: "Confirmed absence", vacation: "Vacation", manual_override: "Manual override", summer: "Summer mode", open_window: "Open window", frost: "Frost protection", missing_temperature: "Temperature unavailable", air_quality: "Air quality priority", shower_or_humidity: "Shower, cooking or humidity demand", drying: "Drying in progress", dry: "Dry", base_ventilation: "Necessary base ventilation", missing_sensors: "Sensor failure fallback", boost_limit_check_sensors: "Boost timer limit: check sensors", minimum_switch_interval: "Minimum switching interval", shadow: "Shadow mode", monitoring: "Monitoring", paused: "Paused", not_armed: "Physical authority not granted", advice: "Advice", automatic: "Automatic", sensor_unavailable_or_stale: "Missing or stale measurement", competing_controller: "Another controller owns this actuator", entity: "Sensor or manual price", zephyr: "ZEPHYR · all-in quarter prices", source_missing: "Source does not exist", source_unavailable: "Source unknown or unavailable", source_invalid: "Invalid value or unit", source_timestamp_invalid: "Invalid sample time", source_stale: "Last report too old", insufficient_sources: "Insufficient valid sources", analysis_only: "Observation only · excluded from control", simulation: "Simulation recorded", skipped: "Skipped", approval_required: "Awaiting choice", zephyr_current_price_missing: "ZEPHYR has no valid current price", zephyr_not_loaded_or_ambiguous: "No unique loaded ZEPHYR instance", zephyr_prices_invalid: "ZEPHYR price format unusable", notification_service_unavailable: "Phone notification service unavailable; use panel", notification_delivery_failed: "Phone notification failed; use panel", service_failed: "Service failed; authority revoked", source_jump: "Sudden measurement jump", source_flatline_suspected: "Unchanged for a long time; check source", source_outlier: "Outlier against agreeing peers", source_disagreement: "Sources disagree", shared_physical_source: "Same device; not counted twice", sustained_source_outage: "Sustained source outage", manual_control: "Manual control temporarily has priority", manual_user: "Manual user action", external_or_device: "External system or device control", none: "No external controller declared", unknown: "Unknown; review first", node_red: "Node-RED (declared)", other: "Other external system (declared)", observation_only: "Observation only", weekly_schedule: "Weekly schedule", predictive_start: "Learned preheating", predictive_stop: "Learned early stop", learning: "Learning", insufficient_response_samples: "More heating and cooling samples needed", insufficient_temperature_spread: "More temperature variation needed", model_not_identifiable: "Model parameters not yet identifiable", response_coefficients_unphysical: "Model does not yet satisfy physical constraints", heating: "Heating", loss: "Heat loss", wind_loss: "Wind-dependent loss", cloud_solar_proxy: "Solar proxy from clouds", insufficient_drying_samples: "More qualified drying observations needed", drying_conditions_changed: "Fan stage or observation coverage changed", drying_trend_unreliable: "No reliable drying trend yet", no_drying_episode: "No suitable wet episode yet", observed_drying: "Expected drying at current observed fan stage", shower_sensor: "Existing shower detection", humidity_inferred: "Inferred from humidity; shower not proven", observation_gap: "Observation gap", episode_timeout: "Episode exceeded four hours; check conditions", drying_slower_than_reference: "Drying slower than learned reference", ventilator_power_anomaly: "Abnormal power at the same fan stage", insufficient_complete_days: "Not enough complete comparable days", outliers_reduce_coverage: "Insufficient days after outlier checking", no_fit: "No usable reference model yet", nonpositive_slope: "Reference model not plausible yet", learn_stage_power_first: "Learning fan power by stage", phone: "Phone", panel: "Panel", pending: "Awaiting feedback", confirmed: "Actual target confirmed", unconfirmed: "Target not confirmed; check device", failed: "Service failed", authority_revoked: "Automatic authority will be revoked", existing_controllers_retained: "Existing controllers are retained", recorded_history_retained: "Recorded history is retained", learning_context_changed: "Model context changes; recalibration required", observe: "Observe only", planned_return: "Planned return", calendar: "Calendar", manual_operations: "Manual operations", manual_raised_with_advice: "Raised manually with advice", manual_raised_without_advice: "Raised manually without advice", proposals: "Advice proposals", accepted: "Accepted", expired: "No response / expired", external_journal_writer: "Another journal or export writer is active", export_outcome_uncertain: "Export receipt uncertain; verify worksheet", thermostat_program: "Thermostat programme", thermostat_program_off: "Thermostat programme · off", tariff_unavailable: "Tariff is not available yet", tariff_source_missing: "The selected tariff source is missing", tariff_unit_invalid: "The tariff source has an invalid unit", tariff_source_unavailable: "The tariff source is unavailable; no price is assumed", tariff_validity_unknown: "The tariff validity period is unknown or expired", tariff_value_invalid: "The tariff source has no valid amount", configured: "Configured presence source", person_with_motion: "Person with supporting motion", auto: "Automatic policy", cool: "Cool", off: "Off" }, Ti = "Floor", Ri = "Ground floor", Vi = "First floor", Ui = "Attic", Wi = "Unassigned", Hi = "Use this zone for control", Ii = "Control using these zones", Bi = "Empty selection: all enabled zones participate.", Li = "Combine sensors", Zi = "Mean", Gi = "Median", qi = "Minimum valid sources", Fi = "Maximum age per source in seconds. Stale or invalid sources are excluded. The average requires a quorum of valid sources. A high local humidity or CO₂ peak retains priority.", Ji = "Example: 20 Dec 2026 08:00. Start and end required; nonexistent or ambiguous DST times are rejected.", Ki = "Choices in this panel only", Yi = "Installed", Qi = "Latest", Xi = "Update available", en = "Up to date", tn = "Marketplace version check unavailable", nn = "Release notes", sn = "Authority applies to this session. Restart, mode or configuration changes revoke it. Notifications require Execute before control. Shadow test choices remain simulations.", an = "Shadow Mode · simulation only", rn = "Physical control without notifications", on = "Physical control with actionable notifications", ln = "Active choice", cn = "Proposal", dn = "Shadow test", hn = "Simulate", pn = "Execute", un = "Skip", mn = "Expires", gn = "Test actionable notification (simulation)", vn = "Included", $n = "Excluded", fn = "Sample age / allowed", bn = "Electricity · ZEPHYR", _n = "Physical control is enabled with the selected authority.", wn = "Display floor", yn = "All floors", xn = "Source confidence (lowest)", kn = "Manual control until", zn = "Next planned target", Sn = "Preheat lead", An = "Room response", Cn = "Drying model", En = "completed wet episodes", jn = "Learned drying time", Mn = "Forecast validation", Nn = "Within uncertainty band", Dn = "Controller/owner", On = "Reviewed", Pn = "Not reviewed", Tn = "Possible controllers", Rn = "Resume program", Vn = "Sources by room and floor", Un = "spread", Wn = "Notification practice test", Hn = "Use a zone notification test. Simulate and Skip never change devices. Let a test expire too. Phone interaction is verified only after a response arrives from the phone.", In = "Submitted to notification service", Bn = "Simulation chosen", Ln = "Skip chosen", Zn = "Expired proposal", Gn = "Not tested", qn = "A successful notify call does not prove receipt on the phone. Panel and phone choices are recorded separately.", Fn = "Proposed and observed execution", Jn = "Status", Kn = "No automatic device commands have been sent. Manual control is tracked separately.", Yn = "Shower and wet episode history", Qn = "Peak", Xn = "Drying time", es = "Consumption and reference", ts = "Only complete days with sufficient meter, weather and context coverage qualify. Reference training uses earlier days with comparable presence and comfort. A difference is not proven savings; without a reference consumption profile the euro difference remains unknown.", is = "qualified days", ns = "Reference difference", ss = "Reference before", as = "Reference uncertainty band", rs = "Validation without future training data", os = "days", ls = "Day", cs = "Daily data coverage", ds = "Meter", hs = "Weather", ps = "Presence/comfort", us = "Complete", ms = "Partial", gs = "Observed power by ventilation stage", vs = "Weekly schedule, return and ownership", $s = "Calendar for this zone", fs = "Meaning of active calendar event", bs = "Planned return", _s = "Return target", ws = "External controller", ys = "I reviewed this device’s controller ownership", xs = "Observe-only is the default. An event means absence or comfort only when explicitly selected here. Dates use the Home Assistant timezone.", ks = "Existing HA actions are checked by entity, group, device, area, floor and label. Declare Node-RED and other external systems yourself; unreviewed ownership blocks automatic control.", zs = "Zone weekly schedule", Ss = "Add schedule interval", As = "From", Cs = "Until", Es = "Mon", js = "Tue", Ms = "Wed", Ns = "Thu", Ds = "Fri", Os = "Sat", Ps = "Sun", Ts = "Setup wizard", Rs = "All settings", Vs = "Sources", Us = "Rooms", Ws = "Controllers", Hs = "Source checks", Is = "Impact", Bs = "The wizard proposes settings and enables nothing. Save explicitly to persist changes; automatic control remains off after saving.", Ls = "Discovered rooms and sources", Zs = "No suitable room sources found", Gs = "Previous", qs = "Next", Fs = "items", Js = "Settings impact", Ks = "Preview changes", Ys = "No changes", Qs = "Maintenance and attention", Xs = "No maintenance signals from available observations.", ea = "Thermostat · manual control", ta = "This card controls the existing thermostat directly when you change a setting. Automatic THERMIS control is separate. Manual changes take priority.", ia = "Manual target", na = "Set existing thermostat", sa = "Water consumption and shower", aa = "This is the whole-house water meter, not a dedicated shower measurement. The chart shows flow and both shower sources.", ra = "Water today", oa = "Water flow", la = "Shower text status", ca = "Shower detection", da = { general: "General", advanced: "Advanced", sources: "Sources", tariffs: "Tariffs", comfort: "Comfort and planning", model: "Learning and reference", zones: "Zones", ventilation: "Ventilation", drying: "Drying", air_quality: "Air quality", physics: "House and airflow", airflow: "Airflow", safety: "Safety", journal: "Gas journal and export", previous_model: "Compare previous models", arrival: "Arrival and previous thermostat programme", presence: "Presence", decision_log: "Decision log and spreadsheet", exclusions: "Control exclusions", airco: "AC" }, ha = "AC", pa = {
  plan: Xe,
  control: et,
  savings: tt,
  settings: it,
  diagnostics: nt,
  shadow: st,
  refresh: at,
  loading: rt,
  error: ot,
  empty: lt,
  observed: ct,
  predicted: dt,
  forecast_missing: ht,
  outside: pt,
  price: ut,
  presence: mt,
  shower: gt,
  vacation: vt,
  unknown: $t,
  yes: ft,
  no: bt,
  temperature: _t,
  humidity: wt,
  co2: yt,
  voc: xt,
  desired: kt,
  actual: zt,
  reason: St,
  blocked: At,
  override: Ct,
  minutes: Et,
  apply: jt,
  clear: Mt,
  save: Nt,
  search: Dt,
  export: "Export configuration",
  import_config: Ot,
  reset: Pt,
  zone: Tt,
  add: Rt,
  remove: Vt,
  name: Ut,
  actuator: Wt,
  window: Ht,
  select_options: It,
  number_min: Bt,
  number_max: Lt,
  area: Zt,
  device: Gt,
  duration: qt,
  coverage: Ft,
  no_savings: Jt,
  consumption: Kt,
  cost: Yt,
  reference: Qt,
  csv: Xt,
  diagnostic_export: ei,
  mode: ti,
  armed: ii,
  issues: ni,
  events: si,
  safe: ai,
  no_issues: ri,
  no_events: oi,
  now: li,
  source: ci,
  help: di,
  unit: hi,
  recommended: pi,
  allowed: ui,
  imported: mi,
  saved: gi,
  failed: vi,
  confirm_reset: $i,
  no_entry: fi,
  future: bi,
  past: _i,
  heat_loss: wi,
  drying: yi,
  model: xi,
  samples: ki,
  ready: zi,
  not_ready: Si,
  table: Ai,
  beta: Ci,
  tariff_period: Ei,
  weather: ji,
  manual: Mi,
  default_name: Ni,
  mode_notice: Di,
  forecast_disclaimer: Oi,
  reasons: Pi,
  floor: Ti,
  begane_grond: Ri,
  eerste_verdieping: Vi,
  zolder: Ui,
  unassigned: Wi,
  control_enabled: Hi,
  control_zones: Ii,
  all_when_empty: Bi,
  aggregation: Li,
  mean: Zi,
  median: Gi,
  minimum_sources: qi,
  source_age_help: Fi,
  date_example: Ji,
  panel_only: Ki,
  installed: Yi,
  latest: Qi,
  update_available: Xi,
  up_to_date: en,
  version_unavailable: tn,
  release_notes: nn,
  authority_help: sn,
  authority_shadow: an,
  authority_without_notifications: rn,
  authority_with_notifications: on,
  active_authority: ln,
  proposal: cn,
  simulation: dn,
  simulate: hn,
  execute: pn,
  skip: un,
  expires: mn,
  test_notification: gn,
  included: vn,
  excluded: $n,
  sample_age: fn,
  electricity_zephyr: bn,
  active_control_notice: _n,
  display_floor: wn,
  all_floors: yn,
  source_confidence: xn,
  manual_until: kn,
  next_target: zn,
  preheat_lead: Sn,
  response_model: An,
  drying_model: Cn,
  completed_episodes: En,
  learned_tail: jn,
  forecast_validation: Mn,
  band_coverage: Nn,
  control_owner: Dn,
  reviewed: On,
  not_reviewed: Pn,
  uncertain_targets: Tn,
  resume_program: Rn,
  source_overview: Vn,
  spread: Un,
  practice: Wn,
  practice_help: Hn,
  practice_sent: In,
  practice_accepted: Bn,
  practice_skipped: Ln,
  practice_expired: Zn,
  not_tested: Gn,
  phone_delivery_meaning: qn,
  action_verification: Fn,
  status: Jn,
  no_physical_actions: Kn,
  shower_history: Yn,
  peak: Qn,
  drying_time: Xn,
  reference_comparison: es,
  reference_help: ts,
  qualified_days: is,
  reference_difference: ns,
  reference_before: ss,
  reference_band: as,
  walk_forward: rs,
  days: os,
  day: ls,
  data_coverage: cs,
  meter_coverage: ds,
  weather_coverage: hs,
  context_coverage: ps,
  complete: us,
  partial: ms,
  stage_power: gs,
  planning_and_ownership: vs,
  zone_calendar: $s,
  calendar_policy: fs,
  planned_return: bs,
  return_target: _s,
  external_controller: ws,
  ownership_reviewed: ys,
  calendar_help: xs,
  ownership_help: ks,
  weekly_schedule: zs,
  add_schedule: Ss,
  from: As,
  until: Cs,
  mon: Es,
  tue: js,
  wed: Ms,
  thu: Ns,
  fri: Ds,
  sat: Os,
  sun: Ps,
  setup_wizard: Ts,
  all_settings: Rs,
  wizard_sources: Vs,
  wizard_zones: Us,
  wizard_owners: Ws,
  wizard_check: Hs,
  wizard_review: Is,
  wizard_unsaved: Bs,
  discovered_rooms: Ls,
  no_candidates: Zs,
  previous: Gs,
  next: qs,
  items: Fs,
  settings_impact: Js,
  preview_changes: Ks,
  no_changes: Ys,
  maintenance: Qs,
  no_maintenance: Xs,
  direct_thermostat: ea,
  direct_thermostat_help: ta,
  manual_temperature: ia,
  set_existing_thermostat: na,
  water_consumption: sa,
  household_water_help: aa,
  water_today: ra,
  water_flow: oa,
  shower_status: la,
  shower_detection: ca,
  groups: da,
  airco: ha
}, ua = "Plan", ma = "Regeling", ga = "Besparing", va = "Instellingen", $a = "Diagnose", fa = "Shadow Mode · automatische aansturing uit", ba = "Vernieuwen", _a = "Verbinden met Home Assistant…", wa = "Verbinding mislukt. Probeer opnieuw of controleer Diagnose.", ya = "Nog geen zones ingesteld. Voeg bronnen en zones toe via Instellingen.", xa = "Gemeten historie", ka = "Voorspelling", za = "Nog geen onderbouwde voorspelling. Weersgegevens en voldoende geldige leermonsters zijn vereist.", Sa = "Buiten", Aa = "Actueel tarief", Ca = "Aanwezigheid", Ea = "Douche", ja = "Vakantie", Ma = "Onbekend", Na = "Ja", Da = "Nee", Oa = "Temperatuur", Pa = "Vochtigheid", Ta = "CO₂", Ra = "VOC", Va = "Voorgesteld doel", Ua = "Werkelijk doel", Wa = "Reden", Ha = "Geblokkeerd door", Ia = "Tijdelijk voorstel", Ba = "Duur (minuten)", La = "Toepassen", Za = "Override opheffen", Ga = "Instellingen opslaan", qa = "Instellingen zoeken", Fa = "Configuratie importeren", Ja = "Standaardwaarden herstellen", Ka = "Zone", Ya = "Zone toevoegen", Qa = "Verwijderen", Xa = "Naam", er = "Apparaat voor aansturing", tr = "Open raam", ir = "Select-standen (laag naar hoog, met komma’s)", nr = "Minimum number-apparaat", sr = "Maximum number-apparaat", ar = "Ruimte", rr = "Apparaat", or = "Duur", lr = "Alleen geobserveerde intervallen; dit is geen volledig dagtotaal.", cr = "Besparing is nog niet vastgesteld. Het referentiemodel en de onzekerheid moeten worden gekalibreerd; er wordt geen financiële claim gedaan.", dr = "Geobserveerd verbruik vandaag", hr = "Bekende kosten van geobserveerde intervallen", pr = "Referentiemethode", ur = "CSV downloaden", mr = "Anonieme diagnose", gr = "Bedrijfsmodus", vr = "Fysieke aanstuurbevoegdheid", $r = "Broncontroles", fr = "Beslissingen en acties", br = "Automatische aansturing uit", _r = "Geen problemen bij geconfigureerde bronnen gevonden.", wr = "Nog geen aanstuurverzoeken vastgelegd.", yr = "Nu", xr = "Bron", kr = "Informatie", zr = "Eenheid", Sr = "Beginwaarde", Ar = "Toegestaan bereik", Cr = "Configuratie geïmporteerd in Shadow Mode.", Er = "Instellingen opgeslagen. Fysieke aansturing blijft geblokkeerd.", jr = "Verzoek mislukt", Mr = "Standaardwaarden herstellen? Bronselecties en zones worden gewist. Historie blijft bewaard.", Nr = "Geen geladen integratie. Voeg deze toe via Apparaten & diensten.", Dr = "Toekomst", Or = "Verleden", Pr = "Geschat voelbaar warmteverlies", Tr = "Buitenlucht is droger", Rr = "Thermisch leren", Vr = "monsters", Ur = "Gereed", Wr = "Nog niet gereed", Hr = "Metingen en voorstellen", Ir = "Bèta · observeren en valideren", Br = "Tarief geldig", Lr = "Beschikbare weersverwachting", Zr = "Bestaande handmatige override houdt voorrang.", Gr = "Nieuwe zone", qr = "Een andere modus geeft in deze bèta nooit fysieke aanstuurbevoegdheid.", Fr = "Voorspelling uit een vereenvoudigd model, geen meting. De band toont empirische spreiding in geleerde snelheden.", Jr = { comfort: "Comfortperiode", night: "Nachtverlaging", away: "Bevestigd afwezig", vacation: "Vakantie", manual_override: "Handmatige override", summer: "Zomerstand", open_window: "Open raam", frost: "Vorstbescherming", missing_temperature: "Temperatuur ontbreekt", air_quality: "Luchtkwaliteit heeft voorrang", shower_or_humidity: "Douche, koken of vochtvraag", drying: "Badkamer droogt", dry: "Ontvochtigen", base_ventilation: "Noodzakelijke basisventilatie", missing_sensors: "Terugval bij sensorstoring", boost_limit_check_sensors: "Boosttimer bereikt: controleer sensoren", minimum_switch_interval: "Minimale schakeltijd", shadow: "Shadow Mode", monitoring: "Monitoring", paused: "Gepauzeerd", not_armed: "Geen fysieke aanstuurbevoegdheid", advice: "Advies", automatic: "Automatisch", sensor_unavailable_or_stale: "Ontbrekende of oude meting", competing_controller: "Andere regeling bezit dit apparaat", entity: "Sensor of handmatige prijs", zephyr: "ZEPHYR · all-in kwartierprijzen", source_missing: "Bron bestaat niet", source_unavailable: "Bron is onbekend of niet beschikbaar", source_invalid: "Ongeldige waarde of eenheid", source_timestamp_invalid: "Ongeldige meettijd", source_stale: "Laatste rapportage is te oud", insufficient_sources: "Onvoldoende geldige bronnen", analysis_only: "Alleen meten · telt niet mee voor sturing", simulation: "Simulatie geregistreerd", skipped: "Overgeslagen", approval_required: "Wacht op keuze", zephyr_current_price_missing: "ZEPHYR heeft geen geldig actueel tarief", zephyr_not_loaded_or_ambiguous: "Geen unieke geladen ZEPHYR-installatie", zephyr_prices_invalid: "ZEPHYR-prijzen niet bruikbaar", notification_service_unavailable: "Telefoonnotificatiedienst niet beschikbaar; gebruik paneel", notification_delivery_failed: "Telefoonnotificatie mislukt; gebruik paneel", service_failed: "Aanroep mislukt; bevoegdheid ingetrokken", source_jump: "Plotselinge meetsprong", source_flatline_suspected: "Langdurig exact gelijk; controleer bron", source_outlier: "Uitschieter tegenover overeenstemmende bronnen", source_disagreement: "Bronnen verschillen sterk", shared_physical_source: "Zelfde apparaat; niet dubbel meegeteld", sustained_source_outage: "Bron langdurig onbruikbaar", manual_control: "Handbediening heeft tijdelijk voorrang", manual_user: "Handmatig door gebruiker", external_or_device: "Ander systeem of apparaatbediening", none: "Geen externe regeling opgegeven", unknown: "Onbekend; eerst controleren", node_red: "Node-RED (opgegeven)", other: "Ander extern systeem (opgegeven)", observation_only: "Alleen meten", weekly_schedule: "Weekprogramma", predictive_start: "Geleerd voorverwarmen", predictive_stop: "Geleerd eerder stoppen", learning: "Nog aan het leren", insufficient_response_samples: "Meer opwarm- en afkoelmetingen nodig", insufficient_temperature_spread: "Meer variatie in temperatuur nodig", model_not_identifiable: "Modelparameters nog niet onderscheidbaar", response_coefficients_unphysical: "Model voldoet nog niet aan natuurkundige grenzen", heating: "Verwarming", loss: "Warmteverlies", wind_loss: "Windafhankelijk verlies", cloud_solar_proxy: "Zonbenadering uit bewolking", insufficient_drying_samples: "Meer betrouwbare droogmetingen nodig", drying_conditions_changed: "Ventilatiestand of meetdekking veranderde", drying_trend_unreliable: "Nog geen betrouwbare droogtrend", no_drying_episode: "Nog geen geschikte vocht-episode", observed_drying: "Verwachte daling bij huidige gemeten ventilatie", shower_sensor: "Bestaande douche-detectie", humidity_inferred: "Afgeleid uit vocht; douche niet bewezen", observation_gap: "Onderbroken meetreeks", episode_timeout: "Episode langer dan vier uur; controle nodig", drying_slower_than_reference: "Drogen duurt langer dan de geleerde referentie", ventilator_power_anomaly: "Afwijkend ventilatorvermogen bij dezelfde stand", insufficient_complete_days: "Nog onvoldoende volledige, vergelijkbare dagen", outliers_reduce_coverage: "Te weinig dagen na uitschietercontrole", no_fit: "Nog geen bruikbaar referentiemodel", nonpositive_slope: "Referentiemodel nog niet plausibel", learn_stage_power_first: "Ventilatorvermogen per stand wordt nog geleerd", phone: "Telefoon", panel: "Paneel", pending: "Wacht op terugmelding", confirmed: "Werkelijke instelling bevestigd", unconfirmed: "Instelling niet bevestigd; controleer apparaat", failed: "Aanroep mislukt", authority_revoked: "Automatische bevoegdheid wordt ingetrokken", existing_controllers_retained: "Bestaande regelingen blijven bestaan", recorded_history_retained: "Gemeten historie blijft bewaard", learning_context_changed: "Modelcontext verandert; nieuwe kalibratie nodig", observe: "Alleen observeren", planned_return: "Geplande thuiskomst", calendar: "Agenda", manual_operations: "Handmatige bedieningen", manual_raised_with_advice: "Zelf hoger gezet met advies", manual_raised_without_advice: "Zelf hoger gezet zonder advies", proposals: "Adviesvoorstellen", accepted: "Geaccepteerd", expired: "Geen reactie / verlopen", external_journal_writer: "Andere dagboek- of exportschrijver actief", export_outcome_uncertain: "Exportontvangst onzeker; controleer werkblad", thermostat_program: "Thermostaatprogramma", thermostat_program_off: "Thermostaatprogramma · uit", tariff_unavailable: "Tarief nog niet beschikbaar", tariff_source_missing: "De ingestelde tariefbron ontbreekt", tariff_unit_invalid: "De tariefbron heeft een onjuiste eenheid", tariff_source_unavailable: "De tariefbron is nog niet beschikbaar; er wordt geen prijs aangenomen", tariff_validity_unknown: "De geldigheidsperiode van dit tarief is onbekend of verlopen", tariff_value_invalid: "De tariefbron levert geen geldig bedrag", configured: "Bestaande aanwezigheidsbron", person_with_motion: "Persoon met aanvullende beweging", auto: "Automatisch beleid", cool: "Koelen", off: "Uit" }, Kr = "Verdieping", Yr = "Begane grond", Qr = "Eerste verdieping", Xr = "Zolder", eo = "Niet ingedeeld", to = "Deze zone gebruiken voor aansturing", io = "Sturen op deze zones", no = "Geen selectie: alle ingeschakelde zones tellen mee.", so = "Sensoren combineren", ao = "Gemiddelde", ro = "Mediaan", oo = "Minimaal geldige bronnen", lo = "Maximale meetleeftijd per bron in seconden. Oudere of ongeldige bronnen tellen niet mee. De gemiddelde waarde wordt alleen gebruikt bij voldoende geldige bronnen. Een hoge lokale vocht- of CO₂-piek houdt voorrang.", co = "Voorbeeld: 20-12-2026 08:00. Begin en einde verplicht; ongeldige of dubbelzinnige zomertijd wordt geweigerd.", ho = "Alleen keuzes in dit paneel", po = "Geïnstalleerd", uo = "Nieuwste", mo = "Update beschikbaar", go = "Bijgewerkt", vo = "Versiecontrole via Marketplace niet beschikbaar", $o = "Wijzigingen", fo = "Aanvragen gelden voor deze sessie. Herstart, modus- of configuratiewijziging trekt de bevoegdheid in. Met notificaties wordt pas na Uitvoeren gestuurd. Shadow-testkeuzes blijven simulaties.", bo = "Shadow Mode · alleen simulatie", _o = "Fysieke aanstuurbevoegdheid zonder notificaties", wo = "Fysieke aanstuurbevoegdheid met notificaties (actionable)", yo = "Actieve keuze", xo = "Voorstel", ko = "Shadow-test", zo = "Simuleren", So = "Uitvoeren", Ao = "Overslaan", Co = "Geldig tot", Eo = "Keuzenotificatie testen (simulatie)", jo = "Telt mee", Mo = "Telt niet mee", No = "Meetleeftijd / toegestaan", Do = "Elektriciteit · ZEPHYR", Oo = "Fysieke aansturing is ingeschakeld met de gekozen bevoegdheid.", Po = "Verdieping weergeven", To = "Alle verdiepingen", Ro = "Bronvertrouwen (laagste)", Vo = "Handbediening tot", Uo = "Volgende geplande instelling", Wo = "Voorverwarmen", Ho = "Woningrespons", Io = "Droogmodel", Bo = "voltooide vocht-episoden", Lo = "Geleerde nadroogtijd", Zo = "Voorspelling getoetst", Go = "Binnen onzekerheidsband", qo = "Regeling/eigenaar", Fo = "Gecontroleerd", Jo = "Nog niet gecontroleerd", Ko = "Mogelijke sturing", Yo = "Handpauze opheffen", Qo = "Bronnen per ruimte en verdieping", Xo = "spreiding", el = "Praktijktest meldingen", tl = "Gebruik een keuzenotificatie-test bij een zone. Simuleren en overslaan veranderen geen apparaten. Laat ook een test verlopen. De telefoontest is pas bevestigd als de keuze vanaf de telefoon is ontvangen.", il = "Aan meldingsdienst afgegeven", nl = "Simulatie gekozen", sl = "Overslaan gekozen", al = "Verlopen voorstel", rl = "Nog niet getest", ol = "Een geslaagde notify-aanroep bewijst nog geen ontvangst op de telefoon. Paneelkeuzes en telefoonkeuzes worden apart gelogd.", ll = "Voorstel en werkelijke uitvoering", cl = "Status", dl = "Nog geen automatische apparaatopdrachten verstuurd. Handbediening blijft apart herkenbaar.", hl = "Douche- en vochtgeschiedenis", pl = "Piek", ul = "Droogtijd", ml = "Verbruik en referentie", gl = "Alleen volledige dagen met voldoende meter-, weer- en contextdekking tellen mee. De referentie gebruikt eerdere dagen met vergelijkbare aanwezigheid en comfort. Een verschil is geen bewezen besparing; zonder referentieprofiel blijft het euroverschil onbekend.", vl = "gekwalificeerde dagen", $l = "Verschil met referentie", fl = "Referentie vóór", bl = "Onzekerheidsband referentie", _l = "Toetsing zonder toekomstige trainingsdata", wl = "dagen", yl = "Dag", xl = "Meetdekking per dag", kl = "Meter", zl = "Weer", Sl = "Aanwezigheid/comfort", Al = "Volledig", Cl = "Onvolledig", El = "Gemeten vermogen per ventilatiestand", jl = "Weekprogramma, thuiskomst en eigenaarschap", Ml = "Agenda voor deze zone", Nl = "Betekenis actieve agenda-afspraak", Dl = "Geplande thuiskomst", Ol = "Gewenst bij thuiskomst", Pl = "Externe aansturing", Tl = "Ik heb het eigenaarschap van dit apparaat gecontroleerd", Rl = "Alleen observeren is standaard. Een afspraak betekent pas afwezigheid of comfort als je dat hier expliciet kiest. Datums volgen de Home Assistant-tijdzone.", Vl = "Bestaande HA-acties worden op entiteit, groep, apparaat, ruimte, verdieping en label gecontroleerd. Node-RED en andere externe systemen moet je zelf aangeven; onbekend eigenaarschap blokkeert automatische sturing.", Ul = "Weekprogramma van deze zone", Wl = "Tijdvak toevoegen", Hl = "Vanaf", Il = "Tot", Bl = "Ma", Ll = "Di", Zl = "Wo", Gl = "Do", ql = "Vr", Fl = "Za", Jl = "Zo", Kl = "Installatiewizard", Yl = "Alle instellingen", Ql = "Bronnen", Xl = "Ruimtes", ec = "Regelingen", tc = "Broncontrole", ic = "Gevolgen", nc = "De wizard geeft voorstellen en schakelt niets in. Instellingen worden pas bewaard met Instellingen opslaan; automatische aansturing blijft daarna uit.", sc = "Gevonden ruimtes en bronnen", ac = "Geen bruikbare ruimtebronnen gevonden", rc = "Vorige", oc = "Volgende", lc = "onderdelen", cc = "Gevolgen van wijzigingen", dc = "Wijzigingen bekijken", hc = "Geen wijzigingen", pc = "Onderhoud en aandachtspunten", uc = "Geen onderhoudssignalen uit de beschikbare metingen.", mc = "Thermostaat · handbediening", gc = "Deze kaart bedient de bestaande thermostaat rechtstreeks wanneer jij iets instelt. Automatische THERMIS-sturing blijft apart geregeld. Een handmatige wijziging krijgt voorrang.", vc = "Handmatig gewenst", $c = "Bestaande thermostaat instellen", fc = "Waterverbruik en douche", bc = "Dit is de watermeter van de hele woning, geen afzonderlijke douchemeting. De grafiek toont debiet en beide douchebronnen.", _c = "Water vandaag", wc = "Waterstroom", yc = "Tekststatus douche", xc = "Douche-detectie", kc = { general: "Algemeen", advanced: "Geavanceerd", sources: "Bronnen", tariffs: "Tarieven", comfort: "Comfort en planning", model: "Leren en referentie", zones: "Zones", ventilation: "Ventilatie", drying: "Drogen", air_quality: "Luchtkwaliteit", physics: "Woning en luchtstromen", airflow: "Luchtstromen", safety: "Veiligheid", journal: "Gasdagboek en export", previous_model: "Vorige modellen vergelijken", arrival: "Aankomst en oud thermostaatprogramma", presence: "Aanwezigheid", decision_log: "Beslislog en spreadsheet", exclusions: "Uitsluiten van sturing", airco: "Airco" }, zc = "Airco", Sc = {
  plan: ua,
  control: ma,
  savings: ga,
  settings: va,
  diagnostics: $a,
  shadow: fa,
  refresh: ba,
  loading: _a,
  error: wa,
  empty: ya,
  observed: xa,
  predicted: ka,
  forecast_missing: za,
  outside: Sa,
  price: Aa,
  presence: Ca,
  shower: Ea,
  vacation: ja,
  unknown: Ma,
  yes: Na,
  no: Da,
  temperature: Oa,
  humidity: Pa,
  co2: Ta,
  voc: Ra,
  desired: Va,
  actual: Ua,
  reason: Wa,
  blocked: Ha,
  override: Ia,
  minutes: Ba,
  apply: La,
  clear: Za,
  save: Ga,
  search: qa,
  export: "Configuratie exporteren",
  import_config: Fa,
  reset: Ja,
  zone: Ka,
  add: Ya,
  remove: Qa,
  name: Xa,
  actuator: er,
  window: tr,
  select_options: ir,
  number_min: nr,
  number_max: sr,
  area: ar,
  device: rr,
  duration: or,
  coverage: lr,
  no_savings: cr,
  consumption: dr,
  cost: hr,
  reference: pr,
  csv: ur,
  diagnostic_export: mr,
  mode: gr,
  armed: vr,
  issues: $r,
  events: fr,
  safe: br,
  no_issues: _r,
  no_events: wr,
  now: yr,
  source: xr,
  help: kr,
  unit: zr,
  recommended: Sr,
  allowed: Ar,
  imported: Cr,
  saved: Er,
  failed: jr,
  confirm_reset: Mr,
  no_entry: Nr,
  future: Dr,
  past: Or,
  heat_loss: Pr,
  drying: Tr,
  model: Rr,
  samples: Vr,
  ready: Ur,
  not_ready: Wr,
  table: Hr,
  beta: Ir,
  tariff_period: Br,
  weather: Lr,
  manual: Zr,
  default_name: Gr,
  mode_notice: qr,
  forecast_disclaimer: Fr,
  reasons: Jr,
  floor: Kr,
  begane_grond: Yr,
  eerste_verdieping: Qr,
  zolder: Xr,
  unassigned: eo,
  control_enabled: to,
  control_zones: io,
  all_when_empty: no,
  aggregation: so,
  mean: ao,
  median: ro,
  minimum_sources: oo,
  source_age_help: lo,
  date_example: co,
  panel_only: ho,
  installed: po,
  latest: uo,
  update_available: mo,
  up_to_date: go,
  version_unavailable: vo,
  release_notes: $o,
  authority_help: fo,
  authority_shadow: bo,
  authority_without_notifications: _o,
  authority_with_notifications: wo,
  active_authority: yo,
  proposal: xo,
  simulation: ko,
  simulate: zo,
  execute: So,
  skip: Ao,
  expires: Co,
  test_notification: Eo,
  included: jo,
  excluded: Mo,
  sample_age: No,
  electricity_zephyr: Do,
  active_control_notice: Oo,
  display_floor: Po,
  all_floors: To,
  source_confidence: Ro,
  manual_until: Vo,
  next_target: Uo,
  preheat_lead: Wo,
  response_model: Ho,
  drying_model: Io,
  completed_episodes: Bo,
  learned_tail: Lo,
  forecast_validation: Zo,
  band_coverage: Go,
  control_owner: qo,
  reviewed: Fo,
  not_reviewed: Jo,
  uncertain_targets: Ko,
  resume_program: Yo,
  source_overview: Qo,
  spread: Xo,
  practice: el,
  practice_help: tl,
  practice_sent: il,
  practice_accepted: nl,
  practice_skipped: sl,
  practice_expired: al,
  not_tested: rl,
  phone_delivery_meaning: ol,
  action_verification: ll,
  status: cl,
  no_physical_actions: dl,
  shower_history: hl,
  peak: pl,
  drying_time: ul,
  reference_comparison: ml,
  reference_help: gl,
  qualified_days: vl,
  reference_difference: $l,
  reference_before: fl,
  reference_band: bl,
  walk_forward: _l,
  days: wl,
  day: yl,
  data_coverage: xl,
  meter_coverage: kl,
  weather_coverage: zl,
  context_coverage: Sl,
  complete: Al,
  partial: Cl,
  stage_power: El,
  planning_and_ownership: jl,
  zone_calendar: Ml,
  calendar_policy: Nl,
  planned_return: Dl,
  return_target: Ol,
  external_controller: Pl,
  ownership_reviewed: Tl,
  calendar_help: Rl,
  ownership_help: Vl,
  weekly_schedule: Ul,
  add_schedule: Wl,
  from: Hl,
  until: Il,
  mon: Bl,
  tue: Ll,
  wed: Zl,
  thu: Gl,
  fri: ql,
  sat: Fl,
  sun: Jl,
  setup_wizard: Kl,
  all_settings: Yl,
  wizard_sources: Ql,
  wizard_zones: Xl,
  wizard_owners: ec,
  wizard_check: tc,
  wizard_review: ic,
  wizard_unsaved: nc,
  discovered_rooms: sc,
  no_candidates: ac,
  previous: rc,
  next: oc,
  items: lc,
  settings_impact: cc,
  preview_changes: dc,
  no_changes: hc,
  maintenance: pc,
  no_maintenance: uc,
  direct_thermostat: mc,
  direct_thermostat_help: gc,
  manual_temperature: vc,
  set_existing_thermostat: $c,
  water_consumption: fc,
  household_water_help: bc,
  water_today: _c,
  water_flow: wc,
  shower_status: yc,
  shower_detection: xc,
  groups: kc,
  airco: zc
}, ge = { nl: Sc, en: pa };
function R(l) {
  return l?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function V(l, e, t = {}) {
  const i = (s) => {
    let r = s;
    for (const o of e.split(".")) {
      if (r === null || typeof r != "object") return;
      r = r[o];
    }
    return typeof r == "string" ? r : void 0;
  };
  return (i(ge[l]) ?? i(ge.en) ?? e).replace(
    /\{(\w+)\}/g,
    (s, r) => r in t ? String(t[r]) : s
  );
}
function Ac(l, e) {
  let t = l.trim().replace(/\s/g, "");
  if (!t || ((new Intl.NumberFormat(e).format(1.5).includes(",") ? "," : ".") === "," ? t = t.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".") : t = t.replace(/,(?=\d{3}(\D|$))/g, ""), !/^[-+]?\d*\.?\d+$/.test(t))) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}
function ve(l, e) {
  if (!l || !/(Z|[+-]\d{2}:\d{2})$/.test(l)) return l;
  const t = new Date(l);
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
function K(l, e, t, i, n, s = 900) {
  const r = [];
  let o = [], h = null;
  for (const p of l)
    p.at < e || p.at > t || ((p.value === null || !Number.isFinite(p.value) || h !== null && p.at - h > 7200) && (o.length && r.push(o.join(" ")), o = []), p.value !== null && Number.isFinite(p.value) && o.push(`${((p.at - e) / (t - e) * s).toFixed(2)},${(180 - (p.value - i) / (n - i || 1) * 160).toFixed(2)}`), h = p.at);
  return o.length && r.push(o.join(" ")), r;
}
class Cc extends b {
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
    this.styles = A`:host{display:block}svg{width:100%;height:auto;min-height:180px;overflow:visible}.measured{stroke:var(--z-charge,#1f5fc4);stroke-width:2.5;fill:none}.predicted{stroke:var(--z-charge,#1f5fc4);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:var(--z-deliver,#f0a04b);stroke-dasharray:3 5;fill:none}.band{fill:var(--z-charge,#1f5fc4);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}rect.event{fill:var(--z-charge,#1f5fc4);opacity:.10}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
  }
  render() {
    const e = this.plotWidth, t = this.history.filter((d) => d.zone === this.zone), i = this.forecast, n = this.metric === "water_flow" ? this.now : this.now + this.hours * 3600 / 2, s = n - this.hours * 3600, r = t.map((d) => ({ at: d.at, value: this.metric === "temperature" ? d.temperature ?? null : this.metric === "water_flow" ? d.water_flow ?? null : d.humidity ?? null })), o = i.map((d) => ({ at: Date.parse(d.at) / 1e3, value: (this.metric === "temperature" ? d.temperature : d.humidity) ?? null })), h = [...r, ...o, ...i.flatMap((d) => [{ at: Date.parse(d.at) / 1e3, value: d.low }, { at: Date.parse(d.at) / 1e3, value: d.high }])].filter((d) => d.at >= s && d.at <= n).flatMap((d) => d.value === null ? [] : [d.value]), p = h.length ? Math.floor(Math.min(...h) - 2) : 0, u = h.length ? Math.ceil(Math.max(...h) + 2) : 100, m = K(r, s, n, p, u, e), v = K(o, s, n, p, u, e), f = K(t.map((d) => ({ at: d.at, value: this.metric === "temperature" ? d.desired : this.metric === "water_flow" ? null : d.humidity_target ?? null })), s, n, p, u, e), x = i.filter((d) => Date.parse(d.at) / 1e3 >= s && Date.parse(d.at) / 1e3 <= n), ne = x.map((d) => ({ at: Date.parse(d.at) / 1e3, value: d.high })).concat([...x].reverse().map((d) => ({ at: Date.parse(d.at) / 1e3, value: d.low }))).map((d) => `${(d.at - s) / (n - s) * e},${180 - (d.value - p) / (u - p || 1) * 160}`).join(" "), B = [];
    for (let d = 0; d < t.length; d++) {
      const _ = t[d], C = Math.min(n, _.at + 180, t[d + 1]?.at ?? this.now);
      if (C <= s || _.at > n) continue;
      const w = B.at(-1), E = _.shower_status ?? null;
      w && w.shower === _.shower && w.status === E && _.at - w.end <= 300 ? w.end = C : B.push({ at: Math.max(s, _.at), end: C, shower: _.shower, status: E });
    }
    const O = (d) => new Date(d * 1e3).toLocaleString(this.locale, { timeZone: this.timezone, weekday: "short", hour: "2-digit", minute: "2-digit" });
    return a`<svg viewBox=${`-42 0 ${e + 80} 285`} role="img" aria-label=${this.metric} @pointermove=${(d) => {
      const _ = d.currentTarget.getBoundingClientRect(), C = s + (d.clientX - _.left) / _.width * (n - s), w = [...r, ...o].filter((E) => E.value !== null).sort((E, ze) => Math.abs(E.at - C) - Math.abs(ze.at - C))[0];
      this.hover = w ? `${O(w.at)} · ${w.value?.toFixed(1)} ${this.metric === "temperature" ? "°C" : this.metric === "water_flow" ? "L/min" : "%"}` : "";
    }}>
   ${[0, 1, 2, 3, 4].map((d) => $`<line x1="0" x2=${e} y1=${20 + d * 40} y2=${20 + d * 40} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${24 + d * 40}>${(u - (u - p) * d / 4).toFixed(0)}</text>`)}
   ${t.filter((d) => d.at >= s && d.at <= n && (d.shower || d.heating || d.presence === !1)).map((d) => $`<rect class="event" x=${(d.at - s) / (n - s) * e} y="20" width=${Math.max(1, 60 / (n - s) * e)} height="160"><title>${d.shower ? "Shower" : d.heating ? "Heating" : "Away"} · ${O(d.at)}</title></rect>`)}
   ${ne ? $`<polygon class="band" points=${ne}/>` : ""}
   ${f.map((d) => $`<polyline class="target" points=${d}/>`)}${m.map((d) => $`<polyline class="measured" points=${d}/>`)}${v.map((d) => $`<polyline class="predicted" points=${d}/>`)}
   <line class="now" x1=${(this.now - s) / (n - s) * e} x2=${(this.now - s) / (n - s) * e} y1="16" y2="185"/>
   ${(e < 500 ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((d) => $`<text class="axis" x=${d * e / 4} y="207" text-anchor=${d === 0 ? "start" : d === 4 ? "end" : "middle"}>${O(s + (n - s) * d / 4)}</text>`)}
   <text class="axis" x="-38" y="239">${this.locale.startsWith("nl") ? "Douche" : "Shower"}</text>
   ${B.map((d) => $`<rect x=${(d.at - s) / (n - s) * e} y="226" width=${Math.max(1, (d.end - d.at) / (n - s) * e)} height="16" fill=${d.shower === !0 ? "#2082ad" : d.shower === !1 ? "#88918d" : "#ce9e30"} opacity=".55"><title>${this.locale.startsWith("nl") ? "Douche-detectie" : "Shower detection"}: ${d.shower === null ? "?" : d.shower ? "on" : "off"} · ${O(d.at)}</title></rect>`)}
   <text class="axis" x="-38" y="263">${this.locale.startsWith("nl"), "Status"}</text>
   ${B.map((d) => $`<rect x=${(d.at - s) / (n - s) * e} y="250" width=${Math.max(1, (d.end - d.at) / (n - s) * e)} height="16" fill="#2082ad" opacity=${d.status ? ".15" : ".04"}><title>${d.status ?? (this.locale.startsWith("nl") ? "Onbekend" : "Unknown")} · ${O(d.at)}</title></rect>${(d.end - d.at) / (n - s) * e > 85 ? $`<text class="axis" x=${(d.at - s) / (n - s) * e + 3} y="262">${d.status ?? "?"}</text>` : ""}`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
  }
}
customElements.get("thermis-timeline") || customElements.define("thermis-timeline", Cc);
class Ec extends b {
  constructor() {
    super(...arguments), this.entity = "", this.value = null, this.error = "", this.busy = !1, this.nativeAttempted = !1;
  }
  static {
    this.properties = { hass: { attribute: !1 }, entity: {}, value: { state: !0 }, error: { state: !0 }, busy: { state: !0 } };
  }
  static {
    this.styles = A`:host{display:block;margin:16px 0}section{border:1px solid var(--z-border,#ddd);border-radius:16px;padding:20px;max-width:460px;margin:auto}h3{margin:0 0 10px}.temperature{font-size:30px;font-weight:600;margin:12px 0}p{line-height:1.5}label{display:block}input,button{font:inherit;padding:12px;border:1px solid var(--z-border,#ccc);border-radius:8px;background:var(--z-card,#fff);color:var(--z-text,#222);max-width:100%;box-sizing:border-box}input{width:100%;margin:8px 0}button{cursor:pointer;min-height:44px}.error{color:var(--z-bad-text,#a00)}.muted{color:var(--z-muted,#666);font-size:13px}`;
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
    }}><label>${t("manual_temperature")}<input type="number" step=${Number(i?.attributes.target_temp_step ?? 0.5)} min=${Number(i?.attributes.min_temp ?? 5)} max=${Number(i?.attributes.max_temp ?? 35)} .value=${String(s)} ?disabled=${n || this.busy} @input=${(r) => this.value = Number(r.target.value)}></label><button ?disabled=${n || this.busy}>${t("set_existing_thermostat")}</button></form>`}${this.error ? a`<p class="error" role="alert">${this.error}</p>` : c}</section>`;
  }
}
customElements.get("thermis-manual-thermostat") || customElements.define("thermis-manual-thermostat", Ec);
const g = "thermis";
function j(l, e, t) {
  const i = URL.createObjectURL(new Blob([e], { type: t })), n = document.createElement("a");
  n.href = i, n.download = l, n.click(), setTimeout(() => URL.revokeObjectURL(i), 2e3);
}
class jc extends b {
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
    this.styles = [Qe, A`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#bd5620;--tint:#fff2e9}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.source-ok{color:var(--z-good-text);font-weight:600}.source-attention{color:var(--z-bad-text);font-weight:600}.reset-field{min-height:28px;padding:2px 6px;font-size:12px;border:0;text-decoration:underline}.owner-details>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.automatic-advice{border-left:3px solid var(--z-border);padding-left:12px;margin:18px 0}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}a{color:var(--accent)}.source-summary summary{width:auto;height:auto;border-radius:8px;text-align:left;padding:8px;line-height:1.5}.zone-fields small{display:block}select[multiple]{min-height:110px}.field>*{min-width:0;overflow-wrap:anywhere}.advanced-zone{margin-top:16px}.advanced-zone>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.schedule-row{border:1px solid var(--z-border);border-radius:8px;padding:12px;margin:12px 0}.schedule-row .actions label{display:flex;align-items:center;gap:6px}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select,.field>div,.field>ha-selector{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `, Ke];
  }
  render() {
    const e = this.data;
    return a`<header class="app-header"><div class="brand">${Je(g)}<h1>${g.toUpperCase()}</h1></div><nav class="app-tabs" aria-label="Navigation">${["plan", "control", "airco", "savings", "settings", "diagnostics"].map((t) => a`<button class=${this.view === t ? "active" : ""} aria-current=${this.view === t ? "page" : c} @click=${() => this.view = t}>${t === "control" ? this.lang === "nl" ? "Thermostaat" : "Thermostat" : this.tr(t)}</button>`)}</nav><div class="header-tools"><span class="header-status" title=${e?.armed ? this.reason(e.mode) : this.tr("shadow")}>${this.headerStatus(e)}</span><button class="header-refresh" aria-label=${this.tr("refresh")} @click=${() => this.load()}>↻</button><details class="version-details"><summary aria-label=${this.lang === "nl" ? "Versie en updates" : "Version and updates"}>v${e?.version ?? "—"}</summary><div class="version-popover"><strong>${g.toUpperCase()}</strong><p>${this.tr("beta")}</p>${this.versionCheck()}</div></details></div></header><main>
  ${this.error ? a`<p class="error" role="alert">${this.tr("failed")}: ${this.error}</p>` : c}${this.notice ? a`<p class="banner" role="status">${this.notice}</p>` : c}
  ${e ? this.view === "plan" ? this.plan(e) : this.view === "control" ? this.control(e) : this.view === "airco" ? a`<thermis-airco-page .hass=${this.hass} .data=${e.airco} .locale=${this.lang} .timezone=${e.timezone ?? "Europe/Amsterdam"} @airco-action=${(t) => this.mutate(t.detail.action, t.detail.data)}></thermis-airco-page>` : this.view === "savings" ? this.savings(e) : this.view === "settings" ? this.settings() : this.diagnostics(e) : a`<p class="empty">${this.tr("loading")}</p>`}
  <footer>${g.toUpperCase()} · ${this.headerStatus(e)} · ${e?.at ? new Date(e.at).toLocaleString(this.lang) : ""}</footer></main>`;
  }
  headerStatus(e) {
    const t = e?.armed ? e.control === "without_notifications" ? "Auto" : this.lang === "nl" ? "Op toestemming" : "Approval" : "Shadow", i = e?.airco?.control === "without_notifications" ? "Auto" : e?.airco?.control === "with_notifications" ? this.lang === "nl" ? "Op toestemming" : "Approval" : "Shadow";
    return e?.airco?.enabled ? `CV: ${t} · Airco: ${i}` : t === "Shadow" ? "Shadow Mode" : t;
  }
  priceCard(e) {
    const t = this.lang === "nl", i = e.price_info;
    return a`<div class="card metric"><span class="muted">${t ? "Gastarief · all-in" : "Gas tariff · all-in"}</span><div class="value">${this.num(e.price, "€/m³")}</div><small>${t ? "Bron" : "Source"}: ${i?.source && i.source !== "manual" ? this.entityName(i.source) : t ? "Handmatig ingesteld" : "Manually configured"}</small>${e.price === null ? a`<p class="error">${this.reason(i?.reason ?? "tariff_unavailable")}</p>` : i?.valid_to ? a`<p class="muted">${t ? "Geldig tot" : "Valid until"} ${this.clock(i.valid_to)}</p>` : c}</div>`;
  }
  metric(e, t, i = "") {
    return a`<div class="card metric"><span class="muted">${e}</span><div class="value">${typeof t == "boolean" ? this.bool(t) : this.num(t, i)}</div></div>`;
  }
  journalView(e) {
    const t = e.journal;
    if (!t) return c;
    const i = t.today, n = (s, r) => this.lang === "nl" ? s : r;
    return a`<section class="card"><h2>${n("Gasdagboek en overdracht", "Gas journal and migration")}</h2><p class="muted">${n("Gemeten verbruik, conservatieve classificatie en comfort. Vaste referentie- en woningmodellen blijven voorlopig; verschillen zijn geen bewezen besparing. Definitieve historische records blijven ongewijzigd.", "Measured consumption, conservative classification and comfort. Fixed reference and dwelling models remain provisional; differences are not proven savings. Final historical records remain unchanged.")}</p><p>${n("Eigen dagboek", "Owned journal")}: ${this.bool(t.enabled)} · ${n("Export", "Export")}: ${this.bool(t.export_enabled)}${t.external_writers.length ? a` · ${n("Wacht op andere schrijvers", "Waiting for other writers")}: ${t.external_writers.map((s) => this.entityName(s)).join(", ")}` : c}</p>
 ${i ? a`<div class="grid">${this.metric(n("Gas vandaag", "Gas today"), i.verbruik_m3, "m³")}${this.metric(n("Variabele kosten", "Variable cost"), i.kosten_variabel_eur, "€")}${this.metric(n("Verwarming", "Heating"), i.verwarming_m3, "m³")}${this.metric(n("Douche", "Shower"), i.douche_m3, "m³")}${this.metric(n("Overig tapwater", "Other hot water"), i.tapwater_overig_m3, "m³")}${this.metric(n("Onbekend", "Unknown"), i.onbekend_m3, "m³")}</div><div class="zone-fields">${[["comfort_graaduren", "Comforttekort", "Comfort deficit", "K·h"], ["minuten_onder_comfort", "Onder comfort", "Below comfort", "min"], ["warmtevraag_min", "Warmtevraag", "Heat demand", "min"], ["warmtevraag_cycli", "Warmtecycli", "Heat cycles", ""], ["korte_cycli", "Korte cycli", "Short cycles", ""], ["max_cyclus_min", "Langste cyclus", "Longest cycle", "min"], ["retour_gem_verwarming", "Gemiddelde CV-retour", "Mean heating return", "°C"], ["meetdekking", "Meetdekking volledige dag", "Full-day coverage", "%"], ["referentie_m3", "Vorige vaste referentie", "Previous fixed reference", "m³"], ["gesimuleerd_m3", "Vorige woningmodelsimulatie", "Previous dwelling simulation", "m³"]].map(([s, r, o, h]) => a`<div class="stat"><span>${n(r, o)}</span><strong>${this.num(i[s], h)}</strong></div>`)}</div>` : c}
 ${t.annual ? a`<p>${n("Overgenomen jaarteller", "Imported annual counter")} ${t.annual.year}: <strong>${this.num(t.annual.gas, "m³")}</strong> · ${n("Dekking vóór de overdracht is niet opnieuw vastgesteld.", "Coverage before migration has not been re-established.")}</p>` : c}${t.tomorrow ? a`<p>${n("Weersverwachting morgen", "Tomorrow forecast")}: ${this.num(t.tomorrow.mean, "°C")} · ${n("Vaste referentie (voorlopig)", "Fixed reference (provisional)")}: ${this.num(t.tomorrow.reference_m3, "m³")}</p>` : c}<h3>${n("Dag- en maandrecords", "Daily and monthly records")}</h3><div class="table-scroll"><table><thead><tr><th>${n("Periode", "Period")}</th><th>${n("Status", "Status")}</th><th>m³</th><th>€</th><th>${n("Referentie", "Reference")}</th><th>${n("Simulatie", "Simulation")}</th><th>${n("Dekking", "Coverage")}</th><th>Export</th></tr></thead><tbody>${[...t.records, ...t.months].sort((s, r) => String(r.record_id).localeCompare(String(s.record_id))).slice(0, 100).map((s) => {
      const r = String(s.record_id), o = t.delivery[r];
      return a`<tr><td>${String(s.datum ?? s.maand ?? r)}</td><td>${String(s.status ?? "—")}</td><td>${this.num(s.verbruik_m3)}</td><td>${this.num(s.kosten_variabel_eur)}</td><td>${this.num(s.referentie_m3)}</td><td>${this.num(s.gesimuleerd_m3)}</td><td>${this.num(s.meetdekking, "%")}</td><td>${o?.status ?? "—"}${this.hass?.user?.is_admin && ["uncertain", "inflight"].includes(o?.status ?? "") ? a`<button @click=${() => {
        confirm(n("Controleer eerst in Google Sheets dat dit record al is ontvangen. Daarna wordt het lokaal als geëxporteerd gemarkeerd.", "First verify in Google Sheets that this record was received. Then it is marked exported locally.")) && this.mutate("journal_delivery", { record_id: r, choice: "already_exported" });
      }}>${n("Ontvangst bevestigd", "Receipt verified")}</button><button @click=${() => {
        confirm(n("Alleen opnieuw proberen nadat je in Google Sheets hebt vastgesteld dat dit record ontbreekt. Een verkeerde keuze kan een dubbele rij maken.", "Retry only after verifying that this record is missing in Google Sheets. An incorrect choice can create a duplicate row.")) && this.mutate("journal_delivery", { record_id: r, choice: "retry_after_verification" });
      }}>${n("Ontbreekt · opnieuw proberen", "Missing · retry")}</button>` : c}</td></tr>`;
    })}</tbody></table></div>
 ${t.migration_metadata ? a`<details><summary>${n("Overgenomen uitvoeringsstatus", "Imported execution status")}</summary>${Object.entries(t.migration_metadata).map(([s, r]) => a`<p>${this.reason(s)}: ${r ?? "—"}</p>`)}</details>` : c}<h3>${n("Advies en handbediening", "Advice and manual operation")}</h3><div class="zone-fields">${Object.entries(t.counters).map(([s, r]) => a`<div class="stat"><span>${this.reason(s)}</span><strong>${this.num(r)}</strong></div>`)}</div><p>${n("Laatste export", "Last export")}: ${t.last_success ? this.clock(t.last_success) : "—"} · ${n("Laatste fout", "Last error")}: ${t.last_error ?? "—"}</p><p>${n("Validatie", "Validation")}: ${t.validation.status}${t.validation.issues.length ? " · " + t.validation.issues.map((s) => this.reason(s)).join(", ") : ""}</p><div class="actions"><button @click=${() => j("thermis-journal.json", JSON.stringify(t, null, 2), "application/json")}>${n("Dagboek downloaden", "Download journal")}</button><button @click=${async () => {
      try {
        const s = await this.ws("read", { view: "journal_csv" });
        j("thermis-day-month-records.csv", s.csv, "text/csv");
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
    }}><label>${n("Vanaf", "From")}<input type="date" name="day" required></label><button ?disabled=${this.busy}>${n("Ontbrekende dagen aanvullen", "Fill missing days")}</button></form>` : c}</section>`;
  }
  zoneInsights(e) {
    const t = Object.values(e.samples ?? {}).filter((n) => n.sources.length), i = t.length ? Math.min(...t.map((n) => n.confidence ?? 0)) : null;
    return a`
 <div class="row"><span class="pill">${this.tr("source_confidence")}: ${this.num(i === null ? null : i * 100, "%")}</span>${e.manual_hold ? a`<span class="pill">${this.tr("manual_until")}: ${this.clock(e.manual_hold.until * 1e3)}</span>` : c}</div>
 ${e.planning?.advice_estimate ? a`<p class="muted">${this.lang === "nl" ? "Aankomst / opwarmadvies (schatting)" : "Arrival / warm-up advice (estimate)"}: ${this.num(e.planning.advice_estimate.arrival_minutes, "min")} / ${this.num(e.planning.advice_estimate.warming_minutes, "min")} · ${this.num(e.planning.advice_estimate.gas_m3, "m³")} · ${this.num(e.planning.advice_estimate.cost_eur, "€")} · ${this.reason(e.planning.advice_estimate.warming_source)}</p>` : c}
 ${e.planning?.next ? a`<p class="muted">${this.tr("next_target")}: ${this.clock(e.planning.next.at)} · ${this.num(e.planning.next.target, "°C")}${e.planning.lead_minutes !== null && e.planning.lead_minutes !== void 0 ? a` · ${this.tr("preheat_lead")}: ${this.num(e.planning.lead_minutes, "min")}` : c}</p>` : c}
 ${e.environment_model ? a`<p class="muted">${this.tr("response_model")}: ${this.reason(e.environment_model.reason)} · ${e.environment_model.samples ?? 0} ${this.tr("samples")}${e.environment_model.features?.length ? a` · ${e.environment_model.features.map((n) => this.reason(n)).join(", ")}` : c}</p>` : c}
 ${e.drying_model ? a`<p class="muted">${this.tr("drying_model")}: ${this.reason(e.drying_model.model?.reason ?? "learning")} · ${e.drying_model.completed_samples ?? 0} ${this.tr("completed_episodes")}${e.drying_model.learned_minutes !== null && e.drying_model.learned_minutes !== void 0 ? a` · ${this.tr("learned_tail")}: ${this.num(e.drying_model.learned_minutes, "min")}` : c}</p>` : c}
 ${e.forecast_validation ? a`<p class="muted">${this.tr("forecast_validation")}: ${e.forecast_validation.samples} ${this.tr("samples")} · MAE ${this.num(e.forecast_validation.mae, e.forecast_validation.unit)} · ${this.tr("band_coverage")}: ${this.num(e.forecast_validation.band_coverage === null ? null : e.forecast_validation.band_coverage * 100, "%")}</p>` : c}
 ${e.owners ? a`<p class="muted">${this.lang === "nl" ? "Regeling" : "Controller"}: ${e.owners.owners.map((n) => this.entityName(n)).join(", ") || (e.actuator ? this.lang === "nl" ? "Eigenaar nog niet bevestigd" : "Owner not confirmed" : this.lang === "nl" ? "Alleen meten" : "Observation only")}${e.actuator ? a`<br>${this.lang === "nl" ? "Automatische overname" : "Automatic handover"}: ${this.tr(e.owners.reviewed && !e.owners.blocked ? "reviewed" : "not_reviewed")}. ${e.owners.uncertain.length ? this.lang === "nl" ? "Details van onzekere verwijzingen staan in Diagnose." : "Uncertain reference details are in Diagnostics." : ""}` : c}</p>` : c}
 ${e.manual_hold && this.hass?.user?.is_admin ? a`<button ?disabled=${this.busy} @click=${() => this.mutate("resume_zone", { zone: e.id })}>${this.tr("resume_program")}</button>` : c}`;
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
    return a`${this.practiceView(e)}<section class="card"><h2>${this.tr("action_verification")}</h2>${e.action_audit?.length ? a`<div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("desired")}</th><th>${this.tr("actual")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${[...e.action_audit].reverse().map((t) => a`<tr><td>${this.clock(t.sent_at * 1e3)}</td><td>${e.zones.find((i) => i.id === t.zone)?.name ?? t.zone}</td><td>${this.num(t.requested)}</td><td>${this.num(t.actual)}</td><td>${this.reason(t.status)}</td></tr>`)}</tbody></table></div>` : a`<p>${this.tr("no_physical_actions")}</p>`}</section>${e.shower_history?.length ? a`<section class="card"><h2>${this.tr("shower_history")}</h2>${[...e.shower_history].reverse().slice(0, 10).map((t) => a`<p>${e.zones.find((i) => i.id === t.zone)?.name ?? t.zone} · ${this.clock(t.started * 1e3)} · ${this.tr("peak")}: ${this.num(t.peak, "%")} · ${this.tr("drying_time")}: ${this.num(t.dry_minutes, "min")} · ${this.reason(t.origin)} · ${this.reason(t.reason ?? "learning")}</p>`)}</section>` : c}`;
  }
  ownershipDetails(e) {
    return a`<section class="card"><h2>${this.lang === "nl" ? "Regelverantwoordelijkheid · details" : "Controller ownership · details"}</h2><p class="muted">${this.lang === "nl" ? "Onzekere verwijzingen zijn geen bewijs dat een automatisering dit apparaat bedient. Ze blijven wel blokkeren totdat sturing expliciet is beoordeeld." : "Uncertain references are not proof that an automation controls this device. They remain blocking until ownership is explicitly reviewed."}</p>${e.zones.filter((t) => t.actuator && t.owners).map((t) => a`<details class="owner-details"><summary>${t.name} · ${t.owners?.owners.length ?? 0} ${this.lang === "nl" ? "gevonden" : "found"} · ${t.owners?.uncertain.length ?? 0} ${this.lang === "nl" ? "onzeker" : "uncertain"}</summary><p>${t.owners?.owners.map((i) => this.entityName(i)).join(", ") || "—"}</p><p>${t.owners?.uncertain.map((i) => this.entityName(i)).join(", ") || "—"}</p></details>`)}</section>`;
  }
  maintenanceView(e) {
    return a`<section class="card"><h2>${this.tr("maintenance")}</h2>${e.maintenance?.length ? e.maintenance.map((t) => a`<p class="banner">${this.reason(t.code)} · ${t.entity ? this.entityName(t.entity) : e.zones.find((i) => i.id === t.zone)?.name ?? ""}${t.minutes !== void 0 ? a` · ${this.num(t.minutes, "min")}` : c}</p>`) : a`<p class="good">${this.tr("no_maintenance")}</p>`}</section>`;
  }
  referenceView(e) {
    const t = e.reference;
    return a`<section class="card"><h2>${this.tr("reference_comparison")}</h2><p>${this.tr("reference_help")}</p><p>${this.reason(t?.reason ?? "learning")} · ${t?.qualified_days ?? 0}/${t?.required_days ?? 15} ${this.tr("qualified_days")}</p>${t?.comparison ? a`<div class="grid">${this.metric(this.tr("observed"), t.comparison.observed, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference"), t.comparison.reference, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference_difference"), t.comparison.difference, t.comparison.unit ?? "m³")}</div><p class="muted">${t.comparison.day} · ${this.tr("reference_before")}: ${t.comparison.reference_before} · ${this.tr("reference_band")}: ${this.num(t.comparison.low)}–${this.num(t.comparison.high, t.comparison.unit ?? "m³")}</p>` : c}${t?.backtest ? a`<p class="muted">${this.tr("walk_forward")}: ${t.backtest.days} ${this.tr("days")} · MAE ${this.num(t.backtest.mae, "m³")}</p>` : c}
 ${e.daily_coverage?.length ? a`<h3>${this.tr("data_coverage")}</h3><div class="table-scroll"><table><thead><tr><th>${this.tr("day")}</th><th>${this.tr("meter_coverage")}</th><th>${this.tr("weather_coverage")}</th><th>${this.tr("context_coverage")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${e.daily_coverage.map((i) => a`<tr><td>${i.day}</td><td>${this.num(i.meter_coverage * 100, "%")}</td><td>${this.num(i.weather_coverage * 100, "%")}</td><td>${this.num(i.context_coverage * 100, "%")}</td><td>${this.tr(i.complete ? "complete" : "partial")}</td></tr>`)}</tbody></table></div>` : c}
 ${e.stage_models && Object.keys(e.stage_models).length ? a`<h3>${this.tr("stage_power")}</h3>${Object.entries(e.stage_models).map(([i, n]) => a`<p>${i}% · ${this.num(n.watts, "W")} · ${this.num(n.covered_minutes, "min")} · ${this.tr(n.ready ? "ready" : "not_ready")}</p>`)}` : c}</section>`;
  }
  advancedZone(e, t) {
    const i = e.schedule ?? [];
    return a`<details class="advanced-zone"><summary>${this.tr("planning_and_ownership")}</summary><div class="zone-fields">
 <label>${this.tr("zone_calendar")}${this.entityPicker(e.calendar, ["calendar"], (n) => this.updateZone(t, "calendar", n))}</label>
 <label>${this.tr("calendar_policy")}<select @change=${(n) => this.updateZone(t, "calendar_policy", n.target.value)}>${["observe", "away", "comfort"].map((n) => a`<option value=${n} .selected=${(e.calendar_policy ?? "observe") === n}>${this.reason(n)}</option>`)}</select></label>
 <label>${this.tr("planned_return")}<input type="datetime-local" .value=${ve(String(e.planned_return ?? ""), this.settingsView?.timezone ?? "UTC")} @change=${(n) => this.updateZone(t, "planned_return", n.target.value)}></label>
 <label>${this.tr("return_target")}<input type="number" min="5" max=${32} step="0.5" .value=${String(e.return_target ?? 20)} @change=${(n) => this.updateZone(t, "return_target", Number(n.target.value))}></label>
 ${e.actuator ? a`<label>${this.tr("external_controller")}<select @change=${(n) => this.updateZone(t, "external_controller", n.target.value)}>${["unknown", "none", "node_red", "other"].map((n) => a`<option value=${n} .selected=${(e.external_controller ?? "unknown") === n}>${this.reason(n)}</option>`)}</select></label><label><input type="checkbox" .checked=${e.ownership_reviewed === !0} @change=${(n) => this.updateZone(t, "ownership_reviewed", n.target.checked)}> ${this.tr("ownership_reviewed")}</label>` : c}
 </div><p class="muted">${this.tr("calendar_help")} ${this.tr("ownership_help")}</p><h3>${this.tr("weekly_schedule")}</h3>
 ${i.map((n, s) => a`<div class="schedule-row"><div class="actions">${["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map((r, o) => a`<label><input type="checkbox" .checked=${n.days.includes(o)} @change=${(h) => this.updateZone(t, "schedule", i.map((p, u) => u === s ? { ...p, days: h.target.checked ? [...p.days, o].sort() : p.days.filter((m) => m !== o) } : p))}>${this.tr(r)}</label>`)}</div><div class="zone-fields"><label>${this.tr("from")}<input type="time" .value=${n.start} @change=${(r) => this.updateSchedule(t, s, "start", r.target.value)}></label><label>${this.tr("until")}<input type="time" .value=${n.end} @change=${(r) => this.updateSchedule(t, s, "end", r.target.value)}></label><label>${this.tr("desired")}<input type="number" min="5" max=${32} step="0.5" .value=${String(n.target)} @change=${(r) => this.updateSchedule(t, s, "target", Number(r.target.value))}></label></div><button @click=${() => this.updateZone(t, "schedule", i.filter((r, o) => o !== s))}>${this.tr("remove")}</button></div>`)}
 <button @click=${() => this.updateZone(t, "schedule", [...i, { days: [0, 1, 2, 3, 4], start: "06:30", end: "21:00", target: 20 }])}>${this.tr("add_schedule")}</button><div class="zone-fields"><label><input type="checkbox" .checked=${!!e.hvac_program_enabled} @change=${(n) => this.updateZone(t, "hvac_program_enabled", n.target.checked)}>${this.lang === "nl" ? "Oud aan/uit-programma gebruiken (optioneel)" : "Use previous on/off programme (optional)"}</label><label>${this.lang === "nl" ? "Verwarmen vanaf" : "Heat from"}<input type="time" .value=${String(e.hvac_on_time ?? "06:30")} @change=${(n) => this.updateZone(t, "hvac_on_time", n.target.value)}></label><label>${this.lang === "nl" ? "Uit vanaf" : "Off from"}<input type="time" .value=${String(e.hvac_off_time ?? "21:00")} @change=${(n) => this.updateZone(t, "hvac_off_time", n.target.value)}></label><label>${this.lang === "nl" ? "Programmatemperatuur" : "Programme temperature"}<input type="number" min="5" max="32" step="0.5" .value=${String(e.hvac_program_temperature ?? 19)} @change=${(n) => this.updateZone(t, "hvac_program_temperature", Number(n.target.value))}></label></div><p class="muted">${this.lang === "nl" ? "Dit programma was gekoppeld aan de oude thermostaat. Overname blijft uitgeschakeld tot je het bewust kiest; automatische bevoegdheid blijft afzonderlijk nodig." : "This programme belonged to the previous thermostat. It stays disabled until explicitly selected; automatic authority is still separately required."}</p></details>`;
  }
  updateSchedule(e, t, i, n) {
    const s = this.zones()[e].schedule ?? [];
    this.updateZone(e, "schedule", s.map((r, o) => o === t ? { ...r, [i]: n } : r));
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
    return e ? a`<section class="card"><h2>${this.tr("settings_impact")}</h2><p>${e.effects.map((t) => this.reason(t)).join(" · ")}</p>${e.changes.map((t) => a`<p><b>${this.settingsView?.fields.find((i) => i.key === t.key)?.label[this.lang] ?? t.key}</b>: ${this.settingValue(t.before)} → ${this.settingValue(t.after)}</p>`)}${e.changes.length ? c : a`<p>${this.tr("no_changes")}</p>`}</section>` : c;
  }
  visibleZones(e) {
    return e.zones.filter((t) => !this.floorFilter || t.floor === this.floorFilter);
  }
  floorChoice() {
    return a`<label class="search">${this.tr("display_floor")}<select .value=${this.floorFilter} @change=${(e) => this.floorFilter = e.target.value}>${["", "begane_grond", "eerste_verdieping", "zolder"].map((e) => a`<option value=${e} .selected=${this.floorFilter === e}>${this.tr(e || "all_floors")}</option>`)}</select></label>`;
  }
  plan(e) {
    return a`${this.presenceInfo(e)}${this.floorChoice()}${this.overview(e)}<div class="grid">${this.metric(this.tr("outside"), e.outside, "°C")}${this.priceCard(e)}${this.metric(this.tr("presence"), e.presence)}${this.metric(this.tr("shower"), e.shower)}${e.electricity_source === "zephyr" ? this.metric(this.tr("electricity_zephyr"), e.electricity_price, "€/kWh") : c}</div>
  <div class="row"><h2>${this.tr("table")}</h2><div class="actions">${[24, 48, 72].map((t) => a`<button class=${t === this.hours ? "primary" : ""} @click=${() => this.hours = t}>${t} h</button>`)}</div></div>
  ${e.zones.length ? this.visibleZones(e).map((t) => a`<article class="card plan-zone" data-state=${t.control_enabled === !1 ? "ignored" : t.decision.desired !== null && t.decision.actual !== null && t.decision.desired > t.decision.actual ? "active" : "hold"}><div class="row"><div><h2>${t.name || t.id}</h2>${t.floor ? a`<span class="muted">${this.tr(t.floor)}</span>` : c}<div class="muted">${this.num(t.temperature, "°C")} · ${this.num(t.humidity, "%")} · ${this.num(t.co2, "ppm")}</div></div><span class="pill">${this.reason(t.decision.reason)}</span></div>
   <thermis-timeline .timezone=${e.timezone ?? "UTC"} .history=${e.history} .forecast=${t.forecast} .zone=${t.id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"temperature"} .locale=${this.lang}></thermis-timeline>
   <div class="legend"><span><i class="line"></i>${this.tr("observed")}</span><span><i class="line dash"></i>${this.tr("predicted")}</span><span>${this.tr("desired")}: ${this.num(t.decision.desired, "°C")}</span></div>
   <p class="muted">${t.forecast.length ? this.tr("forecast_disclaimer") : this.tr("forecast_missing")}</p>${this.zoneInsights(t)}</article>`) : a`<p class="card empty">${this.tr("empty")}</p>`}
   ${e.tariffs.map((t) => a`<p class="muted">${this.tr("tariff_period")}: ${new Date(t.start).toLocaleString(this.lang)} → ${new Date(t.end).toLocaleString(this.lang)}</p>`)}`;
  }
  control(e) {
    return a`${this.authority(e)}${this.floorChoice()}<p class="banner">${e.armed ? this.tr("active_control_notice") : this.tr("mode_notice")} ${this.tr("manual")}</p>${this.visibleZones(e).map((t) => a`<section class="card"><div class="row"><h2>${t.name || t.id}</h2>${t.floor ? a`<span class="muted">${this.tr(t.floor)}</span>` : c}<span class="pill">${this.reason(t.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr("actual"), t.decision.actual, "°C")}${this.metric(this.tr("desired"), t.decision.desired, "°C")}</div>${t.control_enabled !== !1 && t.actuator?.startsWith("climate.") ? a`<thermis-manual-thermostat .hass=${this.hass} .entity=${t.actuator}></thermis-manual-thermostat>` : c}<div class="automatic-advice"><h3>${this.lang === "nl" ? "Automatisch advies" : "Automatic advice"}</h3><p>${this.reason(t.decision.reason)}</p></div>${this.sourceSummary(t)}${this.zoneInsights(t)}${this.hass?.user?.is_admin ? a`<button ?disabled=${this.busy} @click=${() => this.mutate("test_proposal", { zone: t.id })}>${this.tr("test_notification")}</button>` : c}
  <div class="stat"><span>${this.tr("humidity")}</span><span>${this.num(t.humidity, "%")} · ${this.num(t.absolute_humidity, "g/m³")}</span></div><div class="stat"><span>${this.tr("co2")} / ${this.tr("voc")}</span><span>${this.num(t.co2, "ppm")} / ${this.num(t.voc, "µg/m³")}</span></div>
  ${t.heat_loss_w_estimated !== null && t.heat_loss_w_estimated !== void 0 ? a`<div class="stat"><span>${this.tr("heat_loss")}</span><span>${this.num(t.heat_loss_w_estimated, "W")}</span></div>` : c}
  ${t.rates ? Object.entries(t.rates).map(([i, n]) => a`<p class="muted">${this.tr("model")} · ${i}: ${this.num(n.value, "°C/h")} · ${n.samples} ${this.tr("samples")} · ${this.tr(n.ready ? "ready" : "not_ready")}</p>`) : c}
  ${this.hass?.user?.is_admin ? a`<form class="control-row" @submit=${(i) => {
      i.preventDefault();
      const n = new FormData(i.target);
      this.mutate("override", { zone: t.id, value: Number(n.get("value")), minutes: Number(n.get("minutes")) });
    }}><label>${this.tr("override")}<input name="value" type="number" step="0.5" min=${5} max=${32} .value=${String(t.decision.desired ?? 20)} required></label><label>${this.tr("minutes")}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr("apply")}</button><button type="button" @click=${() => this.mutate("clear_override", { zone: t.id })}>${this.tr("clear")}</button></form>` : c}</section>`)}${this.auditView(e)}`;
  }
  presenceInfo(e) {
    const t = e.presence_status;
    if (!t) return c;
    const i = this.lang === "nl";
    return a`<p class="muted presence-evidence">${i ? "Persoon thuis" : "Person home"}: <strong>${this.bool(t.person_home)}</strong> · ${i ? "Woning bezet" : "House occupied"}: ${this.bool(t.occupied)}${t.motion_recent ? a` · ${i ? "Recente binnenbeweging" : "Recent indoor motion"}` : c}${t.motion_details?.length ? a`<details class="owner-details"><summary>${i ? "Bewegingsbronnen" : "Motion sources"} · ${t.motion_details.filter((n) => n.available).length}/${t.motion_details.length}</summary>${t.motion_details.map((n) => a`<p>${n.name}: ${n.state} ${n.recent ? "✓" : ""}</p>`)}</details>` : c}${t.office_expected_away ? a` · ${i ? "Kantoor verwacht (geen bewijs van afwezigheid)" : "Office expected (not proof of absence)"}` : c}</p>`;
  }
  decisionLogView(e) {
    const t = e.decision_log;
    if (!t) return c;
    const i = this.lang === "nl";
    return a`<section class="card"><h2>${i ? "Beslislog en spreadsheet" : "Decision log and spreadsheet"}</h2><p>${t.enabled ? i ? "Adviezen en onderbouwing worden vastgelegd, ook in Shadow Mode." : "Advice and evidence are recorded, including in Shadow Mode." : i ? "Schakel de beslislog in via Instellingen om adviezen naar je spreadsheet te schrijven." : "Enable decision logging in Settings to write advice to your spreadsheet."}</p><p>${i ? "Bevestigd in spreadsheet" : "Confirmed in spreadsheet"}: ${t.sent} · ${i ? "Wachtrij" : "Queue"}: ${t.pending} · ${i ? "Ontvangst onzeker" : "Receipt uncertain"}: ${t.uncertain}</p>${t.last_success ? a`<p class="muted">${i ? "Laatst bevestigd" : "Last confirmed"}: ${this.clock(t.last_success)}</p>` : c}${t.last_error || t.overflow ? a`<p class="error">${t.last_error ?? ""} ${t.overflow ? `${i ? "Logregels niet opgenomen wegens volle wachtrij" : "Rows not recorded due to full queue"}: ${t.overflow}` : ""}</p>` : c}<p class="muted">${i ? "Het regeladvies, effectieve voorstel, werkelijke stand en blokkades staan apart. Het effect van een niet-uitgevoerde opdracht is niet gemeten. Bij onzekere ontvangst wordt niet blind opnieuw geschreven." : "Policy advice, effective proposal, actual operation and blockers are separate. The effect of an unexecuted command is not measured. Uncertain delivery is not blindly retried."}</p><div class="actions">${t.spreadsheet_url?.startsWith("https://docs.google.com/spreadsheets/d/") ? a`<a href=${t.spreadsheet_url} target="_blank" rel="noopener">${i ? "Open beslislog" : "Open decision log"}</a>` : c}${this.hass?.user?.is_admin ? a`<button @click=${async () => {
      try {
        const n = await this.ws("read", { view: "decision_log" });
        j(g + "-decision-evidence.json", JSON.stringify(n, null, 2), "application/json");
      } catch (n) {
        this.error = String(n);
      }
    }}>${i ? "Loggegevens downloaden" : "Download evidence"}</button>` : c}</div></section>`;
  }
  savings(e) {
    return a`${this.decisionLogView(e)}${this.journalView(e)}<div class="grid">${this.metric(this.tr("consumption"), e.totals.amount_observed_today, "m³")}${this.metric(this.tr("cost"), e.totals.cost_observed_today, "€")}</div>${this.referenceView(e)}<section class="card"><p>${this.tr("coverage")}</p><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "csv" });
        j(g + "-intervals.csv", t.csv, "text/csv");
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
    const t = this.draft[e.key], i = e.label[this.lang], n = e.kind === "airco_units" ? a`<thermis-airco-editor .hass=${this.hass} .locale=${this.lang} .zones=${this.zones()} .value=${t ?? []} @value-changed=${(o) => this.change(e.key, o.detail.value)}></thermis-airco-editor>` : e.kind === "choices" || e.kind === "zone_choices" ? a`<div class="weekday-choices">${(e.kind === "zone_choices" ? this.zones().map((o) => String(o.id)) : e.options ?? []).map((o) => a`<label><input type="checkbox" .checked=${(t ?? []).includes(o)} @change=${(h) => this.change(e.key, h.target.checked ? [...t ?? [], o] : (t ?? []).filter((p) => p !== o))}>${e.kind === "zone_choices" ? this.zones().find((h) => h.id === o)?.name ?? o : this.tr(o)}</label>`)}</div>` : e.kind === "sheet_entry" ? a`<ha-selector aria-label=${i} .hass=${this.hass} .selector=${{ config_entry: { integration: "google_sheets" } }} .value=${String(t ?? "")} @value-changed=${(o) => this.change(e.key, o.detail.value ?? "")}></ha-selector>` : e.kind === "weekdays" ? a`<div class="weekday-choices">${(e.options ?? []).map((o) => a`<label><input type="checkbox" .checked=${(t ?? []).includes(o)} @change=${(h) => this.change(e.key, h.target.checked ? [...t ?? [], o] : (t ?? []).filter((p) => p !== o))}>${this.tr(o)}</label>`)}</div>` : e.kind === "integration" ? a`<ha-selector .hass=${this.hass} .selector=${{ config_entry: { integration: "google_sheets" } }} .value=${t ?? ""} @value-changed=${(o) => this.change(e.key, o.detail.value ?? "")}></ha-selector>` : e.kind === "entities" ? this.entityPicker(t, e.domains ?? [], (o) => this.change(e.key, o), !0) : e.kind === "entity" ? this.entityPicker(t, e.domains ?? [], (o) => this.change(e.key, o)) : e.key === "notification_service" || e.key === "airco_notification_service" ? a`<select aria-label=${i} .value=${String(t ?? "")} @change=${(o) => this.change(e.key, o.target.value)}><option value="" .selected=${!t}>${this.tr("panel_only")}</option>${this.settingsView?.notification_services?.map((o) => a`<option value=${o} .selected=${t === o}>${o.replace("notify.mobile_app_", "")}</option>`)}</select>` : e.kind === "boolean" ? a`<input type="checkbox" aria-label=${i} .checked=${!!t} @change=${(o) => this.change(e.key, o.target.checked)}>` : e.kind === "select" ? a`<select aria-label=${i} .value=${String(t ?? "")} @change=${(o) => this.change(e.key, o.target.value)}>${e.options?.map((o) => a`<option value=${o} .selected=${t === o}>${this.reason(o)}</option>`)}</select>` : a`<div><input aria-label=${i} type=${e.kind === "time" ? "time" : e.kind === "datetime" ? "datetime-local" : e.kind === "number" ? "number" : "text"} step=${e.kind === "number" ? "any" : c} min=${e.minimum ?? c} max=${e.maximum ?? c} .value=${e.kind === "datetime" ? ve(String(t ?? ""), this.settingsView?.timezone ?? this.data?.timezone ?? "UTC") : String(t ?? "")} @change=${(o) => {
      const h = o.target.value;
      this.change(e.key, e.kind === "number" ? Ac(h, this.lang) : h);
    }}>${e.kind === "datetime" ? a`<small class="muted">${this.settingsView?.timezone ?? this.data?.timezone ?? "UTC"} · ${this.tr("date_example")}</small>` : c}</div>`, s = JSON.stringify(t) !== JSON.stringify(e.default), r = typeof e.default == "boolean" ? this.lang === "nl" ? e.default ? "aan" : "uit" : e.default ? "on" : "off" : Array.isArray(e.default) ? e.default.length ? JSON.stringify(e.default) : "—" : String(e.default ?? "—");
    return a`<div class=${e.kind === "airco_units" ? "field airco-units-field" : "field"}><div class="field-copy"><div class="field-title"><label>${i}</label><details class="field-info"><summary aria-label=${this.tr("help")}>i</summary><p>${e.help[this.lang]}<br><br>${this.tr("recommended")}: ${r} ${e.unit ?? ""}${e.minimum !== void 0 ? a`<br>${this.tr("allowed")}: ${e.minimum}–${e.maximum} ${e.unit ?? ""}` : c}</p></details></div><p class="field-help">${e.help[this.lang]}</p><small class="field-default">${s ? this.lang === "nl" ? "Eigen waarde" : "Own value" : this.lang === "nl" ? "Standaardwaarde" : "Default value"}${s ? a` · <button type="button" class="reset-field" @click=${() => this.change(e.key, structuredClone(e.default))}>${this.lang === "nl" ? "terug naar de standaard" : "back to default"} (${r})</button>` : c}</small></div><div class="field-control"><div>${n}</div>${e.unit ? a`<span class="field-unit">${e.unit}</span>` : c}</div></div>`;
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
  ${c}
  ${c}
  </div><details><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("source_age_help")}</p><div class="zone-fields">${[...new Set(["temperature", "humidity", "co2", "voc"].flatMap((i) => e[i + "_sources"] ?? (e[i] ? [e[i]] : [])))].map((i) => a`<label>${this.entityName(i)}<small class="muted">${i}</small><input type="number" min="60" max="86400" .value=${String(e.source_max_age?.[i] ?? this.draft.stale_seconds ?? 900)} @change=${(n) => this.updateZone(t, "source_max_age", { ...e.source_max_age ?? {}, [i]: Number(n.target.value) })}></label>`)}</div></details>${this.advancedZone(e, t)}</div>`;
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
    const t = ["general", "airco", "exclusions", "presence", "sources", "tariffs", "comfort", "ventilation", "shower", "vacation", "zones", "drying", "air_quality", "model", "journal", "decision_log", "previous_model", "arrival", "physics", "airflow", "safety", "advanced"], i = [...new Set(e.fields.filter((r) => r.kind !== "zones").map((r) => this.settingGroup(r))), "zones"].sort((r, o) => (t.includes(r) ? t.indexOf(r) : 99) - (t.includes(o) ? t.indexOf(o) : 99)), n = i.includes(this.settingsSection) ? this.settingsSection : i[0], s = !!this.query.trim();
    return a`<div class="settings-top"><div><h2>${this.tr("settings")}</h2><p class="muted">${this.lang === "nl" ? "Wijzigingen worden bewaard met Instellingen opslaan." : "Changes persist when you Save settings."}</p></div><input class="search" type="search" aria-label=${this.tr("search")} placeholder=${this.tr("search")} .value=${this.query} @input=${(r) => this.query = r.target.value}></div><div class="settings-layout"><nav class="settings-nav" aria-label=${this.lang === "nl" ? "Instellingencategorieën" : "Settings categories"}>${i.map((r) => a`<button class=${!s && n === r ? "active" : ""} aria-current=${!s && n === r ? "page" : c} @click=${() => {
      this.settingsSection = r, this.query = "", this.wizardStep = -1;
    }}><strong>${this.groupLabel(r)}</strong><small>${this.groupDescription(r)}</small></button>`)}</nav><div class="settings-content"><div class="settings-tools">${this.wizardStep >= 0 ? this.wizard() : a`<button @click=${() => this.startWizard()}>${this.tr("setup_wizard")}</button>`}</div>${this.impactView()}
  ${(this.wizardStep < 0 || this.wizardStep === 0 ? i : []).filter((r) => r !== "zones" && (s || r === n)).map((r) => {
      const o = e.fields.filter((h) => h.kind !== "zones" && this.settingGroup(h) === r && (!s || (h.label[this.lang] + " " + h.help[this.lang]).toLowerCase().includes(this.query.toLowerCase())));
      return o.length ? a`<section class="card"><h2>${this.groupLabel(r)}</h2>${o.map((h) => this.field(h))}</section>` : c;
    })}
  ${this.wizardStep < 0 && (n === "zones" || s) || [1, 2].includes(this.wizardStep) ? a`<section class="card"><h2>${this.tr("zone")}</h2>${this.zones().map((r, o) => this.zoneEditor(r, o))}<button @click=${() => this.change("zones", [...this.zones(), { id: "zone_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12), name: this.tr("default_name") }])}>+ ${this.tr("add")}</button></section>` : c}
  <div class="settings-actions"><button @click=${() => this.previewSettings()}>${this.tr("preview_changes")}</button><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("settings", this.draft)}>${this.tr("save")}</button><button @click=${() => j(g + "-config.json", JSON.stringify({ domain: g, version: 1, settings: this.draft }, null, 2), "application/json")}>${this.tr("export")}</button><label><button @click=${() => this.renderRoot.querySelector("#import")?.click()}>${this.tr("import_config")}</button><input id="import" type="file" accept="application/json" hidden @change=${async (r) => {
      try {
        const o = r.target.files?.[0];
        if (!o) return;
        if (o.size > 5e5) throw Error("Configuration too large");
        await this.mutate("import", JSON.parse(await o.text()));
      } catch (o) {
        this.error = String(o);
      }
    }}></label><button @click=${() => {
      confirm(this.tr("confirm_reset")) && this.mutate("reset");
    }}>${this.tr("reset")}</button></div></div></div>`;
  }
  diagnostics(e) {
    return a`<thermis-context-sources .hass=${this.hass} .entities=${e.context_sources ?? []} .cvEntities=${e.cv_comparison_sources ?? []}></thermis-context-sources>${this.maintenanceView(e)}${this.ownershipDetails(e)}${this.practiceView(e)}<section class="card"><h2>${this.tr("diagnostics")}</h2><div class="stat"><span>${this.tr("mode")}</span><strong>${this.reason(e.mode)}</strong></div><div class="stat"><span>${this.tr("armed")}</span><strong>${this.tr("authority_" + (e.control ?? "shadow"))}</strong></div><button @click=${async () => {
      try {
        const t = await this.ws("read", { view: "diagnostics" });
        j(g + "-diagnostics.json", JSON.stringify(t, null, 2), "application/json");
      } catch (t) {
        this.error = String(t);
      }
    }}>${this.tr("diagnostic_export")}</button></section>
  <section class="card"><h2>${this.tr("issues")}</h2>${e.issues.length ? e.issues.map((t) => a`<p class="banner">${this.tr(t.role ?? "source")} · ${t.entity ? this.entityName(t.entity) : t.zone ?? ""}<br><span class="muted">${this.reason(t.code)}${t.age_seconds !== void 0 ? a` · ${this.tr("sample_age")}: ${this.num(t.age_seconds / 60, "min")} / ${this.num((t.maximum_age_seconds ?? 0) / 60, "min")}` : c}${t.required_sources !== void 0 ? a` · ${t.valid_sources}/${t.required_sources}` : c}</span></p>`) : a`<p class="good">${this.tr("no_issues")}</p>`}</section><section class="card"><h2>${this.tr("events")}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("reason")}</th></tr></thead><tbody>${[...e.events].reverse().map((t) => a`<tr><td>${new Date(t.at).toLocaleString(this.lang)}</td><td>${t.zone ?? "—"}</td><td>${t.code} · ${this.reason(t.reason ?? null)}</td></tr>`)}</tbody></table>${e.events.length ? c : a`<p class="muted">${this.tr("no_events")}</p>`}</div></section>`;
  }
}
function Mc() {
  const l = g + "-fonts";
  if (document.getElementById(l)) return;
  const e = document.createElement("style");
  e.id = l, e.textContent = [["Inter", 400, "inter-latin-400-normal.woff2"], ["Inter", 600, "inter-latin-600-normal.woff2"], ["Inter", 700, "inter-latin-700-normal.woff2"], ["Space Grotesk", 700, "space-grotesk-latin-700-normal.woff2"]].map(([t, i, n]) => `@font-face{font-family:'${t}';font-weight:${i};font-display:swap;src:url('/${g}_static/fonts/${n}') format('woff2')}`).join(""), document.head.append(e);
}
Mc();
customElements.get(g + "-panel") || customElements.define(g + "-panel", jc);
class Nc extends b {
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
    return a`<ha-card header=${g.toUpperCase()}><div style="padding:16px"><p>${V(R(this.hass?.language), this.data?.armed ? "reasons." + this.data.mode : "shadow")}</p>${this.error ? a`<p>${this.error}</p>` : c}${e.map((t) => a`<p><b>${t.name || t.id}</b> · ${t.temperature ?? "—"} °C · ${t.humidity ?? "—"} %<br>${V(R(this.hass?.language), "desired")}: ${t.decision.desired ?? "—"} · ${V(R(this.hass?.language), "reasons." + t.decision.reason)}</p>`)}</div></ha-card>`;
  }
}
customElements.get(g + "-card") || customElements.define(g + "-card", Nc);
const G = window;
G.customCards = G.customCards ?? [];
G.customCards.some((l) => l.type === g + "-card") || G.customCards.push({ type: g + "-card", name: g.toUpperCase(), description: "Qualified observations and shadow proposals" });
export {
  jc as Panel
};
