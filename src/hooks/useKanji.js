import { useState, useEffect, useRef } from 'react';

export function useKanji(strokes) {
  const [shown,     setShown]     = useState(strokes.length);
  const [playing,   setPlaying]   = useState(false);
  const [trace,     setTrace]     = useState([]);
  const [traceMode, setTraceMode] = useState(false);
  const svgRef = useRef(null);

  useEffect(() => {
    if (!playing) return;
    setShown(0);
    let i = 0;
    let timer = setTimeout(function tick() {
      i += 1;
      setShown(i);
      if (i >= strokes.length) setPlaying(false);
      else timer = setTimeout(tick, 380);
    }, 250);
    return () => clearTimeout(timer);
  }, [playing, strokes.length]);

  const replay      = () => { setTrace([]); setPlaying(true); };
  const toggleTrace = () => { setTrace([]); setTraceMode(m => !m); };

  const svgPoint = (e) => {
    const r = svgRef.current.getBoundingClientRect();
    const src = e.touches ? e.touches[0] : e;
    return [
      ((src.clientX - r.left) / r.width)  * 100,
      ((src.clientY - r.top)  / r.height) * 100,
    ];
  };

  const onDown = (e) => {
    if (!traceMode) return;
    e.preventDefault();
    const [x, y] = svgPoint(e);
    setTrace(tr => [...tr, [`${x.toFixed(1)},${y.toFixed(1)}`]]);
  };

  const onMove = (e) => {
    if (!traceMode || !trace.length) return;
    e.preventDefault();
    const [x, y] = svgPoint(e);
    setTrace(tr => {
      const out = [...tr];
      const cur = out[out.length - 1];
      out[out.length - 1] = [...cur, `${x.toFixed(1)},${y.toFixed(1)}`];
      return out;
    });
  };

  return { shown, setShown, playing, setPlaying, trace, traceMode, svgRef, replay, toggleTrace, onDown, onMove };
}
