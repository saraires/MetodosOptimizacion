import { evaluateFunction, evaluateMultivariate } from '../../utils/functionEvaluator';

/**
 * MÉTODO DE LA RAZÓN DORADA
 * Optimización de funciones unimodales usando la razón dorada φ ≈ 0.618
 * @param {function} f - Función a optimizar (encuentra máximo)
 * @param {number} xl - Límite inferior
 * @param {number} xu - Límite superior
 * @param {number} tolerance - Tolerancia
 * @returns {Object} {optimum, iterations, converged, finalError, evaluations}
 */
export function goldenRatio(f, xl, xu, tolerance) {
  const iterations = [];
  const phi = (Math.sqrt(5) - 1) / 2; // ≈ 0.618
  let iteration = 0;
  let error = Infinity;

  let xl_curr = xl;
  let xu_curr = xu;
  let d = phi * (xu_curr - xl_curr);

  let x1 = xl_curr + d;
  let x2 = xu_curr - d;

  let fx1 = evaluateFunction(f, x1);
  let fx2 = evaluateFunction(f, x2);

  while (error > tolerance && iteration < 10000) {
    error = Math.abs(xu_curr - xl_curr);

    iterations.push({
      iteration: iteration + 1,
      xl: parseFloat(xl_curr.toFixed(10)),
      xu: parseFloat(xu_curr.toFixed(10)),
      x1: parseFloat(x1.toFixed(10)),
      x2: parseFloat(x2.toFixed(10)),
      fx1: parseFloat(fx1.toFixed(10)),
      fx2: parseFloat(fx2.toFixed(10)),
      d: parseFloat(d.toFixed(10)),
      error: parseFloat(error.toFixed(10)),
    });

    // Decidir qué intervalo eliminar basado en f(x1) vs f(x2)
    if (fx2 > fx1) {
      xl_curr = x1;
      x1 = x2;
      fx1 = fx2;
      d = phi * (xu_curr - xl_curr);
      x2 = xu_curr - d;
      fx2 = evaluateFunction(f, x2);
    } else {
      xu_curr = x2;
      x2 = x1;
      fx2 = fx1;
      d = phi * (xu_curr - xl_curr);
      x1 = xl_curr + d;
      fx1 = evaluateFunction(f, x1);
    }

    iteration++;
  }

  const optimum = (xl_curr + xu_curr) / 2;
  const optimalValue = evaluateFunction(f, optimum);

  return {
    optimum,
    optimalValue,
    iterations,
    converged: error <= tolerance,
    error,
    finalError: error,
    totalIterations: iterations.length,
    message: error <= tolerance ? 'Convergencia alcanzada' : 'Se alcanzó máximo de iteraciones'
  };
}

/**
 * BÚSQUEDA ALEATORIA
 * Muestreo aleatorio para optimización multidimensional
 * @param {function} f - Función multidimensional
 * @param {number} xl - Límite inferior X
 * @param {number} xu - Límite superior X
 * @param {number} yl - Límite inferior Y
 * @param {number} yu - Límite superior Y
 * @param {number} samples - Número de muestras
 * @param {number} zl - Límite inferior Z (opcional)
 * @param {number} zu - Límite superior Z (opcional)
 * @returns {Object} {optimum, iterations, bestValue, samples}
 */
export function randomSearch(f, xl, xu, yl, yu, samples = 10000, zl = null, zu = null) {
  const iterations = [];
  let maxF = -Infinity;
  let bestPoint = { x: null, y: null, z: null };
  const use3D = zl !== null && zu !== null;

  for (let i = 0; i < samples; i++) {
    // Generar puntos aleatorios
    const r1 = Math.random();
    const r2 = Math.random();
    const x = xl + (xu - xl) * r1;
    const y = yl + (yu - yl) * r2;

    let fx;
    if (use3D) {
      const r3 = Math.random();
      const z = zl + (zu - zl) * r3;
      fx = evaluateMultivariate(f, [x, y, z]);
      if (fx > maxF) {
        maxF = fx;
        bestPoint = { x, y, z };
      }
      
      if (i % Math.max(1, Math.floor(samples / 100)) === 0) {
        iterations.push({
          iteration: i + 1,
          x: parseFloat(x.toFixed(10)),
          y: parseFloat(y.toFixed(10)),
          z: parseFloat(z.toFixed(10)),
          fx: parseFloat(fx.toFixed(10)),
          maxF: parseFloat(maxF.toFixed(10)),
        });
      }
    } else {
      fx = evaluateMultivariate(f, [x, y]);
      if (fx > maxF) {
        maxF = fx;
        bestPoint = { x, y };
      }

      // Guardar solo cada 1% de las evaluaciones para no saturar
      if (i % Math.max(1, Math.floor(samples / 100)) === 0) {
        iterations.push({
          iteration: i + 1,
          x: parseFloat(x.toFixed(10)),
          y: parseFloat(y.toFixed(10)),
          fx: parseFloat(fx.toFixed(10)),
          maxF: parseFloat(maxF.toFixed(10)),
        });
      }
    }
  }

  return {
    optimum: bestPoint,
    iterations,
    bestValue: maxF,
    totalSamples: samples,
    error: 0,
    finalError: 0,
    totalIterations: samples,
    converged: true,
    message: `Búsqueda completada con ${samples} muestras aleatorias`
  };
}

/**
 * BÚSQUEDA ALEATORIA CON GRID (Híbrida)
 * Combina búsqueda aleatoria con grid para mejor cobertura
 * @param {function} f - Función
 * @param {number} xl - Límite inferior X
 * @param {number} xu - Límite superior X
 * @param {number} yl - Límite inferior Y
 * @param {number} yu - Límite superior Y
 * @param {number} gridPoints - Puntos por dimensión en el grid
 * @param {number} randomSamples - Muestras aleatorias adicionales
 * @returns {Object} Resultados de optimización
 */
export function randomSearchHybrid(f, xl, xu, yl, yu, gridPoints = 20, randomSamples = 1000) {
  let maxF = -Infinity;
  let bestPoint = { x: null, y: null };
  const iterations = [];

  // Primero: búsqueda en grid
  const stepX = (xu - xl) / (gridPoints - 1);
  const stepY = (yu - yl) / (gridPoints - 1);

  for (let i = 0; i < gridPoints; i++) {
    for (let j = 0; j < gridPoints; j++) {
      const x = xl + i * stepX;
      const y = yl + j * stepY;
      const fx = evaluateMultivariate(f, [x, y]);

      if (fx > maxF) {
        maxF = fx;
        bestPoint = { x, y };
      }
    }
  }

  // Segundo: muestreo aleatorio alrededor del mejor punto
  const rangeX = (xu - xl) * 0.2;
  const rangeY = (yu - yl) * 0.2;
  const xMin = Math.max(xl, bestPoint.x - rangeX);
  const xMax = Math.min(xu, bestPoint.x + rangeX);
  const yMin = Math.max(yl, bestPoint.y - rangeY);
  const yMax = Math.min(yu, bestPoint.y + rangeY);

  for (let i = 0; i < randomSamples; i++) {
    const x = xMin + Math.random() * (xMax - xMin);
    const y = yMin + Math.random() * (yMax - yMin);
    const fx = evaluateMultivariate(f, [x, y]);

    if (fx > maxF) {
      maxF = fx;
      bestPoint = { x, y };
    }
  }

  iterations.push({
    iteration: gridPoints * gridPoints + randomSamples,
    x: parseFloat(bestPoint.x.toFixed(10)),
    y: parseFloat(bestPoint.y.toFixed(10)),
    maxF: parseFloat(maxF.toFixed(10)),
  });

  return {
    optimum: bestPoint,
    iterations,
    bestValue: maxF,
    totalEvaluations: gridPoints * gridPoints + randomSamples,
    error: 0,
    finalError: 0,
    totalIterations: gridPoints * gridPoints + randomSamples,
    converged: true,
    message: `Búsqueda híbrida: grid ${gridPoints}x${gridPoints} + ${randomSamples} muestras aleatorias`
  };
}

export default {
  goldenRatio,
  randomSearch,
  randomSearchHybrid,
};
