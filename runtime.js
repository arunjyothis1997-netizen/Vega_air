/* VEGA Air — tiny template runtime.
   Renders the screen template in index.html (holes {{ path }}, <sc-if>, <sc-for>, onClick)
   and patches the page in place on every state change, so animations only play
   when a screen or element is new. */
(function () {
  'use strict';

  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = null; }
    setState(patch) { this.state = Object.assign({}, this.state || {}, patch); schedule(); }
  }
  window.DCLogic = DCLogic;

  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }
  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) { var v = lookup(p, scope); return v == null ? '' : String(v); });
  }

  // Build a fresh tree (as plain DOM nodes, not attached) from the template.
  function build(tplNodes, scope, out) {
    for (var i = 0; i < tplNodes.length; i++) {
      var n = tplNodes[i];
      if (n.nodeType === 3) { out.push(document.createTextNode(interp(n.data, scope))); continue; }
      if (n.nodeType !== 1) continue;
      var tag = n.localName;
      if (tag === 'sc-if') {
        if (lookup((n.getAttribute('value') || '').replace(/[{}]/g, ''), scope)) build(n.childNodes, scope, out);
        continue;
      }
      if (tag === 'sc-for') {
        var list = lookup((n.getAttribute('list') || '').replace(/[{}]/g, ''), scope) || [];
        var as = n.getAttribute('as') || 'item';
        for (var k = 0; k < list.length; k++) {
          var sub = Object.create(scope); sub[as] = list[k]; sub.$index = k;
          build(n.childNodes, sub, out);
        }
        continue;
      }
      var el = n.namespaceURI === 'http://www.w3.org/2000/svg'
        ? document.createElementNS(n.namespaceURI, n.tagName)
        : document.createElement(tag);
      for (var a = 0; a < n.attributes.length; a++) {
        var at = n.attributes[a], name = at.name, val = at.value;
        if (name.indexOf('hint-') === 0) continue;
        if (name === 'onclick') {
          var m = WHOLE.exec(val);
          el.__click = m ? lookup(m[1], scope) : null;
          continue;
        }
        el.setAttribute(name, interp(val, scope));
      }
      var kids = [];
      build(n.childNodes, scope, kids);
      for (var c = 0; c < kids.length; c++) el.appendChild(kids[c]);
      out.push(el);
    }
    return out;
  }

  // Patch live DOM children of `parent` to match `next` (array of new nodes).
  function patch(parent, next) {
    var old = Array.prototype.slice.call(parent.childNodes);
    for (var i = 0; i < next.length; i++) {
      var o = old[i], n = next[i];
      if (!o) { parent.appendChild(n); continue; }
      if (o.nodeType !== n.nodeType || (o.nodeType === 1 && o.tagName !== n.tagName)) { parent.replaceChild(n, o); continue; }
      if (o.nodeType === 3) { if (o.data !== n.data) o.data = n.data; continue; }
      // same element: sync attributes
      var na = n.attributes, oa = o.attributes, j;
      for (j = oa.length - 1; j >= 0; j--) if (!n.hasAttribute(oa[j].name)) o.removeAttribute(oa[j].name);
      for (j = 0; j < na.length; j++) {
        if (o.getAttribute(na[j].name) !== na[j].value) {
          if (na[j].name === 'value' && o.localName === 'input') continue; // keep what the person typed
          o.setAttribute(na[j].name, na[j].value);
        }
      }
      o.__click = n.__click;
      patch(o, Array.prototype.slice.call(n.childNodes));
    }
    for (var r = old.length - 1; r >= next.length; r--) parent.removeChild(old[r]);
  }

  var comp, tpl, root, queued = false;
  function render() {
    queued = false;
    var vals = comp.renderVals();
    patch(root, build(tpl.content.childNodes, vals, []));
    window.__vegaVals = vals;
  }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(render); } }

  function haptic() { try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {} }

  window.VegaApp = {
    start: function (props) {
      tpl = document.getElementById('screens');
      root = document.getElementById('app');
      comp = new window.Component(props);
      root.addEventListener('click', function (e) {
        var t = e.target;
        while (t && t !== root) {
          if (t.__click) { e.preventDefault(); t.__click(e); return; }
          if (t.localName === 'a' && t.getAttribute('href') === '#') { e.preventDefault(); haptic(); return; }
          t = t.parentNode;
        }
      });
      render();
      return comp;
    },
    render: render
  };
})();
