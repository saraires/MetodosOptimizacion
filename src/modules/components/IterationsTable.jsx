import React, { useState } from 'react';
import '../styles/iterationsTable.css';

/**
 * Tabla de iteraciones con scroll y estadísticas
 */
export function IterationsTable({ 
  iterations = [],
  converged = false,
  message = ""
}) {
  const [expanded, setExpanded] = useState(false);

  if (iterations.length === 0) {
    return (
      <div className="iterations-table empty">
        <div className="empty-state">
          <p>Ejecuta un método para ver las iteraciones</p>
        </div>
      </div>
    );
  }

  // Obtener nombres de columnas del primer elemento
  const columns = Object.keys(iterations[0]).filter(k => k !== 'id');
  const lastIteration = iterations[iterations.length - 1];

  // Límitar iteraciones mostradas si hay muchas
  const displayIterations = expanded ? iterations : iterations.slice(0, 10);
  const hasMore = iterations.length > 10;

  // Estadísticas
  const stats = {
    totalIterations: iterations.length,
    initialError: iterations[0].error || 0,
    finalError: lastIteration.error || 0,
    converged: converged,
    message: message
  };

  const formatColumnName = (name) => {
    const names = {
      iteration: 'Iter',
      xl: 'a',
      xu: 'b',
      xr: 'xᵣ',
      x0: 'x₀',
      x1: 'x₁',
      x2: 'x₂',
      x3: 'x₃',
      xn: 'xₙ',
      xNext: 'xₙ₊₁',
      fxl: 'f(a)',
      fxu: 'f(b)',
      fxr: 'f(xᵣ)',
      fx0: 'f(x₀)',
      fx1: 'f(x₁)',
      fx2: 'f(x₂)',
      fx3: 'f(x₃)',
      fx: 'f(x)',
      fpx: "f'(x)",
      fppx: "f''(x)",
      error: 'Error',
      d: 'd',
      x: 'x',
      y: 'y',
      z: 'z',
      maxF: 'Max f'
    };
    return names[name] || name;
  };

  const formatCellValue = (value) => {
    if (typeof value === 'number') {
      if (Math.abs(value) < 1e-10) return '0';
      if (Math.abs(value) > 1e6 || (Math.abs(value) < 1e-6 && value !== 0)) {
        return value.toExponential(3);
      }
      return value.toFixed(6);
    }
    return String(value);
  };

  return (
    <div className="iterations-table-container">
      <div className="table-header">
        <h3 className="table-title">Iteraciones</h3>
        <div className="table-stats">
          <div className="stat-item">
            <span className="stat-label">Total:</span>
            <span className="stat-value">{stats.totalIterations}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Error final:</span>
            <span className="stat-value">{stats.finalError.toFixed(10)}</span>
          </div>
          <div className="stat-item">
            <span className={`stat-value ${stats.converged ? 'converged' : 'not-converged'}`}>
              {stats.converged ? '✓ Convergió' : '✗ No convergió'}
            </span>
          </div>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="iterations-table">
          <thead>
            <tr>
              {columns.map(col => (
                <th key={col} className="col-header">
                  {formatColumnName(col)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {displayIterations.map((row, idx) => (
              <tr 
                key={idx} 
                className={`iteration-row ${idx === displayIterations.length - 1 ? 'last' : ''}`}
              >
                {columns.map(col => (
                  <td key={`${idx}-${col}`} className="col-data">
                    {formatCellValue(row[col])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {hasMore && (
        <div className="table-footer">
          <button
            className="btn-expand"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? `← Mostrar menos` : `→ Ver todas (${iterations.length} total)`}
          </button>
        </div>
      )}

      {message && (
        <div className="table-message">
          <p>{message}</p>
        </div>
      )}
    </div>
  );
}

export default IterationsTable;
