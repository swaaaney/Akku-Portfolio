
"use strict";

(() => {

const dictionary = {
    "Fallen Angel": ["Падший ангел", "Құлаған періште"],
    "Classical art study": ["Этюд классической живописи", "Классикалық кескіндеме этюді"],

    "Fallen Angel": ["Падший ангел", "Құлаған періште"],
    "Classical art study": ["Этюд классической живописи", "Классикалық кескіндеме этюді"],


    "THE LISTENING ROOM": ["МУЗЫКАЛЬНАЯ КОМНАТА", "МУЗЫКА БӨЛМЕСІ"],

    "The Soundtrack of My Life": ["Саундтрек моей жизни", "Өмірімнің саундтрегі"],

    "Open in Spotify ↗": ["Открыть в Spotify ↗", "Spotify-да ашу ↗"],

    "Music playback is provided by Spotify.": ["Воспроизведение музыки предоставляется сервисом Spotify.", "Музыка Spotify сервисі арқылы ойнатылады."],

    "This website does not collect personal information through forms or use its own tracking services. Language and theme preferences are stored locally in your browser. The embedded Spotify player may process data and use cookies according to Spotify's Privacy Policy.": ["Этот сайт не собирает персональные данные через формы и не использует собственные сервисы отслеживания. Настройки языка и темы сохраняются локально в браузере. Встроенный проигрыватель Spotify может обрабатывать данные и использовать файлы cookie в соответствии с политикой конфиденциальности Spotify.", "Бұл сайт формалар арқылы жеке деректерді жинамайды және өзінің бақылау сервистерін пайдаланбайды. Тіл мен тақырып параметрлері браузерде жергілікті түрде сақталады. Кірістірілген Spotify ойнатқышы Spotify құпиялылық саясатына сәйкес деректерді өңдеп, cookie файлдарын пайдалануы мүмкін."],


    // ==================================
    // NAVIGATION
    // ==================================

    "Skip to content": [
        "Перейти к содержанию",
        "Мазмұнға өту"
    ],

    "About": ["Обо мне", "Мен туралы"],
    "Education": ["Образование", "Білім"],
    "Projects": ["Проекты", "Жобалар"],
    "Art": ["Творчество", "Өнер"],
    "Music": ["Музыка", "Музыка"],
    "Universe": ["Миры", "Ғаламдар"],
    "Little Things": ["Мелочи", "Ұсақ-түйектер"],
    "Letter": ["Письмо", "Хат"],

    // ==================================
    // HERO
    // ==================================

    "The Art of Becoming — Baizakh Akku": [
        "Искусство становления — Байзах Аққу",
        "Қалыптасу өнері — Байзах Аққу"
    ],

    "A PERSONAL JOURNAL — 2026": [
        "ЛИЧНЫЙ ДНЕВНИК — 2026",
        "ЖЕКЕ КҮНДЕЛІК — 2026"
    ],

    "The Art of": [
        "Искусство",
        "Өнері"
    ],

    "Becoming.": [
        "становления.",
        "Қалыптасу."
    ],

    "Dreaming.": [
        "мечтать.",
        "Армандау."
    ],

    "BAIZAKH AKKU": [
        "БАЙЗАХ АҚҚУ",
        "БАЙЗАХ АҚҚУ"
    ],

    "Somewhere between technology, art and imagination.": [
        "Где-то между технологиями, искусством и воображением.",
        "Технология, өнер және қиял тоғысқан жерде."
    ],

    "Explore my story ↓": [
        "Узнать мою историю ↓",
        "Менің тарихыммен танысу ↓"
    ],

    "FIG. 01 — BECOMING": [
        "РИС. 01 — СТАНОВЛЕНИЕ",
        "СУР. 01 — ҚАЛЫПТАСУ"
    ],

    "FIG. 01 — DREAMING": [
        "РИС. 01 — МЕЧТЫ",
        "СУР. 01 — АРМАН"
    ],

    "TECHNOLOGY / ART / IMAGINATION": [
        "ТЕХНОЛОГИИ / ИСКУССТВО / ВООБРАЖЕНИЕ",
        "ТЕХНОЛОГИЯ / ӨНЕР / ҚИЯЛ"
    ],

    // ==================================
    // ABOUT
    // ==================================

    "THE INTRODUCTION": [
        "ЗНАКОМСТВО",
        "ТАНЫСУ"
    ],

    "Behind the screen.": [
        "По ту сторону экрана.",
        "Экранның арғы жағында."
    ],

    "I am Akku, a third-year Information Systems student at Kazakh-British Technical University. I enjoy exploring the connection between technology, creativity and fictional worlds.": [
        "Я Аққу, студентка третьего курса специальности «Информационные системы» Казахстанско-Британского технического университета. Мне нравится исследовать связь между технологиями, творчеством и вымышленными мирами.",
        "Мен Аққумын, Қазақстан-Британ техникалық университетінің «Ақпараттық жүйелер» мамандығының үшінші курс студентімін. Технология, шығармашылық және қиял әлемдерінің арасындағы байланысты зерттегенді ұнатамын."
    ],

    "Drawing, cinema, literature and software development are different ways for me to explore new ideas.": [
        "Рисование, кино, литература и разработка программного обеспечения — разные способы открывать для себя новые идеи.",
        "Сурет салу, кино, әдебиет және бағдарламалық жасақтама әзірлеу — мен үшін жаңа идеяларды зерттеудің түрлі жолдары."
    ],

    "A story still being written.": [
        "История, которая ещё пишется.",
        "Әлі де жазылып жатқан тарих."
    ],

    // ==================================
    // PERSONAL MEMORIES
    // ==================================

    "PIECES OF MY LIFE": [
        "ЧАСТИЧКИ МОЕЙ ЖИЗНИ",
        "ӨМІРІМНІҢ БӨЛШЕКТЕРІ"
    ],

    "Before becoming.": [
        "С чего всё началось.",
        "Барлығы неден басталды."
    ],

    "Every person is a collection of little moments, memories and people who make life special.": [
        "Каждый человек — это собрание маленьких мгновений, воспоминаний и людей, которые делают жизнь особенной.",
        "Әр адам — өмірді ерекше ететін шағын сәттердің, естеліктердің және жандардың жиынтығы."
    ],

    "Where it all began.": [
        "Там, где всё началось.",
        "Барлығы басталған жер."
    ],

    "Growing up together.": [
        "Взрослея вместе.",
        "Бірге есейдік."
    ],

    "My sister Dariya has been part of my story since the very beginning. From childhood memories to new adventures, we have grown up together.": [
        "Моя сестра Дария была частью моей истории с самого начала. От детских воспоминаний до новых приключений — мы взрослели вместе.",
        "Сіңлім Дария өмірімнің ең алғашқы сәттерінен бастап тарихымның бір бөлігі болды. Балалық шақтағы естеліктерден жаңа оқиғаларға дейін біз бірге өстік."
    ],

    "Different chapters, the same story.": [
        "Разные главы одной истории.",
        "Бір тарихтың әртүрлі тараулары."
    ],

    "Years later, still together.": [
        "Спустя годы — всё ещё вместе.",
        "Жылдар өтсе де, әлі біргеміз."
    ],

    "A LITTLE MOMENT": [
        "МАЛЕНЬКОЕ МГНОВЕНИЕ",
        "ШАҒЫН СӘТ"
    ],

    "A world beneath the surface.": [
        "Мир под поверхностью.",
        "Су астындағы әлем."
    ],

    "There is something beautiful about discovering worlds that are different from our own.": [
        "Есть что-то прекрасное в открытии миров, непохожих на наш.",
        "Өз әлемімізге ұқсамайтын дүниелерді ашудың ерекше сұлулығы бар."
    ],

    // ==================================
    // EDUCATION
    // ==================================

    "THE JOURNEY": ["МОЙ ПУТЬ", "МЕНІҢ ЖОЛЫМ"],

    "Always learning.": [
        "Всегда учусь.",
        "Үнемі білім іздеймін."
    ],

    "School No. 104": [
        "Школа № 104",
        "№ 104 мектеп"
    ],

    "My secondary education.": [
        "Моё среднее образование.",
        "Орта білім алған мектебім."
    ],

    "KBTU": ["КБТУ", "ҚБТУ"],

    "Information Systems — third year.": [
        "Информационные системы — третий курс.",
        "Ақпараттық жүйелер — үшінші курс."
    ],

    "The future": ["Будущее", "Болашақ"],

    "Becoming an IT specialist.": [
        "На пути к профессии IT-специалиста.",
        "IT маманы болу жолында."
    ],

    "CHAPTER 01": ["ГЛАВА 01", "01-ТАРАУ"],
    "CHAPTER 02": ["ГЛАВА 02", "02-ТАРАУ"],

    "A little milestone.": [
        "Маленькое достижение.",
        "Шағын жетістік."
    ],

    "I completed ninth grade with a certificate of distinction.": [
        "Я окончила девятый класс с аттестатом с отличием.",
        "Тоғызыншы сыныпты үздік аттестатпен аяқтадым."
    ],

    "Altyn Belgi": ["Алтын белгі", "Алтын белгі"],

    "I graduated from school with Altyn Belgi, a distinction recognizing academic excellence.": [
        "Я окончила школу со знаком «Алтын белгі», который вручается за отличные академические результаты.",
        "Мектепті үздік оқу жетістіктері үшін берілетін «Алтын белгі» иегері ретінде аяқтадым."
    ],

    "Selected academic subjects": [
        "Изучаемые дисциплины",
        "Оқу пәндері"
    ],

    "Programming": ["Программирование", "Бағдарламалау"],

    "Object-Oriented Programming": [
        "Объектно-ориентированное программирование",
        "Объектіге бағытталған бағдарламалау"
    ],

    "Web Development": [
        "Веб-разработка",
        "Веб-әзірлеу"
    ],

    "Databases": ["Базы данных", "Деректер қоры"],

    "Algorithms and Data Structures": [
        "Алгоритмы и структуры данных",
        "Алгоритмдер және деректер құрылымдары"
    ],

    "Computer Networks": [
        "Компьютерные сети",
        "Компьютерлік желілер"
    ],

    "Cybersecurity": [
        "Кибербезопасность",
        "Киберқауіпсіздік"
    ],

    "Software Engineering": [
        "Программная инженерия",
        "Бағдарламалық инженерия"
    ],

    "Unity Game Engine": [
        "Игровой движок Unity",
        "Unity ойын қозғалтқышы"
    ],

    "Mathematics": ["Математика", "Математика"],

    // ==================================
    // GRADUATION VIDEO
    // ==================================

    "FROM THE MEMORY ARCHIVE": [
        "ИЗ АРХИВА ВОСПОМИНАНИЙ",
        "ЕСТЕЛІКТЕР МҰРАҒАТЫНАН"
    ],

    "A moment worth remembering.": [
        "Мгновение, достойное памяти.",
        "Есте сақтауға тұрарлық сәт."
    ],

    "Some memories deserve more than a photograph.": [
        "Некоторые воспоминания заслуживают большего, чем фотография.",
        "Кейбір естеліктер бір суреттен де артық."
    ],

    "PLAY THE MEMORY": [
        "ОЖИВИТЬ ВОСПОМИНАНИЕ",
        "ЕСТЕЛІКТІ ЖАНДАНДЫРУ"
    ],

    "ARCHIVE NO. 002": [
        "АРХИВ № 002",
        "МҰРАҒАТ № 002"
    ],

    "ALTYN BELGI ✷": [
        "АЛТЫН БЕЛГІ ✷",
        "АЛТЫН БЕЛГІ ✷"
    ],

    "The end of one chapter. The beginning of another.": [
        "Конец одной главы. Начало другой.",
        "Бір тараудың соңы. Келесі тараудың басы."
    ],

    "Your browser does not support video playback.": [
        "Ваш браузер не поддерживает воспроизведение видео.",
        "Браузеріңіз бейне ойнатуды қолдамайды."
    ],

    "The video could not be played. Please check the video file.": [
        "Не удалось воспроизвести видео. Проверьте видеофайл.",
        "Бейнені ойнату мүмкін болмады. Бейнефайлды тексеріңіз."
    ],

    "Unable to load the graduation video.": [
        "Не удалось загрузить видео выпускного.",
        "Мектеп бітіру бейнесін жүктеу мүмкін болмады."
    ],

    // ==================================
    // SKILLS CONSTELLATION
    // ==================================

    "AN ATLAS OF KNOWLEDGE": [
        "АТЛАС ЗНАНИЙ",
        "БІЛІМ АТЛАСЫ"
    ],

    "Connecting the stars.": [
        "Соединяя звёзды.",
        "Жұлдыздарды байланыстыра."
    ],

    "Every new skill is another star in my universe.": [
        "Каждый новый навык — ещё одна звезда в моей вселенной.",
        "Әрбір жаңа дағды — менің ғаламымдағы тағы бір жұлдыз."
    ],

    "THE CONSTELLATION OF BECOMING": [
        "СОЗВЕЗДИЕ СТАНОВЛЕНИЯ",
        "ҚАЛЫПТАСУ ШОҚЖҰЛДЫЗЫ"
    ],

    "Information Systems": [
        "Информационные системы",
        "Ақпараттық жүйелер"
    ],

    "Understanding how technology, people and business processes connect.": [
        "Понимание взаимосвязи технологий, людей и бизнес-процессов.",
        "Технологиялар, адамдар және бизнес-процестер арасындағы байланысты түсіну."
    ],

    "Turning ideas into instructions, solving problems and exploring the logic behind software.": [
        "Превращение идей в инструкции, решение задач и изучение логики программного обеспечения.",
        "Идеяларды нұсқауларға айналдыру, мәселелерді шешу және бағдарламалардың логикасын зерттеу."
    ],

    "Creating interactive digital experiences where functionality meets visual design.": [
        "Создание интерактивных цифровых решений, объединяющих функциональность и визуальный дизайн.",
        "Функционалдық пен визуалды дизайнды біріктіретін интерактивті цифрлық шешімдер жасау."
    ],

    "Game Development": [
        "Разработка игр",
        "Ойын әзірлеу"
    ],

    "Building interactive worlds, experimenting with gameplay mechanics and bringing imagination to life.": [
        "Создание интерактивных миров, эксперименты с игровыми механиками и воплощение воображения в жизнь.",
        "Интерактивті әлемдер құру, ойын механикаларымен тәжірибе жасау және қиялды жүзеге асыру."
    ],

    "Exploring how information, networks and digital systems can be protected.": [
        "Изучение способов защиты информации, сетей и цифровых систем.",
        "Ақпаратты, желілерді және цифрлық жүйелерді қорғау тәсілдерін зерттеу."
    ],

    "Organizing information and understanding the structures behind data-driven applications.": [
        "Организация информации и изучение структур приложений, работающих с данными.",
        "Ақпаратты ұйымдастыру және деректерге негізделген қолданбалардың құрылымын түсіну."
    ],

    "Learning how software is planned, developed, tested and improved through collaboration.": [
        "Изучение планирования, разработки, тестирования и совершенствования программного обеспечения в команде.",
        "Бағдарламалық жасақтаманы бірлесіп жоспарлау, әзірлеу, тестілеу және жетілдіруді үйрену."
    ],

    "System Design": ["Проектирование систем", "Жүйелерді жобалау"],
    "Analysis": ["Анализ", "Талдау"],
    "Algorithms": ["Алгоритмы", "Алгоритмдер"],
    "Game Design": ["Геймдизайн", "Ойын дизайны"],
    "Level Design": ["Дизайн уровней", "Деңгейлер дизайны"],
    "Network Security": ["Сетевая безопасность", "Желі қауіпсіздігі"],
    "Access Control": ["Контроль доступа", "Қолжетімділікті басқару"],
    "Risk Management": ["Управление рисками", "Тәуекелдерді басқару"],
    "Database Design": ["Проектирование баз данных", "Деректер қорын жобалау"],
    "Data Management": ["Управление данными", "Деректерді басқару"],
    "Testing": ["Тестирование", "Тестілеу"],

    "✧ Select a star to explore its story.": [
        "✧ Выберите звезду, чтобы узнать её историю.",
        "✧ Жұлдызды таңдап, оның тарихымен танысыңыз."
    ],

    // ==================================
    // CHINA
    // ==================================

    "BEYOND BORDERS": [
        "ЗА ПРЕДЕЛАМИ ГРАНИЦ",
        "ШЕКАРАДАН ТЫС"
    ],

    "KARAMAY": ["КАРАМАЙ", "ҚАРАМАЙ"],
    "CHINA": ["КИТАЙ", "ҚЫТАЙ"],
    "Memories.": ["Воспоминания.", "Естеліктер."],
    "Karamay, 2026": ["Карамай, 2026", "Қарамай, 2026"],

    "A chapter to remember.": [
        "Глава, которую хочется запомнить.",
        "Есте қалатын тарау."
    ],

    "Beyond borders.": [
        "За пределами границ.",
        "Шекарадан тыс."
    ],

    "In 2026, I participated in the international Chem-E-Car engineering competition in Karamay, China. Although our team did not win, the experience gave me an opportunity to learn and collaborate internationally.": [
        "В 2026 году я участвовала в международном инженерном соревновании Chem-E-Car в Карамае, Китай. Хотя наша команда не победила, этот опыт дал мне возможность учиться и сотрудничать на международном уровне.",
        "2026 жылы Қытайдың Қарамай қаласында өткен Chem-E-Car халықаралық инженерлік жарысына қатыстым. Командамыз жеңіске жетпесе де, бұл тәжірибе маған білім алуға және халықаралық деңгейде ынтымақтастық орнатуға мүмкіндік берді."
    ],

    "Read the university article ↗": [
        "Читать статью университета ↗",
        "Университет мақаласын оқу ↗"
    ],

    "POSTCARDS FROM CHINA": [
        "ОТКРЫТКИ ИЗ КИТАЯ",
        "ҚЫТАЙДАН АШЫҚХАТТАР"
    ],

    "Little moments.": ["Маленькие мгновения.", "Шағын сәттер."],

    "Seven memories from an unforgettable journey.": [
        "Семь воспоминаний о незабываемом путешествии.",
        "Ұмытылмас сапардан жеті естелік."
    ],

    "Team": ["Команда", "Команда"],
    "New connections": ["Новые знакомства", "Жаңа таныстықтар"],
    "Competition": ["Соревнование", "Жарыс"],
    "A moment in China": ["Мгновение в Китае", "Қытайдағы бір сәт"],
    "Exploring Karamay": ["Знакомство с Карамаем", "Қарамаймен танысу"],
    "Memories": ["Воспоминания", "Естеліктер"],

    // ==================================
    // PROJECTS
    // ==================================

    "WORLDS I HAVE CREATED": [
        "МИРЫ, КОТОРЫЕ Я СОЗДАЛА",
        "МЕН ЖАСАҒАН ӘЛЕМДЕР"
    ],

    "From ideas to reality.": [
        "От идей к реальности.",
        "Идеядан шындыққа."
    ],

    "Three different ideas, three different worlds. A collection of projects where imagination meets technology.": [
        "Три разные идеи, три разных мира. Коллекция проектов, в которых воображение встречается с технологиями.",
        "Үш түрлі идея, үш түрлі әлем. Қиял мен технология тоғысқан жобалар жинағы."
    ],

    "01 / GAME DEVELOPMENT": [
        "01 / РАЗРАБОТКА ИГР",
        "01 / ОЙЫН ӘЗІРЛЕУ"
    ],

    "02 / WEB DEVELOPMENT": [
        "02 / ВЕБ-РАЗРАБОТКА",
        "02 / ВЕБ-ӘЗІРЛЕУ"
    ],

    "03 / WEB DEVELOPMENT": [
        "03 / ВЕБ-РАЗРАБОТКА",
        "03 / ВЕБ-ӘЗІРЛЕУ"
    ],

    "Work in progress": [
        "В разработке",
        "Әзірлену үстінде"
    ],

    "Bringing light back to forgotten worlds.": [
        "Возвращая свет забытым мирам.",
        "Ұмытылған әлемдерге жарық сыйлау."
    ],

    "A world waiting for its colours.": [
        "Мир, ожидающий своих красок.",
        "Өз бояуларын күткен әлем."
    ],

    "Ponti-Man is a Unity game inspired by the classic Pac-Man, reimagined through atmospheric environments, exploration and the restoration of colour.": [
        "Ponti-Man — игра на Unity, вдохновлённая классическим Pac-Man и переосмысленная через атмосферные локации, исследование и возвращение цвета.",
        "Ponti-Man — классикалық Pac-Man ойынынан шабыт алған, ерекше атмосфера, зерттеу және түстерді қалпына келтіру арқылы жаңаша ұсынылған Unity ойыны."
    ],

    "The player explores mysterious locations, collects golden lights and restores colour to forgotten worlds. The project includes the Forgotten Garden and Crystal Caves environments.": [
        "Игрок исследует загадочные локации, собирает золотые огоньки и возвращает цвет забытым мирам. Проект включает локации Forgotten Garden и Crystal Caves.",
        "Ойыншы жұмбақ мекендерді зерттеп, алтын жарықтарды жинайды және ұмытылған әлемдердің түстерін қалпына келтіреді. Жоба Forgotten Garden және Crystal Caves орталарын қамтиды."
    ],

    "Find your next story.": [
        "Найди свою следующую историю.",
        "Келесі оқиғаңды тап."
    ],

    "For the love of cinema.": [
        "Из любви к кино.",
        "Киноға деген сүйіспеншілік."
    ],

    "Movie-Picker is a movie discovery website inspired by Kinopoisk.": [
        "Movie-Picker — сайт для поиска фильмов, вдохновлённый Кинопоиском.",
        "Movie-Picker — Кинопоиск платформасынан шабыт алған фильм іздеу сайты."
    ],

    "The project combines my interest in cinema with web development, exploring how digital interfaces can help people discover their next story.": [
        "Проект объединяет мой интерес к кино и веб-разработке, исследуя, как цифровые интерфейсы помогают людям находить новые истории.",
        "Жоба киноға қызығушылығым мен веб-әзірлеуді біріктіріп, цифрлық интерфейстердің жаңа оқиғаларды табуға қалай көмектесетінін зерттейді."
    ],

    "UI Design": ["Дизайн интерфейсов", "Интерфейс дизайны"],
    "Cinema": ["Кино", "Кино"],

    "Small actions. A cleaner tomorrow.": [
        "Маленькие действия. Чистое завтра.",
        "Шағын әрекеттер. Таза болашақ."
    ],

    "Qayta-Onde / Project Preview": [
        "Qayta-Onde / Обзор проекта",
        "Qayta-Onde / Жоба көрінісі"
    ],

    "Technology with a purpose.": [
        "Технологии со смыслом.",
        "Мақсатқа бағытталған технология."
    ],

    "Qayta-Onde is a website encouraging waste sorting and a cleaner city.": [
        "Qayta-Onde — сайт, призывающий к сортировке отходов и заботе о чистоте города.",
        "Qayta-Onde — қалдықтарды сұрыптауға және қала тазалығын сақтауға шақыратын сайт."
    ],

    "The project explores how digital technology can promote environmental awareness and encourage more responsible everyday habits.": [
        "Проект исследует, как цифровые технологии могут повышать экологическую осознанность и формировать ответственные повседневные привычки.",
        "Жоба цифрлық технологиялардың экологиялық сананы арттыруға және жауапты күнделікті әдеттерді қалыптастыруға қалай ықпал ететінін зерттейді."
    ],

    "Sustainability": ["Устойчивое развитие", "Тұрақты даму"],

    "Environmental Awareness": [
        "Экологическая осознанность",
        "Экологиялық сана"
    ],

    // ==================================
    // ART
    // ==================================

    "BETWEEN THE LINES": [
        "МЕЖДУ СТРОК",
        "ЖОЛДАР АРАСЫНДА"
    ],

    "Things I draw, worlds I imagine.": [
        "Мои рисунки, мои воображаемые миры.",
        "Мен салған суреттер, мен қиялдаған әлемдер."
    ],

    "Not everything I create begins with a line of code. Sometimes, it begins with a pencil and an empty page.": [
        "Не всё, что я создаю, начинается со строки кода. Иногда всё начинается с карандаша и чистого листа.",
        "Мен жасаған дүниелердің бәрі код жолынан басталмайды. Кейде барлығы қарындаш пен бос парақтан басталады."
    ],

    "PERSONAL ARCHIVE / VOL. 01": [
        "ЛИЧНЫЙ АРХИВ / ТОМ 01",
        "ЖЕКЕ МҰРАҒАТ / 01-ТОМ"
    ],

    "The Sketchbook": [
        "Альбом художника",
        "Сурет альбомы"
    ],

    "A little collection of characters, stories and moments captured on paper.": [
        "Маленькая коллекция персонажей, историй и мгновений, запечатлённых на бумаге.",
        "Қағаз бетіне түскен кейіпкерлердің, оқиғалардың және сәттердің шағын жинағы."
    ],

    "Drawn by Akku": [
        "Нарисовано Аққу",
        "Аққудың суреттері"
    ],

    "Artwork coming soon": [
        "Рисунок скоро появится",
        "Сурет жақында қосылады"
    ],

    "Character study": [
        "Изучение персонажа",
        "Кейіпкерді зерттеу"
    ],

    "Three Girls": ["Три девушки", "Үш қыз"],

    "Character illustration": [
        "Иллюстрация персонажей",
        "Кейіпкерлер иллюстрациясы"
    ],

    "Eren & Mikasa": [
        "Эрен и Микаса",
        "Эрен мен Микаса"
    ],

    "Nobara Kugisaki": [
        "Нобара Кугисаки",
        "Нобара Кугисаки"
    ],

    "Aki Hayakawa": [
        "Аки Хаякава",
        "Аки Хаякава"
    ],

    "Jujutsu Kaisen": [
        "Магическая битва",
        "Jujutsu Kaisen"
    ],

    "Chainsaw Man": [
        "Человек-бензопила",
        "Chainsaw Man"
    ],

    "A NOTE FROM THE ARTIST": [
        "ЗАМЕТКА ХУДОЖНИКА",
        "СУРЕТШІНІҢ ЖАЗБАСЫ"
    ],

    "Drawing is my way of slowing down, noticing the little details and spending a little more time in the worlds I love.": [
        "Рисование помогает мне замедлиться, замечать маленькие детали и проводить немного больше времени в любимых мирах.",
        "Сурет салу — асықпай, ұсақ бөлшектерді байқаудың және сүйікті әлемдерімде сәл ұзағырақ болудың тәсілі."
    ],

    "With love, Akku.": [
        "С любовью, Аққу.",
        "Махаббатпен, Аққу."
    ],

    "THE ART OF IMAGINING": [
        "ИСКУССТВО ВООБРАЖЕНИЯ",
        "ҚИЯЛДАУ ӨНЕРІ"
    ],

    "TO BE CONTINUED...": [
        "ПРОДОЛЖЕНИЕ СЛЕДУЕТ...",
        "ЖАЛҒАСЫ БАР..."
    ],

    // ==================================
    // MUSIC
    // ==================================

    "MY LITTLE UNIVERSE": [
        "МОЯ МАЛЕНЬКАЯ ВСЕЛЕННАЯ",
        "МЕНІҢ ШАҒЫН ҒАЛАМЫМ"
    ],

    "The soundtrack of my life.": [
        "Саундтрек моей жизни.",
        "Өмірімнің саундтрегі."
    ],

    "Every chapter has its own soundtrack.": [
        "У каждой главы свой саундтрек.",
        "Әр тараудың өз әуені бар."
    ],

    "AKKU'S COLLECTION / VOL. 01": [
        "КОЛЛЕКЦИЯ АҚҚУ / ТОМ 01",
        "АҚҚУДЫҢ ЖИНАҒЫ / 01-ТОМ"
    ],

    "NOW PLAYING": [
        "СЕЙЧАС ИГРАЕТ",
        "ҚАЗІР ОЙНАТЫЛУДА"
    ],

    "SIDE A / 05 TRACKS": [
        "СТОРОНА A / 05 ТРЕКОВ",
        "A ЖАҒЫ / 05 ӘН"
    ],

    "My personal playlist.": [
        "Мой личный плейлист.",
        "Менің жеке плейлистім."
    ],

    "A little collection of songs that feel like home.": [
        "Маленькая коллекция песен, с которыми чувствуешь себя как дома.",
        "Өз үйімдей жақын сезілетін әндердің шағын жинағы."
    ],

    "Unable to play this audio file.": [
        "Не удалось воспроизвести аудиофайл.",
        "Аудиофайлды ойнату мүмкін болмады."
    ],

    "Audio file could not be loaded.": [
        "Не удалось загрузить аудиофайл.",
        "Аудиофайлды жүктеу мүмкін болмады."
    ],

    // ==================================
    // CINEMATIC UNIVERSE
    // ==================================

    "BEYOND REALITY": [
        "ЗА ГРАНЬЮ РЕАЛЬНОСТИ",
        "ШЫНДЫҚТАН ТЫС"
    ],

    "Universes I belong to.": [
        "Вселенные, частью которых я себя чувствую.",
        "Өзімді бір бөлігі ретінде сезінетін ғаламдар."
    ],

    "Some stories stay with us long after the credits roll.": [
        "Некоторые истории остаются с нами ещё долго после финальных титров.",
        "Кейбір оқиғалар соңғы титрлерден кейін де жадымызда ұзақ сақталады."
    ],

    "Hover over a poster or tap it to discover its magic.": [
        "Наведите курсор на постер или нажмите на него, чтобы открыть его магию.",
        "Постердің сиқырын ашу үшін курсорды апарыңыз немесе оны басыңыз."
    ],

    "TIME INVERSION": [
        "ИНВЕРСИЯ ВРЕМЕНИ",
        "УАҚЫТ ИНВЕРСИЯСЫ"
    ],

    "MY FAVORITE FILM": [
        "МОЙ ЛЮБИМЫЙ ФИЛЬМ",
        "МЕНІҢ СҮЙІКТІ ФИЛЬМІМ"
    ],

    "Christopher Nolan · 2020": [
        "Кристофер Нолан · 2020",
        "Кристофер Нолан · 2020"
    ],

    "A cinematic universe where time moves in both directions and every detail has a meaning. A story that challenges the way we perceive reality.": [
        "Киновселенная, где время движется в обоих направлениях, а каждая деталь имеет значение. История, меняющая наше восприятие реальности.",
        "Уақыт екі бағытта қозғалатын және әрбір бөлшектің мағынасы бар кино әлемі. Шындықты қабылдауымызға жаңа көзқарас ұсынатын оқиға."
    ],

    "TIME": ["ВРЕМЯ", "УАҚЫТ"],
    "INVERSION": ["ИНВЕРСИЯ", "ИНВЕРСИЯ"],
    "SCI-FI": ["ФАНТАСТИКА", "ҒЫЛЫМИ ФАНТАСТИКА"],

    "Hover or tap to experience time inversion.": [
        "Наведите курсор или нажмите, чтобы испытать инверсию времени.",
        "Уақыт инверсиясын сезіну үшін курсорды апарыңыз немесе басыңыз."
    ],

    "The Hunger Games": [
        "Голодные игры",
        "Аштық ойындары"
    ],

    "Harry Potter": ["Гарри Поттер", "Гарри Поттер"],
    "Avengers": ["Мстители", "Кек алушылар"],

    "The Maze Runner": [
        "Бегущий в лабиринте",
        "Лабиринтте жүгіруші"
    ],

    "Attack on Titan": [
        "Атака титанов",
        "Титандар шабуылы"
    ],

    "01 / COLLECTION": ["01 / КОЛЛЕКЦИЯ", "01 / ЖИНАҚ"],
    "02 / COLLECTION": ["02 / КОЛЛЕКЦИЯ", "02 / ЖИНАҚ"],
    "03 / COLLECTION": ["03 / КОЛЛЕКЦИЯ", "03 / ЖИНАҚ"],
    "04 / COLLECTION": ["04 / КОЛЛЕКЦИЯ", "04 / ЖИНАҚ"],
    "05 / COLLECTION": ["05 / КОЛЛЕКЦИЯ", "05 / ЖИНАҚ"],

    // ==================================
    // SECRET TENET PROTOCOL
    // ==================================

    "Some things are better understood backwards.": [
        "Некоторые вещи легче понять, двигаясь назад.",
        "Кейбір нәрселерді кері бағытта түсіну оңайырақ."
    ],

    "TEMPORAL ANOMALY DETECTED": [
        "ОБНАРУЖЕНА ВРЕМЕННАЯ АНОМАЛИЯ",
        "УАҚЫТ АНОМАЛИЯСЫ АНЫҚТАЛДЫ"
    ],

    "PROTOCOL / 007": [
        "ПРОТОКОЛ / 007",
        "ХАТТАМА / 007"
    ],

    "INVERSION ACTIVE": [
        "ИНВЕРСИЯ АКТИВНА",
        "ИНВЕРСИЯ БЕЛСЕНДІ"
    ],

    "FORWARD ⇄ INVERTED": [
        "ВПЕРЁД ⇄ НАЗАД",
        "АЛҒА ⇄ КЕРІ"
    ],

    "Time is not always a straight line.": [
        "Время не всегда движется по прямой.",
        "Уақыт әрдайым түзу сызықпен жүрмейді."
    ],

    "Neither is becoming who you are.": [
        "Как и путь к самому себе.",
        "Өзіңді табу жолы да солай."
    ],

    "A SECRET FROM AKKU'S UNIVERSE": [
        "СЕКРЕТ ИЗ ВСЕЛЕННОЙ АҚҚУ",
        "АҚҚУ ҒАЛАМЫНЫҢ ҚҰПИЯСЫ"
    ],

    "RETURN TO NORMAL TIME": [
        "ВЕРНУТЬСЯ В ОБЫЧНОЕ ВРЕМЯ",
        "ҚАЛЫПТЫ УАҚЫТҚА ОРАЛУ"
    ],

    "You found the hidden protocol.": [
        "Вы нашли секретный протокол.",
        "Құпия хаттаманы таптыңыз."
    ],

    "Temporal balance restored.": [
        "Временной баланс восстановлен.",
        "Уақыт тепе-теңдігі қалпына келді."
    ],

    "Signal detected.": [
        "Сигнал обнаружен.",
        "Сигнал анықталды."
    ],

    "Temporal anomaly approaching.": [
        "Приближается временная аномалия.",
        "Уақыт аномалиясы жақындап келеді."
    ],

    // ==================================
    // PERSONALITY SCRAPBOOK
    // ==================================

    "THE LITTLE THINGS": [
        "МАЛЕНЬКИЕ ВЕЩИ",
        "КІШКЕНТАЙ ДҮНИЕЛЕР"
    ],

    "Little things that make me, me.": [
        "Мелочи, из которых складывается моё «я».",
        "Мені мен ететін кішкентай дүниелер."
    ],

    "A collection of thoughts, dreams and pieces of my personality.": [
        "Коллекция мыслей, мечтаний и частичек моей личности.",
        "Ойларымның, армандарымның және болмысымның бөлшектерінен құралған жинақ."
    ],

    "01 / NOTES": ["01 / ЗАМЕТКИ", "01 / ЖАЗБАЛАР"],

    "In between worlds.": [
        "Между мирами.",
        "Әлемдер арасында."
    ],

    "A little bit of logic. A little bit of imagination. Always curious about what could exist.": [
        "Немного логики. Немного воображения. И вечное любопытство к тому, что могло бы существовать.",
        "Аздап логика. Аздап қиял. Болуы мүмкін дүниелерге деген шексіз қызығушылық."
    ],

    "02 / THE BEGINNING": ["02 / НАЧАЛО", "02 / БАСТАУ"],

    "July, 2007.": ["июля 2007.", "шілде, 2007."],

    "The beginning of my story.": [
        "Начало моей истории.",
        "Менің тарихымның бастауы."
    ],

    "03 / IMAGINATION": [
        "03 / ВООБРАЖЕНИЕ",
        "03 / ҚИЯЛ"
    ],

    "What if?": ["А что, если?", "Ал егер ше?"],

    "Every fictional world begins with a question. Every project begins with an idea.": [
        "Каждый вымышленный мир начинается с вопроса. Каждый проект начинается с идеи.",
        "Әрбір қиял әлемі сұрақтан басталады. Әрбір жоба идеядан басталады."
    ],

    "04 / ADMIT ONE": [
        "04 / БИЛЕТ НА ОДНОГО",
        "04 / БІР АДАМҒА БИЛЕТ"
    ],

    "A ticket to another universe.": [
        "Билет в другую вселенную.",
        "Басқа ғаламға билет."
    ],

    "Fantasy, dystopia, time travel and stories that make me think.": [
        "Фэнтези, антиутопии, путешествия во времени и истории, заставляющие задуматься.",
        "Фэнтези, антиутопия, уақыт саяхаты және ойлануға жетелейтін оқиғалар."
    ],

    "ROW 07 · SEAT 23": [
        "РЯД 07 · МЕСТО 23",
        "07-ҚАТАР · 23-ОРЫН"
    ],

    "05 / POSTCARD": [
        "05 / ОТКРЫТКА",
        "05 / АШЫҚХАТ"
    ],

    "From Almaty, with love.": [
        "Из Алматы, с любовью.",
        "Алматыдан, махаббатпен."
    ],

    "Kazakhstan · 43° N": [
        "Казахстан · 43° с. ш.",
        "Қазақстан · 43° с. е."
    ],

    "Not everything about a person can fit into a résumé.": [
        "Не всё, что составляет личность человека, можно уместить в резюме.",
        "Адамның бүкіл болмысын түйіндемеге сыйғызу мүмкін емес."
    ],

    // ==================================
    // LETTER TO FUTURE SELF
    // ==================================

    "THE UNWRITTEN CHAPTER": [
        "НЕНАПИСАННАЯ ГЛАВА",
        "ЖАЗЫЛМАҒАН ТАРАУ"
    ],

    "The story continues.": [
        "История продолжается.",
        "Тарих жалғасуда."
    ],

    "My goal is to become an IT specialist and continue developing my technical and creative skills.": [
        "Моя цель — стать IT-специалистом и продолжать развивать технические и творческие навыки.",
        "Менің мақсатым — IT маманы болып, техникалық және шығармашылық дағдыларымды дамытуды жалғастыру."
    ],

    "A LETTER FOR TOMORROW": [
        "ПИСЬМО В ЗАВТРАШНИЙ ДЕНЬ",
        "ЕРТЕҢГІ КҮНГЕ ХАТ"
    ],

    "To the person I am becoming.": [
        "Той, которой я становлюсь.",
        "Болашақтағы өзіме."
    ],

    "Every story has an unwritten chapter. Open the envelope to discover mine.": [
        "У каждой истории есть ненаписанная глава. Откройте конверт, чтобы узнать мою.",
        "Әр тарихтың жазылмаған тарауы бар. Менікімен танысу үшін конвертті ашыңыз."
    ],

    "To my future self,": [
        "Себе в будущем,",
        "Болашақтағы өзіме,"
    ],

    "ALMATY · 2026": [
        "АЛМАТЫ · 2026",
        "АЛМАТЫ · 2026"
    ],

    "Dear future me,": [
        "Дорогая я из будущего,",
        "Қымбатты болашақтағы өзім,"
    ],

    "I hope you are still curious about the world. I hope you still find beauty in little things, get lost in fictional universes and feel excited whenever a new idea comes to life.": [
        "Надеюсь, ты всё ещё с любопытством смотришь на мир. Надеюсь, ты по-прежнему находишь красоту в мелочах, теряешься в вымышленных вселенных и радуешься каждой новой идее, которая воплощается в жизнь.",
        "Әлемге деген қызығушылығың әлі де сақталған деп үміттенемін. Кішкентай дүниелерден сұлулық тауып, қиял әлемдеріне еніп, әрбір жаңа идея жүзеге асқанда қуана білетініңе сенемін."
    ],

    "Right now, I am learning how to turn imagination into something real. Through technology, art, stories and the projects I create, I am slowly discovering the person I want to become.": [
        "Сейчас я учусь превращать воображение в реальность. Через технологии, искусство, истории и создаваемые проекты я постепенно открываю для себя человека, которым хочу стать.",
        "Қазір мен қиялды шындыққа айналдыруды үйреніп жүрмін. Технология, өнер, оқиғалар және өз жобаларым арқылы кім болғым келетінін біртіндеп түсініп келемін."
    ],

    "I hope you have become an IT specialist who creates meaningful things without losing the creative part of yourself.": [
        "Надеюсь, ты стала IT-специалистом, который создаёт значимые вещи, не теряя своей творческой стороны.",
        "Шығармашылық болмысыңды жоғалтпай, мағыналы дүниелер жасайтын IT маманы болғаныңа үміттенемін."
    ],

    "And wherever life takes you, remember that you do not have to have everything figured out. There will always be another chapter, another idea and another world to discover.": [
        "И куда бы ни привела тебя жизнь, помни: необязательно иметь ответы на все вопросы. Всегда будет ещё одна глава, ещё одна идея и ещё один мир, который предстоит открыть.",
        "Өмір сені қайда апарса да, барлық сұрақтың жауабын білу міндетті емес екенін ұмытпа. Алда әрдайым жаңа тарау, жаңа идея және ашылмаған әлем болады."
    ],

    "With love,": ["С любовью,", "Махаббатпен,"],
    "Akku.": ["Аққу.", "Аққу."],

    "Fold the letter ↑": [
        "Сложить письмо ↑",
        "Хатты бүктеу ↑"
    ],

    // ==================================
    // FOOTER AND INTERACTIVE CONTROLS
    // ==================================

    "© 2026 Baizakh Akku": [
        "© 2026 Байзах Аққу",
        "© 2026 Байзах Аққу"
    ],

    "This website does not use tracking services or collect personal information through forms. Language preferences are stored locally in your browser.": [
        "Этот сайт не использует сервисы отслеживания и не собирает персональные данные через формы. Языковые настройки сохраняются локально в вашем браузере.",
        "Бұл сайт бақылау сервистерін пайдаланбайды және формалар арқылы жеке деректерді жинамайды. Тіл параметрлері браузеріңізде жергілікті түрде сақталады."
    ],

    "Back to top ↑": ["Наверх ↑", "Жоғарыға ↑"],

    "Play": ["Воспроизвести", "Ойнату"],
    "Pause": ["Пауза", "Кідірту"],

    "Previous": ["Назад", "Алдыңғы"],
    "Next": ["Далее", "Келесі"],

    "‹ Previous": ["‹ Назад", "‹ Алдыңғы"],
    "Next ›": ["Далее ›", "Келесі ›"],

    "Previous screenshot": [
        "Предыдущий снимок",
        "Алдыңғы скриншот"
    ],

    "Next screenshot": [
        "Следующий снимок",
        "Келесі скриншот"
    ],

    "Enlarge screenshot": [
        "Увеличить снимок",
        "Скриншотты үлкейту"
    ],

    "Close screenshot": [
        "Закрыть снимок",
        "Скриншотты жабу"
    ],

    "Close artwork preview": [
        "Закрыть рисунок",
        "Суретті жабу"
    ],

    "Play graduation video": [
        "Воспроизвести видео выпускного",
        "Мектеп бітіру бейнесін ойнату"
    ],

    "Activate inversion protocol": [
        "Активировать протокол инверсии",
        "Инверсия хаттамасын іске қосу"
    ],

    "Inversion protocol": [
        "Протокол инверсии",
        "Инверсия хаттамасы"
    ],

    "Switch to day mode": [
        "Переключить на дневной режим",
        "Күндізгі режимге ауысу"
    ],

    "Switch to night mode": [
        "Переключить на ночной режим",
        "Түнгі режимге ауысу"
    ],

    "Open menu": ["Открыть меню", "Мәзірді ашу"],
    "Close": ["Закрыть", "Жабу"],
    "Volume": ["Громкость", "Дыбыс деңгейі"],
    "Previous track": ["Предыдущий трек", "Алдыңғы ән"],
    "Next track": ["Следующий трек", "Келесі ән"],
    "Open letter": ["Открыть письмо", "Хатты ашу"],
    "Music progress": ["Ход воспроизведения", "Ойнату барысы"]

};

// ==================================
// TRANSLATION ENGINE
// ==================================

const supportedLanguages = ["en", "ru", "kk"];

const normalize = text =>
    text.replace(/\s+/g, " ").trim();

const reverseDictionary = new Map();

Object.entries(dictionary).forEach(([english, values]) => {

    reverseDictionary.set(normalize(english), english);

    values.forEach(value => {
        if (!reverseDictionary.has(normalize(value))) {
            reverseDictionary.set(normalize(value), english);
        }
    });

});

let language = "en";

try {

    const saved = localStorage.getItem("akku-language");

    if (supportedLanguages.includes(saved)) {
        language = saved;
    }

} catch (error) {
    // English remains the default.
}

function translate(text, targetLanguage = language) {

    const normalized = normalize(text);

    const english = reverseDictionary.get(normalized);

    if (!english) {

        const screenshotMatch = normalized.match(
            /^View screenshot (\d+)$/
        );

        if (screenshotMatch) {

            if (targetLanguage === "ru") {
                return `Посмотреть снимок ${screenshotMatch[1]}`;
            }

            if (targetLanguage === "kk") {
                return `${screenshotMatch[1]}-скриншотты көру`;
            }

        }

        return text;

    }

    if (targetLanguage === "en") {
        return english;
    }

    return dictionary[english][targetLanguage === "ru" ? 0 : 1];

}

const textSources = new WeakMap();
const attributeSources = new WeakMap();

function translateTextNode(node) {

    if (!node.parentElement) return;

    if (node.parentElement.closest(
        "script, style, noscript, textarea, code, pre"
    )) return;

    const current = node.nodeValue;

    if (!current || !current.trim()) return;

    let record = textSources.get(node);

    if (!record || current !== record.last) {

        record = {
            original: current,
            last: current
        };

    }

    const translated = translate(record.original);

    const leading = record.original.match(/^\s*/)[0];
    const trailing = record.original.match(/\s*$/)[0];

    const result = translated === record.original
        ? record.original
        : leading + translated.trim() + trailing;

    record.last = result;

    textSources.set(node, record);

    if (current !== result) {
        node.nodeValue = result;
    }

}

function translateAttributes(element) {

    const attributes = [
        "aria-label",
        "title",
        "alt",
        "placeholder"
    ];

    let records = attributeSources.get(element);

    if (!records) {

        records = {};

        attributeSources.set(element, records);

    }

    attributes.forEach(attribute => {

        if (!element.hasAttribute(attribute)) return;

        const current = element.getAttribute(attribute);

        let record = records[attribute];

        if (!record || current !== record.last) {

            record = {
                original: current,
                last: current
            };

        }

        const result = translate(record.original);

        record.last = result;

        records[attribute] = record;

        if (current !== result) {
            element.setAttribute(attribute, result);
        }

    });

}

function translateTree(root) {

    if (root.nodeType === Node.TEXT_NODE) {

        translateTextNode(root);

        return;

    }

    if (root.nodeType !== Node.ELEMENT_NODE) return;

    translateAttributes(root);

    root.querySelectorAll(
        "[aria-label], [title], [alt], [placeholder]"
    ).forEach(translateAttributes);

    const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT
    );

    while (walker.nextNode()) {
        translateTextNode(walker.currentNode);
    }

}

function updateHero() {

    const first = document.querySelector(
        '[data-i18n="heroTitle1"]'
    );

    const second = document.querySelector(
        '[data-i18n="heroTitle2"]'
    );

    const caption = document.querySelector(".art-caption");

    const night =
        document.documentElement.dataset.theme === "night";

    const titles = {

        en: {
            first: "The Art of",
            day: "Becoming.",
            night: "Dreaming."
        },

        ru: {
            first: "Искусство",
            day: "становления.",
            night: "мечтать."
        },

        kk: {
            first: night ? "Армандау" : "Қалыптасу",
            day: "өнері.",
            night: "өнері."
        }

    };

    const title = titles[language];

    if (first && first.textContent !== title.first) {
        first.textContent = title.first;
    }

    const secondText = night ? title.night : title.day;

    if (second && second.textContent !== secondText) {
        second.textContent = secondText;
    }

    if (caption) {

        const text = translate(
            night
                ? "FIG. 01 — DREAMING"
                : "FIG. 01 — BECOMING"
        );

        if (caption.textContent !== text) {
            caption.textContent = text;
        }

    }

}

function updateLanguageButtons() {

    document.querySelectorAll("[data-lang]").forEach(button => {

        const active = button.dataset.lang === language;

        button.classList.toggle("language-active", active);

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    });

}

let observer;

function applyLanguage(nextLanguage) {

    if (!supportedLanguages.includes(nextLanguage)) return;

    language = nextLanguage;

    document.documentElement.lang = language;

    if (observer) observer.disconnect();

    translateTree(document.documentElement);

    updateHero();

    updateLanguageButtons();

    document.title = translate(
        "The Art of Becoming — Baizakh Akku"
    );

    try {

        localStorage.setItem(
            "akku-language",
            language
        );

    } catch (error) {
        // Language switching still works.
    }

    observeChanges();

    document.dispatchEvent(
        new CustomEvent("portfolio-language-change", {
            detail: { language }
        })
    );

}

function observeChanges() {

    if (!observer) return;

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: [
            "aria-label",
            "title",
            "alt",
            "placeholder",
            "data-theme"
        ]
    });

}

function initialize() {

    observer = new MutationObserver(mutations => {

        observer.disconnect();

        let themeChanged = false;

        mutations.forEach(mutation => {

            if (mutation.type === "characterData") {

                translateTextNode(mutation.target);

            }

            if (mutation.type === "childList") {

                mutation.addedNodes.forEach(translateTree);

            }

            if (mutation.type === "attributes") {

                if (mutation.attributeName === "data-theme") {

                    themeChanged = true;

                } else {

                    translateAttributes(mutation.target);

                }

            }

        });

        if (themeChanged) updateHero();

        observeChanges();

    });

    document.querySelectorAll("[data-lang]").forEach(button => {

        button.addEventListener("click", () => {

            applyLanguage(button.dataset.lang);

        });

    });

    applyLanguage(language);

}

window.portfolioI18n = {
    translate,
    setLanguage: applyLanguage,
    getLanguage: () => language,
    updateHero
};

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initialize);

} else {

    initialize();

}

})();

