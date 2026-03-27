import React, { useState } from 'react';
import GraphicsPanel from './GraphicsPanel';
import '../styles/graphicsFlipCard.css';

/**
 * Componente carousel para mostrar múltiples gráficas
 * Navegación con botones y indicadores
 */
export function GraphicsFlipCard({
  iterations = [],
  functionExpression = null
}) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Array de gráficas a mostrar
  const slides = [
    {
      title: '📊 Función',
      type: 'function',
      key: 'function'
    },
    {
      title: '📈 Convergencia',
      type: 'convergence',
      key: 'convergence'
    },
    {
      title: '📉 Error (log)',
      type: 'error',
      key: 'error'
    }
  ];

  const goToSlide = (index) => {
    setCurrentSlide(index % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentChart = slides[currentSlide];

  return (
    <div className="graphics-flip-card">
      {/* Carousel de gráficas */}
      <div className="carousel-container">
        <div className="carousel-wrapper">
          <GraphicsPanel
            iterations={iterations}
            functionExpression={functionExpression}
            title={currentChart.title}
            type={currentChart.type}
            height={450}
          />
        </div>
      </div>

      {/* Indicadores de puntos */}
      <div className="carousel-indicators">
        {slides.map((slide, idx) => (
          <button
            key={slide.key}
            className={`indicator ${idx === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(idx)}
            title={slide.title}
          >
            {slide.title.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Contador de slides */}
      <div className="carousel-counter">
        {currentSlide + 1} / {slides.length}
      </div>
    </div>
  );
}

export default GraphicsFlipCard;
