/* ==========================================================================
   ARKHAM HORROR 3RD EDITION — INTERACTIVE BRIEFING & MYTHOS ARCHIVES
   ========================================================================== */

const INVESTIGATORS = [
  {
    id: 'tommy',
    fileCode: 'ДЕЛО № 01-PD',
    name: 'Томми Малдун',
    en: 'Tommy Muldoon',
    profession: 'Полицейский-новичок',
    monogram: 'ТМ',
    roles: ['guardian'],
    roleLabels: ['Защитник'],
    recommended: true,
    health: 7,
    sanity: 5,
    focus: 2,
    skills: { lore: 2, influence: 2, observation: 3, strength: 3, will: 3 },
    scores: { combat: 4.5, clues: 2.5, magic: 1.5, mobility: 2.5 },
    quote: '«Не прячьтесь за дверями. Пока у меня есть Бекки, эта тварь к вам не подойдёт.»',
    abilityName: 'Защитить невинных',
    ability: 'Перехватывает монстров, которые пытаются вступить в бой с союзником в его локации. Начинает с верным карабином «Бекки».',
    vibe: 'Идеален для того, кто любит быть щитом команды, держать удар и геройски прикрывать друзей от стай упырей.',
    story: [
      'Семья Малдунов три поколения служила в полиции Бостона, и Томми считал делом чести надеть синий мундир сразу после академии. Когда начальство временно командировало его в тихий речной Аркхэм, молодой коп решил, что соскучится со скуки, выписывая штрафы за парковку.',
      'В первую же неделю он заметил странность: бывалые сержанты участка предпочитали «терять» ночные протоколы с кладбищ, а на звонки о тенях в переулках Ривертауна просто не выезжали. Столкнувшись лицом к лицу с существом, которого не бывает в учебниках криминалистики, Томми понял — закон здесь бессилен, если сам не встанешь между городом и бездной.'
    ],
    nightmare: 'Ночное дежурство у моста через Мискатоник, когда рация начала шипеть чужими голосами, а из тумана вышли фигуры, не отбрасывающие тени в свете полицейского фонаря.',
    relic: 'Карабин «Бекки» — семейная винтовка его деда, ветерана старых войн, которую Томми чистит каждый вечер как талисман.'
  },
  {
    id: 'michael',
    fileCode: 'ДЕЛО № 02-OB',
    name: 'Майкл Макглен',
    en: 'Michael McGlen',
    profession: 'Гангстер',
    monogram: 'ММ',
    roles: ['guardian', 'rogue'],
    roleLabels: ['Защитник', 'Ловкач'],
    recommended: true,
    health: 8,
    sanity: 4,
    focus: 2,
    skills: { lore: 2, influence: 3, observation: 1, strength: 4, will: 3 },
    scores: { combat: 5, clues: 1, magic: 1, mobility: 2 },
    quote: '«Мне плевать, из какого измерения оно вылезло. Посмотрим, как ему понравится сорок пятый калибр.»',
    abilityName: 'Сила убеждения',
    ability: 'Максимум здоровья (8) и Силы (4). Тяжёлый боец с арсеналом (томми-ган и взрывчатка), созданный для зачистки элитных культистов.',
    vibe: 'Для тех, кто решает загадки Лавкрафта свинцом и динамитом, но берегитесь: рассудок всего 4 — держите рядом мистика!',
    story: [
      'Майкл вырос на жёстких улицах и работал вышибалой на синдикат О’Бэнниона, держа в страхе подпольные бары Аркхэма. Он верил только в две вещи: верность своим и веский аргумент в футляре от скрипки. Все россказни о привидениях он поднимал на смех.',
      'Всё оборвалось одной дождливой ночью в порту, когда на глазах Майкла его лучшего друга Луи разорвало нечто бесформенное, пахнущее могильной сыростью и озоном. Копы закрыли дело как «нападение бродячего пса», но Майкл видел, как тварь прошла сквозь кирпичную стену. С той ночи он объявил всему потустороннему Аркхэму личную вендетту.'
    ],
    nightmare: 'Крик Луи в темноте причала и ледяное осознание, что обычные пули впервые в жизни лишь замедлили врага.',
    relic: 'Пистолет-пулемёт Томпсона и связка динамитных шашек — аргументы, против которых не устоит ни один культист в маске.'
  },
  {
    id: 'agnes',
    fileCode: 'ДЕЛО № 03-HB',
    name: 'Агнес Бейкер',
    en: 'Agnes Baker',
    profession: 'Официантка',
    monogram: 'АБ',
    roles: ['mystic', 'guardian'],
    roleLabels: ['Мистик', 'Защитник'],
    recommended: true,
    health: 6,
    sanity: 6,
    focus: 2,
    skills: { lore: 4, influence: 2, observation: 2, strength: 2, will: 3 },
    scores: { combat: 3.5, clues: 2, magic: 5, mobility: 2 },
    quote: '«Я помню эти слова... Я произносила их тысячи лет назад, когда Аркхэма ещё не было на земле.»',
    abilityName: 'Магия крови',
    ability: 'Может получать физический урон вместо ужаса при чтении заклинаний и усиливать Знания (+2) за счёт ран или останков.',
    vibe: 'Боевой маг-универсал: снимает жетоны безысходности и сжигает чудовищ тайной магией, рискуя собственной кровью.',
    story: [
      'Днём Агнес разносит кофе и вишнёвый пирог в закусочной «У Велмы», но её настоящая жизнь начинается с закрытыми глазами. Уже много месяцев ей снится не Новая Англия, а чёрные базальтовые башни древней, исчезнувшей Гипербореи и алтари под чужим зелёным небом.',
      'Случайная находка в аркхэмской антикварной лавке — потемневший бронзовый артефакт с незнакомой резьбой — вскрыла замок в её памяти. Агнес вспомнила, кем была в прошлой жизни: верховной чародейкой, платившей за власть собственной кровью. И древнее зло, пробуждающееся под Аркхэмом, уже чувствует её пробуждение.'
    ],
    nightmare: 'Грань между скромной официанткой 1926 года и жестокой гиперборейской колдуньей стирается с каждым новым заклинанием.',
    relic: 'Наследие Гипербореи и ритуальная магия крови — сила, способная сжечь чудовище изнутри ценой её собственных ран.'
  },
  {
    id: 'minh',
    fileCode: 'ДЕЛО № 04-KY',
    name: 'Минь Тхи Фан',
    en: 'Minh Thi Phan',
    profession: 'Секретарь',
    monogram: 'МФ',
    roles: ['seeker', 'survivor'],
    roleLabels: ['Искатель', 'Выживший'],
    recommended: true,
    health: 5,
    sanity: 7,
    focus: 3,
    skills: { lore: 3, influence: 3, observation: 3, strength: 2, will: 2 },
    scores: { combat: 1.5, clues: 4.5, magic: 3, mobility: 3 },
    quote: '«Я не дочитала второй акт — и потому ещё жива. Но я слышу, как его строки шепчут в каждой тени.»',
    abilityName: 'Аналитический ум',
    ability: 'Невероятная командная поддержка: помогает союзникам рядом с проверками и быстро исследует улики с лимитом фокуса 3.',
    vibe: 'Мозг отряда. Если вы любите координировать команду, спасать чужие броски и молниеносно двигать сюжет Архива.',
    story: [
      'Семья Минь прошла через изгнание и тяжелейшие лишения, прежде чем сумела добраться до Соединённых Штатов. Помня жертву родителей, Минь упорно училась, окончила колледж и получила место секретаря у добродушного бизнесмена из Аркхэма — мистера Томаса.',
      'Их спокойный офис превратился в камеру пыток, когда начальник принёс потрёпанный экземпляр запретной пьесы «Король в Жёлтом». За три недели мистер Томас превратился в дрожащего безумца и свёл счёты с жизнью, успев вручить книгу Минь. Она чудом остановилась на первом акте — но с тех пор видит скрытые закономерности там, где другие слепы.'
    ],
    nightmare: 'Запретная пьеса «Король в Жёлтом», чей незримый Жёлтый знак до сих пор мерещится ей между строчек обычных газет и отчётов.',
    relic: 'Записная книжка аналитика и редчайшая выдержка, позволяющая удерживать товарищей на краю безумия.'
  },
  {
    id: 'wendy',
    fileCode: 'ДЕЛО № 05-AM',
    name: 'Венди Адамс',
    en: 'Wendy Adams',
    profession: 'Беспризорница',
    monogram: 'ВА',
    roles: ['survivor'],
    roleLabels: ['Выживший'],
    recommended: true,
    health: 5,
    sanity: 7,
    focus: 3,
    skills: { lore: 3, influence: 1, observation: 4, strength: 2, will: 3 },
    scores: { combat: 1.5, clues: 4, magic: 2.5, mobility: 5 },
    quote: '«Взрослые смотрят прямо перед собой. А все тайны Аркхэма прячутся в подворотнях и под крышами.»',
    abilityName: 'Ускользающая тень',
    ability: 'Высочайшее Внимание (4) и бесплатное перемещение при уклонении от монстров — проходит сквозь осаду и собирает улики на бегу.',
    vibe: 'Для любителей хитрости, манёвров и безумного паркура по крышам Аркхэма, пока культисты хватают воздух.',
    story: [
      'Отец Венди, моряк, ушёл в рейс и бесследно сгинул в океане, оставив дочери лишь странный резной амулет. Вскоре после его исчезновения мать Венди начала чертить на стенах дома бессвязные символы и шептать о «глубинах», пока санитары не увезли её в Аркхэмскую лечебницу.',
      'Сбежав из сурового приюта, Венди сделала улицы Аркхэма своим домом. Она знает каждый проходной двор, каждый чердак и каждый водосток города. Взрослые не замечают худенькую девчонку в старом пальто — а зря, ведь она видит чудовищ раньше всех.'
    ],
    nightmare: 'Окна Аркхэмской лечебницы в сумерках и страх однажды услышать тот же шёпот, что отнял у неё мать.',
    relic: 'Амулет Венди — загадочный оберег отца, который непонятным образом становится горячим за секунду до смертельной беды.'
  },
  {
    id: 'norman',
    fileCode: 'ДЕЛО № 06-MU',
    name: 'Норман Уизерс',
    en: 'Norman Withers',
    profession: 'Астроном',
    monogram: 'НУ',
    roles: ['seeker', 'mystic'],
    roleLabels: ['Искатель', 'Мистик'],
    recommended: true,
    health: 4,
    sanity: 8,
    focus: 2,
    skills: { lore: 3, influence: 1, observation: 3, strength: 2, will: 4 },
    scores: { combat: 1, clues: 4, magic: 4.5, mobility: 2 },
    quote: '«Шесть звёзд исчезли с небосвода за одну неделю. Звёзды не гаснут так быстро... их что-то заслонило.»',
    abilityName: 'Знамения в звёздах',
    ability: 'Железный рассудок (8) и Воля (4). Заглядывает в колоды событий, предвидит вспышки безысходности и контролирует хаос.',
    vibe: 'Старый учёный, который смотрит в бездну без страха. Хрупкий в драке, но бесценен для контроля карты.',
    story: [
      'Профессор астрономии Мискатоникского университета всю жизнь был образцом холодного научного скепсиса. Он верил в расчёты, орбиты и точность линз — ровно до той морозной ночи, когда на его фотопластинах в обсерватории одна за другой пропали шесть звёзд.',
      'Коллеги подняли старика на смех, списав всё на дефект оптики и старческую усталость. Но Норман перепроверил вычисления сотни раз и понял ужасающую правду: между далёкими светилами и Землёй пролегла колоссальная, немыслимая тень. И теперь он вынужден искать ответы не только в телескопе, но и в запретных томах библиотеки Орна.'
    ],
    nightmare: 'Чёрная прореха среди созвездий, которая каждую ночь становится чуть шире и чуть ближе к Аркхэму.',
    relic: 'Тетрадь «Расколотое небо» — звёздные карты с пометками о грядущих аномалиях, позволяющие заглядывать в будущее.'
  },
  {
    id: 'daniela',
    fileCode: 'ДЕЛО № 07-GR',
    name: 'Даниэла Рейес',
    en: 'Daniela Reyes',
    profession: 'Механик',
    monogram: 'ДР',
    roles: ['rogue', 'survivor'],
    roleLabels: ['Ловкач', 'Выживший'],
    recommended: false,
    health: 7,
    sanity: 5,
    focus: 3,
    skills: { lore: 3, influence: 3, observation: 1, strength: 3, will: 3 },
    scores: { combat: 3.5, clues: 2, magic: 2.5, mobility: 4 },
    quote: '«Стакан воды за дверью лопнул сам собой? Отлично. Значит, пора брать ключ потяжелее.»',
    abilityName: 'Золотые руки',
    ability: 'Получает бесплатный жетон концентрации при сборе ресурсов. Крепкая, быстрая и универсальная с лимитом фокуса 3.',
    vibe: 'Надёжный универсал для тех, кто любит темп, гибкость и ощущение «я сама всё починю — и мотор, и культиста».',
    story: [
      'У Даниэлы всегда была крепкая, понятная жизнь: большая шумная семья, собственная мастерская, запах машинного масла и верный мотоцикл по имени «Габриэль». Она не верила ни в сглаз, ни в ночных чудовищ — пока её младший брат Рамон не влип в мрачную историю на набережной.',
      'Мать Даниэлы, почувствовав неладное, попросила поставить за входной дверью стакан чистой воды — по старому поверью, вода ловит злых духов. Даниэла сделала это лишь из уважения. На рассвете она нашла стакан разлетевшимся на острые осколки, а на пороге — следы мокрого ила. Испугаться? Не в её характере. Она завела «Габриэля» и поехала разбираться сама.'
    ],
    nightmare: 'Ощущение невидимого присутствия в тёмном гараже, когда моторы глохнут сами по себе, а гаечные ключи покрываются инеем.',
    relic: 'Мотоцикл «Габриэль» и увесистый разводной ключ механика — безотказный инструмент против любой нечисти.'
  },
  {
    id: 'jenny',
    fileCode: 'ДЕЛО № 08-IZ',
    name: 'Дженни Барнс',
    en: 'Jenny Barnes',
    profession: 'Дилетантка',
    monogram: 'ДБ',
    roles: ['rogue', 'seeker'],
    roleLabels: ['Ловкач', 'Искатель'],
    recommended: false,
    health: 6,
    sanity: 6,
    focus: 2,
    skills: { lore: 1, influence: 4, observation: 2, strength: 3, will: 3 },
    scores: { combat: 3, clues: 2.5, magic: 1, mobility: 3.5 },
    quote: '«Деньги открывают почти любые двери в Аркхэме. А для остальных у меня есть два кольта.»',
    abilityName: 'Доверительный фонд',
    ability: 'Богата со старта и постоянно получает деньги. Скупает лучшее оружие и артефакты для всей команды, решая проблемы деньгами.',
    vibe: 'Два кольта, шикарное пальто и бездонный кошелёк — для тех, кто любит быть спонсором и звездой вечеринки.',
    story: [
      'Дженни привыкла к роскоши лучших салонов Парижа и Венеции, дорогим авто и восхищённым взглядам. Казалось, её жизнь — бесконечный праздник, пока однажды утром ей не доставили сбивчивое письмо из мрачного Аркхэма от её любимой младшей сестры Изабель.',
      'В последних, дрожащих строках Изабель писала, что за ней по пятам идут «невидимые охотники в ночи», — а затем бесследно пропала. Дженни без колебаний пересекла Атлантику. Теперь светская львица тратит своё состояние на редчайшие реликвии, подкуп информаторов и патроны, чтобы вырвать сестру из пасти тьмы.'
    ],
    nightmare: 'Недописанное письмо Изабель, пахнущее речной тиной и воском, и пустая комната сестры в пансионе Аркхэма.',
    relic: 'Парные револьверы Дженни .45 калибра и бездонный семейный трастовый фонд.'
  },
  {
    id: 'marie',
    fileCode: 'ДЕЛО № 09-NO',
    name: 'Мари Ламбо',
    en: 'Marie Lambeau',
    profession: 'Джазовая певица',
    monogram: 'МЛ',
    roles: ['mystic', 'survivor'],
    roleLabels: ['Мистик', 'Выживший'],
    recommended: false,
    health: 5,
    sanity: 7,
    focus: 3,
    skills: { lore: 3, influence: 4, observation: 2, strength: 2, will: 2 },
    scores: { combat: 2, clues: 2.5, magic: 4, mobility: 3 },
    quote: '«Когда я пою ту мелодию из снов, даже мёртвые замирают и слушают.»',
    abilityName: 'На бис!',
    ability: 'Позволяет другому сыщику скопировать только что выполненное ей действие, разгоняя эффективность всего стола.',
    vibe: 'Максимум атмосферы 1920-х: джаз, харизма, вуду-магия и блестящая синергия с сильными бойцами или искателями.',
    story: [
      'В джазовых клубах Нового Орлеана её голос называли «Дымчатым бархатом» — публика буквально впадала в транс, когда Мари выходила к микрофону. Но сама певица знала секрет, который пугал её по ночам: её лучшие мелодии приходили во сне после смерти её бабушки, Гран-Мер.',
      'В Луизиане о Гран-Мер шептались как о могущественной колдунье, и никто не понимал, зачем перед самой кончиной старуха перебралась на север, в хмурый Аркхэм. Последовав по её следам, Мари поняла: древняя кровь вуду и запретные напевы просыпаются в ней именно здесь — на границе мира живых и теней.'
    ],
    nightmare: 'Изломанная, неземная мелодия, звучащая во снах на забытом языке, от которой трескаются зеркала в гримёрной.',
    relic: 'Зачарованный кинжал Гран-Мер и завораживающий голос, способный пробуждать оккультную силу.'
  },
  {
    id: 'dexter',
    fileCode: 'ДЕЛО № 10-WW',
    name: 'Декстер Дрейк',
    en: 'Dexter Drake',
    profession: 'Фокусник',
    monogram: 'ДД',
    roles: ['mystic'],
    roleLabels: ['Мистик'],
    recommended: false,
    health: 5,
    sanity: 7,
    focus: 2,
    skills: { lore: 4, influence: 3, observation: 2, strength: 2, will: 2 },
    scores: { combat: 3, clues: 2.5, magic: 5, mobility: 2.5 },
    quote: '«Публика аплодирует иллюзии. Они и не догадываются, что пламя на моей ладони — настоящее.»',
    abilityName: 'Ловкость рук',
    ability: 'Мастер заклинаний (Знания 4). Быстрее других жонглирует магическими активами и справляется с ценой потусторонних ритуалов.',
    vibe: 'Чистый оккультист с налётом сценического шика — для фанатов мощных заклинаний и трюков из рукава.',
    story: [
      'Во время Первой мировой войны во Франции Декстер должен был погибнуть в разрушенном блиндаже, но среди обломков подобрал обгоревший фрагмент странной рукописи. Прочитав в отчаянии несколько фраз, он выжил — хотя реальность вокруг него на миг вывернулась наизнанку.',
      'Вернувшись домой, «Великий Дрейк» прославился как лучший иллюзионист Восточного побережья. Но его сценические номера давно перестали быть простыми фокусами с двойным дном. Декстер приехал в Аркхэм в поисках утраченных глав того самого гримуара — пока за ними не пришли существа, которым принадлежит эта книга.'
    ],
    nightmare: 'Ощущение, что каждое сотворённое им чудо оставляет в воздухе тонкую трещину, через которую в зал заглядывает нечто извне.',
    relic: 'Обрывок фронтового гримуара и трость иллюзиониста, скрывающая подлинные боевые заклинания.'
  },
  {
    id: 'rex',
    fileCode: 'ДЕЛО № 11-AA',
    name: 'Рекс Мёрфи',
    en: 'Rex Murphy',
    profession: 'Репортёр',
    monogram: 'РМ',
    roles: ['seeker', 'rogue'],
    roleLabels: ['Искатель', 'Ловкач'],
    recommended: false,
    health: 4,
    sanity: 8,
    focus: 2,
    skills: { lore: 3, influence: 2, observation: 3, strength: 2, will: 3 },
    scores: { combat: 1.5, clues: 5, magic: 2, mobility: 3 },
    quote: '«Если в этом городе сейчас обвалится крыша — можете не сомневаться, она упадёт прямо на мой блокнот.»',
    abilityName: 'Проклятие репортёра',
    ability: 'Приносит сенсации и дополнительные улики, но ходит под личным проклятием (вечный риск — успехи даются тяжелее).',
    vibe: 'Выбор для азартных игроков с чувством юмора, готовых смеяться в лицо невезению ради горячей сенсации!',
    story: [
      'Репортёра The Arkham Advertiser в городе знают все — и многие переходят на другую сторону улицы, заметив его мятую шляпу. Над Рексом всю жизнь висит необъяснимое, почти сверхъестественное проклятие: если где-то пропадают люди, вспыхивает пожар или сходит с рельсов трамвай, он неизбежно оказывается в самом центре катастрофы.',
      'Трижды его главные расследования о тайных культах Аркхэма погибали в огне за час до сдачи номера в печать. Любой другой давно бы уехал подальше, но журналистский азарт Рекса сильнее любого злого рока: он вырвет правду из когтей самой тьмы — и обязательно успеет сдать колонку к утреннему тиражу.'
    ],
    nightmare: 'Упорный, преследующий его по пятам злой рок — словно невидимая рука каждый раз задувает спичку и подкладывает капкан.',
    relic: 'Неубиваемый репортёрский блокнот, пресс-карта и феноменальное чутьё на запрещённые улики.'
  },
  {
    id: 'calvin',
    fileCode: 'ДЕЛО № 12-DM',
    name: 'Кэлвин Райт',
    en: 'Calvin Wright',
    profession: 'Одержимый',
    monogram: 'КР',
    roles: ['guardian', 'rogue'],
    roleLabels: ['Защитник', 'Ловкач'],
    recommended: false,
    health: 6,
    sanity: 6,
    focus: 1,
    skills: { lore: 3, influence: 3, observation: 3, strength: 3, will: 1 },
    scores: { combat: 3.5, clues: 3, magic: 2.5, mobility: 2.5 },
    quote: '«Я уже видел конец этого мира. Чтобы он не наступил — бейте меня, я выдержу.»',
    abilityName: 'Цена сделки',
    ability: 'Чем больше на нём ран и ужаса, тем опаснее он становится. Готов принимать чужую боль, балансируя на самом краю гибели.',
    vibe: 'Самый драматичный персонаж коробки: адреналиновая игра на грани жизни и рассудка для любителей острых ощущений.',
    story: [
      'Кэлвин должен был умереть на пыльной обочине просёлочной дороги, истекая кровью в сумерках. В последние мгновения перед темнотой ему открылось чудовищное видение: земля раскалывается под чёрным небом, а Жуан — самый дорогой ему человек — превращается в пепел в всепожирающем пламени.',
      'Отказавшись принять этот приговор, Кэлвин сделал немыслимое: вместо того чтобы сдаться смерти, он протянул руку в зияющую пустоту и втянул окружающую тьму прямо в собственную душу. Он выжил — но теперь носит внутри себя проклятую сделку. Каждая рана и каждый приступ ужаса лишь разжигают в нём сверхчеловеческую ярость защитника.'
    ],
    nightmare: 'Неотступное видение гибели мира и шёпот тьмы внутри собственной груди, требующей расплаты за спасённую жизнь.',
    relic: 'Голос Посланника — таинственная связь с потусторонним, превращающая страдание Кэлвина в живой щит для товарищей.'
  }
];

const MYTHOS_TOKENS = [
  {
    icon: '🩸',
    type: 'danger',
    title: 'Распространение безысходности',
    desc: 'Тянем карту события снизу колоды и кладём жетон безысходности в указанный район. Если там скопится слишком много — город начинает рушиться!'
  },
  {
    icon: '👁️',
    type: 'danger',
    title: 'Появление монстра',
    desc: 'Из теней Аркхэма выползает новая тварь (упырь или культист в маске) и выходит на охоту в одном из районов.'
  },
  {
    icon: '🔍',
    type: 'clue',
    title: 'Появление улики!',
    desc: 'Хорошая новость! В городе обнаруживается свежая зацепка — бегите туда и исследуйте её, чтобы продвинуть сюжет Архива.'
  },
  {
    icon: '📰',
    type: 'neutral',
    title: 'Газетный заголовок',
    desc: 'Тянем карту Заголовка: в Аркхэме происходит неожиданное событие — от полицейского рейда до странного затмения.'
  },
  {
    icon: '⚡',
    type: 'danger',
    title: 'Расплата (Reckoning)',
    desc: 'Срабатывают все зловещие эффекты со значком расплаты на монстрах, картах сценария и проклятиях сыщиков!'
  },
  {
    icon: '🌫️',
    type: 'neutral',
    title: 'Тихая ночь (Пустой жетон)',
    desc: 'Редкая передышка: туман над Мискатоником спокоен, ничего плохого не происходит. Можно перевести дух!'
  }
];

const SQUAD_PRESETS = {
  2: ['tommy', 'minh'],
  3: ['tommy', 'agnes', 'minh'],
  4: ['tommy', 'agnes', 'minh', 'wendy'],
  5: ['michael', 'tommy', 'agnes', 'minh', 'norman']
};

let currentFilter = 'all';
let selectedSquad = ['tommy', 'agnes', 'minh', 'wendy'];
let activeModalId = null;
let diceCount = 3;
let diceState = 'normal'; // normal | blessed | cursed

// ==========================================================================
// RENDER INVESTIGATORS
// ==========================================================================

function renderSkillPips(val) {
  let html = '';
  for (let i = 1; i <= 4; i++) {
    const cls = i <= val ? (val >= 4 ? 'pip high' : 'pip filled') : 'pip';
    html += `<span class="${cls}"></span>`;
  }
  return html;
}

function renderInvestigators() {
  const grid = document.getElementById('investigatorsGrid');
  if (!grid) return;

  const list = INVESTIGATORS.filter(inv => {
    if (currentFilter === 'all') return true;
    if (currentFilter === 'recommended') return inv.recommended;
    return inv.roles.includes(currentFilter);
  });

  grid.innerHTML = list.map(inv => {
    const isSelected = selectedSquad.includes(inv.id);
    const rolesHtml = inv.roles.map((r, idx) =>
      `<span class="role-pill role-${r}">${inv.roleLabels[idx]}</span>`
    ).join('');

    return `
      <article class="inv-card ${isSelected ? 'selected' : ''}" data-id="${inv.id}">
        <div class="inv-portrait-wrap" onclick="openDossier('${inv.id}')" title="Открыть личное дело: ${inv.name}">
          ${inv.recommended ? '<span class="inv-rec-badge">★ Против Умордхота</span>' : ''}
          <img class="inv-portrait" src="./assets/images/investigators/${inv.id}.jpg" alt="${inv.name} — ${inv.profession}" loading="lazy" />
          <div class="inv-portrait-fade" aria-hidden="true"></div>
          <div class="inv-portrait-caption">
            <h3 class="inv-name">${inv.name}</h3>
            <div class="inv-title">${inv.profession}</div>
          </div>
        </div>

        <div class="inv-body">
          <div class="inv-roles">${rolesHtml}</div>

          <div class="inv-vitals">
            <div class="vital-item vital-hp">
              <span>Здоровье</span>
              <strong>♥ ${inv.health}</strong>
            </div>
            <div class="vital-item vital-san">
              <span>Рассудок</span>
              <strong>◈ ${inv.sanity}</strong>
            </div>
            <div class="vital-item vital-foc">
              <span>Фокус</span>
              <strong>✦ ${inv.focus}</strong>
            </div>
          </div>

          <div class="inv-skills">
            <div class="skill-row"><span>Знания</span><div class="skill-pips">${renderSkillPips(inv.skills.lore)}</div><span>${inv.skills.lore}</span></div>
            <div class="skill-row"><span>Общение</span><div class="skill-pips">${renderSkillPips(inv.skills.influence)}</div><span>${inv.skills.influence}</span></div>
            <div class="skill-row"><span>Внимание</span><div class="skill-pips">${renderSkillPips(inv.skills.observation)}</div><span>${inv.skills.observation}</span></div>
            <div class="skill-row"><span>Сила</span><div class="skill-pips">${renderSkillPips(inv.skills.strength)}</div><span>${inv.skills.strength}</span></div>
            <div class="skill-row"><span>Воля</span><div class="skill-pips">${renderSkillPips(inv.skills.will)}</div><span>${inv.skills.will}</span></div>
          </div>

          <blockquote class="inv-quote">${inv.quote}</blockquote>

          <div class="inv-ability">
            <strong>${inv.abilityName}:</strong> ${inv.ability}
          </div>
          <p class="inv-vibe">${inv.vibe}</p>

          <div class="inv-card-actions">
            <button type="button" class="inv-lore-btn" onclick="openDossier('${inv.id}')">
              📜 История
            </button>
            <button type="button" class="inv-select-btn" onclick="toggleInvestigator('${inv.id}')">
              ${isSelected ? '✓ В отряде' : '+ В отряд'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ==========================================================================
// INVESTIGATOR DOSSIER MODAL (FULL STORY & MYSTICISM)
// ==========================================================================

function openDossier(id) {
  const inv = INVESTIGATORS.find(i => i.id === id);
  if (!inv) return;
  activeModalId = id;

  const isSelected = selectedSquad.includes(inv.id);
  const rolesHtml = inv.roles.map((r, idx) =>
    `<span class="role-pill role-${r}">${inv.roleLabels[idx]}</span>`
  ).join('');

  document.getElementById('modalFileCode').textContent = `${inv.fileCode} • СЕКРЕТНЫЙ АРХИВ АРКХЭМА`;
  const modalPortrait = document.getElementById('modalPortrait');
  modalPortrait.src = `./assets/images/investigators/${inv.id}.jpg`;
  modalPortrait.alt = `${inv.name} — ${inv.profession}`;
  document.getElementById('modalName').textContent = inv.name;
  document.getElementById('modalSub').textContent = `${inv.profession} • ${inv.en}`;
  document.getElementById('modalRoles').innerHTML = rolesHtml;
  document.getElementById('modalQuote').textContent = inv.quote;
  document.getElementById('modalStory').innerHTML = inv.story.map(p => `<p>${p}</p>`).join('');
  document.getElementById('modalNightmare').textContent = inv.nightmare;
  document.getElementById('modalRelic').textContent = inv.relic;

  const recStamp = document.getElementById('modalRecStamp');
  recStamp.style.display = inv.recommended ? 'inline-flex' : 'none';

  const selectBtn = document.getElementById('modalSelectBtn');
  selectBtn.textContent = isSelected ? '✓ Убрать из отряда' : '+ Взять в отряд';
  selectBtn.className = isSelected ? 'btn btn-crimson' : 'btn btn-gold';
  selectBtn.style.padding = '10px 20px';
  selectBtn.style.fontSize = '0.74rem';

  const backdrop = document.getElementById('dossierBackdrop');
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDossier() {
  const backdrop = document.getElementById('dossierBackdrop');
  if (backdrop) backdrop.classList.remove('open');
  document.body.style.overflow = '';
  activeModalId = null;
}

function navigateDossier(step) {
  if (!activeModalId) return;
  const idx = INVESTIGATORS.findIndex(i => i.id === activeModalId);
  if (idx < 0) return;
  const nextIdx = (idx + step + INVESTIGATORS.length) % INVESTIGATORS.length;
  openDossier(INVESTIGATORS[nextIdx].id);
}

function toggleActiveDossierMember() {
  if (!activeModalId) return;
  toggleInvestigator(activeModalId);
  openDossier(activeModalId);
}

// ==========================================================================
// FORBIDDEN GRIMOIRE TABS (UMORDHOTH LORE)
// ==========================================================================

function switchGrimoireTab(tabId, btn) {
  document.querySelectorAll('.grimoire-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.grimoire-pane').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  const pane = document.getElementById('grimoire-' + tabId);
  if (pane) pane.classList.add('active');
}

// ==========================================================================
// TEAM BUILDER LOGIC
// ==========================================================================

function toggleInvestigator(id) {
  const idx = selectedSquad.indexOf(id);
  if (idx >= 0) {
    selectedSquad.splice(idx, 1);
  } else {
    if (selectedSquad.length >= 6) {
      showToast('Максимум в «Ужасе Аркхэма» — 6 сыщиков!');
      return;
    }
    selectedSquad.push(id);
  }
  renderInvestigators();
  renderSquad();
}

function applyPreset(size) {
  selectedSquad = [...SQUAD_PRESETS[size]];
  renderInvestigators();
  renderSquad();
  showToast(`Подобран сбалансированный отряд на ${size} игроков против Умордхота`);
}

function clearSquad() {
  selectedSquad = [];
  renderInvestigators();
  renderSquad();
}

function renderSquad() {
  const slots = document.getElementById('squadSlots');
  const navCount = document.getElementById('navSquadCount');
  const adviceEl = document.getElementById('squadAdvice');
  const members = selectedSquad.map(id => INVESTIGATORS.find(i => i.id === id)).filter(Boolean);

  if (navCount) navCount.textContent = members.length;

  if (!members.length) {
    slots.innerHTML = '<span class="squad-empty">Нажмите «+ В отряд» на карточках ниже или выберите готовый состав сверху.</span>';
    updateBar('metricCombat', 0);
    updateBar('metricClues', 0);
    updateBar('metricMagic', 0);
    updateBar('metricMobility', 0);
    adviceEl.innerHTML = 'Отряд пока пуст. Выберите от 1 до 6 сыщиков, чтобы проверить баланс против <strong>Умордхота</strong>.';
    return;
  }

  slots.innerHTML = members.map(m => `
    <span class="squad-tag">
      <img class="squad-tag-avatar" src="./assets/images/investigators/${m.id}.jpg" alt="${m.name}" />
      <strong style="cursor:pointer" onclick="openDossier('${m.id}')" title="Открыть личное дело">${m.name}</strong>
      <small style="color:var(--text-muted)">(${m.profession})</small>
      <button type="button" aria-label="Убрать ${m.name}" onclick="toggleInvestigator('${m.id}')">×</button>
    </span>
  `).join('');

  const cap = Math.max(8, members.length * 3.1);
  const sum = key => members.reduce((acc, m) => acc + m.scores[key], 0);
  const pct = key => Math.min(100, Math.round((sum(key) / cap) * 100));

  const combat = pct('combat');
  const clues = pct('clues');
  const magic = pct('magic');
  const mobility = pct('mobility');

  updateBar('metricCombat', combat);
  updateBar('metricClues', clues);
  updateBar('metricMagic', magic);
  updateBar('metricMobility', mobility);

  const warnings = [];
  if (combat < 55) warnings.push('мало боевой мощи (добавьте Томми Малдуна или Майкла Макглена против упырей)');
  if (clues < 55) warnings.push('слабый сбор улик (Минь Тхи Фан, Венди или Норман сильно ускорят Архив)');
  if (magic < 45) warnings.push('не хватает контроля безысходности (пригодится Агнес, Норман или Декстер)');

  if (warnings.length === 0) {
    adviceEl.innerHTML = `<strong>Отличный баланс против Умордхота!</strong> Отряд из ${members.length} сыщиков готов и к стычкам с культистами, и к быстрому расследованию.`;
  } else {
    adviceEl.innerHTML = `<strong>Совет для сценария «Пир для Умордхота»:</strong> ${warnings.join('; ')}.`;
  }
}

function updateBar(id, percent) {
  const fill = document.getElementById(id);
  const val = document.getElementById(id + 'Val');
  if (!fill || !val) return;
  fill.style.width = percent + '%';
  fill.classList.remove('good', 'warn');
  if (percent >= 70) fill.classList.add('good');
  else if (percent > 0 && percent < 45) fill.classList.add('warn');
  val.textContent = percent + '%';
}

function copySquadToClipboard() {
  const members = selectedSquad.map(id => INVESTIGATORS.find(i => i.id === id)).filter(Boolean);
  if (!members.length) {
    showToast('Сначала выберите хотя бы одного сыщика!');
    return;
  }
  const lines = [
    '🕯️ Ужас Аркхэма (3-я редакция) — «Пир для Умордхота»',
    `Наш отряд (${members.length}):`,
    ...members.map(m => `• ${m.name} (${m.profession}) — ${m.roleLabels.join(' / ')}`),
    'Встречаемся в Аркхэме!'
  ];
  navigator.clipboard.writeText(lines.join('\n')).then(() => {
    showToast('Состав отряда скопирован — можно вставить в чат!');
  }).catch(() => {
    showToast('Не удалось скопировать автоматически');
  });
}

// ==========================================================================
// MYTHOS CUP INTERACTIVE DRAW
// ==========================================================================

function drawMythosToken() {
  const token = MYTHOS_TOKENS[Math.floor(Math.random() * MYTHOS_TOKENS.length)];
  const circle = document.getElementById('mythosCircle');
  const title = document.getElementById('mythosTitle');
  const desc = document.getElementById('mythosDesc');

  circle.classList.remove('pop', 'danger', 'clue');
  void circle.offsetWidth;
  circle.textContent = token.icon;
  circle.classList.add('pop');
  if (token.type === 'danger') circle.classList.add('danger');
  if (token.type === 'clue') circle.classList.add('clue');

  title.textContent = token.title;
  desc.textContent = token.desc;
}

// ==========================================================================
// SKILL TEST DICE SIMULATOR
// ==========================================================================

function setDiceCount(n, btn) {
  diceCount = n;
  document.querySelectorAll('.dice-count-btns .dice-opt').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function setDiceState(state, btn) {
  diceState = state;
  document.querySelectorAll('.dice-state-btns .dice-opt').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function rollSkillTest() {
  const tray = document.getElementById('diceTray');
  const verdict = document.getElementById('diceVerdict');
  const threshold = diceState === 'blessed' ? 4 : (diceState === 'cursed' ? 6 : 5);

  let successes = 0;
  const rolls = [];
  for (let i = 0; i < diceCount; i++) {
    const val = Math.floor(Math.random() * 6) + 1;
    const isSuccess = val >= threshold;
    if (isSuccess) successes++;
    rolls.push({ val, isSuccess });
  }

  tray.innerHTML = rolls.map(r =>
    `<div class="die ${r.isSuccess ? 'success' : ''}">${r.val}</div>`
  ).join('');

  if (successes === 0) {
    verdict.style.color = '#e06666';
    verdict.textContent = `ПРОВАЛ (0 успехов) — тьма Аркхэма берёт своё... (можно потратить жетон концентрации на переброс!)`;
  } else if (successes === 1) {
    verdict.style.color = '#7bd6b2';
    verdict.textContent = `УСПЕХ! Выпал 1 успех (нужно ${threshold}+). Проверка пройдена!`;
  } else {
    verdict.style.color = '#7bd6b2';
    verdict.textContent = `БЛЕСТЯЩИЙ УСПЕХ! Выпало успехов: ${successes} (порог ${threshold}+).`;
  }
}

// ==========================================================================
// UI HELPERS & INIT
// ==========================================================================

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderInvestigators();
    });
  });

  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => navLinks.classList.remove('open'))
    );
  }

  // Modal keyboard & backdrop controls
  const backdrop = document.getElementById('dossierBackdrop');
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeDossier();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (!activeModalId) return;
    if (e.key === 'Escape') closeDossier();
    if (e.key === 'ArrowRight') navigateDossier(1);
    if (e.key === 'ArrowLeft') navigateDossier(-1);
  });

  renderInvestigators();
  renderSquad();
});
