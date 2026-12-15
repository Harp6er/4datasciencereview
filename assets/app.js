// 数据科学导论考点复习站 —— 轻量交互
(function () {
  // 一键展开/收起本页所有答案
  var wrap = document.querySelector('main.wrap');
  if (!wrap || !document.querySelector('details.ans')) return;

  var bar = document.createElement('div');
  bar.className = 'answer-toolbar';
  bar.style.cssText =
    'display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:0 0 18px;' +
    'font-size:13px;color:#646a73;';

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = '展开本页全部答案';
  btn.style.cssText =
    'cursor:pointer;border:1px solid #2563eb;color:#2563eb;background:#fff;' +
    'padding:6px 14px;border-radius:8px;font-size:13px;font-weight:600;';

  var tip = document.createElement('span');
  tip.textContent = '先自己思考，再核对答案';

  bar.appendChild(btn);
  bar.appendChild(tip);

  btn.addEventListener('click', function () {
    var details = Array.prototype.slice.call(document.querySelectorAll('details.ans'));
    var anyClosed = details.some(function (d) { return !d.open; });
    details.forEach(function (d) { d.open = anyClosed; });
    btn.textContent = anyClosed ? '收起本页全部答案' : '展开本页全部答案';
  });

  // 插到第一个内容块之前
  var firstBlock = wrap.querySelector('.block');
  if (firstBlock) wrap.insertBefore(bar, firstBlock);
})();
