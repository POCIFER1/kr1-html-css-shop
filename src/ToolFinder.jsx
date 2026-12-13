import { useState } from 'react';
import ProductCard from './ProductCard';
import { products } from './products';

const tasks = {
  repair: {
    label: 'Ремонт и сборка',
    options: [
      ['drill', 'Просверлить отверстия', 'Дрель подойдёт для сверления. Выберите сверло под материал.'],
      ['screwdriver', 'Собрать мебель', 'Шуруповёрт удобен для закручивания крепежа.'],
      ['jigsaw', 'Распилить дерево', 'Лобзик подходит для прямых и фигурных пропилов.'],
      ['angle-grinder', 'Разрезать металл или зачистить поверхность', 'Для этих работ подойдёт угловая шлифмашина с диском под нужный материал.'],
      ['drill-bits', 'Подобрать оснастку для сверления и крепежа', 'Набор включает свёрла и биты. Проверьте совместимость с патроном и крепежом.'],
    ],
  },
  garden: {
    label: 'Уход за участком',
    options: [
      ['lawnmower', 'Скосить открытый газон', 'Колёсная газонокосилка подходит для открытых участков.'],
      ['garden-trimmer', 'Подровнять траву у дорожек и ограждений', 'Триммер позволяет обработать места, куда сложно подвести газонокосилку.'],
    ],
  },
  cleaning: {
    label: 'Уборка дома',
    options: [
      ['upright-vacuum', 'Быстро убирать каждый день', 'Вертикальный пылесос удобно брать для регулярной уборки.'],
      ['robot-vacuum', 'Автоматизировать уборку пола', 'Робот-пылесос берёт на себя регулярную уборку пола.'],
      ['compact-vacuum', 'Выбрать компактный пылесос', 'Компактную модель удобно хранить в небольшом помещении.'],
    ],
  },
};

export default function ToolFinder({ onOrder }) {
  const [task, setTask] = useState('');
  const [condition, setCondition] = useState('');
  const [budget, setBudget] = useState('');
  const [result, setResult] = useState(null);
  const options = tasks[task]?.options ?? [];

  function findTool(event) {
    event.preventDefault();
    const option = options.find(([id]) => id === condition);
    if (!option) return;
    const [id, , reason] = option;
    const product = products.find((item) => item.id === id);
    setResult({ product, reason, withinBudget: budget === '' || product.price <= Number(budget) });
  }

  function reset() {
    setTask('');
    setCondition('');
    setBudget('');
    setResult(null);
  }

  return (
    <section className="container section" id="tool-finder" aria-labelledby="finder-title">
      <div className="finder">
        <div className="finder__intro">
          <h2 id="finder-title">Подбор инструмента по задаче</h2>
          <p>Выберите, что хотите сделать, и укажите бюджет, если он ограничен.</p>
        </div>
        <form className="feature-form" onSubmit={findTool} onReset={reset}>
          <label htmlFor="finder-task">Задача</label>
          <select id="finder-task" value={task} required onChange={(event) => {
            setTask(event.target.value);
            setCondition('');
            setResult(null);
          }}>
            <option value="">Выберите задачу</option>
            {Object.entries(tasks).map(([id, { label }]) => <option value={id} key={id}>{label}</option>)}
          </select>
          <label htmlFor="finder-condition">Вид работы</label>
          <select id="finder-condition" value={condition} disabled={!task} required onChange={(event) => {
            setCondition(event.target.value);
            setResult(null);
          }}>
            <option value="">Выберите вид работы</option>
            {options.map(([id, label]) => <option value={id} key={id}>{label}</option>)}
          </select>
          <label htmlFor="finder-budget">Бюджет, ₽</label>
          <input id="finder-budget" type="number" min="0" placeholder="Без ограничения" value={budget} onChange={(event) => {
            setBudget(event.target.value);
            setResult(null);
          }} />
          <div className="feature-actions">
            <button type="submit" className="button button--primary">Подобрать</button>
            <button type="reset" className="button button--outline">Сбросить</button>
          </div>
        </form>
        <div className={result ? 'finder__results' : 'visually-hidden'}>
          <p role="status">{result && (result.withinBudget
            ? `${result.product.name}. ${result.reason}`
            : 'Подходящего товара в рамках бюджета нет. Увеличьте бюджет или выберите другую работу.')}</p>
          {result?.withinBudget && <ProductCard product={result.product} onOrder={onOrder} Heading="h3" />}
        </div>
      </div>
    </section>
  );
}
