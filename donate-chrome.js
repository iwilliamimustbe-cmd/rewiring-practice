(function () {
  var SUPPORT = "Support The Empty Branch with a donation of any amount.";
  var BUTTON = "Water the Branch · Donate";
  var COMING = "Donations coming soon";
  var config = document.getElementById("donate-config");
  var raw = (config && config.getAttribute("data-donate-url") || "").trim();
  var href = null;
  try {
    var parsed = new URL(raw);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") href = parsed.toString();
  } catch (e) {}

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (text) node.textContent = text;
    return node;
  }

  var bar = el("div", { class: "top-bar" });
  var left = document.createElement("div");
  left.style.display = "flex";
  left.style.gap = "16px";
  left.style.alignItems = "center";
  var home = el("a", { href: "./index.html" }, "Rewiring practice");
  home.style.color = "#f4f0e6";
  var about = el("a", { href: "./about.html" }, "About the Empty");
  var buy = el("a", { href: "./buy.html" }, "Self-Hypnosis · $19.99/mo");
  left.appendChild(home);
  left.appendChild(about);
  left.appendChild(buy);
  bar.appendChild(left);

  var right = document.createElement("div");
  right.style.display = "flex";
  right.style.flexWrap = "wrap";
  right.style.gap = "12px";
  right.style.alignItems = "center";
  if (href) {
    right.appendChild(el("p", { class: "support" }, SUPPORT));
    var btn = el("a", { class: "donate-btn", href: href, target: "_blank", rel: "noopener noreferrer" }, BUTTON);
    right.appendChild(btn);
  }
  bar.appendChild(right);

  var style = document.createElement("style");
  style.textContent = ".top-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;border-bottom:1px solid #3a403a;background:#1c211c;font:600 14px/1.5 Figtree,system-ui,sans-serif}.top-bar a{color:#e4b15a;text-decoration:none}.donate-btn{display:inline-block;padding:8px 14px;border-radius:10px;background:#e4b15a;color:#1c1408;font-weight:700;text-decoration:none}.support{margin:0;color:#cfc8b8;font-size:14px;font-weight:400}";
  document.head.appendChild(style);

  var mount = document.getElementById("site-chrome");
  if (mount) mount.replaceWith(bar);
  else document.body.insertBefore(bar, document.body.firstChild);

  var panel = document.getElementById("donate-panel");
  if (panel) {
    if (href) {
      panel.appendChild(el("p", { class: "support" }, SUPPORT));
      var pageBtn = el("a", { class: "donate-btn", href: href, target: "_blank", rel: "noopener noreferrer" }, BUTTON);
      pageBtn.style.marginTop = "12px";
      panel.appendChild(pageBtn);
    } else {
      panel.appendChild(el("p", { class: "support" }, COMING));
    }
  }
})();
