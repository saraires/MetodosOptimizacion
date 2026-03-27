import React from 'react';
import '../styles/resultsSummary.css';

/**
 * Componente que muestra el resumen de resultados
 */
export function ResultsSummary({ results }) {
  if (!results) {
    return null;
  }

  const formatNumber = (num, decimals = 8) => {
    if (num === undefined || num === null || !isFinite(num)) {
      return 'N/A';
    }
    try {
      return parseFloat(num).toFixed(decimals);
    } catch (e) {
      return 'N/A';
    }
  };

  // Obtener el valor del resultado
  const getResultValue = () => {
    if (results.root !== undefined && isFinite(results.root)) {
      return results.root;
    }
    if (results.optimum !== undefined) {
      if (Array.isArray(results.optimum)) {
        return results.optimum.map(v => formatNumber(v, 6)).join(', ');
      }
      if (isFinite(results.optimum)) return results.optimum;
    }
    if (results.extremum !== undefined && isFinite(results.extremum)) {
      return results.extremum;
    }
    return NaN;
  };

  const rootValue = getResultValue();
  const errorValue = results.finalError !== undefined ? results.finalError : (results.error !== undefined ? results.error : NaN);
  const iterationsValue = results.totalIterations !== undefined ? results.totalIterations : (results.iterations?.length || 0);
  const convergedValue = results.converged === true;

  return (
    <div className="results-summary">
      <h3 className="summary-title">📊 Resumen de Resultados</h3>
      
      <div className="summary-grid">
        <div className="summary-item">
          <div className="item-header">
            <span className="label">Raíz/Óptimo</span>
          </div>
          <div className="item-value root-value">
            {typeof rootValue === 'string' && rootValue.includes(',') 
              ? rootValue 
              : (isFinite(rootValue) ? formatNumber(rootValue, 8) : 'N/A')}
          </div>
        </div>

        <div className="summary-item">
          <div className="item-header">
            <span className="label">Error Final</span>
          </div>
          <div className="item-value error-value">
            {isFinite(errorValue) ? formatNumber(errorValue, 10) : 'N/A'}
          </div>
        </div>

        <div className="summary-item">
          <div className="item-header">
            <span className="label">Iteraciones</span>
          </div>
          <div className="item-value iterations-value">
            {iterationsValue}
          </div>
        </div>

        <div className="summary-item">
          <div className="item-header">
            <span className="label">Convergencia</span>
          </div>
          <div className={`item-value convergence-status ${convergedValue ? 'success' : 'warning'}`}>
            {convergedValue ? (
              <>✓ Alcanzada</>
            ) : (
              <>✗ No alcanzada</>
            )}
          </div>
        </div>
      </div>

      {results.message && (
        <div className="summary-message">
          <p>{results.message}</p>
        </div>
      )}
    </div>
  );
}

export default ResultsSummary;
