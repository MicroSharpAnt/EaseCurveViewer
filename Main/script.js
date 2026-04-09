function easeOutBounce(t) {
  const n1 = 7.5625;
  const d1 = 2.75;
  if (t < 1 / d1) return n1 * t * t;
  if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
  if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
  return n1 * (t -= 2.625 / d1) * t + 0.984375;
}

const easings = [
  { key: "inSine", name: "Ease In Sine", formula: "f(t)=1-cos((tπ)/2)", fn: (t) => 1 - Math.cos((t * Math.PI) / 2), usages: ["轻柔起步", "淡入开场", "微动效启动"] },
  { key: "outSine", name: "Ease Out Sine", formula: "f(t)=sin((tπ)/2)", fn: (t) => Math.sin((t * Math.PI) / 2), usages: ["平滑收尾", "弹窗到位", "按钮反馈结束"] },
  { key: "inOutSine", name: "Ease In Out Sine", formula: "f(t)=-(cos(πt)-1)/2", fn: (t) => -(Math.cos(Math.PI * t) - 1) / 2, usages: ["通用过渡", "模块位移", "循环节奏动画"] },

  { key: "inQuad", name: "Ease In Quad", formula: "f(t)=t²", fn: (t) => t * t, usages: ["明显慢启动", "强调蓄力", "进场预备动作"] },
  { key: "outQuad", name: "Ease Out Quad", formula: "f(t)=1-(1-t)²", fn: (t) => 1 - (1 - t) * (1 - t), usages: ["快速到位", "自然减速", "常见出场动画"] },
  { key: "inOutQuad", name: "Ease In Out Quad", formula: "前半加速后半减速", fn: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2), usages: ["默认首选", "页面切换", "位移动画"] },

  { key: "inCubic", name: "Ease In Cubic", formula: "f(t)=t³", fn: (t) => t * t * t, usages: ["更强蓄力感", "游戏起跑", "强调启动过程"] },
  { key: "outCubic", name: "Ease Out Cubic", formula: "f(t)=1-(1-t)³", fn: (t) => 1 - Math.pow(1 - t, 3), usages: ["卡片入场", "回到顶部", "提示出现"] },
  { key: "inOutCubic", name: "Ease In Out Cubic", formula: "三次对称缓动", fn: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), usages: ["中距离移动", "标签切换", "内容展开"] },

  { key: "inQuart", name: "Ease In Quart", formula: "f(t)=t⁴", fn: (t) => t * t * t * t, usages: ["强烈慢启动", "高强调入场", "重动效开头"] },
  { key: "outQuart", name: "Ease Out Quart", formula: "f(t)=1-(1-t)⁴", fn: (t) => 1 - Math.pow(1 - t, 4), usages: ["快速进入后缓停", "弹层出现", "大卡片切换"] },
  { key: "inOutQuart", name: "Ease In Out Quart", formula: "四次对称缓动", fn: (t) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2), usages: ["更顺滑过渡", "页面块切换", "流程步骤动画"] },

  { key: "inQuint", name: "Ease In Quint", formula: "f(t)=t⁵", fn: (t) => t * t * t * t * t, usages: ["极慢启动", "明显蓄力", "强表现动效"] },
  { key: "outQuint", name: "Ease Out Quint", formula: "f(t)=1-(1-t)⁵", fn: (t) => 1 - Math.pow(1 - t, 5), usages: ["迅速到位", "丝滑收尾", "界面焦点动画"] },
  { key: "inOutQuint", name: "Ease In Out Quint", formula: "五次对称缓动", fn: (t) => (t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2), usages: ["高品质过渡", "长距离位移", "高级感动效"] },

  { key: "inExpo", name: "Ease In Expo", formula: "f(t)=2^(10t-10)", fn: (t) => (t === 0 ? 0 : Math.pow(2, 10 * t - 10)), usages: ["极慢开头后爆发", "冲刺启动", "强调突进"] },
  { key: "outExpo", name: "Ease Out Expo", formula: "f(t)=1-2^(-10t)", fn: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)), usages: ["快速完成再停稳", "通知出现", "收尾干净"] },
  {
    key: "inOutExpo",
    name: "Ease In Out Expo",
    formula: "指数型前后缓动",
    fn: (t) => {
      if (t === 0) return 0;
      if (t === 1) return 1;
      return t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2;
    },
    usages: ["强对比节奏", "大场景切换", "品牌动效"],
  },

  { key: "inCirc", name: "Ease In Circ", formula: "f(t)=1-√(1-t²)", fn: (t) => 1 - Math.sqrt(1 - t * t), usages: ["圆弧感起步", "自然物理感", "柔和启动"] },
  { key: "outCirc", name: "Ease Out Circ", formula: "f(t)=√(1-(t-1)²)", fn: (t) => Math.sqrt(1 - Math.pow(t - 1, 2)), usages: ["圆弧感收尾", "自然减速", "视觉舒适"] },
  {
    key: "inOutCirc",
    name: "Ease In Out Circ",
    formula: "圆弧型前后缓动",
    fn: (t) => (t < 0.5 ? (1 - Math.sqrt(1 - Math.pow(2 * t, 2))) / 2 : (Math.sqrt(1 - Math.pow(-2 * t + 2, 2)) + 1) / 2),
    usages: ["自然过渡", "组件位移", "低突兀动效"],
  },

  {
    key: "inBack",
    name: "Ease In Back",
    formula: "先轻微反向再前进",
    fn: (t) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return c3 * t * t * t - c1 * t * t;
    },
    usages: ["起步回拉", "拖拽释放", "准备动作强调"],
  },
  {
    key: "outBack",
    name: "Ease Out Back",
    formula: "到终点后轻微回弹",
    fn: (t) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    },
    usages: ["卡片入场", "按钮反馈", "强化活力感"],
  },
  {
    key: "inOutBack",
    name: "Ease In Out Back",
    formula: "前后都带回拉/回弹",
    fn: (t) => {
      const c1 = 1.70158;
      const c2 = c1 * 1.525;
      return t < 0.5
        ? (Math.pow(2 * t, 2) * ((c2 + 1) * 2 * t - c2)) / 2
        : (Math.pow(2 * t - 2, 2) * ((c2 + 1) * (2 * t - 2) + c2) + 2) / 2;
    },
    usages: ["趣味过渡", "组件进出场", "需要动感反馈"],
  },

  {
    key: "inElastic",
    name: "Ease In Elastic",
    formula: "弹性震荡后加速前进",
    fn: (t) => {
      if (t === 0) return 0;
      if (t === 1) return 1;
      const c4 = (2 * Math.PI) / 3;
      return -Math.pow(2, 10 * t - 10) * Math.sin((t * 10 - 10.75) * c4);
    },
    usages: ["趣味开场", "娱乐化动效", "弹性质感强调"],
  },
  {
    key: "outElastic",
    name: "Ease Out Elastic",
    formula: "衰减振荡到终点",
    fn: (t) => {
      if (t === 0) return 0;
      if (t === 1) return 1;
      const c4 = (2 * Math.PI) / 3;
      return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
    },
    usages: ["品牌动效", "视觉强调", "高活力反馈"],
  },
  {
    key: "inOutElastic",
    name: "Ease In Out Elastic",
    formula: "前后双向弹性震荡",
    fn: (t) => {
      if (t === 0) return 0;
      if (t === 1) return 1;
      const c5 = (2 * Math.PI) / 4.5;
      return t < 0.5
        ? -(Math.pow(2, 20 * t - 10) * Math.sin((20 * t - 11.125) * c5)) / 2
        : (Math.pow(2, -20 * t + 10) * Math.sin((20 * t - 11.125) * c5)) / 2 + 1;
    },
    usages: ["夸张过渡", "游戏化界面", "动效展示页"],
  },

  { key: "inBounce", name: "Ease In Bounce", formula: "反向弹跳进入", fn: (t) => 1 - easeOutBounce(1 - t), usages: ["掉落前抬升感", "趣味启动", "奖励预热"] },
  { key: "outBounce", name: "Ease Out Bounce", formula: "分段弹跳衰减", fn: (t) => easeOutBounce(t), usages: ["奖励落地", "成就提示", "活泼反馈"] },
  { key: "inOutBounce", name: "Ease In Out Bounce", formula: "前后双向弹跳", fn: (t) => (t < 0.5 ? (1 - easeOutBounce(1 - 2 * t)) / 2 : (1 + easeOutBounce(2 * t - 1)) / 2), usages: ["趣味切换", "互动引导", "强视觉反馈"] },
];

const curveListEl = document.getElementById("curveList");
const curveCountEl = document.getElementById("curveCount");
const introDetailsContentEl = document.getElementById("introDetailsContent");
const curveNameEl = document.getElementById("curveName");
const curveFormulaEl = document.getElementById("curveFormula");
const mainCurvePathEl = document.getElementById("mainCurvePath");
const usageListEl = document.getElementById("usageList");
const playBtn = document.getElementById("playBtn");
const durationRange = document.getElementById("durationRange");
const durationLabel = document.getElementById("durationLabel");
const timelineRange = document.getElementById("timelineRange");
const timelineLabel = document.getElementById("timelineLabel");
const positionDotForward = document.getElementById("positionDotForward");
const positionDotBackward = document.getElementById("positionDotBackward");
const sizeBoxGrow = document.getElementById("sizeBoxGrow");
const sizeBoxShrink = document.getElementById("sizeBoxShrink");
const opacityBoxGrow = document.getElementById("opacityBoxGrow");
const opacityBoxFade = document.getElementById("opacityBoxFade");
const curveCursorEl = document.getElementById("curveCursor");
const cursorVLineEl = document.getElementById("cursorVLine");
const cursorHLineEl = document.getElementById("cursorHLine");
const curveYValueEl = document.getElementById("curveYValue");
const sizeMinInput = document.getElementById("sizeMinInput");
const sizeMaxInput = document.getElementById("sizeMaxInput");
const opacityMinInput = document.getElementById("opacityMinInput");
const opacityMaxInput = document.getElementById("opacityMaxInput");
const trackEl = document.querySelector(".track");
const positionValueEl = document.getElementById("positionValue");
const sizeValueEl = document.getElementById("sizeValue");
const opacityValueEl = document.getElementById("opacityValue");
const positionBarEl = document.getElementById("positionBar");
const sizeBarEl = document.getElementById("sizeBar");
const opacityBarEl = document.getElementById("opacityBar");

let current = easings[0];
let rafId = 0;
let currentProgress = 0;

const chartFrame = {
  left: 36,
  right: 284,
  top: 24,
  bottom: 184,
};

async function loadIntroDetails() {
  if (!introDetailsContentEl) return;
  try {
    const response = await fetch("./intro-details.md", { cache: "no-cache" });
    if (!response.ok) throw new Error("failed to load intro details");
    const markdown = await response.text();
    introDetailsContentEl.innerHTML = markdownToHtml(markdown);
  } catch (_error) {
    if (window.location.protocol === "file:") {
      introDetailsContentEl.innerHTML = [
        "<p>说明加载失败：当前页面是通过 <code>file://</code> 直接打开，浏览器会拦截读取本地 Markdown 文件。</p>",
        "<p>请在项目目录启动本地服务后再访问，例如：</p>",
        "<p><code>python3 -m http.server 8000</code></p>",
        '<p>然后打开 <a href="http://localhost:8000" target="_blank" rel="noopener noreferrer">http://localhost:8000</a>。</p>',
      ].join("");
      return;
    }
    introDetailsContentEl.textContent = "说明加载失败，请检查 intro-details.md 文件是否存在，或确认服务器可访问该文件。";
  }
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatInlineMarkdown(text) {
  let output = escapeHtml(text);
  output = output.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  output = output.replace(/`([^`]+)`/g, "<code>$1</code>");
  output = output.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  output = output.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return output;
}

function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) {
      html.push("</ul>");
      inUl = false;
    }
    if (inOl) {
      html.push("</ol>");
      inOl = false;
    }
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) {
      closeLists();
      return;
    }

    if (line.startsWith("### ")) {
      closeLists();
      html.push(`<h3>${formatInlineMarkdown(line.slice(4))}</h3>`);
      return;
    }
    if (line.startsWith("## ")) {
      closeLists();
      html.push(`<h2>${formatInlineMarkdown(line.slice(3))}</h2>`);
      return;
    }
    if (line.startsWith("# ")) {
      closeLists();
      html.push(`<h1>${formatInlineMarkdown(line.slice(2))}</h1>`);
      return;
    }

    const ulMatch = line.match(/^- (.+)$/);
    if (ulMatch) {
      if (inOl) {
        html.push("</ol>");
        inOl = false;
      }
      if (!inUl) {
        html.push("<ul>");
        inUl = true;
      }
      html.push(`<li>${formatInlineMarkdown(ulMatch[1])}</li>`);
      return;
    }

    const olMatch = line.match(/^\d+\. (.+)$/);
    if (olMatch) {
      if (inUl) {
        html.push("</ul>");
        inUl = false;
      }
      if (!inOl) {
        html.push("<ol>");
        inOl = true;
      }
      html.push(`<li>${formatInlineMarkdown(olMatch[1])}</li>`);
      return;
    }

    closeLists();
    html.push(`<p>${formatInlineMarkdown(line)}</p>`);
  });

  closeLists();
  return html.join("");
}

function makePath(easeFn, width, height, padding) {
  const points = [];
  const left = padding;
  const bottom = height - padding;
  const drawableW = width - padding * 2;
  const drawableH = height - padding * 2;
  const step = 100;
  for (let i = 0; i <= step; i += 1) {
    const t = i / step;
    const x = left + t * drawableW;
    const y = bottom - easeFn(t) * drawableH;
    points.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return points.join(" ");
}

function createCurveItem(easing) {
  const item = document.createElement("button");
  item.type = "button";
  item.className = "curve-item";
  item.dataset.key = easing.key;
  item.innerHTML = `
    <div class="curve-title">
      <strong>${easing.name}</strong>
      <span>${easing.key}</span>
    </div>
    <svg class="mini-svg" viewBox="0 0 180 46" aria-hidden="true">
      <path class="mini-path" d="${makePath(easing.fn, 180, 46, 4)}"></path>
    </svg>
  `;
  item.addEventListener("click", () => selectEasing(easing.key));
  return item;
}

function renderList() {
  const frag = document.createDocumentFragment();
  easings.forEach((easing) => frag.appendChild(createCurveItem(easing)));
  curveListEl.appendChild(frag);
  curveCountEl.textContent = `${easings.length} 条`;
}

function updateUsage(usages) {
  usageListEl.innerHTML = "";
  usages.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    usageListEl.appendChild(li);
  });
}

function updateMainChart(easeFn) {
  mainCurvePathEl.setAttribute("d", makePath(easeFn, 320, 220, 36));
}

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function updateCurveCursor(progress, eased) {
  const drawableW = chartFrame.right - chartFrame.left;
  const drawableH = chartFrame.bottom - chartFrame.top;
  const x = chartFrame.left + progress * drawableW;
  const clampedYValue = clamp01(eased);
  const y = chartFrame.bottom - clampedYValue * drawableH;

  curveCursorEl.setAttribute("cx", x.toFixed(2));
  curveCursorEl.setAttribute("cy", y.toFixed(2));
  cursorVLineEl.setAttribute("x1", x.toFixed(2));
  cursorVLineEl.setAttribute("y1", chartFrame.bottom.toFixed(2));
  cursorVLineEl.setAttribute("x2", x.toFixed(2));
  cursorVLineEl.setAttribute("y2", y.toFixed(2));
  cursorHLineEl.setAttribute("x1", chartFrame.left.toFixed(2));
  cursorHLineEl.setAttribute("y1", y.toFixed(2));
  cursorHLineEl.setAttribute("x2", x.toFixed(2));
  cursorHLineEl.setAttribute("y2", y.toFixed(2));

  const textX = x > chartFrame.right - 84 ? x - 82 : x + 8;
  const textY = Math.max(chartFrame.top + 12, y - 8);
  curveYValueEl.setAttribute("x", textX.toFixed(2));
  curveYValueEl.setAttribute("y", textY.toFixed(2));
  curveYValueEl.textContent = `f(t)=${clampedYValue.toFixed(3)}`;
}

function highlightSelected(key) {
  const items = curveListEl.querySelectorAll(".curve-item");
  items.forEach((el) => {
    const isActive = el.dataset.key === key;
    el.classList.toggle("active", isActive);
    el.setAttribute("aria-pressed", String(isActive));
  });
}

function selectEasing(key) {
  const target = easings.find((easing) => easing.key === key);
  if (!target) return;
  current = target;
  curveNameEl.textContent = target.name;
  curveFormulaEl.textContent = target.formula;
  updateMainChart(target.fn);
  updateUsage(target.usages);
  highlightSelected(key);
  currentProgress = 0;
  const ranges = normalizeRanges();
  applyStateAtProgress(0, ranges);
}

function normalizeRanges() {
  const parsedSizeMin = Number(sizeMinInput.value);
  const parsedSizeMax = Number(sizeMaxInput.value);
  const parsedOpacityMin = Number(opacityMinInput.value);
  const parsedOpacityMax = Number(opacityMaxInput.value);

  let sizeMin = Number.isFinite(parsedSizeMin) ? parsedSizeMin : 0;
  let sizeMax = Number.isFinite(parsedSizeMax) ? parsedSizeMax : 1;
  let opacityMin = Number.isFinite(parsedOpacityMin) ? parsedOpacityMin : 0;
  let opacityMax = Number.isFinite(parsedOpacityMax) ? parsedOpacityMax : 1;

  sizeMin = Math.min(3, Math.max(0, sizeMin));
  sizeMax = Math.min(3, Math.max(0, sizeMax));
  opacityMin = Math.min(1, Math.max(0, opacityMin));
  opacityMax = Math.min(1, Math.max(0, opacityMax));

  if (sizeMax <= sizeMin) sizeMax = Math.min(3, sizeMin + 0.05);
  if (opacityMax <= opacityMin) opacityMax = Math.min(1, opacityMin + 0.05);

  sizeMinInput.value = sizeMin.toFixed(2);
  sizeMaxInput.value = sizeMax.toFixed(2);
  opacityMinInput.value = opacityMin.toFixed(2);
  opacityMaxInput.value = opacityMax.toFixed(2);

  return { sizeMin, sizeMax, opacityMin, opacityMax };
}

function updateMetrics({ xPx, scale, opacity, xPercent, sizeMin, sizeMax, opacityMin, opacityMax }) {
  const sizePx = 80 * scale;
  positionValueEl.textContent = `${xPx.toFixed(1)}px (${(xPercent * 100).toFixed(1)}%)`;
  sizeValueEl.textContent = `${sizePx.toFixed(1)}px (${scale.toFixed(2)}x)`;
  opacityValueEl.textContent = opacity.toFixed(2);

  const positionPercent = Math.max(0, Math.min(100, xPercent * 100));
  positionBarEl.style.width = `${positionPercent.toFixed(2)}%`;
  const sizePercent = ((scale - sizeMin) / (sizeMax - sizeMin)) * 100;
  sizeBarEl.style.width = `${Math.max(0, Math.min(100, sizePercent)).toFixed(2)}%`;
  const opacityPercent = ((opacity - opacityMin) / (opacityMax - opacityMin)) * 100;
  opacityBarEl.style.width = `${Math.max(0, Math.min(100, opacityPercent)).toFixed(2)}%`;
}

function setTimelineUI(progress) {
  const clamped = clamp01(progress);
  timelineRange.value = String(Math.round(clamped * 1000));
  const duration = Number(durationRange.value);
  timelineLabel.textContent = `t=${clamped.toFixed(3)} (${Math.round(clamped * duration)}ms)`;
}

function applyStateAtProgress(progress, ranges) {
  const safeProgress = clamp01(progress);
  currentProgress = safeProgress;
  const fn = current.fn;
  const eased = fn(safeProgress);
  const dotSize = 22;
  const trackWidth = trackEl.clientWidth - dotSize;
  const sizeDelta = ranges.sizeMax - ranges.sizeMin;
  const opacityDelta = ranges.opacityMax - ranges.opacityMin;

  const xPx = trackWidth * eased;
  const xPxReverse = trackWidth * (1 - eased);
  positionDotForward.style.transform = `translate(${xPx.toFixed(2)}px, -50%)`;
  positionDotBackward.style.transform = `translate(${xPxReverse.toFixed(2)}px, -50%)`;

  const scale = ranges.sizeMin + eased * sizeDelta;
  const scaleReverse = ranges.sizeMax - eased * sizeDelta;
  const opacity = ranges.opacityMin + eased * opacityDelta;
  const opacityReverse = ranges.opacityMax - eased * opacityDelta;
  sizeBoxGrow.style.transform = `scale(${scale.toFixed(3)})`;
  sizeBoxShrink.style.transform = `scale(${scaleReverse.toFixed(3)})`;
  opacityBoxGrow.style.opacity = String(opacity);
  opacityBoxFade.style.opacity = String(opacityReverse);

  updateMetrics({
    xPx,
    scale,
    opacity,
    xPercent: eased,
    sizeMin: ranges.sizeMin,
    sizeMax: ranges.sizeMax,
    opacityMin: ranges.opacityMin,
    opacityMax: ranges.opacityMax,
  });
  updateCurveCursor(safeProgress, eased);
  setTimelineUI(safeProgress);
}

function stopPlayback() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
}

function runDemo() {
  stopPlayback();
  const ranges = normalizeRanges();
  applyStateAtProgress(currentProgress, ranges);
}

function playFromCurrentProgress() {
  stopPlayback();
  const ranges = normalizeRanges();
  let from = currentProgress;
  if (from >= 1) from = 0;
  currentProgress = from;
  const fullDuration = Number(durationRange.value);
  const remainingDuration = Math.max(16, fullDuration * (1 - from));
  const start = performance.now();

  const animate = (now) => {
    const elapsed = now - start;
    const ratio = Math.min(elapsed / remainingDuration, 1);
    const t = from + (1 - from) * ratio;
    applyStateAtProgress(t, ranges);

    if (ratio < 1) {
      rafId = requestAnimationFrame(animate);
    } else {
      rafId = 0;
    }
  };

  rafId = requestAnimationFrame(animate);
}

durationRange.addEventListener("input", () => {
  durationLabel.textContent = `${durationRange.value}ms`;
  setTimelineUI(currentProgress);
});

[sizeMinInput, sizeMaxInput, opacityMinInput, opacityMaxInput].forEach((input) => {
  input.addEventListener("input", runDemo);
});

timelineRange.addEventListener("input", () => {
  stopPlayback();
  const ranges = normalizeRanges();
  applyStateAtProgress(Number(timelineRange.value) / 1000, ranges);
});

playBtn.addEventListener("click", playFromCurrentProgress);

window.addEventListener("resize", () => {
  runDemo();
});

renderList();
selectEasing("outCubic");
loadIntroDetails();
