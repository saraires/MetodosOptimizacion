import React, { useState } from 'react';
import MethodSelector from './MethodSelector';
import MethodExecutor from './MethodExecutor';
import '../styles/mainApp.css';

/**
 * Componente principal de la aplicación
 */
export function MainApp() {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [showSelector, setShowSelector] = useState(true);

  const handleMethodSelect = (method) => {
    setSelectedMethod(method);
    setShowSelector(false);
  };

  const handleBackToSelector = () => {
    setShowSelector(true);
  };

  return (
    <div className="main-app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <h1 className="app-title">Métodos de Optimización</h1>
            <p className="app-subtitle">Visualización de métodos numéricos</p>
          </div>
          {selectedMethod && (
            <button
              className="btn-back-to-menu"
              onClick={handleBackToSelector}
              title="Volver al menú de métodos"
            >
              ← Cambiar método
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {showSelector || !selectedMethod ? (
          <MethodSelector
            selectedMethod={selectedMethod}
            onMethodSelect={handleMethodSelect}
          />
        ) : (
          <MethodExecutor methodConfig={selectedMethod} />
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          {selectedMethod 
            ? `Ejecutando: ${selectedMethod.name}`
            : 'Selecciona un método para comenzar'}
        </p>
      </footer>
    </div>
  );
}

export default MainApp;
