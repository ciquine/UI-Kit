import { useEffect, useRef, useState } from 'react';

let mapApi;

function loadMapApi() {
  if (mapApi) return mapApi;

  const script = document.createElement('script');
  script.src = 'https://mapgl.2gis.com/api/js/v1';
  script.async = true;

  mapApi = new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => reject(new Error('Map API timeout')), 15000);

    script.onload = () => {
      window.clearTimeout(timeout);
      if (window.mapgl) {
        resolve(window.mapgl);
      } else {
        reject(new Error('Map API failed to load'));
      }
    };

    script.onerror = () => {
      window.clearTimeout(timeout);
      reject(new Error('Map API failed to load'));
    };

    document.head.append(script);
  }).catch((error) => {
    script.remove();
    mapApi = undefined;
    throw error;
  });

  return mapApi;
}

export function MapView({ apiKey, center: [longitude, latitude], zoom = 13, label = 'Карта 2ГИС' }) {
  const containerRef = useRef(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (!apiKey) return;

    const container = containerRef.current;
    let active = true;
    let map;
    setStatus('loading');

    loadMapApi().then((mapgl) => {
      if (!active) return;

      if (!mapgl.isSupported()) {
        setStatus('unsupported');
        return;
      }

      map = new mapgl.Map(container, {
        key: apiKey,
        center: [longitude, latitude],
        zoom,
      });
      map.once('styleload', () => {
        if (active) setStatus('ready');
      });
      map.on('styleloaderror', () => {
        if (active) setStatus('error');
      });
    }).catch(() => {
      if (active) setStatus('error');
    });

    return () => {
      active = false;
      map?.destroy();
    };
  }, [apiKey, longitude, latitude, zoom]);

  return (
    <section className="list-map" aria-label={label}>
      <div ref={containerRef} className="list-map-canvas" />
      {!apiKey && <p className="list-map-message">Для карты нужен ключ 2ГИС.</p>}
      {apiKey && status === 'loading' && <p className="list-map-message" role="status">Загружаем карту…</p>}
      {apiKey && status === 'unsupported' && (
        <p className="list-map-message" role="alert">Для карты нужен браузер с поддержкой WebGL.</p>
      )}
      {apiKey && status === 'error' && (
        <p className="list-map-message" role="alert">Не удалось загрузить карту. Проверь ключ и подключение.</p>
      )}
    </section>
  );
}
