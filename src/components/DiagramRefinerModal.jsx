import React, { useEffect, useRef, useState } from 'react';

export default function DiagramRefinerModal({ isOpen, onClose, backgroundDataUrl, onInsertImage }) {
  const drawCanvasRef = useRef();
  const overlayRef = useRef();
  const [tool, setTool] = useState('pen'); // 'pen' | 'eraser' | 'circle'
  const [isDrawing, setIsDrawing] = useState(false);
  const lastPointRef = useRef(null);
  const circleRef = useRef(null);
  const [circle, setCircle] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen || !backgroundDataUrl) return;

    const canvas = drawCanvasRef.current;
    const ctx = canvas.getContext('2d');
    const bg = new Image();
    bg.onload = () => {
      canvas.width = bg.width;
      canvas.height = bg.height;
      ctx.drawImage(bg, 0, 0);

      const overlay = overlayRef.current;
      overlay.width = bg.width;
      overlay.height = bg.height;
      overlay.getContext('2d').clearRect(0, 0, overlay.width, overlay.height);

      setCircle(null);
      circleRef.current = null;
      setSuggestions([]);
      setError('');
    };
    bg.src = backgroundDataUrl;
  }, [isOpen, backgroundDataUrl]);

  const getXY = (e) => {
    const rect = overlayRef.current.getBoundingClientRect();
    if (e.touches) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e) => {
    setError('');
    const { x, y } = getXY(e);
    setIsDrawing(true);
    lastPointRef.current = { x, y };
    if (tool === 'circle') {
      const newCircle = { cx: x, cy: y, r: 0 };
      setCircle(newCircle);
      circleRef.current = newCircle;
    }
  };

  const handlePointerMove = (e) => {
    if (!isDrawing) return;
    const { x, y } = getXY(e);

    if (tool === 'pen' || tool === 'eraser') {
      const draw = drawCanvasRef.current;
      const dctx = draw.getContext('2d');
      dctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
      dctx.strokeStyle = tool === 'eraser' ? 'rgba(0,0,0,1)' : '#ffffff';
      dctx.lineWidth = tool === 'eraser' ? 24 : 6;
      dctx.lineCap = 'round';
      dctx.beginPath();
      dctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      dctx.lineTo(x, y);
      dctx.stroke();
      lastPointRef.current = { x, y };
    } else if (tool === 'circle' && circleRef.current) {
      const r = Math.sqrt(Math.pow(x - circleRef.current.cx, 2) + Math.pow(y - circleRef.current.cy, 2));
      const newCircle = { ...circleRef.current, r };
      setCircle(newCircle);
      circleRef.current = newCircle;

      const overlay = overlayRef.current;
      const octx = overlay.getContext('2d');
      octx.clearRect(0, 0, overlay.width, overlay.height);
      octx.strokeStyle = '#fbbf24';
      octx.lineWidth = 3;
      octx.setLineDash([8, 4]);
      octx.beginPath();
      octx.arc(newCircle.cx, newCircle.cy, newCircle.r, 0, Math.PI * 2);
      octx.stroke();
      octx.setLineDash([]);
    }
  };

  const handlePointerUp = () => {
    setIsDrawing(false);
    lastPointRef.current = null;
  };

  const cropCircleDataUrl = () => {
    if (!circleRef.current) return null;
    const src = drawCanvasRef.current;
    const temp = document.createElement('canvas');
    const tctx = temp.getContext('2d');
    const size = Math.ceil(circleRef.current.r * 2);
    temp.width = size;
    temp.height = size;

    tctx.beginPath();
    tctx.arc(circleRef.current.r, circleRef.current.r, circleRef.current.r, 0, Math.PI * 2);
    tctx.clip();

    tctx.drawImage(
      src,
      circleRef.current.cx - circleRef.current.r,
      circleRef.current.cy - circleRef.current.r,
      size,
      size,
      0,
      0,
      size,
      size
    );
    return temp.toDataURL('image/png');
  };

  const analyzeSelection = async () => {
    setLoading(true);
    setError('');
    setSuggestions([]);
    try {
      const crop = cropCircleDataUrl();
      if (!crop) {
        setError('Please draw a circle to select the diagram region.');
        setLoading(false);
        return;
      }

      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      let labels = [];
      if (apiKey) {
        try {
          const base64 = crop.split(',')[1];
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [
                  {
                    role: 'user',
                    parts: [
                      { inline_data: { mime_type: 'image/png', data: base64 } },
                      {
                        text: 'Identify the most likely diagram type and 4 related keywords. Reply as JSON: {"type":"...","keywords":["...","...","...","..."]} with no extra text.'
                      }
                    ]
                  }
                ]
              })
            }
          );
          const data = await res.json();
          let text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          const codeMatch = text.match(/```json\s*([\s\S]*?)```/i) || text.match(/\{[\s\S]*\}/);
          if (codeMatch) text = codeMatch[1] || codeMatch[0];
          const parsed = JSON.parse(text);
          labels = parsed?.keywords?.slice(0, 4) || [];
          if (labels.length === 0 && parsed?.type) labels = [parsed.type, 'diagram', 'flow', 'process'];
        } catch (err) {
          console.error('Gemini classify failed', err);
        }
      }
      if (labels.length === 0) labels = ['flowchart', 'process diagram', 'mind map', 'org chart'];

      const urls = [];
      if (apiKey) {
        try {
          for (const label of labels) {
            const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagegeneration:generate?key=${apiKey}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: `${label}, high quality diagram illustration` }]}] })
            });
            if (r.ok) {
              const dj = await r.json();
              const cand = dj?.candidates?.[0]?.content?.parts?.find(p => p.inline_data);
              if (cand?.inline_data?.data && cand?.inline_data?.mime_type) {
                urls.push({ url: `data:${cand.inline_data.mime_type};base64,${cand.inline_data.data}`, label });
              }
            }
            if (urls.length >= 4) break;
          }
        } catch (err) {
          console.error('Gemini imagegeneration failed', err);
        }
      }

      // Fallback to pollinations
      for (const label of labels) {
        if (urls.length >= 4) break;
        const enc = encodeURIComponent(label);
        urls.push({ url: `https://image.pollinations.ai/prompt/${enc}?width=512&height=512&seed=${Date.now()}&nologo=true`, label });
      }

      setSuggestions(urls.slice(0, 4));
    } catch (e) {
      console.error(e);
      setError('Failed to analyze selection');
    } finally {
      setLoading(false);
    }
  };

  const insertSuggestion = (sug) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      onInsertImage && onInsertImage(img);
      onClose && onClose();
    };
    img.src = sug.url;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-8">
      <div className="bg-gradient-to-br from-slate-900 to-purple-950 rounded-3xl shadow-2xl max-w-6xl w-full p-6 border-4 border-purple-500/50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-black text-white">Advanced AI Diagram Refiner</h3>
          <button onClick={onClose} className="px-3 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-white">Close</button>
        </div>

        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-9 bg-slate-900 rounded-xl p-3 border border-purple-500/30 relative">
            <div className="flex items-center gap-2 mb-3">
              <button onClick={() => setTool('pen')} className={`px-3 py-2 rounded-lg ${tool==='pen'?'bg-purple-600 text-white':'bg-slate-800 text-slate-200'}`}>Pen</button>
              <button onClick={() => setTool('eraser')} className={`px-3 py-2 rounded-lg ${tool==='eraser'?'bg-purple-600 text-white':'bg-slate-800 text-slate-200'}`}>Eraser</button>
              <button onClick={() => setTool('circle')} className={`px-3 py-2 rounded-lg ${tool==='circle'?'bg-purple-600 text-white':'bg-slate-800 text-slate-200'}`}>Circle Select</button>
              <div className="ml-auto flex items-center gap-3">
                <select value={tool} onChange={(e)=>setTool(e.target.value)} className="px-2 py-1 bg-slate-800 text-white rounded">
                  <option value="pen">Pen</option>
                  <option value="eraser">Eraser</option>
                  <option value="circle">Circle Select</option>
                </select>
                <button onClick={analyzeSelection} disabled={loading} className="px-4 py-2 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg text-white font-bold disabled:opacity-50">
                  {loading ? 'Analyzing...' : 'Analyze Selection'}
                </button>
              </div>
            </div>

            <canvas ref={drawCanvasRef} className="rounded-md w-full" />
            <canvas
              ref={overlayRef}
              className="absolute left-0 top-0 rounded-md w-full h-full"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              onTouchStart={handlePointerDown}
              onTouchMove={handlePointerMove}
              onTouchEnd={handlePointerUp}
            />
            {error && <div className="mt-3 text-red-300 text-sm">{error}</div>}
          </div>

          <div className="col-span-3 bg-slate-900 rounded-xl p-3 border border-purple-500/30">
            <h4 className="text-white font-bold mb-3">Suggestions</h4>
            <div className="grid grid-cols-1 gap-3">
              {suggestions.map((sug, idx) => (
                <button key={idx} onClick={() => insertSuggestion(sug)} className="bg-slate-800 hover:bg-slate-700 rounded-lg overflow-hidden text-left">
                  <div className="aspect-video w-full bg-slate-700">
                    <img src={sug.url} alt={sug.label} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-2 text-white text-sm">{sug.label}</div>
                </button>
              ))}
              {!loading && suggestions.length === 0 && <div className="text-slate-300 text-sm">Use the circle tool to select a region and click Analyze.</div>}
              {loading && <div className="text-slate-300 text-sm">Analyzing selection and preparing images...</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
