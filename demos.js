(() => {
  'use strict';

  const $ = selector => document.querySelector(selector);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const t = (zh, en) => document.documentElement.dataset.lang === 'zh' ? zh : en;
  const shots = {
    'combo-transfer': ['键鼠与快传', 'Trackpad and transfer'],
    'file-inbox': ['文件收件箱', 'File inbox'],
    'ppt-laser': ['演讲控制台', 'Presenter controls'],
    'screen-annotation': ['实时屏幕批注', 'Live annotation'],
    whiteboard: ['灵感白板', 'Whiteboard'],
    'agent-theme': ['定制编码面板', 'Custom coding panel'],
    'panels-hub': ['面板中心', 'Panel library'],
    'app-autoswitch': ['自动切换规则', 'Switching rules'],
    'ble-pairing-guide': ['蓝牙配对指南', 'Bluetooth pairing guide'],
    'ble-connections': ['双链路设备中心', 'Dual connection manager'],
    companion: ['Mac 伴侣', 'Mac Companion'],
    'pairing-qr': ['Mac 伴侣 · 扫码配对示例', 'Mac Companion · Sample pairing code'],
    'ppt-overlay': ['Keynote · 观众视角', 'Keynote · Audience view'],
    'whiteboard-paste': ['Mac · 贴入白板批注', 'Mac · Pasted markup']
  };

  function motion(element, frames, duration = 360) {
    element.getAnimations().forEach(animation => animation.cancel());
    if (!reduced.matches) element.animate(frames, { duration, easing: 'ease-out' });
  }
  function reveal(element) {
    motion(element, [{ opacity: .5, transform: 'translateY(7px) scale(.98)' }, { opacity: 1, transform: 'none' }]);
  }
  function label(button) {
    const description = t(...shots[button.dataset.shot]);
    button.querySelector('img').alt = description;
    button.setAttribute('aria-label', t('放大查看：', 'Enlarge: ') + description);
    button.setAttribute('aria-haspopup', 'dialog');
  }
  function changeShot(selector, key) {
    const button = $(selector);
    if (button.dataset.shot === key) return;
    const img = button.querySelector('img');
    const prefix = button.classList.contains('phone') ? 'pro-' : 'desktop-mac-';
    button.dataset.shot = key;
    label(button);
    img.onload = () => reveal(img);
    img.src = `./assets/screenshots/${prefix}${key}.png`;
  }

  const dialog = $('#lightbox');
  const viewport = $('.zoom-view');
  document.querySelectorAll('[data-shot]').forEach(button => {
    button.addEventListener('click', () => {
      const img = new Image();
      img.src = button.querySelector('img').src;
      img.alt = t(...shots[button.dataset.shot]);
      viewport.replaceChildren(img);
      $('#caption').textContent = img.alt;
      dialog.showModal();
    });
  });
  $('#lightbox button').onclick = () => dialog.close();
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && dialog.open) {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
    if (event.target.tagName === 'IMG') zoom(event.offsetX, event.offsetY);
  });
  function zoom(offsetX, offsetY) {
    const img = viewport.firstElementChild;
    const x = offsetX / img.width;
    const y = offsetY / img.height;
    viewport.classList.toggle('large');
    viewport.scrollTo(x * img.width - viewport.clientWidth / 2, y * img.height - viewport.clientHeight / 2);
  }
  viewport.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    const img = viewport.firstElementChild;
    zoom(img.width / 2, img.height / 2);
  });
  dialog.addEventListener('close', () => {
    viewport.classList.remove('large');
    viewport.replaceChildren();
  });

  function showcase(mode) {
    const desktops = {
      'combo-transfer': 'companion', 'ppt-laser': 'ppt-overlay', whiteboard: 'whiteboard-paste',
      'agent-theme': 'companion', 'ble-connections': 'pairing-qr'
    };
    changeShot('.hardware .phone', mode);
    changeShot('.laptop-scene', desktops[mode]);
    $('.signal span').textContent = ({ 'agent-theme': 'Agent', whiteboard: '⌘ V', 'ble-connections': 'mTLS' })[mode] || '120 Hz';
    reveal($('.signal'));
  }

  const pairing = $('#pairing');
  function links(mode) {
    pairing.setAttribute('aria-pressed', mode === 'qr');
    changeShot('#links .phone', ['ble', 'qr'].includes(mode) ? 'ble-pairing-guide' : 'ble-connections');
    changeShot('#links .capture', mode === 'qr' ? 'pairing-qr' : 'companion');
    reveal($('#links .host-screen'));
  }
  pairing.onclick = () => select('links', $('#links').dataset.state === 'qr' ? 'dual' : 'qr');

  function transfer(mode, animate = true) {
    const flows = {
      ocr: [t('文档扫描 · OCR\n季度增长报告：Q4 同比增长 148%｜', 'Scan · OCR\nQuarterly report: Q4 grew 148% YoY |'), t('已贴入文档', 'Pasted into document')],
      drop: ['', t('PDF 已送达收件箱', 'PDF delivered to inbox')],
      clip: [t('剪贴板 ⇄ Clipboard\n周五 14:00 · 设计评审', 'Clipboard ⇄ iPhone\nFriday 14:00 · Design review'), t('已双向同步', 'Synced both ways')],
      media: ['Voice Memo.m4a\nKeynote.mp4', t('已接收录音和视频', 'Audio and video received')]
    };
    const [content, status] = flows[mode];
    $('.receipt').textContent = content;
    $('#transfer .result').textContent = status;
    if (!animate) return;
    changeShot('#transfer .phone', mode === 'drop' ? 'file-inbox' : 'combo-transfer');
    const start = { transform: 'translateX(-22cqw) scale(.75)', opacity: 0 };
    const end = { transform: 'translateX(15cqw) scale(.75)', opacity: 0 };
    const mid = { transform: 'none', opacity: 1 };
    const frames = mode === 'drop' ? [start, mid, end] : [end, mid, start];
    if (mode === 'clip') frames.push(mid, end);
    motion($('.route i'), frames, mode === 'clip' ? 1050 : 680);
    motion($('#transfer .result'), [{ opacity: 0 }, { opacity: 0, offset: .65 }, { opacity: 1, transform: 'translateY(0)' }], 930);
    reveal($('.receipt'));
  }

  function board(mode, animate = true) {
    const steps = {
      capture: ['.window', '已抓取单个窗口', 'Window captured'],
      mark: ['.markup', '已标注 2 处修改', 'Two changes marked'],
      paste: ['.capture', '⌘ V · 高清批注已贴入评审', '⌘ V · Pasted into design review']
    };
    const [active, zh, en] = steps[mode];
    $('#board .result').textContent = t(zh, en);
    if (animate) reveal($(`#board ${active}`));
  }

  const deck = $('.preview-deck');
  let generation;
  function agent(mode, animate = true) {
    clearTimeout(generation);
    const result = $('#agent .result');
    const keys = {
      ocean: ['⌘ ⇧ P', '🚀', '⌥ ⇧ F', '⌘ S', '⌘ C', '⌘ V'],
      cyber: ['00:04', '✂', '⌘ B', '◀◀', '▶', '▶▶'],
      minimal: ['◀', '▶', 'Esc', 'F5', 'B', '•']
    };
    function finish() {
      result.textContent = t('面板已生成', 'Panel generated');
      deck.querySelectorAll('b').forEach((key, i) => {
        key.textContent = keys[mode][i];
        if (animate) reveal(key);
      });
    }
    if (!animate || reduced.matches) return finish();
    result.textContent = t('正在编排按键…', 'Building keys…');
    motion(deck, [{ opacity: .35, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], 650);
    generation = setTimeout(finish, 600);
  }

  const slide = $('.slide');
  const strokes = $('.strokes');
  const presenter = $('#presenter');
  const beam = $('.beam');
  const lens = $('.lens');
  const compareSlide = $('#compare-slide');
  let x = 685, y = 140, stroke, pointer;

  // All input is mapped to the same 800 × 450 space as the slide artwork.
  function point(nextX, nextY) {
    x = Math.max(0, Math.min(800, nextX));
    y = Math.max(0, Math.min(450, nextY));
    const position = `translate(${x / 8}cqw, ${y / 8}cqw) translate(-50%, -50%)`;
    beam.style.transform = position;
    lens.style.transform = position;
    lens.firstElementChild.style.transform = `translate(${-x / 4}cqw, ${-y / 4}cqw)`;
    if (stroke) {
      const p = slide.querySelector('svg').createSVGPoint();
      p.x = x;
      p.y = y;
      stroke.points.appendItem(p);
    }
  }
  function finishStroke() {
    if (!stroke) return;
    const line = stroke;
    stroke = null;
    setTimeout(() => {
      motion(line, [{ opacity: 1 }, { opacity: 0 }], 420);
      setTimeout(() => line.remove(), reduced.matches ? 0 : 410);
    }, 3000);
  }
  function startStroke() {
    finishStroke();
    stroke = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    strokes.appendChild(stroke);
    point(x, y);
    point(x + .01, y);
  }
  function fromPointer(event) {
    const rect = slide.getBoundingClientRect();
    point((event.clientX - rect.left) * 800 / rect.width, (event.clientY - rect.top) * 450 / rect.height);
  }
  slide.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    pointer = event.pointerId;
    slide.setPointerCapture(pointer);
    fromPointer(event);
    if (presenter.dataset.state === 'ink') startStroke();
  });
  slide.addEventListener('pointermove', event => {
    if (event.isPrimary && (pointer == null || pointer === event.pointerId)) fromPointer(event);
  });
  slide.addEventListener('lostpointercapture', event => {
    if (event.pointerId !== pointer) return;
    pointer = null;
    finishStroke();
  });
  slide.addEventListener('blur', finishStroke);
  slide.addEventListener('keydown', event => {
    const directions = { ArrowUp: [0,-12], ArrowDown: [0,12], ArrowLeft: [-12,0], ArrowRight: [12,0] };
    if (event.key === ' ' && presenter.dataset.state === 'ink') {
      event.preventDefault();
      if (!event.repeat) stroke ? finishStroke() : startStroke();
    } else if (directions[event.key]) {
      event.preventDefault();
      const [dx, dy] = directions[event.key];
      point(x + dx, y + dy);
    }
  });
  function present(mode) {
    finishStroke();
    compareSlide.setAttribute('aria-pressed', mode === 'screens');
    changeShot('.presenter-phone .phone', ['laser','spot'].includes(mode) ? 'ppt-laser' : 'screen-annotation');
  }
  compareSlide.onclick = () => select('presenter', presenter.dataset.state === 'screens' ? 'laser' : 'screens');
  point(x, y);

  const apps = {
    keynote: ['Keynote', 'Keynote', 'ppt-laser', '影音演示', 'Presenter'],
    vscode: ['VS Code', 'VS Code', 'agent-theme', '编码宏', 'Coding macros'],
    finder: ['Finder', 'Finder', 'combo-transfer', '键鼠一体', 'Trackpad'],
    review: ['设计评审', 'Design review', 'whiteboard', '灵感白板', 'Whiteboard']
  };
  const autoplay = $('#autoplay');
  const switcher = $('#switcher');
  let interval, debounce;
  function switchApp(mode, animate = true) {
    clearTimeout(debounce);
    const [zh, en, key, panelZh, panelEn] = apps[mode];
    $('.desktop .menubar b').textContent = $('.desktop .bar b').textContent = t(zh, en);
    const capsule = $('.capsule');
    function sync() {
      changeShot('.switch-phone .phone', key);
      $('.binding').textContent = `${t(zh, en)} → ${t(panelZh, panelEn)}`;
      capsule.textContent = t(`已随「${zh}」切换至「${panelZh}」`, `${en} → ${panelEn}`);
      if (!animate) return;
      if (reduced.matches) {
        capsule.style.opacity = '1';
        debounce = setTimeout(() => capsule.style.opacity = '', 2200);
      } else {
        motion(capsule, [
          { opacity: 0, transform: 'translateY(-9px)' }, { opacity: 1, transform: 'none', offset: .12 },
          { opacity: 1, offset: .84 }, { opacity: 0, transform: 'translateY(-4px)' }
        ], 2300);
      }
    }
    capsule.style.opacity = '';
    if (!animate) return sync();
    reveal($('.desktop .window'));
    debounce = setTimeout(sync, 150);
  }
  function play(enabled) {
    clearInterval(interval);
    autoplay.setAttribute('aria-pressed', enabled);
    if (!enabled) return;
    const order = Object.keys(apps);
    interval = setInterval(() => {
      if (document.hidden || dialog.open) return;
      const bounds = switcher.getBoundingClientRect();
      if (bounds.top >= innerHeight || bounds.bottom <= 0) return;
      select('switcher', order[(order.indexOf(switcher.dataset.state) + 1) % order.length]);
    }, 3500);
  }
  autoplay.onclick = () => play(autoplay.getAttribute('aria-pressed') !== 'true');

  const actions = { showcase, links, transfer, presenter: present, board, agent, switcher: switchApp };
  function select(name, mode) {
    const group = $(`[data-select="${name}"]`);
    group.closest('[data-state]').dataset.state = mode;
    const selected = mode === 'qr' ? 'dual' : mode;
    group.querySelectorAll('button').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.mode === selected));
    group.querySelectorAll('.explanation > span').forEach(item => item.hidden = item.dataset.for !== selected);
    actions[name](mode);
  }
  document.querySelectorAll('[data-select]').forEach(group => {
    // Keep the controls in place on small screens by sharing one description row.
    if (group.classList.contains('choices')) {
      const description = document.createElement('p');
      description.className = 'explanation';
      description.setAttribute('role', 'status');
      group.querySelectorAll('button').forEach(button => {
        const text = document.createElement('span');
        text.dataset.for = button.dataset.mode;
        text.hidden = button.getAttribute('aria-pressed') !== 'true';
        text.append(...Array.from(button.querySelector('small').children, node => node.cloneNode(true)));
        description.append(text);
      });
      group.append(description);
    }
    group.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (group.dataset.select === 'switcher') play(false);
      select(group.dataset.select, button.dataset.mode);
    });
  });
  function translate() {
    document.querySelectorAll('[data-shot]').forEach(label);
    // SVG <use> instances can't match the ancestor language selectors in styles.css.
    $('#slide-title').textContent = t('季度增长报告', 'Quarterly growth');
    $('#slide-subtitle').textContent = t('Q4 · 同比增长', 'Q4 · Year over year');
    slide.setAttribute('aria-label', t('交互式季度增长报告幻灯片', 'Interactive quarterly growth slide'));
    board($('#board').dataset.state, false);
    transfer($('#transfer').dataset.state, false);
    agent($('#agent').dataset.state, false);
    switchApp(switcher.dataset.state, false);
  }
  new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
  translate();

  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('enter');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px 45px' });
    document.querySelectorAll('.story, .theater, .extras, .section').forEach(section => observer.observe(section));
  }
})();
