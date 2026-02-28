// lib/generator.js
// Basic backtracking placer. Not production-grade, but good for MVP.

function createEmptyGrid(n) {
  return Array.from({length:n}, () => Array(n).fill(null));
}

function canPlace(grid, word, r, c, dir) {
  const n = grid.length;
  for (let i=0;i<word.length;i++){
    const rr = r + (dir === 'down' ? i : 0);
    const cc = c + (dir === 'across' ? i : 0);
    if (rr<0||rr>=n||cc<0||cc>=n) return false;
    const cell = grid[rr][cc];
    if (cell && cell !== word[i]) return false;
    // check adjacent rules: do not create 2-letter words accidentally (simple check)
    // For brevity, we'll skip advanced adjacency checks here.
  }
  return true;
}

function placeWord(grid, word, r, c, dir) {
  const positions = [];
  for (let i=0;i<word.length;i++){
    const rr = r + (dir === 'down' ? i : 0);
    const cc = c + (dir === 'across' ? i : 0);
    if (!grid[rr][cc]) grid[rr][cc] = word[i];
    positions.push([rr,cc]);
  }
  return positions;
}

function removeWord(grid, positions) {
  for (const [r,c] of positions) {
    grid[r][c] = null;
  }
}

function shuffle(a){
  for (let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

/**
 * generate(gridSize, wordList, targetCount)
 * returns {grid, placedEntries}
 */
function generate(n, wordList, targetCount=30) {
  const grid = createEmptyGrid(n);
  const words = wordList.map(w => w.trim().toUpperCase()).filter(Boolean);
  // prefer longer words first
  words.sort((a,b)=>b.length-a.length);
  let placed = [];

  function backtrack(idx) {
    if (placed.length >= targetCount) return true;
    if (idx >= words.length) return false;
    const word = words[idx];
    const tryPositions = [];
    for (let r=0;r<n;r++) for (let c=0;c<n;c++) tryPositions.push([r,c]);
    shuffle(tryPositions);
    const dirs = shuffle(['across','down']);
    for (const [r,c] of tryPositions) {
      for (const dir of dirs) {
        if (canPlace(grid, word, r, c, dir)) {
          const pos = placeWord(grid, word, r, c, dir);
          placed.push({word, r, c, dir, len: word.length});
          if (backtrack(idx+1)) return true;
          placed.pop();
          removeWord(grid, pos);
        }
      }
    }
    // allow skipping word
    if (backtrack(idx+1)) return true;
    return false;
  }

  backtrack(0);

  // convert grid to matrix of chars or nulls
  return {grid, placed};
}

module.exports = { generate };