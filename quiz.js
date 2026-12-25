/* =====================================================================
   Активна Мама (UA) — 100% точний клон q.manualdagravida.com.br
   Редагуйте CONFIG нижче для підключення оплати, цін і пікселя Meta.
   ===================================================================== */
const OVERRIDE = window.QUIZ_CFG || {};
const CONFIG = {
  checkoutUrl: OVERRIDE.checkoutUrl || "#checkout", // Вставте посилання на оплату (Impultienda / WayForPay / Stripe / Mono)
  priceOld: OVERRIDE.priceOld || "1 590 грн",
  priceNew: OVERRIDE.priceNew || "399 грн",
  installments: OVERRIDE.installments || "одноразово або 6 платежів по 75 грн",
  bonusValue: OVERRIDE.bonusValue || "549 грн",
  giftValue: OVERRIDE.giftValue || "790 грн",
  showOldPrice: true,
  promoBanner1: "АКЦІЯ ДО РІЧНИЦІ · ПОСІБНИК ВАГІТНОЇ",
  promoBanner2: "ТІЛЬКИ СЬОГОДНІ · −70% ДЛЯ ВАГІТНИХ",
  countdownMs: 15 * 60 * 1000, // 15 хвилин
  metaPixelId: "", // Вставте ID пікселя Meta за потреби
  storageKey: "aktyvna-mama-ua-v1",
};

const MEDIA = OVERRIDE.mediaBase || "./assets/media/";

/* ---------- Повний копірайт українською ---------- */
const TEXT = {
  coverBadge: "Тазова фізіотерапія",
  coverTitle: "Правильна ==підготовка== до вашої вагітності",
  coverAlt: "Дар'я Коваленко, тазова фізіотерапевтка, сидить на фітболі поруч із іншою вагітною",
  coverLabel: "Щоб скласти ваш план, підкажіть:",
  coverBox:
    "Кожна вагітність має свої болі та обмеження. **Дайте відповідь на кілька запитань і отримайте свій план вправ: менше болю вже зараз і тіло, готове до пологів.**",
  coverFooter: "результат одразу",
  resultTitle: "Ваш результат готовий",
  relatosTitle: "Історії вагітних, які почали «Активну Маму»",
  relatosSubtitle:
    "Справжні майбутні мами, чия вагітність стала легшою завдяки курсу «Активна Мама»",
  continueBtn: "Продовжити",
  backLabel: "Назад",
  progressLabel: "Прогрес тесту",
  printsCaption: "Справжні скріншоти учасниць курсу «Активна Мама»",
};

/* ---------- 10 запитань (точний порядок оригіналу) ---------- */
const FIRST_Q = {
  etapa: "landing_pergunta_1",
  titulo: "На якому триместрі вагітності ви зараз?",
  opcoes: [
    { valor: "1_trimestre", rotulo: "1-й триместр", detalhe: "до 13 тижнів", imagem: `${MEDIA}trimestre-barriga-1.webp` },
    { valor: "2_trimestre", rotulo: "2-й триместр", detalhe: "14–27 тижнів", imagem: `${MEDIA}trimestre-barriga-2.webp` },
    { valor: "3_trimestre", rotulo: "3-й триместр", detalhe: "28 тижнів і більше", imagem: `${MEDIA}trimestre-barriga-3.webp` },
  ],
};

const QUESTIONS = {
  quiz_pergunta_2: {
    etapa: "quiz_pergunta_2",
    titulo: "Як виглядає ваша рутина вправ під час вагітності?",
    opcoes: [
      { valor: "nao_comecei", rotulo: "Ще не починала, але хочу почати", emoji: "🌱" },
      { valor: "ja_treino", rotulo: "Уже займаюся і хочу продовжувати безпечно", emoji: "💪" },
    ],
  },
  quiz_pergunta_3: {
    etapa: "quiz_pergunta_3",
    titulo: "Скільки вам років?",
    estilo: "idade",
    opcoes: [
      { valor: "18_24", rotulo: "18–24 роки", imagem: `${MEDIA}idade-18-24.webp` },
      { valor: "25_30", rotulo: "25–30 років", imagem: `${MEDIA}idade-25-30.webp` },
      { valor: "30_36", rotulo: "31–36 років", imagem: `${MEDIA}idade-31-36.webp` },
      { valor: "36_mais", rotulo: "Понад 36 років", imagem: `${MEDIA}idade-36-mais.webp` },
    ],
  },
  quiz_pergunta_4: {
    etapa: "quiz_pergunta_4",
    titulo: "Чи відчуваєте ви, що енергії стало менше під час вагітності?",
    opcoes: [
      { valor: "exausta", rotulo: "Так, почуваюся виснаженою і без сил", emoji: "🪫" },
      { valor: "mais_cansada", rotulo: "Втомлююся більше, ніж зазвичай", emoji: "😮‍💨" },
      { valor: "energia_ok", rotulo: "Енергія в нормі, як очікувалося", emoji: "🙂" },
    ],
  },
  quiz_pergunta_6: {
    etapa: "quiz_pergunta_6",
    titulo: "Який дискомфорт ви відчуваєте під час вагітності?",
    subtitulo: "Можна обрати кілька варіантів",
    multipla: true,
    estilo: "icone",
    opcoes: [
      { valor: "dor_costas_ciatico", rotulo: "Біль у спині або сідничному нерві", imagem: `${MEDIA}icone-dor-costas.webp` },
      { valor: "dor_pe_barriga", rotulo: "Біль внизу живота", imagem: `${MEDIA}icone-dor-pe-barriga.webp` },
      { valor: "dor_pelve_cocix", rotulo: "Біль в інтимній зоні, тазі або куприку", imagem: `${MEDIA}icone-dor-pelve.webp` },
      { valor: "inchaco", rotulo: "Набряки ніг або стоп", imagem: `${MEDIA}icone-inchaco.webp` },
      { valor: "sem_dores", rotulo: "Болю не відчуваю", emoji: "😊" },
    ],
  },
  quiz_pergunta_8: {
    etapa: "quiz_pergunta_8",
    titulo: "Яку зміну ви найбільше хочете прожити завдяки активній вагітності?",
    opcoes: [
      { valor: "forte_segura", rotulo: "Прийти до пологів сильною, впевненою і підготовленою", emoji: "💪" },
      { valor: "leveza_liberdade", rotulo: "Прожити вагітність із більшою легкістю, свободою і комфортом", emoji: "🌸" },
      { valor: "reduzir_dores", rotulo: "Зменшити біль, дискомфорт і почуватися краще щодня", emoji: "🙂" },
    ],
  },
  quiz_pergunta_9: {
    etapa: "quiz_pergunta_9",
    titulo: "Якби ви могли обрати тип пологів, який би це був?",
    opcoes: [
      { valor: "parto_normal", rotulo: "Мрію про природні пологи", emoji: "🤰" },
      { valor: "cesarea", rotulo: "Віддаю перевагу кесаревому розтину", emoji: "🏥" },
      { valor: "nao_decidi", rotulo: "Ще не вирішила, не маю переваг", emoji: "🤷‍♀️" },
    ],
  },
  quiz_pergunta_10: {
    etapa: "quiz_pergunta_10",
    titulo: "Чи важко вам нахилятися або вставати?",
    opcoes: [
      { valor: "precisa_apoio", rotulo: "Так, потрібна опора навіть щоб встати з дивана", emoji: "🛋️" },
      { valor: "meio_travada", rotulo: "Почуваюся скутою, але справляюся", emoji: "😅" },
      { valor: "com_cuidado", rotulo: "Рухаюся з певною обережністю", emoji: "🚶‍♀️" },
      { valor: "sem_dificuldade", rotulo: "Легко, труднощів не відчуваю", emoji: "🙂" },
    ],
  },
  quiz_pergunta_12: {
    etapa: "quiz_pergunta_12",
    titulo: "Чи робили ви колись вправи тазової фізіотерапії?",
    opcoes: [
      { valor: "sim", rotulo: "Так, уже робила", emoji: "✅" },
      { valor: "nao", rotulo: "Ні, ніколи не робила", emoji: "❌" },
    ],
  },
  quiz_pergunta_11: {
    etapa: "quiz_pergunta_11",
    titulo: "Чи контролюєте ви м'язи інтимної зони?",
    subtitulo: "Допомагає оцінити усвідомленість і контроль м'язів тазового дна",
    opcoes: [
      { valor: "quer_aprender", rotulo: "Ще не тренувала інтимну зону, хочу навчитися", emoji: "🌱" },
      { valor: "escapes_xixi", rotulo: "Буває підтікання сечі під час чхання або напруження", emoji: "💧" },
      { valor: "tem_controle", rotulo: "Контролюю таз і виконую спеціальні вправи", emoji: "✅" },
    ],
  },
};

/* ---------- Проміжні екрани з розгалуженням ---------- */
const mediaPrint = (file, alt, largura = 322) => ({ tipo: "print", src: `${MEDIA}${file}`, alt, largura });
const videoRotina = { tipo: "video", src: `${MEDIA}info-rotina-completa.mp4`, poster: `${MEDIA}poster-rotina.webp`, alt: "Дар'я проводить уроки, а учасниці займаються вдома" };
const videoFisio = { tipo: "video", src: `${MEDIA}info-fisioterapia-pelvica.mp4`, poster: `${MEDIA}poster-fisio.webp`, alt: "Дар'я показує вправи тазової фізіотерапії" };
const videoAtivas = { tipo: "video", src: `${MEDIA}info-gestantes-ativas.mp4`, poster: `${MEDIA}poster-gestantes-ativas.webp`, alt: "Вагітні учасниці виконують вправи вдома перед телевізором" };

const rotinaCard = () => ({
  titulo: "==Змініть== свою ==вагітність== завдяки ==повній програмі== вправ",
  texto: "Понад **140 практичних вправ**, розділених на **30 уроків по 20 хвилин**, з **ексклюзивним бонусом** для **полегшення найпоширеніших болів вагітності**.",
  midia: videoRotina,
  textoDepois: "Ця програма створена, щоб супроводжувати вас **на кожному етапі вагітності** за допомогою **простих, безпечних та ефективних** вправ — щоб ви почувалися **легкою, сильною та впевненою до самих пологів**.",
});

const INFO_SCREENS = {
  tela_nao_comecei: {
    titulo: "Є час прожити вагітність із меншим болем і безпечно підготуватися до пологів",
    intro: "Усього за кілька хвилин на день ви зможете:",
    itens: [
      "Полегшити типові болі вагітності",
      "Підготувати тіло до спокійніших пологів",
      "Відчувати більше сил щодня",
      "Краще спати й легше розслабляти тіло",
    ],
    rodape: "Ви заслуговуєте почуватися добре під час вагітності",
  },
  tela_ja_treino: {
    titulo: "Чудовий вибір! Тепер важливо впевнитися, що тіло готується безпечно",
    intro: "За підтримки тазової фізіотерапевтки й лише кількох хвилин на день ви зможете:",
    itens: [
      "Полегшити найпоширеніші болі вагітності",
      "Підготувати тіло до легших і впевненіших пологів",
      "Отримати більше енергії на кожен день",
      "Спати міцніше, навіть коли тіло змінюється",
    ],
    rodape: "Ви заслуговуєте почуватися добре під час вагітності",
  },
  tela_energia_exausta: {
    titulo: "Така втома дуже поширена під час вагітності — і її можна полегшити",
    texto: "Ваш організм виробляє більше крові й цілий день несе додаткову вагу. Легкі, правильні для вашого терміну вправи повертають бадьорість. Подивіться, що написала учасниця в чаті:",
    midia: mediaPrint("print-energia-exausta.webp", "Повідомлення учасниці в чаті: вже в перший день відчула більше енергії"),
  },
  tela_energia_cansada: {
    titulo: "Втомлюватися більше — нормально: ваше тіло зараз працює за двох",
    texto: "Серце б'ється швидше, об'єм крові зростає, а сон стає чутливішим. Трохи правильного руху щодня допомагає повернути сили. Ось що розповіла учасниця на 30-му тижні вже через тиждень занять:",
    midia: mediaPrint("print-energia-cansada.webp", "Повідомлення учасниці: на 30 тижні почала вправи і відчула більше сил"),
  },
  tela_energia_ok: {
    titulo: "Чудово! Саме зараз найкращий час підготувати тіло до пологів",
    texto: "Ті, хто займається під час вагітності, зазвичай зберігають кращу рухливість і швидше відновлюються після пологів. Подивіться, що розповіла учасниця в групі:",
    midia: mediaPrint("print-energia-ok.webp", "Повідомлення учасниці: найкраще відновлення після трьох кесаревих"),
  },
  tela_gestantes_ativas: {
    titulo: "Активні майбутні мами мають менше болю, менше ускладнень і швидше відновлюються",
    texto: "Регулярні вправи під час вагітності зменшують **біль** і підвищують шанси на **природні пологи та швидке відновлення**.",
    intro: "Коли рухи підібрані **тазовою фізіотерапевткою**, ви отримуєте ще більше:",
    itens: [
      "Менший ризик діастазу",
      "Профілактику підтікання сечі",
      "Сильніше й підготовлене до пологів тіло",
    ],
    midia: videoAtivas,
  },
  tela_rotina_forte: rotinaCard(),
  tela_rotina_leveza: rotinaCard(),
  tela_rotina_dores: rotinaCard(),
  tela_fisio_aprender: {
    titulo: "Вміння керувати м'язами тазового дна найбільше змінює пологи й відновлення",
    texto: "Це **прості вправи**, створені **тазовою фізіотерапевткою**, які вчать вчасно напружувати й розслабляти цю зону. Вони **зменшують біль, покращують сон** і **безпечно готують тіло до пологів**.",
    midia: videoFisio,
  },
  tela_fisio_xixi: {
    titulo: "Підтікання сечі трапляється під час вагітності — і є вправи, щоб це зупинити",
    texto: "Вага малюка тисне на сечовий міхур і **тазове дно** — м'язи, що утримують сечу. Зміцнення цих м'язів за методикою **тазової фізіотерапевтки** зменшує підтікання при чханні, кашлі чи навантаженні.",
    midia: videoFisio,
  },
  tela_fisio_controle: {
    titulo: "Прекрасно! З таким контролем можна піти далі й підготувати таз до пологів",
    texto: "Вправи **тазової фізіотерапії** також вчать розслабляти тазове дно і звільняти таз, що допомагає під час народження малюка, а ще **полегшують біль і покращують сон**.",
    midia: videoFisio,
  },
};

/* ---------- Екран завантаження ---------- */
const LOADING = {
  titulo: "Аналізуємо ваші відповіді та формуємо персональний план",
  subtitulo: "А поки подивіться на майбутніх мам, які вже пройшли мій шлях",
  caption: "Учасниці діляться у групі",
  trocaMs: 1150,
  duracaoMs: 4600,
  prints: [
    { src: `${MEDIA}print-carregando-mikael.webp`, alt: "Повідомлення учасниці: народився синочок Данилко" },
    { src: `${MEDIA}print-carregando-melissa.webp`, alt: "Повідомлення учасниці: 8 см відкриття, народилась Соломійка" },
    { src: `${MEDIA}print-carregando-italia.webp`, alt: "Сторіз майбутньої мами зі Львова, яка займається на планшеті" },
    { src: `${MEDIA}print-carregando-parto-a-jato.webp`, alt: "Повідомлення учасниці: швидкі й легкі пологи на 35+3 тижні" },
  ],
};

/* ---------- Результат і персональна дорожня карта ---------- */
const TRIMESTRE_TEXT = {
  "1_trimestre": "Ви на самому початку — і саме зараз можна вибудувати звичку підготовки, не чекаючи, поки з'явиться біль.",
  "2_trimestre": "Ви на етапі, коли тіло вже відчуває зміни ваги. Фізична підготовка зараз доведе вас у гарній формі до самого фінішу.",
  "3_trimestre": "Ви вже близько до пологів — зараз головне полегшити те, що болить, і підготувати промежину до найважливішого дня.",
};

const ROADMAP = {
  titulo: "ВАШ ШЛЯХ ДО ІДЕАЛУ",
  hoje: { quando: "СЬОГОДНІ", texto: "Ви нижче оптимального рівня підготовки до пологів" },
  semanas: { quando: "У ПЕРШІ ТИЖНІ" },
  parto: { quando: "ДО ПОЛОГІВ" },
  pecas1: {
    dor_costas: "Уроки для полегшення болю в спині",
    dor_pe_barriga: "Уроки для полегшення болю внизу живота",
    dor_pelve: "Уроки для полегшення болю в тазі",
    inchaco: "Вправи для зменшення набряків у ногах",
    varias_dores: "Уроки для полегшення типових болів вагітності",
    disposicao: "Короткі уроки для повернення енергії",
    forca_mobilidade: "Вправи на силу й рухливість для ніг, стегон і спини",
  },
  pecas2: {
    xixi: "вправи від підтікання сечі",
    aprender_assoalho: "вправи, щоб відчути й навчитися керувати тазовим дном",
    relaxar_assoalho: "вправи для розслаблення м'язів тазового дна",
  },
  pecas3: {
    parto_normal: "Вправи для підготовки таза і стегон до природних пологів",
    recuperacao_cesarea: "Вправи для зміцнення тіла й швидшого відновлення після кесаревого розтину",
    qualquer_parto: "Вправи на рухливість і силу, щоб підійти готовою до будь-яких пологів",
  },
};

/* ---------- Історії (екран Relatos) ---------- */
const RELATOS = {
  lombar: {
    titulo: "Відчула різницю вже з перших уроків",
    texto: "Дуже болів поперек. Почала вправи на 28-му тижні — і біль значно зменшився.",
    src: `${MEDIA}relato-lombar.webp`,
    largura: 270,
  },
  escoliose: {
    titulo: "Займалася вперше — і вже в захваті від уроків",
    texto: "У неї сколіоз і були сильні болі. Почала займатися на 20-му тижні, а на 25-му — вже без болю.",
    src: `${MEDIA}print-geral-escoliose.webp`,
    largura: 240,
  },
  pubalgia: {
    titulo: "Майже повне полегшення навіть із давнім болем",
    texto: "Зі сколіозом і симфізитом відчула, що стегна стали рухливішими, а біль минув майже на 100%, навіть уві сні.",
    src: `${MEDIA}relato-pubalgia.webp`,
    largura: 250,
  },
  cesarea: {
    titulo: "Нова впевненість перед пологами",
    texto: "Хотіла кесарів розтин, бо перша донька народилася так. Після уроків відчула впевненість спробувати природні пологи.",
    src: `${MEDIA}relato-cesarea-normal.webp`,
    largura: 250,
  },
};

/* ---------- Дані сторінки пропозиції (OfertaNova) ---------- */
const OFERTA = {
  appFeatures: [
    { src: `${MEDIA}oferta-cel-treino.webp`, alt: "Екран тренування дня в застосунку", titulo: "Вправи для кожного триместру", texto: "140 безпечних вправ у 30 уроках по 20 хвилин. Застосунок сам показує тренування дня." },
    { src: `${MEDIA}oferta-cel-dores.webp`, alt: "Екран швидкого полегшення в застосунку", titulo: "Вправи від болю", texto: "Уроки для попереку, сідничного нерва, стегон і таза. Просто торкніться зони, що болить." },
    { src: `${MEDIA}oferta-cel-perineo.webp`, alt: "Екран Захищена Промежина в застосунку", titulo: "Захищена Промежина", texto: "Зміцнення тазового дна, покроковий масаж промежини та візуальний гід поз для пологів." },
  ],
  appBonuses: [
    { src: `${MEDIA}oferta-cel-bebe.webp`, alt: "Екран Моя вагітність", titulo: "Ваш малюк тиждень за тижнем", texto: "Зріст, вага й усе, що змінюється у малюка щотижня." },
    { src: `${MEDIA}oferta-cel-agenda.webp`, alt: "Екран розкладу тренувань", titulo: "Розклад тренувань", texto: "Ваші дні занять позначені в календарі, щоб завжди знати план на сьогодні." },
    { src: `${MEDIA}oferta-cel-contracoes.webp`, alt: "Екран лічильника переймів", titulo: "Лічильник переймів", texto: "Фіксує інтервал і тривалість кожної перейми — працює навіть без інтернету." },
    { src: `${MEDIA}oferta-cel-meuparto.webp`, alt: "Екран Мої пологи", titulo: "Мої пологи", texto: "Список у пологовий, придане для малюка та важливі контакти великого дня." },
  ],
  prints: [
    { src: `${MEDIA}oferta-print-dores.webp`, alt: "Скріншот чату: учасниця зі сколіозом без болю на 25 тижні" },
    { src: `${MEDIA}oferta-print-parto-1.webp`, alt: "Скріншот чату: перші пологи без болю на 4 см відкриття" },
    { src: `${MEDIA}oferta-print-parto-2.webp`, alt: "Скріншот чату: природні пологи на 39 тижні" },
    { src: `${MEDIA}oferta-print-tv.webp`, alt: "Сторіз учасниці: заняття з Дар'єю на великому ТВ" },
  ],
  receives: [
    ["Група підтримки у Telegram", "для тепла, відповідей і спілкування"],
    ["Доступ на 12 місяців", "включно з усіма уроками та бонусами"],
  ],
  gains: [
    ["😌", "Відчувати менше болю та дискомфорту під час вагітності"],
    ["💪", "Зміцнити тіло, щоб легше нести вагу животика"],
    ["🌸", "Підготувати таз і промежину до пологів"],
    ["🌙", "Краще спати й мати більше енергії"],
    ["🚶‍♀️", "Відчувати безпеку та впевненість у кожному русі"],
    ["🤰", "Прийти до пологів спокійною та підготовленою"],
  ],
  giftItems: [
    "Зміцнення м'язів тазового дна",
    "Покроковий масаж промежини",
    "Візуальний гід поз для пологів",
  ],
  relatosImgs: Array.from({ length: 7 }, (_, i) => ({
    src: `${MEDIA}oferta-relato-${i + 1}.webp`,
    alt: `Реальний відгук учасниці ${i + 1}`,
  })),
  faq: [
    { pergunta: "З якого тижня можна починати?", resposta: "Можна починати від самого початку вагітності, якщо немає медичних протипоказань від вашого лікаря." },
    { pergunta: "Чи потрібно щось купувати для занять?", resposta: "Ні! Більшість вправ виконуються лише з вагою власного тіла. За бажанням ми підказуємо прості опційні матеріали." },
    { pergunta: "На скільки часу я отримую доступ?", resposta: "Ви отримуєте 12 місяців повного доступу до курсу, включно з усіма бонусами." },
    { pergunta: "Як я отримаю доступ до курсу?", resposta: "Одразу після оплати вам на електронну пошту прийде лист із логіном і паролем." },
    { pergunta: "Чи є підтримка або чат?", resposta: "Так! Вас запросять до закритої спільноти майбутніх мам у Telegram." },
  ],
};

/* ---------- Послідовність 19 кроків (ідентична оригіналу) ---------- */
const SLOTS = [
  { slot: "capa", tipo: "pergunta", etapa: "landing_pergunta_1" },
  { slot: "rotina", tipo: "pergunta", etapa: "quiz_pergunta_2" },
  { slot: "resposta_rotina", tipo: "resposta", etapa: null },
  { slot: "idade", tipo: "pergunta", etapa: "quiz_pergunta_3" },
  { slot: "energia", tipo: "pergunta", etapa: "quiz_pergunta_4" },
  { slot: "resposta_energia", tipo: "resposta", etapa: null },
  { slot: "desconfortos", tipo: "pergunta", etapa: "quiz_pergunta_6" },
  { slot: "resposta_dores", tipo: "resposta", etapa: null },
  { slot: "mudanca", tipo: "pergunta", etapa: "quiz_pergunta_8" },
  { slot: "resposta_rotina_completa", tipo: "resposta", etapa: null },
  { slot: "parto", tipo: "pergunta", etapa: "quiz_pergunta_9" },
  { slot: "abaixar", tipo: "pergunta", etapa: "quiz_pergunta_10" },
  { slot: "fisio", tipo: "pergunta", etapa: "quiz_pergunta_12" },
  { slot: "regiao_intima", tipo: "pergunta", etapa: "quiz_pergunta_11" },
  { slot: "resposta_fisio", tipo: "resposta", etapa: null },
  { slot: "carregando", tipo: "carregando", etapa: "tela_carregando" },
  { slot: "resultado", tipo: "resultado", etapa: "tela_resultado" },
  { slot: "relatos", tipo: "relatos", etapa: "tela_relatos" },
  { slot: "oferta", tipo: "oferta", etapa: "pagina_vendas" },
];

const LAST_INDEX = SLOTS.length - 1;
const QUESTION_SLOTS = SLOTS.filter((s) => s.tipo === "pergunta");
const TOTAL_Q = QUESTION_SLOTS.length;
const PAIN_VALUES = ["dor_costas_ciatico", "dor_pe_barriga", "dor_pelve_cocix", "inchaco"];
const NO_PAIN = "sem_dores";
const RELATO_ORDER = ["escoliose", "lombar", "pubalgia", "cesarea"];
const PAIN_MAP = {
  dor_costas_ciatico: "dor_costas",
  dor_pe_barriga: "dor_pe_barriga",
  dor_pelve_cocix: "dor_pelve",
  inchaco: "inchaco",
};

/* ---------- SVG іконки (1:1 з оригіналу) ---------- */
const SVG = {
  check: (cor = "#CF3A86", sz = 16, sw = 3.2) =>
    `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${cor}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>`,
  chevronR: (sz = 20, sw = 3) =>
    `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>`,
  chevronL: (sz = 20, sw = 3) =>
    `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg>`,
  arrowR: (sz = 20) =>
    `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg>`,
  heart: () =>
    `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#CF3A86" d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2.3 4.5 6 4.5c2.2 0 3.6 1.2 4.4 2.5h3.2c.8-1.3 2.2-2.5 4.4-2.5 3.7 0 5.6 3.9 4 7.2C19.5 16.4 12 21 12 21z"></path></svg>`,
  star: (cls) =>
    `<svg class="n-estrela ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.9 6.2 5.8 11.1 12 12-6.2.9-11.1 5.8-12 12-.9-6.2-5.8-11.1-12-12C6.2 11.1 11.1 6.2 12 0z"></path></svg>`,
  stars3: () => `${SVG.star("n-e1")}${SVG.star("n-e2")}${SVG.star("n-e3")}`,
  clock: () =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#CF3A86" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>`,
  gift: () =>
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="9" width="17" height="11.5" rx="1.5"></rect><path d="M2.5 9h19v-2.5h-19z"></path><path d="M12 6.5v14"></path><path d="M12 6.5c-1.5-3-5-3.5-5-1.2 0 1.6 2.5 1.2 5 1.2z"></path><path d="M12 6.5c1.5-3 5-3.5 5-1.2 0 1.6-2.5 1.2-5 1.2z"></path></svg>`,
  timer: () =>
    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8E2460" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"></circle><path d="M12 9v4l2.5 2.5"></path><path d="M9.5 2.5h5"></path></svg>`,
  warnTri: () =>
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#92400E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l9 16H3z"></path><path d="M12 10v4"></path><circle cx="12" cy="17" r="0.7" fill="#92400E"></circle></svg>`,
  alertCirc: () =>
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B42318" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5.5"></path><circle cx="12" cy="16.4" r="0.7" fill="#B42318"></circle></svg>`,
  bolt: () =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#CF3A86" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 3L5 14h6l-1 7 8-11h-6z"></path></svg>`,
  phone: () =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#CF3A86" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2.5"></rect><path d="M11 17.5h2"></path></svg>`,
  shield: () =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#CF3A86" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"></path><path d="M9 12l2 2 4-4"></path></svg>`,
  chevDown: () =>
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#CF3A86" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>`,
};

/* ---------- Утиліти ---------- */
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function rich(text) {
  return text
    .split(/(\*\*[^*]+\*\*|==[^=]+==)/)
    .map((p) => {
      if (p.startsWith("**") && p.endsWith("**") && p.length > 4) {
        return `<strong>${esc(p.slice(2, -2))}</strong>`;
      }
      if (p.startsWith("==") && p.endsWith("==") && p.length > 4) {
        return `<span class="n-rosa">${esc(p.slice(2, -2))}</span>`;
      }
      return esc(p);
    })
    .join("");
}

const getStr = (a, k) => (typeof a[k] === "string" ? a[k] : "");
const getArr = (a, k) => (Array.isArray(a[k]) ? a[k].filter((x) => typeof x === "string") : typeof a[k] === "string" && a[k] ? [a[k]] : []);
const getPains = (a) => {
  const arr = getArr(a, "quiz_pergunta_6");
  if (arr.includes(NO_PAIN)) return [];
  return arr.filter((x) => PAIN_VALUES.includes(x)).filter((x, i, s) => s.indexOf(x) === i);
};
const sortPains = (arr) => PAIN_VALUES.filter((p) => arr.includes(p));
const optionLabel = (etapa, val) => {
  const q = etapa === FIRST_Q.etapa ? FIRST_Q : QUESTIONS[etapa];
  return q?.opcoes.find((o) => o.valor === val)?.rotulo ?? val;
};

function getProgress(idx) {
  let c = 0;
  for (let i = 0; i <= idx && i < SLOTS.length; i++) {
    if (SLOTS[i].tipo === "pergunta") c++;
  }
  return Math.min(100, (c / TOTAL_Q) * 100);
}

function getQNumber(etapa) {
  const i = QUESTION_SLOTS.findIndex((s) => s.etapa === etapa);
  return i >= 0 ? i + 1 : null;
}

function getInfoScreenKey(slot, ans) {
  switch (slot) {
    case "resposta_rotina":
      return getStr(ans, "quiz_pergunta_2") === "ja_treino" ? "tela_ja_treino" : "tela_nao_comecei";
    case "resposta_energia": {
      const e = getStr(ans, "quiz_pergunta_4");
      return e === "exausta" ? "tela_energia_exausta" : e === "mais_cansada" ? "tela_energia_cansada" : "tela_energia_ok";
    }
    case "resposta_dores":
      return "tela_gestantes_ativas";
    case "resposta_rotina_completa": {
      const m = getStr(ans, "quiz_pergunta_8");
      return m === "leveza_liberdade" ? "tela_rotina_leveza" : m === "reduzir_dores" ? "tela_rotina_dores" : "tela_rotina_forte";
    }
    case "resposta_fisio": {
      const f = getStr(ans, "quiz_pergunta_11");
      return f === "escapes_xixi" ? "tela_fisio_xixi" : f === "tem_controle" ? "tela_fisio_controle" : "tela_fisio_aprender";
    }
    default:
      return SLOTS.find((s) => s.slot === slot)?.etapa ?? "pagina_vendas";
  }
}

function getRoadmap(ans) {
  const pains = getPains(ans);
  const en = getStr(ans, "quiz_pergunta_4");
  const k1 = pains.length === 1 ? PAIN_MAP[pains[0]] : pains.length > 1 ? "varias_dores" : en === "exausta" || en === "mais_cansada" ? "disposicao" : "forca_mobilidade";
  const ri = getStr(ans, "quiz_pergunta_11");
  const k2 = ri === "escapes_xixi" ? "xixi" : ri === "tem_controle" ? "relaxar_assoalho" : "aprender_assoalho";
  const pa = getStr(ans, "quiz_pergunta_9");
  const k3 = pa === "parto_normal" ? "parto_normal" : pa === "cesarea" ? "recuperacao_cesarea" : "qualquer_parto";
  return [
    { quando: ROADMAP.hoje.quando, texto: ROADMAP.hoje.texto },
    { quando: ROADMAP.semanas.quando, texto: `${ROADMAP.pecas1[k1]} та ${ROADMAP.pecas2[k2]}` },
    { quando: ROADMAP.parto.quando, texto: ROADMAP.pecas3[k3] },
  ];
}

function getRelatoOrder(ans) {
  const firstPain = sortPains(getPains(ans))[0];
  const list = [firstPain === "dor_costas_ciatico" ? "lombar" : firstPain === "dor_pelve_cocix" ? "pubalgia" : "escoliose"];
  if (getStr(ans, "quiz_pergunta_9") === "nao_decidi" && !list.includes("cesarea")) list.push("cesarea");
  for (const r of RELATO_ORDER) {
    if (!list.includes(r)) list.push(r);
  }
  return list;
}

const canGoBack = (idx) => idx > 0 && idx < SLOTS.findIndex((s) => s.slot === "carregando");

/* ---------- Стан ---------- */
const state = {
  indice: 0,
  respostas: {},
  multiDraft: [],
  ofertaEm: null,
  faqOpen: 0,
  timers: [],
  cleanups: [],
};

function clearTimers() {
  state.timers.forEach((t) => {
    clearTimeout(t);
    clearInterval(t);
  });
  state.timers = [];
  state.cleanups.forEach((fn) => fn());
  state.cleanups = [];
}

function saveState() {
  try {
    localStorage.setItem(
      CONFIG.storageKey,
      JSON.stringify({
        indice: state.indice,
        slot: SLOTS[state.indice]?.slot,
        respostas: state.respostas,
        ofertaEm: state.ofertaEm,
      })
    );
  } catch {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && saved.slot === "oferta" && saved.ofertaEm && Date.now() - saved.ofertaEm < 43200000) {
      state.indice = LAST_INDEX;
      state.respostas = saved.respostas || {};
      state.ofertaEm = saved.ofertaEm;
    }
  } catch {}
}

/* ---------- Підкомпоненти ---------- */
function renderProgress(pct) {
  return `<div class="n-barra" role="progressbar" aria-label="${esc(TEXT.progressLabel)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><i style="width:${pct}%"></i></div>`;
}

function renderSelinho(idx) {
  if (!(idx > 0 && SLOTS[idx - 1]?.tipo === "pergunta" && SLOTS[idx]?.tipo === "resposta")) return "";
  const etapa = SLOTS[idx - 1].etapa;
  const val = state.respostas[etapa];
  let labels = [];
  if (Array.isArray(val)) {
    const ordered = etapa === "quiz_pergunta_6" ? [...sortPains(val), ...(val.includes(NO_PAIN) ? [NO_PAIN] : [])] : val;
    labels = ordered.map((v) => optionLabel(etapa, v));
  } else if (typeof val === "string") {
    labels = [optionLabel(etapa, val)];
  }
  if (!labels.length) return "";
  return `<div class="n-selinho${labels.length > 1 ? " n-varias" : ""}">${labels.map((l) => `<span>${SVG.check("#CF3A86", 13, 3.4)}${esc(l)}</span>`).join("")}</div>`;
}

function renderContinue(escuro = false, disabled = false) {
  return `<button type="button" id="btn-continuar" ${disabled ? "disabled" : ""} class="n-continuar${escuro ? " n-escuro" : ""}">${esc(TEXT.continueBtn)}${SVG.chevronR()}</button>`;
}

function renderChart() {
  const font = "'Montserrat Variable', Montserrat, sans-serif";
  return `
  <svg class="n-grafico" viewBox="0 0 326 196" width="100%" role="img" aria-label="Графік: ви нижче оптимального рівня підготовки, який починається від 75%">
    <defs>
      <pattern id="n-pontinhos" width="12" height="12" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="#E7D3DD"></circle>
      </pattern>
      <linearGradient id="n-linha" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#E0393E"></stop>
        <stop offset="0.32" stop-color="#F28C28"></stop>
        <stop offset="0.52" stop-color="#F2C230"></stop>
        <stop offset="0.76" stop-color="#8CC63F"></stop>
        <stop offset="1" stop-color="#12B5A6"></stop>
      </linearGradient>
      <linearGradient id="n-area" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#F6B7B4" stop-opacity="0.35"></stop>
        <stop offset="0.5" stop-color="#F8E3A0" stop-opacity="0.35"></stop>
        <stop offset="1" stop-color="#A8E6DC" stop-opacity="0.45"></stop>
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="326" height="182" fill="url(#n-pontinhos)"></rect>
    <path d="M8,178 C60,176 95,164 125,140 C155,116 170,78 200,54 C230,32 270,22 318,16 L318,182 L8,182 Z" fill="url(#n-area)"></path>
    <path d="M8,178 C60,176 95,164 125,140 C155,116 170,78 200,54 C230,32 270,22 318,16" fill="none" stroke="url(#n-linha)" stroke-width="5" stroke-linecap="round"></path>
    <circle cx="125" cy="140" r="7" fill="#FFFFFF" stroke="#4E1239" stroke-width="3"></circle>
    <rect x="88" y="104" width="74" height="24" rx="12" fill="#4E1239"></rect>
    <text x="125" y="121" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="800" fill="#FFFFFF">ВИ</text>
    <circle cx="246" cy="30" r="6.5" fill="#CF3A86" stroke="#FFFFFF" stroke-width="2.5"></circle>
    <rect x="192" y="42" width="82" height="24" rx="12" fill="#CF3A86"></rect>
    <text x="233" y="59" text-anchor="middle" font-family="${font}" font-size="12" font-weight="800" fill="#FFFFFF">ІДЕАЛ</text>
  </svg>
  <div class="n-grafico-legenda" aria-hidden="true">
    <span>0%</span><span>Потрібно почати</span><span>&gt; 75%</span><span>100%</span>
  </div>`;
}

function renderMetric(rotulo, antes, depois, bA, bD) {
  const blocks = (n, cls) =>
    `<div class="o-blocos ${cls}">${Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? "o-cheio" : ""}"></i>`).join("")}</div>`;
  return `
  <div class="o-metrica">
    <strong>${esc(rotulo)}</strong>
    <div class="o-metrica-grade">
      <span>До</span>${blocks(bA, "o-ruim")}<strong class="o-txt-ruim">${esc(antes)}</strong>
      <span>Після</span>${blocks(bD, "o-bom")}<strong class="o-txt-bom">${esc(depois)}</strong>
    </div>
  </div>`;
}

function renderGuarantees(comCriadora = false) {
  return `
  <div class="o-garantias">
    <span>${SVG.bolt()}<span>Миттєвий доступ після оплати</span></span>
    <span>${SVG.phone()}<span>12 місяців повного доступу</span></span>
    <span>${SVG.shield()}<span>Безумовна гарантія 7 днів</span></span>
    ${comCriadora ? `<span>${SVG.shield()}<span>Створено тазовою фізіотерапевткою для кожного триместру</span></span>` : ""}
  </div>`;
}

function renderCountdown() {
  return `
  <div class="o-contador" aria-hidden="true">
    <span class="o-contador-rotulo">${SVG.timer()}Акція закінчується через</span>
    <div class="o-contador-caixas">
      <span class="o-contador-caixa"><b data-cd-min>15</b><small>хв</small></span>
      <span class="o-contador-dois">:</span>
      <span class="o-contador-caixa"><b data-cd-sec>00</b><small>сек</small></span>
    </div>
  </div>`;
}

function renderPriceCard(btnId, faixa, nome, chamada, comCriadora = false) {
  return `
  <div class="o-preco-fora">
    ${SVG.star("o-ep1")}${SVG.star("o-ep2")}
    <div class="o-preco">
      <div class="o-faixa">${esc(faixa)}</div>
      <div class="o-preco-corpo">
        <strong>${esc(nome)}</strong>
        <span class="o-de">${CONFIG.showOldPrice ? `Замість <s>${esc(CONFIG.priceOld)}</s> всього` : "Усього за"}</span>
        <span class="o-valor">${esc(CONFIG.priceNew)}</span>
        <span class="o-parcelas">${esc(CONFIG.installments)}</span>
        ${renderCountdown()}
        <a href="${esc(CONFIG.checkoutUrl)}" data-botao="${esc(btnId)}" class="o-comprar">
          <span>${esc(chamada)}</span>${SVG.arrowR()}
        </a>
        ${renderGuarantees(comCriadora)}
      </div>
    </div>
  </div>`;
}

/* ---------- Рендер екранів ---------- */
function renderScreen() {
  clearTimers();
  const root = document.getElementById("app");
  const idx = state.indice;
  const slot = SLOTS[idx] || SLOTS[LAST_INDEX];
  const progress = getProgress(idx);

  // Оголошення для скрінрідера
  const live = document.getElementById("screen-live");
  if (live) {
    live.textContent = slot.tipo === "pergunta" && slot.etapa ? `Запитання ${getQNumber(slot.etapa)} з ${TOTAL_Q}` : "";
  }

  if (slot.slot === "capa") {
    const sel = getStr(state.respostas, FIRST_Q.etapa);
    root.innerHTML = `
    <main class="n-tela">
      <div class="n-coluna n-capa">
        ${renderProgress(progress)}
        <div class="n-capa-corpo" data-modelo="b">
          <div class="n-capa-banner n-capa-banner-img">
            <img src="${MEDIA}capa-banner-completo.webp" alt="${esc(TEXT.coverBadge)} — ${esc(TEXT.coverAlt)}" width="1236" height="642" loading="eager" fetchpriority="high" />
          </div>
          <div class="n-capa-baixo">
            <span class="n-etiqueta">${esc(TEXT.coverLabel)}</span>
            <h1 class="n-pergunta">${esc(FIRST_Q.titulo)}</h1>
            <div class="n-opcoes">
              ${FIRST_Q.opcoes
                .map((o) => {
                  const chosen = o.valor === sel;
                  return `<button type="button" class="n-opcao n-trimestre${chosen ? " n-escolhido" : ""}" data-val="${esc(o.valor)}">
                    <span class="n-emoji"><img src="${o.imagem}" alt="" width="46" height="46" /></span>
                    <span class="n-rotulo"><b>${esc(o.rotulo)}</b><small>${esc(o.detalhe)}</small></span>
                    <span class="n-anel" aria-hidden="true">${chosen ? SVG.check("#CF3A86", 14, 3.6) : ""}</span>
                  </button>`;
                })
                .join("")}
            </div>
            <p class="n-capa-caixa">${rich(TEXT.coverBox)}</p>
            <p class="n-capa-rodape">${SVG.clock()}<span>${TOTAL_Q} запитань · <strong>${esc(TEXT.coverFooter)}</strong></span></p>
          </div>
        </div>
      </div>
    </main>`;
    root.querySelectorAll("[data-val]").forEach((btn) =>
      btn.addEventListener("click", () => answerAndNext(FIRST_Q.etapa, btn.dataset.val))
    );
    return;
  }

  if (slot.tipo === "oferta") {
    if (!state.ofertaEm) {
      state.ofertaEm = Date.now();
      saveState();
    }
    renderOferta(root);
    return;
  }

  let bodyHtml = "";
  if (slot.tipo === "pergunta" && slot.etapa) {
    const q = QUESTIONS[slot.etapa];
    if (q.multipla) {
      const prev = getArr(state.respostas, slot.etapa);
      state.multiDraft = [...prev];
      bodyHtml = `
        <h1 class="n-pergunta">${esc(q.titulo)}</h1>
        ${q.subtitulo ? `<p class="n-apoio">${esc(q.subtitulo)}</p>` : ""}
        <div class="n-opcoes n-juntas">
          ${q.opcoes
            .map((o) => {
              const marked = state.multiDraft.includes(o.valor);
              return `<button type="button" class="n-opcao n-marcar${marked ? " n-marcada" : ""}" aria-pressed="${marked}" data-multi="${esc(o.valor)}">
                ${o.imagem ? `<img src="${o.imagem}" alt="" width="42" height="42" />` : `<span class="n-emoji" aria-hidden="true">${o.emoji}</span>`}
                <span class="n-rotulo">${esc(o.rotulo)}</span>
                <span class="n-quadradinho" aria-hidden="true">${marked ? SVG.check("#FFFFFF", 16, 3.4) : ""}</span>
              </button>`;
            })
            .join("")}
        </div>
        ${renderContinue(true, !state.multiDraft.length)}`;
    } else {
      const sel = getStr(state.respostas, slot.etapa);
      bodyHtml = `
        <h1 class="n-pergunta">${esc(q.titulo)}</h1>
        ${q.subtitulo ? `<p class="n-apoio">${esc(q.subtitulo)}</p>` : ""}
        <div class="n-opcoes">
          ${q.opcoes
            .map((o) => {
              const chosen = o.valor === sel;
              return `<button type="button" class="n-opcao${q.estilo === "idade" ? " n-idade" : ""}${chosen ? " n-escolhido" : ""}" data-val="${esc(o.valor)}">
                ${o.imagem ? `<img src="${o.imagem}" alt="" width="46" height="58" />` : `<span class="n-emoji" aria-hidden="true">${o.emoji}</span>`}
                <span class="n-rotulo">${esc(o.rotulo)}</span>
                <span class="n-anel" aria-hidden="true">${chosen ? SVG.check("#CF3A86", 14, 3.6) : ""}</span>
              </button>`;
            })
            .join("")}
        </div>`;
    }
  } else if (slot.tipo === "resposta") {
    const key = getInfoScreenKey(slot.slot, state.respostas);
    const scr = INFO_SCREENS[key];
    const smaller = scr?.midia?.tipo === "print" ? " n-menor" : "";
    const midiaHtml = scr?.midia
      ? scr.midia.tipo === "video"
        ? `<div class="n-moldura n-larga"><video id="info-video" src="${scr.midia.src}" poster="${scr.midia.poster}" autoplay muted loop playsinline preload="auto" aria-label="${esc(scr.midia.alt)}"></video><button type="button" class="n-som-btn" id="btn-som" aria-label="Увімкнути звук">🔊 Увімкнути звук</button></div>`
        : scr.midia.tipo === "img_larga"
        ? `<div class="n-moldura n-larga"><img src="${scr.midia.src}" alt="${esc(scr.midia.alt)}" loading="eager" decoding="async" style="width:100%;height:auto;display:block;border-radius:12px;" /></div>`
        : `<div class="n-moldura" style="width:${scr.midia.largura + 14}px"><img src="${scr.midia.src}" alt="${esc(scr.midia.alt)}" loading="eager" decoding="async" /></div>`
      : "";
    bodyHtml = scr
      ? `
        <h1 class="n-titulo${smaller}">${rich(scr.titulo)}</h1>
        ${scr.texto ? `<p class="n-texto${smaller}">${rich(scr.texto)}</p>` : ""}
        ${scr.intro ? `<div class="n-lista"><p>${rich(scr.intro)}</p><div>${(scr.itens || []).map((it) => `<span>${SVG.check("#CF3A86", 18)}<span>${esc(it)}</span></span>`).join("")}</div></div>` : ""}
        ${midiaHtml}
        ${scr.textoDepois ? `<p class="n-texto">${rich(scr.textoDepois)}</p>` : ""}
        ${scr.rodape ? `<p class="n-coracao">${SVG.heart()}${esc(scr.rodape)}</p>` : ""}
        ${renderContinue()}`
      : renderContinue();
  } else if (slot.tipo === "carregando") {
    bodyHtml = `
      <div class="n-carregando">
        <h1 class="n-titulo">${esc(LOADING.titulo)}</h1>
        <div class="n-carregando-barra"><i style="animation-duration:${LOADING.duracaoMs}ms"></i></div>
        <p class="n-texto">${esc(LOADING.subtitulo)}</p>
        <div class="n-moldura">
          <div class="n-troca">
            ${LOADING.prints.map((p, i) => `<img src="${p.src}" alt="${i === 0 ? esc(p.alt) : ""}" class="${i === 0 ? "n-agora" : ""}" data-slide="${i}" />`).join("")}
          </div>
        </div>
        <div class="n-pontos">
          ${LOADING.prints.map((_, i) => `<i class="${i === 0 ? "n-agora" : ""}" data-dot="${i}"></i>`).join("")}
          <span>${esc(LOADING.caption)}</span>
        </div>
      </div>`;
  } else if (slot.tipo === "resultado") {
    const tri = TRIMESTRE_TEXT[getStr(state.respostas, "landing_pergunta_1")] || "";
    const steps = getRoadmap(state.respostas);
    bodyHtml = `
      <h1 class="n-pergunta">${esc(TEXT.resultTitle)}</h1>
      <div class="n-aviso n-amarelo">${SVG.warnTri()}<span><strong>Увага:</strong> оптимальний рівень <strong>підготовки тіла</strong> до пологів починається від 75%</span></div>
      ${renderChart()}
      <div class="n-aviso n-vermelho">${SVG.alertCirc()}<span><strong>Недостатня підготовка до пологів:</strong> може посилювати напруження та скутість тіла, спричиняючи більше болю й труднощів під час пологів.</span></div>
      ${tri ? `<p class="n-frase-trimestre">${esc(tri)}</p>` : ""}
      <div class="n-caminho">
        <span class="n-rotulinho">${esc(ROADMAP.titulo)}</span>
        <ol>${steps.map((s, i) => `<li class="n-passo-${i + 1}"><i aria-hidden="true"></i><div><b>${esc(s.quando)}</b><p>${esc(s.texto)}</p></div></li>`).join("")}</ol>
      </div>
      ${renderContinue()}`;
  } else if (slot.tipo === "relatos") {
    const order = getRelatoOrder(state.respostas);
    bodyHtml = `
      <h1 class="n-pergunta">${esc(TEXT.relatosTitle)}</h1>
      <p class="n-apoio">${esc(TEXT.relatosSubtitle)}</p>
      ${order
        .map((k) => {
          const r = RELATOS[k];
          return `<div class="n-relato">
            <h2>${esc(r.titulo)}</h2>
            <p>${esc(r.texto)}</p>
            <div class="n-moldura" style="width:${r.largura + 14}px"><img src="${r.src}" alt="Скріншот повідомлення учасниці в чаті" loading="lazy" /></div>
          </div>`;
        })
        .join("")}
      ${renderContinue()}`;
  }

  const isLong = slot.tipo === "resultado" || slot.tipo === "relatos";
  const showBack = canGoBack(idx);
  root.innerHTML = `
  <main class="n-tela">
    <div class="n-coluna">
      ${renderProgress(progress)}
      ${showBack ? `<button type="button" class="n-voltar" id="btn-voltar" aria-label="${esc(TEXT.backLabel)}"><span>${SVG.chevronL(20)}</span></button>` : ""}
      <div class="n-palco${isLong ? " n-longo" : ""}${showBack ? " n-com-voltar" : ""}">
        <div class="n-caixa n-entra">
          ${SVG.stars3()}
          <div class="n-conteudo">
            ${renderSelinho(idx)}
            ${bodyHtml}
          </div>
        </div>
      </div>
    </div>
  </main>`;

  // Події
  root.querySelector("#btn-voltar")?.addEventListener("click", goBack);
  const infoVid = root.querySelector("#info-video");
  const somBtn = root.querySelector("#btn-som");
  if (infoVid && somBtn) {
    somBtn.addEventListener("click", () => {
      if (infoVid.muted) {
        infoVid.muted = false;
        infoVid.currentTime = 0;
        infoVid.play().catch(() => {});
        somBtn.textContent = "🔇 Вимкнути";
        somBtn.classList.add("n-ativo");
        somBtn.setAttribute("aria-label", "Вимкнути звук");
      } else {
        infoVid.muted = true;
        somBtn.textContent = "🔊 Увімкнути звук";
        somBtn.classList.remove("n-ativo");
        somBtn.setAttribute("aria-label", "Увімкнути звук");
      }
    });
  }
  root.querySelectorAll("[data-val]").forEach((btn) =>
    btn.addEventListener("click", () => answerAndNext(slot.etapa, btn.dataset.val))
  );
  root.querySelectorAll("[data-multi]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const val = btn.dataset.multi;
      if (val === NO_PAIN) {
        state.multiDraft = state.multiDraft.includes(NO_PAIN) ? [] : [NO_PAIN];
      } else {
        const clean = state.multiDraft.filter((x) => x !== NO_PAIN);
        state.multiDraft = clean.includes(val) ? clean.filter((x) => x !== val) : [...clean, val];
      }
      root.querySelectorAll("[data-multi]").forEach((b) => {
        const m = state.multiDraft.includes(b.dataset.multi);
        b.classList.toggle("n-marcada", m);
        b.setAttribute("aria-pressed", String(m));
        const box = b.querySelector(".n-quadradinho");
        if (box) box.innerHTML = m ? SVG.check("#FFFFFF", 16, 3.4) : "";
      });
      const cont = root.querySelector("#btn-continuar");
      if (cont) cont.disabled = !state.multiDraft.length;
    })
  );
  root.querySelector("#btn-continuar")?.addEventListener("click", () => {
    if (slot.tipo === "pergunta" && slot.etapa && QUESTIONS[slot.etapa]?.multipla) {
      if (!state.multiDraft.length) return;
      answerAndNext(slot.etapa, [...state.multiDraft]);
    } else {
      goNext();
    }
  });

  if (slot.tipo === "carregando") {
    let cur = 0;
    const iv = setInterval(() => {
      cur = (cur + 1) % LOADING.prints.length;
      root.querySelectorAll("[data-slide]").forEach((el, i) => el.classList.toggle("n-agora", i === cur));
      root.querySelectorAll("[data-dot]").forEach((el, i) => el.classList.toggle("n-agora", i === cur));
    }, LOADING.trocaMs);
    const to = setTimeout(goNext, LOADING.duracaoMs);
    state.timers.push(iv, to);
  }
}

function renderOferta(root) {
  root.innerHTML = `
  <main class="n-tela">
    <div class="n-coluna o-pagina">
      <div class="o-topo">
        ${SVG.stars3()}
        <div class="o-cabeca">
          <span class="o-pilula">ВАШ ПЕРСОНАЛЬНИЙ ПЛАН</span>
          <h1>Ваш план <span class="o-rosa o-sem-quebra">Активна Мама!</span> готовий</h1>
          <p>У вас уже є все необхідне для старту. Залишилося зробити лише перший крок.</p>
        </div>
        <div class="o-dupla">
          <div class="o-foto-rotulo o-antes">
            <img src="${MEDIA}oferta-antes.webp" alt="Вагітна до програми, із болем" />
            <span>До «Активної Мами»!</span>
          </div>
          <div class="o-foto-rotulo o-depois">
            <img src="${MEDIA}oferta-depois.webp" alt="Та сама вагітна після програми, усміхнена" />
            <span>Після «Активної Мами»!</span>
          </div>
        </div>
        <div class="o-metricas">
          ${renderMetric("Готовність до пологів", "30%", "92%", 2, 5)}
          ${renderMetric("Біль у тілі", "78%", "20%", 4, 1)}
          ${renderMetric("Самопочуття і сили", "18%", "88%", 1, 5)}
        </div>
      </div>

      <section class="o-app">
        ${SVG.star("o-ea1")}${SVG.star("o-ea2")}
        <h2>Увесь доступ <span class="o-rosa">в одному застосунку</span></h2>
        <p class="o-app-sub">Тренування для кожного триместру, уроки від болю та «Захищена Промежина» в одному місці. На телефоні, комп'ютері чи екрані телевізора.</p>
        <div class="o-palco">
          <img src="${MEDIA}oferta-app.webp" alt="Застосунок Активна Мама на 3 телефонах, ноутбуці та телевізорі" loading="lazy" decoding="async" />
          <span class="o-etiqueta o-etiqueta-1" aria-hidden="true">Зняття болю</span>
          <span class="o-etiqueta o-etiqueta-2" aria-hidden="true">Тренування дня</span>
          <span class="o-etiqueta o-etiqueta-3" aria-hidden="true">Захищена Промежина</span>
        </div>
      </section>

      ${renderPriceCard("preco_1", CONFIG.promoBanner1, "Разова оплата: Активна Мама!", "ОТРИМАТИ ДОСТУП ЗІ ЗНИЖКОЮ", true)}
      <div id="o-marco" class="o-marco" aria-hidden="true"></div>

      <figure class="o-prints">
        <div class="o-prints-trilho" id="prints-rail" role="region" aria-label="Скріншоти учасниць" tabindex="0">
          ${OFERTA.prints.map((p) => `<div class="o-print"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy" decoding="async" /></div>`).join("")}
        </div>
        <div class="o-prints-pontos" role="group" aria-label="Обрати скріншот">
          ${OFERTA.prints.map((_, i) => `<button type="button" class="${i === 0 ? "o-agora" : ""}" data-print-dot="${i}" aria-label="Скріншот ${i + 1} з ${OFERTA.prints.length}"></button>`).join("")}
        </div>
        <figcaption>${esc(TEXT.printsCaption)}</figcaption>
      </figure>

      <div class="o-secao">
        <h2>Що ви отримаєте</h2>
        <p>Усе продумано для кожного етапу вашої вагітності</p>
      </div>

      <div class="o-app-itens">
        ${OFERTA.appFeatures
          .map(
            (f, i) => `<article class="o-item${i === 1 ? " o-item-inv" : ""}">
              <img src="${f.src}" alt="${esc(f.alt)}" loading="lazy" decoding="async" class="o-cel" />
              <div><h3>${esc(f.titulo)}</h3><p>${esc(f.texto)}</p></div>
            </article>`
          )
          .join("")}
        <p class="o-bonus-app"><span>БОНУСИ ЗАСТОСУНКУ</span></p>
        <div class="o-grade">
          ${OFERTA.appBonuses
            .map(
              (b) => `<article class="o-mini">
                <img src="${b.src}" alt="${esc(b.alt)}" loading="lazy" decoding="async" class="o-cel" />
                <h3>${esc(b.titulo)}</h3><p>${esc(b.texto)}</p>
              </article>`
            )
            .join("")}
        </div>
      </div>

      <div class="o-recebe">
        ${OFERTA.receives
          .map(
            ([a, b]) => `<div><span class="o-check">${SVG.check("#FFFFFF", 14, 3.4)}</span><p><strong>${esc(a)}</strong><span>${esc(b)}</span></p></div>`
          )
          .join("")}
      </div>

      <div class="o-cartao o-garantia">
        <div class="o-garantia-foto">
          <img src="${MEDIA}oferta-garantia-tv.webp" alt="Вагітна займається за уроком на ТВ у вітальні" loading="lazy" decoding="async" />
          <span class="o-selo-garantia" aria-hidden="true"><b>7</b><span>днів<br/>гарантії</span></span>
        </div>
        <h2 class="o-h2">Спробуйте спочатку — вирішуйте потім</h2>
        <p><strong>Гарантія 7 днів:</strong> протестуйте програму без жодного ризику. Якщо вона вам не підійде — ми повернемо 100% оплати.</p>
      </div>

      <div class="o-secao"><h2>Із програмою «Активна Мама» ви зможете:</h2></div>
      <div class="o-ganhos">
        ${OFERTA.gains.map(([e, t]) => `<div><span aria-hidden="true">${e}</span><strong>${esc(t)}</strong></div>`).join("")}
      </div>

      <div class="o-cartao o-bonus">
        <div class="o-secao" style="margin-top:0">
          <h2>Бонус: Полегшення болю під час вагітності</h2>
          <p>Спеціальні уроки для зняття найпоширеніших болів вагітності, щоб повернути комфорт у ваш день.</p>
        </div>
        <div class="o-bonus-foto">
          <img src="${MEDIA}oferta-bonus-alivio.webp" alt="Швидке полегшення болю в застосунку" loading="lazy" decoding="async" />
          <span class="o-bonus-valor">Вартість бонусу: <b>${esc(CONFIG.bonusValue)}</b></span>
        </div>
      </div>

      <div class="o-presente">
        <div>${SVG.gift()}<h2>Подарунок для тих, хто оформлює сьогодні:<br/>Захищена Промежина</h2></div>
        <img src="${MEDIA}oferta-perineo-protegido.webp" alt="Захищена Промежина: демонстраційний масаж, чек-лист і графік" loading="lazy" decoding="async" />
        <p><strong>«Захищена Промежина» коштує ${esc(CONFIG.giftValue)}.</strong> Ті, хто приєднаються до «Активної Мами» сьогодні, отримають у подарунок повну підготовку промежини до пологів.</p>
        <ul class="o-presente-itens">
          ${OFERTA.giftItems.map((it) => `<li><span class="o-check">${SVG.check("#FFFFFF", 14, 3.4)}</span>${esc(it)}</li>`).join("")}
        </ul>
      </div>

      <div class="o-secao"><h2>Отримайте свій план зараз</h2></div>
      ${renderPriceCard("preco_2", CONFIG.promoBanner2, "План «Активна Мама»", "ЗАБРАТИ ПЛАН ЗІ ЗНИЖКОЮ ЗАРАЗ")}

      <div class="o-secao"><h2>Вас супроводжуватиме тазова фізіотерапевтка, <span class="o-rosa">яка спеціалізується на вагітності</span></h2></div>
      <div class="o-instagram">
        <img src="${MEDIA}oferta-instagram-ju.webp" alt="Профіль Дар'ї Коваленко в Instagram: 75,4 тис. підписників, понад 10 000 вагітних" loading="lazy" decoding="async" />
      </div>

      <div class="o-cartao o-quem">
        <p><strong>Дар'я Коваленко</strong> — <strong>тазова фізіотерапевтка</strong>, яка присвятила свою кар'єру жіночому здоров'ю.</p>
        <p>Вона <strong>спеціалізується на супроводі вагітності</strong>, допомагаючи жінкам прожити цей період із більшим здоров'ям, комфортом і безпекою.</p>
        <p>Авторка програми <strong>«Активна Мама»</strong>, вона вже допомогла тисячам майбутніх мам і стала <strong>експерткою з підготовки до пологів</strong>.</p>
        <p>Її мета проста: зробити вашу вагітність здоровішою і допомогти прийти до пологів сильною, поінформованою та впевненою.</p>
        <div class="o-selos">
          <span>Тазова фізіотерапевтка</span>
          <span>Експертка з вагітності</span>
        </div>
      </div>

      <div class="o-secao"><h2>Справжня турбота, <span class="o-rosa">результати наших майбутніх мам</span></h2></div>
      <div class="o-relatos" id="relatos-carousel" role="region" aria-label="Відгуки учасниць">
        <div class="o-relatos-palco">
          ${OFERTA.relatosImgs.map((r, i) => `<img src="${r.src}" alt="${esc(r.alt)}" loading="lazy" class="o-relato${i === 0 ? " o-agora" : ""}" data-rel="${i}" aria-hidden="${i !== 0}" />`).join("")}
        </div>
        <div class="o-relatos-pontos">
          ${OFERTA.relatosImgs.map((_, i) => `<button type="button" data-rel-dot="${i}" aria-label="Відгук ${i + 1}" class="${i === 0 ? "o-agora" : ""}"></button>`).join("")}
        </div>
      </div>

      ${renderPriceCard("preco_3", CONFIG.promoBanner2, "План «Активна Мама»", "ХОЧУ ТАКІ САМІ РЕЗУЛЬТАТИ")}

      <div class="o-secao"><h2>Часті запитання</h2></div>
      <div class="o-faq" id="faq-list">
        ${OFERTA.faq
          .map(
            (item, i) => `<div data-faq="${i}">
              <button type="button" aria-expanded="${i === 0}">${esc(item.pergunta)}${SVG.chevDown()}</button>
              <p${i === 0 ? "" : ' style="display:none"'}>${esc(item.resposta)}</p>
            </div>`
          )
          .join("")}
      </div>
    </div>

    <div class="o-fixo" id="sticky-bar" aria-hidden="true">
      <div>
        <div class="o-fixo-preco">
          ${CONFIG.showOldPrice ? `<span><s>${esc(CONFIG.priceOld)}</s> за</span>` : "<span>всього за</span>"}
          <strong>${esc(CONFIG.priceNew)}</strong>
        </div>
        <a href="${esc(CONFIG.checkoutUrl)}" data-botao="fixo" class="o-comprar">
          <span>ПОЧАТИ ЗАРАЗ</span>${SVG.arrowR()}
        </a>
      </div>
    </div>
  </main>`;

  // Таймер 15 хв
  const updateCd = () => {
    const rem = Math.max(0, CONFIG.countdownMs - (Date.now() - state.ofertaEm));
    const secTotal = Math.ceil(rem / 1000);
    const m = String(Math.floor(secTotal / 60)).padStart(2, "0");
    const s = String(secTotal % 60).padStart(2, "0");
    root.querySelectorAll("[data-cd-min]").forEach((el) => (el.textContent = m));
    root.querySelectorAll("[data-cd-sec]").forEach((el) => (el.textContent = s));
  };
  updateCd();
  state.timers.push(setInterval(updateCd, 1000));

  // Sticky bottom CTA
  const marco = root.querySelector("#o-marco");
  const bar = root.querySelector("#sticky-bar");
  const onScroll = () => {
    if (!marco || !bar) return;
    const vis = marco.getBoundingClientRect().top < 0;
    bar.classList.toggle("o-visivel", vis);
    bar.setAttribute("aria-hidden", String(!vis));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  state.cleanups.push(() => window.removeEventListener("scroll", onScroll));
  onScroll();

  // Карусель скріншотів
  const rail = root.querySelector("#prints-rail");
  const pDots = root.querySelectorAll("[data-print-dot]");
  if (rail) {
    const syncDots = () => {
      const center = rail.scrollLeft + rail.clientWidth / 2;
      const dists = [...rail.children].map((c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - center));
      const active = dists.indexOf(Math.min(...dists));
      pDots.forEach((d, i) => d.classList.toggle("o-agora", i === active));
    };
    rail.addEventListener("scroll", syncDots, { passive: true });
    pDots.forEach((d, i) =>
      d.addEventListener("click", () => {
        const el = rail.children[i];
        if (!el) return;
        rail.scrollTo({ left: el.offsetLeft - (rail.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
      })
    );
  }

  // Карусель 7 відгуків
  let relIdx = 0;
  let relPaused = false;
  const setRel = (n) => {
    relIdx = n;
    root.querySelectorAll("[data-rel]").forEach((el, i) => {
      el.classList.toggle("o-agora", i === relIdx);
      el.setAttribute("aria-hidden", String(i !== relIdx));
    });
    root.querySelectorAll("[data-rel-dot]").forEach((el, i) => el.classList.toggle("o-agora", i === relIdx));
  };
  const relBox = root.querySelector("#relatos-carousel");
  relBox?.addEventListener("pointerenter", () => (relPaused = true));
  relBox?.addEventListener("pointerleave", () => (relPaused = false));
  root.querySelectorAll("[data-rel-dot]").forEach((d, i) => d.addEventListener("click", () => setRel(i)));
  state.timers.push(setInterval(() => !relPaused && setRel((relIdx + 1) % OFERTA.relatosImgs.length), 2200));

  // FAQ акордеон
  root.querySelectorAll("[data-faq]").forEach((wrap) => {
    const btn = wrap.querySelector("button");
    const ans = wrap.querySelector("p");
    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      root.querySelectorAll("[data-faq]").forEach((w) => {
        w.querySelector("button").setAttribute("aria-expanded", "false");
        w.querySelector("p").style.display = "none";
      });
      if (!isOpen) {
        btn.setAttribute("aria-expanded", "true");
        ans.style.display = "";
      }
    });
  });

  // Track InitiateCheckout
  root.querySelectorAll("a[data-botao]").forEach((a) => {
    a.addEventListener("click", () => {
      if (typeof window.fbq === "function") {
        window.fbq("track", "InitiateCheckout", { content_name: "Активна Мама + Захищена Промежина" });
      }
    });
  });

  // Meta Pixel ViewContent (за потреби)
  if (typeof window.fbq === "function" && !window.__uaViewContent) {
    window.__uaViewContent = true;
    window.fbq("track", "ViewContent", { content_name: "Активна Мама + Захищена Промежина", content_type: "product" });
  }
}

/* ---------- Навігація ---------- */
function answerAndNext(etapa, val) {
  state.respostas[etapa] = val;
  goNext();
}

function goNext() {
  state.indice = Math.min(state.indice + 1, LAST_INDEX);
  if (state.indice === LAST_INDEX && !state.ofertaEm) state.ofertaEm = Date.now();
  saveState();
  renderScreen();
  window.scrollTo({ top: 0 });
}

function goBack() {
  if (!canGoBack(state.indice)) return;
  state.indice -= 1;
  saveState();
  renderScreen();
  window.scrollTo({ top: 0 });
}

/* ---------- Старт ---------- */
(function init() {
  if (CONFIG.metaPixelId) {
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", CONFIG.metaPixelId);
    window.fbq("track", "PageView");
  }
  // Для швидкого тестування будь-якого екрану підтримуємо ?step=oferta | resultado | relatos | carregando
  const stepParam = new URLSearchParams(location.search).get("step");
  if (stepParam) {
    const i = SLOTS.findIndex((s) => s.slot === stepParam);
    if (i >= 0) state.indice = i;
  } else {
    loadState();
  }
  renderScreen();
})();
