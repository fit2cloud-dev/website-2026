(function () {
  'use strict';
  const copyrightYear = document.querySelector('[data-copyright-year]');
  if (copyrightYear) {
    copyrightYear.textContent = '-' + new Date().getFullYear();
  }

  var openMenus = [];
  var menuIcons = {
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"></path>',
    news: '<path d="M4 22h16a2 2 0 0 0 2-2V4H8v16a2 2 0 0 1-4 0V6H2v14a2 2 0 0 0 2 2Z"></path><path d="M12 8h6"></path><path d="M12 12h6"></path><path d="M12 16h6"></path>',
    message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"></path><path d="M9.1 9a3 3 0 1 1 5.83 1c0 2-3 2-3 4"></path><path d="M12 17h.01"></path>',
    certificate: '<circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>',
    document: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"></path><path d="M14 2v6h6"></path><path d="M16 13H8"></path><path d="M16 17H8"></path>',
    presentation: '<path d="M2 3h20"></path><path d="M4 3v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3"></path><path d="m8 21 4-3 4 3"></path><path d="M8 10h.01"></path><path d="M12 10h.01"></path><path d="M16 10h.01"></path>'
  };
  var supportItems = [
    { label: '使用手册', href: 'https://docs.fit2cloud.com/maxkb/', icon: 'book' },
    { label: '产品动态', href: '/blog', icon: 'news' },
    { label: '论坛求助', href: 'https://bbs.fit2cloud.com/c/mk/11', icon: 'message' },
    { label: '培训认证', href: 'https://edu.fit2cloud.com/', icon: 'certificate' },
    { label: '技术白皮书', href: '/whitepaper/', icon: 'document' },
    { label: '如何向团队介绍 MaxKB?', href: 'https://fit2cloud.com/maxkb/download/introduce-maxkb_2026.pdf', icon: 'presentation' }
  ];

  function byText(nodes, text) {
    return Array.prototype.slice.call(nodes).find(function (node) {
      return node.textContent.trim() === text;
    });
  }

  function closeMenus(except) {
    openMenus.forEach(function (entry) {
      if (entry.menu === except) return;
      entry.menu.hidden = true;
      entry.button.setAttribute('aria-expanded', 'false');
      var icon = entry.button.querySelector('svg');
      if (icon) icon.style.transform = '';
    });
  }

  function createLink(item, className) {
    var link = document.createElement('a');
    link.href = item.href;
    link.className = className;
    if (item.icon && menuIcons[item.icon]) {
      link.classList.add('static-menu-link');
      var icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('fill', 'none');
      icon.setAttribute('stroke', 'currentColor');
      icon.setAttribute('stroke-width', '1.8');
      icon.setAttribute('stroke-linecap', 'round');
      icon.setAttribute('stroke-linejoin', 'round');
      icon.setAttribute('aria-hidden', 'true');
      icon.setAttribute('focusable', 'false');
      icon.setAttribute('class', 'static-menu-icon');
      icon.innerHTML = menuIcons[item.icon];
      var label = document.createElement('span');
      label.textContent = item.label;
      link.appendChild(icon);
      link.appendChild(label);
    } else {
      link.textContent = item.label;
    }
    if (/^https?:/i.test(item.href)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    return link;
  }

  function installDropdown(button, items) {
    if (!button || button.dataset.staticDropdown === 'ready') return;
    button.dataset.staticDropdown = 'ready';
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'true');
    button.setAttribute('aria-expanded', 'false');

    var container = button.parentElement;
    var menu = document.createElement('div');
    menu.dataset.staticDropdownMenu = 'true';
    menu.className = 'absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50';
    menu.hidden = true;
    items.forEach(function (item) {
      menu.appendChild(createLink(item, 'block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-primary'));
    });
    container.appendChild(menu);
    openMenus.push({ button: button, menu: menu });

    button.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      var shouldOpen = menu.hidden;
      closeMenus(menu);
      menu.hidden = !shouldOpen;
      button.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
      var icon = button.querySelector('svg');
      if (icon) icon.style.transform = shouldOpen ? 'rotate(180deg)' : '';
    });
  }

  function installHeader() {
    var header = document.querySelector('header.sticky');
    if (!header) return;

    header.querySelectorAll('a[href="/price"] > span').forEach(function (badge) {
      if (badge.textContent.trim() === '🔥') badge.remove();
    });

    var navigationButtons = header.querySelectorAll('nav button');
    installDropdown(byText(navigationButtons, '帮助与支持'), supportItems);

    var mobileButton = Array.prototype.slice.call(header.querySelectorAll('button')).find(function (button) {
      return button.classList.contains('lg:hidden') && button.textContent.trim() === '';
    });
    var headerContainer = header.querySelector('.container-custom');
    if (!mobileButton || !headerContainer || headerContainer.querySelector('[data-static-mobile-menu]')) return;

    mobileButton.type = 'button';
    mobileButton.setAttribute('aria-label', '打开导航菜单');
    mobileButton.setAttribute('aria-expanded', 'false');
    var mobileMenu = document.createElement('div');
    mobileMenu.dataset.staticMobileMenu = 'true';
    mobileMenu.className = 'lg:hidden border-t border-gray-100 py-4';
    mobileMenu.hidden = true;
    mobileMenu.innerHTML = '<div class="flex flex-col space-y-4">' +
      '<a href="/" class="text-gray-700 hover:text-primary transition-colors">首页</a>' +
      '<a href="/price" class="text-gray-700 hover:text-primary transition-colors">价格</a>' +
      '<a href="https://apps.fit2cloud.com/maxkb" target="_blank" rel="noopener noreferrer" class="text-gray-700 hover:text-primary transition-colors">工具市场</a>' +
      '<div><div class="text-gray-700 font-medium mb-2">帮助与支持</div><div class="pl-4 space-y-2" data-static-mobile-support></div></div>' +
      '<a href="https://space.bilibili.com/1538710292/lists/5307430" target="_blank" rel="noopener noreferrer" class="text-gray-700 hover:text-primary transition-colors">成功案例</a>' +
      '<a href="/contact" class="text-gray-700 hover:text-primary transition-colors">联系我们</a></div>';
    var mobileSupport = mobileMenu.querySelector('[data-static-mobile-support]');
    supportItems.forEach(function (item) {
      mobileSupport.appendChild(createLink(item, 'static-menu-link text-gray-600 hover:text-primary'));
    });
    headerContainer.appendChild(mobileMenu);
    mobileButton.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      mobileMenu.hidden = !mobileMenu.hidden;
      mobileButton.setAttribute('aria-expanded', mobileMenu.hidden ? 'false' : 'true');
    });
  }

  function installProductMenu() {
    var topProductsButton = byText(document.querySelectorAll('button'), '了解飞致云旗下开源产品');
    if (!topProductsButton || topProductsButton.dataset.staticDropdown === 'ready') return;
    var products = [
      ['1Panel', '现代化、开源的 Linux 面板', 'https://1panel.cn/'],
      ['Cordys CRM', '新一代的开源 AI CRM 系统', 'https://cordys.cn/'],
      ['MaxKB', '企业级智能体平台', 'https://maxkb.cn/'],
      ['JumpServer', '广受欢迎的开源堡垒机', 'https://jumpserver.org/'],
      ['DataEase', '人人可用的开源 BI 工具', 'https://dataease.cn/'],
      ['SQLBot', '基于大模型的开源智能问数系统', 'https://sqlbot.org/'],
      ['MeterSphere', '新一代的开源持续测试工具', 'https://www.fit2cloud.com/metersphere/index.html'],
      ['Halo', '强大易用的开源建站工具', 'https://halo.run/']
    ];
    var topContainer = topProductsButton.parentElement;
    var topMenu = document.createElement('div');
    topMenu.dataset.staticProductMenu = 'true';
    topMenu.className = 'absolute right-0 top-full mt-1 w-80 bg-white border border-gray-200 rounded-lg shadow-xl py-2 z-[9999]';
    topMenu.hidden = true;
    products.forEach(function (product) {
      var link = document.createElement('a');
      link.href = product[2];
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'block px-4 py-3 text-gray-800 hover:bg-gray-50 transition-colors duration-200 border-b border-gray-100 last:border-b-0';
      link.innerHTML = '<div class="flex flex-col"><span class="font-semibold text-blue-600 mb-1"></span><span class="text-sm text-gray-600"></span></div>';
      link.querySelectorAll('span')[0].textContent = product[0];
      link.querySelectorAll('span')[1].textContent = product[1];
      topMenu.appendChild(link);
    });
    topContainer.appendChild(topMenu);
    openMenus.push({ button: topProductsButton, menu: topMenu });
    topProductsButton.dataset.staticDropdown = 'ready';
    topProductsButton.type = 'button';
    topProductsButton.setAttribute('aria-haspopup', 'true');
    topProductsButton.setAttribute('aria-expanded', 'false');
    topProductsButton.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      var shouldOpen = topMenu.hidden;
      closeMenus(topMenu);
      topMenu.hidden = !shouldOpen;
      topProductsButton.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
      var icon = topProductsButton.querySelector('svg');
      if (icon) icon.style.transform = shouldOpen ? 'rotate(180deg)' : '';
    });
  }

  function installClosableWidgets() {
    ['购买咨询', '预约专家咨询'].forEach(function (label) {
      Array.prototype.slice.call(document.querySelectorAll('span')).forEach(function (span) {
        if (span.textContent.trim() !== label) return;
        var header = span.parentElement;
        var button = header && header.querySelector('button');
        if (!button || button.dataset.staticClose === 'ready') return;
        button.dataset.staticClose = 'ready';
        button.type = 'button';
        button.setAttribute('aria-label', '关闭' + label);
        button.addEventListener('click', function () {
          var widget = button.closest('.fixed') || button.closest('.office-consultation-float');
          if (widget) widget.hidden = true;
        });
      });
    });
    document.querySelectorAll('.office-consultation-close').forEach(function (button) {
      if (button.dataset.staticClose === 'ready') return;
      button.dataset.staticClose = 'ready';
      button.type = 'button';
      button.setAttribute('aria-label', '关闭预约专家咨询');
      button.addEventListener('click', function () {
        var widget = button.closest('.office-consultation-float');
        if (widget) widget.hidden = true;
      });
    });
  }

  function installPriceActions() {
    var actions = {
      '申请试用': 'https://jsj.top/f/wQsdOJ',
      '立即使用': 'https://community.fit2cloud.com/#/products/maxkb/information'
    };
    document.querySelectorAll('[data-static-component="Price"] button').forEach(function (button) {
      var url = actions[button.textContent.trim()];
      if (!url) return;
      button.type = 'button';
      button.addEventListener('click', function () {
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    });
  }

  function installScenarioTabs() {
    var root = document.querySelector('[data-static-scenarios]');
    if (!root) return;
    var buttons = root.querySelectorAll('[data-scenario-tab]');
    var panels = root.querySelectorAll('[data-scenario-panel]');
    buttons.forEach(function (button) {
      button.type = 'button';
      button.addEventListener('click', function () {
        var selected = button.dataset.scenarioTab;
        buttons.forEach(function (item) {
          var active = item.dataset.scenarioTab === selected;
          item.setAttribute('aria-selected', active ? 'true' : 'false');
          item.className = 'flex items-center space-x-3 px-6 py-4 rounded-xl font-medium transition-all ' +
            (active ? 'bg-primary text-white shadow-lg transform scale-105' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200');
        });
        panels.forEach(function (panel) {
          panel.hidden = panel.dataset.scenarioPanel !== selected;
        });
      });
    });
  }

  function installOfficeTabs() {
    var root = document.querySelector('#ai-assistants');
    if (!root) return;
    var buttons = root.querySelectorAll('.office-tab');
    var panels = root.querySelectorAll('.office-tab-panel');
    function activate(key) {
      buttons.forEach(function (item) {
        var active = item.dataset.tab === key;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panels.forEach(function (panel) {
        var active = panel.dataset.panel === key;
        panel.classList.toggle('active', active);
        panel.hidden = !active;
      });
    }
    buttons.forEach(function (button) {
      button.type = 'button';
      button.addEventListener('click', function () {
        activate(button.dataset.tab);
      });
    });
    function activateFromHash() {
      var id = location.hash.slice(1);
      if (!id) return;
      var panel = document.getElementById(id);
      if (!panel || !root.contains(panel) || !panel.dataset.panel) return;
      activate(panel.dataset.panel);
    }
    window.addEventListener('hashchange', activateFromHash);
    activateFromHash();
  }

  function installCompareTabs() {
    var root = document.querySelector('[data-static-component="ComparePage"]');
    if (!root) return;
    var buttons = root.querySelectorAll('[data-static-tab]');
    var panels = root.querySelectorAll('[data-static-tab-panel]');
    buttons.forEach(function (button) {
      button.type = 'button';
      button.addEventListener('click', function () {
        var selected = button.dataset.staticTab;
        buttons.forEach(function (item) {
          var active = item.dataset.staticTab === selected;
          item.setAttribute('aria-selected', active ? 'true' : 'false');
          item.className = 'px-5 py-4 text-sm font-semibold transition-colors ' +
            (active ? 'bg-primary text-white' : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900');
        });
        panels.forEach(function (panel) {
          panel.hidden = panel.dataset.staticTabPanel !== selected;
        });
      });
    });
  }

  function installBilibiliEmbeds() {
    var blocks = document.querySelectorAll('[data-bilibili-embed]');
    if (!blocks.length) return;

    blocks.forEach(function (block) {
      var frame = block.querySelector('.video-embed__frame');
      var poster = frame && frame.querySelector('.video-embed__poster');
      var bvid = block.getAttribute('data-bvid');
      if (!frame || !poster || !bvid) return;

      poster.addEventListener('click', function () {
        var iframe = document.createElement('iframe');
        iframe.src = 'https://player.bilibili.com/player.html?bvid=' + encodeURIComponent(bvid) +
          '&page=1&high_quality=1&danmaku=1&autoplay=1';
        iframe.title = 'MaxKB V3 发布短片';
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('scrolling', 'no');
        iframe.setAttribute('allowfullscreen', 'true');
        iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture');
        iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
        frame.appendChild(iframe);
        frame.classList.add('is-playing');
        if (poster.parentNode) poster.parentNode.removeChild(poster);
      });
    });
  }

  function installFileProtocolNavigation() {
    if (window.location.protocol !== 'file:') return;

    document.addEventListener('click', function (event) {
      if (event.defaultPrevented || event.button !== 0 || event.altKey) return;
      var link = event.target.closest && event.target.closest('a[href]');
      if (!link || link.hasAttribute('download')) return;

      var href = link.getAttribute('href');
      if (!href || href.charAt(0) !== '/' || href.indexOf('//') === 0) return;

      var publicUrl = new URL(href, 'https://www.maxkb.cn');
      var filePath = publicUrl.pathname === '/'
        ? 'index.html'
        : publicUrl.pathname.replace(/^\//, '').replace(/\/$/, '') + '/index.html';
      var fileUrl = new URL(filePath + publicUrl.search + publicUrl.hash, document.baseURI).href;
      event.preventDefault();
      if (link.target === '_blank' || event.metaKey || event.ctrlKey || event.shiftKey) {
        window.open(fileUrl, '_blank', 'noopener');
      } else {
        window.location.href = fileUrl;
      }
    });
  }

  installFileProtocolNavigation();
  installHeader();
  installProductMenu();
  installClosableWidgets();
  installPriceActions();
  installScenarioTabs();
  installCompareTabs();
  installOfficeTabs();
  installBilibiliEmbeds();

  document.addEventListener('click', function () { closeMenus(); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMenus();
  });
})();
