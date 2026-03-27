import React, { useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { createFunction, evaluateFunction } from '../utils/functionEvaluator';
import '../styles/graphicsPanel.css';

// Registrar componentes de Chart.js
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

/**
 * Componente mejorado que renderiza gráficas con Chart.js
 */
export function GraphicsPanel({ 
  iterations = [],
  functionExpression = null,
  title = "Gráfica",
  type = "values", // "values" | "error" | "function"
  height = 350,
}) {
  const chartRef = useRef(null);

  // Generar datos según el tipo de gráfica
  const getChartData = () => {
    try {
      if (type === 'function' && functionExpression) {
        return getFunctionChartData(functionExpression);
      } else if (type === 'values') {
        return getValuesChartData(iterations);
      } else if (type === 'convergence') {
        return getConvergenceChartData(iterations);
      } else if (type === 'error') {
        return getErrorChartData(iterations);
      }
    } catch (err) {
      console.error('Error generando datos gráfica:', err);
      return { labels: [], datasets: [] };
    }
  };

  const getFunctionChartData = (expr) => {
    try {
      const f = createFunction(expr);
      const points = [];
      const xMin = -10;
      const xMax = 10;
      const step = (xMax - xMin) / 100;

      for (let x = xMin; x <= xMax; x += step) {
        const y = evaluateFunction(f, x);
        if (isFinite(y)) {
          points.push({ x: parseFloat(x.toFixed(4)), y: parseFloat(y.toFixed(4)) });
        }
      }

      return {
        labels: points.map((p, idx) => idx % 10 === 0 ? p.x.toFixed(2) : ''),
        datasets: [{
          label: 'f(x)',
          data: points,
          borderColor: '#00ff88',
          backgroundColor: 'rgba(0, 255, 136, 0.05)',
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 2,
          parsing: { x: 'x', y: 'y' }
        }]
      };
    } catch (err) {
      return { labels: [], datasets: [{ label: 'Error', data: [], borderColor: '#ff6b6b' }] };
    }
  };

  const getValuesChartData = (iters) => {
    if (iters.length === 0) return { labels: [], datasets: [] };

    const data = iters.map((it, idx) => ({
      iter: idx + 1,
      value: it.xr || it.xNext || it.x3 || it.extremum || 0
    }));

    return {
      labels: data.map((d, idx) => idx + 1),
      datasets: [{
        label: 'Convergencia',
        data: data.map(d => d.value),
        borderColor: '#00d9ff',
        backgroundColor: 'rgba(0, 217, 255, 0.05)',
        fill: true,
        tension: 0.3,
        pointBackgroundColor: '#00ff88',
        pointBorderColor: '#00d9ff',
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2
      }]
    };
  };

  const getConvergenceChartData = (iters) => {
    if (iters.length === 0) return { labels: [], datasets: [] };

    const data = iters.map((it, idx) => {
      const xValue = it.xr || it.xNext || it.x3 || it.extremum || it.x || 0;
      return {
        iter: idx + 1,
        value: xValue
      };
    });

    return {
      labels: data.map(d => d.iter),
      datasets: [
        {
          label: 'Valor de x',
          data: data.map(d => d.value),
          borderColor: '#00ff88',
          backgroundColor: 'rgba(0, 255, 136, 0.05)',
          fill: false,
          tension: 0.3,
          pointBackgroundColor: '#00ff88',
          pointBorderColor: '#00ff88',
          pointRadius: 4,
          pointHoverRadius: 6,
          borderWidth: 2
        }
      ]
    };
  };

  const getErrorChartData = (iters) => {
    const errors = iters
      .map((it, idx) => ({
        iter: idx + 1,
        error: it.error > 0 ? Math.log10(Math.max(it.error, 1e-15)) : -15
      }))
      .filter(d => isFinite(d.error));

    if (errors.length === 0) return { labels: [], datasets: [] };

    return {
      labels: errors.map(d => d.iter),
      datasets: [{
        label: 'Error (log₁₀)',
        data: errors.map(d => d.error),
        borderColor: '#ff6b6b',
        backgroundColor: 'rgba(255, 107, 107, 0.05)',
        fill: true,
        tension: 0.3,
        pointBackgroundColor: '#ff6b6b',
        pointBorderColor: '#ff6b6b',
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2,
        borderDash: [5, 5]
      }]
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      filler: { propagate: true },
      legend: {
        display: true,
        labels: { 
          color: '#00d9ff',
          font: { size: 12 },
          usePointStyle: true,
          padding: 15
        }
      },
      tooltip: {
        backgroundColor: 'rgba(26, 26, 46, 0.9)',
        titleColor: '#00d9ff',
        bodyColor: '#00ff88',
        borderColor: '#00d9ff',
        borderWidth: 1,
        padding: 8,
        titleFont: { weight: 'bold' },
        bodyFont: { size: 12 },
        callbacks: {
          label: (ctx) => {
            let label = ctx.dataset.label || '';
            if (label) label += ': ';
            if (ctx.parsed.y !== null) {
              label += parseFloat(ctx.parsed.y).toFixed(6);
            }
            return label;
          }
        }
      }
    },
    scales: type === 'convergence' ? {
      x: {
        ticks: {
          color: '#00d9ff',
          font: { size: 11 },
        },
        grid: {
          color: 'rgba(0, 217, 255, 0.1)',
          drawBorder: true,
          borderColor: '#00d9ff'
        }
      },
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        ticks: {
          color: '#00ff88',
          font: { size: 11 },
          callback: function(value) {
            return value.toFixed(4);
          }
        },
        grid: {
          color: 'rgba(0, 255, 136, 0.1)',
          drawBorder: true,
          borderColor: '#00ff88'
        },
        title: {
          display: true,
          text: 'Valor de x',
          color: '#00ff88'
        }
      }
    } : {
      x: {
        ticks: {
          color: '#00d9ff',
          font: { size: 11 },
        },
        grid: {
          color: 'rgba(0, 217, 255, 0.1)',
          drawBorder: true,
          borderColor: '#00d9ff'
        }
      },
      y: {
        ticks: {
          color: '#00d9ff',
          font: { size: 11 },
          callback: function(value) {
            if (type === 'error') return value.toFixed(1);
            return value.toFixed(2);
          }
        },
        grid: {
          color: 'rgba(0, 217, 255, 0.1)',
          drawBorder: true,
          borderColor: '#00d9ff'
        }
      }
    }
  };

  const chartData = getChartData();

  return (
    <div className="graphics-panel">
      <div className="graphics-header">
        <h3>{title}</h3>
        <span className="chart-type-badge">{
          type === 'function' ? '📊 Función' :
          type === 'convergence' ? '📈 Convergencia' :
          type === 'values' ? '📈 Valores' :
          '📉 Error (log)'
        }</span>
      </div>
      <div className="graphics-container" style={{ height: `${height}px`, position: 'relative' }}>
        {chartData.datasets.length > 0 ? (
          <Line ref={chartRef} data={chartData} options={chartOptions} />
        ) : (
          <div className="no-data-message">
            <p>No hay datos para graficar</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default GraphicsPanel;
