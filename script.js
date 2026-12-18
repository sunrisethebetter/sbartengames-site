(() => {
  'use strict';
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  if (menu && nav) {
    menu.hidden = false;
    nav.dataset.collapsed = 'true';
    const closeMenu = () => { menu.setAttribute('aria-expanded', 'false'); nav.dataset.collapsed = 'true'; };
    menu.addEventListener('click', () => {
      const expanded = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!expanded));
      nav.dataset.collapsed = String(expanded);
    });
    nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
  }
  const board = document.querySelector('#puzzle');
  if (!board) return;
  const counter = document.querySelector('#move-counter');
  const status = document.querySelector('#puzzle-status');
  const shuffle = document.querySelector('#shuffle');
  const solved = [1, 2, 3, 4, 5, 6, 7, 8, 0];
  let tiles = solved.slice();
  let moves = 0;
  const neighbors = empty => [empty - 3, empty + 3, ...(empty % 3 ? [empty - 1] : []), ...(empty % 3 < 2 ? [empty + 1] : [])].filter(index => index >= 0 && index < 9);
  const isSolved = () => tiles.every((value, index) => value === solved[index]);
  function render(focusValue) {
    const empty = tiles.indexOf(0);
    const valid = neighbors(empty);
    const complete = isSolved();
    const fragment = document.createDocumentFragment();
    tiles.forEach((value, index) => {
      const tile = document.createElement(value ? 'button' : 'span');
      tile.className = value ? 'tile' : 'tile empty';
      if (value) {
        tile.type = 'button';
        tile.dataset.value = String(value);
        tile.textContent = value;
        tile.disabled = complete || !valid.includes(index);
        tile.setAttribute('aria-label', `Tile ${value}, row ${Math.floor(index / 3) + 1}, column ${index % 3 + 1}${valid.includes(index) && !complete ? ', slide into empty space' : ''}`);
        tile.addEventListener('click', () => {
          [tiles[index], tiles[empty]] = [tiles[empty], tiles[index]];
          moves++;
          render(value);
        });
      } else {
        tile.setAttribute('aria-hidden', 'true');
      }
      fragment.appendChild(tile);
    });
    board.replaceChildren(fragment);
    counter.textContent = `${moves} ${moves === 1 ? 'move' : 'moves'}`;
    status.textContent = complete ? `Lovely. You found the order in ${moves} moves!` : moves ? 'One little move at a time.' : 'A little shuffle. A fresh start.';
    if (focusValue !== undefined) {
      const moved = board.querySelector(`[data-value="${focusValue}"]`);
      const next = moved && !moved.disabled ? moved : board.querySelector('button:not(:disabled)');
      (next || shuffle).focus({ preventScroll: true });
    }
  }
  function newPuzzle() {
    tiles = solved.slice();
    let previous = -1;
    // Shuffle only by legal moves: every resulting arrangement is solvable.
    for (let step = 0; step < 32; step++) {
      const empty = tiles.indexOf(0);
      const options = neighbors(empty).filter(index => index !== previous);
      const next = options[Math.floor(Math.random() * options.length)];
      [tiles[empty], tiles[next]] = [tiles[next], tiles[empty]];
      previous = empty;
    }
    if (isSolved()) { [tiles[7], tiles[8]] = [tiles[8], tiles[7]]; }
    moves = 0;
    render();
  }
  shuffle.hidden = false;
  shuffle.addEventListener('click', newPuzzle);
  newPuzzle();
})();
