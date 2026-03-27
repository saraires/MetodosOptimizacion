import React from 'react';
import '../styles/parametersPanel.css';

/**
 * Panel de parámetros dinámicos basado en método
 */
export function ParametersPanel({ 
  methodConfig, 
  parameters = {}, 
  onChange,
  errors = {}
}) {
  if (!methodConfig) return null;

  return (
    <div className="parameters-panel">
      <div className="panel-header">
        <h3>Parámetros</h3>
        <p className="method-description">{methodConfig.description}</p>
        {methodConfig.requirements && (
          <div className="requirements">
            <strong>Requisitos:</strong> {methodConfig.requirements}
          </div>
        )}
      </div>

      <div className="parameters-form">
        {methodConfig.parameters.map((param) => (
          <div key={param.name} className="parameter-group">
            <div className="label-section">
              <label className="parameter-label">
                {param.label}
                {param.required && <span className="required">*</span>}
              </label>
              {param.description && (
                <p className="parameter-description">{param.description}</p>
              )}
            </div>
            <input
              type={param.type === 'number' ? 'number' : 'text'}
              value={parameters[param.name] !== undefined ? String(parameters[param.name]) : (param.default !== undefined ? String(param.default) : '')}
              onChange={(e) => {
                const value = e.target.value;
                onChange({
                  ...parameters,
                  [param.name]: value
                });
              }}
              className={`parameter-input ${errors[param.name] ? 'error' : ''}`}
              step={param.type === 'number' ? '0.001' : undefined}
              placeholder={param.placeholder || ''}
            />
            {errors[param.name] && (
              <span className="error-message">{errors[param.name]}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ParametersPanel;
