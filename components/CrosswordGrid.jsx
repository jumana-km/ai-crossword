// components/CrosswordGrid.jsx
import { useState, useEffect, useRef } from 'react';

export default function CrosswordGrid({ puzzle }) {
  const size = puzzle.size;
  const initial = puzzle.grid.map(row => row.map(ch => ch ? '' : null));
  const [cells, setCells] = useState(initial);
  const [cursor, setCursor] = useState({ r:0, c:0 });
  const containerRef = useRef();

  useEffect(() => {
    // focus first white cell
    findFirst().then(pos => pos && setCursor(pos));
    // eslint-disable-next-line
  }, [puzzle]);

  const findFirst = async () => {
    for (let i=0;i<size;i++) for (let j=0;j<size;j++) if (puzzle.grid[i][j]) return {r:i,c:j};
    return null;
  };

  function setCell(r,c, val) {
    setCells(prev => {
      const copy = prev.map(row => row.slice());
      copy[r][c] = val;
      return copy;
    });
  }

  function keyDown(e) {
    if (!puzzle) return;
    const { r, c } = cursor;
    if (/^[a-zA-Z]$/.test(e.key)) {
      setCell(r, c, e.key.toUpperCase());
      moveNext(r,c);
    } else if (e.key === 'Backspace') {
      setCell(r,c,'');
      movePrev(r,c);
    } else if (e.key === 'ArrowRight') moveRight();
    else if (e.key === 'ArrowLeft') moveLeft();
    else if (e.key === 'ArrowUp') moveUp();
    else if (e.key === 'ArrowDown') moveDown();
  }

  function moveRight() {
    const { r,c } = cursor;
    for (let j=c+1;j<size;j++) if (puzzle.grid[r][j]) return setCursor({r,c:j});
  }
  function moveLeft() {
    const { r,c } = cursor;
    for (let j=c-1;j>=0;j--) if (puzzle.grid[r][j]) return setCursor({r,c:j});
  }
  function moveUp() {
    const { r,c } = cursor;
    for (let i=r-1;i>=0;i--) if (puzzle.grid[i][c]) return setCursor({r:i,c});
  }
  function moveDown() {
    const { r,c } = cursor;
    for (let i=r+1;i<size;i++) if (puzzle.grid[i][c]) return setCursor({r:i,c});
  }
  function moveNext(r,c){
    // naive: move to next white cell left-to-right top-to-bottom
    for (let i=r;i<size;i++){
      for (let j=(i===r?c+1:0); j<size; j++){
        if (puzzle.grid[i][j]) { setCursor({r:i,c:j}); return; }
      }
    }
  }
  function movePrev(r,c){
    for (let i=r;i>=0;i--){
      for (let j=(i===r?c-1:size-1); j>=0; j--){
        if (puzzle.grid[i][j]) { setCursor({r:i,c:j}); return; }
      }
    }
  }

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={keyDown}
      style={{outline:'none'}}
      className="p-4"
    >
      <div style={{display:'grid', gridTemplateColumns:`repeat(${size}, 36px)`}}>
        {puzzle.grid.flatMap((row,rowIdx) =>
          row.map((cell, colIdx) => {
            const isWhite = !!cell;
            const isActive = cursor.r===rowIdx && cursor.c===colIdx;
            return (
              <div key={`${rowIdx}-${colIdx}`}
                   className={`w-9 h-9 border ${isWhite ? 'bg-white' : 'bg-black'} flex items-center justify-center text-sm`}
                   style={{
                     boxSizing: 'border-box',
                     borderWidth: isActive ? 2 : 1,
                     borderColor: isActive ? '#2563eb' : '#d1d5db'
                   }}>
                {isWhite ? (cells[rowIdx][colIdx] || '') : null}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}