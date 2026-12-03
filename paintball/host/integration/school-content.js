// General high-school Physics, editable online questions and a lighter lobby.
(function () {
  var defaults = window.__JL_PHYSICS_LESSONS || [];
  window.__JL_LESSONS = function (all, discipline) {
    return discipline === 'Física' ? defaults : (all[discipline] || all['Física II']);
  };
  window.__JL_ACTIVE_LESSON = function (game, all) {
    var lessons = window.__JL_LESSONS(all, game.discipline);
    var index = Math.min(game.phase, lessons.length - 1);
    var lesson = lessons[index] || lessons[0];
    if (!lesson) throw new Error('Conteúdo da disciplina indisponível.');
    var overrides = (window.__JL_QUESTION_OVERRIDES || []).filter(function (q) {
      return q.discipline === game.discipline && q.day === index + 1;
    });
    if (!overrides.length) return lesson;
    var copy = Object.assign({}, lesson);
    copy.qs = overrides.filter(function (q) { return q.active; }).sort(function (a, b) {
      return a.position - b.position;
    }).map(function (q) {
      return { q: q.prompt, o: q.options, a: q.answer, topic: q.topic, explanation: q.explanation };
    });
    return copy.qs.length ? copy : lesson;
  };

  var style = document.createElement('style');
  style.textContent = [
    '.lobby-backdrop{background:linear-gradient(150deg,#071a2c 0%,#0b2940 100%)!important}',
    '.lobby-backdrop:after{display:none!important}',
    '.lobby-panel{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(15,43,65,.97)!important;box-shadow:0 22px 60px rgba(0,8,18,.38)!important}',
    '.lobby-panel:after{display:none!important}',
    '.lobby-crest{animation:none!important}',
    '.lobby-panel button.bg-\\[\\#f6d34a\\]:before{display:none!important}',
    '.lobby-panel button.bg-\\[\\#f6d34a\\]{box-shadow:0 4px 0 rgba(139,102,12,.5)!important}',
    '.jlo-new{display:none!important}',
    '.jlo{box-shadow:none!important;background:rgba(7,28,45,.62)!important}',
    '@media (prefers-reduced-motion:reduce){.lobby-panel *{animation:none!important;transition:none!important}}'
  ].join('');
  document.head.appendChild(style);

  function cleanLobby() {
    document.querySelectorAll('.jlo-new').forEach(function (el) { el.remove(); });
    document.querySelectorAll('.lobby-backdrop .bg-black\\/50').forEach(function (el) {
      if ((el.textContent || '').indexOf('Recordes locais') >= 0) {
        var grid = el.parentElement;
        el.remove();
        if (grid) grid.style.gridTemplateColumns = '1fr';
      }
    });
  }
  var observer = new MutationObserver(cleanLobby);
  observer.observe(document.body, { childList: true, subtree: true });
  cleanLobby();
  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('button');
    if (!button || (button.textContent || '').trim() !== 'Painel do professor') return;
    if (window.parent !== window) {
      event.preventDefault();
      event.stopImmediatePropagation();
      window.parent.location.assign('/professor');
    }
  }, true);
})();
