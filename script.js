  /* ── THEME TOGGLE ── */
  const themeChk = document.getElementById('theme-chk');
  const saved = localStorage.getItem('2048_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  themeChk.checked = saved === 'dark';
  themeChk.addEventListener('change', () => {
    const t = themeChk.checked ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('2048_theme', t);
  });

  /* ── TOAST ── */
  function showToast(msg) {
    const t = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
  }

  /* ── ENTRY ── */
  document.getElementById('entry-btn').addEventListener('click', () => {
    const es = document.getElementById('entry-screen');
    es.classList.add('hide');
    setTimeout(() => es.style.display = 'none', 650);
  });

  /* ══════════════════
     2048 GAME ENGINE
  ══════════════════ */
  const SIZE = 4;
  let board, score, bestScore, moves, wonAlready, prevBoard, prevScore;

  /* Build BG grid */
  const bgGrid = document.getElementById('bg-grid');
  for (let i = 0; i < SIZE * SIZE; i++)
    bgGrid.innerHTML += '<div class="cell-bg"></div>';

  /* Build tile slots */
  const tilesLayer = document.getElementById('tiles-layer');
  const tileSlots  = [];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const slot = document.createElement('div');
      slot.className = 'tile-slot';
      tilesLayer.appendChild(slot);
      tileSlots.push(slot);
    }
  }

  function newGame() {
    board = Array.from({length: SIZE}, () => Array(SIZE).fill(0));
    score = 0; moves = 0; wonAlready = false;
    prevBoard = null; prevScore = 0;
    document.getElementById('win-overlay').classList.remove('show');
    document.getElementById('lose-overlay').classList.remove('show');
    addRandom(); addRandom();
    updateUI();
  }

  function keepPlaying() {
    wonAlready = true;
    document.getElementById('win-overlay').classList.remove('show');
  }

  function cloneBoard(b) { return b.map(r => [...r]); }

  function addRandom() {
    const empties = [];
    for (let r = 0; r < SIZE; r++)
      for (let c = 0; c < SIZE; c++)
        if (board[r][c] === 0) empties.push([r, c]);
    if (!empties.length) return;
    const [r, c] = empties[Math.floor(Math.random() * empties.length)];
    board[r][c] = Math.random() < 0.9 ? 2 : 4;
  }

  /* Slide one row LEFT */
  function slideLeft(row) {
    let arr = row.filter(x => x !== 0);
    let gained = 0;
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] === arr[i + 1]) {
        arr[i] *= 2;
        gained += arr[i];
        arr.splice(i + 1, 1);
      }
    }
    while (arr.length < SIZE) arr.push(0);
    return { row: arr, gained };
  }

  /* ── CORRECT ROTATION FUNCTIONS ── */
  /* Clockwise 90°:         (r,c) → (c, SIZE-1-r)  */
  /* Counter-clockwise 90°: (r,c) → (SIZE-1-c, r)  */
  function rotateCW(b) {
    const out = Array.from({length:SIZE}, () => Array(SIZE).fill(0));
    for (let r = 0; r < SIZE; r++)
      for (let c = 0; c < SIZE; c++)
        out[c][SIZE-1-r] = b[r][c];
    return out;
  }
  function rotateCCW(b) {
    const out = Array.from({length:SIZE}, () => Array(SIZE).fill(0));
    for (let r = 0; r < SIZE; r++)
      for (let c = 0; c < SIZE; c++)
        out[SIZE-1-c][r] = b[r][c];
    return out;
  }
  function rotate180(b) { return rotateCW(rotateCW(b)); }

  function applySlideLeft(b) {
    let changed = false, totalGained = 0;
    for (let r = 0; r < SIZE; r++) {
      const { row, gained } = slideLeft(b[r]);
      if (row.join() !== b[r].join()) changed = true;
      b[r] = row;
      totalGained += gained;
    }
    return { b, changed, totalGained };
  }

  /* ── MOVE — ARROW KEYS FULLY FIXED ── */
  /* UP:    rotateCW  → slideLeft → rotateCCW  */
  /* DOWN:  rotateCCW → slideLeft → rotateCW   */
  /* LEFT:  slideLeft directly                  */
  /* RIGHT: rotate180 → slideLeft → rotate180  */
  function move(dir) {
    prevBoard = cloneBoard(board);
    prevScore = score;

    let b = cloneBoard(board);
    let changed, totalGained;

    if (dir === 'left') {
      const res = applySlideLeft(b);
      b = res.b; changed = res.changed; totalGained = res.totalGained;

    } else if (dir === 'right') {
      b = rotate180(b);
      const res = applySlideLeft(b);
      b = rotate180(res.b);
      changed = res.changed; totalGained = res.totalGained;

    } else if (dir === 'down') {
      b = rotateCW(b);
      const res = applySlideLeft(b);
      b = rotateCCW(res.b);
      changed = res.changed; totalGained = res.totalGained;

    } else if (dir === 'up') {
      b = rotateCCW(b);
      const res = applySlideLeft(b);
      b = rotateCW(res.b);
      changed = res.changed; totalGained = res.totalGained;
    }

    if (!changed) { prevBoard = null; return; }

    board = b;
    score += totalGained;
    moves++;

    const saved = parseInt(localStorage.getItem('2048_best') || 0);
    bestScore = Math.max(score, saved);
    if (score > saved) localStorage.setItem('2048_best', score);

    addRandom();
    updateUI();
    checkWin();
    if (!hasMoves()) showLose();
  }

  function undoMove() {
    if (!prevBoard) { showToast('Nothing to undo! 🤷'); return; }
    board = cloneBoard(prevBoard);
    score = prevScore;
    prevBoard = null;
    updateUI();
    document.getElementById('win-overlay').classList.remove('show');
    document.getElementById('lose-overlay').classList.remove('show');
    showToast('↩️ Undone!');
  }

  function checkWin() {
    if (wonAlready) return;
    for (let r = 0; r < SIZE; r++)
      for (let c = 0; c < SIZE; c++)
        if (board[r][c] === 2048) {
          document.getElementById('win-overlay').classList.add('show');
          wonAlready = true;
          return;
        }
  }

  function hasMoves() {
    for (let r = 0; r < SIZE; r++)
      for (let c = 0; c < SIZE; c++) {
        if (board[r][c] === 0) return true;
        if (c < SIZE-1 && board[r][c] === board[r][c+1]) return true;
        if (r < SIZE-1 && board[r][c] === board[r+1][c]) return true;
      }
    return false;
  }

  function showLose() {
    document.getElementById('lose-sub').innerHTML = 'No moves left!<br>Final score: ' + score;
    document.getElementById('lose-overlay').classList.add('show');
  }

  function tileClass(v) {
    const map = {
      2:'t-2',4:'t-4',8:'t-8',16:'t-16',32:'t-32',
      64:'t-64',128:'t-128',256:'t-256',512:'t-512',
      1024:'t-1024',2048:'t-2048'
    };
    return map[v] || 't-super';
  }
  function fontSizeClass(v) {
    if (v < 100)   return 'fs-xl';
    if (v < 1000)  return 'fs-lg';
    if (v < 10000) return 'fs-md';
    return 'fs-sm';
  }

  function updateUI() {
    let bestTile = 0, tileCount = 0;
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const v = board[r][c];
        const slot = tileSlots[r * SIZE + c];
        slot.innerHTML = '';
        if (v !== 0) {
          tileCount++;
          if (v > bestTile) bestTile = v;
          const tile = document.createElement('div');
          tile.className = `tile ${tileClass(v)} ${fontSizeClass(v)}`;
          tile.textContent = v;
          slot.appendChild(tile);
        }
      }
    }

    const sv = document.getElementById('score-val');
    sv.textContent = score;
    sv.classList.remove('pop');
    void sv.offsetWidth;
    sv.classList.add('pop');

    bestScore = Math.max(score, parseInt(localStorage.getItem('2048_best') || 0));
    document.getElementById('best-val').textContent      = bestScore;
    document.getElementById('moves-val').textContent     = moves;
    document.getElementById('tiles-val').textContent     = tileCount;
    document.getElementById('best-tile-val').textContent = bestTile;
    document.getElementById('undo-btn').style.opacity    = prevBoard ? '1' : '0.45';
  }

  /* ── KEYBOARD — FIXED ── */
  document.addEventListener('keydown', e => {
    const map = {
      ArrowLeft:'left', ArrowRight:'right',
      ArrowUp:'up',     ArrowDown:'down',   // UP=up, DOWN=down — FIXED
      a:'left', d:'right', w:'up', s:'down',
      A:'left', D:'right', W:'up', S:'down'
    };
    if (map[e.key]) {
      e.preventDefault();
      move(map[e.key]);
    }
  });

  /* ── TOUCH / SWIPE ── */
  let touchX, touchY;
  const gw = document.getElementById('grid-wrap');
  gw.addEventListener('touchstart', e => {
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, {passive: true});
  gw.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'right' : 'left');
    else                              move(dy > 0 ? 'down' : 'up');
  }, {passive: true});

  /* ── INIT ── */
  bestScore = parseInt(localStorage.getItem('2048_best') || 0);
  document.getElementById('best-val').textContent = bestScore;
  newGame();
