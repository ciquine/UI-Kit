import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Buttons, Dialogs, Fields, Maps, Pages } from './demos.jsx';
import './layout.css';

const sections = [
  { id: 'buttons', title: 'Кнопки', View: Buttons },
  { id: 'fields', title: 'Поля и форма', View: Fields },
  { id: 'pages', title: 'Пагинация', View: Pages },
  { id: 'dialog', title: 'Модальное окно', View: Dialogs },
  { id: 'map', title: 'Карта 2ГИС', View: Maps },
];

function Showcase() {
  const [hash, setHash] = useState(window.location.hash);
  const active = sections.find((section) => `#${section.id}` === hash) ?? sections[0];
  const View = active.View;

  useEffect(() => {
    function readHash() {
      setHash(window.location.hash);
    }

    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, []);

  useEffect(() => {
    document.title = active.title;
  }, [active.title]);

  return (
    <div className="shell">
      <aside className="sidebar">
        <nav aria-label="Компоненты">
          {sections.map(({ id, title }) => (
            <a key={id} href={`#${id}`} aria-current={id === active.id ? 'page' : undefined}>{title}</a>
          ))}
        </nav>
      </aside>
      <main className="workspace">
        <h1>{active.title}</h1>
        <View />
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Showcase />
  </StrictMode>,
);
