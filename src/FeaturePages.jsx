import { useState } from 'react';
import { phoneLink, phoneNumber } from './contact-details';
import { earnRate, estimateLoyalty, redemptionLimit, welcomePoints } from './loyalty';
import { formatPrice } from './product-pricing';
import { useShop } from './Shop';

const services = [
  {
    title: 'Консультация по выбору инструмента',
    description: 'Расскажите о работе, материалах и бюджете. Поможем подобрать тип инструмента и оснастку.',
    details: ['Подбор под конкретный вид работы', 'Сравнение вариантов в вашем бюджете'],
  },
  {
    title: 'Помощь с первым запуском',
    description: 'Уточните, что входит в комплект, как подготовить инструмент к работе и какую оснастку подобрать.',
    details: ['Проверка комплектации', 'Подбор совместимой оснастки'],
  },
  {
    title: 'Помощь с гарантийным обращением',
    description: 'Подскажем, какие документы подготовить и куда обратиться. Укажите модель и опишите проблему.',
    details: ['Уточнение условий по модели', 'Подготовка сведений для обращения'],
  },
];

const serviceSteps = [
  ['Выберите услугу', 'Откройте заявку из карточки нужной услуги или позвоните по телефону магазина.'],
  ['Подготовьте детали', 'Для подбора укажите задачу, материал и бюджет. Если инструмент уже куплен, запишите модель, дату покупки и опишите вопрос.'],
  ['Свяжитесь с магазином', 'Сообщите подготовленные сведения по телефону и уточните дальнейшие шаги. Форма на сайте проверяет поля заявки в браузере.'],
];

const loyaltyQuestions = [
  ['Где посмотреть баллы?', 'После вступления демобаланс появится на этой странице и в личном кабинете. В корзине можно увидеть расчёт для выбранных товаров.'],
  ['Почему сумма к оплате в примере отличается от итога в корзине?', 'Калькулятор показывает, как сработало бы списание. Корзина показывает стоимость товаров по каталогу.'],
  ['Почему мой демобаланс пропал в другом браузере?', 'Участие хранится в браузере, в котором вы вступили в программу. После очистки данных сайта можно вступить снова.'],
];

const exampleTotal = 5000;
const loyaltyExample = estimateLoyalty(exampleTotal);

export function ServicesPage({ onService }) {
  return (
    <div className="container page feature-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <a href="index.html">Главная</a>
        <span aria-current="page">Услуги</span>
      </nav>
      <section className="feature-page__primary" aria-labelledby="services-title">
        <h1 id="services-title">Услуги</h1>
        <p className="page-lead">Помощь с выбором, настройкой и гарантийным обращением.</p>
        <div className="products-grid">
          {services.map(({ title, description, details }) => (
            <article className="shop-panel service-card" key={title}>
              <h2>{title}</h2>
              <p>{description}</p>
              <ul className="feature-list">{details.map((item) => <li key={item}>{item}</li>)}</ul>
              <button type="button" className="button button--primary" aria-label={`Подготовить заявку: ${title}`}
                onClick={() => onService(title)}>Подготовить заявку</button>
            </article>
          ))}
        </div>
        <a className="text-link feature-page__jump" href="#service-steps">Как обратиться за услугой ↓</a>
      </section>
      <section className="feature-page__secondary" id="service-steps" aria-labelledby="service-steps-title">
        <h2 id="service-steps-title">Как обратиться за услугой</h2>
        <ol className="service-steps">
          {serviceSteps.map(([title, description]) => (
            <li key={title}><h3>{title}</h3><p>{description}</p></li>
          ))}
        </ol>
        <div className="feature-callout">
          <div>
            <h3>Есть вопрос по услуге?</h3>
            <p>Позвоните, чтобы уточнить, как получить помощь по вашей модели.</p>
          </div>
          <a className="button button--primary" href={phoneLink}>{phoneNumber}</a>
        </div>
      </section>
    </div>
  );
}

export function LoyaltyPage() {
  const { shop, update } = useShop();
  const [status, setStatus] = useState('');
  const [amount, setAmount] = useState('');
  const total = Number(amount);
  const validAmount = amount !== '' && Number.isSafeInteger(total) && total >= 0;
  const { redemption, earned } = estimateLoyalty(validAmount ? total : 0);

  function join() {
    const saved = update({ type: 'join-loyalty' });
    setStatus(saved ? 'Участие сохранено.' : 'Участие включено на этой странице. Браузер не разрешил его сохранить.');
  }

  return (
    <div className="container page feature-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <a href="index.html">Главная</a>
        <span aria-current="page">Программа лояльности</span>
      </nav>
      <section className="feature-page__primary" aria-labelledby="loyalty-title">
        <h1 id="loyalty-title">Программа лояльности</h1>
        <p className="page-lead">Демонстрационная программа. Участие хранится в браузере, расчёты показывают пример.</p>
        <div className="loyalty-benefits">
          <p><strong>{welcomePoints}</strong> баллов за вступление</p>
          <p><strong>{earnRate}%</strong> начисление баллами</p>
          <p><strong>До {redemptionLimit}%</strong> можно оплатить баллами</p>
        </div>
        <div className="shop-account loyalty-panels">
          <section className="shop-panel">
            <h2>Как работают баллы</h2>
            <ul className="feature-list">
              <li>При расчёте скидки 1 балл равен 1 ₽.</li>
              <li>Баллы начисляются на сумму после списания с округлением вниз.</li>
            </ul>
            {shop.loyaltyMember
              ? <p><strong>Ваш демобаланс: {welcomePoints} баллов</strong></p>
              : <button type="button" className="button button--primary" onClick={join}>Вступить в программу</button>}
            <div role="status">{status}</div>
          </section>
          <section className="shop-panel">
            <h2>Рассчитать баллы</h2>
            <div className="feature-form">
              <label htmlFor="loyalty-amount">Сумма покупки, ₽</label>
              <input id="loyalty-amount" type="number" min="0" value={amount} placeholder="Например, 5 000"
                onChange={(event) => setAmount(event.target.value)} />
            </div>
            <div role="status">
              {validAmount && <>
                <p>Можно списать {redemption} баллов.</p>
                <p>К оплате в примере <strong>{formatPrice(total - redemption)}</strong>.</p>
                <p>Начислится {earned} баллов.</p>
              </>}
              {amount !== '' && !validAmount && <p>Введите сумму в целых рублях от 0.</p>}
            </div>
          </section>
        </div>
        <a className="text-link feature-page__jump" href="#loyalty-example">Посмотреть пример расчёта ↓</a>
      </section>
      <section className="feature-page__secondary" id="loyalty-example" aria-labelledby="loyalty-example-title">
        <h2 id="loyalty-example-title">Пример расчёта</h2>
        <p className="feature-page__intro">Покупка на {formatPrice(exampleTotal)} с приветственными баллами.</p>
        <dl className="loyalty-breakdown">
          <div><dt>Списание</dt><dd>{loyaltyExample.redemption} баллов</dd></div>
          <div><dt>К оплате</dt><dd>{formatPrice(exampleTotal - loyaltyExample.redemption)}</dd></div>
          <div><dt>Начисление</dt><dd>{loyaltyExample.earned} баллов</dd></div>
        </dl>
        <div className="loyalty-questions">
          <h3>Вопросы о программе</h3>
          {loyaltyQuestions.map(([question, answer]) => (
            <details className="faq__item" key={question}>
              <summary>{question}<span className="faq__toggle" aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
