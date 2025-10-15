import { useEffect, useState } from 'react';

export default function Home() {
  const [wasm, setWasm] = useState<any>(null);
  const [result, setResult] = useState<number[] | null>(null);

  useEffect(() => {
    import('../public/pkg/image_wasm').then(async (mod) => {
      if (typeof mod.default === 'function') {
        await mod.default();
      }
      setWasm(mod);
    });
  }, []);

  const handleInvert = () => {
    if (wasm) {
      const input = new Uint8Array([0, 128, 255]);
      const output = wasm.invert_colors(input);
      setResult(Array.from(output));
    }
  };

  return (
    <div>
      <h1>Rust + WASM Image Tools (Next.js)</h1>
      <button onClick={handleInvert} disabled={!wasm}>Invert Example</button>
      {result && <div>Result: {result.join(', ')}</div>}
    </div>
  );
}
