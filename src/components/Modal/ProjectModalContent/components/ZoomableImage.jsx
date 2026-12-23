import { useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { ZoomIn, ZoomOut } from 'lucide-react';

const ZoomableImage = ({ 
  image, 
  zoom, 
  onZoom, 
  onZoomIn, 
  onZoomOut,
  alt 
}) => {
  const { t } = useTranslation();
  const imageRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (zoom <= 1) return;
    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    imageRef.current.style.transformOrigin = `${x * 100}% ${y * 100}%`;
  }, [zoom]);

  const handleImageClick = useCallback((e) => {
    if (zoom >= 2.5) {
      onZoom(1);
      return;
    }

    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    imageRef.current.style.transformOrigin = `${x * 100}% ${y * 100}%`;
    onZoom(2.5);
  }, [zoom, onZoom]);

  return (
    <div className="zoomable-image">
      <div className="zoom-controls">
        <button type="button" onClick={onZoomOut} className="icon-button" aria-label={t('modal.zoom_out')}>
          <ZoomOut size={20} aria-hidden="true" />
        </button>
        <button type="button" onClick={onZoomIn} className="icon-button" aria-label={t('modal.zoom_in')}>
          <ZoomIn size={20} aria-hidden="true" />
        </button>
      </div>

      <div 
        className="image-wrapper"
        onMouseMove={handleMouseMove}
      >
        <img 
          ref={imageRef}
          src={image} 
          alt={alt}
          onClick={handleImageClick}
          style={{
            transform: `scale(${zoom})`,
          }}
          className={zoom > 1 ? 'zoomed' : 'zoomable'}
        />
      </div>
    </div>
  );
};

export default ZoomableImage;
