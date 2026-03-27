import React, { useState } from 'react';
import '../styles/advancedInput.css';

/**
 * Editor avanzado de funciones con soporte para símbolos matemáticos
 */
export function AdvancedFunctionInput({ 
  value, 
  onChange, 
  onError,
  placeholder = "Ingresa la función: sin(x), x^2, sqrt(x), etc."
}) {
  const [showSymbols, setShowSymbols] = useState(false);
  const inputRef = React.useRef(null);

  const symbols = [
    { label: '√x', insert: 'sqrt(x)', tooltip: 'Raíz cuadrada' },
    { label: 'x²', insert: '^2', tooltip: 'Cuadrado' },
    { label: 'x³', insert: '^3', tooltip: 'Cubo' },
    { label: 'eˣ', insert: 'exp(x)', tooltip: 'Exponencial' },
    { label: 'ln', insert: 'log(x)', tooltip: 'Logaritmo natural' },
    { label: 'log₁₀', insert: 'log10(x)', tooltip: 'Logaritmo base 10' },
    { label: 'sin', insert: 'sin(x)', tooltip: 'Seno' },
    { label: 'cos', insert: 'cos(x)', tooltip: 'Coseno' },
    { label: 'tan', insert: 'tan(x)', tooltip: 'Tangente' },
    { label: 'π', insert: 'pi', tooltip: 'Pi' },
    { label: 'e', insert: 'e', tooltip: 'Número de Euler' },
    { label: '|x|', insert: 'abs(x)', tooltip: 'Valor absoluto' },
    { label: 'sinh', insert: 'sinh(x)', tooltip: 'Seno hiperbólico' },
    { label: 'cosh', insert: 'cosh(x)', tooltip: 'Coseno hiperbólico' },
    { label: 'asin', insert: 'asin(x)', tooltip: 'Arcoseno' },
    { label: 'acos', insert: 'acos(x)', tooltip: 'Arcocoseno' },
  ];

  const insertSymbol = (symbol) => {
    const textarea = inputRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newValue = value.substring(0, start) + symbol + value.substring(end);

    onChange({ target: { value: newValue } });
    
    setTimeout(() => {
      textarea.focus();
      const newPos = start + symbol.length;
      textarea.setSelectionRange(newPos, newPos);
    }, 0);
  };

  const handleChange = (e) => {
    onChange(e);
    // Validar sintaxis básica
    try {
      if (e.target.value.trim()) {
        // Check para errores de sintaxis comunes
        if ((e.target.value.match(/\(/g) || []).length !== (e.target.value.match(/\)/g) || []).length) {
          onError?.('Paréntesis desbalanceados');
        } else {
          onError?.(null);
        }
      }
    } catch (err) {
      onError?.(err.message);
    }
  };

  return (
    <div className="advanced-input-container">
      <div className="input-wrapper">
        <textarea
          ref={inputRef}
          className="function-input"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          rows="3"
          spellCheck="false"
        />
        <button
          className="symbol-toggle"
          onClick={() => setShowSymbols(!showSymbols)}
          title="Mostrar/ocultar symbols matemáticos"
        >
          ∑
        </button>
      </div>

      {showSymbols && (
        <div className="symbols-grid">
          {symbols.map((sym, idx) => (
            <button
              key={idx}
              className="symbol-btn"
              onClick={() => insertSymbol(sym.insert)}
              title={sym.tooltip}
            >
              {sym.label}
            </button>
          ))}
        </div>
      )}

      <div className="input-hints">
        <small>
          Usa <code>x</code> como variable. Ejemplos: <code>sin(x)</code>, <code>x^2 + 3*x - 1</code>, <code>exp(-x)</code>
        </small>
      </div>
    </div>
  );
}

export default AdvancedFunctionInput;
