import React, { useState, useCallback, useEffect } from 'react';
import AdvancedFunctionInput from './AdvancedFunctionInput';
import ParametersPanel from './ParametersPanel';
import IterationsTable from './IterationsTable';
import GraphicsFlipCard from './GraphicsFlipCard';
import ResultsSummary from './ResultsSummary';
import '../styles/methodExecutor.css';
import {
  createFunction,
  numericalDerivative,
  secondDerivative,
  createMultivariateFunction,
} from '../utils/functionEvaluator';
import {
  bisection,
  falsePosition,
  trisection,
  quadraticInterpolation,
  newtonRaphson,
  newtonExtrema,
  goldenRatio,
  randomSearch,
} from '../methods';

/**
 * Componente ejecutor principal de métodos
 */
export function MethodExecutor({ methodConfig }) {
  const [functionExpr, setFunctionExpr] = useState('');
  const [functionError, setFunctionError] = useState(null);
  
  // Inicializar parámetros con valores por defecto
  const defaultParameters = methodConfig.parameters.reduce((acc, param) => {
    acc[param.name] = param.default !== undefined ? param.default : '';
    return acc;
  }, {});
  
  const [parameters, setParameters] = useState(defaultParameters);
  const [paramErrors, setParamErrors] = useState({});
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Re-inicializar parámetros cuando cambia methodConfig
  useEffect(() => {
    const newDefaults = methodConfig.parameters.reduce((acc, param) => {
      acc[param.name] = param.default !== undefined ? String(param.default) : '';
      return acc;
    }, {});
    console.log('📌 INICIALIZANDO PARÁMETROS para:', methodConfig.name);
    console.log('   Parámetros por defecto:', newDefaults);
    setParameters(newDefaults);
    setResults(null);
    setParamErrors({});
  }, [methodConfig]);

  const validateParameters = useCallback(() => {
    const errors = {};
    const methodId = methodConfig.id;

    console.log('🔍 VALIDACIÓN INICIADA para método:', methodId);
    console.log('   Función:', functionExpr);
    console.log('   Parámetros recibidos:', parameters);

    if (!functionExpr.trim()) {
      errors.function = 'Ingresa una función válida';
      console.log('❌ Error: función vacía');
    }

    methodConfig.parameters.forEach((param) => {
      const paramValue = parameters[param.name];
      const isEmpty = paramValue === undefined || paramValue === '' || paramValue === '-';
      
      if (param.required && isEmpty) {
        errors[param.name] = `${param.label} es requerido`;
        console.log(`❌ Error: ${param.name} es requerido pero está vacío (valor: '${paramValue}')`);
      } else {
        console.log(`✅ ${param.name} OK (valor: '${paramValue}')`);
      }
    });

    if (parameters.xl !== undefined && parameters.xu !== undefined && parameters.xl !== '' && parameters.xl !== '-' && parameters.xu !== '' && parameters.xu !== '-') {
      const xlNum = typeof parameters.xl === 'string' ? parseFloat(parameters.xl) : parameters.xl;
      const xuNum = typeof parameters.xu === 'string' ? parseFloat(parameters.xu) : parameters.xu;
      
      console.log('📍 Checando intervalo:', { xlNum, xuNum, isNaN_xl: isNaN(xlNum), isNaN_xu: isNaN(xuNum) });
      
      if (xlNum >= xuNum || isNaN(xlNum) || isNaN(xuNum)) {
        errors.xl = 'Límite inferior debe ser menor que superior y ser números válidos';
        console.log('❌ Error: Intervalo inválido');
      }
      
      // Validar cambio de signo para métodos que lo requieren
      if (['bisection', 'falsePosition', 'trisection'].includes(methodId) && !isNaN(xlNum) && !isNaN(xuNum)) {
        try {
          const f = createFunction(functionExpr);
          const fxl = f(xlNum);
          const fxu = f(xuNum);
          
          console.log('🔢 Evaluación:', { fxl, fxu, xlNum, xuNum });
          
          // Cambio de signo: fxl * fxu <= 0 (uno debe ser negativo o cero, pero no ambos cero)
          const hasSignChange = fxl * fxu < 0 || (fxl * fxu === 0 && (fxl !== 0 || fxu !== 0));
          
          console.log('✔️ SignChange check:', { hasSignChange, fxl_times_fxu: fxl * fxu });
          
          if (!hasSignChange) {
            errors.interval = `⚠ CAMBIO DE SIGNO REQUERIDO\n\nf(${xlNum.toFixed(4)}) = ${fxl.toFixed(4)}\nf(${xuNum.toFixed(4)}) = ${fxu.toFixed(4)}\n\nElige un intervalo donde la función tenga signos opuestos.`;
            console.log('❌ Error: No hay cambio de signo');
          }
        } catch (e) {
          console.error('❌ Error evaluando función:', e);
          errors.interval = 'Error al evaluar la función en los límites.';
        }
      }
    }

    console.log('📋 Errores totales encontrados:', Object.keys(errors).length, errors);
    setParamErrors(errors);
    const isValid = Object.keys(errors).length === 0;
    console.log('✅ ¿Validación pasó?:', isValid);
    return isValid;
  }, [functionExpr, parameters, methodConfig]);

  const executeMethod = useCallback(async () => {
    console.log('▶️ executeMethod llamado');
    
    const isValid = validateParameters();
    console.log('🔐 Validación pasó:', isValid);
    
    if (!isValid) {
      console.log('❌ Validación falló, abortando');
      return;
    }

    setIsLoading(true);
    try {
      const methodId = methodConfig.id;
      let result = null;

      const f = createFunction(functionExpr);

      // Convertir parámetros a números si son strings
      const numParams = {};
      Object.keys(parameters).forEach(key => {
        numParams[key] = typeof parameters[key] === 'string' ? parseFloat(parameters[key]) : parameters[key];
      });

      console.log('📊 Ejecutando método:', methodId, 'con parámetros:', numParams);

      // Root finding methods
      if (methodId === 'bisection') {
        result = bisection(f, numParams.xl, numParams.xu, numParams.tolerance);
      } else if (methodId === 'falsePosition') {
        result = falsePosition(f, numParams.xl, numParams.xu, numParams.tolerance);
      } else if (methodId === 'trisection') {
        result = trisection(f, numParams.xl, numParams.xu, numParams.tolerance);
      } else if (methodId === 'quadraticInterpolation') {
        result = quadraticInterpolation(f, numParams.x0, numParams.x1, numParams.x2, numParams.tolerance);
      } else if (methodId === 'newtonRaphson') {
        const fPrime = (x) => numericalDerivative(f, x);
        result = newtonRaphson(f, fPrime, numParams.x0, numParams.tolerance, numParams.maxIterations);
      } else if (methodId === 'newtonExtrema') {
        const fPrime = (x) => numericalDerivative(f, x);
        const fDoublePrime = (x) => secondDerivative(f, x);
        result = newtonExtrema(f, fPrime, fDoublePrime, numParams.x0, numParams.tolerance, numParams.maxIterations);
      } else if (methodId === 'goldenRatio') {
        result = goldenRatio(f, numParams.xl, numParams.xu, numParams.tolerance);
      } else if (methodId === 'randomSearch') {
        const fMulti = createMultivariateFunction(functionExpr);
        result = randomSearch(
          fMulti,
          numParams.xl,
          numParams.xu,
          numParams.yl,
          numParams.yu,
          numParams.samples
        );
      }

      // Calcular el valor de f(x) en el punto encontrado
      if (result.root !== undefined && isFinite(result.root)) {
        // Para métodos de búsqueda de raíces
        result.functionValue = f(result.root);
      } else if (result.extremum !== undefined && isFinite(result.extremum)) {
        // Para Newton extrema
        result.functionValue = f(result.extremum);
      } else if (result.optimalValue !== undefined && isFinite(result.optimalValue)) {
        // Para métodos de optimización que tienen optimalValue predefinido
        result.functionValue = result.optimalValue;
      } else if (result.bestValue !== undefined && isFinite(result.bestValue)) {
        // Para búsqueda aleatoria
        result.functionValue = result.bestValue;
      } else if (result.optimum !== undefined) {
        // Para métodos que devuelven optimum (puede ser número u objeto)
        if (typeof result.optimum === 'number' && isFinite(result.optimum)) {
          result.functionValue = f(result.optimum);
        } else if (typeof result.optimum === 'object' && result.optimum.x !== undefined) {
          // Para búsqueda aleatoria multidimensional
          result.functionValue = result.bestValue || 'N/A';
        }
      }

      setResults(result);
      console.log('✅ Método ejecutado:', methodConfig.id, '| Iteraciones:', result.iterations?.length || 0);
    } catch (err) {
      setParamErrors({ execution: err.message });
      console.error('Error executing method:', err);
    } finally {
      setIsLoading(false);
    }
  }, [functionExpr, parameters, methodConfig, validateParameters]);

  const handleReset = () => {
    setFunctionExpr('');
    const newDefaults = methodConfig.parameters.reduce((acc, param) => {
      acc[param.name] = param.default !== undefined ? String(param.default) : '';
      return acc;
    }, {});
    setParameters(newDefaults);
    setResults(null);
    setParamErrors({});
    setFunctionError(null);
  };

  return (
    <div className="method-executor">
      <div className="executor-header">
        <h2>{methodConfig.name}</h2>
        <p>{methodConfig.description}</p>
      </div>

      <div className="executor-main">
        {/* Lado izquierdo: Entrada y parámetros */}
        <div className="executor-left">
          <div className="input-card function-card">
            <label className="function-label">
              Función (f(x)) <span className="required">*</span>
            </label>
            <p className="function-description">Ingresa la expresión matemática a analizar</p>
            <AdvancedFunctionInput
              value={functionExpr}
              onChange={(e) => setFunctionExpr(e.target.value)}
              onError={setFunctionError}
              placeholder="Ejemplos: sin(x), x^2 - 4, sqrt(3*x), exp(x)"
            />
            {functionError && <div className="error-message">{functionError}</div>}
          </div>

          <div className="input-card parameters-card">
            <ParametersPanel
              methodConfig={methodConfig}
              parameters={parameters}
              onChange={setParameters}
              errors={paramErrors}
            />
            {paramErrors.interval && (
              <div className="error-message validation-error">
                <span className="error-icon">⚠</span>
                <span className="error-text">{paramErrors.interval}</span>
              </div>
            )}
          </div>

          <div className="actions-bar">
            <button
              className="btn btn-execute"
              onClick={executeMethod}
              disabled={isLoading || functionError}
              title={functionError ? 'Corrige el error en la función' : 'Ejecutar método'}
            >
              {isLoading ? '⏳ Ejecutando...' : '▶ Ejecutar'}
            </button>
            <button className="btn btn-reset" onClick={handleReset}>
              ↻ Reiniciar
            </button>
          </div>
        </div>

        {/* Lado derecho: Gráficas */}
        <div className="executor-right">
          {results ? (
            <GraphicsFlipCard
              iterations={results.iterations}
              functionExpression={functionExpr}
              title={methodConfig.name}
            />
          ) : (
            <div className="empty-graphics">
              <p>Ejecuta el método para ver la gráfica</p>
            </div>
          )}
        </div>
      </div>

      {/* Tabla de iteraciones (abajo, ancho completo) */}
      {results && (
        <div className="executor-footer">
          <ResultsSummary results={results} />
          <div className="footer-table">
            <h3>Iteraciones</h3>
            <IterationsTable
              iterations={results.iterations}
              converged={results.converged}
              error={results.error}
              message={results.message}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default MethodExecutor;
