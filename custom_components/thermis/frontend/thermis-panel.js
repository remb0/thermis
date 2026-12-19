// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, _ = g ? g.emptyScript : "", v = h.reactiveElementPolyfillSupport, y = (e, t) => e, b = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, x = (e, t) => !l(e, t), S = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	useDefault: !1,
	hasChanged: x
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var C = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = S) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? S;
	}
	static _$Ei() {
		if (this.hasOwnProperty(y("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(y("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(y("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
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
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? b : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? b : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? x)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[y("elementProperties")] = /* @__PURE__ */ new Map(), C[y("finalized")] = /* @__PURE__ */ new Map(), v?.({ ReactiveElement: C }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var w = globalThis, T = (e) => e, E = w.trustedTypes, ee = E ? E.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, D = "$lit$", O = `lit$${Math.random().toFixed(9).slice(2)}$`, k = "?" + O, A = `<${k}>`, j = document, M = () => j.createComment(""), N = (e) => e === null || typeof e != "object" && typeof e != "function", P = Array.isArray, te = (e) => P(e) || typeof e?.[Symbol.iterator] == "function", F = "[ 	\n\f\r]", I = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ne = /-->/g, re = />/g, L = RegExp(`>|${F}(?:([^\\s"'>=/]+)(${F}*=${F}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), ie = /'/g, ae = /"/g, oe = /^(?:script|style|textarea|title)$/i, se = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), R = se(1), z = se(2), B = Symbol.for("lit-noChange"), V = Symbol.for("lit-nothing"), ce = /* @__PURE__ */ new WeakMap(), H = j.createTreeWalker(j, 129);
function le(e, t) {
	if (!P(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ee === void 0 ? t : ee.createHTML(t);
}
var ue = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = I;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === I ? c[1] === "!--" ? o = ne : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = L) : (oe.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = L) : o = re : o === L ? c[0] === ">" ? (o = i ?? I, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? L : c[3] === "\"" ? ae : ie) : o === ae || o === ie ? o = L : o === ne || o === re ? o = I : (o = L, i = void 0);
		let d = o === L && e[t + 1].startsWith("/>") ? " " : "";
		a += o === I ? n + A : l >= 0 ? (r.push(s), n.slice(0, l) + D + n.slice(l) + O + d) : n + O + (l === -2 ? t : d);
	}
	return [le(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, U = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ue(t, n);
		if (this.el = e.createElement(l, r), H.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = H.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(D)) {
					let t = u[o++], n = i.getAttribute(e).split(O), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? fe : r[1] === "?" ? pe : r[1] === "@" ? me : K
					}), i.removeAttribute(e);
				} else e.startsWith(O) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (oe.test(i.tagName)) {
					let e = i.textContent.split(O), t = e.length - 1;
					if (t > 0) {
						i.textContent = E ? E.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], M()), H.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], M());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === k) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(O, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += O.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = j.createElement("template");
		return n.innerHTML = e, n;
	}
};
function W(e, t, n = e, r) {
	if (t === B) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = N(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = W(e, i._$AS(e, t.values), i, r)), t;
}
var de = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? j).importNode(t, !0);
		H.currentNode = r;
		let i = H.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new G(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new he(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = H.nextNode(), a++);
		}
		return H.currentNode = j, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, G = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = V, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = W(this, e, t), N(e) ? e === V || e == null || e === "" ? (this._$AH !== V && this._$AR(), this._$AH = V) : e !== this._$AH && e !== B && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? te(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== V && N(this._$AH) ? this._$AA.nextSibling.data = e : this.T(j.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = U.createElement(le(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new de(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = ce.get(e.strings);
		return t === void 0 && ce.set(e.strings, t = new U(e)), t;
	}
	k(t) {
		P(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(M()), this.O(M()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = T(e).nextSibling;
			T(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, K = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = V, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = V;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = W(this, e, t, 0), a = !N(e) || e !== this._$AH && e !== B, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = W(this, r[n + o], t, o), s === B && (s = this._$AH[o]), a ||= !N(s) || s !== this._$AH[o], s === V ? e = V : e !== V && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === V ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, fe = class extends K {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === V ? void 0 : e;
	}
}, pe = class extends K {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== V);
	}
}, me = class extends K {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = W(this, e, t, 0) ?? V) === B) return;
		let n = this._$AH, r = e === V && n !== V || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== V && (n === V || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, he = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		W(this, e);
	}
};
(0, w.litHtmlPolyfillSupport)?.(U, G), (w.litHtmlVersions ??= []).push("3.3.3");
var ge = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new G(t.insertBefore(M(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, _e = globalThis, q = class extends C {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ge(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return B;
	}
};
q._$litElement$ = !0, q.finalized = !0, _e.litElementHydrateSupport?.({ LitElement: q }), (0, _e.litElementPolyfillSupport)?.({ LitElement: q }), (_e.litElementVersions ??= []).push("4.2.2");
// src/airco.ts
var ve = o`:host{display:block;color:var(--z-text);font:inherit}*{box-sizing:border-box}.card{border:1px solid var(--z-border);border-radius:20px;background:var(--z-card);padding:24px;margin:0 0 20px;min-width:0}h2{font-size:22px;margin:0 0 12px}h3{margin:0 0 12px}.muted,small{color:var(--z-muted);line-height:1.6}p{line-height:1.6}.row{display:flex;gap:12px;flex-wrap:wrap;align-items:end}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:16px}.metric{border:1px solid var(--z-border);border-radius:12px;padding:14px}.metric strong{display:block;font-size:25px;margin-top:8px}label{display:block;font-size:14px}input,select,button{font:inherit;color:var(--z-text);background:var(--z-bg);border:1px solid var(--z-border);border-radius:9px;padding:10px;min-height:44px;max-width:100%}button{cursor:pointer}button.primary{background:var(--z-text);color:var(--z-on-text)}input[type=checkbox]{min-height:18px;width:18px;accent-color:var(--z-charge)}button:hover{border-color:var(--z-charge)}.days{display:flex;gap:8px;flex-wrap:wrap}.days label{display:flex;gap:3px;align-items:center}.info{border-left:3px solid var(--z-charge);background:var(--z-info-bg);padding:12px 16px;border-radius:8px}.state{display:inline-block;padding:5px 10px;border-radius:8px;background:var(--z-info-bg)}.state.dry{background:var(--z-good-bg)}.state.off{background:var(--z-track)}.table{overflow:auto}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:10px;border-bottom:1px solid var(--z-border)}a{color:var(--z-charge)}svg{width:100%;height:auto}.axis{fill:var(--z-muted);font:12px Inter,system-ui}.cool{stroke:var(--z-charge,#1f5fc4)}.humid{stroke:var(--z-export,#16917a)}.line{fill:none;stroke-width:2}.forecast{stroke-dasharray:5 4}.editor{border-top:1px solid var(--z-border);padding-top:20px;margin-top:20px}ha-selector{display:block;min-width:190px}details>summary{cursor:pointer;color:var(--z-charge)}@media(max-width:600px){.card{padding:18px}.row>*{max-width:100%}.grid{grid-template-columns:1fr 1fr}.metric strong{font-size:21px}}`, ye = class extends q {
	constructor(...e) {
		super(...e), this.locale = "nl", this.timezone = "Europe/Amsterdam", this.controls = {}, this.authority = "shadow", this.plotWidth = 800;
	}
	static {
		this.properties = {
			data: { attribute: !1 },
			hass: { attribute: !1 },
			locale: {},
			timezone: {},
			controls: { state: !0 },
			authority: { state: !0 },
			plotWidth: { state: !0 }
		};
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
		this.styles = ve;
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
		this.dispatchEvent(new CustomEvent("airco-action", {
			detail: {
				action: e,
				data: t
			},
			bubbles: !0,
			composed: !0
		}));
	}
	clock(e) {
		return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(this.locale, {
			timeZone: this.timezone,
			weekday: "short",
			hour: "2-digit",
			minute: "2-digit"
		});
	}
	chart(e) {
		let t = Date.now() / 1e3 + 3600, n = t - 14400, r = (this.data?.history ?? []).filter((r) => r.unit === e.id && r.at >= n && r.at <= t), i = this.plotWidth, a = (e) => (e - n) / (t - n) * i, o = (e) => {
			let t = 0;
			return r.map((n) => {
				let r = n[e], i = !t || n.at - t > 180 ? "M" : "L";
				return t = r === null ? 0 : n.at, r === null ? "" : `${i}${a(n.at)},${180 - (e === "temperature" ? (r - 10) / 25 : r / 100) * 150}`;
			}).join(" ");
		}, s = e.forecast;
		return R`<svg viewBox=${`-40 0 ${i + 90} 245`} role="img" aria-label=${this.tr("Airco temperatuur en luchtvochtigheid", "AC temperature and humidity")}>
 ${[
			0,
			1,
			2,
			3
		].map((e) => z`<line x1="0" x2=${i} y1=${30 + e * 50} y2=${30 + e * 50} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${35 + e * 50}>${Math.round(35 - e * 25 / 3)}°</text><text class="axis" x=${i + 10} y=${35 + e * 50}>${Math.round(100 - e * 100 / 3)}%</text>`)}
 ${r.slice(1).map((e, o) => r[o].actual_mode === "cool" || r[o].actual_mode === "dry" ? z`<rect x=${a(r[o].at)} y="30" width=${Math.max(0, Math.min(e.at - r[o].at, 180) / (t - n) * i)} height="150" fill=${r[o].actual_mode === "cool" ? "var(--z-charge)" : "var(--z-export)"} opacity=".07"/>` : V)}
 <path class="line cool" d=${o("temperature")}/><path class="line humid" d=${o("humidity")}/>
 ${s.ready ? z`<polyline class=${"line forecast " + (s.metric === "temperature" ? "cool" : "humid")} points=${s.points.map((e) => `${a(Date.parse(e.at) / 1e3)},${180 - (s.metric === "temperature" ? (e.value - 10) / 25 : e.value / 100) * 150}`).join(" ")}/>` : V}
 ${(i < 500 ? [
			0,
			2,
			4
		] : [
			0,
			1,
			2,
			3,
			4
		]).map((e) => z`<text class="axis" x=${e * i / 4} y="215" text-anchor=${e === 0 ? "start" : e === 4 ? "end" : "middle"}>${this.clock(n + (t - n) * e / 4)}</text>`)}
 </svg><details><summary style="cursor:pointer" aria-label="Info">ⓘ</summary><p class="muted">${this.tr("Blauw: temperatuur · groen: luchtvochtigheid · zachte vlakken: werkelijke koel-/ontvochtigingsmodus · stippellijn: voorwaardelijke voorspelling. Meetgaten blijven open.", "Blue: temperature · green: humidity · soft bands: observed cooling/drying mode · dashed: conditional forecast. Gaps remain visible.")}</p></details>`;
	}
	render() {
		let e = this.data;
		if (!e) return R`<p>Airco…</p>`;
		let t = e.units.filter((e) => e.decision.blocked !== "airco_excluded");
		return R`<section class="card"><h2>${this.tr("Airco · plan en bediening", "AC · plan and controls")}</h2><details><summary style="cursor:pointer" aria-label="Info">ⓘ</summary><p class="muted">${this.tr("Eigen regeling voor koelen en ontvochtigen, los van de thermostaat. Een tijdelijk plan geeft geen fysieke bevoegdheid.", "Independent cooling and drying. A temporary plan does not grant physical authority.")}</p></details><p><strong>${this.tr("Actieve aircobevoegdheid", "Active AC authority")}: ${e.control === "shadow" ? "Shadow" : e.control === "with_notifications" ? this.tr("Toestemming per voorstel", "Approval per proposal") : this.tr("Automatisch", "Automatic")}</strong></p>${this.hass?.user?.is_admin ? R`<div class="row"><label>${this.tr("Airco bevoegdheid", "AC authority")}<select aria-label="Airco bevoegdheid" .value=${this.authority} @change=${(e) => this.authority = e.target.value}><option value="shadow">Shadow</option><option value="with_notifications">${this.tr("Fysiek met toestemming per melding", "Physical with approval per notification")}</option><option value="without_notifications">${this.tr("Fysiek automatisch", "Physical automatic")}</option></select></label><button @click=${() => this.send("airco_control", { control: this.authority })}>${this.tr("Bevoegdheid toepassen", "Apply authority")}</button></div>` : V}</section>
 ${t.length ? t.map((e) => {
			let t = this.controls[e.id] ?? {
				mode: e.override?.mode ?? "auto",
				target: e.override?.target ?? 24
			}, n = (n) => this.controls = {
				...this.controls,
				[e.id]: {
					...t,
					...n
				}
			};
			return R`<section class="card"><h2>${e.name}</h2><p><span class=${"state " + e.actual_mode}>${this.tr("Werkelijk", "Actual")}: ${e.actual_mode}</span> → <span class=${"state " + e.decision.mode}>${this.tr("Advies", "Advice")}: ${e.decision.mode} ${this.num(e.decision.target, "°C")}</span></p><p>${this.label(e.decision.reason)}${e.decision.blocked ? R` · <strong>${this.label(e.decision.blocked)}</strong>` : V}</p>
 <div class="grid">${[
				[
					this.tr("Temperatuur", "Temperature"),
					e.temperature,
					"°C"
				],
				[
					this.tr("Luchtvochtigheid", "Humidity"),
					e.humidity,
					"%"
				],
				[
					this.tr("Energiemeter", "Energy meter"),
					e.energy.meter_kwh,
					"kWh"
				],
				[
					this.tr("Waargenomen vandaag", "Observed today"),
					e.energy.observed_today_kwh,
					"kWh"
				],
				[
					this.tr("Vermogen (bron kan schatten)", "Power (source may estimate)"),
					e.energy.power_w,
					"W"
				],
				[
					this.tr("Kosten gemeten intervallen", "Observed interval cost"),
					e.energy.observed_cost_eur,
					"€"
				]
			].map(([e, t, n]) => R`<div class="metric"><small>${e}</small><strong>${this.num(t, String(n))}</strong></div>`)}</div>
 ${this.chart(e)}<p class="info">${this.label(e.forecast.reason)}${e.forecast.ready ? R` · ${this.tr("Doel geschat over", "Estimated time to target")}: ${this.num(e.forecast.minutes, "min")}` : V}. ${this.tr("Geen voorspeld verbruik of besparing zonder gemeten cycli. Kosten gelden alleen voor waargenomen intervallen.", "No invented energy or savings estimates; cost covers observed intervals only.")}</p>
 ${this.hass?.user?.is_admin ? R`<h3>${this.tr("Tijdelijk plan · 1 uur", "Temporary plan · 1 hour")}</h3><div class="row"><label>${this.tr("Modus", "Mode")}<select aria-label=${e.name + " modus"} .value=${t.mode} @change=${(e) => n({ mode: e.target.value })}>${[
				"auto",
				"cool",
				"dry",
				"off"
			].map((e) => R`<option value=${e} .selected=${e === t.mode}>${this.tr(e === "auto" ? "Automatisch beleid" : e === "cool" ? "Koelen" : e === "dry" ? "Ontvochtigen" : "Uit", e)}</option>`)}</select></label><label>${this.tr("Koeldoel", "Cooling target")} °C<input type="number" min="16" max="30" step="0.5" aria-label=${e.name + " koeldoel"} .value=${String(t.target)} @change=${(e) => n({ target: Number(e.target.value) })}></label><button class="primary" @click=${() => this.send("airco_override", {
				unit: e.id,
				...t
			})}>${this.tr("Tijdelijk plan toepassen", "Apply temporary plan")}</button><button @click=${() => this.send("airco_override", {
				unit: e.id,
				clear: !0
			})}>${this.tr("Weekplan hervatten", "Resume schedule")}</button><button @click=${() => this.send("airco_test", { unit: e.id })}>${this.tr("Shadow-melding testen", "Test Shadow notification")}</button>${e.manual_hold_until ? R`<button @click=${() => this.send("airco_resume", { unit: e.id })}>${this.tr("Vrijgave na handbediening", "Resume after manual control")}</button>` : V}</div>` : V}
 <h3 style="margin-top:24px">${this.tr("Eigen weekplanning", "Independent weekly schedule")}</h3>${e.schedule?.length ? R`<div class="table"><table><thead><tr><th>${this.tr("Dagen", "Days")}</th><th>${this.tr("Tijdvak", "Interval")}</th><th>${this.tr("Modus", "Mode")}</th><th>°C</th></tr></thead><tbody>${e.schedule.map((e) => R`<tr><td>${e.days.map((e) => this.tr([
				"ma",
				"di",
				"wo",
				"do",
				"vr",
				"za",
				"zo"
			][e], [
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat",
				"Sun"
			][e])).join(", ")}</td><td>${e.start}–${e.end}</td><td>${e.mode}</td><td>${e.mode === "dry" || e.mode === "off" ? "—" : e.target}</td></tr>`)}</tbody></table></div>` : R`<p class="muted">${this.tr("Geen tijdvakken ingesteld: het standaard aircobeleid geldt. Bewerk de planning via Instellingen → Airco.", "No intervals: default AC policy applies. Edit in Settings → AC.")}</p>`}</section>`;
		}) : R`<section class="card"><p>${this.tr("Koppel een airco en meetzone via Instellingen → Airco.", "Link AC and source zone in Settings → AC.")}</p></section>`}
 ${(e.proposals ?? []).map((e) => R`<section class="card"><h3>${e.simulation ? "Shadow" : this.tr("Voorstel", "Proposal")} · ${e.name}</h3><p>${e.decision.mode} ${this.num(e.decision.target, "°C")} · ${this.clock(e.expires)}</p>${this.hass?.user?.is_admin ? R`<div class="row"><button @click=${() => this.send("airco_respond", {
			id: e.id,
			choice: "accept"
		})}>${e.simulation ? this.tr("Simuleren", "Simulate") : this.tr("Uitvoeren", "Execute")}</button><button @click=${() => this.send("airco_respond", {
			id: e.id,
			choice: "skip"
		})}>${this.tr("Overslaan", "Skip")}</button></div>` : V}</section>`)}
 <section class="card"><h3>${this.tr("Airco spreadsheet", "AC spreadsheet")}</h3><p>${e.log?.worksheet ?? "—"} · ${this.tr("Bevestigd", "Confirmed")}: ${e.log?.sent ?? 0} · ${this.tr("Wachtrij/onzeker", "Queued/uncertain")}: ${e.log?.pending ?? 0}</p>${e.log?.url?.startsWith("https://docs.google.com/spreadsheets/d/") ? R`<a href=${e.log.url} target="_blank" rel="noopener">${this.tr("Open aircolog", "Open AC log")}</a>` : V}</section>`;
	}
}, be = class extends q {
	constructor(...e) {
		super(...e), this.value = [], this.zones = [], this.locale = "nl";
	}
	static {
		this.properties = {
			value: { attribute: !1 },
			zones: { attribute: !1 },
			hass: { attribute: !1 },
			locale: {}
		};
	}
	static {
		this.styles = ve;
	}
	tr(e, t) {
		return this.locale.startsWith("nl") ? e : t;
	}
	change(e) {
		this.dispatchEvent(new CustomEvent("value-changed", {
			detail: { value: e },
			bubbles: !0,
			composed: !0
		}));
	}
	updateUnit(e, t, n) {
		this.change(this.value.map((r, i) => i === e ? {
			...r,
			[t]: n
		} : r));
	}
	pick(e, t) {
		return R`<ha-selector aria-label=${t} .hass=${this.hass} .selector=${{ entity: { domain: t === "actuator" ? "climate" : t === "window" ? "binary_sensor" : "sensor" } }} .value=${this.value[e][t] ?? ""} @value-changed=${(n) => {
			n.stopPropagation(), this.updateUnit(e, t, n.detail.value ?? "");
		}}></ha-selector>`;
	}
	render() {
		return R`${this.value.map((e, t) => R`<div class="editor"><div class="row"><label>${this.tr("Naam", "Name")}<input .value=${String(e.name ?? "")} @change=${(e) => this.updateUnit(t, "name", e.target.value)}></label><label>${this.tr("Meetzone", "Source zone")}<select .value=${String(e.zone ?? "")} @change=${(e) => this.updateUnit(t, "zone", e.target.value)}><option value="">—</option>${this.zones.map((t) => R`<option value=${String(t.id)} .selected=${t.id === e.zone}>${t.name ?? t.id}</option>`)}</select></label><label><input type="checkbox" .checked=${e.enabled !== !1} @change=${(e) => this.updateUnit(t, "enabled", e.target.checked)}> ${this.tr("Meenemen", "Include")}</label><button @click=${() => this.change(this.value.filter((e, n) => t !== n))}>${this.tr("Verwijderen", "Remove")}</button></div><div class="grid">${[
			["actuator", "Airco"],
			["energy", this.tr("Energiemeter (kWh/Wh)", "Energy meter (kWh/Wh)")],
			["power", this.tr("Vermogen (W/kW)", "Power (W/kW)")],
			["window", this.tr("Raam", "Window")]
		].map(([e, n]) => R`<label>${n}${this.pick(t, e)}</label>`)}</div><details><summary>${this.tr("Regelverantwoordelijkheid", "Controller ownership")}</summary><label>${this.tr("Andere controller", "External controller")}<select .value=${String(e.external_controller ?? "unknown")} @change=${(e) => this.updateUnit(t, "external_controller", e.target.value)}>${[
			"unknown",
			"none",
			"node_red",
			"other"
		].map((t) => R`<option value=${t} .selected=${t === (e.external_controller ?? "unknown")}>${t}</option>`)}</select></label><label><input type="checkbox" .checked=${e.ownership_reviewed === !0} @change=${(e) => this.updateUnit(t, "ownership_reviewed", e.target.checked)}> ${this.tr("Eigenaarschap gecontroleerd", "Ownership reviewed")}</label></details><h3>${this.tr("Eigen weekplanning", "Independent weekly schedule")}</h3>${(e.schedule ?? []).map((n, r) => {
			let i = (n, i) => this.updateUnit(t, "schedule", (e.schedule ?? []).map((e, t) => t === r ? {
				...e,
				[n]: i
			} : e));
			return R`<div class="editor"><div class="days">${[
				0,
				1,
				2,
				3,
				4,
				5,
				6
			].map((e) => R`<label><input type="checkbox" .checked=${(n.days ?? []).includes(e)} @change=${(t) => i("days", t.target.checked ? [...n.days ?? [], e] : (n.days ?? []).filter((t) => t !== e))}>${this.tr([
				"ma",
				"di",
				"wo",
				"do",
				"vr",
				"za",
				"zo"
			][e], [
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat",
				"Sun"
			][e])}</label>`)}</div><div class="row">${["start", "end"].map((e) => R`<label>${e}<input type="time" .value=${String(n[e])} @change=${(t) => i(e, t.target.value)}></label>`)}<label>${this.tr("Modus", "Mode")}<select .value=${String(n.mode)} @change=${(e) => i("mode", e.target.value)}>${[
				"auto",
				"cool",
				"dry",
				"off"
			].map((e) => R`<option .selected=${e === n.mode}>${e}</option>`)}</select></label><label>°C<input type="number" min="16" max="30" step="0.5" .value=${String(n.target)} @change=${(e) => i("target", Number(e.target.value))}></label><button @click=${() => this.updateUnit(t, "schedule", (e.schedule ?? []).filter((e, t) => t !== r))}>−</button></div></div>`;
		})}<button @click=${() => this.updateUnit(t, "schedule", [...e.schedule ?? [], {
			days: [
				0,
				1,
				2,
				3,
				4,
				5,
				6
			],
			start: "09:00",
			end: "22:00",
			mode: "auto",
			target: 24
		}])}>+ ${this.tr("Tijdvak", "Interval")}</button></div>`)}<button @click=${() => this.change([...this.value, {
			id: "airco_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12),
			name: "Airco",
			zone: "",
			actuator: "",
			enabled: !0,
			schedule: [],
			external_controller: "unknown",
			ownership_reviewed: !1
		}])}>+ Airco</button>`;
	}
};
customElements.get("thermis-airco-page") || customElements.define("thermis-airco-page", ye), customElements.get("thermis-airco-editor") || customElements.define("thermis-airco-editor", be);
// src/brand.ts
function xe(e) {
	return e === "thermis" ? z`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="THERMIS logo"><path d="M22 3c3 10-7 12-4 20 1-4 4-6 7-8 0 5 8 8 7 15C30 42 7 39 8 26 8 16 19 14 22 3Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 24c-7 7-4 12 1 12 6 0 7-7 2-10" fill="currentColor" opacity=".55"/></svg>` : z`<svg class="brand-mark" viewBox="0 0 40 40" role="img" aria-label="AERIS logo"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 15h23c10 0 10-12 3-12-5 0-7 5-4 7"/><path d="M6 22h26c9 0 9 13 1 13-5 0-7-5-4-7"/><path d="M2 29h15c7 0 7 8 1 8"/></g></svg>`;
}
// src/shell-style.ts
var Se = o`
:host{font-size:15px}main{max-width:1600px;padding:26px 48px 64px}h1,h2,h3{font-family:var(--z-font)}h2{font-size:22px;letter-spacing:-.3px}.app-header{display:flex;flex-wrap:wrap;align-items:center;gap:22px;padding:12px 26px;margin:0;background:var(--z-card);border-bottom:1px solid var(--z-border)}.brand{display:flex;align-items:center;gap:13px;flex-shrink:0}.brand-mark{display:block;width:34px;height:40px;color:var(--accent)}.brand h1{font-size:23px;letter-spacing:3px;line-height:1;margin:0;font-weight:650}.app-tabs{display:flex;gap:2px;align-items:center;flex:1;padding:0;margin:0;border:0;border-radius:0;background:none;min-width:0;overflow:auto}.app-tabs button{flex:0 0 auto;padding:12px 17px;border-radius:30px;font-size:15px;background:none;color:var(--z-text)}.app-tabs button.active{background:var(--z-text);color:var(--z-card);font-weight:600}.header-tools{display:flex;align-items:center;gap:12px;flex-shrink:0}.header-status{font-size:13px;border:1px solid var(--z-border);border-radius:24px;padding:9px 14px;white-space:nowrap}.header-refresh{min-height:36px;width:36px;padding:0;border-radius:50%;background:none}.version-details{position:relative}.version-details>summary{width:auto;height:auto;border:0;line-height:1.4;border-radius:6px;padding:7px 0;color:var(--z-muted);font-size:13px;font-weight:400;white-space:nowrap}.version-details[open]{grid-column:auto}.version-popover{position:absolute;z-index:10;right:0;top:100%;width:300px;max-width:80vw;padding:16px;background:var(--z-card);border:1px solid var(--z-border);border-radius:14px;box-shadow:0 8px 25px #0002;overflow-wrap:anywhere}.version-popover p{background:none;padding:0;margin:8px 0}.settings-layout{display:grid;grid-template-columns:260px minmax(0,1fr);gap:24px;align-items:start}.settings-nav{display:flex;flex-direction:column;gap:0;position:sticky;top:18px;max-height:calc(100vh - 40px);overflow-y:auto;border:1px solid var(--z-border);border-radius:20px;padding:10px;background:var(--z-card);margin:0;overflow-x:hidden;overflow-y:auto}.settings-nav button{flex:none;display:block;text-align:left;width:100%;padding:14px 15px;border:0;border-radius:12px;background:none;color:var(--z-text);white-space:normal;line-height:1.4}.settings-nav button strong{display:block;font-weight:500;font-size:15px}.settings-nav button small{display:block;font-size:12px;color:var(--z-muted);margin-top:2px}.settings-nav button.active{background:var(--z-text);color:var(--z-card)}.settings-nav button.active strong{font-weight:650}.settings-nav button.active small{color:inherit;opacity:.72}.settings-content{min-width:0}.settings-content>.card{padding:26px;border-radius:20px}.settings-content>.card>h2{margin-bottom:20px}.settings-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:24px}.settings-top .search{margin:0;max-width:360px}.settings-top h2{margin-bottom:5px}.settings-top p{margin:0}.settings-tools{margin-bottom:18px}.settings-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:14px 0;margin-top:8px;border-top:1px solid var(--z-border)}.field{grid-template-columns:minmax(0,1fr) minmax(150px,240px);gap:24px;padding:22px 0;align-items:start}.field:first-of-type{padding-top:10px}.field:last-child{border-bottom:0}.field-copy{min-width:0}.field-title{display:flex;gap:9px;align-items:center;margin-bottom:7px;font-size:16px;font-weight:600}.field-title label{font-size:inherit;font-weight:inherit}.field-help{margin:0;color:var(--z-muted);font-size:14px;line-height:1.5}.field-default{display:block;color:var(--z-muted);font-size:12px;margin-top:6px}.field .reset-field{min-height:24px;padding:0;font-size:12px;color:var(--z-muted);background:none;border:0}.field-control{display:flex;align-items:start;gap:10px;justify-content:flex-end;min-width:0}.field-control>div{flex:1;min-width:0}.field-control .field-unit{padding-top:12px;color:var(--z-muted);font-size:13px;white-space:nowrap}.field-control input:not([type=checkbox]){text-align:right;min-height:44px}.field-control:has(input[type=checkbox])>div{flex:0 0 auto}.field-control input[type=checkbox]{margin-top:10px;appearance:none;width:42px;height:24px;border-radius:20px;background:var(--z-track);position:relative;cursor:pointer}.field-control input[type=checkbox]::after{content:'';position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:var(--z-muted);transition:transform .15s}.field-control input[type=checkbox]:checked{background:var(--accent);border-color:var(--accent)}.field-control input[type=checkbox]:checked::after{transform:translateX(18px);background:#fff}.field-control ha-selector{display:block;width:100%}.field-info{display:inline-block}.field-info>summary{width:24px;height:24px;line-height:22px;border-color:#668eb8;color:#668eb8;font-family:serif;font-style:italic;font-weight:500}.field-info[open]{grid-column:auto}.field-info p{margin:8px 0;font-weight:400}.settings-content>.banner{margin-bottom:16px}.primary{background:var(--z-text);color:var(--z-card);border-color:var(--z-text)}
.weekday-choices{display:flex;flex-wrap:wrap;gap:8px}.weekday-choices label{display:flex;align-items:center;gap:5px}.weekday-choices input[type=checkbox]{appearance:auto;width:18px;height:18px;min-height:18px;margin:0;padding:0}.weekday-choices input[type=checkbox]::after{display:none}@media(max-width:1150px){.app-header{gap:12px 20px}.app-tabs{order:3;flex-basis:100%}.header-tools{margin-left:auto}main{padding:24px}.settings-layout{grid-template-columns:220px minmax(0,1fr);gap:18px}}
@media(max-width:700px){.app-header{padding:14px 16px;flex-direction:row;align-items:center}.brand h1{font-size:20px}.brand-mark{width:29px;height:32px}.header-tools{gap:8px}.header-status{font-size:11px;padding:7px 9px}.header-refresh{display:none}.version-details>summary{font-size:12px}.app-tabs{gap:2px}.app-tabs button{padding:10px 13px;font-size:14px}main{padding:20px 14px 40px}.settings-layout{grid-template-columns:minmax(0,1fr);gap:18px}.settings-nav{position:static;flex-direction:row;overflow-x:auto;border-radius:14px;padding:5px;max-width:100%}.settings-nav button{flex:0 0 auto;width:auto;padding:10px 13px;white-space:nowrap}.settings-nav button small{display:none}.settings-nav button strong{font-size:13px}.settings-content>.card{padding:20px}.field{grid-template-columns:minmax(0,1fr);gap:12px;padding:20px 0}.field>div{grid-column:1}.field-control{max-width:100%;justify-content:flex-start}.field-control>div{max-width:none}.field-control input:not([type=checkbox]){text-align:left}.settings-top{display:block}.settings-top .search{margin-top:16px;max-width:none}.field-title{font-size:15px}.settings-actions .primary{flex:1}.version-popover{right:0}}
@media(max-width:390px){.header-status{max-width:100px;overflow:hidden;text-overflow:ellipsis}.app-header{gap:10px}.brand{gap:8px}.header-tools{gap:7px}.brand h1{font-size:18px;letter-spacing:2px}}

/* Header, tabs and information affordance match the owning ZEPHYR components. */
.app-header{gap:12px 28px;padding:12px 32px}.brand{gap:10px;font-family:var(--z-font-head);font-weight:700;letter-spacing:.12em}.brand h1{font-family:var(--z-font-head);font-size:22px;letter-spacing:.12em;font-weight:700}.brand-mark{width:32px;height:32px}.app-tabs{gap:4px}.app-tabs button{min-height:44px;padding:0 16px;font-size:14px;border-radius:999px}.app-tabs button:hover{background:var(--z-track)}.app-tabs button.active{background:var(--z-text);color:var(--z-on-text)}.primary{background:var(--z-text);color:var(--z-on-text)}.field-info>summary{border-color:var(--z-charge);color:var(--z-charge);font-style:italic}.field-info[open]>summary{background:var(--z-charge);color:white}.field-info[open] p{position:static;background:var(--z-info-bg);border-radius:10px;padding:12px 14px;max-width:640px;line-height:1.6}.field-title:has(.field-info[open]){flex-wrap:wrap}.field-info[open]{flex-basis:100%}.airco-units-field{grid-template-columns:1fr}.airco-units-field .field-control,.airco-units-field .field-control>div{max-width:none;width:100%}.airco-units-field .field-control>div{display:block}

.plan-zone{background:linear-gradient(90deg,color-mix(in srgb,var(--z-charge) 4%,var(--z-card)),var(--z-card) 55%)}.plan-zone[data-state=hold]{background:linear-gradient(90deg,color-mix(in srgb,var(--z-hold) 6%,var(--z-card)),var(--z-card) 55%)}.plan-zone[data-state=ignored]{background:var(--z-card);border-style:dashed}.legend .line{border-color:var(--z-charge)}
`, Ce = class extends q {
	constructor(...e) {
		super(...e), this.entities = [], this.cvEntities = [], this.cards = [], this.generation = 0, this.signature = "";
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			entities: { attribute: !1 },
			cvEntities: { attribute: !1 },
			cards: { state: !0 }
		};
	}
	static {
		this.styles = o`:host{display:block}section{margin:18px 0;border:1px solid var(--z-border,#ddd);border-radius:14px;padding:18px}table{width:100%;border-collapse:collapse;font-size:13px;overflow-wrap:anywhere}td,th{text-align:left;padding:9px 5px;border-bottom:1px solid var(--z-border,#ddd)}.scroll{overflow:auto}p{line-height:1.5}.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin-top:16px}`;
	}
	updated(e) {
		for (let e of this.cards) e.hass = this.hass;
		let t = JSON.stringify(this.entities.map((e) => [
			e,
			this.hass?.states[e]?.attributes.unit_of_measurement,
			this.cvEntities.includes(e)
		]));
		(e.has("entities") || e.has("cvEntities") || e.has("hass")) && t !== this.signature && (this.signature = t, this.loadCards());
	}
	async loadCards() {
		let e = ++this.generation, t = window;
		if (t.loadCardHelpers) try {
			let n = await t.loadCardHelpers(), r = /* @__PURE__ */ new Map();
			for (let e of this.entities) {
				let t = this.hass?.states[e]?.attributes.unit_of_measurement;
				if (typeof t == "string" && [
					"°C",
					"°F",
					"%"
				].includes(t)) {
					let n = (this.cvEntities.includes(e) ? "CV · " : "") + t;
					r.set(n, [...r.get(n) ?? [], e]);
				}
			}
			let i = Array.from(r, ([e, t]) => n.createCardElement({
				type: "history-graph",
				title: `${this.hass?.language?.startsWith("nl") ? "Bronvergelijking" : "Source comparison"} · ${e}`,
				hours_to_show: 24,
				entities: t
			}));
			if (e !== this.generation) return;
			for (let e of i) e.hass = this.hass;
			this.cards = i;
		} catch {
			this.cards = [];
		}
	}
	render() {
		let e = this.hass?.language?.startsWith("nl");
		return this.entities.length ? R`<section><h2>${e ? "Bronnen en aanvullende metingen" : "Sources and supporting measurements"}</h2><p>${e ? "Deze bronnen zijn zichtbaar als context en vergelijking. Alleen de geselecteerde zonebronnen bepalen het regelgemiddelde. Onbekende waarden worden niet door nul vervangen." : "These sources provide context and comparison. Only selected zone sources determine the control aggregate. Unknown values are not replaced with zero."}</p><div class="scroll"><table><thead><tr><th>${e ? "Bron" : "Source"}</th><th>${e ? "Waarde" : "Value"}</th></tr></thead><tbody>${this.entities.map((e) => {
			let t = this.hass?.states[e];
			return R`<tr><td>${String(t?.attributes.friendly_name ?? e)}</td><td>${t?.state ?? "unknown"} ${String(t?.attributes.unit_of_measurement ?? "")}</td></tr>`;
		})}</tbody></table></div><div class="charts">${this.cards}</div></section>` : "";
	}
};
customElements.get("thermis-context-sources") || customElements.define("thermis-context-sources", Ce);
// src/theme.ts
var we = o`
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
`, Te = {
	nl: {
		decision_modes: {
			cool: "Koelen",
			dry: "Ontvochtigen",
			off: "Uit",
			unknown: "Onbekend",
			unavailable: "Onbereikbaar"
		},
		no_visible_rooms: "Geen ruimtes zichtbaar. Controleer het verdiepingsfilter of de uitsluitingen in Instellingen.",
		learning: {
			title: "Leerstatus",
			sources: "Kamerbronnen",
			model: "Woningmodel",
			forecast: "Voorspelling",
			validation: "Getoetst aan metingen",
			ready: "Model beschikbaar",
			collecting: "Leert nog",
			available: "Beschikbaar",
			waiting: "Wacht",
			intervals: "{count} bruikbare intervallen · minimaal {minimum}",
			validation_count: "{count} vergelijkingen · minimaal {minimum} voor voldoende dekking",
			validation_error: "gemiddeld {error} afwijking",
			validation_empty: "Nog geen vergelijking met een latere meting",
			next: "Openstaande punten",
			room_source_missing: "Een kamermeting ontbreekt of is verouderd.",
			weather_missing: "Een actuele uurverwachting ontbreekt.",
			open_room_sources: "Open kamerbronnen",
			open_weather: "Open weerbron",
			wait_for_model: "Thermis leert verder uit de normale regeling. Je hoeft nu niets aan te passen.",
			wait_for_forecast: "Thermis wacht tot het een voorspelling kan berekenen.",
			wait_for_validation: "Thermis wacht op latere metingen om de voorspelling te toetsen.",
			details: "Welke metingen gebruikt het model?",
			criteria: {
				intervals: "Bruikbare meetintervallen",
				heating: "Intervallen waarin de cv verwarmde",
				idle: "Intervallen zonder verwarming",
				hours: "Bruikbare meeturen",
				temperature_range: "Variatie in verschil binnen en buiten (°C)"
			},
			forecast_reasons: {
				temperature_missing: "Geldige kamertemperatuur ontbreekt",
				weather_missing: "Uurverwachting ontbreekt",
				insufficient_response_samples: "Meer bruikbare meetintervallen nodig",
				insufficient_temperature_spread: "Meer variatie in temperatuurverschil nodig",
				response_coefficients_unphysical: "De gemeten woningrespons is nog onvoldoende betrouwbaar",
				model_not_identifiable: "Effect van verwarming en weer nog onvoldoende te onderscheiden",
				ready: "Wacht op bruikbare voorspelgegevens"
			},
			started: {
				sources_changed: "Nieuwe leerperiode sinds {date} door een wijziging in de meetbronnen. Eerdere metingen blijven zichtbaar in de historie.",
				settings_changed: "Nieuwe leerperiode sinds {date} door gewijzigde instellingen.",
				first_observation: "Eerste meting met de huidige instellingen op {date}. Eerdere metingen blijven zichtbaar in de historie."
			}
		},
		hour_range: "Tijdsbereik",
		notification_example: "Voorbeeldmelding",
		notification_send_test: "Verstuur testmelding",
		notification_test_sent: "Testmelding verstuurd naar Home Assistant.",
		decision_history: "Besluitlogboek",
		decision_history_empty: "Er zijn nog geen besluiten vastgelegd.",
		decision_blocked: "Blokkade",
		decision_actual: "Gemeten toestand",
		decision_advice: "Berekend advies",
		decision_proposed: "Voorgesteld doel",
		decision_same: "Advies en voorgesteld doel",
		decision_explanation_title: "Wat betekenen deze waarden?",
		decision_explanation: "Het berekende advies komt uit de regels. Het voorgestelde doel is de uitkomst na toepassing van de actieve voorwaarden. In simulatie blijft het bij een berekening. De gemeten toestand geeft weer wat het apparaat op dat moment rapporteerde.",
		decision_no_target: "Geen doel",
		plan: "Plan",
		control: "Regeling",
		savings: "Besparing",
		settings: "Instellingen",
		diagnostics: "Diagnose",
		shadow: "Shadow Mode · automatische aansturing uit",
		refresh: "Vernieuwen",
		loading: "Verbinden met Home Assistant…",
		error: "Verbinding mislukt. Probeer opnieuw of controleer Diagnose.",
		empty: "Nog geen zones ingesteld. Voeg bronnen en zones toe via Instellingen.",
		observed: "Gemeten historie",
		predicted: "Voorspelling",
		forecast_missing: "Nog geen onderbouwde voorspelling. Weersgegevens en voldoende geldige leermonsters zijn vereist.",
		outside: "Buiten",
		price: "Actueel tarief",
		presence: "Aanwezigheid",
		shower: "Douche",
		vacation: "Vakantie",
		unknown: "Onbekend",
		yes: "Ja",
		no: "Nee",
		temperature: "Temperatuur",
		humidity: "Vochtigheid",
		co2: "CO₂",
		voc: "VOC",
		desired: "Voorgesteld doel",
		actual: "Werkelijk doel",
		reason: "Reden",
		blocked: "Geblokkeerd door",
		override: "Tijdelijk voorstel",
		minutes: "Duur (minuten)",
		apply: "Toepassen",
		clear: "Override opheffen",
		save: "Instellingen opslaan",
		search: "Instellingen zoeken",
		export: "Configuratie exporteren",
		import_config: "Configuratie importeren",
		reset: "Standaardwaarden herstellen",
		zone: "Zone",
		add: "Zone toevoegen",
		remove: "Verwijderen",
		name: "Naam",
		actuator: "Apparaat voor aansturing",
		window: "Open raam",
		select_options: "Select-standen (laag naar hoog, met komma’s)",
		number_min: "Minimum number-apparaat",
		number_max: "Maximum number-apparaat",
		area: "Ruimte",
		device: "Apparaat",
		duration: "Duur",
		coverage: "Alleen geobserveerde intervallen; dit is geen volledig dagtotaal.",
		no_savings: "Besparing is nog niet vastgesteld. Het referentiemodel en de onzekerheid moeten worden gekalibreerd; er wordt geen financiële claim gedaan.",
		consumption: "Geobserveerd verbruik vandaag",
		cost: "Bekende kosten van geobserveerde intervallen",
		reference: "Referentiemethode",
		csv: "CSV downloaden",
		diagnostic_export: "Anonieme diagnose",
		mode: "Bedrijfsmodus",
		armed: "Fysieke aanstuurbevoegdheid",
		issues: "Broncontroles",
		events: "Beslissingen en acties",
		safe: "Automatische aansturing uit",
		no_issues: "Geen problemen bij geconfigureerde bronnen gevonden.",
		no_events: "Nog geen aanstuurverzoeken vastgelegd.",
		now: "Nu",
		source: "Bron",
		help: "Informatie",
		unit: "Eenheid",
		recommended: "Beginwaarde",
		allowed: "Toegestaan bereik",
		imported: "Configuratie geïmporteerd in Shadow Mode.",
		saved: "Instellingen opgeslagen. Fysieke aansturing blijft geblokkeerd.",
		failed: "Verzoek mislukt",
		confirm_reset: "Standaardwaarden herstellen? Bronselecties en zones worden gewist. Historie blijft bewaard.",
		no_entry: "Geen geladen integratie. Voeg deze toe via Apparaten & diensten.",
		future: "Toekomst",
		past: "Verleden",
		heat_loss: "Geschat voelbaar warmteverlies",
		drying: "Buitenlucht is droger",
		model: "Thermisch leren",
		samples: "monsters",
		ready: "Gereed",
		not_ready: "Nog niet gereed",
		table: "Metingen en voorstellen",
		beta: "Bèta · observeren en valideren",
		tariff_period: "Tarief geldig",
		weather: "Beschikbare weersverwachting",
		manual: "Bestaande handmatige override houdt voorrang.",
		default_name: "Nieuwe zone",
		mode_notice: "Een andere modus geeft in deze bèta nooit fysieke aanstuurbevoegdheid.",
		forecast_disclaimer: "Voorspelling uit een vereenvoudigd model, geen meting. De band toont empirische spreiding in geleerde snelheden.",
		reasons: {
			comfort: "Comfortperiode",
			night: "Nachtverlaging",
			away: "Bevestigd afwezig",
			vacation: "Vakantie",
			manual_override: "Handmatige override",
			summer: "Zomerstand",
			open_window: "Open raam",
			frost: "Vorstbescherming",
			missing_temperature: "Temperatuur ontbreekt",
			air_quality: "Luchtkwaliteit heeft voorrang",
			shower_or_humidity: "Douche, koken of vochtvraag",
			drying: "Badkamer droogt",
			dry: "Ontvochtigen",
			base_ventilation: "Noodzakelijke basisventilatie",
			missing_sensors: "Terugval bij sensorstoring",
			boost_limit_check_sensors: "Boosttimer bereikt: controleer sensoren",
			minimum_switch_interval: "Minimale schakeltijd",
			shadow: "Shadow Mode",
			monitoring: "Monitoring",
			paused: "Gepauzeerd",
			not_armed: "Geen fysieke aanstuurbevoegdheid",
			advice: "Advies",
			automatic: "Automatisch",
			sensor_unavailable_or_stale: "Ontbrekende of oude meting",
			competing_controller: "Andere regeling bezit dit apparaat",
			entity: "Sensor of handmatige prijs",
			zonneplan: "Zonneplan · gas en stroom",
			zephyr: "ZEPHYR · all-in kwartierprijzen",
			source_missing: "Bron bestaat niet",
			source_unavailable: "Bron is onbekend of niet beschikbaar",
			source_invalid: "Ongeldige waarde of eenheid",
			source_timestamp_invalid: "Ongeldige meettijd",
			source_stale: "Laatste rapportage is te oud",
			insufficient_sources: "Onvoldoende geldige bronnen",
			analysis_only: "Alleen meten · telt niet mee voor sturing",
			simulation: "Simulatie geregistreerd",
			skipped: "Overgeslagen",
			approval_required: "Wacht op keuze",
			zephyr_current_price_missing: "ZEPHYR heeft geen geldig actueel tarief",
			zephyr_not_loaded_or_ambiguous: "Geen unieke geladen ZEPHYR-installatie",
			zephyr_prices_invalid: "ZEPHYR-prijzen niet bruikbaar",
			notification_service_unavailable: "Telefoonnotificatiedienst niet beschikbaar; gebruik paneel",
			notification_delivery_failed: "Telefoonnotificatie mislukt; gebruik paneel",
			service_failed: "Aanroep mislukt; bevoegdheid ingetrokken",
			source_jump: "Plotselinge meetsprong",
			source_flatline_suspected: "Langdurig exact gelijk; controleer bron",
			source_outlier: "Uitschieter tegenover overeenstemmende bronnen",
			source_disagreement: "Bronnen verschillen sterk",
			shared_physical_source: "Zelfde apparaat; niet dubbel meegeteld",
			sustained_source_outage: "Bron langdurig onbruikbaar",
			manual_control: "Handbediening heeft tijdelijk voorrang",
			manual_user: "Handmatig door gebruiker",
			external_or_device: "Ander systeem of apparaatbediening",
			none: "Geen externe regeling opgegeven",
			unknown: "Onbekend; eerst controleren",
			node_red: "Node-RED (opgegeven)",
			other: "Ander extern systeem (opgegeven)",
			observation_only: "Alleen meten",
			weekly_schedule: "Weekprogramma",
			predictive_start: "Geleerd voorverwarmen",
			predictive_stop: "Geleerd eerder stoppen",
			learning: "Nog aan het leren",
			insufficient_response_samples: "Meer opwarm- en afkoelmetingen nodig",
			insufficient_temperature_spread: "Meer variatie in temperatuur nodig",
			model_not_identifiable: "Modelparameters nog niet onderscheidbaar",
			response_coefficients_unphysical: "Model voldoet nog niet aan natuurkundige grenzen",
			heating: "Verwarming",
			loss: "Warmteverlies",
			wind_loss: "Windafhankelijk verlies",
			cloud_solar_proxy: "Zonbenadering uit bewolking",
			insufficient_drying_samples: "Meer betrouwbare droogmetingen nodig",
			drying_conditions_changed: "Ventilatiestand of meetdekking veranderde",
			drying_trend_unreliable: "Nog geen betrouwbare droogtrend",
			no_drying_episode: "Nog geen geschikte vocht-episode",
			observed_drying: "Verwachte daling bij huidige gemeten ventilatie",
			shower_sensor: "Bestaande douche-detectie",
			humidity_inferred: "Afgeleid uit vocht; douche niet bewezen",
			observation_gap: "Onderbroken meetreeks",
			episode_timeout: "Episode langer dan vier uur; controle nodig",
			drying_slower_than_reference: "Drogen duurt langer dan de geleerde referentie",
			ventilator_power_anomaly: "Afwijkend ventilatorvermogen bij dezelfde stand",
			insufficient_complete_days: "Nog onvoldoende volledige, vergelijkbare dagen",
			outliers_reduce_coverage: "Te weinig dagen na uitschietercontrole",
			no_fit: "Nog geen bruikbaar referentiemodel",
			nonpositive_slope: "Referentiemodel nog niet plausibel",
			learn_stage_power_first: "Ventilatorvermogen per stand wordt nog geleerd",
			phone: "Telefoon",
			panel: "Paneel",
			pending: "Wacht op terugmelding",
			confirmed: "Werkelijke instelling bevestigd",
			unconfirmed: "Instelling niet bevestigd; controleer apparaat",
			failed: "Aanroep mislukt",
			authority_revoked: "Automatische bevoegdheid wordt ingetrokken",
			existing_controllers_retained: "Bestaande regelingen blijven bestaan",
			recorded_history_retained: "Gemeten historie blijft bewaard",
			learning_context_changed: "Modelcontext verandert; nieuwe kalibratie nodig",
			observe: "Alleen observeren",
			planned_return: "Geplande thuiskomst",
			calendar: "Agenda",
			manual_operations: "Handmatige bedieningen",
			manual_raised_with_advice: "Zelf hoger gezet met advies",
			manual_raised_without_advice: "Zelf hoger gezet zonder advies",
			proposals: "Adviesvoorstellen",
			accepted: "Geaccepteerd",
			expired: "Geen reactie / verlopen",
			external_journal_writer: "Andere dagboek- of exportschrijver actief",
			export_outcome_uncertain: "Exportontvangst onzeker; controleer werkblad",
			thermostat_program: "Thermostaatprogramma",
			thermostat_program_off: "Thermostaatprogramma · uit",
			tariff_unavailable: "Tarief nog niet beschikbaar",
			tariff_source_missing: "De ingestelde tariefbron ontbreekt",
			tariff_unit_invalid: "De tariefbron heeft een onjuiste eenheid",
			tariff_source_unavailable: "De tariefbron is nog niet beschikbaar; er wordt geen prijs aangenomen",
			tariff_validity_unknown: "De geldigheidsperiode van dit tarief is onbekend of verlopen",
			tariff_value_invalid: "De tariefbron levert geen geldig bedrag",
			configured: "Bestaande aanwezigheidsbron",
			person_with_motion: "Persoon met aanvullende beweging",
			auto: "Automatisch beleid",
			cool: "Koelen",
			off: "Uit"
		},
		floor: "Verdieping",
		begane_grond: "Begane grond",
		eerste_verdieping: "Eerste verdieping",
		zolder: "Zolder",
		unassigned: "Niet ingedeeld",
		control_enabled: "Deze zone gebruiken voor aansturing",
		control_zones: "Sturen op deze zones",
		all_when_empty: "Geen selectie: alle ingeschakelde zones tellen mee.",
		aggregation: "Sensoren combineren",
		mean: "Gemiddelde",
		median: "Mediaan",
		minimum_sources: "Minimaal geldige bronnen",
		source_age_help: "Maximale meetleeftijd per bron in seconden. Oudere of ongeldige bronnen tellen niet mee. De gemiddelde waarde wordt alleen gebruikt bij voldoende geldige bronnen. Een hoge lokale vocht- of CO₂-piek houdt voorrang.",
		date_example: "Voorbeeld: 20-12-2026 08:00. Begin en einde verplicht; ongeldige of dubbelzinnige zomertijd wordt geweigerd.",
		panel_only: "Alleen keuzes in dit paneel",
		installed: "Geïnstalleerd",
		latest: "Nieuwste",
		update_available: "Update beschikbaar",
		up_to_date: "Bijgewerkt",
		version_unavailable: "Versiecontrole via Marketplace niet beschikbaar",
		release_notes: "Wijzigingen",
		authority_help: "Aanvragen gelden voor deze sessie. Herstart, modus- of configuratiewijziging trekt de bevoegdheid in. Met notificaties wordt pas na Uitvoeren gestuurd. Shadow-testkeuzes blijven simulaties.",
		authority_shadow: "Shadow Mode · alleen simulatie",
		authority_without_notifications: "Fysieke aanstuurbevoegdheid zonder notificaties",
		authority_with_notifications: "Fysieke aanstuurbevoegdheid met notificaties (actionable)",
		active_authority: "Actieve keuze",
		proposal: "Voorstel",
		simulation: "Shadow-test",
		simulate: "Simuleren",
		execute: "Uitvoeren",
		skip: "Overslaan",
		expires: "Geldig tot",
		test_notification: "Keuzenotificatie testen (simulatie)",
		included: "Telt mee",
		excluded: "Telt niet mee",
		sample_age: "Meetleeftijd / toegestaan",
		electricity_zephyr: "Elektriciteit · ZEPHYR",
		active_control_notice: "Fysieke aansturing is ingeschakeld met de gekozen bevoegdheid.",
		display_floor: "Verdieping weergeven",
		all_floors: "Alle verdiepingen",
		source_confidence: "Bronvertrouwen (laagste)",
		manual_until: "Handbediening tot",
		next_target: "Volgende geplande instelling",
		preheat_lead: "Voorverwarmen",
		response_model: "Woningrespons",
		drying_model: "Droogmodel",
		completed_episodes: "voltooide vocht-episoden",
		learned_tail: "Geleerde nadroogtijd",
		forecast_validation: "Voorspelling getoetst",
		band_coverage: "Binnen onzekerheidsband",
		control_owner: "Regeling/eigenaar",
		reviewed: "Gecontroleerd",
		not_reviewed: "Nog niet gecontroleerd",
		uncertain_targets: "Mogelijke sturing",
		resume_program: "Handpauze opheffen",
		sources_ready: "{valid} geldig · minimaal {required} nodig",
		sources_insufficient: "Aandacht nodig · {valid} geldig · minimaal {required} nodig",
		source_overview: "Bronnen per ruimte en verdieping",
		spread: "spreiding",
		practice: "Praktijktest meldingen",
		practice_help: "Gebruik een keuzenotificatie-test bij een zone. Simuleren en overslaan veranderen geen apparaten. Laat ook een test verlopen. De telefoontest is pas bevestigd als de keuze vanaf de telefoon is ontvangen.",
		practice_sent: "Aan meldingsdienst afgegeven",
		practice_accepted: "Simulatie gekozen",
		practice_skipped: "Overslaan gekozen",
		practice_expired: "Verlopen voorstel",
		not_tested: "Nog niet getest",
		phone_delivery_meaning: "Een geslaagde notify-aanroep bewijst nog geen ontvangst op de telefoon. Paneelkeuzes en telefoonkeuzes worden apart gelogd.",
		action_verification: "Voorstel en werkelijke uitvoering",
		status: "Status",
		no_physical_actions: "Nog geen automatische apparaatopdrachten verstuurd. Handbediening blijft apart herkenbaar.",
		shower_history: "Douche- en vochtgeschiedenis",
		peak: "Piek",
		drying_time: "Droogtijd",
		reference_comparison: "Verbruik en referentie",
		reference_help: "Alleen volledige dagen met voldoende meter-, weer- en contextdekking tellen mee. De referentie gebruikt eerdere dagen met vergelijkbare aanwezigheid en comfort. Een verschil is geen bewezen besparing; zonder referentieprofiel blijft het euroverschil onbekend.",
		qualified_days: "gekwalificeerde dagen",
		reference_difference: "Verschil met referentie",
		reference_before: "Referentie vóór",
		reference_band: "Onzekerheidsband referentie",
		walk_forward: "Toetsing zonder toekomstige trainingsdata",
		days: "dagen",
		day: "Dag",
		data_coverage: "Meetdekking per dag",
		meter_coverage: "Meter",
		weather_coverage: "Weer",
		context_coverage: "Aanwezigheid/comfort",
		complete: "Volledig",
		partial: "Onvolledig",
		stage_power: "Gemeten vermogen per ventilatiestand",
		planning_and_ownership: "Weekprogramma, thuiskomst en eigenaarschap",
		zone_calendar: "Agenda voor deze zone",
		calendar_policy: "Betekenis actieve agenda-afspraak",
		planned_return: "Geplande thuiskomst",
		return_target: "Gewenst bij thuiskomst",
		external_controller: "Externe aansturing",
		ownership_reviewed: "Ik heb het eigenaarschap van dit apparaat gecontroleerd",
		calendar_help: "Alleen observeren is standaard. Een afspraak betekent pas afwezigheid of comfort als je dat hier expliciet kiest. Datums volgen de Home Assistant-tijdzone.",
		ownership_help: "Bestaande HA-acties worden op entiteit, groep, apparaat, ruimte, verdieping en label gecontroleerd. Node-RED en andere externe systemen moet je zelf aangeven; onbekend eigenaarschap blokkeert automatische sturing.",
		weekly_schedule: "Weekprogramma van deze zone",
		add_schedule: "Tijdvak toevoegen",
		from: "Vanaf",
		until: "Tot",
		mon: "Ma",
		tue: "Di",
		wed: "Wo",
		thu: "Do",
		fri: "Vr",
		sat: "Za",
		sun: "Zo",
		setup_wizard: "Installatiewizard",
		all_settings: "Alle instellingen",
		wizard_sources: "Bronnen",
		wizard_zones: "Ruimtes",
		wizard_owners: "Regelingen",
		wizard_check: "Broncontrole",
		wizard_review: "Gevolgen",
		wizard_unsaved: "De wizard geeft voorstellen en schakelt niets in. Instellingen worden pas bewaard met Instellingen opslaan; automatische aansturing blijft daarna uit.",
		discovered_rooms: "Gevonden ruimtes en bronnen",
		no_candidates: "Geen bruikbare ruimtebronnen gevonden",
		previous: "Vorige",
		next: "Volgende",
		items: "onderdelen",
		settings_impact: "Gevolgen van wijzigingen",
		preview_changes: "Wijzigingen bekijken",
		no_changes: "Geen wijzigingen",
		maintenance: "Onderhoud en aandachtspunten",
		no_maintenance: "Geen onderhoudssignalen uit de beschikbare metingen.",
		direct_thermostat: "Thermostaat · handbediening",
		direct_thermostat_help: "Deze kaart bedient de bestaande thermostaat rechtstreeks wanneer jij iets instelt. Automatische THERMIS-sturing blijft apart geregeld. Een handmatige wijziging krijgt voorrang.",
		manual_temperature: "Handmatig gewenst",
		set_existing_thermostat: "Bestaande thermostaat instellen",
		water_consumption: "Waterverbruik en douche",
		household_water_help: "Dit is de watermeter van de hele woning, geen afzonderlijke douchemeting. De grafiek toont debiet en beide douchebronnen.",
		water_today: "Water vandaag",
		water_flow: "Waterstroom",
		shower_status: "Tekststatus douche",
		shower_detection: "Douche-detectie",
		groups: {
			notifications: "Meldingen",
			general: "Algemeen",
			advanced: "Geavanceerd",
			sources: "Bronnen",
			tariffs: "Tarieven",
			comfort: "Comfort en planning",
			model: "Leren en referentie",
			zones: "Zones",
			ventilation: "Ventilatie",
			drying: "Drogen",
			air_quality: "Luchtkwaliteit",
			physics: "Woning en luchtstromen",
			airflow: "Luchtstromen",
			safety: "Veiligheid",
			journal: "Gasdagboek en export",
			previous_model: "Vorige modellen vergelijken",
			arrival: "Aankomst en oud thermostaatprogramma",
			presence: "Aanwezigheid",
			decision_log: "Beslislog en spreadsheet",
			exclusions: "Uitsluiten van sturing",
			airco: "Airco"
		},
		airco: "Airco"
	},
	en: {
		decision_modes: {
			cool: "Cooling",
			dry: "Drying",
			off: "Off",
			unknown: "Unknown",
			unavailable: "Unavailable"
		},
		no_visible_rooms: "No rooms are visible. Check the floor filter or exclusions in Settings.",
		learning: {
			title: "Learning status",
			sources: "Room sources",
			model: "Home model",
			forecast: "Forecast",
			validation: "Compared with observations",
			ready: "Model available",
			collecting: "Still learning",
			available: "Available",
			waiting: "Waiting",
			intervals: "{count} usable intervals · at least {minimum} required",
			validation_count: "{count} comparisons · at least {minimum} for sufficient coverage",
			validation_error: "mean error {error}",
			validation_empty: "No comparison with a later observation yet",
			next: "Outstanding items",
			room_source_missing: "A room measurement is missing or stale.",
			weather_missing: "An up-to-date hourly forecast is missing.",
			open_room_sources: "Open room sources",
			open_weather: "Open weather source",
			wait_for_model: "Thermis keeps learning from normal operation. No action needed now.",
			wait_for_forecast: "Thermis is waiting for enough data to calculate a forecast.",
			wait_for_validation: "Thermis is waiting for later observations to check the forecast.",
			details: "Which measurements does the model use?",
			criteria: {
				intervals: "Usable measurement intervals",
				heating: "Intervals with heating active",
				idle: "Intervals without heating",
				hours: "Usable observation hours",
				temperature_range: "Range of indoor–outdoor difference (°C)"
			},
			forecast_reasons: {
				temperature_missing: "Valid room temperature missing",
				weather_missing: "Hourly forecast missing",
				insufficient_response_samples: "More usable intervals needed",
				insufficient_temperature_spread: "A wider range of temperature differences is needed",
				response_coefficients_unphysical: "The observed response is not yet reliable",
				model_not_identifiable: "Heating and weather effects are not yet distinguishable",
				ready: "Waiting for usable forecast data"
			},
			started: {
				sources_changed: "A source change started a new learning period on {date}. Earlier observations remain in history.",
				settings_changed: "Changed settings started a new learning period on {date}.",
				first_observation: "First observation with the current settings on {date}. Earlier observations remain in history."
			}
		},
		hour_range: "Time range",
		notification_example: "Example notification",
		notification_send_test: "Send test notification",
		notification_test_sent: "Test notification sent through Home Assistant.",
		decision_history: "Decision log",
		decision_history_empty: "No decisions have been recorded yet.",
		decision_blocked: "Blocker",
		decision_actual: "Observed state",
		decision_advice: "Calculated advice",
		decision_proposed: "Proposed target",
		decision_same: "Advice and proposed target",
		decision_explanation_title: "What do these values mean?",
		decision_explanation: "Calculated advice comes from the rules. The proposed target is the outcome after applying active constraints. Simulation only computes a target. The observed state is what the device reported at that time.",
		decision_no_target: "No target",
		plan: "Plan",
		control: "Control",
		savings: "Savings",
		settings: "Settings",
		diagnostics: "Diagnostics",
		shadow: "Shadow Mode · automatic control off",
		refresh: "Refresh",
		loading: "Connecting to Home Assistant…",
		error: "Connection failed. Retry or check Diagnostics.",
		empty: "No zones configured. Add sources and zones in Settings.",
		observed: "Measured history",
		predicted: "Prediction",
		forecast_missing: "No qualified prediction yet. Requires weather coverage and enough valid learning samples.",
		outside: "Outside",
		price: "Current tariff",
		presence: "Presence",
		shower: "Shower",
		vacation: "Vacation",
		unknown: "Unknown",
		yes: "Yes",
		no: "No",
		temperature: "Temperature",
		humidity: "Humidity",
		co2: "CO₂",
		voc: "VOC",
		desired: "Proposed target",
		actual: "Actual target",
		reason: "Reason",
		blocked: "Blocked by",
		override: "Temporary proposal",
		minutes: "Duration (minutes)",
		apply: "Apply",
		clear: "Clear override",
		save: "Save settings",
		search: "Search settings",
		export: "Export configuration",
		import_config: "Import configuration",
		reset: "Restore defaults",
		zone: "Zone",
		add: "Add zone",
		remove: "Remove",
		name: "Name",
		actuator: "Actuator",
		window: "Open window",
		select_options: "Select stages (low to high, comma separated)",
		number_min: "Number device minimum",
		number_max: "Number device maximum",
		area: "Area",
		device: "Device",
		duration: "Duration",
		coverage: "Observed intervals only; this is not a complete day total.",
		no_savings: "Savings are not established yet. Reference model and uncertainty need calibration; no financial claim is made.",
		consumption: "Observed consumption today",
		cost: "Known cost of observed intervals",
		reference: "Reference method",
		csv: "Download CSV",
		diagnostic_export: "Anonymous diagnostics",
		mode: "Mode",
		armed: "Physical authority",
		issues: "Source checks",
		events: "Decision and action log",
		safe: "Automatic control off",
		no_issues: "No configured-source issues detected.",
		no_events: "No action requests recorded.",
		now: "Now",
		source: "Source",
		help: "Information",
		unit: "Unit",
		recommended: "Initial value",
		allowed: "Allowed range",
		imported: "Configuration imported in Shadow Mode.",
		saved: "Settings saved. Physical authority remains disabled.",
		failed: "Request failed",
		confirm_reset: "Restore defaults? Source selections and zones will be cleared. History remains stored.",
		no_entry: "No loaded integration entry. Add the integration under Devices & services.",
		future: "Future",
		past: "Past",
		heat_loss: "Estimated sensible heat loss",
		drying: "Outdoor air is drier",
		model: "Thermal learning",
		samples: "samples",
		ready: "Ready",
		not_ready: "Not ready",
		table: "Observations and proposals",
		beta: "Beta · observe and validate",
		tariff_period: "Tariff validity",
		weather: "Available weather forecast",
		manual: "Existing manual override has priority.",
		default_name: "New zone",
		mode_notice: "Changing mode never arms physical control in this beta.",
		forecast_disclaimer: "Prediction is a simplified model, not an observed outcome. The band describes empirical rate spread.",
		reasons: {
			comfort: "Comfort period",
			night: "Night setback",
			away: "Confirmed absence",
			vacation: "Vacation",
			manual_override: "Manual override",
			summer: "Summer mode",
			open_window: "Open window",
			frost: "Frost protection",
			missing_temperature: "Temperature unavailable",
			air_quality: "Air quality priority",
			shower_or_humidity: "Shower, cooking or humidity demand",
			drying: "Drying in progress",
			dry: "Dry",
			base_ventilation: "Necessary base ventilation",
			missing_sensors: "Sensor failure fallback",
			boost_limit_check_sensors: "Boost timer limit: check sensors",
			minimum_switch_interval: "Minimum switching interval",
			shadow: "Shadow mode",
			monitoring: "Monitoring",
			paused: "Paused",
			not_armed: "Physical authority not granted",
			advice: "Advice",
			automatic: "Automatic",
			sensor_unavailable_or_stale: "Missing or stale measurement",
			competing_controller: "Another controller owns this actuator",
			entity: "Sensor or manual price",
			zonneplan: "Zonneplan · gas and electricity",
			zephyr: "ZEPHYR · all-in quarter prices",
			source_missing: "Source does not exist",
			source_unavailable: "Source unknown or unavailable",
			source_invalid: "Invalid value or unit",
			source_timestamp_invalid: "Invalid sample time",
			source_stale: "Last report too old",
			insufficient_sources: "Insufficient valid sources",
			analysis_only: "Observation only · excluded from control",
			simulation: "Simulation recorded",
			skipped: "Skipped",
			approval_required: "Awaiting choice",
			zephyr_current_price_missing: "ZEPHYR has no valid current price",
			zephyr_not_loaded_or_ambiguous: "No unique loaded ZEPHYR instance",
			zephyr_prices_invalid: "ZEPHYR price format unusable",
			notification_service_unavailable: "Phone notification service unavailable; use panel",
			notification_delivery_failed: "Phone notification failed; use panel",
			service_failed: "Service failed; authority revoked",
			source_jump: "Sudden measurement jump",
			source_flatline_suspected: "Unchanged for a long time; check source",
			source_outlier: "Outlier against agreeing peers",
			source_disagreement: "Sources disagree",
			shared_physical_source: "Same device; not counted twice",
			sustained_source_outage: "Sustained source outage",
			manual_control: "Manual control temporarily has priority",
			manual_user: "Manual user action",
			external_or_device: "External system or device control",
			none: "No external controller declared",
			unknown: "Unknown; review first",
			node_red: "Node-RED (declared)",
			other: "Other external system (declared)",
			observation_only: "Observation only",
			weekly_schedule: "Weekly schedule",
			predictive_start: "Learned preheating",
			predictive_stop: "Learned early stop",
			learning: "Learning",
			insufficient_response_samples: "More heating and cooling samples needed",
			insufficient_temperature_spread: "More temperature variation needed",
			model_not_identifiable: "Model parameters not yet identifiable",
			response_coefficients_unphysical: "Model does not yet satisfy physical constraints",
			heating: "Heating",
			loss: "Heat loss",
			wind_loss: "Wind-dependent loss",
			cloud_solar_proxy: "Solar proxy from clouds",
			insufficient_drying_samples: "More qualified drying observations needed",
			drying_conditions_changed: "Fan stage or observation coverage changed",
			drying_trend_unreliable: "No reliable drying trend yet",
			no_drying_episode: "No suitable wet episode yet",
			observed_drying: "Expected drying at current observed fan stage",
			shower_sensor: "Existing shower detection",
			humidity_inferred: "Inferred from humidity; shower not proven",
			observation_gap: "Observation gap",
			episode_timeout: "Episode exceeded four hours; check conditions",
			drying_slower_than_reference: "Drying slower than learned reference",
			ventilator_power_anomaly: "Abnormal power at the same fan stage",
			insufficient_complete_days: "Not enough complete comparable days",
			outliers_reduce_coverage: "Insufficient days after outlier checking",
			no_fit: "No usable reference model yet",
			nonpositive_slope: "Reference model not plausible yet",
			learn_stage_power_first: "Learning fan power by stage",
			phone: "Phone",
			panel: "Panel",
			pending: "Awaiting feedback",
			confirmed: "Actual target confirmed",
			unconfirmed: "Target not confirmed; check device",
			failed: "Service failed",
			authority_revoked: "Automatic authority will be revoked",
			existing_controllers_retained: "Existing controllers are retained",
			recorded_history_retained: "Recorded history is retained",
			learning_context_changed: "Model context changes; recalibration required",
			observe: "Observe only",
			planned_return: "Planned return",
			calendar: "Calendar",
			manual_operations: "Manual operations",
			manual_raised_with_advice: "Raised manually with advice",
			manual_raised_without_advice: "Raised manually without advice",
			proposals: "Advice proposals",
			accepted: "Accepted",
			expired: "No response / expired",
			external_journal_writer: "Another journal or export writer is active",
			export_outcome_uncertain: "Export receipt uncertain; verify worksheet",
			thermostat_program: "Thermostat programme",
			thermostat_program_off: "Thermostat programme · off",
			tariff_unavailable: "Tariff is not available yet",
			tariff_source_missing: "The selected tariff source is missing",
			tariff_unit_invalid: "The tariff source has an invalid unit",
			tariff_source_unavailable: "The tariff source is unavailable; no price is assumed",
			tariff_validity_unknown: "The tariff validity period is unknown or expired",
			tariff_value_invalid: "The tariff source has no valid amount",
			configured: "Configured presence source",
			person_with_motion: "Person with supporting motion",
			auto: "Automatic policy",
			cool: "Cool",
			off: "Off"
		},
		floor: "Floor",
		begane_grond: "Ground floor",
		eerste_verdieping: "First floor",
		zolder: "Attic",
		unassigned: "Unassigned",
		control_enabled: "Use this zone for control",
		control_zones: "Control using these zones",
		all_when_empty: "Empty selection: all enabled zones participate.",
		aggregation: "Combine sensors",
		mean: "Mean",
		median: "Median",
		minimum_sources: "Minimum valid sources",
		source_age_help: "Maximum age per source in seconds. Stale or invalid sources are excluded. The average requires a quorum of valid sources. A high local humidity or CO₂ peak retains priority.",
		date_example: "Example: 20 Dec 2026 08:00. Start and end required; nonexistent or ambiguous DST times are rejected.",
		panel_only: "Choices in this panel only",
		installed: "Installed",
		latest: "Latest",
		update_available: "Update available",
		up_to_date: "Up to date",
		version_unavailable: "Marketplace version check unavailable",
		release_notes: "Release notes",
		authority_help: "Authority applies to this session. Restart, mode or configuration changes revoke it. Notifications require Execute before control. Shadow test choices remain simulations.",
		authority_shadow: "Shadow Mode · simulation only",
		authority_without_notifications: "Physical control without notifications",
		authority_with_notifications: "Physical control with actionable notifications",
		active_authority: "Active choice",
		proposal: "Proposal",
		simulation: "Shadow test",
		simulate: "Simulate",
		execute: "Execute",
		skip: "Skip",
		expires: "Expires",
		test_notification: "Test actionable notification (simulation)",
		included: "Included",
		excluded: "Excluded",
		sample_age: "Sample age / allowed",
		electricity_zephyr: "Electricity · ZEPHYR",
		active_control_notice: "Physical control is enabled with the selected authority.",
		display_floor: "Display floor",
		all_floors: "All floors",
		source_confidence: "Source confidence (lowest)",
		manual_until: "Manual control until",
		next_target: "Next planned target",
		preheat_lead: "Preheat lead",
		response_model: "Room response",
		drying_model: "Drying model",
		completed_episodes: "completed wet episodes",
		learned_tail: "Learned drying time",
		forecast_validation: "Forecast validation",
		band_coverage: "Within uncertainty band",
		control_owner: "Controller/owner",
		reviewed: "Reviewed",
		not_reviewed: "Not reviewed",
		uncertain_targets: "Possible controllers",
		resume_program: "Resume program",
		sources_ready: "{valid} valid · at least {required} required",
		sources_insufficient: "Attention needed · {valid} valid · at least {required} required",
		source_overview: "Sources by room and floor",
		spread: "spread",
		practice: "Notification practice test",
		practice_help: "Use a zone notification test. Simulate and Skip never change devices. Let a test expire too. Phone interaction is verified only after a response arrives from the phone.",
		practice_sent: "Submitted to notification service",
		practice_accepted: "Simulation chosen",
		practice_skipped: "Skip chosen",
		practice_expired: "Expired proposal",
		not_tested: "Not tested",
		phone_delivery_meaning: "A successful notify call does not prove receipt on the phone. Panel and phone choices are recorded separately.",
		action_verification: "Proposed and observed execution",
		status: "Status",
		no_physical_actions: "No automatic device commands have been sent. Manual control is tracked separately.",
		shower_history: "Shower and wet episode history",
		peak: "Peak",
		drying_time: "Drying time",
		reference_comparison: "Consumption and reference",
		reference_help: "Only complete days with sufficient meter, weather and context coverage qualify. Reference training uses earlier days with comparable presence and comfort. A difference is not proven savings; without a reference consumption profile the euro difference remains unknown.",
		qualified_days: "qualified days",
		reference_difference: "Reference difference",
		reference_before: "Reference before",
		reference_band: "Reference uncertainty band",
		walk_forward: "Validation without future training data",
		days: "days",
		day: "Day",
		data_coverage: "Daily data coverage",
		meter_coverage: "Meter",
		weather_coverage: "Weather",
		context_coverage: "Presence/comfort",
		complete: "Complete",
		partial: "Partial",
		stage_power: "Observed power by ventilation stage",
		planning_and_ownership: "Weekly schedule, return and ownership",
		zone_calendar: "Calendar for this zone",
		calendar_policy: "Meaning of active calendar event",
		planned_return: "Planned return",
		return_target: "Return target",
		external_controller: "External controller",
		ownership_reviewed: "I reviewed this device’s controller ownership",
		calendar_help: "Observe-only is the default. An event means absence or comfort only when explicitly selected here. Dates use the Home Assistant timezone.",
		ownership_help: "Existing HA actions are checked by entity, group, device, area, floor and label. Declare Node-RED and other external systems yourself; unreviewed ownership blocks automatic control.",
		weekly_schedule: "Zone weekly schedule",
		add_schedule: "Add schedule interval",
		from: "From",
		until: "Until",
		mon: "Mon",
		tue: "Tue",
		wed: "Wed",
		thu: "Thu",
		fri: "Fri",
		sat: "Sat",
		sun: "Sun",
		setup_wizard: "Setup wizard",
		all_settings: "All settings",
		wizard_sources: "Sources",
		wizard_zones: "Rooms",
		wizard_owners: "Controllers",
		wizard_check: "Source checks",
		wizard_review: "Impact",
		wizard_unsaved: "The wizard proposes settings and enables nothing. Save explicitly to persist changes; automatic control remains off after saving.",
		discovered_rooms: "Discovered rooms and sources",
		no_candidates: "No suitable room sources found",
		previous: "Previous",
		next: "Next",
		items: "items",
		settings_impact: "Settings impact",
		preview_changes: "Preview changes",
		no_changes: "No changes",
		maintenance: "Maintenance and attention",
		no_maintenance: "No maintenance signals from available observations.",
		direct_thermostat: "Thermostat · manual control",
		direct_thermostat_help: "This card controls the existing thermostat directly when you change a setting. Automatic THERMIS control is separate. Manual changes take priority.",
		manual_temperature: "Manual target",
		set_existing_thermostat: "Set existing thermostat",
		water_consumption: "Water consumption and shower",
		household_water_help: "This is the whole-house water meter, not a dedicated shower measurement. The chart shows flow and both shower sources.",
		water_today: "Water today",
		water_flow: "Water flow",
		shower_status: "Shower text status",
		shower_detection: "Shower detection",
		groups: {
			notifications: "Notifications",
			general: "General",
			advanced: "Advanced",
			sources: "Sources",
			tariffs: "Tariffs",
			comfort: "Comfort and planning",
			model: "Learning and reference",
			zones: "Zones",
			ventilation: "Ventilation",
			drying: "Drying",
			air_quality: "Air quality",
			physics: "House and airflow",
			airflow: "Airflow",
			safety: "Safety",
			journal: "Gas journal and export",
			previous_model: "Compare previous models",
			arrival: "Arrival and previous thermostat programme",
			presence: "Presence",
			decision_log: "Decision log and spreadsheet",
			exclusions: "Control exclusions",
			airco: "AC"
		},
		airco: "AC"
	}
};
function J(e) {
	return e?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function Y(e, t, n = {}) {
	let r = (e) => {
		let n = e;
		for (let e of t.split(".")) {
			if (typeof n != "object" || !n) return;
			n = n[e];
		}
		return typeof n == "string" ? n : void 0;
	};
	return (r(Te[e]) ?? r(Te.en) ?? t).replace(/\{(\w+)\}/g, (e, t) => t in n ? String(n[t]) : e);
}
// src/settings-edit.ts
function Ee(e, t) {
	let n = e.trim().replace(/\s/g, "");
	if (!n || (n = (new Intl.NumberFormat(t).format(1.5).includes(",") ? "," : ".") == "," ? n.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".") : n.replace(/,(?=\d{3}(\D|$))/g, ""), !/^[-+]?\d*\.?\d+$/.test(n))) return null;
	let r = Number(n);
	return Number.isFinite(r) ? r : null;
}
function De(e, t) {
	if (!e || !/(Z|[+-]\d{2}:\d{2})$/.test(e)) return e;
	let n = new Date(e);
	if (!Number.isFinite(n.getTime())) return "";
	let r = Object.fromEntries(new Intl.DateTimeFormat("sv-SE", {
		timeZone: t,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).formatToParts(n).map((e) => [e.type, e.value]));
	return `${r.year}-${r.month}-${r.day}T${r.hour}:${r.minute}`;
}
// src/timeline.ts
function X(e, t, n, r, i, a = 900, o = 7200) {
	let s = [], c = [], l = null;
	for (let u of e) u.at < t || u.at > n || ((u.value === null || !Number.isFinite(u.value) || l !== null && u.at - l > o) && (c.length && s.push(c.join(" ")), c = []), u.value !== null && Number.isFinite(u.value) && c.push(`${((u.at - t) / (n - t) * a).toFixed(2)},${(180 - (u.value - r) / (i - r || 1) * 160).toFixed(2)}`), l = u.at);
	return c.length && s.push(c.join(" ")), s;
}
var Oe = class extends q {
	constructor(...e) {
		super(...e), this.history = [], this.forecast = [], this.zone = "", this.hours = 24, this.now = Date.now() / 1e3, this.metric = "temperature", this.locale = "en", this.timezone = "UTC", this.hover = "", this.plotWidth = 900;
	}
	static {
		this.properties = {
			history: { attribute: !1 },
			forecast: { attribute: !1 },
			zone: {},
			hours: { type: Number },
			now: { type: Number },
			metric: {},
			locale: {},
			timezone: {},
			hover: { state: !0 },
			plotWidth: { state: !0 }
		};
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
		this.styles = o`:host{display:block}svg{width:100%;height:auto;min-height:180px;overflow:visible}.measured{stroke:var(--z-charge,#1f5fc4);stroke-width:2.5;fill:none}.predicted{stroke:var(--z-charge,#1f5fc4);stroke-width:2;stroke-dasharray:6 5;fill:none}.setpoint{stroke:var(--z-export,#168979);stroke-width:2;fill:none}.heating{fill:var(--z-export,#168979);opacity:.28}.target{stroke:var(--z-deliver,#f0a04b);stroke-dasharray:3 5;fill:none}.band{fill:var(--z-charge,#1f5fc4);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}rect.event{fill:var(--z-charge,#1f5fc4);opacity:.10}.footer,.legend{font-size:12px;color:var(--z-muted)}.footer{min-height:1.5em}.legend{display:flex;flex-wrap:wrap;gap:8px 18px}.legend i{display:inline-block;width:20px;margin-right:5px;border-top:2px solid var(--z-charge,#1f5fc4);vertical-align:middle}.legend .setpoint-key{border-color:var(--z-export,#168979)}.legend .heating-key{border-top-width:7px;border-color:var(--z-export,#168979);opacity:.5}.legend .dash{border-top-style:dashed}.legend .goal{border-color:var(--z-deliver,#f0a04b);border-top-style:dashed}`;
	}
	render() {
		let e = this.plotWidth, t = this.locale.startsWith("nl"), n = (e, n) => t ? e : n, r = this.metric === "temperature", i = J(this.locale), a = this.history.filter((e) => e.zone === this.zone), o = this.now - this.hours * 3600, s = this.metric === "water_flow" ? [] : this.forecast.filter((e) => {
			let t = (Date.parse(e.at) / 1e3 - this.now) / 3600;
			return t > 0 && t <= Math.max(1, this.hours / 2);
		}), c = Math.max(this.now, ...s.map((e) => Date.parse(e.at) / 1e3)), l = a.some((e) => e.at >= o && typeof e.shower == "boolean"), u = a.some((e) => e.at >= o && e.shower_status), d = a.map((e) => ({
			at: e.at,
			value: this.metric === "temperature" ? e.temperature ?? null : this.metric === "water_flow" ? e.water_flow ?? null : e.humidity ?? null
		})), f = s.map((e) => ({
			at: Date.parse(e.at) / 1e3,
			value: (this.metric === "temperature" ? e.temperature : e.humidity) ?? null
		})), p = a.map((e) => ({
			at: e.at,
			value: this.metric === "temperature" ? e.desired : this.metric === "water_flow" ? null : e.humidity_target ?? null
		})), m = r ? a.map((e) => ({
			at: e.at,
			value: e.actual ?? null
		})) : [], h = this.metric === "temperature" ? s.map((e) => ({
			at: Date.parse(e.at) / 1e3,
			value: e.target
		})) : [], g = [
			...d,
			...p,
			...m,
			...f,
			...h,
			...s.flatMap((e) => [{
				at: Date.parse(e.at) / 1e3,
				value: e.low
			}, {
				at: Date.parse(e.at) / 1e3,
				value: e.high
			}])
		].filter((e) => e.at >= o && e.at <= c).flatMap((e) => e.value !== null && Number.isFinite(e.value) ? [e.value] : []), _ = g.length ? Math.floor(Math.min(...g) - 2) : 0, v = g.length ? Math.ceil(Math.max(...g) + 2) : 100, y = X(d, o, c, _, v, e, 300), b = d.filter((e) => e.at <= this.now && this.now - e.at <= 300).at(-1), x = X(b?.value != null && f.length ? [{
			at: this.now,
			value: b.value
		}, ...f] : f, o, c, _, v, e), S = X(p, o, c, _, v, e, 300), C = X(m, o, c, _, v, e, 300), w = r ? a.flatMap((e, t) => {
			let n = Math.max(o, e.at), r = Math.min(this.now, e.at + 180, a[t + 1]?.at ?? this.now);
			return e.heating === !0 && r > n ? [{
				from: n,
				to: r
			}] : [];
		}) : [], T = p.filter((e) => e.at <= this.now && this.now - e.at <= 300).at(-1), E = X(T?.value != null && h.length ? [{
			at: this.now,
			value: T.value
		}, ...h] : h, o, c, _, v, e), ee = y.length > 1 || d.some((e) => e.at >= o && e.at <= this.now && e.value === null), D = s.filter((e) => Date.parse(e.at) / 1e3 >= o && Date.parse(e.at) / 1e3 <= c), O = D.map((e) => ({
			at: Date.parse(e.at) / 1e3,
			value: e.high
		})).concat([...D].reverse().map((e) => ({
			at: Date.parse(e.at) / 1e3,
			value: e.low
		}))).map((t) => `${(t.at - o) / (c - o) * e},${180 - (t.value - _) / (v - _ || 1) * 160}`).join(" "), k = [];
		for (let e = 0; e < a.length; e++) {
			let t = a[e], n = Math.min(c, t.at + 180, a[e + 1]?.at ?? this.now);
			if (n <= o || t.at > c) continue;
			let r = k.at(-1), i = t.shower_status ?? null;
			r && r.shower === t.shower && r.status === i && t.at - r.end <= 300 ? r.end = n : k.push({
				at: Math.max(o, t.at),
				end: n,
				shower: t.shower,
				status: i
			});
		}
		let A = (e) => (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(this.locale, {
			timeZone: this.timezone,
			weekday: "short",
			hour: "2-digit",
			minute: "2-digit"
		}), j = u ? 285 : l ? 250 : 220, M = (e, t) => {
			let [n, r] = e.split(",");
			return e.includes(" ") ? z`<polyline class=${t} points=${e}/>` : z`<circle class=${t} cx=${n} cy=${r} r="1.5"/>`;
		};
		return R`<svg viewBox=${`-42 0 ${e + 80} ${j}`} role="img" aria-label=${this.metric === "temperature" ? n("Temperatuurgrafiek", "Temperature chart") : this.metric === "water_flow" ? n("Waterdebiet", "Water flow") : n("Luchtvochtigheid", "Humidity")} @pointerleave=${() => {
			this.hover = "";
		}} @pointermove=${(t) => {
			let s = t.currentTarget.getBoundingClientRect(), l = (t.clientX - s.left) / s.width * (e + 80) - 42, u = o + l / e * (c - o);
			if (r && u <= this.now) {
				let e = a.reduce((e, t) => !e || Math.abs(t.at - u) < Math.abs(e.at - u) ? t : e, void 0);
				if (!e || Math.abs(e.at - u) > 300) {
					this.hover = n("Geen waarneming op dit tijdstip", "No observation at this time");
					return;
				}
				let t = (e) => e == null ? "—" : new Intl.NumberFormat(this.locale, { maximumFractionDigits: 2 }).format(e) + " °C", r = e.reason ? Y(i, "reasons." + e.reason) : "", o = e.blocked && e.blocked !== e.reason && e.blocked !== "shadow" ? Y(i, "reasons." + e.blocked) : "";
				this.hover = [
					A(e.at),
					n("Gemeten", "Measured") + " " + t(e.temperature),
					n("Thermostaat stond op", "Thermostat set to") + " " + t(e.actual),
					n("Thermis adviseerde", "Thermis advised") + " " + t(e.desired),
					e.heating == null ? n("Cv-activiteit onbekend", "Heating activity unknown") : e.heating ? n("Cv verwarmde", "Heating active") : n("Cv verwarmde niet", "Heating inactive"),
					r,
					o
				].filter(Boolean).join(" · ");
				return;
			}
			let p = [...d, ...f].filter((e) => e.value !== null).sort((e, t) => Math.abs(e.at - u) - Math.abs(t.at - u))[0];
			this.hover = p ? `${A(p.at)} · ${p.value?.toFixed(1)} ${r ? "°C" : this.metric === "water_flow" ? "L/min" : "%"}` : "";
		}}>
   ${[
			0,
			1,
			2,
			3,
			4
		].map((t) => z`<line x1="0" x2=${e} y1=${20 + t * 40} y2=${20 + t * 40} stroke="currentColor" opacity=".07"/><text class="axis" x="-38" y=${24 + t * 40}>${(v - (v - _) * t / 4).toFixed(0)}</text>`)}
   ${a.filter((e) => e.at >= o && e.at <= c && (e.shower || !r && e.heating || e.presence === !1)).map((t) => z`<rect class="event" x=${(t.at - o) / (c - o) * e} y="20" width=${Math.max(1, 60 / (c - o) * e)} height="160"><title>${t.shower ? n("Douche", "Shower") : !r && t.heating ? n("Verwarming", "Heating") : n("Afwezig", "Away")} · ${A(t.at)}</title></rect>`)}
   ${w.map(({ from: t, to: r }) => z`<rect class="heating" x=${(t - o) / (c - o) * e} y="171" width=${(r - t) / (c - o) * e} height="9"><title>${n("Cv verwarmde", "Heating active")} · ${A(t)}–${A(r)}</title></rect>`)}
   ${O ? z`<polygon class="band" points=${O}/>` : ""}
   ${C.map((e) => M(e, "setpoint"))}${[...S, ...E].map((e) => M(e, "target"))}${y.map((e) => M(e, "measured"))}${x.map((e) => M(e, "predicted"))}
   <line class="now" x1=${(this.now - o) / (c - o) * e} x2=${(this.now - o) / (c - o) * e} y1="16" y2="185"/>
   ${(e < 500 ? [
			0,
			2,
			4
		] : [
			0,
			1,
			2,
			3,
			4
		]).map((t) => z`<text class="axis" x=${t * e / 4} y="207" text-anchor=${t === 0 ? "start" : t === 4 ? "end" : "middle"}>${A(o + (c - o) * t / 4)}</text>`)}
   ${l ? z`<text class="axis" x="-38" y="239">${n("Douche", "Shower")}</text>
   ${k.map((t) => z`<rect x=${(t.at - o) / (c - o) * e} y="226" width=${Math.max(1, (t.end - t.at) / (c - o) * e)} height="16" fill=${t.shower === !0 ? "#2082ad" : t.shower === !1 ? "#88918d" : "#ce9e30"} opacity=".55"><title>${t.shower === null ? n("Geen douchemeting", "Shower data missing") : t.shower ? n("Douche actief", "Shower active") : n("Douche uit", "Shower off")} · ${A(t.at)}</title></rect>`)}` : V}
   ${u ? z`<text class="axis" x="-38" y="263">Status</text>
   ${k.filter((e) => e.status).map((t) => z`<rect x=${(t.at - o) / (c - o) * e} y="250" width=${Math.max(1, (t.end - t.at) / (c - o) * e)} height="16" fill="#2082ad" opacity=".15"><title>${t.status} · ${A(t.at)}</title></rect>`)}` : V}
  </svg>
  <div class="legend">
   ${y.length ? R`<span><i></i>${n("Gemeten", "Measured")}</span>` : R`<span>${n("Geen metingen in deze periode", "No measurements in this period")}</span>`}
   ${C.length ? R`<span><i class="setpoint-key"></i>${n("Ingestelde thermostaattemperatuur", "Observed thermostat setpoint")}</span>` : V}
   ${S.length || E.length ? R`<span><i class="goal"></i>${n("Thermis-advies", "Thermis advice")}</span>` : V}
   ${w.length ? R`<span><i class="heating-key"></i>${n("Cv verwarmde", "Heating active")}</span>` : V}
   ${x.length ? R`<span><i class="dash"></i>${n("Voorspelling met onzekerheidsmarge", "Forecast with uncertainty band")}</span>` : V}
   ${ee ? R`<span>${n("Onderbreking: geldige metingen ontbreken", "Gap: valid measurements missing")}</span>` : V}
  </div>
  <div class="footer">${this.hover}</div>`;
	}
};
customElements.get("thermis-timeline") || customElements.define("thermis-timeline", Oe);
// src/manual-thermostat.ts
var ke = class extends q {
	constructor(...e) {
		super(...e), this.entity = "", this.value = null, this.error = "", this.busy = !1, this.nativeAttempted = !1;
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			entity: {},
			value: { state: !0 },
			error: { state: !0 },
			busy: { state: !0 }
		};
	}
	static {
		this.styles = o`:host{display:block;margin:16px 0}section{border:1px solid var(--z-border,#ddd);border-radius:16px;padding:20px;max-width:460px;margin:auto}h3{margin:0 0 10px}.temperature{font-size:30px;font-weight:600;margin:12px 0}p{line-height:1.5}label{display:block}input,button{font:inherit;padding:12px;border:1px solid var(--z-border,#ccc);border-radius:8px;background:var(--z-card,#fff);color:var(--z-text,#222);max-width:100%;box-sizing:border-box}input{width:100%;margin:8px 0}button{cursor:pointer;min-height:44px}.error{color:var(--z-bad-text,#a00)}.muted{color:var(--z-muted,#666);font-size:13px}`;
	}
	updated(e) {
		e.has("entity") && (this.value = null, this.native = void 0, this.nativeAttempted = !1), this.native ? this.native.hass = this.hass : !this.nativeAttempted && this.entity && this.loadNative();
	}
	async loadNative() {
		this.nativeAttempted = !0;
		let e = window;
		if (e.loadCardHelpers) try {
			let t = (await e.loadCardHelpers()).createCardElement({
				type: "thermostat",
				entity: this.entity
			});
			this.native = t, this.native.hass = this.hass, this.requestUpdate();
		} catch {
			this.native = void 0;
		}
	}
	async apply() {
		let e = this.hass?.states[this.entity], t = this.value, n = Number(e?.attributes.min_temp ?? 5), r = Number(e?.attributes.max_temp ?? 35);
		if (!(this.busy || !e || ["unknown", "unavailable"].includes(e.state) || !Number.isFinite(n) || !Number.isFinite(r) || !this.entity.startsWith("climate.") || t === null || !Number.isFinite(t) || t < n || t > r)) {
			this.busy = !0, this.error = "";
			try {
				await this.hass?.callWS({
					type: "call_service",
					domain: "climate",
					service: "set_temperature",
					service_data: {
						entity_id: this.entity,
						temperature: t
					}
				});
			} catch (e) {
				this.error = String(e.message ?? e);
			} finally {
				this.busy = !1;
			}
		}
	}
	render() {
		let e = J(this.hass?.language), t = (t) => Y(e, t), n = this.hass?.states[this.entity], r = !n || ["unknown", "unavailable"].includes(n.state), i = this.value ?? Number(n?.attributes.temperature ?? 20);
		return R`<section><h3>${t("direct_thermostat")}</h3><details><summary style="cursor:pointer" aria-label="Info">ⓘ</summary><p class="muted">${t("direct_thermostat_help")}</p></details>${this.native ? this.native : R`<p>${String(n?.attributes.friendly_name ?? this.entity)}</p><div class="temperature">${Number.isFinite(i) ? i.toLocaleString(e) : "—"} °C</div><p>${t("actual")}: ${String(n?.attributes.current_temperature ?? "—")} °C</p><form @submit=${(e) => {
			e.preventDefault(), this.apply();
		}}><label>${t("manual_temperature")}<input type="number" step=${Number(n?.attributes.target_temp_step ?? .5)} min=${Number(n?.attributes.min_temp ?? 5)} max=${Number(n?.attributes.max_temp ?? 35)} .value=${String(i)} ?disabled=${r || this.busy} @input=${(e) => this.value = Number(e.target.value)}></label><button ?disabled=${r || this.busy}>${t("set_existing_thermostat")}</button></form>`}${this.error ? R`<p class="error" role="alert">${this.error}</p>` : V}</section>`;
	}
};
customElements.get("thermis-manual-thermostat") || customElements.define("thermis-manual-thermostat", ke);
// src/panel.ts
var Z = "thermis";
function Q(e, t, n) {
	let r = URL.createObjectURL(new Blob([t], { type: n })), i = document.createElement("a");
	i.href = r, i.download = e, i.click(), setTimeout(() => URL.revokeObjectURL(r), 2e3);
}
var Ae = class extends q {
	constructor(...e) {
		super(...e), this.narrow = !1, this.view = "plan", this.entry = "", this.error = "", this.draft = {}, this.query = "", this.hours = 24, this.notice = "", this.busy = !1, this.selectedControl = "shadow", this.floorFilter = "", this.wizardStep = -1, this.settingsSection = "general", this.controlEdited = !1, this.fetching = !1;
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			narrow: { type: Boolean },
			panel: { attribute: !1 },
			data: { state: !0 },
			view: { state: !0 },
			entry: { state: !0 },
			error: { state: !0 },
			settingsView: { state: !0 },
			draft: { state: !0 },
			query: { state: !0 },
			hours: { state: !0 },
			notice: { state: !0 },
			busy: { state: !0 },
			selectedControl: { state: !0 },
			floorFilter: { state: !0 },
			wizardStep: { state: !0 },
			impact: { state: !0 },
			setupView: { state: !0 },
			settingsSection: { state: !0 }
		};
	}
	get lang() {
		return J(this.hass?.language);
	}
	tr(e) {
		return Y(this.lang, e);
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
		return this.hass.callWS({
			type: "thermis/" + e,
			...this.entry ? { entry_id: this.entry } : {},
			...t
		});
	}
	async load() {
		if (this.hass && !this.fetching) {
			this.fetching = !0;
			try {
				if (!this.entry) {
					let e = await this.ws("read");
					this.entry = e.entries[0]?.id ?? "";
				}
				if (!this.entry) {
					this.error = this.tr("no_entry");
					return;
				}
				this.data = await this.ws("read"), this.floorFilter && !this.data.zones.some((e) => !e.excluded && e.floor === this.floorFilter) && (this.floorFilter = ""), this.view === "airco" && !this.data.airco?.enabled && (this.view = "plan"), this.controlEdited || (this.selectedControl = this.data.control ?? "shadow"), this.error = "";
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
			let n = await this.ws("mutate", {
				action: e,
				data: t
			});
			e === "control" && (this.controlEdited = !1), this.notice = n.blocked ? this.reason(n.blocked) : this.tr("saved"), await this.load(), this.view === "settings" && await this.loadSettings();
		} catch (e) {
			this.error = String(e.message ?? e);
		} finally {
			this.busy = !1;
		}
	}
	change(e, t) {
		this.impact = void 0, this.draft = {
			...this.draft,
			[e]: t
		};
	}
	zones() {
		return this.draft.zones ?? [];
	}
	updateZone(e, t, n) {
		this.change("zones", this.zones().map((r, i) => i === e ? {
			...r,
			[t]: n
		} : r));
	}
	static {
		this.styles = [
			we,
			o`
 :host{display:block;background:var(--z-bg);color:var(--z-text);font-family:var(--z-font);min-height:100vh;--accent:#bd5620;--tint:#fff2e9}*{box-sizing:border-box}main{max-width:1440px;margin:auto;padding:28px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h1,h2,h3{font-family:var(--z-font-head);margin:0 0 12px}h1{font-size:30px;letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}p{line-height:1.55}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:7px}.badge{display:inline-flex;align-items:center;gap:8px;background:var(--z-card);border:1px solid var(--z-border);border-radius:24px;padding:8px 13px;font-size:12px}.badge::before{content:'';width:7px;height:7px;background:var(--accent);border-radius:50%}nav{display:flex;gap:4px;padding:6px;border:1px solid var(--z-border);border-radius:14px;background:var(--z-card);margin-bottom:26px;overflow:auto}button{font:inherit;cursor:pointer;border:1px solid var(--z-border);border-radius:9px;background:var(--z-card);color:var(--z-text);padding:10px 15px;min-height:42px}button:hover{border-color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}nav button{flex:1;border:0;white-space:nowrap}nav button.active,.primary{background:var(--accent);color:white}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.metric .value{font-family:var(--z-font-head);font-size:30px;letter-spacing:-1px;margin:12px 0}.muted{color:var(--z-muted);font-size:13px}.row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.actions{display:flex;flex-wrap:wrap;gap:8px}.pill{border-radius:8px;padding:5px 9px;background:var(--z-info-bg);font-size:12px}.legend{display:flex;gap:18px;font-size:12px;color:var(--z-muted);flex-wrap:wrap}.line{display:inline-block;width:25px;border-top:3px solid var(--accent);margin-right:6px}.dash{border-top-style:dashed}.banner{border-left:3px solid var(--accent);background:var(--z-card);padding:12px 16px;border-radius:8px;margin-bottom:18px}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:12px 9px;border-bottom:1px solid var(--z-border)}th{color:var(--z-muted);font-weight:500}.table-scroll{overflow:auto}input,select{font:inherit;background:var(--z-bg);color:var(--z-text);border:1px solid var(--z-border);border-radius:8px;padding:10px;min-height:42px;max-width:100%;width:100%}input[type=checkbox]{width:22px;min-height:22px;accent-color:var(--accent)}label{display:block;font-size:13px;line-height:1.5}.field{display:grid;grid-template-columns:minmax(180px,1fr) minmax(160px,1fr) 32px;gap:16px;align-items:start;padding:15px 0;border-bottom:1px solid var(--z-border)}details{position:relative}summary{cursor:pointer;list-style:none;border:1px solid var(--z-border);border-radius:50%;width:25px;height:25px;text-align:center;line-height:23px;font-weight:bold}details p{background:var(--z-info-bg);padding:14px;border-radius:10px;font-size:13px}details[open]{grid-column:1/-1}details[open] p{width:100%}.zone-editor{border:1px solid var(--z-border);border-radius:12px;padding:16px;margin:16px 0}.zone-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.search{max-width:460px;margin:16px 0}.empty{padding:40px 20px;text-align:center;color:var(--z-muted)}footer{color:var(--z-muted);font-size:11px;margin-top:24px}.good{color:var(--z-good-text)}.source-ok{color:var(--z-good-text);font-weight:600}.source-attention{color:var(--z-bad-text);font-weight:600}.reset-field{min-height:28px;padding:2px 6px;font-size:12px;border:0;text-decoration:underline}.owner-details>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.automatic-advice{border-left:3px solid var(--z-border);padding-left:12px;margin:18px 0}.control-row{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.control-row label{min-width:120px}.stat{display:flex;justify-content:space-between;gap:20px;padding:10px 0;border-bottom:1px solid var(--z-border)}.preview{color:var(--accent)}a{color:var(--accent)}.source-summary summary{width:auto;height:auto;border-radius:8px;text-align:left;padding:8px;line-height:1.5}.zone-fields small{display:block}select[multiple]{min-height:110px}.field>*{min-width:0;overflow-wrap:anywhere}.advanced-zone{margin-top:16px}.advanced-zone>summary{width:auto;height:auto;border-radius:8px;padding:8px;text-align:left}.schedule-row{border:1px solid var(--z-border);border-radius:8px;padding:12px;margin:12px 0}.schedule-row .actions label{display:flex;align-items:center;gap:6px}
 @media(max-width:700px){main{padding:18px 14px 40px}header{align-items:flex-start;flex-direction:column}h1{font-size:26px}.card{padding:17px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.metric .value{font-size:24px}nav button{padding:10px}.field{grid-template-columns:1fr 32px}.field>label{grid-column:1}.field>input,.field>select,.field>div,.field>ha-selector{grid-column:1}.field>details{grid-column:2;grid-row:auto}.badge{font-size:11px}.row{align-items:flex-start}}
 .learning-room{min-width:0;padding:16px;border:1px solid var(--z-border);border-radius:12px}
 .learning-room dl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:10px 14px;font-size:14px}
 .learning-room dt{color:var(--z-muted)}.learning-room dd{margin:0;overflow-wrap:anywhere}
 .learning-room details{margin-top:12px}.learning-room li{margin:6px 0}
 .learning-actions{border-top:1px solid var(--z-border);padding-top:12px}.learning-actions p{margin:8px 0}
 .learning-actions button{margin:4px 0 0 6px}
 .explain{margin:8px 0;color:var(--z-muted)}.explain summary{list-style:none;display:grid;place-items:center;cursor:pointer;width:26px;height:26px;border:1px solid currentColor;border-radius:50%;font-weight:700}
 .explain p{max-width:70ch;line-height:1.55}.review,.day{border-top:1px solid var(--z-border);padding:14px 0;overflow-wrap:anywhere}.review{display:grid;gap:6px;justify-items:start}.review small,.day small{color:var(--z-muted)}
 details>summary:not([aria-label]){width:auto;height:auto;line-height:1.5;border:0;border-radius:0;text-align:left}
 .day summary,.measure{display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer}.day summary span:before{content:'▸  '}.day[open] summary span:before{content:'▾  '}.measure{margin-top:12px;cursor:auto}.measure meter{min-width:30px;flex:1;max-width:280px}.accept{margin-top:12px;white-space:normal}
 @media(max-width:360px){.grid{grid-template-columns:1fr}}
 `,
			Se
		];
	}
	render() {
		let e = this.data;
		return R`<header class="app-header"><div class="brand">${xe(Z)}<h1>${Z.toUpperCase()}</h1></div><nav class="app-tabs" aria-label="Navigation">${[
			"plan",
			"control",
			"airco",
			"savings",
			"decision_history",
			"settings",
			"diagnostics"
		].filter((t) => t !== "airco" || e?.airco?.enabled).map((e) => R`<button class=${this.view === e ? "active" : ""} aria-current=${this.view === e ? "page" : V} @click=${() => {
			this.notice = "", this.view = e;
		}}>${e === "control" ? this.lang === "nl" ? "Thermostaat" : "Thermostat" : this.tr(e)}</button>`)}</nav><div class="header-tools"><span class="header-status" title=${e?.armed ? this.reason(e.mode) : this.tr("shadow")}>${this.headerStatus(e)}</span><button class="header-refresh" aria-label=${this.tr("refresh")} @click=${() => this.load()}>↻</button><details class="version-details"><summary aria-label=${this.lang === "nl" ? "Versie en updates" : "Version and updates"}>v${e?.version ?? "—"}</summary><div class="version-popover"><strong>${Z.toUpperCase()}</strong><p>${this.tr("beta")}</p>${this.versionCheck()}</div></details></div></header><main>
  ${this.error ? R`<p class="error" role="alert">${this.tr("failed")}: ${this.error}</p>` : V}${this.notice ? R`<p class="banner" role="status">${this.notice}</p>` : V}
  ${e ? this.view === "plan" ? this.plan(e) : this.view === "control" ? this.control(e) : this.view === "airco" ? R`<thermis-airco-page .hass=${this.hass} .data=${e.airco} .locale=${this.lang} .timezone=${e.timezone ?? "Europe/Amsterdam"} @airco-action=${(e) => this.mutate(e.detail.action, e.detail.data)}></thermis-airco-page>` : this.view === "savings" ? this.savings(e) : this.view === "decision_history" ? this.decisionLogView(e) : this.view === "settings" ? this.settings() : this.diagnostics(e) : R`<p class="empty">${this.tr("loading")}</p>`}
  <footer>${Z.toUpperCase()} · ${this.headerStatus(e)} · ${e?.at ? new Date(e.at).toLocaleString(this.lang) : ""}</footer></main>`;
	}
	headerStatus(e) {
		let t = e?.armed ? e.control === "without_notifications" ? "Auto" : this.lang === "nl" ? "Op toestemming" : "Approval" : "Shadow", n = e?.airco?.control === "without_notifications" ? "Auto" : e?.airco?.control === "with_notifications" ? this.lang === "nl" ? "Op toestemming" : "Approval" : "Shadow";
		return e?.airco?.enabled ? `CV: ${t} · Airco: ${n}` : t === "Shadow" ? "Shadow Mode" : t;
	}
	priceCard(e) {
		let t = this.lang === "nl", n = e.price_info;
		return R`<div class="card metric"><span class="muted">${t ? "Gastarief · all-in" : "Gas tariff · all-in"}</span><div class="value">${this.num(e.price, "€/m³")}</div><small>${t ? "Bron" : "Source"}: ${n?.source && n.source !== "manual" ? this.entityName(n.source) : t ? "Handmatig ingesteld" : "Manually configured"}</small>${e.price === null ? R`<p class="error">${this.reason(n?.reason ?? "tariff_unavailable")}</p>` : n?.valid_to ? R`<p class="muted">${t ? "Geldig tot" : "Valid until"} ${this.clock(n.valid_to)}</p>` : V}</div>`;
	}
	metric(e, t, n = "") {
		return R`<div class="card metric"><span class="muted">${e}</span><div class="value">${typeof t == "boolean" ? this.bool(t) : this.num(t, n)}</div></div>`;
	}
	journalView(e) {
		let t = e.journal;
		if (!t) return V;
		let n = t.today, r = (e, t) => this.lang === "nl" ? e : t;
		return R`<section class="card"><h2>${r("Gasdagboek en overdracht", "Gas journal and migration")}</h2>${this.info(r("Gemeten verbruik, conservatieve classificatie en comfort. Vaste referentie- en woningmodellen blijven voorlopig; verschillen zijn geen bewezen besparing. Definitieve historische records blijven ongewijzigd.", "Measured consumption, conservative classification and comfort. Fixed reference and dwelling models remain provisional; differences are not proven savings. Final historical records remain unchanged."))}<p>${r("Eigen dagboek", "Owned journal")}: ${this.bool(t.enabled)} · ${r("Export", "Export")}: ${this.bool(t.export_enabled)}${t.external_writers.length ? R` · ${r("Wacht op andere schrijvers", "Waiting for other writers")}: ${t.external_writers.map((e) => this.entityName(e)).join(", ")}` : V}</p>
 ${n ? R`<div class="grid">${this.metric(r("Gas vandaag", "Gas today"), n.verbruik_m3, "m³")}${this.metric(r("Variabele kosten", "Variable cost"), n.kosten_variabel_eur, "€")}${this.metric(r("Verwarming", "Heating"), n.verwarming_m3, "m³")}${this.metric(r("Douche", "Shower"), n.douche_m3, "m³")}${this.metric(r("Overig tapwater", "Other hot water"), n.tapwater_overig_m3, "m³")}${this.metric(r("Onbekend", "Unknown"), n.onbekend_m3, "m³")}</div><div class="zone-fields">${[
			[
				"comfort_graaduren",
				"Comforttekort",
				"Comfort deficit",
				"K·h"
			],
			[
				"minuten_onder_comfort",
				"Onder comfort",
				"Below comfort",
				"min"
			],
			[
				"warmtevraag_min",
				"Warmtevraag",
				"Heat demand",
				"min"
			],
			[
				"warmtevraag_cycli",
				"Warmtecycli",
				"Heat cycles",
				""
			],
			[
				"korte_cycli",
				"Korte cycli",
				"Short cycles",
				""
			],
			[
				"max_cyclus_min",
				"Langste cyclus",
				"Longest cycle",
				"min"
			],
			[
				"retour_gem_verwarming",
				"Gemiddelde CV-retour",
				"Mean heating return",
				"°C"
			],
			[
				"meetdekking",
				"Meetdekking volledige dag",
				"Full-day coverage",
				"%"
			],
			[
				"referentie_m3",
				"Vorige vaste referentie",
				"Previous fixed reference",
				"m³"
			],
			[
				"gesimuleerd_m3",
				"Vorige woningmodelsimulatie",
				"Previous dwelling simulation",
				"m³"
			]
		].map(([e, t, i, a]) => R`<div class="stat"><span>${r(t, i)}</span><strong>${this.num(n[e], a)}</strong></div>`)}</div>` : V}
 ${t.annual ? R`<p>${r("Overgenomen jaarteller", "Imported annual counter")} ${t.annual.year}: <strong>${this.num(t.annual.gas, "m³")}</strong> · ${r("Dekking vóór de overdracht is niet opnieuw vastgesteld.", "Coverage before migration has not been re-established.")}</p>` : V}${t.tomorrow ? R`<p>${r("Weersverwachting morgen", "Tomorrow forecast")}: ${this.num(t.tomorrow.mean, "°C")} · ${r("Vaste referentie (voorlopig)", "Fixed reference (provisional)")}: ${this.num(t.tomorrow.reference_m3, "m³")}</p>` : V}<h3>${r("Dag- en maandrecords", "Daily and monthly records")}</h3><div class="table-scroll"><table><thead><tr><th>${r("Periode", "Period")}</th><th>${r("Status", "Status")}</th><th>m³</th><th>€</th><th>${r("Referentie", "Reference")}</th><th>${r("Simulatie", "Simulation")}</th><th>${r("Dekking", "Coverage")}</th><th>Export</th></tr></thead><tbody>${[...t.records, ...t.months].sort((e, t) => String(t.record_id).localeCompare(String(e.record_id))).slice(0, 100).map((e) => {
			let n = String(e.record_id), i = t.delivery[n];
			return R`<tr><td>${String(e.datum ?? e.maand ?? n)}</td><td>${String(e.status ?? "—")}</td><td>${this.num(e.verbruik_m3)}</td><td>${this.num(e.kosten_variabel_eur)}</td><td>${this.num(e.referentie_m3)}</td><td>${this.num(e.gesimuleerd_m3)}</td><td>${this.num(e.meetdekking, "%")}</td><td>${i?.status ?? "—"}${this.hass?.user?.is_admin && ["uncertain", "inflight"].includes(i?.status ?? "") ? R`<button @click=${() => {
				confirm(r("Controleer eerst in Google Sheets dat dit record al is ontvangen. Daarna wordt het lokaal als geëxporteerd gemarkeerd.", "First verify in Google Sheets that this record was received. Then it is marked exported locally.")) && this.mutate("journal_delivery", {
					record_id: n,
					choice: "already_exported"
				});
			}}>${r("Ontvangst bevestigd", "Receipt verified")}</button><button @click=${() => {
				confirm(r("Alleen opnieuw proberen nadat je in Google Sheets hebt vastgesteld dat dit record ontbreekt. Een verkeerde keuze kan een dubbele rij maken.", "Retry only after verifying that this record is missing in Google Sheets. An incorrect choice can create a duplicate row.")) && this.mutate("journal_delivery", {
					record_id: n,
					choice: "retry_after_verification"
				});
			}}>${r("Ontbreekt · opnieuw proberen", "Missing · retry")}</button>` : V}</td></tr>`;
		})}</tbody></table></div>
 ${t.migration_metadata ? R`<details><summary>${r("Overgenomen uitvoeringsstatus", "Imported execution status")}</summary>${Object.entries(t.migration_metadata).map(([e, t]) => R`<p>${this.reason(e)}: ${t ?? "—"}</p>`)}</details>` : V}<h3>${r("Advies en handbediening", "Advice and manual operation")}</h3><div class="zone-fields">${Object.entries(t.counters).map(([e, t]) => R`<div class="stat"><span>${this.reason(e)}</span><strong>${this.num(t)}</strong></div>`)}</div><p>${r("Laatste export", "Last export")}: ${t.last_success ? this.clock(t.last_success) : "—"} · ${r("Laatste fout", "Last error")}: ${t.last_error ?? "—"}</p><p>${r("Validatie", "Validation")}: ${t.validation.status}${t.validation.issues.length ? " · " + t.validation.issues.map((e) => this.reason(e)).join(", ") : ""}</p><div class="actions"><button @click=${() => Q("thermis-journal.json", JSON.stringify(t, null, 2), "application/json")}>${r("Dagboek downloaden", "Download journal")}</button><button @click=${async () => {
			try {
				Q("thermis-day-month-records.csv", (await this.ws("read", { view: "journal_csv" })).csv, "text/csv");
			} catch (e) {
				this.error = String(e);
			}
		}}>CSV</button></div>
 ${this.hass?.user?.is_admin ? R`<h3>${r("Ontbrekende dag reconstrueren", "Reconstruct a missing day")}</h3>${this.info(r("Een reconstructie uit Recorder blijft voorlopig. Definitieve records worden nooit overschreven; ontbrekende dekking of tarieven worden niet ingevuld.", "A reconstruction from Recorder remains provisional. Final records are never overwritten; missing coverage or prices are not invented."))}<form class="control-row" @submit=${(e) => {
			e.preventDefault();
			let t = new FormData(e.target);
			this.mutate("journal_repair", { day: String(t.get("day")) });
		}}><label>${r("Datum", "Date")}<input type="date" name="day" required></label><button ?disabled=${this.busy}>${r("Dag reconstrueren", "Reconstruct day")}</button></form><h3>${r("Ontbrekende graaddagen aanvullen", "Fill missing degree days")}</h3>${this.info(r("Bestaande externe statistiek-ID’s blijven behouden. Alleen ontbrekende dagen toevoegen; geen bestaande statistieken overschrijven.", "Existing external statistic IDs are retained. Add missing days only; never overwrite existing statistics."))}<form class="control-row" @submit=${(e) => {
			e.preventDefault();
			let t = new FormData(e.target);
			this.mutate("journal_degree_days", { from_day: String(t.get("day")) });
		}}><label>${r("Vanaf", "From")}<input type="date" name="day" required></label><button ?disabled=${this.busy}>${r("Ontbrekende dagen aanvullen", "Fill missing days")}</button></form>` : V}</section>`;
	}
	zoneInsights(e) {
		let t = this.lang === "nl", n = (e, n) => t ? e : n, r = e.samples?.temperature, i = e.environment_model, a = e.forecast_validation, o = r?.sources.length && r.value === null, s = e.owners, c = s?.owners.map((e) => this.entityName(e)) ?? [], l = !e.actuator || e.control_enabled === !1 ? n("Alleen meten", "Observation only") : c.length ? n("Bestaande regeling actief", "Existing controller active") : s?.blocked ? n("Overname geblokkeerd", "Handover blocked") : n("Regeling gecontroleerd", "Controller reviewed");
		return R`
   ${o ? R`<p class="source-attention">${n("Temperatuur ontbreekt", "Temperature missing")} · ${r?.valid_sources}/${r?.required_sources} ${n("benodigde sensoren.", "required sensors.")}</p>` : V}
   ${e.manual_hold ? R`<p>${this.tr("manual_until")} ${this.clock(e.manual_hold.until * 1e3)}
    ${this.hass?.user?.is_admin ? R`<button ?disabled=${this.busy} @click=${() => this.mutate("resume_zone", { zone: e.id })}>${this.tr("resume_program")}</button>` : V}</p>` : V}
   <details class="source-summary"><summary>${n("Model en regeling", "Model and control")}</summary>
    ${i ? R`<p><b>${this.tr("response_model")}</b> · ${this.reason(i.reason)} · ${i.samples ?? 0} ${this.lang === "nl" ? "metingen" : this.tr("samples")}
     ${i.features?.length ? " · " + i.features.map((e) => this.reason(e)).join(", ") : ""}</p>` : V}
    ${a ? R`<p>${a.samples ? R`${this.tr("forecast_validation")} · ${a.samples} ${this.lang === "nl" ? "metingen" : this.tr("samples")} · ${n("Gemiddelde afwijking", "Mean absolute error")} ${this.num(a.mae, a.unit)} · ${this.tr("band_coverage")} ${this.num(a.band_coverage === null ? null : a.band_coverage * 100, "%")}` : n("Nog geen voorspelling met een latere meting kunnen vergelijken.", "No issued forecast has been matched with a later measurement yet.")}</p>` : V}
    ${s ? R`<p><b>${l}</b>${c.length ? " · " + c.join(", ") : ""}
     ${s.blocked && e.actuator ? R`<button @click=${() => this.view = "diagnostics"}>${this.tr("diagnostics")}</button>` : V}</p>` : V}
    ${e.planning?.next ? R`<p>${this.tr("next_target")} · ${this.clock(e.planning.next.at)} · ${this.num(e.planning.next.target, "°C")}
     ${e.planning.lead_minutes == null ? "" : " · " + this.tr("preheat_lead") + " " + this.num(e.planning.lead_minutes, "min")}</p>` : V}
    ${e.planning?.advice_estimate ? R`<p>${n("Opwarmadvies (schatting)", "Warm-up advice (estimate)")} · ${this.num(e.planning.advice_estimate.warming_minutes, "min")} · ${this.num(e.planning.advice_estimate.gas_m3, "m³")} · ${this.num(e.planning.advice_estimate.cost_eur, "€")}</p>` : V}
   </details>`;
	}
	openLearningSettings(e) {
		this.settingsSection = e, this.query = "", this.wizardStep = -1, this.view = "settings";
	}
	learningCard(e) {
		return e.length ? R`<section class="card learning-card">
   <h2>${this.tr("learning.title")}</h2>
   <div class="grid">${e.map((e) => {
			let t = e.environment_model, n = this.lang === "nl", r = n ? {
				heating: "Opwarming",
				loss: "Warmteverlies",
				wind_loss: "Windverlies",
				cloud_solar_proxy: "Zonnewinst",
				simple: "Eenvoudig model",
				environment: "Woningmodel"
			} : {
				heating: "Heating",
				loss: "Heat loss",
				wind_loss: "Wind loss",
				cloud_solar_proxy: "Solar gain",
				simple: "Simple model",
				environment: "Home model"
			}, i = e.model_scores?.environment, a = e.model_scores?.[e.forecast_model ?? "environment"] ?? e.forecast_validation, o = e.decision?.blocked, s = !e.actuator || e.control_enabled === !1 ? n ? "Alleen analyse" : "Analysis only" : !e.owners || e.owners.blocked || !e.owners.reviewed || e.owners.external !== "none" ? n ? "Controleer eigenaar en andere regelaars" : "Review ownership and other controllers" : o ? this.reason(o) : this.data?.armed && this.data.control === "without_notifications" ? n ? "Automatisch actief" : "Automatic control active" : n ? "Niet vrijgegeven" : "Not armed", c = t?.progress, l = e.forecast_status, u = e.samples?.temperature, d = e.samples?.humidity, f = u?.value == null || !!(d?.sources.length && d.value == null), p = l === "weather_missing", m = e.forecast.length > 0, h = !t?.ready || !m || !a?.ready, g = l ? this.tr("learning.forecast_reasons." + l) : "", _ = this.hass?.user?.is_admin;
			return R`<article class="learning-room">
     <h3>${e.name || e.id}</h3>
     <dl>
      <dt>${this.tr("learning.sources")}</dt>
      <dd>${this.num(u?.value ?? e.temperature, "°C")}${d?.sources.length ? R` · ${this.num(d.value, "%")}` : V}</dd>
      <dt>${this.tr("learning.model")}</dt>
      <dd>${this.tr(t?.ready ? "learning.ready" : "learning.collecting")}${c ? R` · ${Y(this.lang, "learning.intervals", {
				count: c.intervals.observed,
				minimum: c.intervals.required
			})}` : V}</dd>
      ${t?.reason && !t.ready ? R`<dt>${this.tr("reason")}</dt><dd>${this.reason(t.reason)}</dd>` : V}
      <dt>${n ? "Zelfstandig regelen" : "Automatic control"}</dt>
      <dd>${s} · ${n ? "Na herstart opnieuw vrijgeven" : "Re-arm after restart"}</dd>
      <dt>${n ? "Controle huidig advies" : "Current proposal check"}</dt>
      <dd>${e.control_check?.would_send ? n ? "Uitvoerbaar bij vrijgave" : "Eligible if armed" : e.control_check?.blocked ? this.reason(e.control_check.blocked) : n ? "Geen toetsbaar advies" : "No proposal to check"}</dd>
      <dt>${n ? "Woningmodel getoetst" : "Home model validation"}</dt>
      <dd>${t?.ready && i?.ready && e.forecast_model === "environment" ? n ? "Voldoende vergelijkingen" : "Sufficient comparisons" : n ? "Nog onvoldoende bewijs" : "Insufficient evidence"}</dd>
      <dt>${n ? "Meetvenster" : "Measurement window"}</dt>
      <dd>10–15 min${t?.tau_seconds == null ? V : R` · ${n ? "Thermische tijdconstante" : "Thermal time constant"} ${t.tau_seconds / 60} min`}</dd>
      ${t?.violations?.length ? R`<dt>${n ? "Afgekeurde waarden" : "Rejected values"}</dt><dd>
       <details><summary>${r[t.violations[0].feature]} · ${n ? "bekijk grenzen" : "show limits"}</summary>
       ${t.violations.map((e) => R`<p>${e.features.map((e) => r[e]).join(" + ")} · τ ${e.tau_minutes} min<br>
        ${r[e.feature]} = ${e.value?.toPrecision(4) ?? "—"} · 0 ${["loss", "heating"].includes(e.feature) ? "<" : "≤"} x ≤ ${e.maximum}</p>`)}
       </details></dd>` : V}
      <dt>${this.tr("learning.forecast")}</dt>
      <dd>${this.tr(m ? "learning.available" : "learning.waiting")}${!m && g && g !== "learning.forecast_reasons." + l ? R` · ${g}` : V}</dd>
      ${e.model_scores ? Object.entries(e.model_scores).map(([t, i]) => R`
       <dt>${r[t]}${e.forecast_model === t ? n ? " · in gebruik" : " · in use" : ""}</dt>
       <dd>${i.samples} / 30 · ${i.mae == null ? this.tr("learning.validation_empty") : Y(this.lang, "learning.validation_error", { error: this.num(i.mae, i.unit) })}</dd>`) : R`
      <dt>${this.tr("learning.validation")}</dt>
      <dd>${a?.samples ? Y(this.lang, "learning.validation_count", {
				count: a.samples,
				minimum: a.minimum ?? 30
			}) : this.tr("learning.validation_empty")}
       ${a?.samples ? R` · ${Y(this.lang, "learning.validation_error", { error: this.num(a.mae, a.unit) })}` : V}</dd>
      `}
     </dl>
     ${e.learning_start ? R`<p class="muted">${Y(this.lang, "learning.started." + e.learning_start.reason, { date: this.clock(e.learning_start.at) })}</p>` : V}
     ${f || p || h ? R`
      <div class="learning-actions"><strong>${this.tr("learning.next")}</strong>
       ${f ? R`<p>${this.tr("learning.room_source_missing")}
        ${_ ? R`<button @click=${() => this.openLearningSettings("zones")}>${this.tr("learning.open_room_sources")}</button>` : V}</p>` : V}
       ${p ? R`<p>${this.tr("learning.weather_missing")}
        ${_ ? R`<button @click=${() => this.openLearningSettings("sources")}>${this.tr("learning.open_weather")}</button>` : V}</p>` : V}
       ${!f && !p && t?.violations?.length ? R`<p>${n ? "Controleer of cv-activiteit en kamertemperatuur bij dezelfde ruimte horen. Bekijk de afgekeurde waarden hierboven." : "Check the room temperature and heating source against the rejected values above."}</p>` : !f && !p && h ? R`<p>${this.tr(t?.ready ? m ? "learning.wait_for_validation" : "learning.wait_for_forecast" : "learning.wait_for_model")}</p>` : V}
      </div>` : V}
     ${c ? R`<details class="source-summary">
      <summary>${this.tr("learning.details")}</summary>
      <ul>${Object.entries(c).map(([e, t]) => R`<li>
       ${this.tr("learning.criteria." + e)} · ${this.num(t.observed)} / ${this.num(t.required)}
       ${t.observed >= t.required ? " ✓" : ""}
      </li>`)} </ul>
     </details>` : V}
    </article>`;
		})}</div>
  </section>` : V;
	}
	notificationStatus(e) {
		let t = e.heating_notifications, n = this.lang === "nl";
		if (e.mode !== "shadow" || !t) return V;
		let r = t.enabled ? t.available ? t.last?.delivery === "failed" ? n ? "De laatste melding is mislukt." : "The last alert failed." : t.last?.delivery === "phone_service_accepted" ? (n ? "Laatste advies aan telefoonservice aangeboden" : "Last advice submitted to phone service") + " · " + this.clock(t.last.at) : n ? "Meldingen staan aan. Thermis wacht op een afwijkend cv-advies." : "Alerts are on. Thermis is waiting for heating advice that differs from the current setting." : n ? "Kies een beschikbare telefoon." : "Select an available phone." : n ? "Simulatiemeldingen staan uit." : "Simulation alerts are off.";
		return R`<aside class="card row"><span><strong>${n ? "Cv in simulatiemodus" : "Heating in simulation mode"}</strong> · ${r}</span>
   ${this.hass?.user?.is_admin ? R`<button @click=${() => {
			this.settingsSection = "notifications", this.view = "settings";
		}}>${n ? "Meldingen" : "Notifications"}</button>` : V}</aside>`;
	}
	clock(e) {
		return new Date(e).toLocaleString(this.lang, { timeZone: this.data?.timezone ?? this.settingsView?.timezone ?? "UTC" });
	}
	sourceHealth(e) {
		let t = e.valid_sources >= e.required_sources;
		return R`<span class=${t ? "source-ok" : "source-attention"}>${t ? "✓" : "⚠"} ${Y(this.lang, t ? "sources_ready" : "sources_insufficient", {
			valid: e.valid_sources,
			required: e.required_sources
		})}</span>`;
	}
	sourceSpread(e, t) {
		if (t.valid_sources < 2 || t.spread == null) return V;
		let n = {
			temperature: "°C",
			humidity: "%",
			co2: "ppm",
			voc: "µg/m³"
		}[e] ?? "";
		return R` · ${this.num(t.spread, n)} ${this.tr("spread")}`;
	}
	overview(e) {
		return R`<section class="card"><h2>${this.tr("source_overview")}</h2><div class="zone-fields">${e.zones.map((e) => R`
   <div><h3>${e.name || e.id}</h3>
    <span>${e.floor ? this.tr(e.floor) : this.tr("unassigned")}${e.excluded ? " · " + this.tr("excluded") : ""}</span>
    ${Object.entries(e.samples ?? {}).filter(([, e]) => e.sources.length).map(([e, t]) => R`
     <p class="muted">${this.tr(e)} · ${this.sourceHealth(t)}${this.sourceSpread(e, t)}</p>`)}
   </div>`)}</div></section>`;
	}
	practiceView(e) {
		return R`<section class="card"><h2>${this.tr("practice")}</h2>${this.info(this.tr("practice_help"))}<div class="zone-fields">${[
			"sent",
			"accepted",
			"skipped",
			"expired"
		].map((t) => {
			let n = e.practice?.[t];
			return R`<div class="stat"><span>${this.tr("practice_" + t)}</span><strong>${n?.verified ? this.clock(n.at) + (n.via ? " · " + this.reason(n.via) : "") : this.tr("not_tested")}</strong></div>`;
		})}</div>${this.info(this.tr("phone_delivery_meaning"))}</section>`;
	}
	auditView(e) {
		return R`${this.practiceView(e)}<section class="card"><h2>${this.tr("action_verification")}</h2>${e.action_audit?.length ? R`<div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("desired")}</th><th>${this.tr("actual")}</th><th>${this.tr("status")}</th></tr></thead><tbody>${[...e.action_audit].reverse().map((t) => R`<tr><td>${this.clock(t.sent_at * 1e3)}</td><td>${e.zones.find((e) => e.id === t.zone)?.name ?? t.zone}</td><td>${this.num(t.requested)}</td><td>${this.num(t.actual)}</td><td>${this.reason(t.status)}</td></tr>`)}</tbody></table></div>` : R`<p>${this.tr("no_physical_actions")}</p>`}</section>${e.shower_history?.length ? R`<section class="card"><h2>${this.tr("shower_history")}</h2>${[...e.shower_history].reverse().slice(0, 10).map((t) => R`<p>${e.zones.find((e) => e.id === t.zone)?.name ?? t.zone} · ${this.clock(t.started * 1e3)} · ${this.tr("peak")}: ${this.num(t.peak, "%")} · ${this.tr("drying_time")}: ${this.num(t.dry_minutes, "min")} · ${this.reason(t.origin)} · ${this.reason(t.reason ?? "learning")}</p>`)}</section>` : V}`;
	}
	info(e) {
		return R`<details class="explain"><summary aria-label=${this.tr("help")}>i</summary><p>${e}</p></details>`;
	}
	externalControl(e, t) {
		let n = this.lang === "nl", r = t.external_check, i = r?.nest, a = t.external_note, o = n ? {
			learning_mode: "Automatisch leren",
			auto_away_enable: "Automatisch afwezig",
			preconditioning_enabled: "Voorverwarmen",
			heat_control: "Warmtevraag via Home Assistant",
			act_as_thermostat: "Thermostaatfunctie",
			away_temperature_low_enabled: "Afwezigheidsgrens",
			on: "Aan",
			off: "Uit",
			none: "Geen",
			empty: "Leeg op alle zeven dagen",
			active: "Tijdstippen aanwezig",
			unknown: "Onbekend"
		} : {
			learning_mode: "Learning",
			auto_away_enable: "Auto away",
			preconditioning_enabled: "Preheat",
			heat_control: "HA heating control",
			act_as_thermostat: "Thermostat function",
			away_temperature_low_enabled: "Away threshold",
			empty: "Empty on all seven days",
			active: "Time slots present"
		}, s = (e.events ?? []).filter((n) => n.zone === t.id && n.code === "manual_control_detected" && (!n.actuator || n.actuator === t.actuator) && Date.parse(n.at) >= Date.parse(e.at) - 6048e5).reverse(), c = s.filter((e) => e.source === "manual_user").length;
		return R`<div class="external-check">
   <h3>${n ? "Externe regeling" : "External control"} · ${t.name}</h3>
   ${i ? R`<div class="stat"><strong>Nest · ${n ? "Weekprogramma" : "Schedule"}</strong><span>${i.online ? o[i.schedule] ?? i.schedule : n ? "Niet bereikbaar" : "Offline"}</span></div>
    <details class="owner-details"><summary>${n ? "Instellingen op de Nest" : "Nest settings"}</summary>
    ${Object.entries(i.flags).map(([e, t]) => R`<div class="stat"><span>${o[e] ?? e}</span><b>${o[t] ?? t}</b></div>`)}
    <div class="stat"><span>Preset</span><b>${o[i.preset ?? "unknown"] ?? i.preset ?? "—"}</b></div></details>` : V}
   ${r?.exposed.length ? R`<p>${n ? "Beschikbaar via" : "Exposed to"} ${r.exposed.map((e) => ({
			"cloud.google_assistant": "Google Assistant",
			conversation: "Home Assistant Assist"
		})[e] ?? e).join(", ")}</p>` : V}
   ${this.info(n ? "De Nest-instellingen zijn actuele metingen. Spraaktoegang bewijst geen aansturing. In het bewaarde logboek kunnen wijzigingen zonder gebruikerscontext ook van de thermostaat zelf komen. De controle wijzigt geen bevoegdheden." : "Voice access does not prove control. Changes without a user context may be local. No authority is granted here.")}
   <details class="owner-details"><summary>${n ? "Logboek · afgelopen 7 dagen" : "Log · last 7 days"} · ${c} ${n ? "met gebruikerscontext" : "with user context"} · ${s.length - c} ${n ? "onbekend" : "unknown"}</summary>
    ${s.map((e) => R`<div class="review"><b>${this.clock(e.at)} · ${this.num(e.value, "°C")}</b><small>${e.source === "manual_user" ? n ? "HA-gebruikerscontext" : "HA user context" : n ? "Apparaat of externe bron" : "Device or external source"} ${e.mode ? ` · ${e.previous_mode} → ${e.mode}` : ""}</small></div>`)}
   </details>
   ${a ? R`<p style="white-space:pre-wrap;overflow-wrap:anywhere"><strong>${n ? "Controle" : "Review"} · ${this.clock(a.at)}</strong><br>${a.text}</p>` : V}
   ${this.hass?.user?.is_admin && e.mode === "shadow" && !e.armed ? R`<details class="owner-details"><summary>${n ? "Controlenotitie bewerken" : "Edit review note"}</summary><form @submit=${(e) => {
			e.preventDefault(), this.mutate("external_note", {
				actuator: t.actuator,
				note: new FormData(e.target).get("note")
			});
		}}>
    <textarea style="width:100%" name="note" aria-label="Notitie" maxlength="1200" rows="5" .value=${a?.text ?? ""}></textarea>
    <button ?disabled=${this.busy}>${n ? "Notitie opslaan" : "Save note"}</button></form></details>` : V}
  </div>`;
	}
	ownershipDetails(e) {
		let t = this.lang === "nl", n = t ? {
			read: "Alleen uitlezen",
			display: "Alleen weergave",
			unrelated: "Geen invloed",
			reset: "Opnieuw beoordelen"
		} : {
			read: "Read only",
			display: "Display only",
			unrelated: "No impact",
			reset: "Reset review"
		};
		return R`<section class="card"><h2>${t ? "Regelverantwoordelijkheid" : "Controller ownership"}</h2>
   ${this.info(t ? "Controleer de acties en aangeroepen scripts. Beoordeel alleen onzekere verwijzingen in simulatiemodus. Bij gewijzigde configuratie vervalt de beoordeling. Directe sturing blijft blokkeren." : "Review actions and scripts in Shadow mode. Changes invalidate reviews. Direct control remains blocking.")}
   ${e.zones.filter((e) => e.actuator && e.owners).map((r) => {
			let i = r.owners, a = i.assessed ?? {};
			return R`${this.externalControl(e, r)}<details class="owner-details"><summary>${r.name} · ${i.owners.length} ${"direct"} · ${i.uncertain.length} ${t ? "onzeker" : "uncertain"} · ${Object.keys(a).length} ${t ? "beoordeeld" : "reviewed"}</summary>
     <p>${r.actuator} · ${this.reason(i.external)} · ${i.reviewed ? this.tr("reviewed") : this.tr("not_reviewed")}</p>
     ${i.owners.map((e) => R`<p class="error">${this.entityName(e)} · ${e}</p>`)}
     ${[...i.uncertain, ...Object.keys(a)].map((o) => {
				let s = i.signatures?.[o];
				return R`<div class="review"><strong>${this.entityName(o)}</strong><small>${o}</small>
       ${a[o] ? R`<span>${n[a[o]]}</span>` : V}
       ${s ? this.hass?.user?.is_admin && e.mode === "shadow" && !e.armed ? R`<div class="actions">${(a[o] ? ["reset"] : [
					"read",
					"display",
					"unrelated"
				]).map((e) => R`<button ?disabled=${this.busy} @click=${() => {
					window.confirm(this.entityName(o) + " · " + n[e] + "?") && this.mutate("controller_review", {
						zone: r.id,
						controller: o,
						choice: e,
						signature: s
					});
				}}>${n[e]}</button>`)}</div>` : V : R`<small>${t ? "Configuratie ontbreekt. Controleer de integratie." : "Configuration unavailable. Check integration."}</small>`}</div>`;
			})}</details>`;
		})}</section>`;
	}
	maintenanceView(e) {
		let t = this.lang === "nl";
		return R`<section class="card"><h2>${this.tr("maintenance")}</h2>
   ${e.maintenance?.length ? e.maintenance.map((n) => {
			let r = n.code === "shared_physical_source";
			return R`<div class="review"><strong>${n.recovered ? t ? "Hersteld" : "Recovered" : r ? t ? "Informatie" : "Information" : t ? "Actief" : "Active"} · ${n.entity ? this.entityName(n.entity) : e.zones.find((e) => e.id === n.zone)?.name}</strong>
    <small>${n.entity}</small>
    ${n.recovered ? V : this.reason(n.code)}
    ${n.since ? R`<span>${t ? "Sinds" : "Since"} ${this.clock(n.since * 1e3)} · ${n.recovered ? this.clock(n.recovered * 1e3) : this.num(n.minutes, "min")}</span>` : V}
    ${n.last_valid ? R`<small>${t ? "Laatste geldige meting" : "Last valid reading"} ${this.clock(n.last_valid * 1e3)}</small>` : V}
    ${n.code === "sustained_source_outage" ? R`<span>${t ? "Controleer apparaat en laatste meting. Kies bij vervanging de actuele sensor." : "Check device and last reading. Select the current sensor after replacement."}</span>${this.hass?.user?.is_admin ? R`<button @click=${() => this.openLearningSettings("zones")}>${this.tr("learning.open_room_sources")}</button>` : V}` : V}</div>`;
		}) : R`<p class="good">${this.tr("no_maintenance")}</p>`}</section>`;
	}
	coverage(e) {
		let t = this.lang === "nl", n = [...e.daily_coverage ?? []].reverse();
		return n.length ? R`<h3>${this.tr("data_coverage")}</h3>
   ${this.info(t ? "Een afgesloten dag vereist 95% meterdata, 90% weer, aanwezigheid en comfort, en één leerconfiguratie. Onderbrekingen boven vijf minuten tellen voor de omgevingsmetingen niet mee." : "Closed days require 95% meter, 90% weather, presence and comfort coverage, and a consistent model context.")}
   ${n.slice(0, 7).map((e) => {
			let n = [
				[
					this.tr("meter_coverage"),
					e.meter_coverage,
					.95,
					t ? "Controleer de gasmeter en rapportagefrequentie." : "Check gas meter reports."
				],
				[
					this.tr("weather_coverage"),
					e.weather_coverage,
					.9,
					t ? "Controleer de buitentemperatuur." : "Check outdoor temperature."
				],
				[
					t ? "Aanwezigheid" : "Presence",
					e.context_coverage,
					.9,
					t ? "Controleer de aanwezigheidsbron." : "Check presence."
				],
				[
					"Comfort",
					e.comfort_coverage,
					.9,
					t ? "Controleer het temperatuurdoel per zone." : "Check room targets."
				]
			];
			return R`<details class="day"><summary><span>${e.day}</span><small>${e.gas == null ? "" : this.num(e.gas, "m³")}</small><b class=${e.complete ? "good" : ""}>${e.closed === !1 ? t ? "Lopend" : "In progress" : this.tr(e.complete ? "complete" : "partial")}</b></summary>
     ${n.map(([t, n, r, i]) => R`<div class="measure"><span>${t}</span><meter min="0" max="1" low=${r} optimum="1" value=${n ?? 0}></meter><b>${n == null ? "—" : this.num(n * 100, "%")}</b></div>
     ${e.closed && n != null && n < r ? R`<small>${i} · min. ${r * 100}%</small>` : V}`)}
     ${e.gaps?.map((e) => R`<p>${n[e.index][0]} · ${this.clock(e.start * 1e3)} – ${this.clock(e.end * 1e3)}</p>`)}
     ${e.context_stable === !1 ? R`<p>${t ? "Leerconfiguratie gewijzigd of onbekend. Laat de instellingen een volledige dag gelijk." : "Changed or missing model context. Keep settings stable for a day."}</p>` : V}</details>`;
		})}` : V;
	}
	acceptAdvice(e, t) {
		if (!this.hass?.user?.is_admin || !t.actuator || t.control_enabled === !1 || t.decision.desired == null) return V;
		let n = e.mode === "shadow" && !e.armed, r = e.proposals?.find((e) => e.zone === t.id && e.simulation === n && e.value === t.decision.desired && e.expires > Date.now() / 1e3);
		return R`<button class="accept" ?disabled=${this.busy || !n && (!r || !e.armed)} @click=${() => r ? this.mutate("respond", {
			id: r.id,
			choice: "accept"
		}) : n ? this.mutate("simulate_advice", {
			zone: t.id,
			value: t.decision.desired
		}) : void 0}>${this.lang === "nl" ? "Overnemen" : "Accept"}${n ? this.lang === "nl" ? " · simulatie" : " · simulation" : ""}</button>`;
	}
	referenceView(e) {
		let t = e.reference;
		return R`<section class="card"><h2>${this.tr("reference_comparison")}</h2>${this.info(this.tr("reference_help"))}<p>${this.reason(t?.reason ?? "learning")} · ${t?.qualified_days ?? 0}/${t?.required_days ?? 15} ${this.tr("qualified_days")}</p>${t?.comparison ? R`<div class="grid">${this.metric(this.tr("observed"), t.comparison.observed, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference"), t.comparison.reference, t.comparison.unit ?? "m³")}${this.metric(this.tr("reference_difference"), t.comparison.difference, t.comparison.unit ?? "m³")}</div><p class="muted">${t.comparison.day} · ${this.tr("reference_before")}: ${t.comparison.reference_before} · ${this.tr("reference_band")}: ${this.num(t.comparison.low)}–${this.num(t.comparison.high, t.comparison.unit ?? "m³")}</p>` : V}${t?.backtest ? R`<p class="muted">${this.tr("walk_forward")}: ${t.backtest.days} ${this.tr("days")} · MAE ${this.num(t.backtest.mae, "m³")}</p>` : V}
 ${this.coverage(e)}
 ${e.stage_models && Object.keys(e.stage_models).length ? R`<h3>${this.tr("stage_power")}</h3>${Object.entries(e.stage_models).map(([e, t]) => R`<p>${e}% · ${this.num(t.watts, "W")} · ${this.num(t.covered_minutes, "min")} · ${this.tr(t.ready ? "ready" : "not_ready")}</p>`)}` : V}</section>`;
	}
	advancedZone(e, t) {
		let n = e.schedule ?? [];
		return R`<details class="advanced-zone"><summary>${this.tr("planning_and_ownership")}</summary><div class="zone-fields">
 <label>${this.tr("zone_calendar")}${this.entityPicker(e.calendar, ["calendar"], (e) => this.updateZone(t, "calendar", e))}</label>
 <label>${this.tr("calendar_policy")}<select @change=${(e) => this.updateZone(t, "calendar_policy", e.target.value)}>${[
			"observe",
			"away",
			"comfort"
		].map((t) => R`<option value=${t} .selected=${(e.calendar_policy ?? "observe") === t}>${this.reason(t)}</option>`)}</select></label>
 <label>${this.tr("planned_return")}<input type="datetime-local" .value=${De(String(e.planned_return ?? ""), this.settingsView?.timezone ?? "UTC")} @change=${(e) => this.updateZone(t, "planned_return", e.target.value)}></label>
 <label>${this.tr("return_target")}<input type="number" min="5" max=${32} step="0.5" .value=${String(e.return_target ?? 20)} @change=${(e) => this.updateZone(t, "return_target", Number(e.target.value))}></label>
 ${e.actuator ? R`<label>${this.tr("external_controller")}<select @change=${(e) => this.updateZone(t, "external_controller", e.target.value)}>${[
			"unknown",
			"none",
			"node_red",
			"other"
		].map((t) => R`<option value=${t} .selected=${(e.external_controller ?? "unknown") === t}>${this.reason(t)}</option>`)}</select></label><label><input type="checkbox" .checked=${e.ownership_reviewed === !0} @change=${(e) => this.updateZone(t, "ownership_reviewed", e.target.checked)}> ${this.tr("ownership_reviewed")}</label>` : V}
 </div>${this.info(this.tr("calendar_help") + " " + this.tr("ownership_help"))}<h3>${this.tr("weekly_schedule")}</h3>
 ${n.map((e, r) => R`<div class="schedule-row"><div class="actions">${[
			"mon",
			"tue",
			"wed",
			"thu",
			"fri",
			"sat",
			"sun"
		].map((i, a) => R`<label><input type="checkbox" .checked=${e.days.includes(a)} @change=${(e) => this.updateZone(t, "schedule", n.map((t, n) => n === r ? {
			...t,
			days: e.target.checked ? [...t.days, a].sort() : t.days.filter((e) => e !== a)
		} : t))}>${this.tr(i)}</label>`)}</div><div class="zone-fields"><label>${this.tr("from")}<input type="time" .value=${e.start} @change=${(e) => this.updateSchedule(t, r, "start", e.target.value)}></label><label>${this.tr("until")}<input type="time" .value=${e.end} @change=${(e) => this.updateSchedule(t, r, "end", e.target.value)}></label><label>${this.tr("desired")}<input type="number" min="5" max=${32} step="0.5" .value=${String(e.target)} @change=${(e) => this.updateSchedule(t, r, "target", Number(e.target.value))}></label></div><button @click=${() => this.updateZone(t, "schedule", n.filter((e, t) => t !== r))}>${this.tr("remove")}</button></div>`)}
 <button @click=${() => this.updateZone(t, "schedule", [...n, {
			days: [
				0,
				1,
				2,
				3,
				4
			],
			start: "06:30",
			end: "21:00",
			target: 20
		}])}>${this.tr("add_schedule")}</button><div class="zone-fields"><label><input type="checkbox" .checked=${!!e.hvac_program_enabled} @change=${(e) => this.updateZone(t, "hvac_program_enabled", e.target.checked)}>${this.lang === "nl" ? "Oud aan/uit-programma gebruiken (optioneel)" : "Use previous on/off programme (optional)"}</label><label>${this.lang === "nl" ? "Verwarmen vanaf" : "Heat from"}<input type="time" .value=${String(e.hvac_on_time ?? "06:30")} @change=${(e) => this.updateZone(t, "hvac_on_time", e.target.value)}></label><label>${this.lang === "nl" ? "Uit vanaf" : "Off from"}<input type="time" .value=${String(e.hvac_off_time ?? "21:00")} @change=${(e) => this.updateZone(t, "hvac_off_time", e.target.value)}></label><label>${this.lang === "nl" ? "Programmatemperatuur" : "Programme temperature"}<input type="number" min="5" max="32" step="0.5" .value=${String(e.hvac_program_temperature ?? 19)} @change=${(e) => this.updateZone(t, "hvac_program_temperature", Number(e.target.value))}></label></div><p class="muted">${this.lang === "nl" ? "Dit programma was gekoppeld aan de oude thermostaat. Overname blijft uitgeschakeld tot je het bewust kiest; automatische bevoegdheid blijft afzonderlijk nodig." : "This programme belonged to the previous thermostat. It stays disabled until explicitly selected; automatic authority is still separately required."}</p></details>`;
	}
	updateSchedule(e, t, n, r) {
		let i = this.zones()[e].schedule ?? [];
		this.updateZone(e, "schedule", i.map((e, i) => i === t ? {
			...e,
			[n]: r
		} : e));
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
		return R`<section class="card"><div class="row"><h2>${this.tr("setup_wizard")}</h2><button @click=${() => this.wizardStep = -1}>${this.tr("all_settings")}</button></div><div class="actions">${[
			"wizard_sources",
			"wizard_zones",
			"wizard_owners",
			"wizard_check",
			"wizard_review"
		].map((e, t) => R`<button class=${this.wizardStep === t ? "primary" : ""} @click=${() => {
			this.wizardStep = t, t === 4 && this.previewSettings();
		}}>${t + 1}. ${this.tr(e)}</button>`)}</div><p>${this.tr("wizard_unsaved")}</p>
 ${this.wizardStep === 1 ? R`<h3>${this.tr("discovered_rooms")}</h3>${this.setupView?.candidates?.map((e) => R`<div class="stat"><span>${e.name} · ${e.temperature_sources.length} ${this.tr("temperature")} · ${e.humidity_sources.length} ${this.tr("humidity")}</span><button ?disabled=${this.zones().some((t) => t.id === e.id)} @click=${() => this.change("zones", [...this.zones(), {
			id: e.id,
			name: e.name,
			area: e.area,
			temperature_sources: e.temperature_sources,
			humidity_sources: e.humidity_sources,
			co2_sources: e.co2_sources,
			voc_sources: e.voc_sources,
			actuator: e.actuators.length === 1 ? e.actuators[0] : "",
			control_enabled: !1,
			external_controller: "unknown",
			ownership_reviewed: !1
		}])}>${this.tr("add")}</button></div>`) ?? this.tr("no_candidates")}` : V}
 ${this.wizardStep === 3 && this.data ? this.overview(this.data) : V}${this.wizardStep === 4 ? this.impactView() : V}
 <div class="actions"><button ?disabled=${this.wizardStep <= 0} @click=${() => this.wizardStep--}>${this.tr("previous")}</button><button ?disabled=${this.wizardStep >= 4} @click=${() => {
			this.wizardStep++, this.wizardStep === 4 && this.previewSettings();
		}}>${this.tr("next")}</button></div></section>`;
	}
	settingValue(e) {
		if (Array.isArray(e)) return `${e.length} ${this.tr("items")}`;
		if (e && typeof e == "object") return JSON.stringify(e);
		let t = String(e ?? "—");
		return this.hass?.states[t] ? this.entityName(t) : t;
	}
	impactView() {
		let e = this.impact;
		return e ? R`<section class="card"><h2>${this.tr("settings_impact")}</h2><p>${e.effects.map((e) => this.reason(e)).join(" · ")}</p>${e.changes.map((e) => R`<p><b>${this.settingsView?.fields.find((t) => t.key === e.key)?.label[this.lang] ?? e.key}</b>: ${this.settingValue(e.before)} → ${this.settingValue(e.after)}</p>`)}${e.changes.length ? V : R`<p>${this.tr("no_changes")}</p>`}</section>` : V;
	}
	visibleZones(e) {
		return e.zones.filter((e) => !e.excluded && (!this.floorFilter || e.floor === this.floorFilter));
	}
	floorChoice() {
		return R`<label class="search">${this.tr("display_floor")}<select .value=${this.floorFilter} @change=${(e) => this.floorFilter = e.target.value}>${[
			"",
			"begane_grond",
			"eerste_verdieping",
			"zolder"
		].filter((e) => !e || this.data?.zones.some((t) => !t.excluded && t.floor === e)).map((e) => R`<option value=${e} .selected=${this.floorFilter === e}>${this.tr(e || "all_floors")}</option>`)}</select></label>`;
	}
	plan(e) {
		let t = this.visibleZones(e);
		return R`${this.notificationStatus(e)}${this.floorChoice()}${this.learningCard(t)}<div class="grid">${this.metric(this.tr("outside"), e.outside, "°C")}${this.priceCard(e)}${this.metric(this.tr("presence"), e.presence)}${this.metric(this.tr("shower"), e.shower)}${["zephyr", "zonneplan"].includes(e.electricity_source ?? "") ? this.metric(e.electricity_source === "zonneplan" ? "Zonneplan · kWh" : this.tr("electricity_zephyr"), e.electricity_price, "€/kWh") : V}</div>
  <div class="row"><h2>${this.tr("table")}</h2>${this.hourRange()}</div>
  ${t.length ? t.map((t) => R`<article class="card plan-zone" data-state=${t.control_enabled === !1 ? "ignored" : t.decision.desired !== null && t.decision.actual !== null && t.decision.desired > t.decision.actual ? "active" : "hold"}><div class="row"><div><h2>${t.name || t.id}</h2>${t.floor ? R`<span class="muted">${this.tr(t.floor)}</span>` : V}<div class="muted">${this.num(t.temperature, "°C")} · ${this.num(t.humidity, "%")} · ${this.num(t.co2, "ppm")}</div></div><span class="pill">${this.reason(t.decision.reason)}</span></div>
   <thermis-timeline .timezone=${e.timezone ?? "UTC"} .history=${e.history} .forecast=${t.forecast} .zone=${t.id} .hours=${this.hours} .now=${Date.parse(e.at) / 1e3} .metric=${"temperature"} .locale=${this.lang}></thermis-timeline>
   ${this.zoneInsights(t)}</article>`) : R`<p class="card empty">${this.tr("no_visible_rooms")}</p>`}
   ${e.tariffs.filter((t) => Date.parse(t.start) <= Date.parse(e.at) && Date.parse(t.end) > Date.parse(e.at)).map((e) => R`<p class="muted">${this.tr("tariff_period")}: ${new Date(e.start).toLocaleString(this.lang)} → ${new Date(e.end).toLocaleString(this.lang)}</p>`)}`;
	}
	control(e) {
		return R`${this.authority(e)}${this.floorChoice()}<p class="banner">${e.armed ? this.tr("active_control_notice") : this.lang === "nl" ? "Thermis simuleert. De thermostaat volgt je huidige regeling." : "Thermis is simulating. Your current controller remains in charge."}</p>${this.visibleZones(e).map((t) => R`<section class="card"><div class="row"><h2>${t.name || t.id}</h2>${t.floor ? R`<span class="muted">${this.tr(t.floor)}</span>` : V}<span class="pill">${this.reason(t.decision.blocked)}</span></div><div class="grid">${this.metric(this.tr("actual"), t.decision.actual, "°C")}<div class="card metric"><span>${this.tr("desired")}</span><div class="value">${this.num(t.decision.desired, "°C")}</div>${this.acceptAdvice(e, t)}</div></div>${t.control_enabled !== !1 && t.actuator?.startsWith("climate.") ? R`<thermis-manual-thermostat .hass=${this.hass} .entity=${t.actuator}></thermis-manual-thermostat>` : V}<div class="automatic-advice"><h3>${this.lang === "nl" ? "Automatisch advies" : "Automatic advice"}</h3><p>${this.reason(t.decision.reason)}</p></div>${this.sourceSummary(t)}${this.zoneInsights(t)}${this.hass?.user?.is_admin ? R`<button ?disabled=${this.busy} @click=${() => this.mutate("test_proposal", { zone: t.id })}>${this.tr("test_notification")}</button>` : V}
  <details class="source-summary"><summary>${this.lang === "nl" ? "Binnenklimaat en warmteverlies" : "Indoor conditions and heat loss"}</summary><div class="stat"><span>${this.tr("humidity")}</span><span>${this.num(t.humidity, "%")} · ${this.num(t.absolute_humidity, "g/m³")}</span></div><div class="stat"><span>${this.tr("co2")} / ${this.tr("voc")}</span><span>${this.num(t.co2, "ppm")} / ${this.num(t.voc, "µg/m³")}</span></div>
  ${t.heat_loss_w_estimated !== null && t.heat_loss_w_estimated !== void 0 ? R`<div class="stat"><span>${this.tr("heat_loss")}</span><span>${this.num(t.heat_loss_w_estimated, "W")}</span></div>` : V}
  </details>${t.rates ? R`<h3>${this.tr("model")}</h3>
  ${this.info(this.lang === "nl" ? "Opwarmen meet temperatuurstijging tijdens verwarmen. Afkoelen meet natuurlijk warmteverlies met de verwarming uit. Stabiele temperaturen tellen niet mee. Bij nul metingen controleer je de thermostaat en de verwarmingsstatus." : "Heating measures warming with heat on. Cooling measures natural loss with heat off. Check the thermostat and heating state if no samples qualify.")}
  <small>${t.actuator} · ${t.hvac_action ?? this.tr("unknown")}</small>
  ${Object.entries(t.rates).map(([e, t]) => R`<div class="stat"><strong>${this.lang === "nl" ? e === "heating" ? "Opwarmen" : "Afkoelen" : e}</strong><span>${t.ready ? this.num(t.value, "°C/h") : this.tr("not_ready")} · ${t.samples}/${t.minimum ?? "—"} ${this.lang === "nl" ? "metingen" : this.tr("samples")}</span></div>`)}` : V}
  ${this.hass?.user?.is_admin ? R`<form class="control-row" @submit=${(e) => {
			e.preventDefault();
			let n = new FormData(e.target);
			this.mutate("override", {
				zone: t.id,
				value: Number(n.get("value")),
				minutes: Number(n.get("minutes"))
			});
		}}><label>${this.tr("override")}<input name="value" type="number" step="0.5" min=${5} max=${32} .value=${String(t.decision.desired ?? 20)} required></label><label>${this.tr("minutes")}<input name="minutes" type="number" min="1" max="1440" value="60" required></label><button ?disabled=${this.busy}>${this.tr("apply")}</button><button type="button" @click=${() => this.mutate("clear_override", { zone: t.id })}>${this.tr("clear")}</button></form>` : V}</section>`)}${this.auditView(e)}`;
	}
	presenceInfo(e) {
		let t = e.presence_status;
		if (!t) return V;
		let n = this.lang === "nl";
		return R`<p class="muted presence-evidence">${n ? "Persoon thuis" : "Person home"}: <strong>${this.bool(t.person_home)}</strong> · ${n ? "Woning bezet" : "House occupied"}: ${this.bool(t.occupied)}${t.motion_recent ? R` · ${n ? "Recente binnenbeweging" : "Recent indoor motion"}` : V}${t.motion_details?.length ? R`<details class="owner-details"><summary>${n ? "Bewegingsbronnen" : "Motion sources"} · ${t.motion_details.filter((e) => e.available).length}/${t.motion_details.length}</summary>${t.motion_details.map((e) => R`<p>${e.name}: ${e.state} ${e.recent ? "✓" : ""}</p>`)}</details>` : V}${t.office_expected_away ? R` · ${n ? "Kantoor verwacht (geen bewijs van afwezigheid)" : "Office expected (not proof of absence)"}` : V}</p>`;
	}
	hourRange() {
		return R`<label class="search">${this.tr("hour_range")} <select
    @change=${(e) => this.hours = Number(e.target.value)}>
    ${[
			1,
			2,
			4,
			6,
			8,
			12,
			24,
			48,
			72
		].map((e) => R`<option value=${e} .selected=${e === this.hours}>
      ${e} h
    </option>`)}
  </select></label>`;
	}
	isNotificationField(e) {
		return e === "notification_service" || e === "airco_notification_service";
	}
	notificationPreview(e) {
		let t = this.settingsView?.notification_example, n = String(this.draft[e] ?? ""), r = this.settingsView?.notification_services?.includes(n);
		return R`<div class="card">
   <h3>${this.tr("notification_example")}</h3>
   ${t ? R`<p style="white-space:pre-line"><strong>${t.title}</strong><br>${t.message}</p>` : V}
   <button ?disabled=${this.busy || !r} @click=${() => this.sendTestNotification(n)}>
    ${this.tr("notification_send_test")}
   </button>
  </div>`;
	}
	async sendTestNotification(e) {
		if (!this.busy) {
			this.busy = !0, this.error = "", this.notice = "";
			try {
				await this.ws("mutate", {
					action: "test_notification",
					data: { service: e }
				}), this.notice = this.tr("notification_test_sent");
			} catch (e) {
				let t = e.message ?? String(e);
				this.error = t === "notification_service_unavailable" ? this.reason(t) : t;
			} finally {
				this.busy = !1;
			}
		}
	}
	localDecisionHistory(e) {
		let t = new Set(e.zones.filter((e) => e.excluded).map((e) => e.id)), n = new Set(e.airco?.enabled ? e.airco.units.filter((e) => !t.has(e.zone)).map((e) => "airco:" + e.id) : []), r = (e.decision_history ?? []).filter((e) => e.zone_id.startsWith("airco:") ? n.has(e.zone_id) : !t.has(e.zone_id)), i = (e, t) => {
			let n = typeof e == "number" ? this.num(e, "°C") : "";
			return [t ? this.tr("decision_modes." + t) : "", n].filter(Boolean).join(" · ") || this.tr("unknown");
		};
		return R`<section class="card">
   <h2>${this.tr("decision_history")}</h2>
   <details><summary>${this.tr("decision_explanation_title")}</summary><p>${this.tr("decision_explanation")}</p></details>
   ${r.length ? r.map((e) => {
			let t = e.advice == null && !e.advice_mode ? null : i(e.advice, e.advice_mode), n = e.proposed == null && !e.proposed_mode ? null : i(e.proposed, e.proposed_mode), r = i(e.actual, e.actual_mode);
			return R`<article class="stat decision-entry">
    <div><time datetime=${e.at}>${this.clock(e.at)}</time> · ${this.reason(e.mode)}</div>
    <div><strong>${e.name}</strong> · ${this.reason(e.reason)}
    ${e.policy_reason && e.policy_reason !== e.reason ? R`<p>${this.reason(e.policy_reason)}</p>` : V}
    ${e.blocked && e.blocked !== e.reason ? R`<p>${this.tr("decision_blocked")} · ${this.reason(e.blocked)}</p>` : V}</div>
    <div>
     <div><strong>${this.tr("decision_actual")}</strong> · ${r}</div>
     ${t !== null && t === n ? R`<div><strong>${this.tr("decision_same")}</strong> · ${t}</div>` : R`<div><strong>${this.tr("decision_advice")}</strong> · ${t ?? this.tr("decision_no_target")}</div>
        <div><strong>${this.tr("decision_proposed")}</strong> · ${n ?? this.tr("decision_no_target")}</div>`}
    </div>
   </article>`;
		}) : R`<p>${this.tr("decision_history_empty")}</p>`}
  </section>`;
	}
	decisionLogView(e) {
		let t = e.decision_log;
		if (!t) return this.localDecisionHistory(e);
		let n = this.lang === "nl";
		return R`${this.localDecisionHistory(e)}<section class="card"><h2>${n ? "Beslislog en spreadsheet" : "Decision log and spreadsheet"}</h2><p>${t.enabled ? n ? "Adviezen en onderbouwing worden vastgelegd, ook in Shadow Mode." : "Advice and evidence are recorded, including in Shadow Mode." : n ? "Schakel spreadsheetexport in via Instellingen om adviezen ook naar je spreadsheet te schrijven." : "Enable spreadsheet export in Settings to also write advice to your spreadsheet."}</p><p>${n ? "Bevestigd in spreadsheet" : "Confirmed in spreadsheet"}: ${t.sent} · ${n ? "Wachtrij" : "Queue"}: ${t.pending} · ${n ? "Ontvangst onzeker" : "Receipt uncertain"}: ${t.uncertain}</p>${t.last_success ? R`<p class="muted">${n ? "Laatst bevestigd" : "Last confirmed"}: ${this.clock(t.last_success)}</p>` : V}${t.last_error || t.overflow ? R`<p class="error">${t.last_error ?? ""} ${t.overflow ? `${n ? "Logregels niet opgenomen wegens volle wachtrij" : "Rows not recorded due to full queue"}: ${t.overflow}` : ""}</p>` : V}<p class="muted">${n ? "Controleer de regel in je spreadsheet als de ontvangst onzeker is." : "Check the row in your spreadsheet if delivery is uncertain."}</p><div class="actions">${t.spreadsheet_url?.startsWith("https://docs.google.com/spreadsheets/d/") ? R`<a href=${t.spreadsheet_url} target="_blank" rel="noopener">${n ? "Open beslislog" : "Open decision log"}</a>` : V}${this.hass?.user?.is_admin ? R`<button @click=${async () => {
			try {
				let e = await this.ws("read", { view: "decision_log" });
				Q("thermis-decision-evidence.json", JSON.stringify(e, null, 2), "application/json");
			} catch (e) {
				this.error = String(e);
			}
		}}>${n ? "Loggegevens downloaden" : "Download evidence"}</button>` : V}</div></section>`;
	}
	savings(e) {
		return R`<div class="grid">${this.metric(this.tr("consumption"), e.totals.amount_observed_today, "m³")}${this.metric(this.tr("cost"), e.totals.cost_observed_today, "€")}</div>${this.referenceView(e)}<details class="card"><summary>${this.lang === "nl" ? "Gasdagboek en overdracht" : "Gas journal and migration"}</summary>${this.journalView(e)}</details><section class="card">${this.info(this.tr("coverage"))}<button @click=${async () => {
			try {
				Q("thermis-intervals.csv", (await this.ws("read", { view: "csv" })).csv, "text/csv");
			} catch (e) {
				this.error = String(e);
			}
		}}>${this.tr("csv")}</button></section>`;
	}
	entityPicker(e, t, n, r = !1, i) {
		return R`<ha-selector .hass=${this.hass} .selector=${{ entity: {
			domain: t,
			...i ? { device_class: i } : {},
			multiple: r
		} }} .value=${e ?? (r ? [] : "")} @value-changed=${(e) => {
			e.stopPropagation(), n(e.detail.value ?? (r ? [] : ""));
		}}></ha-selector>`;
	}
	field(e) {
		let t = this.draft[e.key], n = e.label[this.lang], r = e.kind === "airco_units" ? R`<thermis-airco-editor .hass=${this.hass} .locale=${this.lang} .zones=${this.zones()} .value=${t ?? []} @value-changed=${(t) => this.change(e.key, t.detail.value)}></thermis-airco-editor>` : e.kind === "choices" || e.kind === "zone_choices" ? R`<div class="weekday-choices">${(e.kind === "zone_choices" ? this.zones().map((e) => String(e.id)) : e.options ?? []).map((n) => R`<label><input type="checkbox" .checked=${(t ?? []).includes(n)} @change=${(r) => this.change(e.key, r.target.checked ? [...t ?? [], n] : (t ?? []).filter((e) => e !== n))}>${e.kind === "zone_choices" ? this.zones().find((e) => e.id === n)?.name ?? n : this.tr(n)}</label>`)}</div>` : e.kind === "sheet_entry" ? R`<ha-selector aria-label=${n} .hass=${this.hass} .selector=${{ config_entry: { integration: "google_sheets" } }} .value=${String(t ?? "")} @value-changed=${(t) => this.change(e.key, t.detail.value ?? "")}></ha-selector>` : e.kind === "weekdays" ? R`<div class="weekday-choices">${(e.options ?? []).map((n) => R`<label><input type="checkbox" .checked=${(t ?? []).includes(n)} @change=${(r) => this.change(e.key, r.target.checked ? [...t ?? [], n] : (t ?? []).filter((e) => e !== n))}>${this.tr(n)}</label>`)}</div>` : e.kind === "integration" ? R`<ha-selector .hass=${this.hass} .selector=${{ config_entry: { integration: "google_sheets" } }} .value=${t ?? ""} @value-changed=${(t) => this.change(e.key, t.detail.value ?? "")}></ha-selector>` : e.kind === "entities" ? this.entityPicker(t, e.domains ?? [], (t) => this.change(e.key, t), !0) : e.kind === "entity" ? this.entityPicker(t, e.domains ?? [], (t) => this.change(e.key, t)) : this.isNotificationField(e.key) ? R`<select aria-label=${n} .value=${String(t ?? "")} @change=${(t) => this.change(e.key, t.target.value)}><option value="" .selected=${!t}>${this.tr("panel_only")}</option>${this.settingsView?.notification_services?.map((e) => R`<option value=${e} .selected=${t === e}>${e.replace("notify.mobile_app_", "")}</option>`)}</select>` : e.kind === "boolean" ? R`<input type="checkbox" aria-label=${n} .checked=${!!t} @change=${(t) => this.change(e.key, t.target.checked)}>` : e.kind === "select" ? R`<select aria-label=${n} .value=${String(t ?? "")} @change=${(t) => this.change(e.key, t.target.value)}>${e.options?.map((e) => R`<option value=${e} .selected=${t === e}>${this.reason(e)}</option>`)}</select>` : R`<div><input aria-label=${n} type=${e.kind === "time" ? "time" : e.kind === "datetime" ? "datetime-local" : e.kind === "number" ? "number" : "text"} step=${e.kind === "number" ? "any" : V} min=${e.minimum ?? V} max=${e.maximum ?? V} .value=${e.kind === "datetime" ? De(String(t ?? ""), this.settingsView?.timezone ?? this.data?.timezone ?? "UTC") : String(t ?? "")} @change=${(t) => {
			let n = t.target.value;
			this.change(e.key, e.kind === "number" ? Ee(n, this.lang) : n);
		}}>${e.kind === "datetime" ? R`<small class="muted">${this.settingsView?.timezone ?? this.data?.timezone ?? "UTC"} · ${this.tr("date_example")}</small>` : V}</div>`, i = JSON.stringify(t) !== JSON.stringify(e.default), a = typeof e.default == "boolean" ? this.lang === "nl" ? e.default ? "aan" : "uit" : e.default ? "on" : "off" : Array.isArray(e.default) ? e.default.length ? JSON.stringify(e.default) : "—" : String(e.default ?? "—");
		return R`<div class=${e.kind === "airco_units" ? "field airco-units-field" : "field"}><div class="field-copy"><div class="field-title"><label>${n}</label><details class="field-info"><summary aria-label=${this.tr("help")}>i</summary><p>${e.help[this.lang]}<br><br>${this.tr("recommended")}: ${a} ${e.unit ?? ""}${e.minimum === void 0 ? V : R`<br>${this.tr("allowed")}: ${e.minimum}–${e.maximum} ${e.unit ?? ""}`}</p></details></div><p class="field-help">${e.help[this.lang]}</p><small class="field-default">${i ? this.lang === "nl" ? "Eigen waarde" : "Own value" : this.lang === "nl" ? "Standaardwaarde" : "Default value"}${i ? R` · <button type="button" class="reset-field" @click=${() => this.change(e.key, structuredClone(e.default))}>${this.lang === "nl" ? "terug naar de standaard" : "back to default"} (${a})</button>` : V}</small></div><div class="field-control"><div>${r}</div>${e.unit ? R`<span class="field-unit">${e.unit}</span>` : V}</div></div>`;
	}
	zoneEditor(e, t) {
		return R`<div class="zone-editor"><div class="row"><h3>${String(e.name || e.id)}</h3><button @click=${() => this.change("zones", this.zones().filter((e, n) => n !== t).map((t) => ({
			...t,
			control_zones: (t.control_zones ?? []).filter((t) => t !== e.id)
		})))}>${this.tr("remove")}</button></div><div class="zone-fields">
  <label>${this.tr("name")}<input .value=${String(e.name ?? "")} @change=${(e) => this.updateZone(t, "name", e.target.value)}></label>
  <label>${this.tr("floor")}<select .value=${String(e.floor ?? "")} @change=${(e) => this.updateZone(t, "floor", e.target.value)}>${[
			"",
			"begane_grond",
			"eerste_verdieping",
			"zolder"
		].map((t) => R`<option value=${t} .selected=${(e.floor ?? "") === t}>${this.tr(t || "unassigned")}</option>`)}</select></label>
  <label><input type="checkbox" .checked=${e.control_enabled !== !1} @change=${(e) => this.updateZone(t, "control_enabled", e.target.checked)}> ${this.tr("control_enabled")}</label>
  ${[
			"temperature",
			"humidity",
			"co2",
			"voc"
		].map((n) => R`<label>${this.tr(n)}${this.entityPicker(e[n + "_sources"] ?? (e[n] ? [e[n]] : []), ["sensor"], (e) => {
			this.updateZone(t, n + "_sources", e), this.updateZone(t, n, "");
		}, !0, n === "voc" ? void 0 : n === "co2" ? "carbon_dioxide" : n)}</label>`)}
  <label>${this.tr("aggregation")}<select .value=${String(e.aggregation ?? "mean")} @change=${(e) => this.updateZone(t, "aggregation", e.target.value)}>${["mean", "median"].map((t) => R`<option value=${t} .selected=${(e.aggregation ?? "mean") === t}>${this.tr(t)}</option>`)}</select></label>
  <label>${this.tr("minimum_sources")}<input type="number" min="1" max="20" .value=${String(e.minimum_sources ?? 1)} @change=${(e) => this.updateZone(t, "minimum_sources", Number(e.target.value))}></label>
  <label>${this.tr("actuator")}${this.entityPicker(e.actuator, ["climate"], (e) => this.updateZone(t, "actuator", e))}</label>
  <label>${this.tr("window")}${this.entityPicker(e.window, ["binary_sensor", "input_boolean"], (e) => this.updateZone(t, "window", e))}</label>
  ${V}
  ${V}
  </div><details><summary aria-label=${this.tr("help")}>i</summary><p>${this.tr("source_age_help")}</p><div class="zone-fields">${[...new Set([
			"temperature",
			"humidity",
			"co2",
			"voc"
		].flatMap((t) => e[t + "_sources"] ?? (e[t] ? [e[t]] : [])))].map((n) => R`<label>${this.entityName(n)}<small class="muted">${n}</small><input type="number" min="60" max="86400" .value=${String(e.source_max_age?.[n] ?? this.draft.stale_seconds ?? 900)} @change=${(r) => this.updateZone(t, "source_max_age", {
			...e.source_max_age ?? {},
			[n]: Number(r.target.value)
		})}></label>`)}</div></details>${this.advancedZone(e, t)}</div>`;
	}
	entityName(e) {
		return String(this.hass?.states[e]?.attributes.friendly_name ?? e);
	}
	versionCheck() {
		let e = this.hass?.states["update.thermis"], t = e?.attributes;
		return R`<p class="muted">${this.tr("installed")}: ${this.data?.version ?? "—"} · ${t ? R`${this.tr("latest")}: ${String(t.latest_version ?? "—")} · ${this.tr(e?.state === "on" ? "update_available" : "up_to_date")}` : this.tr("version_unavailable")} <a href="/config/marketplace">Marketplace</a>${typeof t?.release_url == "string" && t.release_url.startsWith("https://github.com/remb0/") ? R` · <a href=${t.release_url} target="_blank" rel="noopener">${this.tr("release_notes")}</a>` : V}</p>`;
	}
	authority(e) {
		return R`<section class="card"><h2>${this.tr("armed")}</h2>${this.info(this.tr("authority_help"))}${this.hass?.user?.is_admin ? R`<div class="control-row"><label>${this.tr("armed")}<select .value=${this.selectedControl} @change=${(e) => {
			this.selectedControl = e.target.value, this.controlEdited = !0;
		}}>${[
			"shadow",
			"without_notifications",
			"with_notifications"
		].map((e) => R`<option value=${e} .selected=${this.selectedControl === e}>${this.tr("authority_" + e)}</option>`)}</select></label><button ?disabled=${this.busy} @click=${() => this.mutate("control", { control: this.selectedControl })}>${this.tr("apply")}</button></div>` : V}<p>${this.tr("active_authority")}: ${this.tr("authority_" + (e.control ?? "shadow"))}</p></section>
  ${(e.proposals ?? []).map((e) => R`<section class="card"><h3>${e.simulation ? this.tr("simulation") : this.tr("proposal")} · ${e.name}</h3><p>${this.num(e.value, "°C")} ${e.hvac_mode ?? ""} · ${this.tr("expires")}: ${(/* @__PURE__ */ new Date(e.expires * 1e3)).toLocaleString(this.lang)}</p>${this.hass?.user?.is_admin ? R`<div class="actions"><button ?disabled=${this.busy} @click=${() => this.mutate("respond", {
			id: e.id,
			choice: "accept"
		})}>${this.tr(e.automatic_preview ? "apply" : e.simulation ? "simulate" : "execute")}</button><button ?disabled=${this.busy} @click=${() => this.mutate("respond", {
			id: e.id,
			choice: "skip"
		})}>${this.tr("skip")}</button></div>` : V}</section>`)}`;
	}
	sourceSummary(e) {
		return R`${Object.entries(e.samples ?? {}).filter(([, e]) => e.sources.length).map(([e, t]) => R`
   <details class="source-summary">
    <summary>${this.tr(e)} · ${this.sourceHealth(t)}${this.sourceSpread(e, t)}</summary>
    <p>${this.tr("source_confidence")}: ${this.num((t.confidence ?? 0) * 100, "%")}</p>
    ${t.sources.map((e) => R`<p>${e.name}: ${this.num(e.value)} ·
     ${this.tr(e.included ? "included" : "excluded")} ·
     ${this.tr("sample_age")}: ${this.num(e.age_seconds === null ? null : e.age_seconds / 60, "min")} / ${this.num(e.maximum_age_seconds / 60, "min")}
     ${e.flags?.length ? R` · ${e.flags.map((e) => this.reason(e)).join(", ")}` : V}</p>`)}
   </details>`)}`;
	}
	settingGroup(e) {
		return e.key.startsWith("vacation") || e.key === "home_zone" ? "vacation" : e.group;
	}
	groupDescription(e) {
		return {
			presence: ["persoon, beweging en kantoor", "person, motion and office"],
			decision_log: ["adviezen, onderbouwing en export", "advice, evidence and export"],
			general: ["modus, meldingen, pauze", "mode, notifications, pause"],
			sources: ["sensoren, weer en aanwezigheid", "sensors, weather and presence"],
			tariffs: ["leverancier, prijzen en kosten", "supplier, prices and costs"],
			comfort: ["temperaturen en tijdvakken", "temperatures and schedules"],
			ventilation: ["standen, capaciteit en grenzen", "stages, capacity and limits"],
			drying: ["vocht, douche en nadrogen", "humidity, shower and drying"],
			air_quality: ["CO₂ en luchtkwaliteit", "CO₂ and air quality"],
			shower: ["beweging, water en maximale duur", "motion, water and maximum duration"],
			vacation: ["niemand thuis, begin en einde", "nobody home, start and end"],
			zones: ["ruimtes, verdiepingen en apparaten", "rooms, floors and devices"],
			model: ["leren, kwaliteit en referentie", "learning, quality and reference"],
			safety: ["bevoegdheid en grenzen", "authority and limits"],
			journal: ["dagrecords, export en herstel", "day records, export and recovery"],
			previous_model: ["oude modellen en aannames", "previous models and assumptions"],
			arrival: ["thuiskomst en opwarmen", "arrival and warming"],
			physics: ["woning en luchtstromen", "house and airflow"],
			airflow: ["ventilatie en luchtstromen", "ventilation and airflow"],
			advanced: ["overige instellingen", "other settings"]
		}[e]?.[this.lang === "nl" ? 0 : 1] ?? "";
	}
	groupLabel(e) {
		return e === "vacation" ? this.tr("vacation") : e === "zones" ? this.lang === "nl" ? "Ruimtes en apparaten" : "Rooms and devices" : this.tr("groups." + e);
	}
	settings() {
		let e = this.settingsView;
		if (!e) return R`<p>${this.tr("loading")}</p>`;
		let t = [
			"general",
			"notifications",
			"airco",
			"exclusions",
			"presence",
			"sources",
			"tariffs",
			"comfort",
			"ventilation",
			"shower",
			"vacation",
			"zones",
			"drying",
			"air_quality",
			"model",
			"journal",
			"decision_log",
			"previous_model",
			"arrival",
			"physics",
			"airflow",
			"safety",
			"advanced"
		], n = [...new Set(e.fields.filter((e) => e.kind !== "zones").map((e) => this.settingGroup(e))), "zones"].sort((e, n) => (t.includes(e) ? t.indexOf(e) : 99) - (t.includes(n) ? t.indexOf(n) : 99)), r = n.includes(this.settingsSection) ? this.settingsSection : n[0], i = !!this.query.trim();
		return R`<div class="settings-top"><div><h2>${this.tr("settings")}</h2><p class="muted">${this.lang === "nl" ? "Wijzigingen worden bewaard met Instellingen opslaan." : "Changes persist when you Save settings."}</p></div><input class="search" type="search" aria-label=${this.tr("search")} placeholder=${this.tr("search")} .value=${this.query} @input=${(e) => this.query = e.target.value}></div><div class="settings-layout"><nav class="settings-nav" aria-label=${this.lang === "nl" ? "Instellingencategorieën" : "Settings categories"}>${n.map((e) => R`<button class=${!i && r === e ? "active" : ""} aria-current=${!i && r === e ? "page" : V} @click=${() => {
			this.settingsSection = e, this.query = "", this.wizardStep = -1;
		}}><strong>${this.groupLabel(e)}</strong><small>${this.groupDescription(e)}</small></button>`)}</nav><div class="settings-content"><div class="settings-tools">${this.wizardStep >= 0 ? this.wizard() : R`<button @click=${() => this.startWizard()}>${this.tr("setup_wizard")}</button>`}</div>${this.impactView()}
  ${(this.wizardStep < 0 || this.wizardStep === 0 ? n : []).filter((e) => e !== "zones" && (i || e === r)).map((t) => {
			let n = e.fields.filter((e) => e.kind !== "zones" && this.settingGroup(e) === t && (!i || (e.label[this.lang] + " " + e.help[this.lang]).toLowerCase().includes(this.query.toLowerCase())));
			return n.length ? R`<section class="card"><h2>${this.groupLabel(t)}</h2>${n.map((e) => R`${this.field(e)}${this.isNotificationField(e.key) ? this.notificationPreview(e.key) : V}`)}</section>` : V;
		})}
  ${this.wizardStep < 0 && (r === "zones" || i) || [1, 2].includes(this.wizardStep) ? R`<section class="card"><h2>${this.tr("zone")}</h2>${this.zones().map((e, t) => this.zoneEditor(e, t))}<button @click=${() => this.change("zones", [...this.zones(), {
			id: "zone_" + crypto.randomUUID().replaceAll("-", "").slice(0, 12),
			name: this.tr("default_name")
		}])}>+ ${this.tr("add")}</button></section>` : V}
  <div class="settings-actions"><button @click=${() => this.previewSettings()}>${this.tr("preview_changes")}</button><button class="primary" ?disabled=${this.busy} @click=${() => this.mutate("settings", this.draft)}>${this.tr("save")}</button><button @click=${() => Q("thermis-config.json", JSON.stringify({
			domain: Z,
			version: 1,
			settings: this.draft
		}, null, 2), "application/json")}>${this.tr("export")}</button><label><button @click=${() => this.renderRoot.querySelector("#import")?.click()}>${this.tr("import_config")}</button><input id="import" type="file" accept="application/json" hidden @change=${async (e) => {
			try {
				let t = e.target.files?.[0];
				if (!t) return;
				if (t.size > 5e5) throw Error("Configuration too large");
				await this.mutate("import", JSON.parse(await t.text()));
			} catch (e) {
				this.error = String(e);
			}
		}}></label><button @click=${() => {
			confirm(this.tr("confirm_reset")) && this.mutate("reset");
		}}>${this.tr("reset")}</button></div></div></div>`;
	}
	diagnostics(e) {
		return R`<thermis-context-sources .hass=${this.hass} .entities=${e.context_sources ?? []} .cvEntities=${e.cv_comparison_sources ?? []}></thermis-context-sources>${this.notificationStatus(e)}${this.overview(e)}${this.presenceInfo(e)}${this.maintenanceView(e)}${this.ownershipDetails(e)}${this.practiceView(e)}<section class="card"><h2>${this.tr("diagnostics")}</h2><div class="stat"><span>${this.tr("mode")}</span><strong>${this.reason(e.mode)}</strong></div><div class="stat"><span>${this.tr("armed")}</span><strong>${this.tr("authority_" + (e.control ?? "shadow"))}</strong></div><button @click=${async () => {
			try {
				let e = await this.ws("read", { view: "diagnostics" });
				Q("thermis-diagnostics.json", JSON.stringify(e, null, 2), "application/json");
			} catch (e) {
				this.error = String(e);
			}
		}}>${this.tr("diagnostic_export")}</button></section>
  <section class="card"><h2>${this.tr("issues")}</h2>${e.issues.length ? e.issues.map((e) => R`<p class="banner">${this.tr(e.role ?? "source")} · ${e.entity ? this.entityName(e.entity) : e.zone ?? ""}<br><span class="muted">${this.reason(e.code)}${e.age_seconds === void 0 ? V : R` · ${this.tr("sample_age")}: ${this.num(e.age_seconds / 60, "min")} / ${this.num((e.maximum_age_seconds ?? 0) / 60, "min")}`}${e.required_sources === void 0 ? V : R` · ${e.valid_sources}/${e.required_sources}`}</span></p>`) : R`<p class="good">${this.tr("no_issues")}</p>`}</section><section class="card"><h2>${this.tr("events")}</h2><div class="table-scroll"><table><thead><tr><th>${this.tr("now")}</th><th>${this.tr("zone")}</th><th>${this.tr("reason")}</th></tr></thead><tbody>${[...e.events].reverse().map((e) => R`<tr><td>${new Date(e.at).toLocaleString(this.lang)}</td><td>${e.zone ?? "—"}</td><td>${e.code} · ${this.reason(e.reason ?? null)}</td></tr>`)}</tbody></table>${e.events.length ? V : R`<p class="muted">${this.tr("no_events")}</p>`}</div></section>`;
	}
};
function je() {
	let e = "thermis-fonts";
	if (document.getElementById(e)) return;
	let t = document.createElement("style");
	t.id = e, t.textContent = [
		[
			"Inter",
			400,
			"inter-latin-400-normal.woff2"
		],
		[
			"Inter",
			600,
			"inter-latin-600-normal.woff2"
		],
		[
			"Inter",
			700,
			"inter-latin-700-normal.woff2"
		],
		[
			"Space Grotesk",
			700,
			"space-grotesk-latin-700-normal.woff2"
		]
	].map(([e, t, n]) => `@font-face{font-family:'${e}';font-weight:${t};font-display:swap;src:url('/${Z}_static/fonts/${n}') format('woff2')}`).join(""), document.head.append(t);
}
je(), customElements.get("thermis-panel") || customElements.define("thermis-panel", Ae);
var Me = class extends q {
	constructor(...e) {
		super(...e), this.config = {}, this.error = "";
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			data: { state: !0 },
			config: { attribute: !1 },
			error: { state: !0 }
		};
	}
	setConfig(e) {
		this.config = e;
	}
	getCardSize() {
		return 3;
	}
	connectedCallback() {
		super.connectedCallback(), this.timer = window.setInterval(() => void this.load(), 3e4);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), clearInterval(this.timer);
	}
	updated(e) {
		e.has("hass") && !this.data && this.load();
	}
	async load() {
		if (this.hass) try {
			let e = this.config.entry_id;
			e ||= (await this.hass.callWS({ type: "thermis/read" })).entries[0]?.id, e && (this.data = await this.hass.callWS({
				type: "thermis/read",
				entry_id: e
			}));
		} catch (e) {
			this.error = String(e);
		}
	}
	render() {
		let e = this.data?.zones.filter((e) => !this.config.zone || e.id === this.config.zone) ?? [];
		return R`<ha-card header=${Z.toUpperCase()}><div style="padding:16px"><p>${Y(J(this.hass?.language), this.data?.armed ? "reasons." + this.data.mode : "shadow")}</p>${this.error ? R`<p>${this.error}</p>` : V}${e.map((e) => R`<p><b>${e.name || e.id}</b> · ${e.temperature ?? "—"} °C · ${e.humidity ?? "—"} %<br>${Y(J(this.hass?.language), "desired")}: ${e.decision.desired ?? "—"} · ${Y(J(this.hass?.language), "reasons." + e.decision.reason)}</p>`)}</div></ha-card>`;
	}
};
customElements.get("thermis-card") || customElements.define("thermis-card", Me);
var $ = window;
$.customCards = $.customCards ?? [], $.customCards.some((e) => e.type === "thermis-card") || $.customCards.push({
	type: "thermis-card",
	name: Z.toUpperCase(),
	description: "Qualified observations and shadow proposals"
});
export { Ae as Panel };
