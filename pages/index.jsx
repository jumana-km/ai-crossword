// pages/index.jsx
import { useState } from 'react';
import CrosswordGrid from '../components/CrosswordGrid';

export default function Home(){
  const [puzzle, setPuzzle] = useState(null);
  const [loading, setLoading] = useState(false);

  async function generate(size=13, difficulty='medium') {
    setLoading(true);
    const resp = await fetch('/api/generate', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ size, difficulty, target: 20 })
    });
    const data = await resp.json();
    setPuzzle(data);
    setLoading(false);
  }

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-4">AI Crossword — MVP</h1>
      <div className="flex gap-2 mb-4">
        <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={()=>generate(13,'easy')}>Generate 13×13 Easy</button>
        <button className="px-4 py-2 bg-slate-600 text-white rounded" onClick={()=>generate(15,'medium')}>15×15 Medium</button>
      </div>
      {loading && <p>Generating puzzle…</p>}
      {puzzle && <CrosswordGrid puzzle={puzzle} />}
    </div>
  );
}