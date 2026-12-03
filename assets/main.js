// Night View 비교 화면: 끌어서 어두운 테마가 적용되는 범위를 바꾼다.
(function () {
  var el = document.querySelector('.nv');
  if (!el) return;
  var range = el.querySelector('.nv__range');
  var dragging = false;

  function set(p) {
    p = Math.max(0, Math.min(100, p));
    el.style.setProperty('--pos', p + '%');
    range.value = Math.round(p);
  }

  function fromPointer(e) {
    var r = el.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  }

  el.addEventListener('pointerdown', function (e) {
    dragging = true;
    el.setPointerCapture(e.pointerId);
    fromPointer(e);
  });
  el.addEventListener('pointermove', function (e) {
    if (dragging) fromPointer(e);
  });
  ['pointerup', 'pointercancel'].forEach(function (t) {
    el.addEventListener(t, function () { dragging = false; });
  });

  // 키보드: 슬라이더에 포커스를 두고 방향키
  range.addEventListener('input', function () { set(Number(range.value)); });
  el.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') range.focus();
  });
})();
