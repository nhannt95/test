var __SyntheticaUI = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.js
  var index_exports = {};
  __export(index_exports, {
    default: () => index_default
  });

  // src/core/helpers.js
  function cn(...args) {
    const out = [];
    for (const a of args) {
      if (!a) continue;
      if (typeof a === "string") out.push(a);
      else if (Array.isArray(a)) out.push(cn(...a));
      else if (typeof a === "object") {
        for (const [k, v] of Object.entries(a)) {
          if (v) out.push(k);
        }
      }
    }
    return out.join(" ");
  }
  function escapeHtml(value) {
    if (value == null) return "";
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function icon(name, size = 16, extraClass = "") {
    return `<span class="material-icons-outlined ${extraClass}" style="font-size:${size}px;line-height:1;">${escapeHtml(name)}</span>`;
  }
  function appendContent(container2, content) {
    if (content == null) return;
    if (content instanceof HTMLElement) container2.appendChild(content);
    else if (typeof content === "string") container2.innerHTML = content;
    else if (Array.isArray(content)) content.forEach((c) => appendContent(container2, c));
  }
  var _uid = 0;
  function uid(prefix = "ui") {
    _uid += 1;
    return `${prefix}-${_uid}-${Date.now().toString(36)}`;
  }
  function variant(name, value, map, fallback = "") {
    var _a, _b;
    return (_b = (_a = map[value]) != null ? _a : map[fallback]) != null ? _b : "";
  }
  function applyStyle(el, style) {
    if (!style) return;
    if (typeof style === "string") {
      el.style.cssText = (el.style.cssText ? el.style.cssText + ";" : "") + style;
    } else if (typeof style === "object") {
      Object.entries(style).forEach(([k, v]) => {
        if (k.includes("-")) el.style.setProperty(k, v);
        else el.style[k] = v;
      });
    }
  }

  // src/components/button.js
  var BASE = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
  var VARIANTS = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    link: "text-primary underline-offset-4 hover:underline",
    success: "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))] hover:bg-[hsl(var(--success)/0.9)]",
    warning: "bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))] hover:bg-[hsl(var(--warning)/0.9)]"
  };
  var SIZES = {
    sm: "h-8 rounded-md px-3 text-xs",
    md: "h-9 px-4 py-2",
    lg: "h-10 rounded-md px-8",
    icon: "h-9 w-9 p-0"
  };
  function button({
    label: label2 = "",
    icon: iconName,
    iconRight,
    variant: v = "default",
    size = "md",
    disabled = false,
    loading: loading2 = false,
    type = "button",
    className = "",
    onClick
  } = {}) {
    const btn = document.createElement("button");
    btn.type = type;
    btn.disabled = disabled || loading2;
    btn.className = cn(BASE, variant("v", v, VARIANTS, "default"), variant("s", size, SIZES, "md"), className);
    const spinner2 = loading2 ? `<span class="ui-anim-spin inline-block h-4 w-4 rounded-full border-2 border-current border-r-transparent" aria-hidden="true"></span>` : "";
    btn.innerHTML = spinner2 + (iconName && !loading2 ? icon(iconName, 16) : "") + (label2 ? `<span>${escapeHtml(label2)}</span>` : "") + (iconRight ? icon(iconRight, 16) : "");
    if (onClick) {
      btn.addEventListener("click", (e) => {
        const result = onClick(e);
        if (result && typeof result.then === "function") {
          btn.setLoading(true);
          result.finally(() => btn.setLoading(false));
        }
      });
    }
    btn.setLoading = (v2) => {
      loading2 = !!v2;
      btn.disabled = disabled || loading2;
      const spinEl = btn.querySelector(".ui-anim-spin");
      if (loading2 && !spinEl) {
        btn.insertAdjacentHTML(
          "afterbegin",
          `<span class="ui-anim-spin inline-block h-4 w-4 rounded-full border-2 border-current border-r-transparent" aria-hidden="true"></span>`
        );
      } else if (!loading2 && spinEl) {
        spinEl.remove();
      }
    };
    btn.setDisabled = (v2) => {
      disabled = !!v2;
      btn.disabled = disabled || loading2;
    };
    btn.isLoading = () => loading2;
    return btn;
  }

  // src/components/card.js
  var SHADOWS = {
    none: "",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl",
    "2xl": "shadow-2xl"
  };
  function card({
    title,
    description,
    content,
    footer,
    action,
    shadow = "sm",
    bordered = true,
    className = "",
    style
  } = {}) {
    var _a;
    const el = document.createElement("div");
    el.className = cn(
      "rounded-lg bg-card text-card-foreground",
      bordered && "border",
      (_a = SHADOWS[shadow]) != null ? _a : SHADOWS.sm,
      className
    );
    applyStyle(el, style);
    let html = "";
    if (title || description || action) {
      html += `<div class="flex flex-row items-start justify-between space-y-0 p-6 ${content == null && footer == null ? "" : "pb-4"}">`;
      html += `<div class="space-y-1.5">`;
      if (title) html += `<h3 class="text-lg font-semibold leading-none tracking-tight">${escapeHtml(title)}</h3>`;
      if (description) html += `<p class="text-sm text-muted-foreground">${escapeHtml(description)}</p>`;
      html += `</div>`;
      html += `<div data-card-action></div>`;
      html += `</div>`;
    }
    if (content != null) html += `<div class="p-6 ${title || description || action ? "pt-0" : ""}" data-card-content></div>`;
    if (footer != null) html += `<div class="flex items-center p-6 pt-0" data-card-footer></div>`;
    el.innerHTML = html;
    if (action != null) {
      const slot = el.querySelector("[data-card-action]");
      if (slot) appendContent(slot, action);
    }
    if (content != null) appendContent(el.querySelector("[data-card-content]"), content);
    if (footer != null) appendContent(el.querySelector("[data-card-footer]"), footer);
    return el;
  }

  // src/components/statCard.js
  var SHADOWS2 = {
    none: "",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl",
    "2xl": "shadow-2xl"
  };
  function statCard({
    title,
    value,
    unit,
    hint,
    icon: iconName,
    tone = "default",
    extra,
    onClick,
    shadow = "sm",
    bordered = true,
    className = "",
    style
  } = {}) {
    var _a;
    const tones = {
      default: "bg-muted text-muted-foreground",
      success: "bg-[hsl(var(--success)/0.12)] text-[hsl(var(--success))]",
      warning: "bg-[hsl(var(--warning)/0.12)] text-[hsl(var(--warning))]",
      destructive: "bg-destructive/10 text-destructive",
      info: "bg-[hsl(var(--info)/0.12)] text-[hsl(var(--info))]"
    };
    const toneCls = tones[tone] || tones.default;
    const el = document.createElement(onClick ? "button" : "div");
    if (onClick) el.type = "button";
    el.className = cn(
      "group relative flex flex-col gap-3 rounded-xl bg-card text-card-foreground p-5 text-left",
      bordered && "border",
      (_a = SHADOWS2[shadow]) != null ? _a : SHADOWS2.sm,
      "transition-colors",
      onClick && "cursor-pointer hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    );
    applyStyle(el, style);
    el.innerHTML = `
        <div class="flex items-start justify-between gap-3">
            <div class="text-sm font-medium text-muted-foreground">${escapeHtml(title != null ? title : "")}</div>
            ${iconName ? `<div class="${cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full", toneCls)}">${icon(iconName, 18)}</div>` : ""}
        </div>
        <div class="flex items-baseline gap-1.5">
            <div class="text-3xl font-semibold tracking-tight text-foreground">${escapeHtml(value != null ? value : "")}</div>
            ${unit ? `<div class="text-xs font-medium text-muted-foreground uppercase tracking-wider">${escapeHtml(unit)}</div>` : ""}
        </div>
        ${hint ? `<div class="text-xs text-muted-foreground">${escapeHtml(hint)}</div>` : ""}
        ${extra != null ? `<div data-extra></div>` : ""}
    `;
    if (extra != null) appendContent(el.querySelector("[data-extra]"), extra);
    if (onClick) el.addEventListener("click", onClick);
    el.setValue = (v) => {
      const node = el.querySelector("div.text-3xl");
      if (node) node.textContent = v == null ? "" : String(v);
    };
    el.setHint = (h) => {
      let node = el.querySelector('div.text-xs.text-muted-foreground:not([class*="uppercase"])');
      if (!node && h) {
        node = document.createElement("div");
        node.className = "text-xs text-muted-foreground";
        const extraSlot = el.querySelector("[data-extra]");
        el.insertBefore(node, extraSlot || null);
      }
      if (node) node.textContent = h != null ? h : "";
    };
    return el;
  }

  // src/components/badge.js
  var BASE2 = "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors";
  var VARIANTS2 = {
    default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
    secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
    destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
    outline: "text-foreground",
    success: "border-transparent bg-[hsl(var(--success)/0.15)] text-[hsl(var(--success))]",
    warning: "border-transparent bg-[hsl(var(--warning)/0.15)] text-[hsl(var(--warning))]",
    info: "border-transparent bg-[hsl(var(--info)/0.15)] text-[hsl(var(--info))]"
  };
  function badge({ label: label2 = "", variant: v = "default", icon: iconName, dot = false, className = "" } = {}) {
    const el = document.createElement("span");
    el.className = cn(BASE2, variant("v", v, VARIANTS2, "default"), className);
    el.innerHTML = (dot ? `<span class="h-1.5 w-1.5 rounded-full bg-current"></span>` : "") + (iconName ? icon(iconName, 12) : "") + (label2 ? `<span>${escapeHtml(label2)}</span>` : "");
    return el;
  }

  // src/components/separator.js
  function separator({ orientation = "horizontal", className = "" } = {}) {
    const el = document.createElement("div");
    el.setAttribute("role", "separator");
    el.className = cn(
      "shrink-0 bg-border",
      orientation === "vertical" ? "h-full w-px" : "h-px w-full",
      className
    );
    return el;
  }

  // src/components/skeleton.js
  function skeleton({ width, height, shape = "rect", className = "" } = {}) {
    const el = document.createElement("div");
    el.className = cn(
      "ui-anim-pulse bg-muted",
      shape === "circle" && "rounded-full",
      shape === "rect" && "rounded-md",
      shape === "text" && "rounded h-4",
      className
    );
    if (width != null) el.style.width = typeof width === "number" ? width + "px" : width;
    if (height != null) el.style.height = typeof height === "number" ? height + "px" : height;
    return el;
  }

  // src/components/progress.js
  var COLORS = {
    default: "bg-primary",
    success: "bg-[hsl(var(--success))]",
    warning: "bg-[hsl(var(--warning))]",
    destructive: "bg-destructive",
    info: "bg-[hsl(var(--info))]"
  };
  var CIRC_COLORS = {
    default: "hsl(var(--primary))",
    success: "hsl(var(--success))",
    warning: "hsl(var(--warning))",
    destructive: "hsl(var(--destructive))",
    info: "hsl(var(--info))"
  };
  function progress({
    value = 0,
    max = 100,
    color = "default",
    size = "md",
    indeterminate = false,
    showLabel = false,
    label: label2,
    striped = false,
    animatedStripes = false,
    duration = 400,
    className = ""
  } = {}) {
    if (animatedStripes) striped = true;
    const effectiveSize = showLabel === "inside" ? size === "sm" ? "md" : "lg" : size;
    const sizeCls = { sm: "h-1", md: "h-2", lg: "h-4", xl: "h-6" }[effectiveSize] || "h-2";
    const fill = variant("c", color, COLORS, "default");
    const pct = Math.max(0, Math.min(100, value / max * 100));
    const formatLabel = (v, p) => {
      if (typeof label2 === "function") return label2(v, p);
      if (typeof label2 === "string") return label2;
      return Math.round(p) + "%";
    };
    const wrap = document.createElement("div");
    wrap.className = cn("ui-progress w-full", className);
    const showOutside = showLabel === true || showLabel === "outside";
    const showInside = showLabel === "inside";
    const showTooltip = showLabel === "tooltip";
    let outsideEl = null;
    if (showOutside && !indeterminate) {
      outsideEl = document.createElement("div");
      outsideEl.className = "flex items-center justify-between mb-1 text-xs font-medium text-muted-foreground";
      outsideEl.innerHTML = `<span class="ui-progress-label-text"></span><span class="ui-progress-label-pct tabular-nums text-foreground"></span>`;
      outsideEl.querySelector(".ui-progress-label-text").textContent = typeof label2 === "string" ? label2 : "";
      outsideEl.querySelector(".ui-progress-label-pct").textContent = typeof label2 === "string" ? Math.round(pct) + "%" : formatLabel(value, pct);
      wrap.appendChild(outsideEl);
    }
    const track = document.createElement("div");
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", String(max));
    if (!indeterminate) track.setAttribute("aria-valuenow", String(value));
    track.className = cn("ui-progress-track relative w-full overflow-hidden rounded-full bg-secondary", sizeCls);
    if (showTooltip && !indeterminate) track.title = formatLabel(value, pct);
    const bar = document.createElement("div");
    bar.className = cn(
      "ui-progress-bar h-full",
      fill,
      striped && "ui-progress-striped",
      animatedStripes && "ui-progress-stripes-anim",
      indeterminate && "ui-progress-indeterminate"
    );
    bar.style.transition = indeterminate ? "none" : `width ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
    bar.style.width = indeterminate ? "40%" : pct + "%";
    track.appendChild(bar);
    let insideEl = null;
    if (showInside && !indeterminate) {
      insideEl = document.createElement("span");
      insideEl.className = "ui-progress-label-inside absolute inset-0 flex items-center justify-center text-[10px] font-semibold text-primary-foreground mix-blend-difference";
      insideEl.textContent = formatLabel(value, pct);
      track.appendChild(insideEl);
    }
    wrap.appendChild(track);
    function applyValue(v, animate = true) {
      const p = Math.max(0, Math.min(100, v / max * 100));
      bar.style.transition = animate && !indeterminate ? `width ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)` : "none";
      bar.style.width = p + "%";
      track.setAttribute("aria-valuenow", String(v));
      if (showTooltip) track.title = formatLabel(v, p);
      if (insideEl) insideEl.textContent = formatLabel(v, p);
      if (outsideEl) outsideEl.querySelector(".ui-progress-label-pct").textContent = typeof label2 === "string" ? Math.round(p) + "%" : formatLabel(v, p);
    }
    wrap.setValue = (v, animate = true) => applyValue(v, animate);
    wrap.getValue = () => Number(track.getAttribute("aria-valuenow") || 0);
    wrap.setColor = (newColor) => {
      const newFill = variant("c", newColor, COLORS, "default");
      Object.values(COLORS).forEach((cls) => cls && bar.classList.remove(...cls.split(" ")));
      newFill.split(" ").forEach((cls) => cls && bar.classList.add(cls));
    };
    return wrap;
  }
  function circularProgress({
    value = 0,
    max = 100,
    size = 56,
    strokeWidth = 5,
    color = "default",
    indeterminate = false,
    showLabel = false,
    label: label2,
    duration = 500,
    className = ""
  } = {}) {
    const stroke = CIRC_COLORS[color] || CIRC_COLORS.default;
    const radius = (size - strokeWidth) / 2;
    const circ = 2 * Math.PI * radius;
    const pctInit = Math.max(0, Math.min(100, value / max * 100));
    const offsetInit = circ - pctInit / 100 * circ;
    const formatLabel = (v, p) => {
      if (typeof label2 === "function") return label2(v, p);
      if (typeof label2 === "string") return label2;
      return Math.round(p) + "%";
    };
    const wrap = document.createElement("div");
    wrap.className = cn("ui-circ-progress relative inline-flex items-center justify-center", className);
    wrap.style.width = size + "px";
    wrap.style.height = size + "px";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", size);
    svg.setAttribute("height", size);
    svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
    if (indeterminate) svg.classList.add("ui-anim-spin");
    const track = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    track.setAttribute("cx", size / 2);
    track.setAttribute("cy", size / 2);
    track.setAttribute("r", radius);
    track.setAttribute("fill", "none");
    track.setAttribute("stroke", "hsl(var(--secondary))");
    track.setAttribute("stroke-width", strokeWidth);
    const fill = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    fill.setAttribute("cx", size / 2);
    fill.setAttribute("cy", size / 2);
    fill.setAttribute("r", radius);
    fill.setAttribute("fill", "none");
    fill.setAttribute("stroke", stroke);
    fill.setAttribute("stroke-width", strokeWidth);
    fill.setAttribute("stroke-linecap", "round");
    fill.setAttribute("stroke-dasharray", circ);
    fill.setAttribute("stroke-dashoffset", indeterminate ? circ * 0.75 : offsetInit);
    fill.setAttribute("transform", `rotate(-90 ${size / 2} ${size / 2})`);
    if (!indeterminate) fill.style.transition = `stroke-dashoffset ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
    svg.appendChild(track);
    svg.appendChild(fill);
    wrap.appendChild(svg);
    wrap.setAttribute("role", "progressbar");
    wrap.setAttribute("aria-valuemin", "0");
    wrap.setAttribute("aria-valuemax", String(max));
    if (!indeterminate) wrap.setAttribute("aria-valuenow", String(value));
    let labelEl = null;
    if (showLabel && !indeterminate) {
      labelEl = document.createElement("span");
      labelEl.className = "absolute inset-0 flex items-center justify-center tabular-nums font-semibold text-foreground";
      labelEl.style.fontSize = Math.max(10, Math.round(size * 0.22)) + "px";
      labelEl.textContent = formatLabel(value, pctInit);
      wrap.appendChild(labelEl);
    }
    wrap.setValue = (v, animate = true) => {
      if (indeterminate) return;
      const p = Math.max(0, Math.min(100, v / max * 100));
      fill.style.transition = animate ? `stroke-dashoffset ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)` : "none";
      fill.setAttribute("stroke-dashoffset", circ - p / 100 * circ);
      wrap.setAttribute("aria-valuenow", String(v));
      if (labelEl) labelEl.textContent = formatLabel(v, p);
    };
    wrap.getValue = () => Number(wrap.getAttribute("aria-valuenow") || 0);
    return wrap;
  }

  // src/components/counter.js
  function counter({
    value = 0,
    places,
    fontSize = 32,
    padding = 0,
    gap = 4,
    borderRadius = 4,
    horizontalPadding = 0,
    textColor = "inherit",
    fontWeight = "inherit",
    containerStyle,
    counterStyle,
    digitStyle,
    gradientHeight = 16,
    gradientFrom = "transparent",
    gradientTo = "transparent",
    digitPlaceHolders = false,
    stiffness = 120,
    damping = 20,
    className = ""
  } = {}) {
    const height = fontSize + padding;
    let currentValue = Number(value) || 0;
    let resolvedPlaces = places || derivePlaces(currentValue);
    const root = document.createElement("span");
    root.className = cn("ui-counter relative inline-block", className);
    applyStyle2(root, containerStyle);
    const counter2 = document.createElement("span");
    counter2.className = "ui-counter-inner flex overflow-hidden leading-none";
    applyStyle2(counter2, {
      fontSize: fontSize + "px",
      gap: gap + "px",
      borderRadius: borderRadius + "px",
      paddingLeft: horizontalPadding + "px",
      paddingRight: horizontalPadding + "px",
      color: textColor,
      fontWeight,
      direction: "ltr"
    });
    applyStyle2(counter2, counterStyle);
    const digitStates = [];
    function buildDigits() {
      counter2.innerHTML = "";
      digitStates.length = 0;
      resolvedPlaces.forEach((place) => {
        const isDecimal = place === ".";
        const digit = document.createElement("span");
        digit.className = "ui-counter-digit relative overflow-hidden";
        applyStyle2(digit, { height: height + "px", width: isDecimal ? "auto" : "1ch" });
        applyStyle2(digit, digitStyle);
        if (isDecimal) {
          digit.style.display = "flex";
          digit.style.alignItems = "center";
          digit.style.justifyContent = "center";
          digit.textContent = ".";
          counter2.appendChild(digit);
          return;
        }
        const numbers = [];
        for (let i = 0; i < 10; i++) {
          const num = document.createElement("span");
          num.className = "ui-counter-num absolute inset-0 flex items-center justify-center";
          num.textContent = i;
          num.style.willChange = "transform";
          digit.appendChild(num);
          numbers.push(num);
        }
        counter2.appendChild(digit);
        digitStates.push({
          el: digit,
          place,
          isDecimal: false,
          numbers,
          // Animated value (rounded to this place); spring target & current
          target: getValueRoundedToPlace(currentValue, place),
          current: getValueRoundedToPlace(currentValue, place),
          velocity: 0
        });
      });
      applyPositions(true);
    }
    function applyPositions(force) {
      digitStates.forEach((s) => {
        for (let n = 0; n < 10; n++) {
          const placeValue = s.current % 10;
          let offset = (10 + n - placeValue) % 10;
          if (offset > 5) offset -= 10;
          s.numbers[n].style.transform = `translateY(${offset * height}px)`;
        }
        if (!digitPlaceHolders && s.place > currentValue && s.place > 1) {
          s.el.style.opacity = "0";
          s.el.style.width = "0";
          s.el.style.marginLeft = `-${gap}px`;
          s.el.style.overflow = "hidden";
        } else {
          s.el.style.opacity = "";
          s.el.style.width = "1ch";
          s.el.style.marginLeft = "";
          s.el.style.overflow = "hidden";
        }
      });
    }
    let rafId = null;
    let lastT = 0;
    const dtFixed = 1 / 60;
    function tick(t) {
      if (!lastT) lastT = t;
      let dt = (t - lastT) / 1e3;
      lastT = t;
      if (dt > 0.1) dt = 0.1;
      let stillMoving = false;
      digitStates.forEach((s) => {
        const diff = s.target - s.current;
        if (Math.abs(diff) < 1e-3 && Math.abs(s.velocity) < 1e-3) {
          s.current = s.target;
          s.velocity = 0;
          return;
        }
        stillMoving = true;
        let remaining = dt;
        while (remaining > 0) {
          const step = Math.min(remaining, dtFixed);
          remaining -= step;
          const force = (s.target - s.current) * stiffness - s.velocity * damping;
          s.velocity += force * step;
          s.current += s.velocity * step;
        }
      });
      applyPositions();
      if (stillMoving) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        lastT = 0;
      }
    }
    function startAnim() {
      if (rafId) return;
      lastT = 0;
      rafId = requestAnimationFrame(tick);
    }
    function setValueInternal(newValue, animate = true) {
      currentValue = Number(newValue) || 0;
      if (!places) {
        const newPlaces = derivePlaces(currentValue);
        if (newPlaces.length !== resolvedPlaces.length) {
          resolvedPlaces = newPlaces;
          buildDigits();
          return;
        }
      }
      digitStates.forEach((s) => {
        s.target = getValueRoundedToPlace(currentValue, s.place);
        if (!animate) s.current = s.target;
      });
      if (animate) startAnim();
      else applyPositions();
    }
    counter2.style.position = "relative";
    root.appendChild(counter2);
    const showGradients = gradientFrom !== "transparent" || gradientTo !== "transparent";
    if (showGradients) {
      const grad = document.createElement("span");
      grad.className = "pointer-events-none absolute inset-0";
      grad.innerHTML = `
            <span class="absolute top-0 left-0 right-0" style="height:${gradientHeight}px;background:linear-gradient(to bottom, ${gradientFrom}, ${gradientTo});"></span>
            <span class="absolute bottom-0 left-0 right-0" style="height:${gradientHeight}px;background:linear-gradient(to top,   ${gradientFrom}, ${gradientTo});"></span>
        `;
      root.appendChild(grad);
    }
    buildDigits();
    root.setValue = (v, animate = true) => setValueInternal(v, animate);
    root.getValue = () => currentValue;
    root.setPlaces = (p) => {
      resolvedPlaces = p;
      buildDigits();
    };
    return root;
  }
  function derivePlaces(value) {
    const abs = Math.abs(Math.floor(value));
    if (abs === 0) return [1];
    const out = [];
    let p = 1;
    while (p <= abs) {
      out.unshift(p);
      p *= 10;
    }
    return out;
  }
  function normalizeNearInteger(num) {
    const nearest = Math.round(num);
    const tol = 1e-9 * Math.max(1, Math.abs(num));
    return Math.abs(num - nearest) < tol ? nearest : num;
  }
  function getValueRoundedToPlace(value, place) {
    return Math.floor(normalizeNearInteger(value / place));
  }
  function applyStyle2(el, style) {
    if (!style) return;
    if (typeof style === "string") {
      el.style.cssText = (el.style.cssText ? el.style.cssText + ";" : "") + style;
    } else if (typeof style === "object") {
      Object.entries(style).forEach(([k, v]) => {
        if (v == null) return;
        if (k.includes("-")) el.style.setProperty(k, v);
        else el.style[k] = v;
      });
    }
  }

  // src/components/label.js
  function label({ text = "", htmlFor, required = false, className = "" } = {}) {
    const el = document.createElement("label");
    el.className = cn(
      "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      className
    );
    if (htmlFor) el.htmlFor = htmlFor;
    el.innerHTML = escapeHtml(text) + (required ? ' <span class="text-destructive">*</span>' : "");
    return el;
  }

  // src/components/input.js
  var INPUT_CLASS = "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";
  function input({
    type = "text",
    label: labelText,
    value = "",
    placeholder = "",
    icon: iconName,
    iconRight,
    hint,
    error,
    disabled = false,
    readonly = false,
    required = false,
    clearable = false,
    name,
    autocomplete: autocomplete2,
    min,
    max,
    step,
    maxlength,
    onInput,
    onChange,
    onEnter,
    className = ""
  } = {}) {
    const id = uid("inp");
    const wrap = document.createElement("div");
    wrap.className = "w-full space-y-1.5";
    let labelHtml = "";
    if (labelText) {
      labelHtml = `<label class="text-sm font-medium leading-none" for="${id}">${escapeHtml(labelText)}${required ? ' <span class="text-destructive">*</span>' : ""}</label>`;
    }
    const attrs = [
      `type="${escapeHtml(type)}"`,
      `id="${id}"`,
      `value="${escapeHtml(value)}"`,
      placeholder ? `placeholder="${escapeHtml(placeholder)}"` : "",
      disabled ? "disabled" : "",
      readonly ? "readonly" : "",
      required ? "required" : "",
      name ? `name="${escapeHtml(name)}"` : "",
      autocomplete2 ? `autocomplete="${escapeHtml(autocomplete2)}"` : "",
      min != null ? `min="${escapeHtml(min)}"` : "",
      max != null ? `max="${escapeHtml(max)}"` : "",
      step != null ? `step="${escapeHtml(step)}"` : "",
      maxlength != null ? `maxlength="${escapeHtml(maxlength)}"` : ""
    ].filter(Boolean).join(" ");
    const paddingLeft = iconName ? "pl-9" : "";
    const paddingRight = iconRight || clearable ? "pr-9" : "";
    const errorBorder = error ? "border-destructive focus-visible:ring-destructive" : "";
    wrap.innerHTML = `
        ${labelHtml}
        <div class="relative">
            ${iconName ? `<span class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">${icon(iconName, 16)}</span>` : ""}
            <input class="${cn(INPUT_CLASS, paddingLeft, paddingRight, errorBorder, className)}" ${attrs} />
            ${clearable ? `<button type="button" tabindex="-1" class="ui-input-clear absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground rounded p-1 hidden" aria-label="Clear">${icon("close", 14)}</button>` : iconRight ? `<span class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">${icon(iconRight, 16)}</span>` : ""}
        </div>
        <div data-message>${error ? `<p class="text-xs font-medium text-destructive">${escapeHtml(error)}</p>` : hint ? `<p class="text-xs text-muted-foreground">${escapeHtml(hint)}</p>` : ""}</div>
    `;
    const inputEl = wrap.querySelector("input");
    const clearBtn = wrap.querySelector(".ui-input-clear");
    function syncClear() {
      if (!clearBtn) return;
      clearBtn.classList.toggle("hidden", !inputEl.value);
    }
    syncClear();
    if (onInput) inputEl.addEventListener("input", (e) => onInput(inputEl.value, e));
    if (onChange) inputEl.addEventListener("change", (e) => onChange(inputEl.value, e));
    if (onEnter) inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") onEnter(inputEl.value, e);
    });
    inputEl.addEventListener("input", syncClear);
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        inputEl.value = "";
        inputEl.dispatchEvent(new Event("input", { bubbles: true }));
        inputEl.dispatchEvent(new Event("change", { bubbles: true }));
        inputEl.focus();
        syncClear();
      });
    }
    wrap.input = inputEl;
    wrap.getValue = () => inputEl.value;
    wrap.setValue = (v) => {
      inputEl.value = v == null ? "" : String(v);
      syncClear();
    };
    wrap.focus = () => inputEl.focus();
    wrap.setError = (msg) => {
      const msgSlot = wrap.querySelector("[data-message]");
      if (msg) {
        inputEl.classList.add("border-destructive", "focus-visible:ring-destructive");
        msgSlot.innerHTML = `<p class="text-xs font-medium text-destructive">${escapeHtml(msg)}</p>`;
      } else {
        inputEl.classList.remove("border-destructive", "focus-visible:ring-destructive");
        msgSlot.innerHTML = hint ? `<p class="text-xs text-muted-foreground">${escapeHtml(hint)}</p>` : "";
      }
    };
    wrap.setDisabled = (d) => {
      inputEl.disabled = !!d;
    };
    return wrap;
  }
  function textarea({
    label: labelText,
    value = "",
    placeholder = "",
    rows = 4,
    hint,
    error,
    disabled = false,
    readonly = false,
    required = false,
    name,
    maxlength,
    autoresize = false,
    onInput,
    onChange,
    className = ""
  } = {}) {
    const id = uid("ta");
    const wrap = document.createElement("div");
    wrap.className = "w-full space-y-1.5";
    const errorBorder = error ? "border-destructive focus-visible:ring-destructive" : "";
    wrap.innerHTML = `
        ${labelText ? `<label class="text-sm font-medium leading-none" for="${id}">${escapeHtml(labelText)}${required ? ' <span class="text-destructive">*</span>' : ""}</label>` : ""}
        <textarea
            id="${id}"
            class="${cn("flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", errorBorder, className)}"
            rows="${rows}"
            ${placeholder ? `placeholder="${escapeHtml(placeholder)}"` : ""}
            ${disabled ? "disabled" : ""}
            ${readonly ? "readonly" : ""}
            ${required ? "required" : ""}
            ${name ? `name="${escapeHtml(name)}"` : ""}
            ${maxlength != null ? `maxlength="${escapeHtml(maxlength)}"` : ""}>${escapeHtml(value)}</textarea>
        <div data-message>${error ? `<p class="text-xs font-medium text-destructive">${escapeHtml(error)}</p>` : hint ? `<p class="text-xs text-muted-foreground">${escapeHtml(hint)}</p>` : ""}</div>
    `;
    const ta = wrap.querySelector("textarea");
    function resize() {
      ta.style.height = "auto";
      ta.style.height = ta.scrollHeight + "px";
    }
    if (autoresize) {
      ta.style.overflow = "hidden";
      ta.addEventListener("input", resize);
      setTimeout(resize, 0);
    }
    if (onInput) ta.addEventListener("input", (e) => onInput(ta.value, e));
    if (onChange) ta.addEventListener("change", (e) => onChange(ta.value, e));
    wrap.input = ta;
    wrap.getValue = () => ta.value;
    wrap.setValue = (v) => {
      ta.value = v == null ? "" : String(v);
      if (autoresize) resize();
    };
    wrap.focus = () => ta.focus();
    wrap.setDisabled = (d) => {
      ta.disabled = !!d;
    };
    wrap.setError = (msg) => {
      const msgSlot = wrap.querySelector("[data-message]");
      if (msg) {
        ta.classList.add("border-destructive", "focus-visible:ring-destructive");
        msgSlot.innerHTML = `<p class="text-xs font-medium text-destructive">${escapeHtml(msg)}</p>`;
      } else {
        ta.classList.remove("border-destructive", "focus-visible:ring-destructive");
        msgSlot.innerHTML = hint ? `<p class="text-xs text-muted-foreground">${escapeHtml(hint)}</p>` : "";
      }
    };
    return wrap;
  }

  // src/components/searchInput.js
  function searchInput({
    value = "",
    placeholder = "Search\u2026",
    name,
    icon: showIcon = true,
    clearable = true,
    autofocus = false,
    disabled = false,
    width = 220,
    maxWidth = 220,
    height = 45,
    debounce = 200,
    onInput,
    onSearch,
    onClear,
    className = ""
  } = {}) {
    const id = uid("search");
    const wrap = document.createElement("div");
    wrap.className = "ui-search-wrap relative inline-block";
    if (width != null) wrap.style.width = typeof width === "number" ? width + "px" : width;
    if (maxWidth != null) wrap.style.maxWidth = typeof maxWidth === "number" ? maxWidth + "px" : maxWidth;
    const iconHtml = showIcon ? `<span class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">${icon("search", 16)}</span>` : "";
    const padLeft = showIcon ? "padding-left:36px;" : "";
    const padRight = clearable ? "padding-right:36px;" : "";
    wrap.innerHTML = `
        ${iconHtml}
        <input
            type="text"
            id="${id}"
            class="${cn("ui-search-input", className)}"
            ${name ? `name="${escapeHtml(name)}"` : ""}
            placeholder="${escapeHtml(placeholder)}"
            value="${escapeHtml(value)}"
            ${autofocus ? "autofocus" : ""}
            ${disabled ? "disabled" : ""}
            style="height:${height}px;${padLeft}${padRight}"
        >
        ${clearable ? `<button type="button" tabindex="-1"
            class="ui-search-clear absolute right-2 top-1/2 -translate-y-1/2 hidden rounded-full p-1 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
            aria-label="Clear">${icon("close", 14)}</button>` : ""}
    `;
    const input2 = wrap.querySelector("input");
    const clearBtn = wrap.querySelector(".ui-search-clear");
    function syncClearVisibility() {
      if (!clearBtn) return;
      clearBtn.classList.toggle("hidden", !input2.value);
    }
    syncClearVisibility();
    let timer;
    function fireSearch(v) {
      if (onSearch) onSearch(v);
    }
    input2.addEventListener("input", (e) => {
      syncClearVisibility();
      if (onInput) onInput(input2.value, e);
      if (onSearch) {
        clearTimeout(timer);
        timer = setTimeout(() => fireSearch(input2.value), debounce);
      }
    });
    input2.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        clearTimeout(timer);
        fireSearch(input2.value);
      }
      if (e.key === "Escape" && input2.value) {
        input2.value = "";
        syncClearVisibility();
        fireSearch("");
        if (onClear) onClear();
      }
    });
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        input2.value = "";
        syncClearVisibility();
        input2.focus();
        if (onInput) onInput("", new Event("input"));
        if (onClear) onClear();
        fireSearch("");
      });
    }
    wrap.input = input2;
    wrap.getValue = () => input2.value;
    wrap.setValue = (v) => {
      input2.value = v == null ? "" : String(v);
      syncClearVisibility();
    };
    wrap.focus = () => input2.focus();
    wrap.clear = () => {
      input2.value = "";
      syncClearVisibility();
      fireSearch("");
    };
    return wrap;
  }

  // src/components/autocomplete.js
  function autocomplete({
    label: label2,
    value = "",
    placeholder = "Type to search\u2026",
    options,
    loadOptions,
    debounce = 250,
    icon: iconName = "search",
    freeInput = true,
    clearable = true,
    minChars = 0,
    emptyText = "No matches",
    loadingText = "Loading\u2026",
    hint,
    error,
    disabled = false,
    onChange,
    onInput,
    onSelect,
    renderOption,
    className = ""
  } = {}) {
    const id = uid("ac");
    const wrap = document.createElement("div");
    wrap.className = cn("ui-autocomplete relative w-full space-y-1.5", className);
    const normalize = (arr) => (arr || []).map((o) => typeof o === "string" ? { value: o, label: o } : o);
    let staticOpts = normalize(options);
    let currentList = staticOpts;
    let selectedOpt = null;
    let highlightIdx = -1;
    let isOpen = false;
    let isLoading = false;
    let debounceTimer;
    wrap.innerHTML = `
        ${label2 ? `<label class="text-sm font-medium leading-none" for="${id}">${escapeHtml(label2)}</label>` : ""}
        <div class="relative">
            ${iconName ? `<span class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">${icon(iconName, 16)}</span>` : ""}
            <input
                type="text" id="${id}" autocomplete="off" spellcheck="false"
                placeholder="${escapeHtml(placeholder)}"
                value="${escapeHtml(value)}"
                ${disabled ? "disabled" : ""}
                class="${cn(
      "flex h-9 w-full rounded-md border border-input bg-transparent py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
      iconName ? "pl-9" : "pl-3",
      clearable ? "pr-9" : "pr-3",
      error && "border-destructive focus-visible:ring-destructive"
    )}"
            >
            ${clearable ? `<button type="button" tabindex="-1"
                class="ui-ac-clear absolute right-2 top-1/2 -translate-y-1/2 hidden rounded-full p-1 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                aria-label="Clear">${icon("close", 14)}</button>` : ""}
            <div class="ui-ac-menu hidden absolute z-50 mt-1 w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md ui-anim-pop-in">
                <div class="ui-ac-options max-h-60 overflow-y-auto ui-scroll p-1"></div>
            </div>
        </div>
        <div data-message>${error ? `<p class="text-xs font-medium text-destructive">${escapeHtml(error)}</p>` : hint ? `<p class="text-xs text-muted-foreground">${escapeHtml(hint)}</p>` : ""}</div>
    `;
    const input2 = wrap.querySelector("input");
    const menu = wrap.querySelector(".ui-ac-menu");
    const optsHost = wrap.querySelector(".ui-ac-options");
    const clearBtn = wrap.querySelector(".ui-ac-clear");
    function syncClear() {
      if (clearBtn) clearBtn.classList.toggle("hidden", !input2.value);
    }
    syncClear();
    function highlightMatch(text, query) {
      if (!query) return escapeHtml(text);
      const i = String(text).toLowerCase().indexOf(query.toLowerCase());
      if (i < 0) return escapeHtml(text);
      const before = escapeHtml(text.slice(0, i));
      const match = escapeHtml(text.slice(i, i + query.length));
      const after = escapeHtml(text.slice(i + query.length));
      return `${before}<strong class="text-foreground bg-primary/20 rounded px-0.5">${match}</strong>${after}`;
    }
    function renderMenu() {
      optsHost.innerHTML = "";
      if (isLoading) {
        optsHost.innerHTML = `<div class="px-3 py-4 text-sm text-muted-foreground flex items-center gap-2">
                <span class="inline-block h-4 w-4 ui-anim-spin rounded-full border-2 border-muted-foreground border-r-transparent"></span>
                ${escapeHtml(loadingText)}
            </div>`;
        return;
      }
      if (!currentList.length) {
        optsHost.innerHTML = `<div class="px-3 py-4 text-sm text-muted-foreground text-center">${escapeHtml(emptyText)}</div>`;
        return;
      }
      const q = input2.value;
      currentList.forEach((opt, idx) => {
        const isHigh = idx === highlightIdx;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.idx = idx;
        btn.className = cn(
          "flex w-full items-start gap-2 rounded-sm px-2 py-1.5 text-sm outline-none text-left",
          isHigh ? "bg-accent text-accent-foreground" : "hover:bg-accent hover:text-accent-foreground"
        );
        if (renderOption) {
          const rendered = renderOption(opt, q);
          if (rendered instanceof HTMLElement) btn.appendChild(rendered);
          else btn.innerHTML = rendered;
        } else {
          btn.innerHTML = `
                    ${opt.icon ? icon(opt.icon, 14) : ""}
                    <div class="flex-1 min-w-0">
                        <div class="truncate">${highlightMatch(opt.label, q)}</div>
                        ${opt.hint ? `<div class="text-xs text-muted-foreground truncate">${escapeHtml(opt.hint)}</div>` : ""}
                    </div>
                `;
        }
        btn.addEventListener("mousedown", (e) => {
          e.preventDefault();
          pick(opt);
        });
        btn.addEventListener("mouseenter", () => {
          highlightIdx = idx;
          refreshHighlight();
        });
        optsHost.appendChild(btn);
      });
    }
    function refreshHighlight() {
      optsHost.querySelectorAll("button").forEach((b, i) => {
        const h = i === highlightIdx;
        b.classList.toggle("bg-accent", h);
        b.classList.toggle("text-accent-foreground", h);
      });
      const high = optsHost.querySelector(`button[data-idx="${highlightIdx}"]`);
      if (high) high.scrollIntoView({ block: "nearest" });
    }
    function open() {
      if (input2.value.length < minChars) return;
      document.querySelectorAll(".ui-ac-menu").forEach((m) => {
        if (m !== menu) m.classList.add("hidden");
      });
      menu.classList.remove("hidden");
      isOpen = true;
      renderMenu();
    }
    function close() {
      menu.classList.add("hidden");
      isOpen = false;
      highlightIdx = -1;
    }
    function pick(opt) {
      input2.value = opt.label;
      selectedOpt = opt;
      syncClear();
      close();
      if (onSelect) onSelect(opt);
      if (onChange) onChange(opt.value, opt);
    }
    function filterStatic(q) {
      if (!q) return staticOpts;
      const lower = q.toLowerCase();
      return staticOpts.filter(
        (o) => String(o.label).toLowerCase().includes(lower) || String(o.value).toLowerCase().includes(lower)
      );
    }
    async function refreshSuggestions() {
      const q = input2.value;
      if (q.length < minChars) {
        close();
        return;
      }
      if (loadOptions) {
        isLoading = true;
        renderMenu();
        try {
          const list = await loadOptions(q);
          currentList = normalize(list);
        } catch (e) {
          console.error("autocomplete loadOptions error", e);
          currentList = [];
        } finally {
          isLoading = false;
          highlightIdx = currentList.length ? 0 : -1;
          renderMenu();
        }
      } else {
        currentList = filterStatic(q);
        highlightIdx = currentList.length ? 0 : -1;
        renderMenu();
      }
    }
    input2.addEventListener("input", () => {
      syncClear();
      selectedOpt = null;
      if (onInput) onInput(input2.value);
      if (input2.value.length < minChars) {
        close();
        return;
      }
      open();
      clearTimeout(debounceTimer);
      if (loadOptions) {
        debounceTimer = setTimeout(refreshSuggestions, debounce);
      } else {
        refreshSuggestions();
      }
    });
    input2.addEventListener("focus", () => {
      if (input2.value.length >= minChars) {
        open();
        refreshSuggestions();
      }
    });
    input2.addEventListener("blur", () => {
      setTimeout(() => {
        close();
        if (!freeInput && !selectedOpt) {
          input2.value = "";
          syncClear();
          if (onChange) onChange("", null);
        } else if (!selectedOpt && freeInput) {
          if (onChange) onChange(input2.value, null);
        }
      }, 120);
    });
    input2.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!isOpen) {
          open();
          refreshSuggestions();
          return;
        }
        if (!currentList.length) return;
        highlightIdx = (highlightIdx + 1) % currentList.length;
        refreshHighlight();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (!currentList.length) return;
        highlightIdx = (highlightIdx - 1 + currentList.length) % currentList.length;
        refreshHighlight();
      } else if (e.key === "Enter") {
        if (isOpen && highlightIdx >= 0 && currentList[highlightIdx]) {
          e.preventDefault();
          pick(currentList[highlightIdx]);
        }
      } else if (e.key === "Escape") {
        close();
      }
    });
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        input2.value = "";
        selectedOpt = null;
        syncClear();
        close();
        if (onChange) onChange("", null);
        input2.focus();
      });
    }
    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) close();
    });
    wrap.input = input2;
    wrap.getValue = () => selectedOpt ? selectedOpt.value : freeInput ? input2.value : "";
    wrap.getSelected = () => selectedOpt;
    wrap.setValue = (v) => {
      if (v == null) {
        input2.value = "";
        selectedOpt = null;
        syncClear();
        return;
      }
      const match = staticOpts.find((o) => o.value === v);
      if (match) {
        selectedOpt = match;
        input2.value = match.label;
      } else {
        selectedOpt = null;
        input2.value = String(v);
      }
      syncClear();
    };
    wrap.setOptions = (next) => {
      staticOpts = normalize(next);
      currentList = staticOpts;
      if (isOpen) renderMenu();
    };
    wrap.focus = () => input2.focus();
    wrap.setDisabled = (d) => {
      disabled = !!d;
      input2.disabled = disabled;
      if (disabled) close();
    };
    wrap.setError = (msg) => {
      const slot = wrap.querySelector("[data-message]");
      if (msg) {
        input2.classList.add("border-destructive", "focus-visible:ring-destructive");
        slot.innerHTML = `<p class="text-xs font-medium text-destructive">${escapeHtml(msg)}</p>`;
      } else {
        input2.classList.remove("border-destructive", "focus-visible:ring-destructive");
        slot.innerHTML = hint ? `<p class="text-xs text-muted-foreground">${escapeHtml(hint)}</p>` : "";
      }
    };
    return wrap;
  }

  // src/components/htmlToMarkdown.js
  function htmlToMarkdown(html) {
    if (!html) return "";
    const doc = document.implementation.createHTMLDocument("md");
    doc.body.innerHTML = html;
    const md = walk(doc.body, { listDepth: 0, ordered: false }).trim();
    return md.replace(/\n{3,}/g, "\n\n");
  }
  function walk(node, ctx) {
    let out = "";
    node.childNodes.forEach((child) => {
      out += render(child, ctx);
    });
    return out;
  }
  function render(node, ctx) {
    if (node.nodeType === 3) return escapeText(node.nodeValue);
    if (node.nodeType !== 1) return "";
    const tag = node.tagName.toLowerCase();
    const inner = () => walk(node, ctx);
    switch (tag) {
      case "h1":
        return `
# ${inner()}

`;
      case "h2":
        return `
## ${inner()}

`;
      case "h3":
        return `
### ${inner()}

`;
      case "h4":
        return `
#### ${inner()}

`;
      case "h5":
        return `
##### ${inner()}

`;
      case "h6":
        return `
###### ${inner()}

`;
      case "p":
        return inner() + "\n\n";
      case "br":
        return "  \n";
      case "b":
      case "strong":
        return `**${inner()}**`;
      case "i":
      case "em":
        return `*${inner()}*`;
      case "u":
        return `<u>${inner()}</u>`;
      // MD has no native underline
      case "s":
      case "del":
      case "strike":
        return `~~${inner()}~~`;
      case "code":
        return `\`${inner()}\``;
      case "pre":
        return "\n```\n" + node.textContent + "\n```\n\n";
      case "a": {
        const href = node.getAttribute("href") || "";
        return `[${inner()}](${href})`;
      }
      case "img": {
        const src = node.getAttribute("src") || "";
        const alt = node.getAttribute("alt") || "";
        return `![${alt}](${src})`;
      }
      case "blockquote": {
        const text = inner().trim().split("\n").map((l) => "> " + l).join("\n");
        return "\n" + text + "\n\n";
      }
      case "ul":
      case "ol": {
        const ordered = tag === "ol";
        const childCtx = { listDepth: ctx.listDepth + 1, ordered };
        let i = 0;
        const items = Array.from(node.children).filter((c) => c.tagName === "LI").map((li) => {
          i++;
          const prefix = "  ".repeat(ctx.listDepth) + (ordered ? `${i}. ` : "- ");
          const content = walk(li, childCtx).trim().replace(/\n/g, "\n  ");
          return prefix + content;
        });
        return "\n" + items.join("\n") + "\n\n";
      }
      case "li":
        return inner();
      // handled by parent ul/ol
      case "hr":
        return "\n---\n\n";
      case "span":
      case "div":
      default:
        return inner();
    }
  }
  function escapeText(s) {
    return s.replace(/([\\`*_{}[\]()#+\-.!>])/g, "\\$1").replace(/^\s+/, (m) => m.replace(/\n/g, "\n"));
  }

  // src/components/editor.js
  var TOOLBAR_PRESETS = {
    minimal: [
      ["bold", "italic", "underline"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "clean"]
    ],
    standard: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ align: [] }],
      ["link", "blockquote", "code-block"],
      ["clean"]
    ],
    full: [
      [{ header: [1, 2, 3, 4, false] }, { font: [] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }, { background: [] }],
      [{ list: "ordered" }, { list: "bullet" }, { indent: "-1" }, { indent: "+1" }],
      [{ align: [] }],
      ["link", "image", "video", "blockquote", "code-block"],
      ["clean"]
    ]
  };
  function editor({
    value = "",
    placeholder = "",
    toolbar = "standard",
    height = 240,
    theme: theme2 = "snow",
    readOnly = false,
    onChange,
    className = ""
  } = {}) {
    if (typeof window === "undefined" || !window.Quill) {
      const err = document.createElement("div");
      err.className = "rounded-md border border-destructive bg-destructive/10 p-4 text-sm text-destructive";
      err.innerHTML = `<strong>Quill is not loaded.</strong> Add the CDN to your page:<br>
            <code class="text-xs">&lt;link href="https://cdn.jsdelivr.net/npm/quill@2.0/dist/quill.snow.css" rel="stylesheet"&gt;</code><br>
            <code class="text-xs">&lt;script src="https://cdn.jsdelivr.net/npm/quill@2.0/dist/quill.min.js"&gt;&lt;/script&gt;</code>`;
      return err;
    }
    const id = uid("editor");
    const wrap = document.createElement("div");
    wrap.className = cn("ui-editor rounded-md border border-input overflow-hidden bg-card", className);
    const host = document.createElement("div");
    host.id = id;
    host.style.height = typeof height === "number" ? height + "px" : height;
    wrap.appendChild(host);
    const toolbarConfig = typeof toolbar === "string" ? TOOLBAR_PRESETS[toolbar] || TOOLBAR_PRESETS.standard : toolbar;
    const q = new window.Quill(host, {
      theme: theme2,
      placeholder,
      readOnly,
      modules: { toolbar: toolbarConfig }
    });
    if (value) {
      q.clipboard.dangerouslyPasteHTML(value, "silent");
    }
    if (onChange) {
      q.on("text-change", () => {
        onChange(q.root.innerHTML, { plainText: q.getText() });
      });
    }
    wrap.quill = q;
    wrap.getHtml = () => q.root.innerHTML;
    wrap.getText = () => q.getText();
    wrap.getMarkdown = () => htmlToMarkdown(q.root.innerHTML);
    wrap.setHtml = (html) => {
      q.setContents([]);
      if (html) q.clipboard.dangerouslyPasteHTML(html, "silent");
    };
    wrap.setText = (text) => {
      q.setText(text || "");
    };
    wrap.focus = () => q.focus();
    wrap.setReadOnly = (b) => q.enable(!b);
    wrap.isEmpty = () => q.getLength() <= 1;
    return wrap;
  }

  // src/components/fileUpload.js
  function formatBytes(b) {
    if (b < 1024) return b + " B";
    if (b < 1024 * 1024) return (b / 1024).toFixed(1) + " KB";
    if (b < 1024 * 1024 * 1024) return (b / 1024 / 1024).toFixed(1) + " MB";
    return (b / 1024 / 1024 / 1024).toFixed(1) + " GB";
  }
  function fileUpload({
    label: labelText,
    accept,
    multiple = false,
    maxSize,
    hint,
    placeholder = "Drop files here or click to browse",
    onChange,
    onError,
    disabled = false,
    className = ""
  } = {}) {
    const id = uid("fu");
    const wrap = document.createElement("div");
    wrap.className = cn("w-full space-y-2", className);
    wrap.innerHTML = `
        ${labelText ? `<label for="${id}" class="text-sm font-medium leading-none">${escapeHtml(labelText)}</label>` : ""}
        <div class="ui-file-drop flex flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-input bg-transparent px-6 py-10 text-center transition-colors hover:bg-accent/40 cursor-pointer ${disabled ? "opacity-50 pointer-events-none" : ""}" tabindex="0">
            <input type="file" id="${id}" hidden ${accept ? `accept="${escapeHtml(accept)}"` : ""} ${multiple ? "multiple" : ""} ${disabled ? "disabled" : ""}>
            <span class="text-muted-foreground">${icon("cloud_upload", 28)}</span>
            <div class="text-sm font-medium">${escapeHtml(placeholder)}</div>
            ${accept || maxSize ? `<div class="text-xs text-muted-foreground">${[accept, maxSize ? `max ${formatBytes(maxSize)}` : ""].filter(Boolean).join(" \xB7 ")}</div>` : ""}
        </div>
        <div class="ui-file-list space-y-1"></div>
        ${hint ? `<p class="text-xs text-muted-foreground">${escapeHtml(hint)}</p>` : ""}
    `;
    const input2 = wrap.querySelector(`#${id}`);
    const drop = wrap.querySelector(".ui-file-drop");
    const list = wrap.querySelector(".ui-file-list");
    let files = [];
    function renderList() {
      list.innerHTML = files.map((f, i) => `
            <div class="flex items-center gap-2 rounded-md border bg-card px-3 py-2 text-sm">
                <span class="text-muted-foreground">${icon("description", 16)}</span>
                <div class="flex-1 min-w-0">
                    <div class="truncate font-medium">${escapeHtml(f.name)}</div>
                    <div class="text-xs text-muted-foreground">${formatBytes(f.size)}</div>
                </div>
                <button type="button" data-idx="${i}" aria-label="Remove"
                    class="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">${icon("close", 14)}</button>
            </div>`).join("");
      list.querySelectorAll("button[data-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = parseInt(btn.dataset.idx, 10);
          files.splice(i, 1);
          renderList();
          if (onChange) onChange(files);
        });
      });
    }
    function addFiles(newFiles) {
      const arr = Array.from(newFiles);
      const accepted = [];
      for (const f of arr) {
        if (maxSize && f.size > maxSize) {
          if (onError) onError(`${f.name} exceeds max size (${formatBytes(maxSize)})`, f);
          continue;
        }
        accepted.push(f);
      }
      files = multiple ? files.concat(accepted) : accepted.slice(0, 1);
      renderList();
      if (onChange) onChange(files);
    }
    drop.addEventListener("click", () => {
      if (!disabled) input2.click();
    });
    drop.addEventListener("keydown", (e) => {
      if (disabled) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        input2.click();
      }
    });
    input2.addEventListener("change", () => addFiles(input2.files));
    ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => {
      e.preventDefault();
      if (!disabled) drop.classList.add("bg-accent/40", "border-primary");
    }));
    ["dragleave", "dragend", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => {
      e.preventDefault();
      drop.classList.remove("bg-accent/40", "border-primary");
    }));
    drop.addEventListener("drop", (e) => {
      if (disabled) return;
      if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files);
    });
    wrap.getFiles = () => files.slice();
    wrap.clear = () => {
      files = [];
      input2.value = "";
      renderList();
      if (onChange) onChange(files);
    };
    return wrap;
  }

  // src/components/mailComposer.js
  function mailComposer({
    to = "",
    cc = "",
    bcc = "",
    subject = "",
    body = "",
    attachments = [],
    showCc = false,
    showAttachments = true,
    toolbar = "standard",
    bodyHeight = 280,
    sendLabel = "Send",
    cancelLabel = "Discard",
    onSend,
    onCancel,
    onChange,
    className = ""
  } = {}) {
    const el = document.createElement("div");
    el.className = cn(
      "ui-mail-composer flex flex-col w-full rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden",
      className
    );
    const header = document.createElement("div");
    header.className = "border-b";
    el.appendChild(header);
    const toRow = makeRow("To", input({
      type: "email",
      value: to,
      placeholder: "recipient@example.com",
      className: "border-none shadow-none focus-visible:ring-0 px-0",
      onChange: emit
    }));
    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "text-xs font-medium text-muted-foreground hover:text-foreground transition-colors px-2";
    toggleBtn.textContent = showCc ? "Hide Cc/Bcc" : "Cc/Bcc";
    toggleBtn.addEventListener("click", () => {
      showCc = !showCc;
      ccRow.classList.toggle("hidden", !showCc);
      bccRow.classList.toggle("hidden", !showCc);
      toggleBtn.textContent = showCc ? "Hide Cc/Bcc" : "Cc/Bcc";
    });
    toRow.lastElementChild.appendChild(toggleBtn);
    header.appendChild(toRow);
    const ccRow = makeRow("Cc", input({
      type: "email",
      value: cc,
      placeholder: "cc@example.com",
      className: "border-none shadow-none focus-visible:ring-0 px-0",
      onChange: emit
    }));
    if (!showCc) ccRow.classList.add("hidden");
    header.appendChild(ccRow);
    const bccRow = makeRow("Bcc", input({
      type: "email",
      value: bcc,
      placeholder: "bcc@example.com",
      className: "border-none shadow-none focus-visible:ring-0 px-0",
      onChange: emit
    }));
    if (!showCc) bccRow.classList.add("hidden");
    header.appendChild(bccRow);
    const subjectRow = makeRow("Subject", input({
      type: "text",
      value: subject,
      placeholder: "Subject",
      className: "border-none shadow-none focus-visible:ring-0 px-0 font-medium",
      onChange: emit
    }));
    header.appendChild(subjectRow);
    const bodyHost = document.createElement("div");
    bodyHost.className = "border-b";
    const ed = editor({
      value: body,
      toolbar,
      height: bodyHeight,
      placeholder: "Compose your message\u2026",
      onChange: emit,
      className: "border-none rounded-none"
    });
    bodyHost.appendChild(ed);
    el.appendChild(bodyHost);
    let attachmentField = null;
    if (showAttachments) {
      const attachWrap = document.createElement("div");
      attachWrap.className = "p-3 border-b";
      attachmentField = fileUpload({
        label: "Attachments",
        multiple: true,
        maxSize: 25 * 1024 * 1024,
        placeholder: "Drop files or click to attach (max 25MB each)",
        onChange: (files) => emit(),
        onError: (msg) => {
        }
      });
      attachWrap.appendChild(attachmentField);
      el.appendChild(attachWrap);
    }
    const footer = document.createElement("div");
    footer.className = "flex items-center justify-end gap-2 p-3";
    const cancelBtn = button({
      label: cancelLabel,
      variant: "outline",
      icon: "delete_outline",
      onClick: () => {
        if (onCancel) onCancel();
      }
    });
    const sendBtn = button({
      label: sendLabel,
      icon: "send",
      onClick: async () => {
        if (!onSend) return;
        try {
          sendBtn.setLoading(true);
          await onSend(getValues());
        } finally {
          sendBtn.setLoading(false);
        }
      }
    });
    footer.appendChild(cancelBtn);
    footer.appendChild(sendBtn);
    el.appendChild(footer);
    function getValues() {
      var _a, _b, _c, _d;
      return {
        to: ((_a = toRow.querySelector("input")) == null ? void 0 : _a.value) || "",
        cc: ((_b = ccRow.querySelector("input")) == null ? void 0 : _b.value) || "",
        bcc: ((_c = bccRow.querySelector("input")) == null ? void 0 : _c.value) || "",
        subject: ((_d = subjectRow.querySelector("input")) == null ? void 0 : _d.value) || "",
        html: ed.getHtml ? ed.getHtml() : "",
        markdown: ed.getMarkdown ? ed.getMarkdown() : "",
        text: ed.getText ? ed.getText() : "",
        attachments: attachmentField && attachmentField.getFiles ? attachmentField.getFiles() : []
      };
    }
    function setValues(values = {}) {
      if (values.to != null) toRow.querySelector("input").value = values.to;
      if (values.cc != null) ccRow.querySelector("input").value = values.cc;
      if (values.bcc != null) bccRow.querySelector("input").value = values.bcc;
      if (values.subject != null) subjectRow.querySelector("input").value = values.subject;
      if (values.body != null && ed.setHtml) ed.setHtml(values.body);
    }
    function emit() {
      if (onChange) onChange(getValues());
    }
    el.getValues = getValues;
    el.setValues = setValues;
    el.focus = () => toRow.querySelector("input").focus();
    el.editor = ed;
    return el;
  }
  function makeRow(label2, field) {
    const row = document.createElement("div");
    row.className = "flex items-center gap-3 px-3 py-2 border-b last:border-b-0";
    row.innerHTML = `<div class="w-16 shrink-0 text-xs uppercase tracking-wider font-semibold text-muted-foreground">${escapeHtml(label2)}</div>`;
    const slot = document.createElement("div");
    slot.className = "flex-1 flex items-center gap-2";
    slot.appendChild(field);
    row.appendChild(slot);
    return row;
  }

  // src/components/checkbox.js
  function checkbox({
    label: labelText,
    checked = false,
    indeterminate = false,
    disabled = false,
    onChange,
    className = ""
  } = {}) {
    const id = uid("cb");
    const wrap = document.createElement("label");
    wrap.className = cn("inline-flex items-center gap-2 cursor-pointer select-none", disabled && "cursor-not-allowed opacity-50", className);
    wrap.htmlFor = id;
    wrap.innerHTML = `
        <span class="relative inline-flex">
            <input type="checkbox" id="${id}" class="peer sr-only" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""}>
            <span class="h-4 w-4 shrink-0 rounded-sm border border-primary shadow
                bg-background
                peer-checked:bg-primary peer-checked:text-primary-foreground
                peer-focus-visible:outline-none peer-focus-visible:ring-1 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2
                inline-flex items-center justify-center text-primary-foreground transition-colors">
                <span class="ui-cb-check ${checked ? "" : "hidden"}">${icon("check", 12)}</span>
                <span class="ui-cb-indet ${indeterminate ? "" : "hidden"} h-0.5 w-2 bg-current rounded"></span>
            </span>
        </span>
        ${labelText ? `<span class="text-sm font-medium leading-none">${escapeHtml(labelText)}</span>` : ""}
    `;
    const input2 = wrap.querySelector("input");
    const check = wrap.querySelector(".ui-cb-check");
    const indet = wrap.querySelector(".ui-cb-indet");
    if (indeterminate) input2.indeterminate = true;
    function syncMarks() {
      check.classList.toggle("hidden", !input2.checked || input2.indeterminate);
      indet.classList.toggle("hidden", !input2.indeterminate);
    }
    input2.addEventListener("change", () => {
      input2.indeterminate = false;
      syncMarks();
      if (onChange) onChange(input2.checked);
    });
    wrap.getChecked = () => input2.checked;
    wrap.setChecked = (v) => {
      input2.checked = !!v;
      input2.indeterminate = false;
      syncMarks();
    };
    wrap.setIndeterminate = (v) => {
      input2.indeterminate = !!v;
      syncMarks();
    };
    wrap.setDisabled = (d) => {
      input2.disabled = !!d;
      wrap.classList.toggle("opacity-50", !!d);
      wrap.classList.toggle("cursor-not-allowed", !!d);
      wrap.classList.toggle("cursor-pointer", !d);
    };
    wrap.input = input2;
    return wrap;
  }
  function checkboxGroup({
    label: labelText,
    options = [],
    value = [],
    layout = "vertical",
    onChange,
    className = ""
  } = {}) {
    const opts = options.map((o) => typeof o === "string" ? { value: o, label: o } : o);
    const wrap = document.createElement("div");
    wrap.className = cn("space-y-2", className);
    const selected = new Set(value);
    if (labelText) {
      const lab = document.createElement("div");
      lab.className = "text-sm font-medium leading-none";
      lab.textContent = labelText;
      wrap.appendChild(lab);
    }
    const group = document.createElement("div");
    group.className = layout === "horizontal" ? "flex flex-wrap gap-4" : "flex flex-col gap-2";
    wrap.appendChild(group);
    const cbs = opts.map((o) => {
      const cb = checkbox({
        label: o.label,
        checked: selected.has(o.value),
        disabled: o.disabled,
        onChange: (checked) => {
          if (checked) selected.add(o.value);
          else selected.delete(o.value);
          if (onChange) onChange([...selected]);
        }
      });
      group.appendChild(cb);
      return { opt: o, cb };
    });
    wrap.getValue = () => [...selected];
    wrap.setValue = (arr) => {
      selected.clear();
      (arr || []).forEach((v) => selected.add(v));
      cbs.forEach(({ opt, cb }) => cb.setChecked(selected.has(opt.value)));
    };
    return wrap;
  }

  // src/components/radio.js
  function radio({
    label: labelText,
    name,
    options = [],
    value,
    layout = "vertical",
    onChange,
    className = ""
  } = {}) {
    const groupName = name || uid("radio");
    const opts = options.map((o) => typeof o === "string" ? { value: o, label: o } : o);
    const wrap = document.createElement("div");
    wrap.className = cn("space-y-2", className);
    if (labelText) {
      const lab = document.createElement("div");
      lab.className = "text-sm font-medium leading-none";
      lab.textContent = labelText;
      wrap.appendChild(lab);
    }
    const group = document.createElement("div");
    group.className = layout === "horizontal" ? "flex flex-wrap gap-4" : "flex flex-col gap-2";
    wrap.appendChild(group);
    opts.forEach((o) => {
      const id = uid("r");
      const itemLabel = document.createElement("label");
      itemLabel.htmlFor = id;
      itemLabel.className = cn(
        "inline-flex items-center gap-2 cursor-pointer select-none",
        o.disabled && "cursor-not-allowed opacity-50"
      );
      itemLabel.innerHTML = `
            <span class="relative inline-flex">
                <input type="radio" id="${id}" name="${escapeHtml(groupName)}" value="${escapeHtml(o.value)}"
                    class="peer sr-only" ${String(o.value) === String(value) ? "checked" : ""} ${o.disabled ? "disabled" : ""}>
                <span class="aspect-square h-4 w-4 rounded-full border border-primary shadow
                    bg-background
                    peer-focus-visible:outline-none peer-focus-visible:ring-1 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2
                    inline-flex items-center justify-center transition-colors">
                    <span class="ui-radio-dot ${String(o.value) === String(value) ? "" : "hidden"} h-2 w-2 rounded-full bg-primary"></span>
                </span>
            </span>
            <span class="text-sm font-medium leading-none">${escapeHtml(o.label)}</span>
        `;
      const inp = itemLabel.querySelector("input");
      inp.addEventListener("change", () => {
        if (!inp.checked) return;
        group.querySelectorAll(".ui-radio-dot").forEach((d) => d.classList.add("hidden"));
        itemLabel.querySelector(".ui-radio-dot").classList.remove("hidden");
        if (onChange) onChange(o.value);
      });
      group.appendChild(itemLabel);
    });
    wrap.getValue = () => {
      const checked = group.querySelector("input:checked");
      if (!checked) return null;
      const opt = opts.find((o) => String(o.value) === checked.value);
      return opt ? opt.value : checked.value;
    };
    wrap.setValue = (v) => {
      group.querySelectorAll("input").forEach((i) => {
        i.checked = String(i.value) === String(v);
      });
      group.querySelectorAll("label").forEach((lab) => {
        const inp = lab.querySelector("input");
        lab.querySelector(".ui-radio-dot").classList.toggle("hidden", !inp.checked);
      });
    };
    wrap.setDisabled = (d) => {
      group.querySelectorAll("input").forEach((i) => {
        i.disabled = !!d;
      });
      group.querySelectorAll("label").forEach((lab) => {
        lab.classList.toggle("opacity-50", !!d);
        lab.classList.toggle("cursor-not-allowed", !!d);
        lab.classList.toggle("cursor-pointer", !d);
      });
    };
    return wrap;
  }

  // src/components/switch.js
  function switchToggle({
    label: labelText,
    checked = false,
    disabled = false,
    onChange,
    labelLeft = false,
    className = ""
  } = {}) {
    const id = uid("sw");
    const wrap = document.createElement("label");
    wrap.htmlFor = id;
    wrap.className = cn("inline-flex items-center gap-3 cursor-pointer select-none", disabled && "cursor-not-allowed opacity-50", className);
    const labelHtml = labelText ? `<span class="text-sm font-medium leading-none">${escapeHtml(labelText)}</span>` : "";
    const switchHtml = `
        <span class="relative inline-flex h-5 w-9 shrink-0">
            <input type="checkbox" id="${id}" class="peer sr-only" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""}>
            <span class="absolute inset-0 rounded-full bg-input transition-colors
                peer-checked:bg-primary
                peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2"></span>
            <span class="ui-switch-thumb absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-background shadow ring-0 transition-transform peer-checked:translate-x-4 pointer-events-none ${checked ? "translate-x-4" : ""}"></span>
        </span>
    `;
    wrap.innerHTML = labelLeft ? labelHtml + switchHtml : switchHtml + labelHtml;
    const input2 = wrap.querySelector("input");
    const thumb = wrap.querySelector(".ui-switch-thumb");
    input2.addEventListener("change", () => {
      thumb.classList.toggle("translate-x-4", input2.checked);
      if (onChange) onChange(input2.checked);
    });
    wrap.getChecked = () => input2.checked;
    wrap.setChecked = (v) => {
      input2.checked = !!v;
      thumb.classList.toggle("translate-x-4", input2.checked);
    };
    wrap.setDisabled = (d) => {
      input2.disabled = !!d;
      wrap.classList.toggle("opacity-50", !!d);
      wrap.classList.toggle("cursor-not-allowed", !!d);
      wrap.classList.toggle("cursor-pointer", !d);
    };
    wrap.input = input2;
    return wrap;
  }

  // src/components/select.js
  function select({
    label: labelText,
    options = [],
    value,
    multi = false,
    searchable = false,
    placeholder = "Select...",
    hint,
    error,
    disabled = false,
    required = false,
    onChange,
    className = "",
    searchPlaceholder = "Search...",
    emptyText = "No options",
    // ----- Sizing -----
    width,
    // string | number — '200px', 200, '100%', '20rem'. Default: full width of parent.
    maxWidth
    // same — useful to cap on wide containers
  } = {}) {
    const opts = options.map((o) => typeof o === "string" ? { value: o, label: o } : o);
    const id = uid("sel");
    const wrap = document.createElement("div");
    wrap.className = cn(width == null ? "w-full" : "", "space-y-1.5", className);
    if (width != null) wrap.style.width = typeof width === "number" ? width + "px" : width;
    if (maxWidth != null) wrap.style.maxWidth = typeof maxWidth === "number" ? maxWidth + "px" : maxWidth;
    let selected;
    if (multi) selected = new Set(Array.isArray(value) ? value : value != null ? [value] : []);
    else selected = value;
    let searchQuery = "";
    const triggerErr = error ? "border-destructive focus-visible:ring-destructive" : "";
    wrap.innerHTML = `
        ${labelText ? `<label class="text-sm font-medium leading-none" for="${id}">${escapeHtml(labelText)}${required ? ' <span class="text-destructive">*</span>' : ""}</label>` : ""}
        <div class="ui-select relative" id="${id}" tabindex="0">
            <button type="button"
                class="${cn("ui-select-trigger flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", triggerErr)}"
                ${disabled ? "disabled" : ""}>
                <span class="ui-select-value flex-1 text-left truncate"></span>
                <span class="material-icons-outlined text-muted-foreground ui-select-chevron transition-transform" style="font-size:16px;">expand_more</span>
            </button>
            <div class="ui-select-menu hidden absolute z-50 mt-1 w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md ui-anim-pop-in">
                ${searchable ? `
                    <div class="flex items-center border-b px-3">
                        <span class="material-icons-outlined text-muted-foreground" style="font-size:16px;">search</span>
                        <input type="text" placeholder="${escapeHtml(searchPlaceholder)}" class="ui-select-search flex h-9 w-full bg-transparent px-2 text-sm outline-none placeholder:text-muted-foreground">
                    </div>` : ""}
                <div class="ui-select-options max-h-60 overflow-y-auto ui-scroll p-1"></div>
            </div>
        </div>
        <div data-message>${error ? `<p class="text-xs font-medium text-destructive">${escapeHtml(error)}</p>` : hint ? `<p class="text-xs text-muted-foreground">${escapeHtml(hint)}</p>` : ""}</div>
    `;
    const selectEl = wrap.querySelector(".ui-select");
    const triggerEl = wrap.querySelector(".ui-select-trigger");
    const valueEl = wrap.querySelector(".ui-select-value");
    const menuEl = wrap.querySelector(".ui-select-menu");
    const optsContainer = wrap.querySelector(".ui-select-options");
    const searchInput2 = wrap.querySelector(".ui-select-search");
    const chevron = wrap.querySelector(".ui-select-chevron");
    function isSelected(opt) {
      return multi ? selected.has(opt.value) : selected === opt.value;
    }
    function renderValue() {
      if (multi) {
        if (selected.size === 0) {
          valueEl.innerHTML = `<span class="text-muted-foreground">${escapeHtml(placeholder)}</span>`;
          return;
        }
        valueEl.innerHTML = [...selected].map((v) => {
          const opt = opts.find((o) => o.value === v);
          if (!opt) return "";
          return `<span class="inline-flex items-center gap-1 rounded-sm bg-secondary px-1.5 py-0.5 text-xs mr-1">
                    ${escapeHtml(opt.label)}
                    <button type="button" tabindex="-1" class="ui-select-chip-remove hover:text-foreground text-muted-foreground" data-value="${escapeHtml(opt.value)}">${icon("close", 10)}</button>
                </span>`;
        }).join("");
        valueEl.querySelectorAll(".ui-select-chip-remove").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const v = btn.dataset.value;
            const t = opts.find((o) => String(o.value) === v);
            if (t) toggleOption(t);
          });
        });
      } else {
        const opt = opts.find((o) => o.value === selected);
        if (opt) {
          valueEl.innerHTML = `<span class="inline-flex items-center gap-2">${opt.icon ? icon(opt.icon, 14) : ""}${escapeHtml(opt.label)}</span>`;
        } else {
          valueEl.innerHTML = `<span class="text-muted-foreground">${escapeHtml(placeholder)}</span>`;
        }
      }
    }
    function renderOptions() {
      const q = searchQuery.toLowerCase();
      const filtered = q ? opts.filter((o) => String(o.label).toLowerCase().includes(q)) : opts;
      if (filtered.length === 0) {
        optsContainer.innerHTML = `<div class="px-2 py-6 text-center text-sm text-muted-foreground">${escapeHtml(emptyText)}</div>`;
        return;
      }
      optsContainer.innerHTML = filtered.map((o) => {
        const realIdx = opts.indexOf(o);
        const sel = isSelected(o);
        return `<button type="button" data-idx="${realIdx}" ${o.disabled ? "disabled" : ""}
                class="${cn(
          "relative flex w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none",
          "hover:bg-accent hover:text-accent-foreground",
          "disabled:pointer-events-none disabled:opacity-50",
          sel && "bg-accent text-accent-foreground"
        )}">
                ${multi ? `<span class="flex h-4 w-4 items-center justify-center">${sel ? icon("check", 14) : ""}</span>` : `<span class="flex h-4 w-4 items-center justify-center">${sel ? icon("check", 14) : ""}</span>`}
                ${o.icon ? icon(o.icon, 14) : ""}
                <span>${escapeHtml(o.label)}</span>
            </button>`;
      }).join("");
      optsContainer.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          const opt = opts[parseInt(b.dataset.idx, 10)];
          if (opt && !opt.disabled) toggleOption(opt);
        });
      });
    }
    function toggleOption(opt) {
      if (multi) {
        if (selected.has(opt.value)) selected.delete(opt.value);
        else selected.add(opt.value);
        renderOptions();
      } else {
        selected = opt.value;
        close();
      }
      renderValue();
      if (onChange) onChange(multi ? [...selected] : selected, opt);
    }
    function open() {
      document.querySelectorAll(".ui-select").forEach((s) => {
        var _a, _b;
        if (s !== selectEl) {
          (_a = s.querySelector(".ui-select-menu")) == null ? void 0 : _a.classList.add("hidden");
          (_b = s.querySelector(".ui-select-chevron")) == null ? void 0 : _b.classList.remove("rotate-180");
        }
      });
      menuEl.classList.remove("hidden");
      chevron.classList.add("rotate-180");
      if (searchInput2) {
        searchInput2.value = "";
        searchQuery = "";
        renderOptions();
        setTimeout(() => searchInput2.focus(), 0);
      }
    }
    function close() {
      menuEl.classList.add("hidden");
      chevron.classList.remove("rotate-180");
    }
    triggerEl.addEventListener("click", (e) => {
      e.stopPropagation();
      if (disabled) return;
      menuEl.classList.contains("hidden") ? open() : close();
    });
    if (searchInput2) {
      searchInput2.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderOptions();
      });
      searchInput2.addEventListener("click", (e) => e.stopPropagation());
    }
    menuEl.addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", () => close());
    wrap.getValue = () => multi ? [...selected] : selected;
    wrap.setValue = (v) => {
      if (multi) selected = new Set(Array.isArray(v) ? v : v != null ? [v] : []);
      else selected = v;
      renderValue();
      renderOptions();
    };
    wrap.setOptions = (newOpts) => {
      opts.length = 0;
      newOpts.forEach((o) => opts.push(typeof o === "string" ? { value: o, label: o } : o));
      renderOptions();
      renderValue();
    };
    wrap.focus = () => selectEl.focus();
    wrap.setDisabled = (d) => {
      disabled = !!d;
      triggerEl.disabled = disabled;
      if (disabled) close();
    };
    renderValue();
    renderOptions();
    return wrap;
  }

  // src/components/dialog.js
  var SIZES2 = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-[95vw]"
  };
  var TYPE_ICONS = {
    info: "info",
    success: "check_circle",
    error: "error",
    warning: "warning",
    confirm: "help_outline"
  };
  var TYPE_ICON_BG = {
    info: "bg-[hsl(var(--info)/0.1)] text-[hsl(var(--info))]",
    success: "bg-[hsl(var(--success)/0.1)] text-[hsl(var(--success))]",
    error: "bg-destructive/10 text-destructive",
    warning: "bg-[hsl(var(--warning)/0.1)] text-[hsl(var(--warning))]",
    confirm: "bg-muted text-muted-foreground"
  };
  function dialog({
    type = null,
    title = "",
    description = "",
    content,
    icon: iconName,
    buttons = [],
    closable = true,
    size = "md",
    onClose
  } = {}) {
    const backdrop = document.createElement("div");
    backdrop.className = "fixed inset-0 z-50 bg-black/80 ui-anim-fade-in flex items-center justify-center p-4";
    const dlg = document.createElement("div");
    dlg.className = cn(
      "relative w-full grid gap-4 border bg-background p-6 shadow-lg rounded-lg ui-anim-dialog-in max-h-[90vh] overflow-y-auto ui-scroll",
      SIZES2[size] || SIZES2.md
    );
    dlg.setAttribute("role", "dialog");
    dlg.setAttribute("aria-modal", "true");
    const useIcon = iconName || (type ? TYPE_ICONS[type] : null);
    let headerHtml = '<div class="flex flex-col gap-2 text-center sm:text-left">';
    if (useIcon || title || description) {
      if (useIcon) {
        headerHtml = `<div class="flex items-start gap-4">
                <div class="${cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", type ? TYPE_ICON_BG[type] : "bg-muted text-muted-foreground")}">${icon(useIcon, 20)}</div>
                <div class="flex-1 min-w-0">
                    ${title ? `<h2 class="text-lg font-semibold leading-none tracking-tight">${escapeHtml(title)}</h2>` : ""}
                    ${description ? `<p class="text-sm text-muted-foreground mt-1.5">${escapeHtml(description)}</p>` : ""}
                </div>
            </div>`;
      } else {
        headerHtml = `<div class="flex flex-col gap-1.5">
                ${title ? `<h2 class="text-lg font-semibold leading-none tracking-tight">${escapeHtml(title)}</h2>` : ""}
                ${description ? `<p class="text-sm text-muted-foreground">${escapeHtml(description)}</p>` : ""}
            </div>`;
      }
    } else {
      headerHtml = "";
    }
    let inner = headerHtml;
    if (content != null) inner += `<div data-dialog-body class="text-sm">  </div>`;
    if (buttons.length) inner += `<div data-dialog-footer class="flex flex-col-reverse sm:flex-row sm:justify-end sm:gap-2 gap-2 pt-2"></div>`;
    if (closable) {
      inner += `<button data-dialog-close type="button" aria-label="Close"
            class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
            ${icon("close", 16)}
        </button>`;
    }
    dlg.innerHTML = inner;
    if (content != null) {
      const body = dlg.querySelector("[data-dialog-body]");
      body.innerHTML = "";
      appendContent(body, content);
    }
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      backdrop.classList.add("ui-anim-fade-out");
      setTimeout(() => {
        backdrop.remove();
        if (onClose) onClose();
      }, 150);
    };
    if (buttons.length) {
      const footer = dlg.querySelector("[data-dialog-footer]");
      buttons.forEach((b) => {
        const btn = button({
          label: b.label,
          icon: b.icon,
          variant: b.variant || (type === "error" ? "destructive" : "default"),
          onClick: () => {
            if (b.onClick) b.onClick();
            if (b.closeOnClick !== false) close();
          }
        });
        footer.appendChild(btn);
      });
    }
    backdrop.appendChild(dlg);
    if (closable) {
      const closeBtn = dlg.querySelector("[data-dialog-close]");
      if (closeBtn) closeBtn.onclick = close;
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) close();
      });
    }
    document.addEventListener("keydown", function escHandler(e) {
      if (e.key === "Escape" && closable && !closed) {
        close();
        document.removeEventListener("keydown", escHandler);
      }
    });
    document.body.appendChild(backdrop);
    return { close, el: dlg };
  }
  function confirm({
    title = "Are you sure?",
    description = "",
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    variant: confirmVariant = "default"
  } = {}) {
    return new Promise((resolve) => {
      let answered = false;
      const done = (v) => {
        if (!answered) {
          answered = true;
          resolve(v);
        }
      };
      dialog({
        type: "confirm",
        title,
        description,
        buttons: [
          { label: cancelLabel, variant: "outline", onClick: () => done(false) },
          { label: confirmLabel, variant: confirmVariant, onClick: () => done(true) }
        ],
        onClose: () => done(false)
      });
    });
  }
  function modal(opts = {}) {
    var _a;
    return dialog({ ...opts, type: (_a = opts.type) != null ? _a : null });
  }

  // src/components/toast.js
  var container = null;
  function ensureContainer() {
    if (!container) {
      container = document.createElement("div");
      container.className = "fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-[420px] w-[calc(100%-32px)] pointer-events-none";
      document.body.appendChild(container);
    }
    return container;
  }
  var TYPE_STYLE = {
    default: "bg-card border-border text-foreground",
    success: "bg-card border-[hsl(var(--success))] text-[hsl(var(--success))]",
    error: "bg-card border-destructive text-destructive",
    warning: "bg-card border-[hsl(var(--warning))] text-[hsl(var(--warning))]",
    info: "bg-card border-[hsl(var(--info))] text-[hsl(var(--info))]"
  };
  var TYPE_ACCENT = {
    success: "text-[hsl(var(--success))]",
    error: "text-destructive",
    warning: "text-[hsl(var(--warning))]",
    info: "text-[hsl(var(--info))]",
    default: "text-foreground"
  };
  var TYPE_ICONS2 = {
    success: "check_circle",
    error: "error",
    warning: "warning",
    info: "info"
  };
  function show({
    type = "default",
    title = "",
    description = "",
    duration = 5e3,
    closable = true,
    icon: iconName,
    action
  } = {}) {
    ensureContainer();
    const el = document.createElement("div");
    el.className = cn(
      "relative pointer-events-auto overflow-hidden rounded-lg border px-4 py-3 pr-10 shadow-sm ui-anim-slide-in",
      TYPE_STYLE[type] || TYPE_STYLE.default
    );
    if (duration > 0) el.style.setProperty("--ui-toast-duration", duration + "ms");
    const acc = TYPE_ACCENT[type] || TYPE_ACCENT.default;
    const useIcon = iconName || TYPE_ICONS2[type];
    const closeCls = cn(
      "absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 opacity-60 hover:opacity-100 hover:bg-foreground/5 transition-all focus:outline-none",
      acc
    );
    const actionCls = cn(
      "inline-flex h-7 shrink-0 items-center justify-center rounded-md border bg-transparent px-2 text-xs font-medium transition-colors hover:bg-foreground/5 focus:outline-none",
      acc
    );
    el.innerHTML = `
        <div class="flex items-center gap-2.5">
            ${useIcon ? `<span class="${acc} shrink-0 inline-flex">${icon(useIcon, 18)}</span>` : ""}
            <div class="flex-1 min-w-0">
                ${title ? `<div class="text-sm font-medium leading-tight">${escapeHtml(title)}</div>` : ""}
                ${description ? `<div class="text-xs text-muted-foreground mt-0.5">${escapeHtml(description)}</div>` : ""}
            </div>
            ${action ? `<button type="button" data-toast-action class="${actionCls}">${escapeHtml(action.label)}</button>` : ""}
        </div>
        ${closable ? `<button type="button" data-toast-close aria-label="Close" class="${closeCls}">${icon("close", 14)}</button>` : ""}
        ${duration > 0 ? `<div class="ui-toast-progress"></div>` : ""}
    `;
    const remove = () => {
      el.classList.remove("ui-anim-slide-in");
      el.classList.add("ui-anim-slide-out");
      setTimeout(() => el.remove(), 220);
    };
    if (closable) el.querySelector("[data-toast-close]").onclick = remove;
    if (action && action.onClick) {
      el.querySelector("[data-toast-action]").addEventListener("click", () => {
        action.onClick();
        remove();
      });
    }
    if (duration > 0) setTimeout(remove, duration);
    container.appendChild(el);
    return { close: remove, el };
  }
  var toast = Object.assign(
    function toastFn(opts) {
      return show(opts);
    },
    {
      show,
      success: (opts = {}) => show({ ...opts, type: "success" }),
      error: (opts = {}) => show({ ...opts, type: "error" }),
      warning: (opts = {}) => show({ ...opts, type: "warning" }),
      info: (opts = {}) => show({ ...opts, type: "info" })
    }
  );

  // src/components/tooltip.js
  function tooltip(target, { content = "", side = "top", delay = 200, className = "" } = {}) {
    let tip = null;
    let timer = null;
    function place() {
      if (!tip) return;
      const r = target.getBoundingClientRect();
      const tr = tip.getBoundingClientRect();
      const gap = 6;
      let top = 0, left = 0;
      if (side === "top") {
        top = r.top - tr.height - gap;
        left = r.left + r.width / 2 - tr.width / 2;
      }
      if (side === "bottom") {
        top = r.bottom + gap;
        left = r.left + r.width / 2 - tr.width / 2;
      }
      if (side === "left") {
        top = r.top + r.height / 2 - tr.height / 2;
        left = r.left - tr.width - gap;
      }
      if (side === "right") {
        top = r.top + r.height / 2 - tr.height / 2;
        left = r.right + gap;
      }
      tip.style.top = Math.max(4, top + window.scrollY) + "px";
      tip.style.left = Math.max(4, left + window.scrollX) + "px";
    }
    function show2() {
      if (tip) return;
      tip = document.createElement("div");
      tip.className = cn(
        "fixed z-[110] overflow-hidden rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground shadow-md ui-anim-pop-in",
        className
      );
      tip.textContent = content;
      tip.style.position = "absolute";
      tip.style.pointerEvents = "none";
      document.body.appendChild(tip);
      place();
    }
    function hide() {
      clearTimeout(timer);
      if (tip) {
        tip.remove();
        tip = null;
      }
    }
    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(show2, delay);
    }
    target.addEventListener("mouseenter", schedule);
    target.addEventListener("mouseleave", hide);
    target.addEventListener("focus", schedule);
    target.addEventListener("blur", hide);
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("resize", hide);
    return {
      update(newContent) {
        content = newContent;
        if (tip) tip.textContent = newContent;
        place();
      },
      destroy() {
        hide();
        target.removeEventListener("mouseenter", schedule);
        target.removeEventListener("mouseleave", hide);
        target.removeEventListener("focus", schedule);
        target.removeEventListener("blur", hide);
        window.removeEventListener("scroll", hide);
        window.removeEventListener("resize", hide);
      }
    };
  }

  // src/components/popover.js
  function popover({
    trigger,
    content,
    side = "bottom",
    align = "start",
    className = "",
    offset = 6
  } = {}) {
    const wrap = document.createElement("span");
    wrap.style.display = "inline-flex";
    wrap.style.position = "relative";
    let triggerEl;
    if (trigger instanceof HTMLElement) triggerEl = trigger;
    else {
      triggerEl = document.createElement("span");
      triggerEl.innerHTML = trigger || "";
    }
    wrap.appendChild(triggerEl);
    let panel = null;
    function place() {
      if (!panel) return;
      const r = triggerEl.getBoundingClientRect();
      const pr = panel.getBoundingClientRect();
      const vw = window.innerWidth, vh = window.innerHeight;
      const margin = 8;
      if (pr.width === 0 || pr.height === 0) return;
      let top = 0, left = 0;
      if (side === "bottom") {
        top = r.bottom + offset;
      }
      if (side === "top") {
        top = r.top - pr.height - offset;
      }
      if (side === "right") {
        left = r.right + offset;
      }
      if (side === "left") {
        left = r.left - pr.width - offset;
      }
      if (side === "top" || side === "bottom") {
        if (align === "start") left = r.left;
        if (align === "center") left = r.left + r.width / 2 - pr.width / 2;
        if (align === "end") left = r.right - pr.width;
      } else {
        if (align === "start") top = r.top;
        if (align === "center") top = r.top + r.height / 2 - pr.height / 2;
        if (align === "end") top = r.bottom - pr.height;
      }
      left = Math.min(Math.max(margin, left), vw - pr.width - margin);
      top = Math.min(Math.max(margin, top), vh - pr.height - margin);
      panel.style.position = "fixed";
      panel.style.top = top + "px";
      panel.style.left = left + "px";
    }
    function open() {
      if (panel) return;
      panel = document.createElement("div");
      panel.className = cn(
        "z-50 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none ui-anim-pop-in",
        className || "w-72"
      );
      appendContent(panel, content);
      panel.style.position = "fixed";
      panel.style.top = "-9999px";
      panel.style.left = "-9999px";
      document.body.appendChild(panel);
      requestAnimationFrame(() => requestAnimationFrame(place));
      setTimeout(() => document.addEventListener("click", outsideClick), 0);
      window.addEventListener("scroll", place, { passive: true });
      window.addEventListener("resize", place);
    }
    function close() {
      if (!panel) return;
      panel.remove();
      panel = null;
      document.removeEventListener("click", outsideClick);
      window.removeEventListener("scroll", place);
      window.removeEventListener("resize", place);
    }
    function toggle() {
      panel ? close() : open();
    }
    function outsideClick(e) {
      if (!panel) return;
      if (panel.contains(e.target) || triggerEl.contains(e.target)) return;
      close();
    }
    triggerEl.addEventListener("click", (e) => {
      e.stopPropagation();
      toggle();
    });
    wrap.open = open;
    wrap.close = close;
    wrap.toggle = toggle;
    return wrap;
  }

  // src/components/dropdown.js
  function dropdown({
    label: label2 = "Open",
    icon: iconName,
    items = [],
    align = "start",
    variant: variant2 = "outline",
    size = "md",
    className = "",
    updateLabel = false
  } = {}) {
    const wrap = document.createElement("div");
    wrap.className = cn("relative inline-block", className);
    const triggerCls = {
      default: "bg-primary text-primary-foreground hover:bg-primary/90",
      outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
      ghost: "hover:bg-accent hover:text-accent-foreground"
    }[variant2] || "border border-input bg-background hover:bg-accent";
    const sizeCls = {
      sm: "h-8 px-3 text-xs",
      md: "h-9 px-4 text-sm",
      lg: "h-10 px-5 text-sm"
    }[size] || "h-9 px-4 text-sm";
    wrap.innerHTML = `
        <button type="button" class="${cn("ui-dd-trigger inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", triggerCls, sizeCls)}">
            ${iconName ? icon(iconName, 16) : ""}
            <span class="ui-dd-label">${escapeHtml(label2)}</span>
            <span class="material-icons-outlined ui-dd-chev transition-transform" style="font-size:16px;">expand_more</span>
        </button>
        <div class="ui-dd-menu hidden absolute z-50 min-w-[12rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md ui-anim-pop-in mt-1 ${align === "end" ? "right-0" : "left-0"}"></div>
    `;
    const trigger = wrap.querySelector(".ui-dd-trigger");
    const menu = wrap.querySelector(".ui-dd-menu");
    const chev = wrap.querySelector(".ui-dd-chev");
    const labelEl = wrap.querySelector(".ui-dd-label");
    function render2() {
      menu.innerHTML = items.map((item, idx) => {
        if (item.divider) return `<div role="separator" class="-mx-1 my-1 h-px bg-muted"></div>`;
        if (item.header) return `<div class="px-2 py-1.5 text-xs font-semibold text-muted-foreground">${escapeHtml(item.header)}</div>`;
        const cls = cn(
          "relative flex w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
          "focus:bg-accent focus:text-accent-foreground",
          "hover:bg-accent hover:text-accent-foreground",
          "disabled:pointer-events-none disabled:opacity-50",
          item.danger && "text-destructive hover:bg-destructive/10 hover:text-destructive focus:bg-destructive/10",
          item.active && "bg-accent text-accent-foreground"
        );
        return `<button type="button" class="${cls}" data-idx="${idx}" ${item.disabled ? "disabled" : ""}>
                ${item.icon ? icon(item.icon, 14) : ""}
                <span class="flex-1 text-left">${escapeHtml(item.label)}</span>
                ${item.shortcut ? `<span class="ml-auto text-xs tracking-widest opacity-60">${escapeHtml(item.shortcut)}</span>` : ""}
            </button>`;
      }).join("");
      menu.querySelectorAll("button[data-idx]").forEach((b) => {
        const item = items[parseInt(b.dataset.idx, 10)];
        if (!item) return;
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          close();
          if (updateLabel && item.label) labelEl.textContent = item.label;
          if (item.onClick) item.onClick(item.value, item);
        });
      });
    }
    function open() {
      document.querySelectorAll(".ui-dd-menu:not(.hidden)").forEach((m) => {
        if (m !== menu) m.classList.add("hidden");
      });
      menu.classList.remove("hidden");
      chev.classList.add("rotate-180");
    }
    function close() {
      menu.classList.add("hidden");
      chev.classList.remove("rotate-180");
    }
    function toggle() {
      menu.classList.contains("hidden") ? open() : close();
    }
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      toggle();
    });
    menu.addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    render2();
    wrap.setItems = (newItems) => {
      items = newItems;
      render2();
    };
    wrap.open = open;
    wrap.close = close;
    return wrap;
  }

  // src/components/tabs.js
  function tabs({
    items = [],
    value,
    orientation = "horizontal",
    variant: variant2 = "default",
    onChange,
    lazy = false,
    className = ""
  } = {}) {
    const el = document.createElement("div");
    el.className = cn(orientation === "vertical" ? "flex gap-4" : "space-y-4", className);
    const initialKey = value != null ? value : items[0] && items[0].key;
    let activeKey = initialKey;
    const rendered = /* @__PURE__ */ new Set();
    const listCls = {
      default: "inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",
      pills: "inline-flex items-center gap-1",
      underline: "inline-flex items-center gap-4 border-b w-full"
    }[variant2] || "inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground";
    function tabCls(isActive, disabled) {
      if (variant2 === "underline") {
        return cn(
          "inline-flex items-center gap-2 px-1 pb-2 text-sm font-medium transition-colors border-b-2 -mb-px",
          isActive ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
          disabled && "pointer-events-none opacity-50"
        );
      }
      if (variant2 === "pills") {
        return cn(
          "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
          isActive ? "bg-primary text-primary-foreground" : "bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
          disabled && "pointer-events-none opacity-50"
        );
      }
      return cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        isActive ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
        disabled && "pointer-events-none opacity-50"
      );
    }
    el.innerHTML = `
        <div class="${cn("ui-tabs-list flex-shrink-0", orientation === "vertical" ? "flex flex-col gap-1" : listCls)}" role="tablist">
            ${items.map((it) => `<button type="button" role="tab" data-key="${escapeHtml(it.key)}" ${it.disabled ? "disabled" : ""} class="${tabCls(it.key === activeKey, it.disabled)}">
                ${it.icon ? icon(it.icon, 14) : ""}
                <span>${escapeHtml(it.label)}</span>
                ${it.badge != null ? `<span class="ml-1 inline-flex items-center rounded-full bg-secondary px-1.5 py-0.5 text-xs font-semibold text-secondary-foreground">${escapeHtml(it.badge)}</span>` : ""}
            </button>`).join("")}
        </div>
        <div class="ui-tabs-panels flex-1"></div>
    `;
    const panelsEl = el.querySelector(".ui-tabs-panels");
    function renderPanel(key) {
      const item = items.find((i) => i.key === key);
      if (!item) return;
      let panel = panelsEl.querySelector(`[data-panel-key="${CSS.escape(key)}"]`);
      if (!panel) {
        panel = document.createElement("div");
        panel.setAttribute("role", "tabpanel");
        panel.dataset.panelKey = key;
        panel.className = "ui-tabs-panel";
        appendContent(panel, item.content);
        panelsEl.appendChild(panel);
        rendered.add(key);
      }
      panelsEl.querySelectorAll(".ui-tabs-panel").forEach((p) => {
        p.classList.toggle("hidden", p.dataset.panelKey !== key);
      });
    }
    function activate(key) {
      if (key === activeKey) return;
      const item = items.find((i) => i.key === key);
      if (!item || item.disabled) return;
      activeKey = key;
      el.querySelectorAll('[role="tab"]').forEach((t) => {
        const isActive = t.dataset.key === key;
        t.className = tabCls(isActive, t.disabled);
      });
      renderPanel(key);
      if (onChange) onChange(key);
    }
    el.querySelectorAll('[role="tab"]').forEach((t) => {
      t.addEventListener("click", () => activate(t.dataset.key));
    });
    if (lazy) {
      if (activeKey) renderPanel(activeKey);
    } else {
      items.forEach((it) => renderPanel(it.key));
    }
    el.getActive = () => activeKey;
    el.setActive = (k) => activate(k);
    return el;
  }

  // src/components/accordion.js
  function accordion({ items = [], multiple = false, onToggle, className = "" } = {}) {
    const el = document.createElement("div");
    el.className = cn("w-full divide-y border-y", className);
    const state = /* @__PURE__ */ new Map();
    items.forEach((it, idx) => {
      var _a;
      return state.set((_a = it.key) != null ? _a : String(idx), !!it.open);
    });
    function render2() {
      el.innerHTML = items.map((it, idx) => {
        var _a;
        const key = (_a = it.key) != null ? _a : String(idx);
        const isOpen = state.get(key);
        return `<div data-key="${escapeHtml(key)}" class="ui-acc-item">
                <button type="button" ${it.disabled ? "disabled" : ""}
                    class="ui-acc-trigger flex w-full flex-1 items-center justify-between gap-3 py-4 text-sm font-medium transition-all hover:underline disabled:pointer-events-none disabled:opacity-50 text-left">
                    <span class="inline-flex items-center gap-3">
                        ${it.icon ? icon(it.icon, 16) : ""}
                        <span>${escapeHtml(it.title)}</span>
                    </span>
                    <span class="material-icons-outlined ui-acc-chev shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}" style="font-size:18px;">expand_more</span>
                </button>
                <div class="ui-acc-body overflow-hidden text-sm transition-all ${isOpen ? "" : "hidden"}">
                    <div class="pb-4 pt-0" data-content></div>
                </div>
            </div>`;
      }).join("");
      items.forEach((it, idx) => {
        var _a;
        const key = (_a = it.key) != null ? _a : String(idx);
        const itemEl = el.querySelector(`[data-key="${CSS.escape(key)}"]`);
        const contentHost = itemEl.querySelector("[data-content]");
        appendContent(contentHost, it.content);
        itemEl.querySelector(".ui-acc-trigger").addEventListener("click", () => {
          const wasOpen = state.get(key);
          if (!multiple && !wasOpen) {
            state.forEach((_, k) => state.set(k, false));
          }
          state.set(key, !wasOpen);
          render2();
          if (onToggle) onToggle(key, !wasOpen);
        });
      });
    }
    render2();
    el.openItem = (k) => {
      state.set(k, true);
      render2();
    };
    el.closeItem = (k) => {
      state.set(k, false);
      render2();
    };
    el.toggleItem = (k) => {
      state.set(k, !state.get(k));
      render2();
    };
    el.getOpenKeys = () => [...state.entries()].filter(([, v]) => v).map(([k]) => k);
    return el;
  }

  // src/components/calendar.js
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  function startOfDay(d) {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  }
  function sameDay(a, b) {
    return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }
  function calendar({
    value = null,
    range = false,
    month,
    min,
    max,
    onChange,
    className = ""
  } = {}) {
    let selected = null;
    let rangeStart = null, rangeEnd = null;
    if (range) {
      if (Array.isArray(value)) {
        rangeStart = value[0] ? new Date(value[0]) : null;
        rangeEnd = value[1] ? new Date(value[1]) : null;
      }
    } else {
      selected = value ? new Date(value) : null;
    }
    let viewDate = new Date(month || rangeStart || selected || /* @__PURE__ */ new Date());
    const el = document.createElement("div");
    el.className = cn("inline-block p-3 rounded-md border bg-popover text-popover-foreground", className);
    function render2() {
      const year = viewDate.getFullYear();
      const m = viewDate.getMonth();
      const firstDay = new Date(year, m, 1).getDay();
      const daysInMonth = new Date(year, m + 1, 0).getDate();
      const daysPrevMonth = new Date(year, m, 0).getDate();
      const today = startOfDay(/* @__PURE__ */ new Date());
      let cells = "";
      for (let i = firstDay - 1; i >= 0; i--) {
        cells += `<button type="button" disabled class="h-8 w-8 text-sm font-normal text-muted-foreground opacity-30">${daysPrevMonth - i}</button>`;
      }
      for (let d = 1; d <= daysInMonth; d++) {
        const cellDate = new Date(year, m, d);
        const isToday = cellDate.getTime() === today.getTime();
        let isSelected = false, isRangeStart = false, isRangeEnd = false, inRange = false;
        if (range) {
          isRangeStart = sameDay(cellDate, rangeStart);
          isRangeEnd = sameDay(cellDate, rangeEnd);
          isSelected = isRangeStart || isRangeEnd;
          inRange = !!(rangeStart && rangeEnd && cellDate > rangeStart && cellDate < rangeEnd);
        } else {
          isSelected = sameDay(cellDate, selected);
        }
        let disabled = false;
        if (min && cellDate < startOfDay(min)) disabled = true;
        if (max && cellDate > startOfDay(max)) disabled = true;
        const cls = cn(
          "ui-cal-day h-8 w-8 p-0 text-sm font-normal transition-colors",
          "hover:bg-accent hover:text-accent-foreground",
          "rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isToday && !isSelected && "bg-accent text-accent-foreground",
          isSelected && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
          inRange && "bg-accent text-accent-foreground rounded-none",
          disabled && "pointer-events-none opacity-40"
        );
        cells += `<button type="button" data-d="${year}-${m}-${d}" ${disabled ? "disabled" : ""}
                data-in-range="${inRange}" data-range-start="${isRangeStart}" data-range-end="${isRangeEnd}"
                class="${cls}">${d}</button>`;
      }
      const cellsSoFar = firstDay + daysInMonth;
      const trailing = (7 - cellsSoFar % 7) % 7;
      for (let i = 1; i <= trailing; i++) {
        cells += `<button type="button" disabled class="h-8 w-8 text-sm font-normal text-muted-foreground opacity-30">${i}</button>`;
      }
      el.innerHTML = `
            <div class="flex justify-center pt-1 relative items-center mb-4">
                <button type="button" data-nav="prev" class="absolute left-1 inline-flex items-center justify-center h-7 w-7 rounded-md border border-input bg-transparent hover:bg-accent hover:text-accent-foreground">${icon("chevron_left", 16)}</button>
                <div class="text-sm font-medium">${MONTHS[m]} ${year}</div>
                <button type="button" data-nav="next" class="absolute right-1 inline-flex items-center justify-center h-7 w-7 rounded-md border border-input bg-transparent hover:bg-accent hover:text-accent-foreground">${icon("chevron_right", 16)}</button>
            </div>
            <div class="grid grid-cols-7 gap-1 mb-1">
                ${WEEKDAYS.map((w) => `<div class="text-muted-foreground text-[0.75rem] font-normal text-center h-8 flex items-center justify-center">${w}</div>`).join("")}
            </div>
            <div class="grid grid-cols-7 gap-1">${cells}</div>
        `;
      el.querySelector('[data-nav="prev"]').addEventListener("click", () => {
        viewDate.setMonth(viewDate.getMonth() - 1);
        render2();
      });
      el.querySelector('[data-nav="next"]').addEventListener("click", () => {
        viewDate.setMonth(viewDate.getMonth() + 1);
        render2();
      });
      el.querySelectorAll("[data-d]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [y, mo, d] = btn.dataset.d.split("-").map(Number);
          const clicked = new Date(y, mo, d);
          if (range) {
            if (!rangeStart || rangeStart && rangeEnd) {
              rangeStart = clicked;
              rangeEnd = null;
            } else if (clicked < rangeStart) {
              rangeEnd = rangeStart;
              rangeStart = clicked;
            } else {
              rangeEnd = clicked;
            }
            render2();
            if (onChange) onChange([rangeStart, rangeEnd]);
          } else {
            selected = clicked;
            render2();
            if (onChange) onChange(selected);
          }
        });
      });
    }
    render2();
    el.getValue = () => range ? [rangeStart, rangeEnd] : selected;
    el.setValue = (v) => {
      if (range) {
        if (Array.isArray(v)) {
          rangeStart = v[0] ? new Date(v[0]) : null;
          rangeEnd = v[1] ? new Date(v[1]) : null;
        } else {
          rangeStart = null;
          rangeEnd = null;
        }
        viewDate = new Date(rangeStart || /* @__PURE__ */ new Date());
      } else {
        selected = v ? new Date(v) : null;
        viewDate = new Date(selected || /* @__PURE__ */ new Date());
      }
      render2();
    };
    return el;
  }

  // src/components/datetime.js
  function pad(n) {
    return String(n).padStart(2, "0");
  }
  function fmtDate(d, withTime) {
    if (!d) return "";
    const s = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    if (!withTime) return s;
    return `${s} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  function datetime({
    value = null,
    range = false,
    showTime = true,
    placeholder = "Pick a date",
    min,
    max,
    onChange,
    className = ""
  } = {}) {
    if (range) showTime = false;
    const id = uid("dt");
    const wrap = document.createElement("div");
    wrap.className = cn("relative inline-block", className);
    let selected = null, rangeStart = null, rangeEnd = null;
    if (range && Array.isArray(value)) {
      rangeStart = value[0] ? new Date(value[0]) : null;
      rangeEnd = value[1] ? new Date(value[1]) : null;
    } else if (!range) selected = value ? new Date(value) : null;
    function displayText() {
      if (range) {
        if (rangeStart && rangeEnd) return `${fmtDate(rangeStart)} \u2013 ${fmtDate(rangeEnd)}`;
        if (rangeStart) return `${fmtDate(rangeStart)} \u2013 \u2026`;
        return placeholder;
      }
      return selected ? fmtDate(selected, showTime) : placeholder;
    }
    const triggerCls = "inline-flex items-center gap-2 w-[280px] justify-start text-left font-normal h-9 rounded-md border border-input bg-transparent px-3 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";
    wrap.innerHTML = `
        <button type="button" id="${id}" class="${triggerCls}">
            ${icon(range ? "date_range" : showTime ? "event" : "calendar_today", 16)}
            <span class="ui-dt-text ${(range ? !rangeStart : !selected) ? "text-muted-foreground" : ""}">${escapeHtml(displayText())}</span>
        </button>
        <div class="ui-dt-panel hidden absolute z-50 mt-1 ui-anim-pop-in"></div>
    `;
    const trigger = wrap.querySelector("button");
    const panel = wrap.querySelector(".ui-dt-panel");
    const textEl = wrap.querySelector(".ui-dt-text");
    let cal = null;
    let hourInput = null, minuteInput = null;
    function updateText() {
      textEl.textContent = displayText();
      const isEmpty = range ? !rangeStart : !selected;
      textEl.classList.toggle("text-muted-foreground", isEmpty);
    }
    function buildPanel() {
      panel.innerHTML = "";
      const card2 = document.createElement("div");
      card2.className = "rounded-md border bg-popover text-popover-foreground shadow-md";
      const calVal = range ? [rangeStart, rangeEnd] : selected;
      cal = calendar({
        value: calVal,
        range,
        min,
        max,
        className: "border-0",
        onChange: (v) => {
          if (range) {
            rangeStart = v[0];
            rangeEnd = v[1];
          } else {
            selected = v;
            if (showTime && hourInput && minuteInput) {
              selected.setHours(parseInt(hourInput.value) || 0, parseInt(minuteInput.value) || 0);
            }
          }
          updateText();
        }
      });
      card2.appendChild(cal);
      if (showTime) {
        const timeRow = document.createElement("div");
        timeRow.className = "border-t flex items-center gap-2 p-3";
        timeRow.innerHTML = `
                <span class="text-xs text-muted-foreground font-medium uppercase tracking-wider mr-auto">Time</span>
                <input type="number" min="0" max="23" value="${selected ? pad(selected.getHours()) : "09"}"
                    class="ui-dt-hour h-8 w-12 rounded-md border border-input bg-transparent px-2 text-center text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                <span class="text-muted-foreground font-bold">:</span>
                <input type="number" min="0" max="59" value="${selected ? pad(selected.getMinutes()) : "00"}"
                    class="ui-dt-minute h-8 w-12 rounded-md border border-input bg-transparent px-2 text-center text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            `;
        card2.appendChild(timeRow);
        hourInput = timeRow.querySelector(".ui-dt-hour");
        minuteInput = timeRow.querySelector(".ui-dt-minute");
        [hourInput, minuteInput].forEach((inp) => {
          inp.addEventListener("input", () => {
            if (!selected) selected = /* @__PURE__ */ new Date();
            selected.setHours(parseInt(hourInput.value) || 0, parseInt(minuteInput.value) || 0);
            updateText();
          });
          inp.addEventListener("click", (e) => e.stopPropagation());
        });
      }
      const actions = document.createElement("div");
      actions.className = "flex items-center gap-2 p-3 pt-0 " + (showTime ? "" : "border-t");
      const clearBtn = button({ label: "Clear", variant: "outline", size: "sm", onClick: () => {
        if (range) {
          rangeStart = null;
          rangeEnd = null;
          cal.setValue([null, null]);
        } else {
          selected = null;
          cal.setValue(null);
        }
        updateText();
        close();
        if (onChange) onChange(range ? [null, null] : null);
      } });
      clearBtn.classList.add("flex-1");
      const applyBtn = button({ label: "Apply", size: "sm", onClick: () => {
        close();
        if (onChange) onChange(range ? [rangeStart, rangeEnd] : selected);
      } });
      applyBtn.classList.add("flex-1");
      actions.appendChild(clearBtn);
      actions.appendChild(applyBtn);
      card2.appendChild(actions);
      panel.appendChild(card2);
    }
    function open() {
      document.querySelectorAll(".ui-dt-panel:not(.hidden)").forEach((p) => {
        if (p !== panel) p.classList.add("hidden");
      });
      buildPanel();
      panel.classList.remove("hidden");
    }
    function close() {
      panel.classList.add("hidden");
    }
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      panel.classList.contains("hidden") ? open() : close();
    });
    panel.addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", close);
    wrap.getValue = () => range ? [rangeStart, rangeEnd] : selected;
    wrap.setValue = (v) => {
      if (range) {
        rangeStart = v && v[0] ? new Date(v[0]) : null;
        rangeEnd = v && v[1] ? new Date(v[1]) : null;
      } else selected = v ? new Date(v) : null;
      updateText();
    };
    wrap.setDisabled = (d) => {
      trigger.disabled = !!d;
      trigger.classList.toggle("opacity-50", !!d);
      trigger.classList.toggle("cursor-not-allowed", !!d);
      if (d) close();
    };
    return wrap;
  }

  // src/components/slider.js
  function slider({
    label: labelText,
    value = 0,
    min = 0,
    max = 100,
    step = 1,
    showValue = true,
    disabled = false,
    onInput,
    onChange,
    className = ""
  } = {}) {
    const id = uid("sl");
    const wrap = document.createElement("div");
    wrap.className = cn("w-full space-y-2", className);
    const pct = (value - min) / (max - min) * 100;
    wrap.innerHTML = `
        ${labelText || showValue ? `<div class="flex items-center justify-between">
            ${labelText ? `<label for="${id}" class="text-sm font-medium leading-none">${escapeHtml(labelText)}</label>` : "<span></span>"}
            ${showValue ? `<span class="ui-slider-value text-sm text-muted-foreground tabular-nums">${value}</span>` : ""}
        </div>` : ""}
        <div class="relative flex w-full touch-none select-none items-center ${disabled ? "opacity-50 pointer-events-none" : ""}">
            <span class="relative h-1.5 w-full grow overflow-hidden rounded-full bg-secondary">
                <span class="ui-slider-range absolute h-full bg-primary" style="width:${pct}%;"></span>
            </span>
            <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}" ${disabled ? "disabled" : ""}
                class="ui-slider-input absolute inset-0 w-full opacity-0 cursor-pointer">
            <span class="ui-slider-thumb pointer-events-none absolute h-4 w-4 rounded-full border border-primary/50 bg-background shadow ring-offset-background"
                style="left:calc(${pct}% - 8px);"></span>
        </div>
    `;
    const input2 = wrap.querySelector(".ui-slider-input");
    const rangeEl = wrap.querySelector(".ui-slider-range");
    const thumb = wrap.querySelector(".ui-slider-thumb");
    const valueEl = wrap.querySelector(".ui-slider-value");
    function update(v) {
      const p = (v - min) / (max - min) * 100;
      rangeEl.style.width = p + "%";
      thumb.style.left = `calc(${p}% - 8px)`;
      if (valueEl) valueEl.textContent = v;
    }
    input2.addEventListener("input", () => {
      const v = +input2.value;
      update(v);
      if (onInput) onInput(v);
    });
    input2.addEventListener("change", () => {
      const v = +input2.value;
      if (onChange) onChange(v);
    });
    wrap.getValue = () => +input2.value;
    wrap.setValue = (v) => {
      input2.value = v;
      update(+input2.value);
    };
    wrap.input = input2;
    return wrap;
  }

  // src/components/vipSpinner.js
  var DEFAULT_GRADIENTS = [
    ["#973BED", "#007CFF"],
    // purple → blue
    ["#FFC800", "#FF00FF"],
    // gold → magenta (animated rotation)
    ["#00E0ED", "#00DA72"]
    // cyan → green
  ];
  var GLYPHS = {
    "A": { d: "M 4,60 L 32,4 L 60,60 M 14,42 L 50,42", loop: false },
    "B": { d: "M 8,4 L 8,60 L 36,60 A 14,14 0 0 0 36,32 L 8,32 A 14,14 0 0 0 36,32 A 14,14 0 0 0 36,4 L 8,4 Z", loop: true },
    "C": { d: "M 58,16 A 28,28 0 1 0 58,48", loop: false },
    "D": { d: "M 8,4 L 8,60 L 32,60 A 28,28 0 0 0 32,4 L 8,4 Z", loop: true },
    "E": { d: "M 56,4 L 8,4 L 8,60 L 56,60 M 8,32 L 46,32", loop: false },
    "F": { d: "M 8,60 L 8,4 L 56,4 M 8,32 L 46,32", loop: false },
    "G": { d: "M 58,16 A 28,28 0 1 0 48,52 L 48,36 L 30,36", loop: false },
    "H": { d: "M 8,4 L 8,60 M 56,4 L 56,60 M 8,32 L 56,32", loop: false },
    "I": { d: "M 32,4 L 32,60 M 16,4 L 48,4 M 16,60 L 48,60", loop: false },
    "J": { d: "M 48,4 L 48,48 A 16,16 0 0 1 16,48", loop: false },
    "K": { d: "M 8,4 L 8,60 M 56,4 L 8,32 L 56,60", loop: false },
    "L": { d: "M 8,4 L 8,60 L 56,60", loop: false },
    "M": { d: "M 4,60 L 8,4 L 32,44 L 56,4 L 60,60", loop: false },
    "N": { d: "M 8,60 L 8,4 L 56,60 L 56,4", loop: false },
    "O": { d: "M 32,32 m 0,-27 a 27,27 0 1 1 0,54 a 27,27 0 1 1 0,-54", loop: true },
    "P": { d: "M 8,60 L 8,4 L 36,4 A 14,14 0 0 1 36,32 L 8,32 Z", loop: true },
    "Q": { d: "M 32,32 m 0,-27 a 27,27 0 1 1 0,54 a 27,27 0 1 1 0,-54 M 40,40 L 60,60", loop: true },
    "R": { d: "M 8,60 L 8,4 L 36,4 A 14,14 0 0 1 36,32 L 8,32 L 36,32 L 56,60", loop: true },
    "S": { d: "M 56,12 A 12,12 0 0 0 44,4 L 20,4 A 12,12 0 0 0 20,28 L 44,28 A 16,16 0 0 1 44,60 L 20,60 A 12,12 0 0 1 8,52", loop: false },
    "T": { d: "M 4,4 L 60,4 M 32,4 L 32,60", loop: false },
    "U": { d: "M 4,4 h 4.6230469 v 25.919922 c -0.00276,11.916203 9.8364941,21.550422 21.7500001,21.296875 11.616666,-0.240651 21.014356,-9.63894 21.253906,-21.25586 a 2.0002,2.0002 0 0 0 0,-0.04102 V 4 H 56.25 v 25.919922 c 0,14.33873 -11.581192,25.919922 -25.919922,25.919922 a 2.0002,2.0002 0 0 0 -0.0293,0 C 15.812309,56.052941 3.998433,44.409961 4,29.919922 Z", loop: false },
    "V": { d: "M 4,4 L 32,60 L 60,4", loop: false },
    "W": { d: "M 4,4 L 14,60 L 32,28 L 50,60 L 60,4", loop: false },
    "X": { d: "M 4,4 L 60,60 M 60,4 L 4,60", loop: false },
    "Y": { d: "M 54.722656,3.9726563 A 2.0002,2.0002 0 0 0 54.941406,4 h 5.007813 C 58.955121,17.046124 49.099667,27.677057 36.121094,29.580078 a 2.0002,2.0002 0 0 0 -1.708985,1.978516 V 60 H 29.587891 V 31.558594 A 2.0002,2.0002 0 0 0 27.878906,29.580078 C 14.900333,27.677057 5.0448787,17.046124 4.0507812,4 H 9.28125 c 1.231666,11.63657 10.984383,20.554048 22.6875,20.734375 a 2.0002,2.0002 0 0 0 0.02344,0 c 11.806958,0.04283 21.70649,-9.003371 22.730469,-20.7617187 z", loop: false },
    "Z": { d: "M 4,4 L 60,4 L 4,60 L 60,60", loop: false },
    "0": { d: "M 32,32 m 0,-27 a 27,27 0 1 1 0,54 a 27,27 0 1 1 0,-54", loop: true },
    "1": { d: "M 16,16 L 32,4 L 32,60 M 16,60 L 48,60", loop: false },
    "2": { d: "M 8,16 A 18,12 0 0 1 56,16 C 56,30 8,40 8,60 L 56,60", loop: false },
    "3": { d: "M 8,12 A 14,8 0 0 1 50,16 A 14,16 0 0 1 28,32 A 14,16 0 0 1 56,46 A 14,12 0 0 1 8,52", loop: false },
    "4": { d: "M 44,4 L 8,40 L 56,40 M 44,4 L 44,60", loop: false },
    "5": { d: "M 56,4 L 8,4 L 8,32 A 14,14 0 0 1 56,40 A 14,16 0 0 1 8,52", loop: false },
    "6": { d: "M 56,8 A 24,24 0 0 0 8,32 L 8,42 A 18,18 0 0 0 56,42 A 18,18 0 0 0 8,42", loop: true },
    "7": { d: "M 8,4 L 56,4 L 24,60", loop: false },
    "8": { d: "M 32,32 m 0,-14 a 14,14 0 1 1 0,28 a 14,14 0 1 1 0,-28 M 32,32 m 0,14 a 14,14 0 1 1 0,28 a 14,14 0 1 1 0,-28", loop: true },
    "9": { d: "M 8,56 A 24,24 0 0 1 56,32 L 56,22 A 18,18 0 0 1 8,22 A 18,18 0 0 1 56,22", loop: true }
  };
  var GAPS = { "-": "0.45em", " ": "0.6em", "_": "0.45em" };
  var uidCounter = 0;
  function nextId() {
    return "ui-vip-" + ++uidCounter;
  }
  function gradientDef(id, from, to, rotating) {
    if (rotating) {
      return `<linearGradient gradientUnits="userSpaceOnUse" y2="0" x2="0" y1="64" x1="0" id="${id}">
            <stop stop-color="${from}"></stop>
            <stop stop-color="${to}" offset="1"></stop>
            <animateTransform repeatCount="indefinite"
                keySplines=".42,0,.58,1;.42,0,.58,1;.42,0,.58,1;.42,0,.58,1;.42,0,.58,1;.42,0,.58,1;.42,0,.58,1;.42,0,.58,1"
                keyTimes="0; 0.125; 0.25; 0.375; 0.5; 0.625; 0.75; 0.875; 1"
                dur="8s"
                values="0 32 32;-270 32 32;-270 32 32;-540 32 32;-540 32 32;-810 32 32;-810 32 32;-1080 32 32;-1080 32 32"
                type="rotate" attributeName="gradientTransform"></animateTransform>
        </linearGradient>`;
    }
    return `<linearGradient gradientUnits="userSpaceOnUse" y2="2" x2="0" y1="62" x1="0" id="${id}">
        <stop stop-color="${from}"></stop>
        <stop stop-color="${to}" offset="1"></stop>
    </linearGradient>`;
  }
  function vipSpinner({
    text = "SI-P",
    size = 64,
    gradients = DEFAULT_GRADIENTS,
    strokeWidth = 8
  } = {}) {
    const wrap = document.createElement("div");
    wrap.className = "ui-vip-loader";
    const chars = [...String(text)];
    const letterChars = chars.filter((c) => !GAPS[c]);
    let defsHtml = "";
    const gradientIds = [];
    letterChars.forEach((_, idx) => {
      const id = nextId();
      gradientIds.push(id);
      const [from, to] = gradients[idx % gradients.length];
      const rotating = idx % 3 === 1;
      defsHtml += gradientDef(id, from, to, rotating);
    });
    let svgsHtml = `<svg height="0" width="0" viewBox="0 0 64 64" style="position:absolute;width:0;height:0;"><defs>${defsHtml}</defs></svg>`;
    let letterIdx = 0;
    for (const ch of chars) {
      if (GAPS[ch] != null) {
        svgsHtml += `<div class="ui-vip-gap" style="width:${GAPS[ch]};"></div>`;
        continue;
      }
      const glyph = GLYPHS[ch.toUpperCase()];
      if (!glyph) {
        svgsHtml += `<div class="ui-vip-gap" style="width:0.45em;"></div>`;
        continue;
      }
      const gradId = gradientIds[letterIdx++];
      const cls = glyph.loop ? "ui-vip-spin" : "ui-vip-dash";
      const sw = glyph.loop ? Math.max(strokeWidth, 10) : strokeWidth;
      svgsHtml += `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" height="${size}" width="${size}">
            <path stroke-linejoin="round" stroke-linecap="round" stroke-width="${sw}"
                  stroke="url(#${gradId})" d="${escapeHtml(glyph.d)}" class="${cls}" pathLength="360"></path>
        </svg>`;
    }
    wrap.innerHTML = svgsHtml;
    return wrap;
  }

  // src/components/loadingProMax.js
  function loadingProMax({
    size = 300,
    strokeWidth = 5,
    from = "pink",
    to = "blue",
    gradient,
    color,
    duration = 1.4,
    reverse = false,
    className = ""
  } = {}) {
    const id = uid("ipx");
    const widthStyle = typeof size === "number" ? size + "px" : size;
    const heightStyle = typeof size === "number" ? Math.round(size * (93.7 / 187.3)) + "px" : `calc(${size} * ${(93.7 / 187.3).toFixed(4)})`;
    const stops = color ? null : Array.isArray(gradient) && gradient.length ? gradient : [from, to];
    let strokeAttr;
    let defsHtml = "";
    if (stops) {
      const stopsHtml = stops.map((c, i) => {
        const offset = stops.length === 1 ? "0%" : `${Math.round(i / (stops.length - 1) * 100)}%`;
        return `<stop stop-color="${c}" offset="${offset}"></stop>`;
      }).join("");
      defsHtml = `<defs>
            <linearGradient id="${id}" x1="0%" y1="0%" x2="100%" y2="0%">${stopsHtml}</linearGradient>
        </defs>`;
      strokeAttr = `url(#${id})`;
    } else {
      strokeAttr = color;
    }
    const wrap = document.createElement("div");
    wrap.className = cn("ui-loading-promax inline-flex items-center justify-center", className);
    wrap.innerHTML = `
        <svg viewBox="0 0 187.3 93.7"
             width="${widthStyle}"
             height="${heightStyle}"
             style="overflow: visible;
                    --ui-ipx-duration: ${duration}s;
                    --ui-ipx-direction: ${reverse ? "reverse" : "normal"};"
             class="ui-ipx-svg">
            ${defsHtml}
            <path
                class="ui-ipx-path"
                stroke="${strokeAttr}"
                stroke-width="${strokeWidth}"
                stroke-linecap="round"
                fill="none"
                d="M93.9,46.4c9.3,9.5,13.8,17.9,23.5,17.9s17.5-7.8,17.5-17.5s-7.8-17.6-17.5-17.5c-9.7,0.1-13.3,7.2-22.1,17.1c-8.9,8.8-15.7,17.9-25.4,17.9s-17.5-7.8-17.5-17.5s7.8-17.5,17.5-17.5S86.2,38.6,93.9,46.4z">
            </path>
        </svg>
    `;
    wrap.setColor = (newColor) => {
      const path = wrap.querySelector(".ui-ipx-path");
      if (path) path.setAttribute("stroke", newColor);
    };
    wrap.setGradient = (stopsArr) => {
      const svg = wrap.querySelector("svg");
      const grad = svg.querySelector(`#${id}`);
      if (!grad) return;
      grad.innerHTML = stopsArr.map((c, i) => {
        const offset = stopsArr.length === 1 ? "0%" : `${Math.round(i / (stopsArr.length - 1) * 100)}%`;
        return `<stop stop-color="${c}" offset="${offset}"></stop>`;
      }).join("");
    };
    wrap.setSize = (s) => {
      const w = typeof s === "number" ? s + "px" : s;
      const h = typeof s === "number" ? Math.round(s * (93.7 / 187.3)) + "px" : `calc(${s} * ${(93.7 / 187.3).toFixed(4)})`;
      const svg = wrap.querySelector("svg");
      svg.setAttribute("width", w);
      svg.setAttribute("height", h);
    };
    wrap.setDuration = (sec) => {
      const svg = wrap.querySelector("svg");
      svg.style.setProperty("--ui-ipx-duration", sec + "s");
    };
    return wrap;
  }

  // src/components/spinner.js
  function spinner({
    variant: variant2 = "ring",
    size = "md",
    className = "text-primary",
    text,
    gradients,
    strokeWidth,
    from,
    to,
    color
  } = {}) {
    if (variant2 === "vip") {
      return vipSpinner({
        text,
        gradients,
        strokeWidth,
        size: typeof size === "number" ? size : { sm: 32, md: 48, lg: 64 }[size] || 64
      });
    }
    if (variant2 === "infinity") {
      const px2 = typeof size === "number" ? size : { sm: 120, md: 200, lg: 300 }[size] || 200;
      return loadingProMax({
        size: px2,
        strokeWidth: strokeWidth != null ? strokeWidth : 5,
        from,
        to,
        color
      });
    }
    const px = typeof size === "number" ? size : { sm: 16, md: 24, lg: 40 }[size] || 24;
    const el = document.createElement("span");
    if (variant2 === "dots") {
      el.className = cn("ui-dots inline-flex items-center gap-1", className);
      el.innerHTML = `<span></span><span></span><span></span>`;
    } else if (variant2 === "bars") {
      el.className = cn("ui-bars inline-flex items-center", className);
      el.style.height = px + "px";
      el.innerHTML = `<span></span><span></span><span></span><span></span><span></span>`;
    } else {
      el.className = cn("inline-block ui-anim-spin rounded-full border-current border-r-transparent align-middle", className);
      el.style.width = px + "px";
      el.style.height = px + "px";
      el.style.borderWidth = Math.max(2, Math.round(px / 10)) + "px";
      el.style.borderStyle = "solid";
    }
    return el;
  }

  // src/components/grid.js
  function grid(opts = {}) {
    const config = {
      data: [],
      columns: [],
      pageSize: 10,
      pageSizeOptions: [10, 25, 50, 100],
      searchable: true,
      searchPlaceholder: "Search...",
      selectable: false,
      serverMode: false,
      total: 0,
      searchDebounce: null,
      onRowClick: null,
      onSelectionChange: null,
      onSort: null,
      onPageChange: null,
      onSortChange: null,
      onSearchChange: null,
      toolbar: "",
      emptyText: "No results.",
      emptyIcon: "inbox",
      className: "",
      height: null,
      // CSS height for the whole grid (e.g. 400 or '60vh'). Body scrolls if rows overflow.
      maxHeight: null,
      // CSS max-height; useful with autoFit.
      autoFit: true,
      // when true and no height set, fill the parent (parent must have a height)
      headerClass: "",
      // extra classes applied to every <th>
      headerStyle: "",
      // raw style applied to every <th>
      theadClass: "",
      // classes applied to the <thead> row (REPLACES default 'bg-muted/30')
      theadStyle: "",
      // inline style on <thead>
      headerBg: "",
      // shortcut — sets <thead> background
      headerColor: "",
      // shortcut — overrides text color of every <th>
      headerHeight: "",
      // shortcut — sets row height (default 40px via h-10)
      rowClass: null,
      // string | (row, idx) => string  — extra classes per <tr>
      rowStyle: null,
      // string | (row, idx) => string  — inline style per <tr>
      // ----- Row editing -----
      editMode: null,
      // null (off) | 'dialog' | 'inline' | 'side'
      editOnRowClick: true,
      // if editMode is set, clicking a row opens the editor
      editForm: null,
      // (row, ctx) => HTMLElement  — custom form override
      onRowEdit: null,
      // (updatedRow, originalRow) => void | Promise<void>
      // Per column: set `editable: true | false | (row) => bool` to control form fields
      // ----- Bulk action buttons -----
      footerActions: [],
      // [{ label, icon, variant, onClick(selectedRows, allData, ctx), disabled?, requireSelection? }]
      bulkActionsLocation: "footer",
      // 'footer' (new row below) | 'inline' (in pagination row)
      // ----- Filter popover (top-right corner) -----
      filter: null,
      // { content, actions, badge, icon, label, width, align, side }
      //   content: string | HTMLElement | () => string|HTMLElement
      //   actions: [{ label, variant, icon, onClick(close, ctx) }]
      //   badge: number — active filters count (red dot)
      //   icon: default 'filter_list'
      //   label: default 'Filter'
      //   width: default 320 (px)
      //   align: 'end' (default) | 'start' | 'center'
      //   side:  'bottom' (default) | 'top' | 'left' | 'right'
      // ----- Column resize -----
      resizableColumns: true,
      // master switch; per-column override via column.resizable: false
      // ----- Pinned columns: set per column: pinned: 'left' | 'right' -----
      // ----- Master-detail expand -----
      expandable: false,
      // show an expand chevron per row
      renderDetail: null,
      // (row) => HTMLElement | string — required if expandable
      expandedRowKeys: [],
      // initially expanded row keys
      singleExpand: false,
      // close other rows when expanding one
      // ----- Cell-level editing (double-click) -----
      cellEditable: false,
      // master switch; per-column override via column.cellEditable: false
      cellEditTrigger: "dblclick",
      // 'dblclick' | 'click'
      ...opts
    };
    const state = {
      data: [...config.data || []],
      filteredData: [],
      total: config.serverMode ? config.total || 0 : 0,
      currentPage: 1,
      pageSize: config.pageSize || 0,
      sortKey: null,
      sortDir: "asc",
      search: "",
      selected: /* @__PURE__ */ new Set(),
      // Cache of full row objects for selected keys. Needed so server-mode getSelected()
      // can return rows that were selected on a page no longer in state.data.
      selectedRows: /* @__PURE__ */ new Map(),
      loading: false,
      // Per-column width overrides set by drag-to-resize. Keyed by column.key.
      colWidths: /* @__PURE__ */ new Map(),
      // Master-detail expanded rows (set of row keys)
      expanded: new Set(config.expandedRowKeys || []),
      // Inline cell editing — track currently editing cell { rowKey, colKey }
      editingCell: null
    };
    const el = document.createElement("div");
    el.className = cn(
      "w-full space-y-4 flex flex-col min-h-0",
      // when autoFit and no explicit height, fill parent height
      config.autoFit && !config.height && "h-full",
      config.className
    );
    if (config.height != null) {
      el.style.height = typeof config.height === "number" ? config.height + "px" : config.height;
    }
    if (config.maxHeight != null) {
      el.style.maxHeight = typeof config.maxHeight === "number" ? config.maxHeight + "px" : config.maxHeight;
    }
    function resolveDyn(prop, row, idx) {
      var _a;
      if (prop == null) return "";
      if (typeof prop === "function") return (_a = prop(row, idx)) != null ? _a : "";
      return prop;
    }
    function colWidth(c) {
      var _a;
      const w = (_a = state.colWidths.get(c.key)) != null ? _a : c.width;
      if (w == null) return null;
      return typeof w === "number" ? w + "px" : w;
    }
    function isColumnResizable(c) {
      if (!config.resizableColumns) return false;
      return c.resizable !== false;
    }
    function theadInlineStyle() {
      const parts = [];
      if (config.headerBg) parts.push(`background:${config.headerBg};`);
      if (config.headerColor) parts.push(`color:${config.headerColor};`);
      if (config.headerHeight) parts.push(`height:${typeof config.headerHeight === "number" ? config.headerHeight + "px" : config.headerHeight};`);
      if (config.theadStyle) parts.push(config.theadStyle);
      return parts.length ? ` style="${parts.join("")}"` : "";
    }
    function pinnedClass(c) {
      if (c.pinned === "left") return "ui-pin-left  sticky z-[5] bg-card";
      if (c.pinned === "right") return "ui-pin-right sticky z-[5] bg-card";
      return "";
    }
    function pinnedInlineStyle(c, colIdx, _ctx) {
      if (c.pinned === "left") {
        let offset = config.selectable ? 40 : 0;
        if (config.expandable) offset += 36;
        for (let i = 0; i < colIdx; i++) {
          const prev = config.colors ? config.colors[i] : config.columns[i];
          if (prev && prev.pinned === "left") offset += parsePxWidth(colWidth(prev)) || 120;
        }
        return `left:${offset}px;`;
      }
      if (c.pinned === "right") {
        let offset = 0;
        for (let i = config.columns.length - 1; i > colIdx; i--) {
          const next = config.columns[i];
          if (next && next.pinned === "right") offset += parsePxWidth(colWidth(next)) || 120;
        }
        return `right:${offset}px;`;
      }
      return "";
    }
    function parsePxWidth(s) {
      if (!s) return 0;
      const m = String(s).match(/^(-?\d+(?:\.\d+)?)/);
      return m ? parseFloat(m[1]) : 0;
    }
    function rowKey(row, idx) {
      var _a, _b;
      return (_b = (_a = row.id) != null ? _a : row._id) != null ? _b : idx;
    }
    function compareValues(a, b) {
      if (a == null && b == null) return 0;
      if (a == null) return -1;
      if (b == null) return 1;
      if (typeof a === "number" && typeof b === "number") return a - b;
      return String(a).localeCompare(String(b));
    }
    function applyFilters() {
      if (config.serverMode) {
        state.filteredData = state.data;
        const totalPages2 = Math.max(1, Math.ceil(state.total / (state.pageSize || state.total || 1)));
        if (state.currentPage > totalPages2) state.currentPage = totalPages2;
        return;
      }
      let rows = state.data;
      if (state.search) {
        const q = state.search.toLowerCase();
        rows = rows.filter((r) => config.columns.some((c) => {
          if (c.searchable === false) return false;
          const v = r[c.key];
          return v != null && String(v).toLowerCase().includes(q);
        }));
      }
      if (state.sortKey) {
        const sign = state.sortDir === "asc" ? 1 : -1;
        rows = [...rows].sort((a, b) => sign * compareValues(a[state.sortKey], b[state.sortKey]));
      }
      state.filteredData = rows;
      const totalPages = Math.max(1, Math.ceil(rows.length / (state.pageSize || rows.length || 1)));
      if (state.currentPage > totalPages) state.currentPage = totalPages;
    }
    function paramSnapshot() {
      return {
        page: state.currentPage,
        pageSize: state.pageSize,
        sortKey: state.sortKey,
        sortDir: state.sortDir,
        search: state.search
      };
    }
    function render2() {
      applyFilters();
      const { filteredData } = state;
      const totalRows = config.serverMode ? state.total : filteredData.length;
      const start = state.pageSize ? (state.currentPage - 1) * state.pageSize : 0;
      const end = state.pageSize ? start + state.pageSize : totalRows;
      const pageRows = config.serverMode ? filteredData : filteredData.slice(start, end);
      const totalPages = Math.max(1, Math.ceil(totalRows / (state.pageSize || totalRows || 1)));
      const keyOffset = config.serverMode ? 0 : start;
      const allChecked = pageRows.length > 0 && pageRows.every((r, i) => state.selected.has(rowKey(r, keyOffset + i)));
      const headerHtml = `
            ${config.expandable ? `<th class="w-9 px-2 align-middle"></th>` : ""}
            ${config.selectable ? `<th class="w-10 px-3 align-middle">
                <div class="flex items-center justify-center">
                    <input type="checkbox" data-role="select-all"
                        class="h-4 w-4 rounded border border-primary bg-background accent-primary"
                        ${allChecked ? "checked" : ""}>
                </div>
            </th>` : ""}
            ${config.columns.map((c, colIdx) => {
        var _a;
        const align = c.align === "right" ? "text-right" : c.align === "center" ? "text-center" : "text-left";
        const sortable = c.sortable !== false;
        const isSorted = state.sortKey === c.key;
        const resizable = isColumnResizable(c);
        const pinned = pinnedClass(c);
        const cls = cn(
          "relative h-10 px-3 align-middle font-medium text-xs uppercase tracking-wider",
          // Use muted-foreground unless user set a custom header color (text inherits from <thead>)
          !config.headerColor && "text-muted-foreground",
          align,
          sortable && "cursor-pointer select-none hover:text-foreground",
          pinned,
          config.headerClass,
          c.headerClass
        );
        const w = colWidth(c);
        const widthStyle = w ? `width:${w};min-width:${w};max-width:${w};` : "";
        const pinnedStyle = pinnedInlineStyle(c, colIdx, "header");
        const headerStyle = widthStyle + pinnedStyle + (config.headerStyle || "") + (c.headerStyle || "");
        return `<th class="${cls}" data-key="${escapeHtml(c.key)}" data-col-idx="${colIdx}" data-sortable="${sortable}"${headerStyle ? ` style="${headerStyle}"` : ""}>
                    <span class="inline-flex items-center gap-1">
                        ${escapeHtml((_a = c.label) != null ? _a : c.key)}
                        ${sortable ? `<span class="material-icons-outlined transition-transform ${isSorted ? "text-foreground" : "opacity-30"} ${isSorted && state.sortDir === "desc" ? "rotate-180" : ""}" style="font-size:12px;">arrow_upward</span>` : ""}
                    </span>
                    ${resizable ? `<span class="ui-col-resize" data-resize-col="${escapeHtml(c.key)}" title="Drag to resize"></span>` : ""}
                </th>`;
      }).join("")}
        `;
      let bodyHtml = "";
      if (pageRows.length === 0) {
        const colspan = config.columns.length + (config.selectable ? 1 : 0) + (config.expandable ? 1 : 0);
        bodyHtml = `<tr><td colspan="${colspan}" class="h-24 text-center text-muted-foreground">
                <div class="flex flex-col items-center justify-center gap-2">
                    <span class="text-muted-foreground/70">${icon(config.emptyIcon, 24)}</span>
                    <span class="text-sm">${escapeHtml(config.emptyText)}</span>
                </div>
            </td></tr>`;
      } else {
        const editorOpen = config.editMode && config.editOnRowClick || !!config.onRowClick;
        const totalCols = config.columns.length + (config.selectable ? 1 : 0) + (config.expandable ? 1 : 0);
        bodyHtml = pageRows.map((row, idx) => {
          const globalIdx = start + idx;
          const key = rowKey(row, globalIdx);
          const sel = state.selected.has(key);
          const clickable = editorOpen ? "cursor-pointer" : "";
          const extraRowCls = resolveDyn(config.rowClass, row, globalIdx);
          const extraRowStyle = resolveDyn(config.rowStyle, row, globalIdx);
          const isInlineEditing = config.editMode === "inline" && inlineEditKey === key;
          const isExpanded = state.expanded.has(key);
          const inlineRowExtra = isInlineEditing ? `<tr data-inline-editor-for="${escapeHtml(key)}" class="bg-muted/30"><td colspan="${totalCols}" class="p-4"></td></tr>` : "";
          const detailRowExtra = config.expandable && isExpanded ? `<tr data-detail-for="${escapeHtml(key)}" class="bg-muted/20 border-b"><td colspan="${totalCols}" class="p-0"></td></tr>` : "";
          return `<tr class="${cn("border-b transition-colors hover:bg-muted/50", clickable, sel && "bg-muted", isInlineEditing && "bg-accent", extraRowCls)}"${extraRowStyle ? ` style="${extraRowStyle}"` : ""}
                    data-row-key="${escapeHtml(key)}" data-row-index="${globalIdx}">
                    ${config.expandable ? `<td class="w-9 px-2 align-middle">
                        <button type="button" data-role="toggle-expand" data-key="${escapeHtml(key)}"
                            class="inline-flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-foreground transition">
                            <span class="material-icons-outlined transition-transform ${isExpanded ? "rotate-90" : ""}" style="font-size:18px;">chevron_right</span>
                        </button>
                    </td>` : ""}
                    ${config.selectable ? `<td class="w-10 px-3 align-middle">
                        <div class="flex items-center justify-center">
                            <input type="checkbox" data-role="select-row" data-key="${escapeHtml(key)}"
                                class="h-4 w-4 rounded border border-primary bg-background accent-primary" ${sel ? "checked" : ""}>
                        </div>
                    </td>` : ""}
                    ${config.columns.map((c, colIdx) => {
            const align = c.align === "right" ? "text-right" : c.align === "center" ? "text-center" : "text-left";
            const w = colWidth(c);
            const widthStyle = w ? `width:${w};min-width:${w};max-width:${w};` : "";
            const pinned = pinnedClass(c);
            const pinnedStyle = pinnedInlineStyle(c, colIdx, "body");
            const inlineStyle = widthStyle + pinnedStyle;
            return `<td class="${cn("p-3 align-middle text-sm", align, pinned, c.cellClass)}" data-col-key="${escapeHtml(c.key)}" data-row-key="${escapeHtml(key)}"${inlineStyle ? ` style="${inlineStyle}"` : ""}></td>`;
          }).join("")}
                </tr>${inlineRowExtra}${detailRowExtra}`;
        }).join("");
      }
      const toolbarHtml = config.searchable || config.toolbar || config.filter ? `
            <div class="flex items-center justify-between gap-2">
                ${config.searchable ? `
                    <div class="relative max-w-sm flex-1">
                        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">${icon("search", 14)}</span>
                        <input type="text" placeholder="${escapeHtml(config.searchPlaceholder)}" value="${escapeHtml(state.search)}"
                            class="flex h-9 w-full rounded-md border border-input bg-transparent pl-9 pr-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                    </div>` : "<div></div>"}
                <div class="flex items-center gap-2">
                    <div data-toolbar-right class="flex items-center gap-2"></div>
                    <div data-filter-slot></div>
                </div>
            </div>` : "";
      const shownTo = config.serverMode ? Math.min(start + pageRows.length, totalRows) : Math.min(end, totalRows);
      const inlineActionsSlot = config.footerActions.length && config.bulkActionsLocation === "inline" ? `<div class="flex items-center gap-2 mr-3" data-bulk-actions></div>` : "";
      const footerHtml = state.pageSize ? `
            <div class="flex items-center justify-between gap-4 text-sm shrink-0">
                <div class="flex items-center gap-3 text-muted-foreground">
                    ${config.pageSizeOptions && config.pageSizeOptions.length > 1 ? `
                        <select data-role="page-size" class="h-8 rounded-md border border-input bg-transparent px-2 text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                            ${config.pageSizeOptions.map((o) => `<option value="${o}" ${o === state.pageSize ? "selected" : ""}>${o} / page</option>`).join("")}
                        </select>` : ""}
                    <span>Showing <strong class="text-foreground tabular-nums">${totalRows === 0 ? 0 : start + 1}\u2013${shownTo}</strong> of <strong class="text-foreground tabular-nums">${totalRows}</strong></span>
                </div>
                <div class="flex items-center gap-3">
                    ${inlineActionsSlot}
                    <div class="flex items-center gap-1">
                        ${renderPageButtons(totalPages)}
                    </div>
                </div>
            </div>` : "";
      const bulkFooterHtml = config.footerActions.length && config.bulkActionsLocation === "footer" ? `<div class="flex items-center justify-end gap-2 shrink-0 border-t pt-3" data-bulk-actions></div>` : "";
      el.innerHTML = `
            ${toolbarHtml}
            <div class="relative rounded-md border flex-1 min-h-0 flex flex-col overflow-hidden bg-card">
                <div class="overflow-auto ui-scroll flex-1 min-h-0">
                    <table class="w-full caption-bottom text-sm">
                        <thead class="${cn("border-b sticky top-0 z-10", config.theadClass || "bg-muted/30")}"${theadInlineStyle()}>
                            <tr>${headerHtml}</tr>
                        </thead>
                        <tbody>${bodyHtml}</tbody>
                    </table>
                </div>
                ${state.loading ? `<div class="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-sm rounded-md z-20"></div>` : ""}
            </div>
            ${footerHtml}
            ${bulkFooterHtml}
        `;
      pageRows.forEach((row, idx) => {
        const globalIdx = start + idx;
        const tr = el.querySelector(`tr[data-row-index="${globalIdx}"]`);
        if (!tr) return;
        config.columns.forEach((c) => {
          const cell = tr.querySelector(`td[data-col-key="${CSS.escape(c.key)}"]`);
          if (!cell) return;
          const v = row[c.key];
          if (c.render) {
            const r = c.render(v, row, globalIdx);
            if (r == null) return;
            if (r instanceof HTMLElement) cell.appendChild(r);
            else cell.innerHTML = String(r);
          } else {
            cell.textContent = v == null ? "" : String(v);
          }
        });
      });
      if (config.toolbar) {
        const right = el.querySelector("[data-toolbar-right]");
        if (right) appendContent(right, config.toolbar);
      }
      if (config.filter) {
        const slot = el.querySelector("[data-filter-slot]");
        if (slot) slot.appendChild(buildFilterButton(config.filter));
      }
      if (state.loading) {
        const overlay2 = el.querySelector(".absolute.inset-0");
        if (overlay2) overlay2.appendChild(spinner({ variant: "ring", size: "md" }));
      }
      if (config.editMode === "inline" && inlineEditKey != null) {
        const editorTr = el.querySelector(`tr[data-inline-editor-for="${CSS.escape(String(inlineEditKey))}"]`);
        if (editorTr) {
          const row = pageRows.find((r, i) => rowKey(r, start + i) === inlineEditKey);
          if (row) mountInlineEditor(editorTr.firstElementChild, row);
        }
      }
      if (config.expandable && config.renderDetail && state.expanded.size) {
        pageRows.forEach((row, i) => {
          const key = rowKey(row, start + i);
          if (!state.expanded.has(key)) return;
          const detailTr = el.querySelector(`tr[data-detail-for="${CSS.escape(String(key))}"]`);
          if (!detailTr) return;
          const cell = detailTr.firstElementChild;
          cell.innerHTML = "";
          const wrapper = document.createElement("div");
          wrapper.className = "p-4";
          const content = config.renderDetail(row, { close: () => {
            state.expanded.delete(key);
            render2();
          } });
          if (content == null) return;
          if (content instanceof HTMLElement) wrapper.appendChild(content);
          else wrapper.innerHTML = String(content);
          cell.appendChild(wrapper);
        });
      }
      const bulkHost = el.querySelector("[data-bulk-actions]");
      if (bulkHost && config.footerActions.length) {
        const ctx = { grid: el, refresh: render2 };
        config.footerActions.forEach((act) => {
          const selRows = getSelectedRows();
          const needSel = act.requireSelection !== false;
          const disabled = (typeof act.disabled === "function" ? act.disabled(selRows) : !!act.disabled) || needSel && selRows.length === 0;
          const btn = button({
            label: act.label,
            icon: act.icon,
            variant: act.variant || "outline",
            size: "sm",
            disabled,
            onClick: () => {
              if (act.onClick) act.onClick(getSelectedRows(), state.data, ctx);
            }
          });
          bulkHost.appendChild(btn);
        });
      }
      attachHandlers();
    }
    function mountInlineEditor(cell, row) {
      const formApi = buildFormFor(row, "grid");
      cell.innerHTML = "";
      const heading = document.createElement("div");
      heading.className = "flex items-center justify-between mb-3";
      heading.innerHTML = `<div class="text-sm font-semibold">Edit ${row.id != null ? "#" + escapeHtml(row.id) : "row"}</div>`;
      cell.appendChild(heading);
      cell.appendChild(formApi.container);
      if (!formApi.custom) {
        const actions = document.createElement("div");
        actions.className = "flex items-center justify-end gap-2 mt-4";
        actions.appendChild(button({
          label: "Cancel",
          variant: "outline",
          size: "sm",
          onClick: () => {
            inlineEditKey = null;
            render2();
          }
        }));
        actions.appendChild(button({
          label: "Save",
          size: "sm",
          onClick: async () => {
            try {
              await commitEdit(row, formApi.getValues());
              inlineEditKey = null;
            } catch (e) {
            }
          }
        }));
        cell.appendChild(actions);
      }
    }
    function renderPageButtons(totalPages) {
      if (totalPages <= 1) return "";
      const pages = [];
      if (totalPages <= 7) {
        for (let i = 1; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        if (state.currentPage > 3) pages.push("...");
        for (let i = Math.max(2, state.currentPage - 1); i <= Math.min(totalPages - 1, state.currentPage + 1); i++) pages.push(i);
        if (state.currentPage < totalPages - 2) pages.push("...");
        pages.push(totalPages);
      }
      const btnCls = "inline-flex h-8 min-w-[2rem] items-center justify-center rounded-md border border-input bg-background px-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50";
      const activeCls = "inline-flex h-8 min-w-[2rem] items-center justify-center rounded-md bg-primary text-primary-foreground px-2 text-sm font-medium";
      return `
            <button class="${btnCls}" data-page="prev" ${state.currentPage === 1 ? "disabled" : ""}>${icon("chevron_left", 14)}</button>
            ${pages.map(
        (p) => p === "..." ? `<span class="px-1 text-muted-foreground">\u2026</span>` : `<button class="${p === state.currentPage ? activeCls : btnCls}" data-page="${p}">${p}</button>`
      ).join("")}
            <button class="${btnCls}" data-page="next" ${state.currentPage === totalPages ? "disabled" : ""}>${icon("chevron_right", 14)}</button>
        `;
    }
    function attachHandlers() {
      var _a;
      el.querySelectorAll('th[data-sortable="true"]').forEach((th) => {
        th.addEventListener("click", (e) => {
          if (e.target.closest(".ui-col-resize")) return;
          const key = th.dataset.key;
          if (state.sortKey === key) state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
          else {
            state.sortKey = key;
            state.sortDir = "asc";
          }
          if (config.onSort) config.onSort(state.sortKey, state.sortDir);
          if (config.serverMode && config.onSortChange) config.onSortChange(paramSnapshot());
          render2();
        });
      });
      el.querySelectorAll(".ui-col-resize").forEach((handle) => {
        handle.addEventListener("mousedown", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const key = handle.dataset.resizeCol;
          const th = handle.closest("th");
          const startWidth = th.getBoundingClientRect().width;
          const startX = e.clientX;
          document.body.style.cursor = "col-resize";
          document.body.style.userSelect = "none";
          const onMove = (ev) => {
            const newW = Math.max(40, startWidth + (ev.clientX - startX));
            state.colWidths.set(key, Math.round(newW) + "px");
            el.querySelectorAll(`th[data-key="${CSS.escape(key)}"], td[data-col-key="${CSS.escape(key)}"]`).forEach((cell) => {
              cell.style.width = state.colWidths.get(key);
              cell.style.minWidth = state.colWidths.get(key);
              cell.style.maxWidth = state.colWidths.get(key);
            });
          };
          const onUp = () => {
            document.body.style.cursor = "";
            document.body.style.userSelect = "";
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
            render2();
          };
          window.addEventListener("mousemove", onMove);
          window.addEventListener("mouseup", onUp);
        });
      });
      el.querySelectorAll('[data-role="toggle-expand"]').forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const raw = btn.dataset.key;
          const key = isNaN(+raw) ? raw : +raw;
          if (state.expanded.has(key)) state.expanded.delete(key);
          else {
            if (config.singleExpand) state.expanded.clear();
            state.expanded.add(key);
          }
          render2();
        });
      });
      if (config.cellEditable) {
        const evt = config.cellEditTrigger === "click" ? "click" : "dblclick";
        el.querySelectorAll("td[data-col-key][data-row-key]").forEach((td) => {
          td.addEventListener(evt, (e) => {
            if (e.target.closest("input, button, a, select, textarea")) return;
            const colKey = td.dataset.colKey;
            const rowKey2 = td.dataset.rowKey;
            const col = config.columns.find((c) => c.key === colKey);
            if (!col || col.cellEditable === false) return;
            startCellEdit(td, rowKey2, col);
          });
        });
      }
      const wantsClick = !!config.onRowClick || config.editMode && config.editOnRowClick;
      if (wantsClick) {
        el.querySelectorAll("tbody tr[data-row-key]").forEach((tr) => {
          tr.addEventListener("click", (e) => {
            if (e.target.closest("input, button, a, select, textarea")) return;
            const idx = parseInt(tr.dataset.rowIndex, 10);
            const row = state.filteredData[config.serverMode ? idx - (state.currentPage - 1) * state.pageSize : idx];
            if (config.onRowClick) config.onRowClick(row, idx);
            if (config.editMode && config.editOnRowClick) openEditor(row);
          });
        });
      }
      const search = el.querySelector('input[type="text"]');
      if (search) {
        let t;
        const debounceMs = (_a = config.searchDebounce) != null ? _a : config.serverMode ? 300 : 150;
        search.addEventListener("input", (e) => {
          const pos = e.target.selectionStart;
          const v = e.target.value;
          clearTimeout(t);
          t = setTimeout(() => {
            state.search = v;
            state.currentPage = 1;
            if (config.serverMode && config.onSearchChange) config.onSearchChange(paramSnapshot());
            render2();
            const ni = el.querySelector('input[type="text"]');
            if (ni) {
              ni.focus();
              ni.setSelectionRange(pos, pos);
            }
          }, debounceMs);
        });
      }
      el.querySelectorAll("[data-page]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = btn.dataset.page;
          if (p === "prev") state.currentPage = Math.max(1, state.currentPage - 1);
          else if (p === "next") state.currentPage++;
          else state.currentPage = parseInt(p, 10);
          if (config.serverMode && config.onPageChange) config.onPageChange(paramSnapshot());
          render2();
        });
      });
      const sizeSel = el.querySelector('[data-role="page-size"]');
      if (sizeSel) sizeSel.addEventListener("change", (e) => {
        state.pageSize = parseInt(e.target.value, 10);
        state.currentPage = 1;
        if (config.serverMode && config.onPageChange) config.onPageChange(paramSnapshot());
        render2();
      });
      const selAll = el.querySelector('[data-role="select-all"]');
      if (selAll) selAll.addEventListener("change", (e) => {
        let pageRows, globalOffset;
        if (config.serverMode) {
          pageRows = state.filteredData;
          globalOffset = 0;
        } else {
          globalOffset = (state.currentPage - 1) * (state.pageSize || state.filteredData.length);
          const end = state.pageSize ? globalOffset + state.pageSize : state.filteredData.length;
          pageRows = state.filteredData.slice(globalOffset, end);
        }
        pageRows.forEach((r, i) => {
          const k = rowKey(r, globalOffset + i);
          if (e.target.checked) {
            state.selected.add(k);
            state.selectedRows.set(k, r);
          } else {
            state.selected.delete(k);
            state.selectedRows.delete(k);
          }
        });
        notifySelection();
        render2();
      });
      el.querySelectorAll('[data-role="select-row"]').forEach((cb) => {
        cb.addEventListener("change", (e) => {
          e.stopPropagation();
          const raw = cb.dataset.key;
          const k = isNaN(+raw) ? raw : +raw;
          if (cb.checked) {
            state.selected.add(k);
            const tr = cb.closest("tr");
            const idx = tr ? parseInt(tr.dataset.rowIndex, 10) : -1;
            const row = config.serverMode ? state.filteredData.find((r) => rowKey(r, 0) === k) : state.filteredData[idx];
            if (row) state.selectedRows.set(k, row);
          } else {
            state.selected.delete(k);
            state.selectedRows.delete(k);
          }
          notifySelection();
          render2();
        });
      });
    }
    function buildFilterButton(cfg) {
      const opts2 = Object.assign({
        icon: "filter_list",
        label: "Filter",
        width: 320,
        align: "end",
        side: "bottom",
        badge: 0,
        actions: []
      }, cfg);
      const resolveContent = () => {
        const c = typeof opts2.content === "function" ? opts2.content() : opts2.content;
        const panel = document.createElement("div");
        panel.className = "flex flex-col gap-3";
        panel.innerHTML = `<div class="flex items-center justify-between pb-2 border-b">
                <div class="text-sm font-semibold">${escapeHtml(opts2.label)}</div>
                ${opts2.badge ? `<span class="inline-flex items-center justify-center h-5 min-w-[20px] rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold px-1.5">${opts2.badge}</span>` : ""}
            </div>`;
        const body = document.createElement("div");
        body.className = "flex-1 min-h-0 max-h-[60vh] overflow-y-auto ui-scroll py-1";
        appendContent(body, c);
        panel.appendChild(body);
        if (opts2.actions.length) {
          const actionsRow = document.createElement("div");
          actionsRow.className = "flex items-center justify-end gap-2 pt-2 border-t";
          opts2.actions.forEach((act) => {
            const b = button({
              label: act.label,
              icon: act.icon,
              variant: act.variant || "outline",
              size: "sm",
              onClick: () => {
                const ctx = { close: () => pop.close(), refresh: render2 };
                if (act.onClick) act.onClick(ctx);
              }
            });
            actionsRow.appendChild(b);
          });
          panel.appendChild(actionsRow);
        }
        return panel;
      };
      const btn = button({
        label: opts2.label,
        icon: opts2.icon,
        variant: "outline",
        size: "sm"
      });
      if (opts2.badge > 0) {
        btn.classList.add("border-primary", "text-primary");
        const dot = document.createElement("span");
        dot.className = "absolute -top-1 -right-1 h-2 w-2 rounded-full bg-destructive ring-2 ring-card";
        btn.classList.add("relative");
        btn.appendChild(dot);
      }
      const widthValue = typeof opts2.width === "number" ? opts2.width + "px" : opts2.width;
      const pop = popover({
        trigger: btn,
        content: resolveContent(),
        side: opts2.side,
        align: opts2.align,
        // Custom class includes p-3 + explicit width via arbitrary value
        className: `p-3 w-[${widthValue}]`
      });
      return pop;
    }
    function notifySelection() {
      if (!config.onSelectionChange) return;
      config.onSelectionChange(getSelectedRows());
    }
    function getSelectedRows() {
      if (config.serverMode) {
        return [...state.selectedRows.values()];
      }
      return state.data.filter((r, i) => state.selected.has(rowKey(r, i)));
    }
    let inlineEditKey = null;
    let sidePanelEl = null;
    function isColumnEditable(col, row) {
      if (col.editable == null) return false;
      return typeof col.editable === "function" ? !!col.editable(row) : !!col.editable;
    }
    function buildEditForm(row, layout = "stacked") {
      const wrap = document.createElement("div");
      wrap.className = layout === "grid" ? "grid grid-cols-2 gap-4" : "space-y-4";
      const fieldRefs = {};
      config.columns.forEach((col) => {
        var _a, _b, _c;
        if (col.editable == null) return;
        const editable = isColumnEditable(col, row);
        const type = col.editType || guessEditType(row[col.key]);
        const props = {
          label: (_a = col.label) != null ? _a : col.key,
          value: row[col.key],
          disabled: !editable,
          hint: !editable ? "Read-only" : void 0
        };
        let field;
        if (type === "textarea") {
          field = textarea({ ...props });
        } else if (type === "select") {
          field = select({ ...props, options: col.editOptions || [] });
        } else if (type === "checkbox") {
          field = checkbox({ label: (_b = col.label) != null ? _b : col.key, checked: !!row[col.key], disabled: !editable });
        } else if (type === "switch") {
          field = switchToggle({ label: (_c = col.label) != null ? _c : col.key, checked: !!row[col.key], disabled: !editable });
        } else if (type === "number") {
          field = input({ ...props, type: "number" });
        } else if (type === "email") {
          field = input({ ...props, type: "email" });
        } else if (type === "date") {
          const v = row[col.key] instanceof Date ? row[col.key].toISOString().slice(0, 10) : row[col.key];
          field = input({ ...props, type: "date", value: v });
        } else {
          field = input({ ...props, type: "text" });
        }
        fieldRefs[col.key] = field;
        wrap.appendChild(field);
      });
      function getValues() {
        const out = { ...row };
        Object.entries(fieldRefs).forEach(([key, f]) => {
          if (typeof f.getChecked === "function") out[key] = f.getChecked();
          else if (typeof f.getValue === "function") out[key] = f.getValue();
        });
        return out;
      }
      return { container: wrap, getValues, fields: fieldRefs };
    }
    function guessEditType(value) {
      if (typeof value === "boolean") return "checkbox";
      if (typeof value === "number") return "number";
      if (typeof value === "string" && value.length > 60) return "textarea";
      return "text";
    }
    async function commitEdit(originalRow, updatedRow) {
      if (config.onRowEdit) {
        try {
          await config.onRowEdit(updatedRow, originalRow);
        } catch (e) {
          console.error("onRowEdit error", e);
          throw e;
        }
      }
      const idx = state.data.indexOf(originalRow);
      if (idx >= 0) state.data[idx] = { ...originalRow, ...updatedRow };
      const k = rowKey(originalRow, idx >= 0 ? idx : 0);
      if (state.selectedRows.has(k)) state.selectedRows.set(k, { ...originalRow, ...updatedRow });
      render2();
    }
    function openEditor(row) {
      if (!config.editMode) return;
      if (config.editMode === "dialog") openEditDialog(row);
      else if (config.editMode === "side") openEditSidePanel(row);
      else if (config.editMode === "inline") openEditInline(row);
    }
    function buildFormFor(row, layout) {
      if (config.editForm) {
        const ctx = { commit: (updated) => commitEdit(row, updated) };
        const custom = config.editForm(row, ctx);
        return { container: custom, getValues: () => row, custom: true };
      }
      return buildEditForm(row, layout);
    }
    function openEditDialog(row) {
      const formApi = buildFormFor(row, "stacked");
      const buttons = formApi.custom ? [] : [
        { label: "Cancel", variant: "outline" },
        { label: "Save", onClick: async () => {
          try {
            await commitEdit(row, formApi.getValues());
          } catch (e) {
          }
        } }
      ];
      dialog({
        title: "Edit row",
        description: row.id != null ? `#${row.id}` : "",
        content: formApi.container,
        size: "md",
        buttons
      });
    }
    function openEditSidePanel(row) {
      closeSidePanel();
      const panel = document.createElement("div");
      panel.className = "fixed top-0 right-0 h-full w-[420px] z-50 bg-card border-l shadow-2xl flex flex-col ui-anim-slide-in";
      const formApi = buildFormFor(row, "stacked");
      panel.innerHTML = `
            <div class="flex items-center justify-between border-b p-4">
                <div>
                    <div class="text-sm font-semibold">Edit row</div>
                    <div class="text-xs text-muted-foreground">${row.id != null ? "#" + escapeHtml(row.id) : ""}</div>
                </div>
                <button type="button" data-close class="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">${icon("close", 16)}</button>
            </div>
            <div class="flex-1 overflow-auto p-4 ui-scroll" data-body></div>
            <div class="flex items-center justify-end gap-2 border-t p-4" data-actions></div>
        `;
      panel.querySelector("[data-body]").appendChild(formApi.container);
      if (!formApi.custom) {
        const actions = panel.querySelector("[data-actions]");
        actions.appendChild(button({ label: "Cancel", variant: "outline", onClick: closeSidePanel }));
        actions.appendChild(button({ label: "Save", onClick: async () => {
          try {
            await commitEdit(row, formApi.getValues());
            closeSidePanel();
          } catch (e) {
          }
        } }));
      }
      panel.querySelector("[data-close]").onclick = closeSidePanel;
      document.body.appendChild(panel);
      sidePanelEl = panel;
    }
    function closeSidePanel() {
      if (sidePanelEl) {
        sidePanelEl.classList.add("ui-anim-slide-out");
        const old = sidePanelEl;
        sidePanelEl = null;
        setTimeout(() => old.remove(), 200);
      }
    }
    function openEditInline(row) {
      const k = rowKey(row, state.data.indexOf(row));
      inlineEditKey = inlineEditKey === k ? null : k;
      render2();
    }
    let activeCellEditor = null;
    function startCellEdit(td, rawRowKey, col) {
      if (activeCellEditor && activeCellEditor.td === td) {
        activeCellEditor.restore();
        return;
      }
      if (activeCellEditor) {
        activeCellEditor.commit({ skipRender: true });
      }
      const k = isNaN(+rawRowKey) ? rawRowKey : +rawRowKey;
      const row = state.data.find((r, i) => rowKey(r, i) === k);
      if (!row) return;
      const type = col.editType || guessEditType(row[col.key]);
      const currentValue = row[col.key];
      const originalContent = td.innerHTML;
      td.innerHTML = "";
      td.classList.add("p-1");
      td.classList.add("bg-accent/30");
      let editorEl, getter;
      if (type === "select" && col.editOptions) {
        const opts2 = col.editOptions.map((o) => typeof o === "string" ? { value: o, label: o } : o);
        editorEl = document.createElement("select");
        editorEl.className = "h-8 w-full rounded border border-input bg-background px-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
        opts2.forEach((o) => {
          const opt = document.createElement("option");
          opt.value = o.value;
          opt.textContent = o.label;
          if (o.value === currentValue) opt.selected = true;
          editorEl.appendChild(opt);
        });
        getter = () => editorEl.value;
      } else if (type === "checkbox" || type === "switch") {
        editorEl = document.createElement("input");
        editorEl.type = "checkbox";
        editorEl.className = "h-4 w-4 accent-primary";
        editorEl.checked = !!currentValue;
        getter = () => editorEl.checked;
      } else {
        editorEl = document.createElement("input");
        editorEl.type = type === "number" ? "number" : type === "email" ? "email" : type === "date" ? "date" : "text";
        editorEl.value = currentValue == null ? "" : currentValue;
        editorEl.className = "h-8 w-full rounded border border-input bg-background px-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
        getter = () => editorEl.type === "number" ? Number(editorEl.value) : editorEl.value;
      }
      td.appendChild(editorEl);
      setTimeout(() => {
        editorEl.focus();
        if (editorEl.select) editorEl.select();
      }, 0);
      let done = false;
      const commit = async (opts2 = {}) => {
        if (done) return;
        done = true;
        activeCellEditor = null;
        const newVal = getter();
        if (newVal === currentValue) {
          restoreDom();
          return;
        }
        const updated = { ...row, [col.key]: newVal };
        try {
          await commitEdit(row, updated);
        } catch (e) {
          restoreDom();
        }
      };
      const restore = () => {
        if (done) return;
        done = true;
        activeCellEditor = null;
        restoreDom();
      };
      function restoreDom() {
        td.innerHTML = originalContent;
        td.classList.remove("p-1", "bg-accent/30");
      }
      const onBlur = (e) => {
        setTimeout(() => {
          if (!done) commit();
        }, 0);
      };
      const onKey = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          commit();
        }
        if (e.key === "Escape") {
          e.preventDefault();
          restore();
        }
      };
      editorEl.addEventListener("blur", onBlur);
      editorEl.addEventListener("keydown", onKey);
      activeCellEditor = { td, commit, restore };
    }
    function handleOutsideClick(e) {
      if (!activeCellEditor) return;
      if (!el.contains(e.target)) {
        activeCellEditor.commit();
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    const observer = new MutationObserver(() => {
      if (!document.body.contains(el)) {
        document.removeEventListener("mousedown", handleOutsideClick);
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    el.setData = (newData) => {
      state.data = [...newData || []];
      if (!config.serverMode) {
        state.selected.clear();
        state.selectedRows.clear();
        state.currentPage = 1;
      }
      render2();
    };
    el.setTotal = (n) => {
      state.total = Math.max(0, n | 0);
      render2();
    };
    el.getTotal = () => config.serverMode ? state.total : state.filteredData.length;
    el.getData = () => state.data;
    el.getSelected = getSelectedRows;
    el.clearSelection = () => {
      state.selected.clear();
      state.selectedRows.clear();
      render2();
    };
    el.setLoading = (v) => {
      state.loading = !!v;
      render2();
    };
    el.refresh = render2;
    el.setSort = (k, d = "asc") => {
      state.sortKey = k;
      state.sortDir = d;
      if (config.serverMode && config.onSortChange) config.onSortChange(paramSnapshot());
      render2();
    };
    el.setSearch = (q) => {
      state.search = q;
      state.currentPage = 1;
      if (config.serverMode && config.onSearchChange) config.onSearchChange(paramSnapshot());
      render2();
    };
    el.goToPage = (p) => {
      state.currentPage = p;
      if (config.serverMode && config.onPageChange) config.onPageChange(paramSnapshot());
      render2();
    };
    el.setPage = el.goToPage;
    el.getParams = paramSnapshot;
    el.editRow = (row) => openEditor(row);
    el.closeInlineEditor = () => {
      inlineEditKey = null;
      render2();
    };
    el.closeSidePanel = closeSidePanel;
    el.setColumnWidth = (key, w) => {
      state.colWidths.set(key, typeof w === "number" ? w + "px" : w);
      render2();
    };
    el.resetColumnWidths = () => {
      state.colWidths.clear();
      render2();
    };
    el.expandRow = (key) => {
      state.expanded.add(key);
      render2();
    };
    el.collapseRow = (key) => {
      state.expanded.delete(key);
      render2();
    };
    el.toggleRow = (key) => {
      state.expanded.has(key) ? state.expanded.delete(key) : state.expanded.add(key);
      render2();
    };
    el.getExpanded = () => [...state.expanded];
    render2();
    return el;
  }

  // src/components/form.js
  function form({
    fields = [],
    submitLabel = "Submit",
    cancelLabel,
    onSubmit,
    onCancel,
    initial = {},
    columns = "auto",
    minColWidth = "240px",
    gap = 16,
    disabled = false,
    readonly = false,
    hideActions = false,
    className = ""
  } = {}) {
    const locked = !!(disabled || readonly);
    const el = document.createElement("form");
    el.className = cn("ui-form", locked && "ui-form-locked", className);
    el.noValidate = true;
    if (locked) el.setAttribute("aria-disabled", "true");
    const grid2 = document.createElement("div");
    grid2.className = "ui-form-grid";
    grid2.style.display = "grid";
    grid2.style.gap = typeof gap === "number" ? gap + "px" : gap;
    applyColumns(grid2, columns, minColWidth);
    el.appendChild(grid2);
    const totalCols = typeof columns === "number" ? columns : null;
    fields.forEach((f) => {
      if (!f.field) return;
      const cell = document.createElement("div");
      cell.className = "ui-form-cell min-w-0";
      const span = resolveSpan(f.colSpan, totalCols);
      if (span === "full") cell.style.gridColumn = "1 / -1";
      else if (span > 1) cell.style.gridColumn = `span ${span} / span ${span}`;
      cell.appendChild(f.field);
      grid2.appendChild(cell);
      if (initial[f.name] !== void 0 && typeof f.field.setValue === "function") {
        f.field.setValue(initial[f.name]);
      }
      if (locked) setFieldDisabled(f.field, true);
    });
    let submitBtn = null, cancelBtn = null, actions = null;
    if (!hideActions && !locked) {
      actions = document.createElement("div");
      actions.className = "flex items-center justify-end gap-2 pt-2";
      submitBtn = button({ label: submitLabel, type: "submit" });
      if (cancelLabel) {
        cancelBtn = button({ label: cancelLabel, variant: "outline", type: "button", onClick: () => {
          if (onCancel) onCancel();
        } });
        actions.appendChild(cancelBtn);
      }
      actions.appendChild(submitBtn);
      el.appendChild(actions);
    }
    function readValues() {
      const v = {};
      fields.forEach((f) => {
        const get = f.getValue || f.field && f.field.getValue;
        if (typeof get === "function") v[f.name] = get.call(f.field);
      });
      return v;
    }
    function setError(f, msg) {
      const setter = f.setError || f.field && f.field.setError;
      if (typeof setter === "function") setter.call(f.field, msg);
    }
    function validate(values) {
      let firstError = null;
      fields.forEach((f) => setError(f, null));
      fields.forEach((f) => {
        if (!f.validate) return;
        const err = f.validate(values[f.name], values);
        if (err) {
          setError(f, err);
          if (!firstError) firstError = f;
        }
      });
      return { ok: !firstError, firstError };
    }
    const controller = {
      getValues: readValues,
      setError: (name, msg) => {
        const f = fields.find((x) => x.name === name);
        if (f) setError(f, msg);
      },
      setErrors: (errs) => {
        fields.forEach((f) => setError(f, errs && errs[f.name] ? errs[f.name] : null));
      },
      setLoading: (v) => {
        if (submitBtn) submitBtn.setLoading(v);
        if (cancelBtn) cancelBtn.setDisabled(v);
      },
      reset: () => {
        fields.forEach((f) => {
          var _a;
          const setVal = f.field && f.field.setValue;
          if (typeof setVal === "function") setVal.call(f.field, (_a = initial[f.name]) != null ? _a : "");
          setError(f, null);
        });
      }
    };
    el.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (locked) return;
      const values = readValues();
      const { ok } = validate(values);
      if (!ok) return;
      if (!onSubmit) return;
      try {
        controller.setLoading(true);
        await onSubmit(values, controller);
      } finally {
        controller.setLoading(false);
      }
    });
    el.getValues = readValues;
    el.validate = () => validate(readValues()).ok;
    el.setErrors = controller.setErrors;
    el.setLoading = controller.setLoading;
    el.reset = controller.reset;
    el.setDisabled = (v) => {
      const lock = !!v;
      el.classList.toggle("ui-form-locked", lock);
      el.toggleAttribute("aria-disabled", lock);
      fields.forEach((f) => setFieldDisabled(f.field, lock));
      if (actions) actions.style.display = lock ? "none" : "";
    };
    el.setColumns = (cols, minW) => applyColumns(grid2, cols, minW != null ? minW : minColWidth);
    return el;
  }
  function resolveSpan(span, totalCols) {
    if (span == null) return 1;
    if (span === "full") return "full";
    if (typeof span === "number") {
      return totalCols ? Math.min(span, totalCols) : span;
    }
    return 1;
  }
  function applyColumns(grid2, columns, minColWidth) {
    grid2.style.gridTemplateColumns = "";
    grid2.removeAttribute("data-cols-responsive");
    if (columns === "auto") {
      const min = typeof minColWidth === "number" ? minColWidth + "px" : minColWidth;
      grid2.style.gridTemplateColumns = `repeat(auto-fit, minmax(${min}, 1fr))`;
      return;
    }
    if (typeof columns === "number") {
      grid2.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
      return;
    }
    if (typeof columns === "object" && columns) {
      const id = "fc-" + Math.random().toString(36).slice(2, 9);
      grid2.dataset.colsResponsive = id;
      let css = `[data-cols-responsive="${id}"] { grid-template-columns: repeat(${columns.base || 1}, minmax(0, 1fr)); }`;
      const BPS = { sm: 640, md: 768, lg: 1024, xl: 1280 };
      Object.entries(BPS).forEach(([bp, w]) => {
        if (columns[bp]) {
          css += `@media (min-width: ${w}px) { [data-cols-responsive="${id}"] { grid-template-columns: repeat(${columns[bp]}, minmax(0, 1fr)); } }`;
        }
      });
      const style = document.createElement("style");
      style.textContent = css;
      document.head.appendChild(style);
      return;
    }
  }
  function setFieldDisabled(field, disabled) {
    var _a, _b;
    if (!field) return;
    if (typeof field.setDisabled === "function") {
      field.setDisabled(disabled);
      return;
    }
    (_a = field.querySelectorAll) == null ? void 0 : _a.call(field, "input, textarea, select, button").forEach((ctrl) => {
      if (ctrl.dataset && ctrl.dataset.formLockSkip === "true") return;
      ctrl.disabled = disabled;
    });
    (_b = field.classList) == null ? void 0 : _b.toggle("is-disabled", disabled);
  }

  // src/components/gridLayout.js
  function gridLayout({
    rows = ["1fr"],
    cols = ["1fr"],
    gap = 0,
    resizable = true,
    items = [],
    height,
    className = ""
  } = {}) {
    const el = document.createElement("div");
    el.className = cn(
      "ui-grid-layout w-full overflow-hidden bg-background",
      // Default: fill parent height. Override by setting `height`.
      height == null && "h-full",
      className
    );
    if (height != null) {
      el.style.height = typeof height === "number" ? height + "px" : height;
    }
    el.style.display = "grid";
    el.style.gap = gap + "px";
    let rowSizes = rows.map(normalizeSize);
    let colSizes = cols.map(normalizeSize);
    function applyTracks() {
      el.style.gridTemplateRows = rowSizes.join(" ");
      el.style.gridTemplateColumns = colSizes.join(" ");
    }
    applyTracks();
    const cells = items.map((item, idx) => createCell(item, idx, {
      onCollapseChange: () => applyTracks(),
      rowSizes,
      colSizes
    }));
    cells.forEach((c) => el.appendChild(c.wrapper));
    const colMin = new Array(colSizes.length).fill(20);
    const colMax = new Array(colSizes.length).fill(Infinity);
    const rowMin = new Array(rowSizes.length).fill(20);
    const rowMax = new Array(rowSizes.length).fill(Infinity);
    items.forEach((item) => {
      const colIdx = parseColIndex(item.col);
      const rowIdx = parseRowIndex(item.row);
      const dir = item.collapseDirection || "horizontal";
      const axis = dir === "horizontal" ? "col" : "row";
      if (axis === "col" && colIdx != null) {
        if (item.minSize != null) colMin[colIdx] = toPx(item.minSize);
        if (item.maxSize != null) colMax[colIdx] = item.maxSize === "none" ? Infinity : toPx(item.maxSize);
      }
      if (axis === "row" && rowIdx != null) {
        if (item.minSize != null) rowMin[rowIdx] = toPx(item.minSize);
        if (item.maxSize != null) rowMax[rowIdx] = item.maxSize === "none" ? Infinity : toPx(item.maxSize);
      }
    });
    cells.forEach((c) => {
      c.onResize = (collapsed) => {
        var _a;
        const dir2 = c.config.collapseDirection || "horizontal";
        const targetSize = collapsed ? (_a = c.config.collapsedSize) != null ? _a : c.config.collapseMode === "hide" ? "0px" : "48px" : c.originalSize;
        if (dir2 === "horizontal") {
          const colIdx = parseColIndex(c.config.col);
          if (colIdx != null) {
            colSizes[colIdx] = targetSize;
            applyTracks();
          }
        } else {
          const rowIdx = parseRowIndex(c.config.row);
          if (rowIdx != null) {
            rowSizes[rowIdx] = targetSize;
            applyTracks();
          }
        }
      };
      const dir = c.config.collapseDirection || "horizontal";
      if (dir === "horizontal") {
        const colIdx = parseColIndex(c.config.col);
        c.originalSize = colIdx != null ? colSizes[colIdx] : "1fr";
      } else {
        const rowIdx = parseRowIndex(c.config.row);
        c.originalSize = rowIdx != null ? rowSizes[rowIdx] : "1fr";
      }
      if (c.config.defaultCollapsed) {
        c.collapsed = true;
        updateCellAppearance(c);
        c.onResize(true);
      }
    });
    if (resizable) {
      installResizeHandles(el, {
        rows: () => rowSizes,
        cols: () => colSizes,
        setRows: (next) => {
          rowSizes = next;
          applyTracks();
        },
        setCols: (next) => {
          colSizes = next;
          applyTracks();
        },
        colMin,
        colMax,
        rowMin,
        rowMax
      });
    }
    el.setRows = (next) => {
      rowSizes = next.map(normalizeSize);
      applyTracks();
    };
    el.setCols = (next) => {
      colSizes = next.map(normalizeSize);
      applyTracks();
    };
    el.getRows = () => [...rowSizes];
    el.getCols = () => [...colSizes];
    el.collapse = (idx, val = true) => {
      const c = cells[idx];
      if (!c || !c.config.collapsible) return;
      c.collapsed = val;
      updateCellAppearance(c);
      c.onResize(val);
    };
    el.toggle = (idx) => el.collapse(idx, !cells[idx].collapsed);
    return el;
  }
  function normalizeSize(s) {
    if (typeof s === "number") return s + "px";
    return String(s);
  }
  function toPx(s) {
    if (typeof s === "number") return s;
    const m = String(s).match(/^(-?\d+(?:\.\d+)?)\s*px$/i);
    if (m) return parseFloat(m[1]);
    const n = parseFloat(s);
    return isNaN(n) ? 0 : n;
  }
  function parseRowIndex(row) {
    if (row == null) return null;
    const str = String(row);
    const start = parseInt(str.split("/")[0].trim(), 10);
    return isNaN(start) ? null : start - 1;
  }
  function parseColIndex(col) {
    return parseRowIndex(col);
  }
  function createCell(item, idx, ctx) {
    const wrapper = document.createElement("div");
    wrapper.className = cn(
      "ui-cell relative overflow-hidden flex flex-col min-w-0 min-h-0",
      item.className
    );
    if (item.row != null) wrapper.style.gridRow = String(item.row);
    if (item.col != null) wrapper.style.gridColumn = String(item.col);
    applyInlineStyle(wrapper, item.style);
    const inner = document.createElement("div");
    inner.className = "ui-cell-inner flex-1 min-h-0 min-w-0 overflow-auto ui-scroll";
    appendContent(inner, item.content);
    wrapper.appendChild(inner);
    const stub = document.createElement("button");
    stub.type = "button";
    stub.className = "ui-cell-stub hidden absolute inset-0 z-10 flex flex-col items-center justify-start gap-2 bg-muted/40 hover:bg-muted/70 transition-colors p-2 text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring";
    stub.title = item.title || "";
    stub.innerHTML = `
        ${item.icon ? icon(item.icon, 18) : ""}
        ${item.title ? `<div class="text-[10px] uppercase tracking-wider font-semibold writing-mode-vertical">${escapeHtml(item.title)}</div>` : ""}
    `;
    wrapper.appendChild(stub);
    let toggle = null;
    if (item.collapsible) {
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "ui-cell-toggle absolute top-1 right-1 z-20 inline-flex items-center justify-center h-6 w-6 rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring";
      toggle.title = "Collapse";
      toggle.innerHTML = icon("close_fullscreen", 14);
      wrapper.appendChild(toggle);
    }
    const cell = {
      config: { collapseMode: "icons-only", collapseDirection: "horizontal", ...item },
      wrapper,
      inner,
      stub,
      toggle,
      collapsed: false,
      originalSize: null,
      onResize: null
    };
    if (toggle) toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      cell.collapsed = !cell.collapsed;
      updateCellAppearance(cell);
      if (cell.onResize) cell.onResize(cell.collapsed);
    });
    stub.addEventListener("click", () => {
      cell.collapsed = false;
      updateCellAppearance(cell);
      if (cell.onResize) cell.onResize(false);
    });
    return cell;
  }
  function updateCellAppearance(cell) {
    const { collapsed, inner, stub, toggle, config } = cell;
    const iconsOnly = config.collapseMode === "icons-only";
    if (collapsed) {
      inner.classList.add("hidden");
      if (toggle) {
        toggle.innerHTML = icon("open_in_full", 14);
        toggle.title = "Expand";
        toggle.classList.toggle("hidden", config.collapseMode === "hide");
      }
      stub.classList.toggle("hidden", !iconsOnly);
    } else {
      inner.classList.remove("hidden");
      stub.classList.add("hidden");
      if (toggle) {
        toggle.innerHTML = icon("close_fullscreen", 14);
        toggle.title = "Collapse";
        toggle.classList.remove("hidden");
      }
    }
  }
  function applyInlineStyle(el, style) {
    if (!style) return;
    if (typeof style === "string") {
      el.style.cssText = (el.style.cssText ? el.style.cssText + ";" : "") + style;
    } else {
      Object.entries(style).forEach(([k, v]) => {
        if (k.includes("-")) el.style.setProperty(k, v);
        else el.style[k] = v;
      });
    }
  }
  function installResizeHandles(host, ctrl) {
    function rebuild() {
      host.querySelectorAll(".ui-rl-handle").forEach((h) => h.remove());
      const cols = ctrl.cols();
      const rows = ctrl.rows();
      for (let i = 0; i < cols.length - 1; i++) {
        host.appendChild(makeHandle("col", i));
      }
      for (let i = 0; i < rows.length - 1; i++) {
        host.appendChild(makeHandle("row", i));
      }
    }
    function makeHandle(axis, idx) {
      const h = document.createElement("div");
      h.className = cn(
        "ui-rl-handle absolute z-30 bg-transparent hover:bg-primary/30 transition-colors",
        axis === "col" ? "cursor-col-resize w-1 top-0 bottom-0" : "cursor-row-resize h-1 left-0 right-0"
      );
      h.dataset.axis = axis;
      h.dataset.idx = String(idx);
      positionHandle(h);
      h.addEventListener("mousedown", (e) => startDrag(e, axis, idx));
      return h;
    }
    function positionHandle(h) {
      requestAnimationFrame(() => {
        const axis = h.dataset.axis;
        const idx = +h.dataset.idx;
        const cs = window.getComputedStyle(host);
        const tracks = axis === "col" ? cs.gridTemplateColumns.split(" ").map(parseFloat) : cs.gridTemplateRows.split(" ").map(parseFloat);
        if (!tracks.length || tracks.some(isNaN)) return;
        let offset = 0;
        for (let i = 0; i <= idx; i++) offset += tracks[i];
        if (axis === "col") {
          h.style.left = offset - 2 + "px";
        } else {
          h.style.top = offset - 2 + "px";
        }
      });
    }
    function startDrag(e, axis, idx) {
      e.preventDefault();
      const startX = e.clientX;
      const startY = e.clientY;
      const cs = window.getComputedStyle(host);
      const startTracks = axis === "col" ? cs.gridTemplateColumns.split(" ").map(parseFloat) : cs.gridTemplateRows.split(" ").map(parseFloat);
      const sizes = axis === "col" ? [...ctrl.cols()] : [...ctrl.rows()];
      const minArr = axis === "col" ? ctrl.colMin || [] : ctrl.rowMin || [];
      const maxArr = axis === "col" ? ctrl.colMax || [] : ctrl.rowMax || [];
      const minSize = minArr[idx] != null ? minArr[idx] : 20;
      const maxSize = maxArr[idx] != null ? maxArr[idx] : Infinity;
      document.body.style.cursor = axis === "col" ? "col-resize" : "row-resize";
      document.body.style.userSelect = "none";
      function onMove(ev) {
        const delta = axis === "col" ? ev.clientX - startX : ev.clientY - startY;
        const raw = startTracks[idx] + delta;
        const newStartSize = Math.min(maxSize, Math.max(minSize, raw));
        sizes[idx] = newStartSize + "px";
        if (axis === "col") ctrl.setCols(sizes);
        else ctrl.setRows(sizes);
        host.querySelectorAll(".ui-rl-handle").forEach(positionHandle);
      }
      function onUp() {
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      }
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    }
    rebuild();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => {
        host.querySelectorAll(".ui-rl-handle").forEach(positionHandle);
      });
      ro.observe(host);
    }
    host._rebuildHandles = rebuild;
  }

  // src/components/sidebar.js
  function sidebar({
    items = [],
    brand,
    footer = [],
    expandable = false,
    expanded: initialExpanded = false,
    railWidth = 68,
    expandedWidth = 240,
    router = false,
    value,
    onChange,
    style = "pill",
    className = ""
  } = {}) {
    var _a, _b;
    const el = document.createElement("aside");
    el.className = cn(
      "ui-sidebar relative z-30 flex shrink-0 flex-col items-stretch transition-[width] duration-200",
      style === "pill" ? "m-3 rounded-3xl bg-card/95 border shadow-lg backdrop-blur p-2 gap-1.5" : "h-full bg-card border-r p-3 gap-1.5",
      className
    );
    let expanded = expandable && initialExpanded;
    let activeKey = (_b = value != null ? value : router ? location.hash.slice(1) : null) != null ? _b : (_a = items.find((i) => !i.divider)) == null ? void 0 : _a.key;
    function widthPx() {
      return (expanded ? expandedWidth : railWidth) + "px";
    }
    el.style.width = widthPx();
    if (brand != null) {
      const brandEl = document.createElement("div");
      brandEl.className = "ui-sb-brand mb-2 mx-auto";
      renderBrand(brandEl, brand);
      el.appendChild(brandEl);
    }
    let toggleBtn = null;
    if (expandable) {
      toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.title = expanded ? "Collapse" : "Expand";
      toggleBtn.className = cn(
        "ui-sb-toggle inline-flex items-center justify-center rounded-xl h-9 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors mx-auto",
        expanded ? "w-full justify-start px-3 gap-2" : "w-10"
      );
      toggleBtn.innerHTML = icon(expanded ? "menu_open" : "menu", 18) + (expanded ? `<span class="text-sm font-medium">Menu</span>` : "");
      toggleBtn.addEventListener("click", () => setExpanded(!expanded));
      el.appendChild(toggleBtn);
    }
    const navEl = document.createElement("nav");
    navEl.className = "ui-sb-nav flex-1 flex flex-col gap-1 mt-1 overflow-y-auto ui-scroll";
    el.appendChild(navEl);
    const footerEl = document.createElement("div");
    footerEl.className = "ui-sb-footer flex flex-col gap-1 mt-auto pt-2";
    el.appendChild(footerEl);
    function renderItem(it, container2) {
      if (it.divider) {
        const sep = document.createElement("div");
        sep.className = "my-1 h-px bg-border mx-2";
        container2.appendChild(sep);
        return;
      }
      if (it.header) {
        const h = document.createElement("div");
        h.className = cn(
          "px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground/70",
          expanded ? "opacity-100" : "opacity-0 h-0 overflow-hidden"
        );
        h.textContent = it.header;
        container2.appendChild(h);
        return;
      }
      const node = document.createElement(it.href ? "a" : "button");
      if (it.href) node.href = it.href;
      else node.type = "button";
      node.dataset.key = it.key;
      const isActive = it.key === activeKey;
      node.className = cn(
        "ui-sb-item group relative flex items-center rounded-xl text-sm font-medium transition-colors",
        "text-muted-foreground hover:bg-accent hover:text-foreground",
        isActive && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground shadow-sm",
        expanded ? "h-10 px-3 gap-3 w-full justify-start" : "h-11 w-11 justify-center mx-auto"
      );
      node.title = expanded ? "" : it.label || "";
      node.innerHTML = `
            ${it.icon ? icon(it.icon, 20) : ""}
            ${expanded ? `<span class="flex-1 text-left">${escapeHtml(it.label || "")}</span>` : ""}
            ${expanded && it.badge != null ? `<span class="ml-auto inline-flex items-center rounded-full bg-secondary px-1.5 py-0.5 text-xs font-semibold text-secondary-foreground">${escapeHtml(it.badge)}</span>` : ""}
            ${!expanded ? `<span class="ui-sb-tooltip absolute left-full ml-3 whitespace-nowrap rounded-md bg-foreground text-background text-xs px-2 py-1 opacity-0 pointer-events-none transition-opacity group-hover:opacity-100 z-50">${escapeHtml(it.label || "")}${it.badge != null ? ` (${escapeHtml(it.badge)})` : ""}</span>` : ""}
        `;
      node.addEventListener("click", (e) => {
        if (!it.href) e.preventDefault();
        activate(
          it.key,
          it,
          /*fromUserClick*/
          true
        );
        if (it.onClick) it.onClick(it.key, it);
      });
      container2.appendChild(node);
    }
    function rerenderNav() {
      navEl.innerHTML = "";
      items.forEach((it) => renderItem(it, navEl));
      footerEl.innerHTML = "";
      footer.forEach((it) => renderItem(it, footerEl));
      if (toggleBtn) {
        toggleBtn.title = expanded ? "Collapse" : "Expand";
        toggleBtn.className = cn(
          "ui-sb-toggle inline-flex items-center justify-center rounded-xl h-9 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors mx-auto",
          expanded ? "w-full justify-start px-3 gap-2" : "w-10"
        );
        toggleBtn.innerHTML = icon(expanded ? "menu_open" : "menu", 18) + (expanded ? `<span class="text-sm font-medium">Menu</span>` : "");
      }
    }
    function activate(key, item, fromUserClick) {
      if (key === activeKey) return;
      activeKey = key;
      el.querySelectorAll(".ui-sb-item").forEach((n) => {
        const itemKey = n.dataset.key;
        const itemDef = [...items, ...footer].find((i) => i.key === itemKey);
        const active = itemKey === activeKey;
        n.classList.toggle("bg-primary", active);
        n.classList.toggle("text-primary-foreground", active);
        n.classList.toggle("hover:bg-primary", active);
        n.classList.toggle("hover:text-primary-foreground", active);
        n.classList.toggle("shadow-sm", active);
        n.classList.toggle("text-muted-foreground", !active);
        n.classList.toggle("hover:bg-accent", !active);
        n.classList.toggle("hover:text-foreground", !active);
      });
      if (router && fromUserClick && item && !item.href) {
        location.hash = key;
      }
      if (onChange) onChange(key, item || items.find((i) => i.key === key) || footer.find((i) => i.key === key));
    }
    function setExpanded(v) {
      expanded = !!v;
      el.style.width = widthPx();
      rerenderNav();
    }
    rerenderNav();
    if (router) {
      const onHash = () => {
        const key = location.hash.slice(1);
        if (key && key !== activeKey) activate(key, items.find((i) => i.key === key));
      };
      window.addEventListener("hashchange", onHash);
      const obs = new MutationObserver(() => {
        if (!document.body.contains(el)) {
          window.removeEventListener("hashchange", onHash);
          obs.disconnect();
        }
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
    el.activate = (key) => activate(key, items.find((i) => i.key === key) || footer.find((i) => i.key === key));
    el.getActive = () => activeKey;
    el.setExpanded = setExpanded;
    el.isExpanded = () => expanded;
    el.setItems = (next) => {
      items = next;
      rerenderNav();
    };
    el.setFooter = (next) => {
      footer = next;
      rerenderNav();
    };
    return el;
  }
  function renderBrand(host, brand) {
    if (brand instanceof HTMLElement) {
      host.appendChild(brand);
      return;
    }
    if (typeof brand === "string") {
      host.innerHTML = brand;
      return;
    }
    if (typeof brand === "object") {
      host.className += " grid h-11 w-11 place-items-center rounded-xl bg-primary text-primary-foreground shadow-md";
      host.title = brand.label || "";
      host.innerHTML = brand.icon ? icon(brand.icon, 20) : escapeHtml(brand.label || "");
    }
  }

  // src/components/appBar.js
  function appBar({
    title,
    subtitle,
    left,
    tabs: tabs2 = [],
    activeTab,
    onTabChange,
    search = true,
    searchPlaceholder = "Search\u2026",
    onSearch,
    actions = [],
    right,
    router = false,
    className = ""
  } = {}) {
    var _a;
    const el = document.createElement("header");
    el.className = cn(
      "ui-appbar relative flex h-16 shrink-0 items-center gap-4 px-5",
      className
    );
    let activeKey = activeTab != null ? activeTab : router ? location.hash.slice(1) : (_a = tabs2[0]) == null ? void 0 : _a.key;
    const leftSlot = document.createElement("div");
    leftSlot.className = "ui-appbar-left flex items-center gap-3 min-w-0";
    if (left != null) {
      appendContent(leftSlot, left);
    } else if (title || subtitle) {
      leftSlot.innerHTML = `
            <div class="min-w-0">
                ${title ? `<h1 class="text-xl font-extrabold tracking-tight truncate">${escapeHtml(title)}</h1>` : ""}
                ${subtitle ? `<p class="truncate text-xs text-muted-foreground">${escapeHtml(subtitle)}</p>` : ""}
            </div>
        `;
    }
    el.appendChild(leftSlot);
    let tabsEl = null;
    if (tabs2.length) {
      tabsEl = document.createElement("nav");
      tabsEl.className = "ui-appbar-tabs absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-1 p-1 rounded-full border bg-muted/40";
      renderTabs();
      el.appendChild(tabsEl);
    }
    const rightSlot = document.createElement("div");
    rightSlot.className = "ml-auto flex items-center gap-2";
    if (search) {
      const searchWrap = document.createElement("div");
      searchWrap.className = "relative hidden sm:flex";
      searchWrap.innerHTML = `
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">${icon("search", 16)}</span>
            <input type="text" placeholder="${escapeHtml(searchPlaceholder)}"
                class="ui-appbar-search h-9 w-40 pl-9 pr-3 rounded-full border border-input bg-transparent text-sm transition-[width,background] focus:w-60 focus:bg-card focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground" />
        `;
      const input2 = searchWrap.querySelector("input");
      let t;
      input2.addEventListener("input", (e) => {
        clearTimeout(t);
        t = setTimeout(() => {
          if (onSearch) onSearch(input2.value);
        }, 200);
      });
      rightSlot.appendChild(searchWrap);
    }
    actions.forEach((a) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.title = a.label || "";
      btn.className = "ui-appbar-action relative inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground transition-colors";
      btn.innerHTML = a.icon ? icon(a.icon, 18) : escapeHtml(a.label || "");
      if (a.badge != null) {
        btn.innerHTML += `<span class="absolute top-1 right-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold px-1">${escapeHtml(a.badge)}</span>`;
      }
      if (a.onClick) btn.addEventListener("click", a.onClick);
      rightSlot.appendChild(btn);
    });
    if (right != null) appendContent(rightSlot, right);
    el.appendChild(rightSlot);
    function renderTabs() {
      if (!tabsEl) return;
      tabsEl.innerHTML = tabs2.map((t) => {
        const active = t.key === activeKey;
        const cls = cn(
          "ui-appbar-tab inline-flex items-center gap-1.5 rounded-full px-4 py-1 text-sm font-medium transition-colors",
          active ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
        );
        const href = t.href ? `href="${escapeHtml(t.href)}"` : "";
        const tag = t.href ? "a" : "button";
        return `<${tag} ${href} type="button" class="${cls}" data-key="${escapeHtml(t.key)}">
                ${escapeHtml(t.label)}
                ${t.badge != null ? `<span class="inline-flex items-center rounded-full bg-secondary px-1.5 text-[10px] font-semibold text-secondary-foreground">${escapeHtml(t.badge)}</span>` : ""}
            </${tag}>`;
      }).join("");
      tabsEl.querySelectorAll("[data-key]").forEach((node) => {
        node.addEventListener("click", (e) => {
          if (!node.href) e.preventDefault();
          const key = node.dataset.key;
          setActiveTab(
            key,
            /*fromClick*/
            true
          );
        });
      });
    }
    function setActiveTab(key, fromClick) {
      if (key === activeKey) return;
      activeKey = key;
      renderTabs();
      if (router && fromClick) location.hash = key;
      if (onTabChange) onTabChange(key);
    }
    if (router) {
      const onHash = () => {
        const k = location.hash.slice(1);
        if (k && k !== activeKey) setActiveTab(k, false);
      };
      window.addEventListener("hashchange", onHash);
      const obs = new MutationObserver(() => {
        if (!document.body.contains(el)) {
          window.removeEventListener("hashchange", onHash);
          obs.disconnect();
        }
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
    el.setTitle = (t, st) => {
      if (left == null) {
        leftSlot.innerHTML = `<div class="min-w-0">
                ${t ? `<h1 class="text-xl font-extrabold tracking-tight truncate">${escapeHtml(t)}</h1>` : ""}
                ${st ? `<p class="truncate text-xs text-muted-foreground">${escapeHtml(st)}</p>` : ""}
            </div>`;
      }
    };
    el.setActiveTab = (k) => setActiveTab(k);
    el.getActiveTab = () => activeKey;
    el.setTabs = (next) => {
      tabs2 = next;
      renderTabs();
    };
    return el;
  }

  // src/components/loading.js
  var overlay = null;
  var loading = {
    /**
     * Full-screen overlay with spinner + optional message.
     *
     * @param {Object} opts
     * @param {string} opts.message - text shown under the spinner
     * @param {'ring'|'dots'|'bars'|'vip'|'infinity'} opts.variant
     * @param {'sm'|'md'|'lg'|number} opts.size
     * @param {string} opts.text - for 'vip' variant
     * @param {[string,string][]} opts.gradients - for 'vip'
     * @param {string} opts.from - for 'infinity' gradient start (default 'pink')
     * @param {string} opts.to   - for 'infinity' gradient end (default 'blue')
     * @param {string} opts.color - for 'infinity' solid color (overrides from/to)
     */
    show({ message = "", variant: variant2 = "ring", size = "lg", text, gradients, from, to, color } = {}) {
      if (overlay) return;
      overlay = document.createElement("div");
      overlay.className = "fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4 bg-background/80 backdrop-blur-sm ui-anim-fade-in";
      overlay.appendChild(spinner({ variant: variant2, size, className: "text-primary", text, gradients, from, to, color }));
      if (message) {
        const t = document.createElement("div");
        t.className = "text-xs uppercase tracking-widest font-semibold text-muted-foreground";
        t.textContent = message;
        overlay.appendChild(t);
      }
      document.body.appendChild(overlay);
    },
    hide() {
      if (!overlay) return;
      const old = overlay;
      overlay = null;
      old.classList.add("ui-anim-fade-out");
      setTimeout(() => old.remove(), 160);
    },
    inline({ message = "", size = "md", variant: variant2 = "ring", text, gradients, from, to, color } = {}) {
      const el = document.createElement("div");
      el.className = "inline-flex flex-col items-center gap-3 p-6";
      el.appendChild(spinner({ variant: variant2, size, className: "text-primary", text, gradients, from, to, color }));
      if (message) {
        const t = document.createElement("div");
        t.className = "text-xs uppercase tracking-widest font-semibold text-muted-foreground";
        t.textContent = message;
        el.appendChild(t);
      }
      return el;
    }
  };

  // src/components/chatbot.js
  function chatbot(opts = {}) {
    const o = Object.assign({
      title: "Chatbot",
      subtitle: "Online",
      botName: "Bot",
      botAvatar: "",
      placeholder: "Type your message\u2026",
      greeting: "",
      messages: [],
      quickReplies: [],
      position: "bottom-right",
      open: false,
      fullscreen: false,
      allowFullscreen: true,
      showClear: true,
      timestamps: true,
      markdown: true,
      launcherIcon: "chat_bubble",
      launcherSize: 56,
      windowWidth: "380px",
      windowHeight: "min(70vh, 600px)",
      sendIcon: "send",
      className: ""
    }, opts);
    const state = {
      open: !!o.open,
      fullscreen: !!o.fullscreen,
      messages: [...o.messages],
      sending: false,
      quickReplies: [...o.quickReplies]
    };
    const wrap = document.createElement("div");
    wrap.className = cn("ui-chatbot fixed z-[150] flex flex-col items-end gap-3", positionClass(o.position), o.className);
    const launcher = document.createElement("button");
    launcher.type = "button";
    launcher.className = o.launcherClass ? cn("ui-cb-launcher", o.launcherClass) : "ui-cb-launcher rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center transition-transform hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-ring/40";
    launcher.style.width = o.launcherSize + "px";
    launcher.style.height = o.launcherSize + "px";
    applyStyle(launcher, o.launcherStyle);
    launcher.title = "Open chat";
    launcher.innerHTML = icon(o.launcherIcon, Math.round(o.launcherSize * 0.43));
    launcher.addEventListener("click", () => setOpen(!state.open));
    const win = document.createElement("div");
    win.className = o.windowClass ? cn("ui-cb-window hidden flex-col overflow-hidden", o.windowClass) : "ui-cb-window hidden flex-col bg-card text-card-foreground border rounded-2xl shadow-2xl overflow-hidden ui-anim-pop-in";
    applyStyle(win, o.windowStyle);
    applyWindowSize();
    win.appendChild(buildHeader());
    const body = document.createElement("div");
    body.className = cn("ui-cb-body flex-1 min-h-0 overflow-y-auto ui-scroll px-4 py-3 space-y-3 bg-muted/30", o.bodyClass);
    win.appendChild(body);
    const quickRow = document.createElement("div");
    quickRow.className = "ui-cb-quick flex flex-wrap gap-1.5 px-3 pt-2 border-t";
    win.appendChild(quickRow);
    win.appendChild(buildFooter());
    wrap.appendChild(win);
    wrap.appendChild(launcher);
    initHistory();
    renderQuickReplies();
    function buildHeader() {
      const h = document.createElement("div");
      h.className = cn("ui-cb-header flex items-center gap-3 px-4 py-3 border-b bg-card", o.headerClass);
      h.innerHTML = `
            <div class="ui-cb-avatar shrink-0">${avatarHtml(o.botAvatar, o.botName)}</div>
            <div class="flex-1 min-w-0">
                <div class="text-sm font-semibold truncate">${escapeHtml(o.title)}</div>
                <div class="text-xs text-muted-foreground flex items-center gap-1.5">
                    <span class="inline-block h-1.5 w-1.5 rounded-full bg-[hsl(var(--success))]"></span>
                    <span>${escapeHtml(o.subtitle)}</span>
                </div>
            </div>
            <div class="flex items-center gap-0.5">
                ${o.showClear ? `<button data-act="clear" type="button" title="Clear conversation"
                    class="h-8 w-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">${icon("delete_outline", 18)}</button>` : ""}
                ${o.allowFullscreen ? `<button data-act="fullscreen" type="button" title="Toggle fullscreen"
                    class="h-8 w-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">${icon("open_in_full", 18)}</button>` : ""}
                <button data-act="close" type="button" title="Close"
                    class="h-8 w-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">${icon("close", 18)}</button>
            </div>
        `;
      h.querySelector('[data-act="close"]').addEventListener("click", () => setOpen(false));
      const clearBtn = h.querySelector('[data-act="clear"]');
      if (clearBtn) clearBtn.addEventListener("click", clearConversation);
      const fsBtn = h.querySelector('[data-act="fullscreen"]');
      if (fsBtn) fsBtn.addEventListener("click", () => setFullscreen(!state.fullscreen));
      return h;
    }
    function buildFooter() {
      const f = document.createElement("div");
      f.className = cn("ui-cb-footer relative flex items-end gap-2 p-3 border-t bg-card", o.footerClass);
      const sendCls = o.sendClass || "ui-cb-send absolute right-5 bottom-5 inline-flex items-center justify-center h-7 w-7 rounded-full text-[hsl(var(--info))] hover:bg-[hsl(var(--info)/0.1)] transition-colors disabled:opacity-30 disabled:cursor-not-allowed";
      f.innerHTML = `
            <textarea class="ui-cb-input flex-1 min-h-[40px] max-h-[120px] resize-none rounded-md border border-input bg-transparent pl-3 pr-10 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                rows="1" placeholder="${escapeHtml(o.placeholder)}"></textarea>
            <button type="button" data-act="send" title="Send" class="${sendCls}">
                ${icon(o.sendIcon, 18)}
            </button>
        `;
      const ta = f.querySelector(".ui-cb-input");
      const send = f.querySelector('[data-act="send"]');
      const autoresize = () => {
        ta.style.height = "auto";
        ta.style.height = Math.min(ta.scrollHeight, 120) + "px";
      };
      ta.addEventListener("input", autoresize);
      ta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          sendUserMessage();
        }
      });
      send.addEventListener("click", sendUserMessage);
      return f;
    }
    function avatarHtml(avatar, name) {
      if (avatar && /^(https?:|data:|\/)/.test(avatar)) {
        return `<img src="${escapeHtml(avatar)}" class="h-9 w-9 rounded-full object-cover bg-muted" alt="">`;
      }
      const initials = (avatar || name || "?").slice(0, 2).toUpperCase();
      const hue = [...initials].reduce((a, c) => a + c.charCodeAt(0), 0) * 37 % 360;
      return `<div class="h-9 w-9 rounded-full flex items-center justify-center text-xs font-semibold text-white"
                    style="background: hsl(${hue} 60% 50%);">${escapeHtml(initials)}</div>`;
    }
    function setOpen(v) {
      state.open = !!v;
      win.classList.toggle("hidden", !state.open);
      win.classList.toggle("flex", state.open);
      launcher.classList.toggle("hidden", state.open);
      if (state.open) {
        scrollToBottom();
        setTimeout(() => {
          var _a;
          return (_a = win.querySelector(".ui-cb-input")) == null ? void 0 : _a.focus();
        }, 100);
        if (o.onOpen) o.onOpen();
      } else if (o.onClose) o.onClose();
    }
    function setFullscreen(v) {
      state.fullscreen = !!v;
      applyWindowSize();
      const fsBtn = win.querySelector('[data-act="fullscreen"]');
      if (fsBtn) fsBtn.innerHTML = icon(state.fullscreen ? "close_fullscreen" : "open_in_full", 18);
      launcher.classList.toggle("hidden", state.open);
    }
    function applyWindowSize() {
      if (state.fullscreen) {
        win.style.position = "fixed";
        win.style.inset = "0";
        win.style.width = "100vw";
        win.style.height = "100vh";
        win.style.borderRadius = "0";
        win.style.maxHeight = "none";
      } else {
        win.style.position = "";
        win.style.inset = "";
        win.style.width = typeof o.windowWidth === "number" ? o.windowWidth + "px" : o.windowWidth;
        win.style.height = typeof o.windowHeight === "number" ? o.windowHeight + "px" : o.windowHeight;
        win.style.maxHeight = "80vh";
        win.style.borderRadius = "";
      }
    }
    async function initHistory() {
      if (typeof o.onLoad === "function") {
        try {
          const loaded = await o.onLoad();
          if (Array.isArray(loaded) && loaded.length) {
            state.messages = loaded;
          }
        } catch (e) {
          console.warn("chatbot.onLoad failed", e);
        }
      }
      if (!state.messages.length && o.greeting) {
        state.messages.push({ role: "bot", text: o.greeting, time: Date.now() });
      }
      rerenderMessages();
    }
    function rerenderMessages() {
      body.innerHTML = "";
      state.messages.forEach((m) => body.appendChild(buildMessage(m)));
      scrollToBottom();
    }
    function buildMessage(m) {
      const row = document.createElement("div");
      const isUser = m.role === "user";
      row.className = cn("flex items-end gap-2", isUser ? "justify-end" : "justify-start");
      const avatar = isUser ? "" : `<div class="shrink-0 self-start">${avatarHtml(o.botAvatar, o.botName)}</div>`;
      const bubble = document.createElement("div");
      if (isUser) {
        bubble.className = cn(
          "ui-cb-bubble max-w-[75%] rounded-2xl px-3 py-2 text-sm break-words rounded-br-sm",
          o.userBubbleClass || "bg-primary text-primary-foreground"
        );
        applyStyle(bubble, o.userBubbleStyle);
        if (o.userBg) bubble.style.background = o.userBg;
        if (o.userColor) bubble.style.color = o.userColor;
      } else {
        bubble.className = cn(
          "ui-cb-bubble max-w-[75%] rounded-2xl px-3 py-2 text-sm break-words rounded-bl-sm",
          o.botBubbleClass || "bg-card border"
        );
        applyStyle(bubble, o.botBubbleStyle);
        if (o.botBg) bubble.style.background = o.botBg;
        if (o.botColor) bubble.style.color = o.botColor;
      }
      const content = document.createElement("div");
      content.className = "ui-cb-content prose-sm whitespace-pre-wrap break-words";
      content.innerHTML = renderText(m.text, m.role);
      bubble.appendChild(content);
      if (o.timestamps && m.time) {
        const t = document.createElement("div");
        t.className = "text-[10px] mt-1 opacity-70";
        t.textContent = formatTime(m.time);
        bubble.appendChild(t);
      }
      if (isUser) {
        row.innerHTML = "";
        row.appendChild(bubble);
      } else {
        row.innerHTML = avatar;
        row.appendChild(bubble);
      }
      return row;
    }
    function renderText(text, role) {
      if (text == null) return "";
      if (!o.markdown || role === "user") return escapeHtml(text);
      if (typeof window !== "undefined" && typeof window.marked !== "undefined") {
        try {
          if (typeof window.marked.parse === "function") return window.marked.parse(text);
          if (typeof window.marked === "function") return window.marked(text);
        } catch (e) {
        }
      }
      return tinyMarkdown(text);
    }
    let typingRow = null;
    function showTyping() {
      if (typingRow) return;
      typingRow = document.createElement("div");
      typingRow.className = "flex items-end gap-2 justify-start";
      typingRow.innerHTML = `
            <div class="shrink-0 self-start">${avatarHtml(o.botAvatar, o.botName)}</div>
            <div class="bg-card border rounded-2xl rounded-bl-sm px-3 py-2">
                <span class="ui-cb-typing inline-flex items-center gap-1">
                    <span></span><span></span><span></span>
                </span>
            </div>
        `;
      body.appendChild(typingRow);
      scrollToBottom();
    }
    function hideTyping() {
      if (typingRow) {
        typingRow.remove();
        typingRow = null;
      }
    }
    function scrollToBottom() {
      body.scrollTop = body.scrollHeight;
    }
    function renderQuickReplies() {
      quickRow.innerHTML = "";
      if (!state.quickReplies.length) {
        quickRow.classList.add("hidden");
        return;
      }
      quickRow.classList.remove("hidden");
      state.quickReplies.forEach((qr) => {
        var _a;
        const text = typeof qr === "string" ? qr : qr.label;
        const value = typeof qr === "string" ? qr : (_a = qr.value) != null ? _a : qr.label;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "text-xs rounded-full border bg-card px-3 py-1 hover:bg-accent transition-colors";
        btn.textContent = text;
        btn.addEventListener("click", () => sendUserMessage(value));
        quickRow.appendChild(btn);
      });
    }
    async function sendUserMessage(forced) {
      if (state.sending) return;
      const ta = win.querySelector(".ui-cb-input");
      const text = forced != null ? String(forced) : ta.value.trim();
      if (!text) return;
      ta.value = "";
      ta.style.height = "auto";
      addMessage({ role: "user", text, time: Date.now() });
      if (!o.onSend) return;
      state.sending = true;
      const sendBtn = win.querySelector('[data-act="send"]');
      sendBtn.disabled = true;
      ta.disabled = true;
      showTyping();
      let lastBotMsg = null;
      const ctx = {
        addBotMessage: (t) => {
          lastBotMsg = { role: "bot", text: t, time: Date.now() };
          addMessage(lastBotMsg);
        },
        updateLastBotMessage: (t) => {
          if (!lastBotMsg) return;
          lastBotMsg.text = t;
          const last = body.querySelector(".ui-cb-bubble:last-of-type .ui-cb-content");
          if (last) last.innerHTML = renderText(t, "bot");
          scrollToBottom();
        },
        setQuickReplies: (arr) => {
          state.quickReplies = arr || [];
          renderQuickReplies();
        }
      };
      try {
        const result = await o.onSend(text, ctx);
        hideTyping();
        if (result == null) {
        } else if (typeof result === "string") {
          addMessage({ role: "bot", text: result, time: Date.now() });
        } else if (typeof result[Symbol.asyncIterator] === "function") {
          lastBotMsg = { role: "bot", text: "", time: Date.now() };
          addMessage(lastBotMsg);
          for await (const chunk of result) {
            lastBotMsg.text += String(chunk);
            const last = body.querySelector(".ui-cb-bubble:last-of-type .ui-cb-content");
            if (last) last.innerHTML = renderText(lastBotMsg.text, "bot");
            scrollToBottom();
          }
          save();
        } else if (typeof result.getReader === "function") {
          lastBotMsg = { role: "bot", text: "", time: Date.now() };
          addMessage(lastBotMsg);
          const reader = result.getReader();
          const decoder = new TextDecoder();
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            const chunk = typeof value === "string" ? value : decoder.decode(value);
            lastBotMsg.text += chunk;
            const last = body.querySelector(".ui-cb-bubble:last-of-type .ui-cb-content");
            if (last) last.innerHTML = renderText(lastBotMsg.text, "bot");
            scrollToBottom();
          }
          save();
        } else {
          addMessage({ role: "bot", text: String(result), time: Date.now() });
        }
      } catch (e) {
        hideTyping();
        console.error("chatbot.onSend error", e);
        addMessage({ role: "bot", text: "Sorry, an error occurred. Please try again.", time: Date.now() });
      } finally {
        state.sending = false;
        sendBtn.disabled = false;
        ta.disabled = false;
        ta.focus();
      }
    }
    function addMessage(m) {
      state.messages.push(m);
      body.appendChild(buildMessage(m));
      scrollToBottom();
      save();
    }
    function save() {
      if (typeof o.onSave === "function") {
        try {
          o.onSave([...state.messages]);
        } catch (e) {
        }
      }
    }
    function clearConversation() {
      state.messages = [];
      if (o.greeting) state.messages.push({ role: "bot", text: o.greeting, time: Date.now() });
      rerenderMessages();
      save();
      if (o.onClear) o.onClear();
    }
    wrap.open = () => setOpen(true);
    wrap.close = () => setOpen(false);
    wrap.toggle = () => setOpen(!state.open);
    wrap.isOpen = () => state.open;
    wrap.setFullscreen = setFullscreen;
    wrap.sendUserMessage = sendUserMessage;
    wrap.addBotMessage = (text) => addMessage({ role: "bot", text, time: Date.now() });
    wrap.addUserMessage = (text) => addMessage({ role: "user", text, time: Date.now() });
    wrap.setQuickReplies = (arr) => {
      state.quickReplies = arr || [];
      renderQuickReplies();
    };
    wrap.getMessages = () => [...state.messages];
    wrap.setMessages = (msgs) => {
      state.messages = [...msgs || []];
      rerenderMessages();
    };
    wrap.clear = clearConversation;
    return wrap;
  }
  function positionClass(pos) {
    switch (pos) {
      case "bottom-left":
        return "bottom-4 left-4 items-start";
      case "top-right":
        return "top-4 right-4 items-end";
      case "top-left":
        return "top-4 left-4 items-start";
      case "bottom-right":
      default:
        return "bottom-4 right-4 items-end";
    }
  }
  function formatTime(ts) {
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }
  function tinyMarkdown(text) {
    let s = escapeHtml(text);
    s = s.replace(/```([\s\S]*?)```/g, (_, code) => `<pre class="rounded bg-foreground/10 p-2 text-xs my-1 overflow-x-auto"><code>${code}</code></pre>`);
    s = s.replace(/`([^`]+)`/g, '<code class="rounded bg-foreground/10 px-1 py-0.5 text-xs">$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/__([^_]+)__/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
    s = s.replace(/(^|[^_])_([^_\n]+)_/g, "$1<em>$2</em>");
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" class="underline text-[hsl(var(--info))]">$1</a>');
    s = s.replace(/\n/g, "<br>");
    return s;
  }

  // src/components/dock.js
  function dock({
    items = [],
    baseItemSize = 50,
    magnification = 70,
    distance = 200,
    spring = { mass: 0.1, stiffness: 150, damping: 12 },
    gap = 6,
    // ----- Dock container styling -----
    background,
    // CSS color for dock background
    padding,
    // px — inner padding around items (default 8 = p-2)
    containerClass = "",
    containerStyle,
    preset,
    // 'macos' | 'glass' | null — pre-baked container looks
    // ----- Item styling -----
    itemRadius = "9999px",
    // border-radius of each item ('9999px' = full circle)
    itemHoverBg,
    // hover bg for items (default 'rgba(0,0,0,0.05)')
    // ----- Layout / placement -----
    direction = "horizontal",
    position = "inline",
    tooltips = true,
    tooltipSide,
    className = "",
    // ----- Navigation (like UI.sidebar) -----
    value,
    // initial active item key
    router = false,
    // true = sync with location.hash + listen hashchange
    onChange,
    // (key, item) => void  — fires when an item is activated
    activeClass,
    // class for active item; default depends on preset
    activeBg,
    // CSS color for active item background — overrides activeClass styling
    activeColor
    // CSS color for active item text/icon
  } = {}) {
    const isVertical = direction === "vertical";
    const defaultTooltipSide = tooltipSide || (isVertical ? "right" : "top");
    let activeKey = value != null ? value : router ? location.hash.slice(1) : void 0;
    const PRESETS2 = {
      macos: {
        background: "rgba(180,180,180,0.45)",
        containerClass: "rounded-2xl border border-white/30 shadow-2xl backdrop-blur-xl",
        activeBg: "rgba(255,255,255,0.35)",
        itemHoverBg: "rgba(255,255,255,0.18)"
      },
      glass: {
        background: "rgba(255,255,255,0.55)",
        containerClass: "rounded-2xl border bg-card/40 backdrop-blur-md shadow-lg",
        activeBg: "hsl(var(--primary) / 0.15)"
      }
    };
    const presetCfg = preset && PRESETS2[preset] ? PRESETS2[preset] : {};
    if (background === void 0 && presetCfg.background) background = presetCfg.background;
    if (!containerClass && presetCfg.containerClass) containerClass = presetCfg.containerClass;
    if (activeBg === void 0 && presetCfg.activeBg) activeBg = presetCfg.activeBg;
    if (itemHoverBg === void 0 && presetCfg.itemHoverBg) itemHoverBg = presetCfg.itemHoverBg;
    if (!activeClass) {
      activeClass = activeBg ? "" : "ring-2 ring-primary ring-offset-2 ring-offset-background";
    }
    const wrap = document.createElement("div");
    wrap.className = cn("ui-dock-wrap", positionWrapClass(position), className);
    const dockEl = document.createElement("div");
    dockEl.className = cn(
      "ui-dock inline-flex items-end justify-center",
      isVertical ? "flex-col" : "flex-row",
      containerClass || "rounded-2xl border bg-muted/40 backdrop-blur-md shadow-lg"
    );
    dockEl.style.gap = gap + "px";
    dockEl.style.padding = (padding != null ? padding : 8) + "px";
    if (background) dockEl.style.background = background;
    applyStyle(dockEl, containerStyle);
    const states = [];
    items.forEach((it) => {
      if (it.divider) {
        const sep = document.createElement("div");
        sep.className = cn(
          "shrink-0 bg-border/60",
          isVertical ? "h-px w-3/4 my-1" : "w-px self-stretch mx-1"
        );
        dockEl.appendChild(sep);
        states.push({ el: sep, isDivider: true });
        return;
      }
      const item = document.createElement(it.href ? "a" : "button");
      if (it.href) item.href = it.href;
      else item.type = "button";
      const isActive = it.active || it.key != null && it.key === activeKey;
      item.className = cn(
        "ui-dock-item shrink-0 inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors",
        isActive && activeClass,
        it.className
      );
      if (it.key != null) item.dataset.dockKey = it.key;
      item.style.width = baseItemSize + "px";
      item.style.height = baseItemSize + "px";
      item.style.borderRadius = itemRadius;
      item.style.willChange = "width, height";
      if (it.color) item.style.color = it.color;
      if (it.bg) item.style.background = it.bg;
      if (isActive && activeBg && !it.bg) item.style.background = activeBg;
      if (isActive && activeColor && !it.color) item.style.color = activeColor;
      if (itemHoverBg) item.style.setProperty("--ui-dock-hover-bg", itemHoverBg);
      applyStyle(item, it.style);
      const iconHtml = renderIcon(it.icon, Math.round(baseItemSize * 0.5));
      if (iconHtml instanceof HTMLElement) item.appendChild(iconHtml);
      else item.innerHTML = iconHtml;
      item.addEventListener("click", (e) => {
        if (it.key != null) {
          if (!it.href) e.preventDefault();
          activate(
            it.key,
            it,
            /*fromUserClick*/
            true
          );
        }
        if (it.onClick) it.onClick(it.key, it, e);
      });
      if (tooltips && it.label) {
        tooltip(item, { content: it.label, side: defaultTooltipSide });
      }
      item.setAttribute("aria-label", it.label || "");
      dockEl.appendChild(item);
      states.push({
        el: item,
        current: baseItemSize,
        target: baseItemSize,
        velocity: 0,
        isDivider: false,
        key: it.key,
        item: it
      });
    });
    wrap.appendChild(dockEl);
    function activate(key, item, fromUserClick) {
      if (key == null || key === activeKey) return;
      activeKey = key;
      states.forEach((s) => {
        if (s.isDivider || s.key == null) return;
        const active = s.key === activeKey;
        if (activeClass) {
          activeClass.split(" ").filter(Boolean).forEach((cls) => {
            s.el.classList.toggle(cls, active);
          });
        }
        const itemDef = s.item || {};
        if (activeBg && !itemDef.bg) {
          s.el.style.background = active ? activeBg : "";
        }
        if (activeColor && !itemDef.color) {
          s.el.style.color = active ? activeColor : "";
        }
      });
      if (router && fromUserClick && item && !item.href) {
        location.hash = key;
      }
      if (onChange) {
        const it = item || (states.find((s) => s.key === key) || {}).item;
        onChange(key, it);
      }
    }
    if (router) {
      const onHash = () => {
        const key = location.hash.slice(1);
        if (key && key !== activeKey) activate(key, null, false);
      };
      window.addEventListener("hashchange", onHash);
      const obs = new MutationObserver(() => {
        if (!document.body.contains(wrap)) {
          window.removeEventListener("hashchange", onHash);
          obs.disconnect();
        }
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
    let cursorPos = Infinity;
    let centersCached = null;
    function getCenters() {
      if (centersCached) return centersCached;
      centersCached = states.map((s) => {
        if (s.isDivider) return null;
        const r = s.el.getBoundingClientRect();
        return isVertical ? r.top + r.height / 2 : r.left + r.width / 2;
      });
      return centersCached;
    }
    function invalidateCenters() {
      centersCached = null;
    }
    function updateTargets() {
      const centers = getCenters();
      states.forEach((s, i) => {
        if (s.isDivider) return;
        const c = centers[i];
        if (c == null || cursorPos === Infinity) {
          s.target = baseItemSize;
          return;
        }
        const d = cursorPos - c;
        if (d <= -distance || d >= distance) {
          s.target = baseItemSize;
        } else if (d <= 0) {
          const t = (d + distance) / distance;
          s.target = baseItemSize + (magnification - baseItemSize) * t;
        } else {
          const t = d / distance;
          s.target = magnification + (baseItemSize - magnification) * t;
        }
      });
    }
    let rafId = null;
    let lastTime = 0;
    const fixedDt = 1 / 120;
    function tick(now) {
      if (!lastTime) lastTime = now;
      let dt = (now - lastTime) / 1e3;
      lastTime = now;
      if (dt > 0.1) dt = 0.1;
      let stillMoving = false;
      states.forEach((s) => {
        if (s.isDivider) return;
        const diff = s.target - s.current;
        if (Math.abs(diff) < 0.05 && Math.abs(s.velocity) < 0.05) {
          s.current = s.target;
          s.velocity = 0;
        } else {
          stillMoving = true;
          let remaining = dt;
          while (remaining > 0) {
            const step = Math.min(remaining, fixedDt);
            remaining -= step;
            const force = spring.stiffness * (s.target - s.current) - spring.damping * s.velocity;
            const accel = force / spring.mass;
            s.velocity += accel * step;
            s.current += s.velocity * step;
          }
        }
        const w = s.current;
        s.el.style.width = w + "px";
        s.el.style.height = w + "px";
        const iconNode = s.el.querySelector("svg, .material-icons-outlined, img");
        const iconSize = Math.round(w * 0.5);
        if (iconNode) {
          const tag = iconNode.tagName;
          if (tag === "SVG" || tag === "IMG") {
            iconNode.style.width = iconSize + "px";
            iconNode.style.height = iconSize + "px";
          } else {
            iconNode.style.fontSize = iconSize + "px";
          }
        }
      });
      if (stillMoving) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        lastTime = 0;
        invalidateCenters();
      }
    }
    function startAnim() {
      if (rafId) return;
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    }
    function onPointerMove(e) {
      cursorPos = isVertical ? e.clientY : e.clientX;
      invalidateCenters();
      updateTargets();
      startAnim();
    }
    function onPointerLeave() {
      cursorPos = Infinity;
      updateTargets();
      startAnim();
    }
    let resizeTimer;
    function scheduleInvalidate() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(invalidateCenters, 50);
    }
    window.addEventListener("resize", scheduleInvalidate);
    window.addEventListener("scroll", scheduleInvalidate, { passive: true });
    dockEl.addEventListener("pointermove", onPointerMove);
    dockEl.addEventListener("pointerleave", onPointerLeave);
    wrap.activate = (key) => activate(key, null, false);
    wrap.getActive = () => activeKey;
    wrap.setActive = (idx) => {
      const s = states[idx];
      if (s && s.key != null) activate(s.key, s.item, false);
    };
    wrap.dock = dockEl;
    wrap.items = states.map((s) => s.el);
    return wrap;
  }
  function positionWrapClass(pos) {
    switch (pos) {
      case "fixed-bottom":
        return "fixed bottom-4 left-1/2 -translate-x-1/2 z-40";
      case "fixed-top":
        return "fixed top-4 left-1/2 -translate-x-1/2 z-40";
      case "fixed-left":
        return "fixed left-4 top-1/2 -translate-y-1/2 z-40";
      case "fixed-right":
        return "fixed right-4 top-1/2 -translate-y-1/2 z-40";
      case "inline":
      default:
        return "inline-flex";
    }
  }
  function renderIcon(value, size) {
    if (value instanceof HTMLElement) return value;
    if (typeof value !== "string") return "";
    const trimmed = value.trim();
    if (trimmed.startsWith("<svg")) {
      return trimmed.replace(/<svg([^>]*)>/, (m, attrs) => {
        return `<svg${attrs} width="${size}" height="${size}" style="width:${size}px;height:${size}px;">`;
      });
    }
    if (/^(https?:|\/|data:)/.test(trimmed)) {
      return `<img src="${escapeHtml(trimmed)}" alt="" style="width:${size}px;height:${size}px;object-fit:contain;">`;
    }
    return icon(trimmed, size);
  }

  // src/components/workCalendar.js
  var MONTHS2 = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var COLOR_PRESETS = {
    primary: { bg: "hsl(var(--primary) / 0.12)", text: "hsl(var(--primary))", dot: "hsl(var(--primary))" },
    success: { bg: "hsl(var(--success) / 0.15)", text: "hsl(var(--success))", dot: "hsl(var(--success))" },
    warning: { bg: "hsl(var(--warning) / 0.15)", text: "hsl(var(--warning))", dot: "hsl(var(--warning))" },
    destructive: { bg: "hsl(var(--destructive) / 0.12)", text: "hsl(var(--destructive))", dot: "hsl(var(--destructive))" },
    info: { bg: "hsl(var(--info) / 0.12)", text: "hsl(var(--info))", dot: "hsl(var(--info))" },
    muted: { bg: "hsl(var(--muted))", text: "hsl(var(--foreground))", dot: "hsl(var(--muted-foreground))" }
  };
  function workCalendar(opts = {}) {
    const config = Object.assign({
      events: [],
      loadEvents: null,
      // async (monthDate) => events[]
      eventActions: {},
      // per-type default actions
      month: /* @__PURE__ */ new Date(),
      allowAdd: true,
      allowEdit: true,
      weekdayLabels: null,
      firstDayOfWeek: 0,
      height: "auto",
      maxEventsPerDay: 3,
      className: ""
    }, opts);
    const state = {
      viewDate: new Date(config.month),
      events: normalizeEvents(config.events)
    };
    const el = document.createElement("div");
    el.className = cn("ui-cal w-full flex flex-col gap-3 rounded-lg border bg-card text-card-foreground", config.className);
    if (config.height && config.height !== "auto") {
      el.style.height = typeof config.height === "number" ? config.height + "px" : config.height;
    }
    const header = document.createElement("div");
    header.className = "flex items-center justify-between gap-2 px-4 pt-4";
    el.appendChild(header);
    const grid2 = document.createElement("div");
    grid2.className = "ui-cal-grid grid grid-cols-7 gap-px bg-border flex-1 min-h-0 overflow-hidden";
    el.appendChild(grid2);
    function renderHeader() {
      header.innerHTML = "";
      const left = document.createElement("div");
      left.className = "flex items-center gap-1";
      const prevBtn = button({ icon: "chevron_left", size: "icon", variant: "ghost", onClick: () => shiftMonth(-1) });
      const nextBtn = button({ icon: "chevron_right", size: "icon", variant: "ghost", onClick: () => shiftMonth(1) });
      left.appendChild(prevBtn);
      const monthSel = select({
        value: state.viewDate.getMonth(),
        width: 130,
        options: MONTHS2.map((m, i) => ({ value: i, label: m })),
        onChange: (v) => setMonth(v, state.viewDate.getFullYear())
      });
      left.appendChild(monthSel);
      const curYear = state.viewDate.getFullYear();
      const years = [];
      for (let y = curYear - 5; y <= curYear + 5; y++) years.push({ value: y, label: String(y) });
      const yearSel = select({
        value: curYear,
        width: 100,
        options: years,
        onChange: (v) => setMonth(state.viewDate.getMonth(), Number(v))
      });
      left.appendChild(yearSel);
      left.appendChild(nextBtn);
      header.appendChild(left);
      const right = document.createElement("div");
      right.className = "flex items-center gap-2";
      right.appendChild(button({
        label: "Today",
        size: "sm",
        variant: "outline",
        onClick: () => {
          state.viewDate = /* @__PURE__ */ new Date();
          renderAll();
          if (config.onMonthChange) config.onMonthChange(new Date(state.viewDate));
        }
      }));
      header.appendChild(right);
    }
    function renderGrid() {
      grid2.innerHTML = "";
      const weekdays = (config.weekdayLabels || WEEKDAYS_SHORT).slice();
      if (config.firstDayOfWeek > 0) {
        for (let i = 0; i < config.firstDayOfWeek; i++) weekdays.push(weekdays.shift());
      }
      weekdays.forEach((w) => {
        const h = document.createElement("div");
        h.className = "bg-card text-xs uppercase tracking-wider text-muted-foreground font-semibold px-2 py-2 text-center";
        h.textContent = w;
        grid2.appendChild(h);
      });
      const year = state.viewDate.getFullYear();
      const month = state.viewDate.getMonth();
      const firstOfMonth = new Date(year, month, 1);
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const daysPrevMonth = new Date(year, month, 0).getDate();
      let leading = firstOfMonth.getDay() - config.firstDayOfWeek;
      if (leading < 0) leading += 7;
      const cells = [];
      for (let i = leading - 1; i >= 0; i--) {
        const d = new Date(year, month - 1, daysPrevMonth - i);
        cells.push({ date: d, otherMonth: true });
      }
      for (let d = 1; d <= daysInMonth; d++) {
        cells.push({ date: new Date(year, month, d), otherMonth: false });
      }
      const totalNeeded = Math.ceil(cells.length / 7) * 7;
      for (let i = 1; cells.length < totalNeeded; i++) {
        cells.push({ date: new Date(year, month + 1, i), otherMonth: true });
      }
      const today = startOfDay2(/* @__PURE__ */ new Date());
      cells.forEach((c) => {
        const cell = buildDayCell(c.date, c.otherMonth, today);
        grid2.appendChild(cell);
      });
    }
    function buildDayCell(date, otherMonth, today) {
      const isToday = sameDay2(date, today);
      const dayEvents = state.events.filter((ev) => sameDay2(ev.date, date));
      const cell = document.createElement("div");
      cell.className = cn(
        "ui-cal-day flex flex-col gap-1 p-1.5 min-h-[110px] bg-card overflow-hidden relative cursor-pointer hover:bg-accent/30 transition-colors",
        otherMonth && "opacity-50"
      );
      cell.dataset.date = isoDate(date);
      const head = document.createElement("div");
      head.className = "flex items-center justify-between";
      const num = document.createElement("div");
      num.className = cn(
        "inline-flex items-center justify-center text-xs font-semibold",
        isToday && "rounded-full h-5 w-5 bg-primary text-primary-foreground",
        !isToday && "text-foreground"
      );
      num.textContent = date.getDate();
      head.appendChild(num);
      if (dayEvents.length > config.maxEventsPerDay) {
        const more = document.createElement("span");
        more.className = "text-[10px] text-muted-foreground";
        more.textContent = "+" + (dayEvents.length - config.maxEventsPerDay);
        head.appendChild(more);
      }
      cell.appendChild(head);
      const list = document.createElement("div");
      list.className = "flex flex-col gap-0.5 flex-1 min-h-0 overflow-hidden";
      dayEvents.slice(0, config.maxEventsPerDay).forEach((ev) => {
        const chip = buildEventChip(ev);
        list.appendChild(chip);
      });
      cell.appendChild(list);
      cell.addEventListener("click", (e) => {
        if (e.target.closest(".ui-cal-event, input, button, .ui-popover, [data-no-add]")) return;
        if (config.onDayClick) {
          config.onDayClick(date, dayEvents);
          return;
        }
        if (config.allowAdd) startQuickAdd(cell, date, list);
      });
      return cell;
    }
    function buildEventChip(ev) {
      const c = resolveColor(ev.color);
      const chip = document.createElement("div");
      const isDeclined = ev.status === "declined";
      const isAccepted = ev.status === "accepted";
      chip.className = cn(
        "ui-cal-event flex items-center gap-1 px-1.5 py-0.5 rounded-sm text-[11px] font-medium truncate cursor-pointer transition-opacity",
        isDeclined ? "opacity-50 line-through" : "hover:opacity-80"
      );
      chip.style.background = c.bg;
      chip.style.color = c.text;
      chip.title = ev.title + (ev.status && ev.status !== "none" ? " \xB7 " + ev.status : "");
      let leadingHtml;
      if (isAccepted) leadingHtml = icon("check_circle", 11);
      else if (isDeclined) leadingHtml = icon("cancel", 11);
      else if (ev.icon) leadingHtml = icon(ev.icon, 11);
      else leadingHtml = `<span class="inline-block h-1.5 w-1.5 rounded-full shrink-0" style="background:${c.dot};"></span>`;
      chip.innerHTML = `
            ${leadingHtml}
            <span class="truncate">${escapeHtml(ev.title)}</span>
        `;
      chip.addEventListener("click", (e) => {
        e.stopPropagation();
        if (config.onEventClick) {
          config.onEventClick(ev);
          return;
        }
        if (config.allowEdit || resolveActions(ev, config.eventActions).length) openEventPopover(chip, ev);
      });
      return chip;
    }
    let quickAddInput = null;
    function startQuickAdd(cell, date, list) {
      if (quickAddInput) quickAddInput.remove();
      const inp = document.createElement("input");
      inp.type = "text";
      inp.dataset.noAdd = "true";
      inp.placeholder = "+ event";
      inp.className = "ui-cal-quickadd w-full text-[11px] px-1.5 py-0.5 rounded-sm border border-input bg-background focus:outline-none focus:ring-1 focus:ring-ring";
      list.appendChild(inp);
      inp.focus();
      quickAddInput = inp;
      const commit = () => {
        const title = inp.value.trim();
        if (!title) {
          inp.remove();
          quickAddInput = null;
          return;
        }
        const newEv = {
          id: "tmp-" + uid("ev"),
          date: new Date(date),
          title,
          color: "primary"
        };
        state.events.push(newEv);
        renderAll();
        quickAddInput = null;
        Promise.resolve().then(() => config.onEventAdd && config.onEventAdd({ ...newEv, date: isoDate(newEv.date) })).catch((err) => console.error("onEventAdd failed", err));
      };
      const cancel = () => {
        inp.remove();
        quickAddInput = null;
      };
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          commit();
        }
        if (e.key === "Escape") {
          e.preventDefault();
          cancel();
        }
      });
      inp.addEventListener("blur", () => setTimeout(commit, 50));
    }
    function openEventPopover(triggerEl, ev) {
      const customActions = resolveActions(ev, config.eventActions);
      const isReadonly = ev.readonly || !config.allowEdit;
      const content = document.createElement("div");
      content.className = "flex flex-col gap-3 w-full";
      content.dataset.noAdd = "true";
      const head = document.createElement("div");
      head.className = "flex flex-col gap-1.5 pb-2 border-b";
      head.innerHTML = `
            <div class="flex items-start justify-between gap-2">
                <div class="text-sm font-semibold leading-tight flex-1">${escapeHtml(ev.title)}</div>
                ${ev.status && ev.status !== "none" ? statusBadge(ev.status) : ""}
            </div>
            <div class="flex items-center gap-2 text-xs text-muted-foreground">
                <span class="material-icons-outlined" style="font-size:14px;">event</span>
                <span>${formatDateLong(ev.date)}</span>
            </div>
            ${ev.description ? `<div class="text-xs text-muted-foreground pt-1">${escapeHtml(ev.description)}</div>` : ""}
        `;
      content.appendChild(head);
      let titleInput = null, colorSel = null;
      if (!isReadonly) {
        titleInput = input({
          label: "Title",
          value: ev.title,
          placeholder: "Event title"
        });
        content.appendChild(titleInput);
        colorSel = select({
          label: "Color",
          value: typeof ev.color === "string" && COLOR_PRESETS[ev.color] ? ev.color : "primary",
          options: Object.keys(COLOR_PRESETS).map((k) => ({ value: k, label: k.charAt(0).toUpperCase() + k.slice(1) }))
        });
        content.appendChild(colorSel);
      }
      if (customActions.length) {
        const actionsRow = document.createElement("div");
        actionsRow.className = "flex flex-wrap items-center gap-2 pt-2 border-t";
        customActions.forEach((act) => {
          const btn = button({
            label: act.label,
            icon: act.icon,
            size: "sm",
            variant: act.variant || (act.primary ? "default" : "outline"),
            onClick: async () => {
              const ctx = { close: () => pop.close(), refresh: renderAll, event: ev };
              if (act.setStatus) {
                ev.status = act.setStatus;
                renderAll();
              }
              try {
                if (act.onClick) await act.onClick(ev, ctx);
              } catch (e) {
                console.error("action error", e);
              }
              if (config.onAction) await config.onAction(act, ev);
              if (act.closeOnClick !== false) pop.close();
            }
          });
          actionsRow.appendChild(btn);
        });
        content.appendChild(actionsRow);
      }
      if (!isReadonly) {
        const editRow = document.createElement("div");
        editRow.className = "flex items-center justify-between gap-2 pt-2 border-t";
        const delBtn = button({
          label: "Delete",
          icon: "delete",
          size: "sm",
          variant: "destructive",
          onClick: async () => {
            const ok = await confirm({
              title: "Delete this event?",
              description: ev.title,
              confirmLabel: "Delete",
              variant: "destructive"
            });
            if (!ok) return;
            state.events = state.events.filter((e) => e.id !== ev.id);
            renderAll();
            pop.close();
            if (config.onEventDelete) await config.onEventDelete(ev.id);
          }
        });
        const saveBtn = button({
          label: "Save",
          icon: "save",
          size: "sm",
          onClick: async () => {
            const newTitle = titleInput.getValue();
            const newColor = colorSel.getValue();
            if (!newTitle.trim()) return;
            ev.title = newTitle.trim();
            ev.color = newColor;
            renderAll();
            pop.close();
            if (config.onEventUpdate) await config.onEventUpdate({ ...ev, date: isoDate(ev.date) });
          }
        });
        editRow.appendChild(delBtn);
        editRow.appendChild(saveBtn);
        content.appendChild(editRow);
      }
      const pop = popover({
        trigger: triggerEl,
        content,
        side: "bottom",
        align: "start",
        className: "p-3 w-80"
      });
      pop.open();
    }
    function statusBadge(status) {
      const map = {
        accepted: { label: "Accepted", cls: "bg-[hsl(var(--success)/0.15)] text-[hsl(var(--success))]", icon: "check_circle" },
        declined: { label: "Declined", cls: "bg-[hsl(var(--destructive)/0.15)] text-destructive", icon: "cancel" },
        pending: { label: "Pending", cls: "bg-[hsl(var(--warning)/0.15)] text-[hsl(var(--warning))]", icon: "schedule" }
      };
      const m = map[status];
      if (!m) return "";
      return `<span class="shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold ${m.cls}">
            <span class="material-icons-outlined" style="font-size:11px;">${m.icon}</span>${m.label}
        </span>`;
    }
    function shiftMonth(delta) {
      const d = new Date(state.viewDate);
      d.setMonth(d.getMonth() + delta);
      state.viewDate = d;
      renderAll();
      notifyMonthChange();
    }
    function setMonth(month, year) {
      state.viewDate = new Date(year, month, 1);
      renderAll();
      notifyMonthChange();
    }
    function notifyMonthChange() {
      const d = new Date(state.viewDate);
      if (config.onMonthChange) config.onMonthChange(d);
      if (typeof config.loadEvents === "function") fetchMonth(d);
    }
    async function fetchMonth(monthDate) {
      try {
        const result = await config.loadEvents(monthDate);
        if (Array.isArray(result)) {
          state.events = normalizeEvents(result);
          renderAll();
        }
      } catch (e) {
        console.error("loadEvents failed", e);
      }
    }
    function renderAll() {
      renderHeader();
      renderGrid();
    }
    renderAll();
    if (typeof config.loadEvents === "function") {
      Promise.resolve().then(() => fetchMonth(new Date(state.viewDate)));
    }
    el.setMonth = (date) => {
      state.viewDate = new Date(date);
      renderAll();
    };
    el.getMonth = () => new Date(state.viewDate);
    el.addEvent = (ev) => {
      state.events.push(...normalizeEvents([ev]));
      renderAll();
    };
    el.updateEvent = (id, patch) => {
      const i = state.events.findIndex((e) => e.id === id);
      if (i >= 0) {
        state.events[i] = {
          ...state.events[i],
          ...patch,
          date: patch.date ? parseDate(patch.date) : state.events[i].date
        };
        renderAll();
      }
    };
    el.setEventStatus = (id, status) => {
      const ev = state.events.find((e) => e.id === id);
      if (ev) {
        ev.status = status;
        renderAll();
      }
    };
    el.deleteEvent = (id) => {
      state.events = state.events.filter((e) => e.id !== id);
      renderAll();
    };
    el.setEvents = (next) => {
      state.events = normalizeEvents(next);
      renderAll();
    };
    el.getEvents = () => state.events.map((ev) => ({ ...ev, date: isoDate(ev.date) }));
    el.reload = () => {
      if (typeof config.loadEvents === "function") return fetchMonth(new Date(state.viewDate));
    };
    el.refresh = renderAll;
    return el;
  }
  function normalizeEvents(arr) {
    return (arr || []).map((ev) => {
      var _a;
      const hasActions = ev.actions && ev.actions.length || ev.type;
      return {
        ...ev,
        id: (_a = ev.id) != null ? _a : uid("ev"),
        date: parseDate(ev.date),
        // Default status: 'pending' for actionable events, 'none' for plain events
        status: ev.status || (hasActions ? "pending" : "none")
      };
    });
  }
  function resolveActions(ev, eventActions) {
    if (Array.isArray(ev.actions) && ev.actions.length) return ev.actions;
    if (ev.type && eventActions && Array.isArray(eventActions[ev.type])) return eventActions[ev.type];
    return [];
  }
  function parseDate(v) {
    if (v instanceof Date) return new Date(v);
    if (typeof v === "string") return /* @__PURE__ */ new Date(v + "T00:00:00");
    return new Date(v);
  }
  function isoDate(d) {
    if (!d) return "";
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  function startOfDay2(d) {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  }
  function sameDay2(a, b) {
    if (!a || !b) return false;
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }
  function formatDateLong(d) {
    const day = d.getDate();
    const month = MONTHS2[d.getMonth()];
    const year = d.getFullYear();
    return `${day} ${month} ${year}`;
  }
  function resolveColor(c) {
    if (!c) return COLOR_PRESETS.primary;
    if (typeof c === "string" && COLOR_PRESETS[c]) return COLOR_PRESETS[c];
    return { bg: `color-mix(in srgb, ${c} 18%, transparent)`, text: c, dot: c };
  }

  // src/components/theme.js
  var PRESETS = ["slate", "blue", "green", "rose", "violet", "orange"];
  var PRESET_CLASSES = PRESETS.map((p) => "ui-theme-" + p);
  var theme = {
    /**
     * Set dark / light / auto mode.
     * @param {'light'|'dark'|'auto'} mode
     * @param {HTMLElement} target - defaults to <html>
     */
    set(mode = "dark", target) {
      const el = target || document.documentElement;
      el.classList.remove("dark");
      if (mode === "auto") {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        if (prefersDark) el.classList.add("dark");
      } else if (mode === "dark") {
        el.classList.add("dark");
      }
      try {
        localStorage.setItem("ui-theme", mode);
      } catch (e) {
      }
    },
    toggle(target) {
      const el = target || document.documentElement;
      const isDark = el.classList.contains("dark");
      const next = isDark ? "light" : "dark";
      this.set(next, target);
      return next;
    },
    get() {
      return document.documentElement.classList.contains("dark") ? "dark" : "light";
    },
    /**
     * Switch the primary color palette to a built-in preset.
     * @param {'slate'|'blue'|'green'|'rose'|'violet'|'orange'} name
     * @param {HTMLElement} target - defaults to <html>
     */
    preset(name, target) {
      const el = target || document.documentElement;
      el.classList.remove(...PRESET_CLASSES);
      if (PRESETS.includes(name)) el.classList.add("ui-theme-" + name);
      try {
        localStorage.setItem("ui-preset", name);
      } catch (e) {
      }
    },
    getPreset() {
      const el = document.documentElement;
      for (const p of PRESETS) {
        if (el.classList.contains("ui-theme-" + p)) return p;
      }
      return "slate";
    },
    listPresets() {
      return [...PRESETS];
    },
    /**
     * Set CSS variable overrides at runtime. Keys can be:
     *   - bare token names ('primary', 'radius', 'text-base')
     *   - or full custom-property names ('--primary', '--radius')
     * Values are inserted as-is (no quoting).
     *
     *   UI.theme.setTokens({
     *       'primary-500': '258 90% 66%',     // violet 500
     *       'radius': '0.75rem',               // rounder
     *       'text-base': '1.05rem',            // slightly larger body text
     *   });
     *
     * @param {Object} tokens
     * @param {HTMLElement} target - defaults to <html>
     */
    setTokens(tokens, target) {
      const el = target || document.documentElement;
      Object.entries(tokens).forEach(([k, v]) => {
        const key = k.startsWith("--") ? k : "--" + k;
        el.style.setProperty(key, v);
      });
      try {
        const prev = JSON.parse(localStorage.getItem("ui-tokens") || "{}");
        localStorage.setItem("ui-tokens", JSON.stringify({ ...prev, ...tokens }));
      } catch (e) {
      }
    },
    /** Remove all runtime token overrides set via setTokens(). */
    resetTokens(target) {
      const el = target || document.documentElement;
      try {
        const saved = JSON.parse(localStorage.getItem("ui-tokens") || "{}");
        Object.keys(saved).forEach((k) => {
          el.style.removeProperty(k.startsWith("--") ? k : "--" + k);
        });
        localStorage.removeItem("ui-tokens");
      } catch (e) {
      }
    },
    /**
     * Boot: read mode + preset + tokens from localStorage and apply.
     * @param {Object} defaults
     * @param {'light'|'dark'|'auto'} defaults.mode
     * @param {string} defaults.preset
     */
    init(defaults = {}) {
      const defMode = typeof defaults === "string" ? defaults : defaults.mode || "light";
      const defPreset = typeof defaults === "string" ? null : defaults.preset || null;
      let savedMode = null, savedPreset = null, savedTokens = null;
      try {
        savedMode = localStorage.getItem("ui-theme");
        savedPreset = localStorage.getItem("ui-preset");
        savedTokens = JSON.parse(localStorage.getItem("ui-tokens") || "null");
      } catch (e) {
      }
      this.set(savedMode || defMode);
      if (savedPreset || defPreset) this.preset(savedPreset || defPreset);
      if (savedTokens) this.setTokens(savedTokens);
    }
  };

  // src/webComponents.js
  function parseAttr(value) {
    if (value == null) return void 0;
    if (value === "" || value === "true") return true;
    if (value === "false") return false;
    if (/^-?\d+(\.\d+)?$/.test(value)) return Number(value);
    if (value.startsWith("{") && value.endsWith("}") || value.startsWith("[") && value.endsWith("]")) {
      try {
        return JSON.parse(value);
      } catch (e) {
      }
    }
    return value;
  }
  function camel(name) {
    return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  }
  function defineWrapper(tag, factory, { slotProp, boolProps = [] } = {}) {
    if (customElements.get(tag)) return;
    class UIElement extends HTMLElement {
      constructor() {
        super();
        this._props = {};
        this._mounted = null;
      }
      // Map current attributes + slot HTML + imperative props into opts.
      _collectProps() {
        const opts = {};
        for (const a of this.attributes) {
          const key = camel(a.name);
          let v = parseAttr(a.value);
          if (boolProps.includes(key)) v = v === true || v === "" || v === "true";
          opts[key] = v;
        }
        if (slotProp && opts[slotProp] == null && this._props[slotProp] == null) {
          const html = this.innerHTML.trim();
          if (html) opts[slotProp] = html;
        }
        return { ...opts, ...this._props };
      }
      _render() {
        const opts = this._collectProps();
        const next = factory(opts);
        if (this._mounted) {
          this._mounted.remove();
        } else {
          this.innerHTML = "";
        }
        this._mounted = next;
        this.appendChild(next);
      }
      connectedCallback() {
        queueMicrotask(() => this._render());
      }
      // Imperative API: el.props = {...}  → merges and re-renders
      set props(p) {
        this._props = { ...this._props, ...p || {} };
        if (this.isConnected) this._render();
      }
      get props() {
        return this._props;
      }
      // Forward common methods to the mounted element when present
      getValue() {
        return this._mounted && this._mounted.getValue ? this._mounted.getValue() : void 0;
      }
      setValue(v) {
        if (this._mounted && this._mounted.setValue) this._mounted.setValue(v);
      }
      getChecked() {
        return this._mounted && this._mounted.getChecked ? this._mounted.getChecked() : void 0;
      }
      setChecked(v) {
        if (this._mounted && this._mounted.setChecked) this._mounted.setChecked(v);
      }
    }
    customElements.define(tag, UIElement);
  }
  function registerWebComponents() {
    if (typeof window === "undefined" || !window.customElements) return;
    defineWrapper("ui-button", button, { slotProp: "label" });
    defineWrapper("ui-card", card, { slotProp: "content" });
    defineWrapper("ui-stat-card", statCard);
    defineWrapper("ui-badge", badge, { slotProp: "label" });
    defineWrapper("ui-separator", separator);
    defineWrapper("ui-skeleton", skeleton);
    defineWrapper("ui-progress", progress);
    defineWrapper("ui-circular-progress", circularProgress);
    defineWrapper("ui-counter", counter);
    defineWrapper("ui-loading-pro-max", loadingProMax);
    defineWrapper("ui-input", input);
    defineWrapper("ui-textarea", textarea);
    defineWrapper("ui-search", searchInput);
    defineWrapper("ui-switch", switchToggle);
    defineWrapper("ui-checkbox", checkbox, { boolProps: ["checked", "indeterminate", "disabled"] });
  }

  // src/index.js
  var UI = {
    // Atoms
    button,
    card,
    statCard,
    badge,
    separator,
    skeleton,
    progress,
    circularProgress,
    counter,
    label,
    // Inputs
    input,
    textarea,
    searchInput,
    autocomplete,
    checkbox,
    checkboxGroup,
    radio,
    switch: switchToggle,
    select,
    // Overlays
    dialog,
    confirm,
    modal,
    toast,
    tooltip,
    popover,
    dropdown,
    // Navigation
    tabs,
    accordion,
    // Advanced
    calendar,
    datetime,
    slider,
    fileUpload,
    grid,
    form,
    gridLayout,
    editor,
    mailComposer,
    chatbot,
    dock,
    workCalendar,
    // App shell
    sidebar,
    appBar,
    // Utilities
    loading,
    spinner,
    loadingProMax,
    theme,
    // Helpers (escape-hatch)
    util: { cn, escapeHtml },
    // Web component registration (auto-runs on load; expose for manual control too)
    registerWebComponents,
    // Back-compat alias: previous lib used UI.alert; map to toast
    alert: Object.assign((opts) => toast(opts), {
      show: toast.show,
      success: toast.success,
      error: toast.error,
      warning: toast.warning,
      info: toast.info
    })
  };
  registerWebComponents();
  var index_default = UI;
  return __toCommonJS(index_exports);
})();
window.UI = __SyntheticaUI.default || __SyntheticaUI;
