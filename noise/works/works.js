// Портфолио noise. Данные проектов — в списке P ниже. Скриншоты: works/<id>/d1..d7.webp, m1..m3.webp, thumb.webp
(()=>{
// Проекты студии. Картинки лежат в works/<id>/: 1.webp, 2.webp (экраны), m.webp (телефон), thumb.webp (для папки).
// Чтобы добавить работу — положите картинки в works/<id>/ и добавьте объект в список.
const BASE=document.currentScript.src;const IMG=new URL('./',BASE).href;
const P = [
  {id:'katz',name:'Katz Wallet',title:'Katz Wallet — XRP-кошелёк: сайт и приложение',cat:'plat',fmt:'Сайт + приложение',st:'live',
   url:'katzwallet.com',href:'https://katzwallet.com',
   lead:'Некастодиальный кошелёк для экосистемы XRPL: обмен токенов, аналитика «умных денег», NFT и обучение в одном приложении для iOS и Android. Сайт рассказывает о продукте на 20 языках и ведёт в App Store и Google Play.',
   area:'Финтех / крипто',
   d:['Первый экран','Почему Katz Wallet','Возможности','Аналитика Smart Money','Все токены XRPL','Приложение: кошелёк, рынки, токены','Приложение: безопасность, обучение, комиссии'],m:['Первый экран','Возможности','Smart Money'],
   did:['Мобильное приложение для iOS и Android','Обмен, DEX и рыночная аналитика внутри кошелька','Лендинг на 20 языках со ссылками на сторы','Тёмный интерфейс в едином стиле сайта и приложения']},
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
  {"id":"d-tranzit","name":"Транзит","title":"«Транзит» — логистическая компания","cat":"corp","fmt":"Корпоративный сайт","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-tranzit","href":"https://6cc9sd8khk-sketch.github.io/demo-tranzit/","lead":"Корпоративный сайт перевозчика: табло отправлений с перелистыванием, грузовик едет по карте Подгорица → Мюнхен с камерой и счётчиками, трекинг груза по номеру.","area":"Логистика","d":["Главная — табло отправлений","Грузовик в пути","Доставлено","Калькулятор ставки","Отслеживание груза"],"m":["Главная","Грузовик в пути","Отслеживание"],"did":["Табло отправлений с перелистыванием букв","Сцена маршрута: камера следует за грузовиком","Калькулятор ставки и трекинг груза на карте","Переходы между страницами в стиле табло"]},
  {"id":"d-monolit","name":"MONOLIT","title":"MONOLIT — архитектурное бюро","cat":"corp","fmt":"Премиальный корпоративный","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-monolit","href":"https://6cc9sd8khk-sketch.github.io/demo-monolit/","lead":"Сайт архбюро как чертёж: при прокрутке линии фасада вычерчиваются, здание строится этаж за этажом, а эскиз проявляется в фотографию реализации.","area":"Архитектура","d":["Чертёж фасада", "Здание строится по чертежу", "Эскиз становится зданием", "Каталог проектов", "От эскиза к зданию"],"m":["Чертёж", "Здание строится", "Проекты"],"did":["Сцена-чертёж: здание строится на прокрутке", "Переход «эскиз → реализация»", "Каталог проектов с фильтрами", "Страницы проектов и бриф"]},
  {"id":"d-dubrava","name":"Дубрава","title":"«Дубрава» — мебель из массива","cat":"shop","fmt":"Каталог","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-dubrava","href":"https://6cc9sd8khk-sketch.github.io/demo-dubrava/","lead":"Каталог мебели из массива: дуб растёт кольцо за кольцом, распил показывает 80 лет роста, конструктор стола считает цену, запрос КП собирается из каталога.","area":"Мебель","d":["Первый экран", "Дуб растёт кольцо за кольцом", "Распил: 80 лет и 4 недели", "Конструктор стола", "Каталог и запрос КП"],"m":["Первый экран", "Кольца дуба", "Конструктор"],"did":["Сцена: годовые кольца растут на прокрутке", "Конструктор стола: размер, порода, покрытие", "Каталог с фильтрами и поиском", "Запрос коммерческого предложения"]},
  {"id":"d-kotor","name":"Casa Kotor","title":"Casa Kotor — апартаменты с бронированием","cat":"land","fmt":"Сайт с бронированием","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-kotor","href":"https://6cc9sd8khk-sketch.github.io/demo-kotor/","lead":"Сайт апартаментов как открытка из Котора: на прокрутке проходит день от рассвета до заката, апартаменты-открытки, календарь с ценами и письмо хозяйке.","area":"Туризм","d":["Открытка из Котора", "День в Которе: полдень", "Закат", "Апартаменты-открытки", "Письмо хозяйке"],"m":["Открытка", "День в Которе", "Апартаменты"],"did":["Сцена «день в Которе»: рассвет → закат", "Календарь занятости с ценами по дням", "Подбор свободных апартаментов", "Бронирование письмом хозяйке"]},
  {"id":"d-flora","name":"flora","title":"flora — магазин косметики","cat":"shop","fmt":"Интернет-магазин","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-flora","href":"https://6cc9sd8khk-sketch.github.io/demo-flora/","lead":"Магазин косметики «Партия № 047»: флакон наполняется ингредиентами по рецептуре, встряхивается и получает этикетку. Квиз с радаром кожи собирает ритуал со скидкой.","area":"Косметика","d":["Партия № 047", "Флакон наполняется по рецептуре", "Встряхнуть — и готово", "Каталог", "Подбор ритуала"],"m":["Партия № 047", "Флакон наполняется", "Каталог"],"did":["Сцена: флакон наполняется ингредиентами", "Каталог с фильтрами, избранным и «полётом» в корзину", "Квиз с радаром кожи → ритуал −15%", "Корзина: бесплатная доставка, промокод"]},
  {"id":"d-tehpro","name":"ТЕХПРО","title":"ТЕХПРО — магазин инструмента с 1С","cat":"shop","fmt":"Магазин + 1С","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-tehpro","href":"https://6cc9sd8khk-sketch.github.io/demo-tehpro/","lead":"Магазин инструмента «Видно до штуки»: реалистичная 3D-модель шуруповёрта — камера облетает патрон, муфту, курок и аккумулятор, у каждой детали — остаток на складе. Живые остатки, опт и B2B, заказ по артикулам.","area":"Инструмент","d":["Инструмент в наличии", "3D-шуруповёрт: патрон", "Аккумулятор — отдельная запчасть", "Каталог с живыми остатками", "Заказ по артикулам"],"m":["Инструмент в наличии", "3D-разбор", "Каталог"],"did":["Реалистичная 3D-модель: облёт по деталям при прокрутке", "Живые остатки и режимы Розница / Опт / B2B", "Быстрый заказ по артикулам", "Схема интеграции 1С ⇄ сайт ⇄ CRM"]},
  {"id":"d-redesign","name":"Бурек","title":"Пекарня «Бурек» — редизайн сайта","cat":"redes","fmt":"Редизайн","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-redesign","href":"https://6cc9sd8khk-sketch.github.io/demo-redesign/","lead":"Кейс редизайна пекарни: машина времени сканирует сайт 2016 года и пересобирает его в 2026-й. Метрики до/после и живой новый сайт с заказом выпечки.","area":"Кафе и пекарни","d":["Кейс: сайт из 2016-го", "Машина времени: 2016 → 2026", "Сайт пересобран", "До и после на телефоне", "Новый сайт: меню с заказом"],"m":["Кейс", "Машина времени", "Новый сайт"],"did":["Сцена «машина времени»: старый сайт → новый", "Метрики: скорость, вес, PageSpeed", "Слайдер «до / после» на телефоне", "Новый сайт: меню, часы работы, заказ ко времени"]},
  {"id":"d-akademia","name":"Akademia","title":"Akademia — платформа онлайн-школы","cat":"plat","fmt":"Платформа","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-akademia","href":"https://6cc9sd8khk-sketch.github.io/demo-akademia/","lead":"Онлайн-школа, где всё связано: одна домашка проходит через три кабинета — ученик сдаёт, преподаватель проверяет, админ видит статистику. Кабинеты работают по-настоящему.","area":"Образование","d":["Школа, где всё связано", "Одна домашка — три кабинета", "Калькулятор экономии", "Кабинет ученика", "Проверка работ у преподавателя"],"m":["Главная", "Три кабинета", "Кабинет ученика"],"did":["Сцена «одна домашка — три кабинета»", "Кабинеты ученика, преподавателя и админа", "Роли связаны: сдал → проверено → открыт урок", "Калькулятор экономии на сервисах"]},
  {"id":"d-forum","name":"Balkan Dev Days","title":"Balkan Dev Days — IT-конференция","cat":"land","fmt":"Лендинг Business","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-forum","href":"https://6cc9sd8khk-sketch.github.io/demo-forum/","lead":"Сайт IT-конференции: бейдж на ремешке качается от мыши и печатает Ваше имя, программа двух дней листается по минутам, покупка выдаёт билет с QR.","area":"Мероприятия","d":["Бейдж участника на ремешке", "Спикеры по трекам", "Программа по минутам", "Волны цен на билеты", "Билет с QR после покупки"],"m":["Главная", "Программа", "Билеты"],"did":["Бейдж с физикой: тянется, качается, печатает имя", "Программа-таймлайн с «сейчас идёт» и фильтром треков", "«Моё расписание» с проверкой пересечений", "Покупка билета → билет с QR и имя на бейдже"]}
];
// порядок: сначала настоящие проекты, затем демо — от лучшего к худшему
{const R=['orbita','dubrava','adria','monolit','belaya','tranzit','kotor','govori','pravo','psy','inkhole','tehpro','redesign','akademia','forum','chisto','glosslab','pulse','flora','zefir'];
 const rk=p=>p.st==='live'?-1:R.indexOf(p.id.replace(/^d-/,''));
 P.forEach((p,i)=>p._i=i); P.sort((a,b)=>rk(a)-rk(b)||a._i-b._i);}
const CATS=[['all','Все'],['land','Лендинги'],['card','Визитки'],['corp','Сайты компаний'],['shop','Магазины и каталоги'],['plat','Платформы'],['redes','Редизайн'],['cpt','Концепты']];
const ST={live:['live','Сайт работает'],cpt:['cpt','Демо-проект'],off:['off','Сайт закрыт, есть скриншоты']};
const FOLD=new URL('../assets/folder-sm.png?v=2',BASE).href;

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
if(shelf) shelf.innerHTML=['katz','scarecrow','smth','noise2'].map(id=>folder(P.find(p=>p.id===id),P.findIndex(p=>p.id===id))).join('')+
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
      <div class="cs-fold" aria-hidden="true"><img src="${new URL('../assets/',BASE).href}folder-sm.png?v=2" alt=""><img class="ff" src="${new URL('../assets/',BASE).href}folder-sm.png?v=2" alt=""></div>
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
  setTimeout(()=>{cs.hidden=true;lastFocus&&lastFocus.focus({preventScroll:true})},180);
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
