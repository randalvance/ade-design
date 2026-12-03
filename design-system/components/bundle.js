/* @ds-bundle: {"format":4,"namespace":"Primepaw","components":[{"name":"Button"},{"name":"Suggestion"},{"name":"Input"},{"name":"Textarea"},{"name":"Select"},{"name":"Checkbox"},{"name":"Switch"},{"name":"Tabs"},{"name":"Badge"},{"name":"Kbd"},{"name":"StatusDot"},{"name":"EntityIcon"},{"name":"AgentAvatar"},{"name":"Icon"},{"name":"Card"},{"name":"Section"},{"name":"Empty"},{"name":"Skeleton"},{"name":"Spinner"},{"name":"DropdownMenu"},{"name":"Tooltip"},{"name":"Dialog"},{"name":"Sidebar"},{"name":"PageHeader"},{"name":"Message"},{"name":"Tool"},{"name":"Reasoning"},{"name":"CodeBlock"},{"name":"PromptInput"},{"name":"Shimmer"},{"name":"KanbanCard"},{"name":"KanbanColumn"}]} */
(function () {
  "use strict";
  var React = window.React;
  var h = React.createElement;
  var useState = React.useState;
  var ICONS = {"app-window":[["rect",{"x":"2","y":"4","width":"20","height":"16","rx":"2"}],["path",{"d":"M10 4v4"}],["path",{"d":"M2 8h20"}],["path",{"d":"M6 4v4"}]],"arrow-up":[["path",{"d":"m5 12 7-7 7 7"}],["path",{"d":"M12 19V5"}]],"blocks":[["path",{"d":"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"}],["rect",{"x":"14","y":"2","width":"8","height":"8","rx":"1"}]],"bot":[["path",{"d":"M12 8V4H8"}],["rect",{"width":"16","height":"12","x":"4","y":"8","rx":"2"}],["path",{"d":"M2 14h2"}],["path",{"d":"M20 14h2"}],["path",{"d":"M15 13v2"}],["path",{"d":"M9 13v2"}]],"box":[["path",{"d":"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{"d":"m3.3 7 8.7 5 8.7-5"}],["path",{"d":"M12 22V12"}]],"brain":[["path",{"d":"M12 18V5"}],["path",{"d":"M15 13a4.17 4.17 0 01-3-4 4.17 4.17 0 01-3 4"}],["path",{"d":"M17.707 6.294A3 3 0 1012 5a3 3 0 10-5.707 1.294"}],["path",{"d":"M17.996 5.125a4 4 0 012.526 5.77"}],["path",{"d":"M18 18a4 4 0 002-7.465"}],["path",{"d":"M19.967 17.482a4 4 0 11-7.967.517 4 4 0 11-7.967-.517"}],["path",{"d":"M6 18a4 4 0 01-2-7.465"}],["path",{"d":"M6.004 5.125a4 4 0 00-2.526 5.77"}]],"bug":[["path",{"d":"M12 20v-9"}],["path",{"d":"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z"}],["path",{"d":"M14.12 3.88 16 2"}],["path",{"d":"M21 21a4 4 0 0 0-3.81-4"}],["path",{"d":"M21 5a4 4 0 0 1-3.55 3.97"}],["path",{"d":"M22 13h-4"}],["path",{"d":"M3 21a4 4 0 0 1 3.81-4"}],["path",{"d":"M3 5a4 4 0 0 0 3.55 3.97"}],["path",{"d":"M6 13H2"}],["path",{"d":"m8 2 1.88 1.88"}],["path",{"d":"M9 7.13V6a3 3 0 1 1 6 0v1.13"}]],"check":[["path",{"d":"M20 6 9 17l-5-5"}]],"chevron-down":[["path",{"d":"m6 9 6 6 6-6"}]],"chevron-right":[["path",{"d":"m9 18 6-6-6-6"}]],"circle-check":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"m16 9-5.5 5.5L8 12"}]],"circle-pause":[["circle",{"cx":"12","cy":"12","r":"10"}],["line",{"x1":"10","x2":"10","y1":"15","y2":"9"}],["line",{"x1":"14","x2":"14","y1":"15","y2":"9"}]],"circle-x":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"m15 9-6 6"}],["path",{"d":"m9 9 6 6"}]],"clock":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 6v6l4 2"}]],"cloud":[["path",{"d":"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]],"code":[["path",{"d":"m16 18 6-6-6-6"}],["path",{"d":"m8 6-6 6 6 6"}]],"cog":[["path",{"d":"M11 10.27 7 3.34"}],["path",{"d":"m11 13.73-4 6.93"}],["path",{"d":"M12 22v-2"}],["path",{"d":"M12 2v2"}],["path",{"d":"M14 12h8"}],["path",{"d":"m17 20.66-1-1.73"}],["path",{"d":"m17 3.34-1 1.73"}],["path",{"d":"M2 12h2"}],["path",{"d":"m20.66 17-1.73-1"}],["path",{"d":"m20.66 7-1.73 1"}],["path",{"d":"m3.34 17 1.73-1"}],["path",{"d":"m3.34 7 1.73 1"}],["circle",{"cx":"12","cy":"12","r":"2"}],["circle",{"cx":"12","cy":"12","r":"8"}]],"copy":[["rect",{"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"}],["path",{"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],"cpu":[["path",{"d":"M12 20v2"}],["path",{"d":"M12 2v2"}],["path",{"d":"M17 20v2"}],["path",{"d":"M17 2v2"}],["path",{"d":"M2 12h2"}],["path",{"d":"M2 17h2"}],["path",{"d":"M2 7h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"M20 17h2"}],["path",{"d":"M20 7h2"}],["path",{"d":"M7 20v2"}],["path",{"d":"M7 2v2"}],["rect",{"x":"4","y":"4","width":"16","height":"16","rx":"2"}],["rect",{"x":"8","y":"8","width":"8","height":"8","rx":"1"}]],"database":[["ellipse",{"cx":"12","cy":"5","rx":"9","ry":"3"}],["path",{"d":"M3 5V19A9 3 0 0 0 21 19V5"}],["path",{"d":"M3 12A9 3 0 0 0 21 12"}]],"ellipsis":[["circle",{"cx":"12","cy":"12","r":"1"}],["circle",{"cx":"19","cy":"12","r":"1"}],["circle",{"cx":"5","cy":"12","r":"1"}]],"factory":[["path",{"d":"M12 16h.01"}],["path",{"d":"M16 16h.01"}],["path",{"d":"M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"}],["path",{"d":"M8 16h.01"}]],"flask-conical":[["path",{"d":"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"}],["path",{"d":"M6.453 15h11.094"}],["path",{"d":"M8.5 2h7"}]],"folder":[["path",{"d":"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]],"globe":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{"d":"M2 12h20"}]],"hammer":[["path",{"d":"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{"d":"m18 15 4-4"}],["path",{"d":"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]],"inbox":[["polyline",{"points":"22 12 16 12 14 15 10 15 8 12 2 12"}],["path",{"d":"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}]],"layers":[["path",{"d":"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{"d":"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{"d":"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]],"layout-dashboard":[["rect",{"width":"7","height":"9","x":"3","y":"3","rx":"1"}],["rect",{"width":"7","height":"5","x":"14","y":"3","rx":"1"}],["rect",{"width":"7","height":"9","x":"14","y":"12","rx":"1"}],["rect",{"width":"7","height":"5","x":"3","y":"16","rx":"1"}]],"loader-circle":[["path",{"d":"M21 12a9 9 0 1 1-6.219-8.56"}]],"message-square":[["path",{"d":"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}]],"mic":[["path",{"d":"M12 19v3"}],["path",{"d":"M19 10v2a7 7 0 0 1-14 0v-2"}],["rect",{"x":"9","y":"2","width":"6","height":"13","rx":"3"}]],"palette":[["path",{"d":"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{"cx":"13.5","cy":"6.5","r":".5","fill":"currentColor"}],["circle",{"cx":"17.5","cy":"10.5","r":".5","fill":"currentColor"}],["circle",{"cx":"6.5","cy":"12.5","r":".5","fill":"currentColor"}],["circle",{"cx":"8.5","cy":"7.5","r":".5","fill":"currentColor"}]],"panel-left":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}]],"paw-print":[["circle",{"cx":"11","cy":"4","r":"2"}],["circle",{"cx":"18","cy":"8","r":"2"}],["circle",{"cx":"20","cy":"16","r":"2"}],["path",{"d":"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"}]],"plug":[["path",{"d":"M12 22v-5"}],["path",{"d":"M15 8V2"}],["path",{"d":"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z"}],["path",{"d":"M9 8V2"}]],"plus":[["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]],"refresh-ccw":[["path",{"d":"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{"d":"M3 3v5h5"}],["path",{"d":"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"}],["path",{"d":"M16 16h5v5"}]],"rocket":[["path",{"d":"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"}],["path",{"d":"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"}],["path",{"d":"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"}],["path",{"d":"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"}]],"search":[["path",{"d":"m21 21-4.34-4.34"}],["circle",{"cx":"11","cy":"11","r":"8"}]],"server":[["rect",{"width":"20","height":"8","x":"2","y":"2","rx":"2","ry":"2"}],["rect",{"width":"20","height":"8","x":"2","y":"14","rx":"2","ry":"2"}],["line",{"x1":"6","x2":"6.01","y1":"6","y2":"6"}],["line",{"x1":"6","x2":"6.01","y1":"18","y2":"18"}]],"settings":[["path",{"d":"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{"cx":"12","cy":"12","r":"3"}]],"shield":[["path",{"d":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]],"shopping-cart":[["path",{"d":"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"}],["path",{"d":"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"}],["circle",{"cx":"18","cy":"20","r":"2"}],["circle",{"cx":"8","cy":"20","r":"2"}]],"smartphone":[["rect",{"width":"14","height":"20","x":"5","y":"2","rx":"2","ry":"2"}],["path",{"d":"M12 18h.01"}]],"sparkles":[["path",{"d":"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{"d":"M20 2v4"}],["path",{"d":"M22 4h-4"}],["circle",{"cx":"4","cy":"20","r":"2"}]],"square":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}]],"terminal":[["path",{"d":"M12 19h8"}],["path",{"d":"m4 17 6-6-6-6"}]],"thumbs-down":[["path",{"d":"M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"}],["path",{"d":"M17 14V2"}]],"thumbs-up":[["path",{"d":"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"}],["path",{"d":"M7 10v12"}]],"users":[["path",{"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{"d":"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{"d":"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{"cx":"9","cy":"7","r":"4"}]],"workflow":[["rect",{"width":"8","height":"8","x":"3","y":"3","rx":"2"}],["path",{"d":"M7 11v4a2 2 0 0 0 2 2h4"}],["rect",{"width":"8","height":"8","x":"13","y":"13","rx":"2"}]],"wrench":[["path",{"d":"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]],"x":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"zap":[["path",{"d":"M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"}]]};

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(" ");
  }
  function omit(props, keys) {
    var o = {};
    for (var k in props) if (keys.indexOf(k) < 0) o[k] = props[k];
    return o;
  }
  function useToggle(controlled, initial, onChange) {
    var s = useState(!!initial);
    var on = controlled === undefined ? s[0] : controlled;
    return [on, function (next) {
      if (controlled === undefined) s[1](next);
      if (onChange) onChange(next);
    }];
  }

  /* ---------- Icon (Lucide, 24px grid, 2px stroke) ---------- */
  function Icon(p) {
    var nodes = ICONS[p.name] || ICONS[ENTITY[p.name]] || ICONS.folder;
    var size = p.size || 16;
    return h("svg", {
      xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24",
      fill: "none", stroke: "currentColor", strokeWidth: p.strokeWidth || 2,
      strokeLinecap: "round", strokeLinejoin: "round",
      className: cx("pp-icon", p.spin && "pp-spin", p.className), style: p.style,
      "aria-hidden": p.label ? undefined : true, "aria-label": p.label, role: p.label ? "img" : undefined
    }, nodes.map(function (n, i) { return h(n[0], Object.assign({ key: i }, n[1])); }));
  }

  /* ---------- Actions ---------- */
  function Button(p) {
    var variant = p.variant || "default", size = p.size || "default";
    var rest = omit(p, ["variant", "size", "className", "icon", "iconEnd", "children"]);
    return h("button", Object.assign({ type: "button" }, rest, {
      "data-variant": variant, "data-size": size,
      className: cx("pp-btn", "pp-btn--" + variant, "pp-btn--" + size, p.icon && "pp-btn--has-start", p.iconEnd && "pp-btn--has-end", p.className)
    }), p.icon ? h(Icon, { name: p.icon }) : null, p.children, p.iconEnd ? h(Icon, { name: p.iconEnd }) : null);
  }

  function Suggestion(p) {
    return h(Button, {
      variant: "outline", size: "sm", className: cx("pp-suggestion", p.className),
      onClick: function () { if (p.onClick) p.onClick(p.suggestion); }
    }, p.children || p.suggestion);
  }
  function Suggestions(p) {
    return h("div", { className: cx("pp-suggestions", p.className) }, p.children);
  }

  /* ---------- Forms ---------- */
  function Input(p) {
    return h("input", Object.assign({}, omit(p, ["className"]), { className: cx("pp-input", p.className) }));
  }
  function Textarea(p) {
    return h("textarea", Object.assign({}, omit(p, ["className"]), { className: cx("pp-input", "pp-textarea", p.className) }));
  }
  function Label(p) {
    return h("label", { htmlFor: p.htmlFor, className: cx("pp-label", p.className) }, p.children);
  }
  function FieldLabel(p) {
    return h("label", { htmlFor: p.htmlFor, className: cx("pp-field-label", p.className) }, p.children);
  }
  function Select(p) {
    var size = p.size || "default";
    var sel = (p.options || []).filter(function (o) { return o.value === p.value; })[0];
    var trigger = h("button", {
      type: "button", className: cx("pp-select", "pp-select--" + size, !sel && "pp-select--placeholder", p.className),
      "aria-haspopup": "listbox", "aria-expanded": !!p.open, "aria-label": p["aria-label"]
    }, h("span", { className: "pp-select__value" }, sel && sel.icon ? sel.icon : null, sel ? sel.label : (p.placeholder || "Select…")), h(Icon, { name: "chevron-down", className: "pp-muted-icon" }));
    if (!p.open) return trigger;
    return h("div", { className: "pp-select-wrap" }, trigger,
      h("div", { role: "listbox", className: "pp-menu pp-select__content" },
        (p.options || []).map(function (o) {
          return h("div", { key: o.value, role: "option", "aria-selected": o.value === p.value, className: cx("pp-menu__item", "pp-select__item", o.value === p.value && "pp-menu__item--focus") },
            o.icon || null, h("span", null, o.label),
            o.value === p.value ? h("span", { className: "pp-menu__end" }, h(Icon, { name: "check" })) : null);
        })));
  }
  function Checkbox(p) {
    var t = useToggle(p.checked, p.defaultChecked, p.onCheckedChange);
    return h("button", {
      type: "button", role: "checkbox", "aria-checked": t[0], id: p.id, disabled: p.disabled,
      "aria-label": p["aria-label"], "data-state": t[0] ? "checked" : "unchecked",
      className: cx("pp-checkbox", p.className), onClick: function () { t[1](!t[0]); }
    }, t[0] ? h(Icon, { name: "check", size: 14, strokeWidth: 3 }) : null);
  }
  function Switch(p) {
    var t = useToggle(p.checked, p.defaultChecked, p.onCheckedChange);
    return h("button", {
      type: "button", role: "switch", "aria-checked": t[0], id: p.id, disabled: p.disabled,
      "aria-label": p["aria-label"], "data-state": t[0] ? "checked" : "unchecked", "data-size": p.size || "default",
      className: cx("pp-switch", p.className), onClick: function () { t[1](!t[0]); }
    }, h("span", { className: "pp-switch__thumb" }));
  }
  function Tabs(p) {
    var s = useState(p.defaultValue || (p.tabs && p.tabs[0] && p.tabs[0].value));
    var value = p.value !== undefined ? p.value : s[0];
    var variant = p.variant || "default";
    return h("div", { className: cx("pp-tabs", p.className) },
      h("div", { role: "tablist", className: "pp-tabs__list", "data-variant": variant },
        (p.tabs || []).map(function (t) {
          var active = t.value === value;
          return h("button", {
            key: t.value, type: "button", role: "tab", "aria-selected": active, "data-active": active || undefined,
            className: "pp-tabs__trigger",
            onClick: function () { s[1](t.value); if (p.onValueChange) p.onValueChange(t.value); }
          }, t.icon ? h(Icon, { name: t.icon }) : null, t.label);
        })),
      p.children ? h("div", { role: "tabpanel", className: "pp-tabs__content" }, typeof p.children === "function" ? p.children(value) : p.children) : null);
  }

  /* ---------- Display ---------- */
  function Badge(p) {
    var variant = p.variant || "default";
    return h("span", { className: cx("pp-badge", "pp-badge--" + variant, p.className), "data-variant": variant },
      p.icon ? h(Icon, { name: p.icon, size: 12 }) : null, p.children);
  }
  function Kbd(p) { return h("kbd", { className: cx("pp-kbd", p.className) }, p.children); }
  function Separator(p) {
    return h("div", { role: p.decorative === false ? "separator" : "none", className: cx("pp-separator", p.orientation === "vertical" && "pp-separator--v", p.className) });
  }
  function Skeleton(p) { return h("div", { className: cx("pp-skeleton", p.className), style: p.style, "aria-hidden": true }); }
  function Spinner(p) { return h(Icon, { name: "loader-circle", spin: true, size: p.size || 16, label: "Loading", className: p.className }); }

  var STATUS = {
    running: ["Running", "info", true], "needs-input": ["Needs your input", "warning"], done: ["Done", "success"],
    error: ["Error", "destructive"], idle: ["Idle", "idle"],
    connected: ["Connected", "success"], disconnected: ["Disconnected", "off"]
  };
  function StatusDot(p) {
    var c = STATUS[p.status] || STATUS.idle;
    return h("span", { role: "img", "aria-label": p.label || c[0], title: p.label || c[0], className: cx("pp-dot", "pp-dot--" + c[1], c[2] && "pp-pulse", p.size === "sm" && "pp-dot--sm", p.className) });
  }

  /* Keys stored in data (src/lib/icons.ts) → Lucide names */
  var ENTITY = { paw: "paw-print", app: "app-window", cart: "shopping-cart", dashboard: "layout-dashboard", flask: "flask-conical" };
  function EntityIcon(p) {
    var color = p.color || "#3b82f6";
    return h("span", {
      "aria-hidden": true, className: cx("pp-entity", "pp-entity--" + (p.size || "md"), p.muted && "pp-entity--off", p.className),
      style: { background: "color-mix(in oklab, " + color + " 20%, transparent)", color: color }
    }, h(Icon, { name: ENTITY[p.icon] || p.icon || "folder" }));
  }

  function AgentAvatar(p) {
    var size = p.size || "md";
    if (p.photo) return h("img", { src: p.photo, alt: "", className: cx("pp-agent", "pp-agent--" + size, p.className) });
    var initials = String(p.name || "").split(/\s+/).map(function (w) { return w[0] || ""; }).join("").slice(0, 2).toUpperCase();
    var color = p.color || "#3b82f6";
    return h("span", {
      "aria-hidden": true, className: cx("pp-agent", "pp-agent--" + size, p.className),
      style: { background: "linear-gradient(135deg, " + color + ", color-mix(in oklab, " + color + " 55%, black))" }
    }, initials || "?");
  }

  function Card(p) {
    return h("div", { className: cx("pp-card", p.size === "sm" && "pp-card--sm", p.className) },
      (p.title || p.description || p.action) ? h("div", { className: cx("pp-card__header", p.action && "pp-card__header--action") },
        p.title ? h("div", { className: "pp-card__title" }, p.title) : null,
        p.description ? h("div", { className: "pp-card__description" }, p.description) : null,
        p.action ? h("div", { className: "pp-card__action" }, p.action) : null) : null,
      p.children ? h("div", { className: "pp-card__content" }, p.children) : null,
      p.footer ? h("div", { className: "pp-card__footer" }, p.footer) : null);
  }

  function Section(p) {
    return h("section", { className: cx("pp-section", p.className) },
      h("header", { className: "pp-section__header" },
        h("div", { className: "pp-section__titles" },
          h("h3", { className: "pp-section__title" }, p.title),
          p.description ? h("p", { className: "pp-section__description" }, p.description) : null),
        p.action || null),
      h("div", { className: "pp-section__body" }, p.children));
  }

  function Empty(p) {
    return h("div", { className: cx("pp-empty", p.className) },
      h("div", { className: "pp-empty__header" },
        p.icon ? h("div", { className: "pp-empty__media" }, h(Icon, { name: p.icon })) : null,
        h("div", { className: "pp-empty__title" }, p.title),
        p.description ? h("div", { className: "pp-empty__description" }, p.description) : null),
      p.children ? h("div", { className: "pp-empty__content" }, p.children) : null);
  }

  /* ---------- Overlays (rendered open, in place) ---------- */
  function Menu(p) {
    return h("div", { role: "menu", className: cx("pp-menu", p.className), style: p.width ? { width: p.width } : null },
      (p.items || []).map(function (it, i) {
        if (it === "-" || it.separator) return h("div", { key: i, role: "separator", className: "pp-menu__sep" });
        if (it.label && it.heading) return h("div", { key: i, className: "pp-menu__label" }, it.label);
        return h("div", {
          key: i, role: "menuitem", "data-variant": it.destructive ? "destructive" : undefined,
          "aria-disabled": it.disabled || undefined,
          className: cx("pp-menu__item", it.focus && "pp-menu__item--focus", it.destructive && "pp-menu__item--destructive")
        }, it.icon ? h(Icon, { name: it.icon }) : null, h("span", null, it.label),
          it.shortcut ? h("span", { className: "pp-menu__end pp-menu__shortcut" }, it.shortcut) : null);
      }));
  }
  function DropdownMenu(p) {
    return h("div", { className: "pp-dropdown" }, p.trigger || null, h(Menu, { items: p.items, width: p.width }));
  }
  function Tooltip(p) {
    return h("div", { className: "pp-tooltip-wrap" },
      h("div", { role: "tooltip", className: "pp-tooltip" }, p.content, p.kbd ? h(Kbd, null, p.kbd) : null, h("span", { className: "pp-tooltip__arrow" })),
      p.children);
  }
  function Dialog(p) {
    return h("div", { className: cx("pp-dialog-stage", p.inline !== false && "pp-dialog-stage--inline") },
      h("div", { className: "pp-dialog-overlay" }),
      h("div", { role: "dialog", "aria-modal": true, "aria-labelledby": "pp-dlg-title", className: "pp-dialog" },
        h("button", { type: "button", className: "pp-btn pp-btn--ghost pp-btn--icon-sm pp-dialog__close", "aria-label": "Close" }, h(Icon, { name: "x" })),
        h("div", { className: "pp-dialog__header" },
          h("div", { id: "pp-dlg-title", className: "pp-dialog__title" }, p.title),
          p.description ? h("div", { className: "pp-dialog__description" }, p.description) : null),
        p.children || null,
        p.footer ? h("div", { className: "pp-dialog__footer" }, p.footer) : null));
  }

  /* ---------- Navigation ---------- */
  function Sidebar(p) { return h("aside", { className: cx("pp-sidebar", p.className) }, p.children); }
  function SidebarHeader(p) { return h("div", { className: "pp-sidebar__header" }, p.children); }
  function SidebarFooter(p) { return h("div", { className: "pp-sidebar__footer" }, p.children); }
  function SidebarGroup(p) {
    return h("div", { className: "pp-sidebar__group" },
      p.label ? h("div", { className: "pp-sidebar__group-label" }, p.label, p.action || null) : null,
      h("ul", { className: "pp-sidebar__menu" }, p.children));
  }
  function SidebarItem(p) {
    return h("li", { className: "pp-sidebar__item" },
      h("button", { type: "button", "data-active": p.active || undefined, "data-size": p.size || "default", className: cx("pp-sidebar__button", p.subtitle && "pp-sidebar__button--tall") },
        p.leading || (p.icon ? h(Icon, { name: p.icon }) : null),
        p.subtitle ? h("span", { className: "pp-sidebar__stack" }, h("span", { className: "pp-truncate" }, p.children), h("span", { className: "pp-sidebar__subtitle pp-truncate" }, p.subtitle)) : h("span", { className: "pp-truncate" }, p.children),
        p.kbd ? h(Kbd, { className: "pp-ml-auto" }, p.kbd) : null),
      p.badge != null ? h("span", { className: "pp-sidebar__badge" }, p.badge) : null);
  }
  function AppMark(p) {
    return h("div", { className: "pp-appmark" },
      h("div", { className: "pp-appmark__tile" }, h(Icon, { name: "workflow" })),
      h("div", { className: "pp-appmark__text" },
        h("span", { className: "pp-appmark__name" }, p.name || "Primepaw"),
        h("span", { className: "pp-appmark__tag" }, p.tagline || "Agentic workspace")));
  }

  function PageHeader(p) {
    return h("header", { className: cx("pp-page-header", p.className) },
      h(Button, { variant: "ghost", size: "icon-sm", "aria-label": "Toggle sidebar" }, h(Icon, { name: "panel-left" })),
      h("div", { className: "pp-separator pp-separator--v pp-page-header__sep" }),
      p.breadcrumb ? h("nav", { "aria-label": "Breadcrumb", className: "pp-breadcrumb" },
        p.breadcrumb.map(function (b, i) {
          var last = i === p.breadcrumb.length - 1;
          return h(React.Fragment, { key: i },
            i > 0 ? h(Icon, { name: "chevron-right", size: 14, className: "pp-muted-icon" }) : null,
            b.icon ? h(Icon, { name: b.icon, className: "pp-muted-icon" }) : null,
            last ? h("h2", { className: "pp-breadcrumb__current" }, b.label) : h("a", { href: "#", className: "pp-breadcrumb__link" }, b.label));
        }),
        p.count != null ? h("span", { className: "pp-breadcrumb__count" }, p.count) : null) : (p.title ? h("h2", { className: "pp-breadcrumb__current" }, p.title) : null),
      p.children ? h("div", { className: "pp-page-header__actions" }, p.children) : null);
  }

  /* ---------- AI ---------- */
  function Message(p) {
    var from = p.from || "assistant";
    return h("div", { className: cx("pp-message", "pp-message--" + from, p.className) },
      p.author ? h("div", { className: "pp-message__author" }, p.author) : null,
      h("div", { className: "pp-message__content" }, p.children),
      p.actions ? h("div", { className: "pp-message__actions" },
        p.actions.map(function (a) { return h(Button, { key: a.icon, variant: "ghost", size: "icon-sm", "aria-label": a.label, title: a.label }, h(Icon, { name: a.icon, size: 14 })); })) : null);
  }

  var TOOL = {
    "input-streaming": ["Pending", "circle", ""], "input-available": ["Running", "clock", "pp-pulse"],
    "approval-requested": ["Awaiting Approval", "clock", "pp-tone-warning"], "output-available": ["Completed", "circle-check", "pp-tone-success"],
    "output-error": ["Error", "circle-x", "pp-tone-destructive"], "output-denied": ["Denied", "circle-x", "pp-tone-warning"]
  };
  function Tool(p) {
    var t = useToggle(p.open, p.defaultOpen, p.onOpenChange);
    var st = TOOL[p.state] || TOOL["output-available"];
    return h("div", { className: cx("pp-tool", p.className), "data-state": t[0] ? "open" : "closed" },
      h("button", { type: "button", className: "pp-tool__header", "aria-expanded": t[0], onClick: function () { t[1](!t[0]); } },
        h("span", { className: "pp-tool__title" }, h(Icon, { name: "wrench", className: "pp-muted-icon" }), h("span", { className: "pp-tool__name" }, p.name),
          h(Badge, { variant: "secondary", className: "pp-tool__status" }, h(Icon, { name: st[1], size: 16, className: st[2] }), st[0])),
        h(Icon, { name: "chevron-down", className: "pp-muted-icon pp-chevron" })),
      t[0] ? h("div", { className: "pp-tool__content" },
        p.input !== undefined ? h("div", { className: "pp-tool__part" }, h("h4", { className: "pp-overline" }, "Parameters"),
          h("pre", { className: "pp-tool__code" }, typeof p.input === "string" ? p.input : JSON.stringify(p.input, null, 2))) : null,
        (p.output !== undefined || p.errorText) ? h("div", { className: "pp-tool__part" }, h("h4", { className: "pp-overline" }, p.errorText ? "Error" : "Result"),
          h("pre", { className: cx("pp-tool__code", p.errorText && "pp-tool__code--error") }, p.errorText || (typeof p.output === "string" ? p.output : JSON.stringify(p.output, null, 2)))) : null) : null);
  }

  function Reasoning(p) {
    var t = useToggle(p.open, p.defaultOpen, p.onOpenChange);
    var label = p.streaming ? h(Shimmer, null, "Thinking...") : (p.duration ? "Thought for " + p.duration + " seconds" : "Thought for a few seconds");
    return h("div", { className: cx("pp-reasoning", p.className) },
      h("button", { type: "button", className: "pp-reasoning__trigger", "aria-expanded": t[0], onClick: function () { t[1](!t[0]); } },
        h(Icon, { name: "brain" }), label, h(Icon, { name: "chevron-down", className: cx("pp-chevron", t[0] && "pp-chevron--open") })),
      t[0] ? h("div", { className: "pp-reasoning__content" }, p.children) : null);
  }

  function Shimmer(p) {
    return h(p.as || "span", { className: cx("pp-shimmer", p.className), style: { "--pp-spread": (String(p.children || "").length * (p.spread || 2)) + "px", animationDuration: (p.duration || 2) + "s" } }, p.children);
  }

  var TOK = /(\/\/[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b\d+(?:\.\d+)?\b|\b(?:const|let|var|function|return|if|else|for|while|import|from|export|await|async|new|class|extends|true|false|null|undefined|type|interface)\b|[A-Za-z_$][\w$]*(?=\s*\()|[{}()\[\];,.:=<>+\-*/!?&|])/g;
  function highlight(src) {
    var out = [], last = 0, m, i = 0;
    TOK.lastIndex = 0;
    while ((m = TOK.exec(src))) {
      if (m.index > last) out.push(src.slice(last, m.index));
      var s = m[0], cls;
      if (s.slice(0, 2) === "//") cls = "comment";
      else if (/^["'`]/.test(s)) cls = "string";
      else if (/^\d/.test(s)) cls = "constant";
      else if (/^(const|let|var|function|return|if|else|for|while|import|from|export|await|async|new|class|extends|type|interface)$/.test(s)) cls = "keyword";
      else if (/^(true|false|null|undefined)$/.test(s)) cls = "constant";
      else if (/^[A-Za-z_$]/.test(s)) cls = "function";
      else cls = "punctuation";
      out.push(h("span", { key: i++, className: "pp-syn-" + cls }, s));
      last = TOK.lastIndex;
    }
    if (last < src.length) out.push(src.slice(last));
    return out;
  }
  function CodeBlock(p) {
    var lines = String(p.code || "").replace(/\n$/, "").split("\n");
    return h("div", { className: cx("pp-codeblock", p.className) },
      h("div", { className: "pp-codeblock__header" },
        h("span", { className: "pp-codeblock__lang" }, p.filename || p.language || "text"),
        h("button", { type: "button", className: "pp-btn pp-btn--ghost pp-btn--icon-xs", "aria-label": "Copy" }, h(Icon, { name: "copy", size: 14 }))),
      h("pre", { className: "pp-codeblock__pre" }, h("code", { className: cx("pp-codeblock__code", p.showLineNumbers && "pp-codeblock__code--numbered") },
        lines.map(function (l, i) { return h("span", { key: i, className: "pp-codeblock__line" }, highlight(l), "\n"); }))));
  }

  function PromptInput(p) {
    var s = useState(p.defaultValue || "");
    var listening = !!p.listening;
    var busy = p.status === "streaming" || p.status === "submitted";
    return h("form", { className: cx("pp-prompt", p.className), onSubmit: function (e) { e.preventDefault(); if (p.onSubmit && !busy) p.onSubmit(s[0]); } },
      h("textarea", {
        className: "pp-prompt__textarea", value: s[0], rows: 2, onChange: function (e) { s[1](e.target.value); },
        placeholder: listening ? "Listening…" : (p.placeholder || "Ask Triage anything — it picks the workspace, agent and model")
      }),
      h("div", { className: "pp-prompt__footer" },
        h("div", { className: "pp-prompt__tools" }, listening ? h("div", { className: "pp-listening", "aria-live": "polite" },
          h("span", { className: "pp-listening__bars", "aria-hidden": true }, [40, 90, 60, 100, 50].map(function (v, i) {
            return h("span", { key: i, className: "pp-pulse", style: { height: v + "%", animationDelay: i * 120 + "ms", animationDuration: "700ms" } });
          })), "Listening…") : null),
        h("div", { className: "pp-prompt__actions" },
          h(Button, { variant: listening ? "destructive" : "ghost", size: "icon-sm", className: "pp-round", "aria-label": listening ? "Stop dictation" : "Dictate", "aria-pressed": listening },
            h(Icon, { name: listening ? "square" : "mic", size: listening ? 14 : 16 })),
          h(Button, { type: "submit", size: "icon-sm", className: "pp-round", "aria-label": busy ? "Stop" : "Submit" },
            busy ? h(Icon, { name: "square", size: 14 }) : h(Icon, { name: "arrow-up" })))));
  }

  /* ---------- Factories ---------- */
  function KanbanCard(p) {
    return h("article", { className: cx("pp-kcard", p.active && "pp-kcard--active", p.dragging && "pp-kcard--dragging", p.className), draggable: true },
      h("div", { className: "pp-kcard__top" }, h("p", { className: "pp-kcard__title" }, p.title),
        p.ready ? h(Icon, { name: "circle-check", className: "pp-tone-success", label: "Ready" }) : null),
      p.labels && p.labels.length ? h("div", { className: "pp-kcard__labels" }, p.labels.map(function (l) { return h(Badge, { key: l, variant: "outline", className: "pp-kcard__label" }, l); })) : null,
      h("footer", { className: "pp-kcard__footer" },
        p.ticket ? h("code", { className: "pp-kcard__ticket" }, p.ticket) : null,
        h("span", { className: "pp-ml-auto pp-tabular" }, p.updated || ""),
        p.agent ? h("span", { className: "pp-kcard__agent" }, h(AgentAvatar, { name: p.agent.name, color: p.agent.color, size: "sm" }),
          p.active ? h("span", { className: "pp-kcard__live pp-pulse" }) : null) : null));
  }
  function KanbanColumn(p) {
    return h("section", { "aria-label": p.title, className: cx("pp-kcol", p.dropTarget && "pp-kcol--target", p.className) },
      h("header", { className: "pp-kcol__header" }, h(Icon, { name: p.icon || "inbox", className: "pp-muted-icon" }),
        h("h3", { className: "pp-kcol__title" }, p.title), h(Badge, { variant: "secondary", className: "pp-kcol__count" }, React.Children.count(p.children))),
      h("ol", { className: "pp-kcol__list" },
        React.Children.count(p.children) ? React.Children.map(p.children, function (c) { return h("li", null, c); })
          : h("li", { className: "pp-kcol__empty" }, "No cards")),
      p.onAdd !== false ? h(Button, { variant: "ghost", size: "sm", icon: "plus", className: "pp-kcol__add" }, "Add card") : null);
  }

  var api = {
    Icon: Icon, Button: Button, Suggestion: Suggestion, Suggestions: Suggestions,
    Input: Input, Textarea: Textarea, Label: Label, FieldLabel: FieldLabel, Select: Select, Checkbox: Checkbox, Switch: Switch, Tabs: Tabs,
    Badge: Badge, Kbd: Kbd, Separator: Separator, Skeleton: Skeleton, Spinner: Spinner, StatusDot: StatusDot, EntityIcon: EntityIcon, AgentAvatar: AgentAvatar,
    Card: Card, Section: Section, Empty: Empty,
    DropdownMenu: DropdownMenu, Menu: Menu, Tooltip: Tooltip, Dialog: Dialog,
    Sidebar: Sidebar, SidebarHeader: SidebarHeader, SidebarFooter: SidebarFooter, SidebarGroup: SidebarGroup, SidebarItem: SidebarItem, AppMark: AppMark, PageHeader: PageHeader,
    Message: Message, Tool: Tool, Reasoning: Reasoning, Shimmer: Shimmer, CodeBlock: CodeBlock, PromptInput: PromptInput,
    KanbanCard: KanbanCard, KanbanColumn: KanbanColumn,
    iconNames: Object.keys(ICONS)
  };
  window.Primepaw = Object.assign(window.Primepaw || {}, api);
})();
