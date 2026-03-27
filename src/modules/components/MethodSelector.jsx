import React from 'react';
import { getAllMethods } from '../utils/methodsMetadata';
import '../styles/methodSelector.css';

/**
 * Componente para seleccionar entre diferentes métodos
 */
export function MethodSelector({ 
  selectedMethod, 
  onMethodSelect 
}) {
  const methods = getAllMethods();

  return (
    <div className="method-selector">
      <div className="selector-header">
        <h2>Métodos de Optimización</h2>
        <p>Selecciona un método para comenzar tu exploración</p>
      </div>

      <div className="selector-content">
        <div className="method-category">
          <div className="methods-grid">
            {methods.map((method) => (
              <button
                key={method.id}
                className={`method-card ${selectedMethod?.id === method.id ? 'active' : ''}`}
                onClick={() => onMethodSelect(method)}
                title={method.description}
              >
                <span className="method-icon">ƒ</span>
                <span className="method-name">{method.name}</span>
                <span className="method-hint">{method.description.substring(0, 45)}...</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MethodSelector;
