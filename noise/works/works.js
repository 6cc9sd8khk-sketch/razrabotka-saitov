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
   url:'6cc9sd8khk-sketch.github.io/demo-smth-shop',href:'https://6cc9sd8khk-sketch.github.io/demo-smth-shop/',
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
  {"id":"d-inkhole","name":"INKHOLE","title":"INKHOLE — сайт тату-мастера","cat":"card","fmt":"Сайт-визитка","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-inkhole","href":"https://6cc9sd8khk-sketch.github.io/demo-inkhole/","lead":"Дерзкая визитка тату-мастера: линза-«прожектор» проявляет цвет на чёрно-белом фото, флеш-эскизы рассыпаются из стопки, запись по зонам тела.","area":"Тату","d":["Первый экран — линза","Флеш-эскизы","Работы","Прайс","Запись на сеанс"],"m":["Первый экран","Флеш-эскизы","Запись"],"did":["Линза под курсором проявляет цвет","Стопка флеш-эскизов раскладывается при прокрутке","Кликабельный силуэт для выбора места тату","Прайс-билеты и памятка по уходу"]},
  {"id":"d-govori","name":"Говори","title":"«Говори» — репетитор сербского","cat":"card","fmt":"Сайт-визитка","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-govori","href":"https://6cc9sd8khk-sketch.github.io/demo-govori/","lead":"Визитка репетитора сербского, который живёт на двух алфавитах: плашки «ГОВОРИ!» и весь сайт переворачиваются с кириллицы на латиницу. Урок в пекарне с чеком, «ложные друзья» и тест на уровень.","area":"Образование","d":["Первый экран: кириллица и латиница","Урок в пекарне с чеком","Ложные друзья","Белград с подписями","Тест на уровень"],"m":["Первый экран","Урок в пекарне","Тест"],"did":["Весь сайт переключается: кириллица ↔ латиница","Урок-сцена: заказ в пекарне и чек","«Ложные друзья»: слова, похожие на русские","Тест на уровень и тарифы"]},
  {"id":"d-chisto","name":"Чисто","title":"«Чисто» — клининговая компания","cat":"land","fmt":"Лендинг Basic","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-chisto","href":"https://6cc9sd8khk-sketch.github.io/demo-chisto/","lead":"Лендинг клининга от лица того, кто убирал: вещи, найденные под диваном, сами раскладываются на столе с подписями, где нашли, а клинер оставляет записку от руки. Калькулятор переписывает записку под вашу квартиру.","area":"Клининг","d":["Найденные вещи на столе","Калькулятор переписывает записку","Чек-лист уборки","Кто придёт","Заявка"],"m":["Первый экран","Калькулятор","Чек-лист"],"did":["Вещи раскладываются ровно, их можно разбросать","Записка клинера от руки","Калькулятор: что помыли, сколько заняло, итого","Чек-лист отмечается ручкой"]},
  {"id":"d-glosslab","name":"Gloss Lab","title":"Gloss Lab — студия детейлинга","cat":"land","fmt":"Лендинг Basic","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-glosslab","href":"https://6cc9sd8khk-sketch.github.io/demo-glosslab/","lead":"Тёмный «хромовый» лендинг детейлинга: блики на заголовке следуют за курсором, машина-чертёж со сканером зон, 6 слоёв защиты собираются в 3D-стопку.","area":"Авто","d":["Первый экран","Зоны услуг","Слои защиты","Пакеты","Запись"],"m":["Первый экран","Слои защиты","Пакеты"],"did":["Хромовый заголовок с бликом за курсором","Машина-чертёж с зонами услуг","3D-стопка слоёв защиты со счётчиком микрон","Пакеты, галерея и выбор дня записи"]},
  {"id":"d-pulse","name":"PULSE","title":"PULSE — фитнес-студия","cat":"land","fmt":"Лендинг Business","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-pulse","href":"https://6cc9sd8khk-sketch.github.io/demo-pulse/","lead":"Лендинг мини-групп: сайт — экран в зале с пульсом девяти участников, десятая плитка свободна. Прокрутка проигрывает 50 минут тренировки, тренер пишет каждому по имени. После записи десятая плитка становится вашей.","area":"Фитнес","d":["Экран зала: девять пульсов","Тренировка идёт","Интервалы: красная зона","Направления по пульсу","Расписание с местами"],"m":["Первый экран","Тренировка","Расписание"],"did":["Пульс каждого участника на экране","50 минут тренировки на прокрутке","Направления по зонам пульса","Запись закрашивает ваше место"]},
  {"id":"d-adria","name":"ADRIA Estates","title":"ADRIA Estates — виллы в Черногории","cat":"land","fmt":"Лендинг Premium","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-adria","href":"https://6cc9sd8khk-sketch.github.io/demo-adria/","lead":"Сайт агентства вилл в виде морской лоции побережья Черногории по настоящей береговой линии. Прокрутка ведёт лодку от Пераста до Свети-Стефана, на каждой стоянке — виллы этого берега и заметка капитана. У каждой виллы честный акт осмотра.","area":"Недвижимость","d":["Лоция побережья","Курс через Боку","Стоянка: Будва","Виллы и акт осмотра","Запись на просмотр"],"m":["Первый экран","Курс по берегу","Виллы"],"did":["Карта по настоящей береговой линии","Курс лодки по стоянкам на прокрутке","Акт осмотра: вода, свет, интернет, шаги до моря","Запись на просмотр по видео или лично"]},
  {"id":"d-orbita","name":"ORBITA","title":"ORBITA — механические часы","cat":"land","fmt":"Лендинг Premium","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-orbita","href":"https://6cc9sd8khk-sketch.github.io/demo-orbita/","lead":"Тёмный продуктовый лендинг часов: при прокрутке корпус раскладывается на 3D-слои механизма, часы идут в реальном времени, а в конфигураторе собирается своя модель.","area":"Часы","d":["Первый экран","Часы разбираются на слои","Механизм","Конфигуратор","История марки"],"m":["Первый экран","Слои механизма","Конфигуратор"],"did":["Часы разбираются на 3D-слои при прокрутке","Часы на первом экране идут в реальном времени","Конфигуратор: корпус, циферблат, ремешок, гравировка","Плавный скролл, свой курсор и прелоадер"]},
  {"id":"d-belaya","name":"Белая линия","title":"«Белая линия» — стоматология","cat":"corp","fmt":"Многостраничный сайт","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-belaya","href":"https://6cc9sd8khk-sketch.github.io/demo-belaya/","lead":"Сайт клиники из 5 страниц для тех, кто боится стоматолога: реалистичная 3D-модель зуба в разрезе раскладывается на слои и получает титановый имплант с коронкой. План лечения с ценами, калькулятор по зубной арке и прайс с рассрочкой.","area":"Медицина","d":["Главная","Зуб в разрезе","Почему нам доверяют","Калькулятор имплантации","Цены с рассрочкой"],"m":["Главная","Зуб в разрезе","Калькулятор"],"did":["3D-зуб в разрезе: эмаль, дентин, пульпа, корни — и имплант с коронкой","План лечения с ценами и переписка с врачом до визита","Калькулятор имплантации по зубной арке","5 страниц, онлайн-запись и прайс с рассрочкой"]},
  {"id":"d-tranzit","name":"Транзит","title":"«Транзит» — логистическая компания","cat":"corp","fmt":"Корпоративный сайт","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-tranzit","href":"https://6cc9sd8khk-sketch.github.io/demo-tranzit/","lead":"Корпоративный сайт перевозчика: табло отправлений с перелистыванием, грузовик едет по карте Подгорица → Мюнхен с камерой и счётчиками, трекинг груза по номеру.","area":"Логистика","d":["Главная — табло отправлений","Грузовик в пути","Доставлено","Калькулятор ставки","Отслеживание груза"],"m":["Главная","Грузовик в пути","Отслеживание"],"did":["Табло отправлений с перелистыванием букв","Сцена маршрута: камера следует за грузовиком","Калькулятор ставки и трекинг груза на карте","Переходы между страницами в стиле табло"]},
  {"id":"d-monolit","name":"MONOLIT","title":"MONOLIT — архитектурное бюро","cat":"corp","fmt":"Премиальный корпоративный","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-monolit","href":"https://6cc9sd8khk-sketch.github.io/demo-monolit/","lead":"Сайт архбюро как бетонная стена, по которой идёт солнце. Прокрутка — это день с 7 утра до заката: пятно света от окна ползёт по стене и меняет цвет. У каждого проекта строчка «где солнце».","area":"Архитектура","d":["MONOLIT в бетоне на рассвете","Проекты в проёмах стены","Услуги днём","Материалы на стене","Проекты с фильтром"],"m":["Первый экран","Проекты","Материалы"],"did":["Свет от окна идёт по стене на прокрутке","Текстура бетона и тени в буквах","У каждого проекта — «где солнце»","4 страницы: проекты, проект, заявка"]},
  {"id":"d-dubrava","name":"Дубрава","title":"«Дубрава» — мебель из массива","cat":"shop","fmt":"Каталог","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-dubrava","href":"https://6cc9sd8khk-sketch.github.io/demo-dubrava/","lead":"Каталог мебели из дуба, где спил на 80 колец нарисован кодом, а столяр размечает его мелом: 1946 — жёлудь, 1998 — мастерская, 2026 — ваш стол. Прокрутка идёт по кольцам год за годом. Стол под размер собирается чертежом с ценой.","area":"Мебель","d":["Спил дуба на 80 колец","Кольца год за годом","Кольца будущего","Стол под размер","Каталог"],"m":["Первый экран","Кольца","Стол под размер"],"did":["Спил с узкими кольцами засух, нарисован кодом","Прокрутка проходит кольца по годам","Стол под размер: чертёж мелом с ценой","Каталог в рублях и запрос КП"]},
  {"id":"d-kotor","name":"Casa Kotor","title":"Casa Kotor — апартаменты с бронированием","cat":"land","fmt":"Сайт с бронированием","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-kotor","href":"https://6cc9sd8khk-sketch.github.io/demo-kotor/","lead":"Сайт апартаментов в Старом городе Котора: туманный Пераст в каменной арке, которая раскрывается на весь экран. Тихая палитра камня, ставен и бронзы, четыре номера, день в Которе и бронирование с расчётом.","area":"Туризм","d":["Первый экран — арка","Арка раскрывается в залив","Номера","День в Которе","Бронирование"],"m":["Первый экран","Арка раскрывается","Номера"],"did":["Первый экран: арка раскрывается в залив при прокрутке","Четыре номера сеткой с выбором в один клик","Детали дома и рейтинг гостей с площадок","День в Которе: от утреннего двора до ночных крыш","Бронирование с расчётом ночей и суммы"]},
  {"id":"d-tehpro","name":"ТЕХПРО","title":"ТЕХПРО — магазин инструмента с 1С","cat":"shop","fmt":"Магазин + 1С","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-tehpro","href":"https://6cc9sd8khk-sketch.github.io/demo-tehpro/","lead":"Магазин инструмента «Видно до штуки»: реалистичная 3D-модель шуруповёрта — камера облетает патрон, муфту, курок и аккумулятор, у каждой детали — остаток на складе. Живые остатки, опт и B2B, заказ по артикулам.","area":"Инструмент","d":["Инструмент в наличии","3D-шуруповёрт: патрон","Аккумулятор — отдельная запчасть","Каталог с живыми остатками","Заказ по артикулам"],"m":["Инструмент в наличии","3D-разбор","Каталог"],"did":["Реалистичная 3D-модель: облёт по деталям при прокрутке","Живые остатки и режимы Розница / Опт / B2B","Быстрый заказ по артикулам","Схема интеграции 1С ⇄ сайт ⇄ CRM"]},
  {"id":"d-redesign","name":"Бурек","title":"Пекарня «Бурек» — редизайн сайта","cat":"redes","fmt":"Редизайн","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-redesign","href":"https://6cc9sd8khk-sketch.github.io/demo-redesign/","lead":"Кейс редизайна, где шов режет всю страницу: слева сайт «Бурека» 2016 года с пометками дизайнера на полях, справа тот же сайт в 2026-м. Двигайте шов и смотрите, что поменялось. Ниже живое меню с заказом.","area":"Кафе и пекарни","d":["Шов: 2016 и 2026","Меню с заказом","Где нас найти","Как проходит редизайн","Заявка"],"m":["Первый экран","Меню","Заявка"],"did":["Шов «было / стало» через всю страницу","Пометки дизайнера красным маркером","Меню с заказом и статусом «открыто»","Редизайн за 4 недели"]},
  {"id":"d-akademia","name":"Akademia","title":"Akademia — платформа онлайн-школы","cat":"plat","fmt":"Платформа","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-akademia","href":"https://6cc9sd8khk-sketch.github.io/demo-akademia/","lead":"Платформа для онлайн-школ начинается с удлинителя: пять запутанных проводов-сервисов с ценами на скотче и одна вилка Akademia. Выдерните лишние, и счётчик посчитает экономию. Дальше одна домашка проходит через три настоящих кабинета.","area":"Образование","d":["Пять проводов в удлинителе","Осталась одна вилка","Одна домашка — три кабинета","Калькулятор в рублях","Кабинет ученика"],"m":["Первый экран","Три кабинета","Калькулятор"],"did":["Провода с физикой: выдерните мышкой","Счётчик экономии в рублях","Домашка: ученик, проверка, статистика","Рабочие кабинеты ученика, преподавателя, админа"]},
  {"id":"d-forum","name":"Balkan Dev Days","title":"Balkan Dev Days — IT-конференция","cat":"land","fmt":"Лендинг Business","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-forum","href":"https://6cc9sd8khk-sketch.github.io/demo-forum/","lead":"Сайт IT-конференции: бейдж на ремешке качается от мыши и печатает Ваше имя, программа двух дней листается по минутам, покупка выдаёт билет с QR.","area":"Мероприятия","d":["Бейдж участника на ремешке","Спикеры по трекам","Программа по минутам","Волны цен на билеты","Билет с QR после покупки"],"m":["Главная","Программа","Билеты"],"did":["Бейдж с физикой: тянется, качается, печатает имя","Программа-таймлайн с «сейчас идёт» и фильтром треков","«Моё расписание» с проверкой пересечений","Покупка билета → билет с QR и имя на бейдже"]},
  {"id":"d-svoysvet","name":"Свой свет","title":"«Свой свет» — магазин солнечных электростанций","cat":"shop","fmt":"Интернет-магазин","st":"cpt","url":"6cc9sd8khk-sketch.github.io/demo-svoysvet","href":"https://6cc9sd8khk-sketch.github.io/demo-svoysvet/","lead":"Магазин солнечных станций «Свет отключили — а у вас нет»: на первом экране 3D-ролик из Blender, где на закате у соседей гаснет свет, а дом с панелями остаётся светлым. Ниже — «Ночь без света»: отмечаете приборы, и улица гаснет, а ваш дом держится, пока не сядет аккумулятор. Каталог, корзина с оформлением, подбор за 5 вопросов, калькулятор окупаемости.","area":"Солнечная энергетика","d":["Свет отключили — а у вас нет","Ночь без света: улица погасла","Готовые станции по тому, что должно работать","Каталог с фильтрами","Калькулятор выработки и окупаемости","Подбор станции за 5 вопросов"],"m":["Первый экран","Ночь без света","Подбор за 5 вопросов"],"did":["3D-ролик заката в Blender: у соседей гаснет свет","Калькулятор «Ночь без света»: сколько продержится дом","Каталог, корзина, оформление заказа и статус заказа","Подбор станции, сравнение, избранное, кабинет и чат"]},
];
// порядок: по силе как инструмент продаж (первые 5 — выбор владельца)
{const R=['katz','smth','govori','glosslab','kotor','svoysvet','belaya','chisto','redesign','scarecrow','orbita','dubrava','pulse','tehpro','adria','inkhole','tranzit','monolit','akademia','forum','noise2'];
 const rk=p=>{const i=R.indexOf(p.id.replace(/^d-/,''));return i<0?999:i};
 P.forEach((p,i)=>p._i=i); P.sort((a,b)=>rk(a)-rk(b)||a._i-b._i);}
// Стиль дизайна — второй фильтр. Новой работе допишите её id сюда (или поле sty прямо в объект).
const STY=[['all','Любой'],['clean','Светлый и чистый'],['warm','Тёплый и уютный'],['prem','Премиум'],['bold','Яркий'],['art','Арт и эксперимент']];
const STYLE={katz:'prem',scarecrow:'art',smth:'art',noise2:'art',
  'd-chisto':'clean','d-belaya':'clean','d-flora':'clean',
  'd-dubrava':'warm','d-kotor':'warm','d-redesign':'warm','d-psy':'warm','d-zefir':'warm',
  'd-orbita':'prem','d-monolit':'prem','d-adria':'prem','d-glosslab':'prem','d-pravo':'prem',
  'd-govori':'bold','d-pulse':'bold','d-forum':'bold','d-akademia':'bold','d-tehpro':'bold','d-tranzit':'bold','d-svoysvet':'prem',
  'd-inkhole':'art'};
P.forEach(p=>{p.sty=p.sty||STYLE[p.id]||''});
const CATS=[['all','Все'],['land','Лендинги'],['card','Визитки'],['corp','Сайты компаний'],['shop','Магазины и каталоги'],['plat','Платформы'],['redes','Редизайн'],['cpt','Концепты']];
const ST={live:['live','Сайт работает'],cpt:['cpt','Демо-проект'],off:['off','Сайт закрыт, есть скриншоты']};
const FOLD=new URL('../assets/folder-sm.png?v=2',BASE).href;

function label(p,f){if(!p.d||f==='t')return '';return f[0]==='m'?'Телефон · '+p.m[f.slice(1)-1]:p.d[f.slice(1)-1]}
function codes(p){return p.d?[...p.d.map((_,i)=>'d'+(i+1)),...p.m.map((_,i)=>'m'+(i+1))]:['d1']}
function shot(p,variant){
  const s=p.s;
  if(!p.s){const f=variant==null?'d1':variant;const mob=f[0]==='m';
    return `<div class="shot${mob?' mob':''}"><img class="real" src="${IMG}${p.id}/${f==='t'?'thumb':f}.webp?v=8" alt="${p.name}: ${label(p,f)}" loading="lazy"></div>`;}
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

// B — вкладки (формат) + стиль + сетка. Оба фильтра работают вместе и сохраняются в адресе: ?f=land&s=prem
const grid=document.getElementById('wkgrid'),tabs=document.getElementById('tabs'),sty=document.getElementById('sty');
let fk='all',sk='all';
const ok=(p,f=fk,s=sk)=>(f==='all'||p.cat===f)&&(s==='all'||p.sty===s);
if(grid){grid.innerHTML=P.map(folder).join('');
const cats=CATS.filter(([k])=>k==='all'||P.some(p=>p.cat===k));
const stys=STY.filter(([k])=>k==='all'||P.some(p=>p.sty===k));
tabs.innerHTML=cats.map(([k,n])=>`<button class="tab" role="tab" data-k="${k}" type="button">${n}<sup></sup></button>`).join('');
if(sty) sty.innerHTML=`<span class="sty-l" id="sty-l">Стиль</span><div class="sty-row" role="group" aria-labelledby="sty-l">`+
  stys.map(([k,n])=>`<button class="chip" data-s="${k}" type="button" aria-pressed="false"><i class="c-${k}"></i>${n}<sup></sup></button>`).join('')+`</div>`;
// из адреса
const q=new URLSearchParams(location.search);
if(cats.some(([k])=>k===q.get('f'))) fk=q.get('f');
if(sty&&stys.some(([k])=>k===q.get('s'))) sk=q.get('s');
if(!P.some(p=>ok(p))) sk='all';
function apply(anim){
  tabs.querySelectorAll('.tab').forEach(t=>{const k=t.dataset.k,c=P.filter(p=>ok(p,k)).length,on=k===fk;
    t.classList.toggle('on',on);t.setAttribute('aria-selected',on);t.disabled=!c&&!on;t.querySelector('sup').textContent=c});
  sty&&sty.querySelectorAll('.chip').forEach(t=>{const k=t.dataset.s,c=P.filter(p=>ok(p,fk,k)).length,on=k===sk;
    t.classList.toggle('on',on);t.setAttribute('aria-pressed',on);t.disabled=!c&&!on;t.querySelector('sup').textContent=c});
  grid.querySelectorAll('.pf').forEach(f=>{
    const show=ok(P[+f.dataset.i]);
    f.classList.toggle('hide',!show);
    if(show&&anim){f.classList.add('enter');requestAnimationFrame(()=>requestAnimationFrame(()=>f.classList.remove('enter')))}
  });
  const u=new URL(location.href);
  fk==='all'?u.searchParams.delete('f'):u.searchParams.set('f',fk);
  sk==='all'?u.searchParams.delete('s'):u.searchParams.set('s',sk);
  history.replaceState(null,'',u);
}
tabs.addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b||b.disabled)return;fk=b.dataset.k;apply(true)});
sty&&sty.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b||b.disabled)return;
  const k=b.dataset.s;sk=(k===sk&&k!=='all')?'all':k;apply(true)}); // повторный клик снимает стиль
apply(false);
// на телефоне ряды прокручиваются — показать выбранные кнопки
[[tabs,'.tab.on'],[sty&&sty.querySelector('.sty-row'),'.chip.on']].forEach(([r,sel])=>{const b=r&&r.querySelector(sel);
  if(b&&r.scrollWidth>r.clientWidth) r.scrollLeft=b.offsetLeft-r.offsetLeft-(r.clientWidth-b.offsetWidth)/2});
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
  list = from && grid && grid.contains(from) ? P.map((p,j)=>ok(p)?j:-1).filter(j=>j>=0) : P.map((_,j)=>j);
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
