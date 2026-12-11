// Портфолио noise. Данные проектов — в списке P ниже. Скриншоты: works/<id>/d1..d7.webp, m1..m3.webp, thumb.webp
(()=>{
// Проекты студии. Картинки лежат в works/<id>/: 1.webp, 2.webp (экраны), m.webp (телефон), thumb.webp (для папки).
// Чтобы добавить работу — положите картинки в works/<id>/ и добавьте объект в список.
const BASE=document.currentScript.src;const IMG=new URL('./',BASE).href;
const P = [
  {id:'scarecrow',name:'SCARECROW',title:'SCARECROW — магазин одежды в Telegram',cat:'shop',fmt:'Магазин + Telegram',st:'live',
   url:'scarecrowshop.netlify.app',href:'https://scarecrowshop.netlify.app',
   lead:'Магазин винтажной и брендовой одежды, который открывается прямо внутри Telegram. Покупатель листает каталог, кладёт вещи в корзину и оформляет заказ, не выходя из мессенджера.',
   area:'Одежда',
   d:['Главная','Каталог','Фильтры','Карточка товара','Корзина и заказ','Каталог, страницы'],m:['Главная','Каталог','Карточка товара'],
   did:['Каталог с поиском, фильтрами и карточками товаров','Корзина и оформление заказа','Админка: заказы, товары, промокоды, статистика','Telegram-бот: уведомления о заказах и рассылки']},
  {id:'smth',name:'smth shop',title:'smth shop — интернет-магазин streetwear',cat:'shop',fmt:'Интернет-магазин',st:'live',
   url:'smth shop',href:'',
   lead:'Магазин уличной одежды: каталог по категориям, умный поиск, избранное, личный кабинет с отслеживанием заказа и своя админка.',
   area:'Одежда',
   d:['Главная','Новинки','Каталог','Страница товара','Доставка и размеры','Журнал','Журнал на главной'],m:['Главная','Каталог','Страница товара'],
   did:['Умный поиск: понимает опечатки и неправильную раскладку','Корзина, оформление заказа и личный кабинет с трекингом','Админка: заказы, товары, фото, статусы доставки','SEO: страницы товаров готовы к Google и Яндексу']},
  {id:'noise2',name:'noise',title:'noise — сайт дизайнера',cat:'land',fmt:'Лендинг',st:'live',
   url:'noise-two-pi.vercel.app',href:'https://noise-two-pi.vercel.app',
   lead:'Личный сайт дизайнера: тёмная эстетика, жидкий металл, интерактивная обложка и рассказ об услугах — графика, сайты, айдентика.',
   area:'Дизайн',
   d:['Первый экран','Интерактивная обложка','Услуги: графика','Услуги: сайты','Как это работает','О подходе','Контакты'],m:['Первый экран','Обложка','Как это работает'],
   did:['Атмосферный первый экран','Интерактивная обложка — открывается по нажатию','Блок услуг: графический дизайн, сайты, айдентика','Адаптив под телефон']},
  // Демо-проекты студии: компании вымышленные, сайты открываются по ссылке
  {"id":"d-psy","name":"Вера Лесная","title":"Вера Лесная — сайт психолога","cat":"card","fmt":"Сайт-визитка","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-psy","href":"https://6cc9sd8khk-sketch.github.io/demo-psy/","lead":"Спокойная визитка психолога: первый экран дышит вместе с посетителем, горизонтальная прогулка по кабинету, цены и мягкая запись на первую встречу.","area":"Психология","d":["Первый экран — дыхание","С чем работаю","Кабинет","Цены","Запись"],"m":["Первый экран","Запросы","Цены"],"did":["Дыхательная анимация на первом экране","Горизонтальная лента «кабинет»","Прозрачные цены и формат встреч","Форма записи с выбором удобного времени"]},
  {"id":"d-inkhole","name":"INKHOLE","title":"INKHOLE — сайт тату-мастера","cat":"card","fmt":"Сайт-визитка","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-inkhole","href":"https://6cc9sd8khk-sketch.github.io/demo-inkhole/","lead":"Дерзкая визитка тату-мастера: линза-«прожектор» проявляет цвет на чёрно-белом фото, флеш-эскизы рассыпаются из стопки, запись по зонам тела.","area":"Тату","d":["Первый экран — линза","Флеш-эскизы","Работы","Прайс","Запись на сеанс"],"m":["Первый экран","Флеш-эскизы","Запись"],"did":["Линза под курсором проявляет цвет","Стопка флеш-эскизов раскладывается при прокрутке","Кликабельный силуэт для выбора места тату","Прайс-билеты и памятка по уходу"]},
  {"id":"d-govori","name":"Говори","title":"«Говори» — репетитор сербского","cat":"card","fmt":"Сайт-визитка","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-govori","href":"https://6cc9sd8khk-sketch.github.io/demo-govori/","lead":"Яркая визитка репетитора сербского: буквы перелистываются между кириллицей и латиницей, на прокрутке идёт живой диалог в пекарне, тест на уровень с конфетти.","area":"Образование","d":["Первый экран","Чат в пекарне","Тест на уровень","Словарь","Тарифы"],"m":["Первый экран","Чат в пекарне","Тест"],"did":["Заголовок переключается кириллица ↔ латиница","Чат-сцена: диалог в пекарне по мере прокрутки","Тест на уровень языка с результатом","Колода карточек слов и тарифы"]},
  {"id":"d-chisto","name":"Чисто","title":"«Чисто» — клининговая компания","cat":"land","fmt":"Лендинг Basic","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-chisto","href":"https://6cc9sd8khk-sketch.github.io/demo-chisto/","lead":"Лендинг клининга, где первый экран нужно «протереть» курсором. Чек-лист уборки отмечается при прокрутке, калькулятор печатает чек.","area":"Клининг","d":["Первый экран — протрите экран","Калькулятор уборки","Чек-лист уборки","До и после","Заявка"],"m":["Первый экран","Калькулятор","Чек-лист"],"did":["Первый экран стирается курсором или пальцем","Калькулятор, который «печатает» чек","Чек-лист уборки отмечается на прокрутке","Слайдер «до / после» и заявка с суммой"]},
  {"id":"d-glosslab","name":"Gloss Lab","title":"Gloss Lab — студия детейлинга","cat":"land","fmt":"Лендинг Basic","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-glosslab","href":"https://6cc9sd8khk-sketch.github.io/demo-glosslab/","lead":"Тёмный «хромовый» лендинг детейлинга: блики на заголовке следуют за курсором, машина-чертёж со сканером зон, 6 слоёв защиты собираются в 3D-стопку.","area":"Авто","d":["Первый экран","Зоны услуг","Слои защиты","Пакеты","Запись"],"m":["Первый экран","Слои защиты","Пакеты"],"did":["Хромовый заголовок с бликом за курсором","Машина-чертёж с зонами услуг","3D-стопка слоёв защиты со счётчиком микрон","Пакеты, галерея и выбор дня записи"]},
  {"id":"d-zefir","name":"Зефир","title":"«Зефир» — торты на заказ","cat":"land","fmt":"Лендинг Basic","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-zefir","href":"https://6cc9sd8khk-sketch.github.io/demo-zefir/","lead":"Нежный лендинг кондитера: при прокрутке торт собирается слой за слоем — бисквит, крем, глазурь, ягоды и свеча. Конструктор считает цену сразу.","area":"Кондитерская","d":["Первый экран","Торт собирается слоями","Конструктор торта","Меню","Заказ"],"m":["Первый экран","Торт собирается","Конструктор"],"did":["Торт собирается слоями при прокрутке","Конструктор торта с живой ценой","Меню десертов с объёмными карточками","Подпись кондитера рисуется сама"]},
  {"id":"d-pravo","name":"Право","title":"«Право» — помощь с ВНЖ в Сербии","cat":"land","fmt":"Лендинг Business","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-pravo","href":"https://6cc9sd8khk-sketch.github.io/demo-pravo/","lead":"Строгий лендинг юристов по ВНЖ: карта ВНЖ с голограммой, «Отказ» меняется на «Решено», папка дела заполняется по этапам с финальной печатью.","area":"Юридические услуги","d":["Первый экран","Подбор основания","Услуги","Этапы — папка дела","Цены"],"m":["Первый экран","Подбор основания","Этапы"],"did":["Карта ВНЖ с голограммой и печатью «Одобрено»","Мастер-подбор основания из 3 вопросов","Папка дела: этапы отмечаются при прокрутке","Прайс, ответы на вопросы и заявка"]},
  {"id":"d-pulse","name":"PULSE","title":"PULSE — фитнес-студия","cat":"land","fmt":"Лендинг Business","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-pulse","href":"https://6cc9sd8khk-sketch.github.io/demo-pulse/","lead":"Энергичный лендинг фитнес-студии: большой PULSE бьётся в такт пульсу, на прокрутке зоны от 90 до 175 ударов и экран краснеет. Расписание с местами.","area":"Фитнес","d":["Первый экран","Зоны пульса","Расписание","Тренеры","Абонементы"],"m":["Первый экран","Зоны пульса","Расписание"],"did":["Логотип бьётся в такт пульсу","Горизонтальная сцена зон пульса с кардиограммой","Расписание с фильтром и свободными местами","Абонементы с переключателем «месяц / год»"]},
  {"id":"d-adria","name":"ADRIA Estates","title":"ADRIA Estates — виллы в Черногории","cat":"land","fmt":"Лендинг Premium","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-adria","href":"https://6cc9sd8khk-sketch.github.io/demo-adria/","lead":"Премиальный лендинг вилл на Адриатике: фото раскрывается из арочного окна на весь экран, день сменяется закатом. Карточки вилл с расчётом расходов и карта побережья.","area":"Недвижимость","d":["Первый экран — арочное окно","Закат над морем","Коллекция вилл","Карточка виллы","Локации"],"m":["Первый экран","Закат","Коллекция"],"did":["Арочное окно раскрывается в закат при прокрутке","Коллекция вилл с фильтром","Карточка виллы: галерея и калькулятор покупки или аренды","Карта побережья с прорисовкой маршрута"]},
  {"id":"d-orbita","name":"ORBITA","title":"ORBITA — механические часы","cat":"land","fmt":"Лендинг Premium","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-orbita","href":"https://6cc9sd8khk-sketch.github.io/demo-orbita/","lead":"Тёмный продуктовый лендинг часов: при прокрутке корпус раскладывается на 3D-слои механизма, часы идут в реальном времени, а в конфигураторе собирается своя модель.","area":"Часы","d":["Первый экран","Часы разбираются на слои","Механизм","Конфигуратор","История марки"],"m":["Первый экран","Слои механизма","Конфигуратор"],"did":["Часы разбираются на 3D-слои при прокрутке","Часы на первом экране идут в реальном времени","Конфигуратор: корпус, циферблат, ремешок, гравировка","Плавный скролл, свой курсор и прелоадер"]},
  {"id":"d-belaya","name":"Белая линия","title":"«Белая линия» — стоматология","cat":"corp","fmt":"Многостраничный сайт","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-belaya","href":"https://6cc9sd8khk-sketch.github.io/demo-belaya/","lead":"Сайт клиники из 5 страниц: зуб в разрезе раскладывается на слои и получает имплант, переходы между страницами, калькулятор по зубной арке и прайс с рассрочкой.","area":"Медицина","d":["Главная","Зуб в разрезе","Имплант","Калькулятор имплантации","Цены с рассрочкой"],"m":["Главная","Зуб в разрезе","Калькулятор"],"did":["Зуб раскладывается на слои, затем ставится имплант","5 страниц с анимированными переходами","Калькулятор имплантации по зубной арке","Онлайн-запись в 4 шага и прайс с рассрочкой"]},
  {"id":"d-tranzit","name":"Транзит","title":"«Транзит» — логистическая компания","cat":"corp","fmt":"Корпоративный сайт","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-tranzit","href":"https://6cc9sd8khk-sketch.github.io/demo-tranzit/","lead":"Корпоративный сайт перевозчика: табло отправлений с перелистыванием, грузовик едет по карте Белград → Мюнхен с камерой и счётчиками, трекинг груза по номеру.","area":"Логистика","d":["Главная — табло отправлений","Грузовик в пути","Доставлено","Калькулятор ставки","Отслеживание груза"],"m":["Главная","Грузовик в пути","Отслеживание"],"did":["Табло отправлений с перелистыванием букв","Сцена маршрута: камера следует за грузовиком","Калькулятор ставки и трекинг груза на карте","Переходы между страницами в стиле табло"]},
  {"id":"d-monolit","name":"MONOLIT","title":"MONOLIT — архитектурное бюро","cat":"corp","fmt":"Премиальный корпоративный","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-monolit","href":"https://6cc9sd8khk-sketch.github.io/demo-monolit/","lead":"Минималистичный сайт архбюро: горизонтальная лента проектов, каталог с сеткой и списком, страницы проектов со слайдером «эскиз / реализация».","area":"Архитектура","d":["Главная","О бюро","Лента проектов","Все проекты","Страница проекта","Эскиз и реализация","Контакт"],"m":["Главная","Проекты","Страница проекта"],"did":["Горизонтальная лента проектов при прокрутке","Каталог: сетка или список с превью","Слайдер «эскиз / реализация»","Бриф с выбором типа и бюджета"]},
  {"id":"d-dubrava","name":"Дубрава","title":"«Дубрава» — мебель из массива","cat":"shop","fmt":"Каталог","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-dubrava","href":"https://6cc9sd8khk-sketch.github.io/demo-dubrava/","lead":"Каталог мебели: фильтры по категории, породе дерева и цене, поиск, карточка с выбором размера и сбор запроса коммерческого предложения.","area":"Мебель","d":["Первый экран","Каталог","Фильтры","Карточка товара","Запрос КП","Как мы работаем"],"m":["Первый экран","Каталог","Фильтры"],"did":["Фильтры, поиск и сортировка без перезагрузки","Карточка: порода и размер меняют цену","Список «Запрос КП» вместо корзины","Мобильная панель фильтров"]},
  {"id":"d-kotor","name":"Casa Kotor","title":"Casa Kotor — апартаменты с бронированием","cat":"land","fmt":"Сайт с бронированием","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-kotor","href":"https://6cc9sd8khk-sketch.github.io/demo-kotor/","lead":"Сайт апартаментов с прямым бронированием: календарь занятости с ценами по дням, подбор свободных номеров и оформление брони.","area":"Туризм","d":["Первый экран","Календарь","Свободные апартаменты","Оформление брони","Расположение","Отзывы"],"m":["Первый экран","Апартаменты","Календарь"],"did":["Календарь с занятыми датами и ценой за ночь","Подбор свободных апартаментов под даты и гостей","Расчёт: проживание, уборка, налог","Оформление брони без комиссии сервисов"]},
  {"id":"d-flora","name":"flora","title":"flora — магазин косметики","cat":"shop","fmt":"Интернет-магазин","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-flora","href":"https://6cc9sd8khk-sketch.github.io/demo-flora/","lead":"Магазин уходовой косметики: каталог, карточки товаров, подбор ухода по квизу, корзина с промокодом и оформление заказа.","area":"Косметика","d":["Первый экран","Каталог","Карточка товара","Подбор ухода","Корзина","Оформление"],"m":["Первый экран","Каталог","Корзина"],"did":["Квиз «подбор ухода» собирает набор со скидкой","Корзина с прогрессом до бесплатной доставки","Промокоды и выбор доставки","Оформление заказа в 2 шага"]},
  {"id":"d-tehpro","name":"ТЕХПРО","title":"ТЕХПРО — магазин инструмента с 1С","cat":"shop","fmt":"Магазин + 1С","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-tehpro","href":"https://6cc9sd8khk-sketch.github.io/demo-tehpro/","lead":"Магазин инструмента для B2B и B2C: остатки по складам обновляются из 1С, оптовые цены, заказ по артикулам и передача заказа в 1С и CRM.","area":"Инструмент","d":["Первый экран и обмен с 1С","Каталог с остатками","Оптовые цены","Заказ по артикулам","Корзина","Передача заказа в 1С"],"m":["Первый экран","Каталог","Заказ по артикулам"],"did":["Остатки по 3 складам из 1С в реальном времени","Розничные и оптовые цены","Быстрый заказ списком артикулов","Заказ уходит в 1С и CRM с резервом"]},
  {"id":"d-redesign","name":"Бурек","title":"Пекарня «Бурек» — редизайн сайта","cat":"redes","fmt":"Редизайн","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-redesign","href":"https://6cc9sd8khk-sketch.github.io/demo-redesign/","lead":"Кейс редизайна: старый сайт пекарни и новый — с меню, заказом без звонка и картой. Переключатель «было / стало» и заметки, что изменили.","area":"Кафе и пекарни","d":["Было","Стало","Что изменили","Меню с заказом","Где мы и часы работы"],"m":["Было","Стало","Меню"],"did":["Переключатель «было / стало»","Заметки на макете: что и зачем изменили","Меню с быстрым заказом навынос","Статус «открыто сейчас»"]},
  {"id":"d-akademia","name":"Akademia","title":"Akademia — платформа онлайн-школы","cat":"plat","fmt":"Платформа","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-akademia","href":"https://6cc9sd8khk-sketch.github.io/demo-akademia/","lead":"Платформа школы с тремя ролями: ученик проходит уроки и сдаёт домашку, преподаватель проверяет, админ видит выручку и управляет доступами.","area":"Образование","d":["Главная платформы","Вход","Кабинет ученика","Урок и домашка","Проверка работ","Аналитика","Пользователи"],"m":["Главная","Кабинет ученика","Проверка работ"],"did":["Вход под тремя ролями","Уроки с видео и отправкой домашки","Очередь проверки с оценками","Дашборд выручки и управление учениками"]},
  {"id":"d-forum","name":"Balkan Dev Days","title":"Balkan Dev Days — IT-конференция","cat":"land","fmt":"Лендинг Business","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-forum","href":"https://6cc9sd8khk-sketch.github.io/demo-forum/","lead":"Лендинг конференции: обратный отсчёт, спикеры, программа по трекам с личным расписанием и покупка билетов.","area":"Мероприятия","d":["Первый экран","Спикеры","Карточка спикера","Программа","Билеты","Покупка билета"],"m":["Первый экран","Программа","Билеты"],"did":["Обратный отсчёт до события","Программа с фильтром треков и «моим расписанием»","Карточки спикеров с докладами","Покупка билетов с групповой скидкой"]}
];
const CATS=[['all','Все'],['land','Лендинги'],['card','Визитки'],['corp','Сайты компаний'],['shop','Магазины и каталоги'],['plat','Платформы'],['redes','Редизайн'],['cpt','Концепты']];
const ST={live:['live','Сайт работает'],cpt:['cpt','Демо-проект'],off:['off','Сайт закрыт, есть скриншоты']};
const FOLD=new URL('../assets/folder-sm.png',BASE).href;

function label(p,f){if(!p.d||f==='t')return '';return f[0]==='m'?'Телефон · '+p.m[f.slice(1)-1]:p.d[f.slice(1)-1]}
function codes(p){return p.d?[...p.d.map((_,i)=>'d'+(i+1)),...p.m.map((_,i)=>'m'+(i+1))]:['d1']}
function shot(p,variant){
  const s=p.s;
  if(!p.s){const f=variant==null?'d1':variant;const mob=f[0]==='m';
    return `<div class="shot${mob?' mob':''}"><img class="real" src="${IMG}${p.id}/${f==='t'?'thumb':f}.webp?v=2" alt="${p.name}: ${label(p,f)}" loading="lazy"></div>`;}
  const st=`--bg:${s.bg};--fg:${s.fg};--ac:${s.ac};--im:${s.im};--hw:${s.hw||500};--br:${s.br||'99cqw'};--ir:${s.ir||'2cqw'}`;
  const hero = variant===1
    ? `<div class="s-row" style="padding-top:4cqw"><i></i><i></i><i></i></div><div class="s-row" style="padding-top:0"><i></i><i></i><i></i></div>`
    : `<div class="s-hero"><div><div class="s-h">${s.h}</div><div class="s-p"><i></i><i></i></div><span class="s-b">${p.st==='cpt'?'Смотреть':'Записаться'}</span></div><div class="s-img"></div></div><div class="s-row"><i></i><i></i><i></i></div>`;
  return `<div class="shot" style="${st}"><div class="s-nav"><span class="s-logo">${p.name}</span><i></i><i></i><i></i></div>${hero}</div>`;
}
function folder(p,i){
  const [c,t]=ST[p.st];
  return `<button class="pf" type="button" data-i="${i}" data-cat="${p.cat}" aria-label="${p.title} — открыть кейс">
    <span class="pf-art"><img class="pf-back" src="${FOLD}" alt=""><span class="pf-sheet">${shot(p,'t')}</span>
    <span class="pf-front"><img src="${FOLD}" alt=""></span><span class="pf-tag">${p.fmt}</span>${p.yr?`<span class="pf-yr">${p.yr}</span>`:''}</span>
    <span class="pf-cap"><span class="pf-n">${p.name}</span><span class="pf-st ${c}"><i></i>${t}</span></span></button>`;
}

// A — полка: 4 лучших + стопка «все работы»
const shelf=document.getElementById('shelf');
if(shelf) shelf.innerHTML=['scarecrow','smth','noise2','d-orbita'].map(id=>folder(P.find(p=>p.id===id),P.findIndex(p=>p.id===id))).join('')+
 `<a class="pf pf-all" href="${IMG}"><span class="pf-art"><span class="pf-stack"><img src="${FOLD}" alt=""><img src="${FOLD}" alt=""><img src="${FOLD}" alt=""></span>
  <span class="pf-cnt"><b>${P.length}</b><span>все работы →</span></span></span>
  <span class="pf-cap"><span class="pf-n">Архив проектов</span><span class="pf-m">Магазины, лендинги, платформы</span></span></a>`;

// B — вкладки + сетка
const grid=document.getElementById('wkgrid'),tabs=document.getElementById('tabs');
if(grid){grid.innerHTML=P.map(folder).join('');
tabs.innerHTML=CATS.filter(([k])=>k==='all'||P.some(p=>p.cat===k)).map(([k,n],j)=>{const c=k==='all'?P.length:P.filter(p=>p.cat===k).length;
  return `<button class="tab${j?'':' on'}" role="tab" aria-selected="${!j}" data-k="${k}" type="button">${n}<sup>${c}</sup></button>`}).join('');
tabs.addEventListener('click',e=>{
  const b=e.target.closest('.tab'); if(!b) return;
  tabs.querySelectorAll('.tab').forEach(t=>{t.classList.toggle('on',t===b);t.setAttribute('aria-selected',t===b)});
  const k=b.dataset.k;
  grid.querySelectorAll('.pf').forEach(f=>{
    const show=k==='all'||f.dataset.cat===k;
    f.classList.toggle('hide',!show);
    if(show){f.classList.add('enter');requestAnimationFrame(()=>requestAnimationFrame(()=>f.classList.remove('enter')))}
  });
});
}

// Кейс
document.body.insertAdjacentHTML('beforeend',`<div class="cs" id="cs" role="dialog" aria-modal="true" aria-labelledby="cs-t" hidden>
  <button class="cs-x" id="csx" type="button" aria-label="Закрыть"><svg viewBox="0 0 24 24"><path d="M6 6 L18 18 M18 6 L6 18"/></svg></button>
  <div class="cs-in">
    <div class="cs-stage">
      <div class="cs-fold" aria-hidden="true"><img src="${new URL('../assets/',BASE).href}folder-sm.png" alt=""><img class="ff" src="${new URL('../assets/',BASE).href}folder-sm.png" alt=""></div>
      <div class="brw"><div class="brw-bar"><i></i><i></i><i></i><span class="brw-url" id="csurl"></span></div><div class="brw-v" id="csshot"></div></div>
      <div class="cs-cap"><span id="cscap"></span><span id="cscnt"></span></div>
      <div class="cs-thumbs" id="csthumbs"></div>
    </div>
    <div class="cs-info">
      <p class="cs-o" id="cs-o"></p>
      <h3 class="cs-t" id="cs-t"></h3>
      <p class="cs-lead" id="cs-lead"></p>
      <dl class="cs-rows" id="cs-rows"></dl>
      <ul class="cs-did" id="cs-did"></ul>
      <div class="cs-st" id="cs-st"></div>
    </div>
  </div>
  <div class="cs-navs"><button class="cs-nav" id="csprev" type="button" aria-label="Предыдущий проект"><svg viewBox="0 0 24 24"><path d="M15 5 L8 12 L15 19"/></svg></button><span class="cs-idx" id="csidx"></span><button class="cs-nav" id="csnext" type="button" aria-label="Следующий проект"><svg viewBox="0 0 24 24"><path d="M9 5 L16 12 L9 19"/></svg></button></div>
</div>`);
const cs=document.getElementById('cs'),$=id=>document.getElementById(id);
let cur=0,scr=0,list=P.map((_,i)=>i),lastFocus=null;
function render(i){
  const p=P[i];cur=i;
  $('csurl').textContent=p.url;
  $('csshot').innerHTML=shot(p);
  scr=0;$('csthumbs').innerHTML=codes(p).map((c,j)=>`<button type="button" class="${j?'':'on'}${c[0]==='m'?' tm':''}" data-v="${c}" aria-label="${label(p,c)}">${shot(p,c)}</button>`).join('');
  $('cscap').textContent=label(p,'d1');$('cscnt').textContent='1 / '+codes(p).length;
  $('cs-o').textContent=p.fmt+(p.yr?' · '+p.yr:'');
  $('cs-t').textContent=p.title;
  $('cs-lead').textContent=p.lead;
  $('cs-rows').innerHTML=`<dt>Сфера</dt><dd>${p.area}</dd><dt>Формат</dt><dd>${p.fmt}</dd>`+(p.time?`<dt>Срок</dt><dd>${p.time}</dd>`:'');
  $('cs-did').innerHTML=p.did.map(d=>`<li>${d}</li>`).join('');
  const [c,t]=ST[p.st];
  $('cs-st').innerHTML=`<span class="badge ${c}"><i></i>${t}</span>`+
    (p.href&&p.st!=='off'?`<a class="btn btn-gh" href="${p.href}" target="_blank" rel="noopener">Открыть сайт ↗</a>`:'')+
    `<a class="btn btn-pri" href="https://t.me/sscod2010fr">Хочу похожий</a>`;
  const k=list.indexOf(i);$('csidx').textContent=String(k+1).padStart(2,'0')+' / '+String(list.length).padStart(2,'0');
}
function openCase(i,from){
  lastFocus=from;
  const k=tabs?.querySelector('.tab.on')?.dataset.k||'all';
  list = from && grid && grid.contains(from) && k!=='all' ? P.map((p,j)=>p.cat===k?j:-1).filter(j=>j>=0) : P.map((_,j)=>j);
  render(i);cs.hidden=false;document.body.style.overflow='hidden';
  requestAnimationFrame(()=>requestAnimationFrame(()=>cs.classList.add('in')));
  $('csx').focus({preventScroll:true});
}
function closeCase(){
  cs.classList.remove('in');document.body.style.overflow='';
  setTimeout(()=>{cs.hidden=true;lastFocus&&lastFocus.focus({preventScroll:true})},350);
}
function step(d){const k=list.indexOf(cur);render(list[(k+d+list.length)%list.length]);cs.scrollTop=0}
document.addEventListener('click',e=>{const f=e.target.closest('button.pf');if(f) openCase(+f.dataset.i,f)});
$('csx').onclick=closeCase;$('csprev').onclick=()=>step(-1);$('csnext').onclick=()=>step(1);
cs.addEventListener('click',e=>{if(e.target===cs||e.target.classList.contains('cs-in'))closeCase()});
function showScr(j){const p=P[cur],c=codes(p);scr=(j+c.length)%c.length;
  const bs=$('csthumbs').querySelectorAll('button');bs.forEach((x,k)=>x.classList.toggle('on',k===scr));
  bs[scr].scrollIntoView({block:'nearest',inline:'nearest'});
  $('csshot').innerHTML=shot(p,c[scr]);$('cscap').textContent=label(p,c[scr]);$('cscnt').textContent=(scr+1)+' / '+c.length}
$('csthumbs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;showScr([...$('csthumbs').children].indexOf(b))});
$('csshot').addEventListener('click',e=>{const r=$('csshot').getBoundingClientRect();showScr(scr+(e.clientX<r.left+r.width/3?-1:1))});
document.addEventListener('keydown',e=>{if(cs.hidden)return;if(e.key==='Escape')closeCase();if(e.key==='ArrowRight')e.shiftKey?step(1):showScr(scr+1);if(e.key==='ArrowLeft')e.shiftKey?step(-1):showScr(scr-1)});
})();
