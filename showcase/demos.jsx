import { useState } from 'react';
import { Button, Dialog, MapView, Pagination, TextField } from '../ui/index.js';

export function Buttons() {
  const [count, setCount] = useState(0);

  function countClick() {
    setCount((previous) => previous + 1);
  }

  return (
    <div className="demo-grid button-grid">
      <section className="sample button-sample">
        <div>
          <h2>Варианты</h2>
          <div className="button-row">
            <Button onClick={countClick}>Основная</Button>
            <Button tone="secondary" onClick={countClick}>Дополнительная</Button>
            <Button tone="quiet" onClick={countClick}>Текстовая</Button>
          </div>
        </div>
        <div>
          <h2>Размеры и состояния</h2>
          <div className="button-row">
            <Button size="small" onClick={countClick}>Маленькая</Button>
            <Button onClick={countClick}>Обычная</Button>
            <Button disabled>Недоступна</Button>
          </div>
        </div>
      </section>
      <section className="sample count-sample" aria-labelledby="count-title">
        <h2 id="count-title">Нажатия</h2>
        <output className="count" aria-labelledby="count-title">{count}</output>
        <Button tone="secondary" size="small" onClick={() => setCount(0)}>Сбросить</Button>
      </section>
    </div>
  );
}

export function Fields() {
  const [submittedName, setSubmittedName] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSubmittedName(data.get('name').trim());
  }

  return (
    <div className="demo-grid">
      <section className="sample" aria-labelledby="form-title">
        <h2 id="form-title">Контактные данные</h2>
        <form className="field-stack" onSubmit={handleSubmit} onChange={() => setSubmittedName('')}>
          <TextField label="Имя" name="name" autoComplete="name" pattern={'.*\\S.*'} required />
          <TextField label="Электронная почта" name="email" type="email" autoComplete="email" required />
          <div><Button type="submit">Проверить форму</Button></div>
          {submittedName && <p className="result" role="status">{submittedName}, форма заполнена.</p>}
        </form>
      </section>
      <section className="sample" aria-labelledby="states-title">
        <h2 id="states-title">Состояния поля</h2>
        <div className="field-stack">
          <TextField label="Почта с ошибкой" defaultValue="name@" type="email" error="Введи адрес целиком." />
          <TextField label="Недоступное поле" defaultValue="Заполнено автоматически" disabled />
        </div>
      </section>
    </div>
  );
}

const plants = ['Монстера', 'Фикус', 'Плющ', 'Алоэ', 'Хлорофитум', 'Папоротник', 'Маранта', 'Пилея', 'Драцена'];
const pageSize = 3;

export function Pages() {
  const [page, setPage] = useState(1);
  const start = (page - 1) * pageSize;

  return (
    <section className="sample list-sample" aria-labelledby="plants-title">
      <h2 id="plants-title">Комнатные растения</h2>
      <ul className="plant-list">
        {plants.slice(start, start + pageSize).map((plant) => <li key={plant}>{plant}</li>)}
      </ul>
      <Pagination page={page} pageCount={Math.ceil(plants.length / pageSize)} onPageChange={setPage} />
    </section>
  );
}

export function Dialogs() {
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  function showDialog() {
    setConfirmed(false);
    setOpen(true);
  }

  function confirm() {
    setConfirmed(true);
    setOpen(false);
  }

  return (
    <section className="sample dialog-sample">
      <Button onClick={showDialog}>Открыть окно</Button>
      {confirmed && <p className="result" role="status">Действие подтверждено.</p>}
      <Dialog open={open} title="Подтвердить действие?" onDismiss={() => setOpen(false)}>
        <div className="button-row">
          <Button onClick={confirm}>Подтвердить</Button>
          <Button tone="secondary" onClick={() => setOpen(false)}>Отмена</Button>
        </div>
      </Dialog>
    </section>
  );
}

const mapKey = import.meta.env.VITE_MAP_KEY?.trim();

export function Maps() {
  return (
    <section className="sample map-sample" aria-labelledby="city-title">
      <h2 id="city-title">Екатеринбург</h2>
      <MapView apiKey={mapKey} center={[60.6057, 56.8389]} label="Карта Екатеринбурга" />
    </section>
  );
}
