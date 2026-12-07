/* ==========================================================================
   ARKHAM HORROR 3RD EDITION — COMPLETE CORE BOX SHEETS & MYTHOS ARCHIVES
   ========================================================================== */

const INVESTIGATORS = [
  {
    id: 'tommy',
    fileCode: 'ДЕЛО № 01-PD',
    name: 'Томми Малдун',
    en: 'Tommy Muldoon',
    profession: 'Полицейский-новичок',
    monogram: 'ТМ',
    roles: ['guardian', 'survivor'],
    roleLabels: ['Защитник', 'Выживший'],
    recommended: true,
    health: 7,
    sanity: 5,
    focus: '2',
    focusNote: 'Лимит жетонов концентрации: 2',
    money: 2,
    skills: { lore: 2, influence: 2, observation: 3, strength: 3, will: 3 },
    scores: { combat: 4.5, clues: 2.5, magic: 1.5, mobility: 3 },
    quote: '«Давай, Томми. Пора стать героем.»',
    abilities: [
      {
        name: 'Защитить от беды (Shield From Harm)',
        text: 'Если монстр должен вступить в бой с другим сыщиком на вашем делении, вы можете вступить в бой с этим монстром вместо него.'
      }
    ],
    fixedItems: [
      {
        name: '«Бекки» (Becky)',
        meta: 'Оружие • 2 руки • ♥2 / ◈3',
        desc: 'Вы получаете +4 к Силе при выполнении действия «Атака». Может впитать до 2 ран и 3 ужаса.'
      }
    ],
    choiceMode: 'choose1',
    choiceItems: [
      {
        name: 'Наручники (Handcuffs)',
        meta: 'Вещь • 0 рук',
        desc: '1 раз за раунд, после того как вы ранили монстра-человека (не эпического), вышли с ним из боя или получили от него урон, вы можете мгновенно победить этого монстра.'
      },
      {
        name: 'Мотоцикл (Motorcycle)',
        meta: 'Транспорт • 0 рук',
        desc: 'Вместо обычного действия «Перемещение» вы перемещаетесь до 3 делений и можете потратить $1, чтобы пройти ещё 1 дополнительное деление.'
      }
    ],
    vibe: 'Щит команды: перехватывает удары, держит оборону с карабином «Бекки» и может ловить культистов-людей в наручники одним движением.',
    story: [
      'Семья Малдунов три поколения служила в полиции Бостона, и Томми стал гордостью родни, окончив академию. Когда его временно командировали в тихий речной Аркхэм, молодой коп решил, что соскучится со скуки после громких дел большого города.',
      'В первую же неделю выяснилось, что аркхэмская служба полна жутких странностей, а местные полицейские предпочитают притворяться, будто всё в порядке, лишь бы ничего не замечать. Томми и дедовскому карабину «Бекки» приходится наводить порядок по-своему.'
    ],
    nightmare: 'Ночное дежурство у моста через Мискатоник, когда рация начала шипеть чужими голосами, а из тумана вышли фигуры без теней.',
    relic: 'Карабин «Бекки» (2 руки, +4 к Силе, ♥2 / ◈3) — дедовская винтовка, служащая и оружием, и опорой для духа.'
  },
  {
    id: 'michael',
    fileCode: 'ДЕЛО № 02-OB',
    name: 'Майкл Макглен',
    en: 'Michael McGlen',
    profession: 'Гангстер',
    monogram: 'ММ',
    roles: ['rogue', 'guardian'],
    roleLabels: ['Ловкач', 'Защитник'],
    recommended: true,
    health: 8,
    sanity: 4,
    focus: '1',
    focusNote: 'Лимит жетонов концентрации: 1',
    money: 3,
    skills: { lore: 2, influence: 3, observation: 1, strength: 4, will: 3 },
    scores: { combat: 5, clues: 1, magic: 1, mobility: 2.5 },
    quote: '«Это за Луи.»',
    abilities: [
      {
        name: 'Жажда мести (Out for Revenge)',
        text: 'После того как вы победили монстра в рамках действия «Атака», восстановите 1 рассудок или сконцентрируйте любой навык на выбор.'
      }
    ],
    fixedItems: [
      {
        name: 'Чикагская пишущая машинка (Chicago Typewriter)',
        meta: 'Оружие • 2 руки',
        desc: 'Томми-ган: вы получаете +4 к Силе при выполнении действия «Атака» (итого 8 кубиков Силы со старта!).'
      }
    ],
    choiceMode: 'choose1',
    choiceItems: [
      {
        name: 'Член банды О’Бэнниона (O’Bannion Member)',
        meta: 'Союзник / Талант',
        desc: 'После выполнения действия «Сбор ресурсов» пройдите проверку Силы. При успехе получите дополнительные $2.'
      },
      {
        name: 'Старый «Бойлер» (Ol’ Boiler)',
        meta: 'Транспорт • ♥5',
        desc: 'После выполнения действия «Перемещение» можете нанести 2 урона монстру, с которым вступили в бой, и 2 урона этой карте (впитывает до 5 ран!).'
      }
    ],
    vibe: 'Главный боец коробки: 8 кубиков в атаке с первого хода и восстановление рассудка за каждого убитого упыря или культиста.',
    story: [
      'Майкл всегда был немногословен — за двоих говорил его напарник Шустрый Луи. Они были лучшими бойцами синдиката О’Бэнниона, пока однажды ночью нечто из реки Мискатоник не утащило Луи с причала под воду.',
      'Майкл ждал, что боссы сочтут его сумасшедшим, но правда оказалась хуже: ему поверили и приказали замять дело. Оставить смерть друга безнаказанной он не смог. Теперь за Майкла говорит его томми-ган.'
    ],
    nightmare: 'Крик Луи в темноте причала и равнодушный приказ боссов «не трогать то, что живёт под водой».',
    relic: '«Чикагская пишущая машинка» (+4 к Силе) и верный бронированный автомобиль «Старый Бойлер».'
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
    focus: '2',
    focusNote: 'Лимит жетонов концентрации: 2',
    money: 3,
    skills: { lore: 4, influence: 2, observation: 2, strength: 2, will: 3 },
    scores: { combat: 3.5, clues: 2, magic: 5, mobility: 2 },
    quote: '«Вещи не всегда такие, какими кажутся.»',
    abilities: [
      {
        name: 'Магия крови (Blood Casting)',
        text: 'При сотворении заклинания вы можете получать физический урон вместо ужаса.'
      },
      {
        name: 'Кровь — это сила (Blood is Power)',
        text: 'При сотворении заклинания, если вы получили урон или потратили останки, вы получаете +2 к Знаниям.'
      }
    ],
    fixedItems: [
      {
        name: 'Наследие Гипербореи (Heirloom of Hyperborea)',
        meta: 'Магическая диковинка • 0 рук',
        desc: 'После того как вы сотворили заклинание, вы можете сконцентрировать один навык на выбор.'
      }
    ],
    choiceMode: 'choose1',
    choiceItems: [
      {
        name: 'Буря духов (Storm of Spirits)',
        meta: 'Заклинание • 0 рук',
        desc: 'Вы можете проходить проверку Знаний вместо Силы при выполнении действия «Атака» (модификатор атаки монстра всё ещё применяется).'
      },
      {
        name: 'Защита плоти (Flesh Ward)',
        meta: 'Заклинание • 1 рука',
        desc: '1 раз за раунд, если вы, другой сыщик или союзник на любом делении должны получить урон, пройдите проверку Знаний: предотвратите урон, равный числу успехов.'
      }
    ],
    vibe: 'Боевой маг-универсал: с «Бурей духов» и «Магией крови» бьёт магией на 6+ кубиках и держит безысходность под контролем.',
    story: [
      'Агнес давно мучили сны о фигурах в балахонах, заклятиях и чудовищах на краю зрения. Но однажды она упала и ударилась головой — и видения пришли наяву. Она увидела саму себя верховной чародейкой в мифической Гиперборее, прячущей серебряный ключ в кладке колодца.',
      'В поисках ответов она приехала в Аркхэм и устроилась официанткой в закусочную «У Велмы». А однажды нашла старый колодец с расшатанным камнем — и вытащила оттуда тот самый серебряный ключ.'
    ],
    nightmare: 'Грань между скромной официанткой 1926 года и древней гиперборейской колдуньей истончается с каждым заклятием.',
    relic: 'Наследие Гипербореи — реликвия прошлой жизни, дарующая концентрацию после каждого заклинания.'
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
    health: 6,
    sanity: 6,
    focus: '2',
    focusNote: 'Лимит жетонов концентрации: 2 (или 3 с «Синергией»)',
    money: 3,
    skills: { lore: 3, influence: 3, observation: 3, strength: 2, will: 2 },
    scores: { combat: 1.5, clues: 4.5, magic: 3, mobility: 3 },
    quote: '«Я уверена: если мы будем работать вместе, мы найдём решение.»',
    abilities: [
      {
        name: 'Всё вокруг тебя (All Around You)',
        text: '1 раз за раунд при прохождении проверки вы или другой сыщик на вашем делении можете перебросить количество кубиков, равное числу улик в вашем районе.'
      }
    ],
    fixedItems: [
      {
        name: 'Король в Жёлтом (King in Yellow)',
        meta: 'Запретная пьеса • 0 рук',
        desc: '1 раз за раунд, после того как вы получили 1 или более ужаса, вы можете исследовать 1 улику (положить её на лист сценария).'
      }
    ],
    choiceMode: 'choose1',
    choiceItems: [
      {
        name: 'Аналитический ум (Analytical Mind)',
        meta: 'Талант',
        desc: 'Вы бросаете 1 дополнительный кубик при проверках Знаний или Внимания, если у вас жетонов концентрации не меньше вашего лимита.'
      },
      {
        name: 'Синергия (Synergy)',
        meta: 'Талант',
        desc: 'Увеличивает ваш лимит концентрации на +1 (до 3). Другие сыщики на вашем делении получают +1 к каждому навыку, на котором у вас лежит жетон концентрации.'
      }
    ],
    vibe: 'Мозг и лучшая поддержка отряда: раздаёт перебросы, усиливает навыки друзей «Синергией» и сбрасывает улики даже от ужаса.',
    story: [
      'Минь родилась во вьетнамской семье в Корее, а позже перебралась в США. Благодаря блестящим способностям к языкам она получила работу в аркхэмской фирме у добродушного и порядочного мистера Томаса.',
      'Всё рухнуло, когда начальник раздобыл богохульную пьесу «Король в Жёлтом». Прочтение сделало его мрачным и опасным; он уговаривал Минь прочесть книгу, но она вовремя остановилась. Вскоре мистер Томас покончил с собой — и Минь поклялась разгадать тайну пьесы, чтобы спасти других.'
    ],
    nightmare: 'Запретная пьеса «Король в Жёлтом», чей зловещий след до сих пор преследует её в тенях.',
    relic: 'Томик «Короля в Жёлтом» — опасный текст, превращающий пережитый ужас в мгновенные прозрения.'
  },
  {
    id: 'wendy',
    fileCode: 'ДЕЛО № 05-AM',
    name: 'Венди Адамс',
    en: 'Wendy Adams',
    profession: 'Беспризорница',
    monogram: 'ВА',
    roles: ['survivor', 'seeker'],
    roleLabels: ['Выживший', 'Искатель'],
    recommended: true,
    health: 5,
    sanity: 7,
    focus: '3',
    focusNote: 'Лимит жетонов концентрации: 3',
    money: 1,
    skills: { lore: 3, influence: 1, observation: 4, strength: 2, will: 3 },
    scores: { combat: 1.5, clues: 4.5, magic: 2.5, mobility: 5 },
    quote: '«Однажды я найду папу, мама вернётся домой, и мы снова будем счастливы. Вот увидите.»',
    abilities: [
      {
        name: 'Короткий путь (Shortcut)',
        text: 'До или после выполнения дополнительного действия в рамках действия «Уклонение» вы можете бесплатно переместиться на расстояние до 2 делений.'
      }
    ],
    fixedItems: [
      {
        name: 'Мамин амулет (Mama’s Amulet)',
        meta: 'Реликвия • 0 рук',
        desc: '1 раз за раунд вы можете предотвратить 1 единицу урона или ужаса, которую должны получить.'
      }
    ],
    choiceMode: 'choose1',
    choiceItems: [
      {
        name: 'Мистер Потерсон (Mr. Pawterson)',
        meta: 'Вещь • ♥2 / ◈2',
        desc: 'Перед тем как один или несколько монстров должны атаковать вас, можете сбросить эту карту, чтобы выйти из боя и изнурить всех этих монстров.'
      },
      {
        name: 'Таинственная фотография (Mysterious Photo)',
        meta: 'Вещь • 0 рук',
        desc: 'После того как вы получили улику, вы можете сконцентрировать один навык на выбор.'
      }
    ],
    vibe: 'Неуловимая разведчица с Вниманием 4: каждый раунд гасит 1 урон/ужас амулетом и пролетает сквозь монстров по всему Аркхэму.',
    story: [
      'Когда отец Венди пропал в море, а мать увезли в Аркхэмскую лечебницу, девочку отправили в приют. Венди знала: мама не сошла с ума — странные напевы и знаки, которые она чертила на стенах, защищали их от беды.',
      'Сжав мамин амулет с искривлённой звездой, Венди сбежала на улицы Аркхэма. А однажды нашла фотографию отца с надписью по-русски на обороте: «Скоро поднимется Красный Прилив. Береги себя, моя девочка». Впервые за долгое время в ней проснулась надежда.'
    ],
    nightmare: 'Окна Аркхэмской лечебницы в сумерках и тревожное предупреждение отца о грядущем «Красном Приливе».',
    relic: 'Мамин амулет (предотвращает 1 рану или ужас каждый раунд) и загадочное фото отца.'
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
    health: 5,
    sanity: 7,
    focus: '2',
    focusNote: 'Лимит жетонов концентрации: 2',
    money: 1,
    skills: { lore: 3, influence: 1, observation: 3, strength: 2, will: 4 },
    scores: { combat: 1, clues: 4.5, magic: 4.5, mobility: 3.5 },
    quote: '«Слова "это невозможно" не делают правду менее истинной. Истине всё равно, во что вы верите.»',
    abilities: [
      {
        name: 'Предначертано в звёздах (In the Stars)',
        text: 'После того как вы убрали 2 или более жетонов безысходности со своего деления, вы можете получить 1 ужас, чтобы исследовать 1 улику (положить её на лист сценария).'
      }
    ],
    fixedItems: [
      {
        name: 'Поиск врат (Find Gate)',
        meta: 'Заклинание • 0 рук',
        desc: 'Действие: пройдите проверку Знаний. При успехе телепортируйтесь на любое деление поля, где есть 1 или более жетонов безысходности.'
      }
    ],
    choiceMode: 'choose1',
    choiceItems: [
      {
        name: 'Книга по астрономии (Astronomy Book)',
        meta: 'Книга • 1 рука',
        desc: '1 раз за раунд при прохождении проверки вы можете перебросить число кубиков, не превышающее количество жетонов безысходности на вашем делении.'
      },
      {
        name: 'Дорогой сувенир (Precious Memento)',
        meta: 'Вещь • ◈3',
        desc: 'Впитывает до 3 ужаса. После того как вы получили улику, уберите 2 ужаса с этой карты.'
      }
    ],
    vibe: 'Телепортируется прямо в очаги безысходности, чистит карту и одновременно двигает сюжет уликами.',
    story: [
      'Норман Уизерс был учёным, человеком строгого разума. Когда его расчёты показали, что Вселенной грозит гибель, он спокойно перепроверил всё трижды: ошибки не было — шесть звёзд просто исчезли, и в пустоте двигалось нечто невозможное.',
      'Академическое сообщество высмеяло его как чудака, но Норман не отступил. Ну и что, если теперь его исследования касаются забытых древних текстов и магии? Он по-прежнему остаётся человеком разума.'
    ],
    nightmare: 'Чёрная прореха среди созвездий на фотопластинах Мискатоникской обсерватории, растущая с каждой ночью.',
    relic: 'Заклинание «Поиск врат» (телепорт к безысходности) и «Книга по астрономии».'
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
    focus: '3',
    focusNote: 'Лимит жетонов концентрации: 3',
    money: 3,
    skills: { lore: 3, influence: 3, observation: 1, strength: 3, will: 3 },
    scores: { combat: 3.5, clues: 2, magic: 2.5, mobility: 4.5 },
    quote: '«Есть работа, которую надо сделать? Тогда я — та, кто вам нужна.»',
    abilities: [
      {
        name: 'Любовь к делу (Love For the Job)',
        text: 'После того как вы выполнили действие «Сбор ресурсов», вы можете сконцентрировать один навык на выбор.'
      }
    ],
    fixedItems: [
      {
        name: '«Габриэль» (Gabriel)',
        meta: 'Мотоцикл • 0 рук',
        desc: 'Вместо обычного действия «Перемещение» вы перемещаетесь до 3 делений и можете потратить $1, чтобы проехать ещё 1 деление.'
      }
    ],
    choiceMode: 'choose1',
    choiceItems: [
      {
        name: 'Разводной ключ (Wrench)',
        meta: 'Оружие • 1 рука',
        desc: 'Вы получаете +1 к Силе при выполнении действия «Атака». Если у вас есть свободная рука — получаете +3 к Силе вместо +1!'
      },
      {
        name: 'Туз мечей (Ace of Swords)',
        meta: 'Таро / Оберег • 0 рук',
        desc: 'Когда вы тратите жетон концентрации для переброса кубика, вы можете восстановить 1 рассудок.'
      }
    ],
    vibe: 'Королева темпа и мобильности: носится на мотоцикле по 4 клетки, разгоняет 3 фокуса через деньги и бьёт ключом на 6 кубиков.',
    story: [
      'Даниэла любила свою жизнь: шумная семья, честная работа в мастерской, быстрые мотоциклы. Правда, мать-сантера вечно предупреждала о надвигающейся тьме, а брат Рамон постоянно влипал в переделки.',
      'Когда Рамон снова оказался в беде, а оберег от злых духов за дверью — стакан воды, поставленный ради спокойствия матери — лопнул сам собой, Даниэла не растерялась. Раз мир треснул — значит, ей снова пора всё починить.'
    ],
    nightmare: 'Лопнувший на рассвете стакан воды за порогом и ощущение ледяного дыхания в тёмном гараже.',
    relic: 'Мотоцикл «Габриэль» и тяжёлый разводной ключ механика (+3 к Силе при свободной руке).'
  },
  {
    id: 'jenny',
    fileCode: 'ДЕЛО № 08-IZ',
    name: 'Дженни Барнс',
    en: 'Jenny Barnes',
    profession: 'Дилетантка',
    monogram: 'ДБ',
    roles: ['rogue'],
    roleLabels: ['Ловкач'],
    recommended: false,
    health: 7,
    sanity: 5,
    focus: '1',
    focusNote: 'Лимит жетонов концентрации: 1',
    money: 5,
    skills: { lore: 1, influence: 4, observation: 2, strength: 3, will: 3 },
    scores: { combat: 3.5, clues: 2.5, magic: 1, mobility: 3 },
    quote: '«Я с радостью закидаю проблему деньгами, а если не поможет — пущу в ход кое-что ещё.»',
    abilities: [
      {
        name: 'Доверительный фонд (Trust Fund)',
        text: 'Действие: если у вас меньше $3, вы получаете $3.'
      }
    ],
    fixedItems: [
      {
        name: 'Поиски Иззи (Search for Izzie)',
        meta: 'Личное дело • ♥2 / ◈2',
        desc: '1 раз за раунд при прохождении проверки вы можете получить 1 урон и 1 ужас, чтобы перебросить любое количество кубиков.'
      }
    ],
    choiceMode: 'choose1',
    choiceItems: [
      {
        name: 'Парные кольты Дженни .45 (Jenny’s Twin .45s)',
        meta: 'Оружие • 2 руки',
        desc: 'Вы получаете +3 к Силе при выполнении действия «Атака» (итого 6 кубиков в бою!).'
      },
      {
        name: 'Одета с иголочки (Dressed to the Nines)',
        meta: 'Талант / Стиль',
        desc: 'Когда вы тратите жетон концентрации, чтобы перебросить кубик, вы можете перебросить любое количество кубиков вместо одного.'
      }
    ],
    vibe: 'Самый богатый старт ($5) + бесконечный приток денег: скупает лучшие вещи в магазине для всей команды и стреляет с двух рук.',
    story: [
      'Дженни обожала роскошь Парижа и Венеции, но за светским лоском всегда скрывалась авантюристка: она охотилась в Шотландии, пропадала в джаз-клубах Нового Орлеана и даже профинансировала раскопки, чтобы первой войти в древнюю гробницу.',
      'Узнав о загадочном исчезновении младшей сестры Изабель, Дженни немедленно прибыла в Аркхэм. Возможно, богатство сделало её слишком самоуверенной — а возможно, похитители совершили главную ошибку в своей жизни.'
    ],
    nightmare: 'Пустая комната Изабель в аркхэмском пансионе и недописанное письмо со следами речной тины.',
    relic: 'Парные револьверы .45 калибра и бездонный семейный трастовый фонд.'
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
    focus: '2',
    focusNote: 'Лимит жетонов концентрации: 2',
    money: 4,
    skills: { lore: 3, influence: 4, observation: 2, strength: 2, will: 2 },
    scores: { combat: 2.5, clues: 2.5, magic: 4.5, mobility: 3 },
    quote: '«Просто слушай — и я спою для тебя заклинание.»',
    abilities: [
      {
        name: 'Дымчатый бархат (Smoky Velvet)',
        text: '1 раз за раунд, после того как вы выполнили действие, другой сыщик на любом делении поля может выполнить такое же действие (обычные ограничения на повтор действий сохраняются).'
      }
    ],
    fixedItems: [
      {
        name: 'Вмешательство (Intervene)',
        meta: 'Заклинание • 2 руки • Ужас 2',
        desc: '1 раз за раунд, пока другой сыщик на любом делении проходит проверку, вы можете пройти проверку Знаний -1 и прибавить свои успехи к его результату!'
      }
    ],
    choiceMode: 'choose1',
    choiceItems: [
      {
        name: 'Кровь ведьмы (Witch Blood)',
        meta: 'Талант',
        desc: 'Действие: выполните действие, которое уже делали в этом раунде (и можете дать его другому сыщику через «Дымчатый бархат»). 1 раз за раунд, потратив останок, получите 1 останок.'
      },
      {
        name: 'Кинжал Гран-Мер (Grande-mère’s Knife)',
        meta: 'Оружие • 1 рука',
        desc: 'Вы получаете +2 к Силе при выполнении действия «Атака».'
      }
    ],
    vibe: 'Дарит команде бесплатные действия через всю карту и добавляет свои успехи к чужим проверкам заклинанием «Вмешательство».',
    story: [
      'Мари не знала, почему её бабушка Гран-Мер переехала из Нового Орлеана в хмурый Аркхэм и почему вся семья боялась туда соваться даже после её смерти. «Поезжай к ней, ей бы это понравилось», — сказал отец, словно старуха была ещё жива.',
      'Певица с голосом «Дымчатого бархата» легко получила сцену в аркхэмском клубе. Она старалась не думать о нечеловеческих мелодиях в своих снах и о жутком джентльмене, похожем на Барона Субботу, который стал появляться в зале во время её песен.'
    ],
    nightmare: 'Нечеловеческая мелодия во снах и молчаливый господин в цилиндре, сидящий в тени за последним столиком клуба.',
    relic: 'Заклинание «Вмешательство» и ритуальный кинжал Гран-Мер.'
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
    focus: '= закл.',
    focusNote: 'Особый лимит фокуса: равен числу ваших карт Заклинаний!',
    money: 2,
    skills: { lore: 4, influence: 3, observation: 2, strength: 2, will: 2 },
    scores: { combat: 2.5, clues: 2.5, magic: 5, mobility: 4 },
    quote: '«Ты не хочешь видеть настоящую магию, парень. Никто не хочет.»',
    abilities: [
      {
        name: 'Магический дар (Magical Gift)',
        text: '1 раз за раунд при прохождении проверки Знаний вы можете перебросить один или все свои кубики.'
      },
      {
        name: 'Особый лимит концентрации',
        text: 'Ваш лимит жетонов концентрации равен количеству карт Заклинаний у вас на руках (со старта 1 или 2, но растёт без потолка!).'
      }
    ],
    fixedItems: [
      {
        name: 'Туманы Р’льеха (Mists of R’lyeh)',
        meta: 'Заклинание • 0 рук',
        desc: 'Вы можете проходить проверку Знаний вместо Внимания при выполнении действия «Уклонение» (модификатор уклонения монстра сохраняется).'
      }
    ],
    choiceMode: 'choose1',
    choiceItems: [
      {
        name: 'Астральное путешествие (Astral Travel)',
        meta: 'Заклинание • 1 рука',
        desc: 'Вместо обычного действия «Перемещение» пройдите проверку Знаний: переместитесь на число делений, равное количеству успехов + 2.'
      },
      {
        name: 'Трость фокусника (Magician’s Cane)',
        meta: 'Вещь • 1 рука • ♥2 / ◈2',
        desc: 'Вы получаете +2 к Знаниям при сотворении заклинаний (и 6 кубиков + бесплатный переброс!). Впитывает 2 раны и 2 ужаса.'
      }
    ],
    vibe: 'Надёжнейший оккультист: бесплатный полный переброс Знаний каждый раунд, уклонение магией и мощный разгон от заклинаний.',
    story: [
      'Сценические иллюзии были страстью Декстера с детства и даже в окопах Великой войны. Мальчишкой он мечтал о настоящем колдовстве — пока однажды старый уличный маг не обрушил на него подлинное проклятие.',
      'С тех пор «Великий Дрейк» знает: настоящая магия существует, и она ужаснее любых кошмаров. Как всякий фокусник, он пытается заглянуть за кулисы и разгадать секрет — но всё меньше уверен, что этот секрет стоит знать.'
    ],
    nightmare: 'Ощущение, что за занавесом реальности скрывается не трюкач, а нечто древнее, смотрящее прямо в зал.',
    relic: 'Заклинание «Туманы Р’льеха» и очарованная «Трость фокусника» (+2 к Знаниям при чтении заклинаний).'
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
    health: 7,
    sanity: 7,
    focus: '∞',
    focusNote: 'Лимит жетонов концентрации: НЕОГРАНИЧЕН (можно брать фокус на все навыки!)',
    money: 3,
    skills: { lore: 3, influence: 3, observation: 3, strength: 2, will: 2 },
    scores: { combat: 2, clues: 5, magic: 2, mobility: 3 },
    quote: '«Как я во всё это вляпался? Просто везучий, наверное.»',
    abilities: [
      {
        name: 'Семейное проклятие (Family Curse)',
        text: 'При прохождении проверок успехами считаются только «6». Вы не можете стать Благословенным или Проклятым.'
      },
      {
        name: 'Никогда не сдавайся (Never Give Up)',
        text: 'После каждого провала проверки вы бесплатно концентрируете один навык на выбор (а лимит концентрации у Рекса — бесконечный!).'
      }
    ],
    fixedItems: [
      {
        name: 'В поисках истины (Search for the Truth)',
        meta: 'Талант',
        desc: 'После того как вы получили улику, вы получаете $1 и можете сконцентрировать один навык на выбор.'
      },
      {
        name: 'Башня (The Tower)',
        meta: 'Таро / Проклятие • 0 рук',
        desc: '1 раз за раунд при прохождении проверки вы можете перебросить один или все свои кубики.'
      }
    ],
    choiceMode: 'choose1',
    choiceItems: [
      {
        name: 'Всё сходится (It All Comes Together)',
        meta: 'Талант',
        desc: 'При выполнении действия «Исследование» прибавляйте +1 к результату каждого брошенного кубика (то есть 5 снова превращаются в 6 — успех!).'
      },
      {
        name: 'Вопреки всему (Overcome All Odds)',
        meta: 'Талант',
        desc: 'Вы можете концентрировать каждый свой навык до двух раз (+2 кубика к каждому навыку!).'
      }
    ],
    vibe: '7 здоровья, 7 рассудка, бесконечный фокус и перебросы от «Башни»: смеётся в лицо проклятию и тащит сенсации из любой беды!',
    story: [
      'Рекс Мёрфи не верил в удачу — и слава богу, ведь её у него не было. Он не поверил и старухе в Румынии, предрекшей ему проклятие. Но факты упрямы: улики тайного мира у него то уносит ветром, то смывает ливнем, то съедает сбежавший носорог.',
      'Удачу не докажешь и не напечатаешь в The Arkham Advertiser — поэтому Рекс просто продолжает идти напролом. И если всё получится, весь мир узнает, что скрытая изнанка реальности существует.'
    ],
    nightmare: 'Неумолимый злой рок, который рушит его планы в самую последнюю секунду — и заставляет вставать снова.',
    relic: 'Карта Таро «Башня» (бесплатный переброс каждый раунд) и пресс-блокнот с сенсациями.'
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
    focus: '2',
    focusNote: 'Лимит жетонов концентрации: 2',
    money: 3,
    skills: { lore: 3, influence: 3, observation: 3, strength: 3, will: 1 },
    scores: { combat: 3.5, clues: 3, magic: 2.5, mobility: 2.5 },
    quote: '«Я пожертвую всем, лишь бы ты был в безопасности.»',
    abilities: [
      {
        name: 'Настоящий друг (Friend Indeed)',
        text: 'Действие: вы можете обменяться любым количеством здоровья и/или рассудка с другим сыщиком или союзником на любом делении поля!'
      }
    ],
    fixedItems: [
      {
        name: 'Духовный кинжал (Spirit Dagger)',
        meta: 'Оружие • 1 рука',
        desc: 'Вы получаете +2 к Силе при выполнении действия «Атака».'
      },
      {
        name: 'До скончания времён (Until the End of Time)',
        meta: 'Реликвия • ♥2 / ◈2',
        desc: 'Эту карту нельзя сбросить никаким способом (даже от урона/ужаса). Расплата: уберите 1 урон и 1 ужас с этой карты.'
      }
    ],
    choiceMode: 'optional',
    choiceItems: [
      {
        name: 'Голос Посланника (Voice of the Messenger)',
        meta: 'Опционально • брать в паре с Тёмной сделкой',
        desc: 'Вы можете получить 1 ужас, чтобы перебросить любое количество кубиков (1 раз за бросок; позволяет перебрасывать даже бросок Тёмной сделки!).'
      },
      {
        name: 'Тёмная сделка (Dark Pact)',
        meta: 'Состояние • Опасный риск!',
        desc: 'Расплата: бросьте 1 кубик. Если выпала «1» — пора платить по счетам: переверните карту и примите страшную расплату.'
      }
    ],
    vibe: 'Самоотверженный лекарь-мученик: забирает раны и безумие товарищей через всю карту и регенерирует их картой «До скончания времён».',
    story: [
      'Труднее всего в жизни Кэлвину далось уйти от Жуана, рядом с которым всё было светлым и простым. Но выбора не было: пророческое видение показало Жуана, сгорающего в прах, мир в ослепляющем огне — и тьму внутри самого Кэлвина.',
      'Чтобы спасти любимого, он вычеркнул себя из его жизни и заключил сделку с культом Бога в Маске, позволив им поверить, будто они контролируют его. Он боится — но знает, что только он сможет ударить в спину древнему злу в нужный час.'
    ],
    nightmare: 'Видение гибели Жуана и зловещий шёпот Тёмной сделки, напоминающий о расплате при каждой фазе Расплаты.',
    relic: '«До скончания времён» (вечный щит ♥2 / ◈2, самоисцеляющийся при Расплате) и «Духовный кинжал».'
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
let activeModalTab = 'sheet';
let diceCount = 3;
let diceState = 'normal';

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

function shortCardName(fullName) {
  return fullName.replace(/\s*\([^)]*\)/g, '');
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

    const abilitiesHtml = inv.abilities.map(ab =>
      `<div style="margin-bottom:6px;"><strong>${shortCardName(ab.name)}:</strong> ${ab.text}</div>`
    ).join('');

    const fixedNames = inv.fixedItems.map(i => shortCardName(i.name)).join(', ');
    const choiceNames = inv.choiceItems.map(i => shortCardName(i.name)).join(inv.choiceMode === 'optional' ? ' + ' : ' / ');
    const choicePrefix = inv.choiceMode === 'optional' ? 'Опц.:' : 'Выбор (1 из 2):';

    return `
      <article class="inv-card ${isSelected ? 'selected' : ''}" data-id="${inv.id}">
        <div class="inv-portrait-wrap" onclick="openDossier('${inv.id}', 'sheet')" title="Открыть полную карточку: ${inv.name}">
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
            <div class="vital-item vital-foc" title="${inv.focusNote}">
              <span>Фокус</span>
              <strong>✦ ${inv.focus}</strong>
            </div>
            <div class="vital-item vital-cash">
              <span>Старт $</span>
              <strong>$${inv.money}</strong>
            </div>
          </div>

          <div class="inv-skills">
            <div class="skill-row"><span>Знания</span><div class="skill-pips">${renderSkillPips(inv.skills.lore)}</div><span>${inv.skills.lore}</span></div>
            <div class="skill-row"><span>Общение</span><div class="skill-pips">${renderSkillPips(inv.skills.influence)}</div><span>${inv.skills.influence}</span></div>
            <div class="skill-row"><span>Внимание</span><div class="skill-pips">${renderSkillPips(inv.skills.observation)}</div><span>${inv.skills.observation}</span></div>
            <div class="skill-row"><span>Сила</span><div class="skill-pips">${renderSkillPips(inv.skills.strength)}</div><span>${inv.skills.strength}</span></div>
            <div class="skill-row"><span>Воля</span><div class="skill-pips">${renderSkillPips(inv.skills.will)}</div><span>${inv.skills.will}</span></div>
          </div>

          <div class="inv-start-summary">
            <div><strong>Старт:</strong> $${inv.money}, ${fixedNames}</div>
            <div><strong class="choice-tag">${choicePrefix}</strong> ${choiceNames}</div>
          </div>

          <blockquote class="inv-quote">${inv.quote}</blockquote>

          <div class="inv-ability">${abilitiesHtml}</div>
          <p class="inv-vibe">${inv.vibe}</p>

          <div class="inv-card-actions">
            <button type="button" class="inv-lore-btn" onclick="openDossier('${inv.id}', 'sheet')">
              📋 Карточка и лор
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
// INVESTIGATOR DOSSIER MODAL (FULL SHEET + STORY)
// ==========================================================================

function switchModalTab(tab) {
  activeModalTab = tab;
  document.getElementById('tabBtnSheet').classList.toggle('active', tab === 'sheet');
  document.getElementById('tabBtnLore').classList.toggle('active', tab === 'lore');
  document.getElementById('modalPaneSheet').classList.toggle('active', tab === 'sheet');
  document.getElementById('modalPaneLore').classList.toggle('active', tab === 'lore');
}

function openDossier(id, tab) {
  const inv = INVESTIGATORS.find(i => i.id === id);
  if (!inv) return;
  activeModalId = id;
  if (tab) activeModalTab = tab;

  const isSelected = selectedSquad.includes(inv.id);
  const rolesHtml = inv.roles.map((r, idx) =>
    `<span class="role-pill role-${r}">${inv.roleLabels[idx]}</span>`
  ).join('');

  document.getElementById('modalFileCode').textContent = `${inv.fileCode} • ЛИСТ СЫЩИКА (БАЗОВАЯ КОРОБКА)`;
  const modalPortrait = document.getElementById('modalPortrait');
  modalPortrait.src = `./assets/images/investigators/${inv.id}.jpg`;
  modalPortrait.alt = `${inv.name} — ${inv.profession}`;
  document.getElementById('modalName').textContent = inv.name;
  document.getElementById('modalSub').textContent = `${inv.profession} • ${inv.en}`;
  document.getElementById('modalRoles').innerHTML = rolesHtml;

  // Complete Sheet Vitals
  document.getElementById('modalSheetVitals').innerHTML = `
    <div class="sheet-stat-box"><span>Здоровье</span><strong style="color:#e36b6b">♥ ${inv.health}</strong></div>
    <div class="sheet-stat-box"><span>Рассудок</span><strong style="color:#7cb6eb">◈ ${inv.sanity}</strong></div>
    <div class="sheet-stat-box" title="${inv.focusNote}"><span>Лимит фокуса</span><strong style="color:var(--gold-bright)">✦ ${inv.focus}</strong></div>
    <div class="sheet-stat-box"><span>Стартовые деньги</span><strong style="color:#77d49a">$${inv.money}</strong></div>
  `;

  // Exact Abilities
  document.getElementById('modalAbilities').innerHTML = inv.abilities.map(ab => `
    <div class="sheet-ability-item">
      <strong>${ab.name}</strong>
      <span>${ab.text}</span>
    </div>
  `).join('');

  // Fixed Starting Possessions
  document.getElementById('modalFixedItems').innerHTML = inv.fixedItems.map(item => `
    <div class="possession-card">
      <div class="possession-head">
        <span class="possession-name">${item.name}</span>
        <span class="possession-meta">${item.meta}</span>
      </div>
      <p class="possession-desc">${item.desc}</p>
    </div>
  `).join('');

  // Choice / Optional Starting Possessions
  const choiceTitle = document.getElementById('modalChoiceTitle');
  choiceTitle.textContent = inv.choiceMode === 'optional'
    ? 'Опционально на старте — можно взять ОБЕ карты сразу (на свой страх и риск!)'
    : 'Выбор на старте — выберите 1 карту из 2';

  const cardClass = inv.choiceMode === 'optional' ? 'possession-card optional' : 'possession-card choice';
  document.getElementById('modalChoiceItems').innerHTML = inv.choiceItems.map(item => `
    <div class="${cardClass}">
      <div class="possession-head">
        <span class="possession-name">${item.name}</span>
        <span class="possession-meta">${item.meta}</span>
      </div>
      <p class="possession-desc">${item.desc}</p>
    </div>
  `).join('');

  // Story & Mysticism Tab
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

  switchModalTab(activeModalTab);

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
  openDossier(INVESTIGATORS[nextIdx].id, activeModalTab);
}

function toggleActiveDossierMember() {
  if (!activeModalId) return;
  toggleInvestigator(activeModalId);
  openDossier(activeModalId, activeModalTab);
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
      <strong style="cursor:pointer" onclick="openDossier('${m.id}', 'sheet')" title="Открыть полную карточку">${m.name}</strong>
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
    'Старт отряда: Деловой центр — Магазин мелочей',
    `Наш отряд (${members.length}):`,
    ...members.map(m => `• ${m.name} (${m.profession}) — $${m.money}, ${m.roleLabels.join(' / ')}`),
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
