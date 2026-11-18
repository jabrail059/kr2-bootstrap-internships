'use strict';

const jobs = [
  {
    id: 'go-backend', title: 'Стажёр Go-разработчик', company: 'ТехЛайн', initials: 'ТЛ', logo: 'ruby',
    city: 'Москва', salary: 75000, salaryText: 'от 75 000 ₽ на руки', direction: 'Backend', format: 'Гибрид',
    posted: 'Сегодня', employment: 'Полная занятость', experience: 'Без опыта',
    description: 'Команда платформенных сервисов ищет начинающего Go-разработчика. Будешь помогать развивать внутренние API и сервисы, работающие под высокой нагрузкой.',
    duties: ['Разрабатывать и поддерживать REST API на Go.', 'Работать с PostgreSQL и писать простые SQL-запросы.', 'Участвовать в код-ревью и обсуждениях технических решений.'],
    requirements: ['Базовые знания Go и HTTP.', 'Понимание SQL и принципов работы реляционных баз данных.', 'Умение пользоваться Git и желание разбираться в чужом коде.'],
    conditions: ['Наставник и регулярная обратная связь.', 'Гибридный формат: офис 2-3 дня в неделю.', 'Гибкое начало рабочего дня.'],
    skills: ['Go', 'PostgreSQL', 'Git']
  },
  {
    id: 'frontend', title: 'Frontend-разработчик (стажёр)', company: 'PixelWorks', initials: 'PW', logo: 'violet',
    city: 'Удалённо', salary: 55000, salaryText: 'от 55 000 ₽ на руки', direction: 'Frontend', format: 'Удалённо',
    posted: 'Сегодня', employment: 'Частичная занятость', experience: 'Без опыта',
    description: 'Развиваем интерфейсы для сервисов малого бизнеса. Ищем человека, который хочет перейти от личных проектов к работе в продуктовой команде.',
    duties: ['Верстать адаптивные страницы по макетам.', 'Дорабатывать компоненты интерфейса.', 'Проверять отображение страниц на разных устройствах.'],
    requirements: ['Хорошая база HTML, CSS и JavaScript.', 'Знакомство с Git.', 'Понимание Flexbox и Grid.'],
    conditions: ['Удалённая работа.', 'Занятость от 20 часов в неделю.', 'Помощь опытного frontend-разработчика.'],
    skills: ['JavaScript', 'HTML', 'CSS']
  },
  {
    id: 'qa', title: 'Стажёр по тестированию ПО', company: 'КодЛаб', initials: 'КЛ', logo: 'mint',
    city: 'Казань', salary: 45000, salaryText: 'от 45 000 ₽ на руки', direction: 'QA', format: 'Офис',
    posted: 'Вчера', employment: 'Полная занятость', experience: 'Без опыта',
    description: 'Усиливаем команду качества. Предстоит проверять новые функции веб-приложений и помогать команде выпускать стабильные версии.',
    duties: ['Составлять чек-листы и тест-кейсы.', 'Проводить ручное тестирование.', 'Описывать найденные ошибки в баг-трекере.'],
    requirements: ['Представление о жизненном цикле разработки.', 'Внимание к деталям.', 'Готовность изучать DevTools и API-тестирование.'],
    conditions: ['Работа в офисе с гибким началом дня.', 'Обучение на реальных задачах.', 'Возможность перейти в автоматизацию тестирования.'],
    skills: ['Тест-кейсы', 'DevTools', 'API']
  },
  {
    id: 'data', title: 'Младший аналитик данных', company: 'DataNorth', initials: 'DN', logo: 'blue',
    city: 'Санкт-Петербург', salary: 65000, salaryText: 'от 65 000 ₽ на руки', direction: 'Data', format: 'Гибрид',
    posted: 'Вчера', employment: 'Полная занятость', experience: 'Без опыта',
    description: 'Ищем аналитика на стартовую позицию: много данных, понятные бизнес-задачи и опытная команда рядом.',
    duties: ['Подготавливать отчёты и визуализации.', 'Писать SQL-запросы для выгрузки данных.', 'Находить причины изменений продуктовых метрик.'],
    requirements: ['Основы SQL.', 'Уверенное владение электронными таблицами.', 'Интерес к аналитике и работе с числами.'],
    conditions: ['Гибридный график.', 'Обучение аналитическим инструментам.', 'Внутренние встречи и обмен знаниями.'],
    skills: ['SQL', 'Excel', 'Python']
  },
  {
    id: 'python', title: 'Python Backend Intern', company: 'CloudStep', initials: 'CS', logo: 'orange',
    city: 'Москва', salary: 70000, salaryText: 'от 70 000 ₽ на руки', direction: 'Backend', format: 'Гибрид',
    posted: '2 дня назад', employment: 'Полная занятость', experience: 'Без опыта',
    description: 'Присоединяйся к разработке веб-сервисов и интеграций. Погрузишься в API, базы данных и тестирование.',
    duties: ['Разрабатывать обработчики API.', 'Писать небольшие интеграционные тесты.', 'Участвовать в исправлении ошибок сервиса.'],
    requirements: ['Уверенные основы Python.', 'Знакомство с HTTP.', 'Общее понимание SQL.'],
    conditions: ['Гибридный формат.', 'Наставничество в первые месяцы.', 'Задачи с постепенным ростом сложности.'],
    skills: ['Python', 'REST API', 'SQL']
  },
  {
    id: 'design', title: 'Стажёр UX/UI-дизайнер', company: 'Forma Studio', initials: 'FS', logo: 'lilac',
    city: 'Удалённо', salary: 40000, salaryText: 'от 40 000 ₽ на руки', direction: 'Design', format: 'Удалённо',
    posted: '2 дня назад', employment: 'Частичная занятость', experience: 'Без опыта',
    description: 'Помогай продуктовой команде создавать понятные и аккуратные интерфейсы для веб-приложений.',
    duties: ['Собирать простые макеты в Figma.', 'Готовить варианты компонентов и состояний.', 'Помогать с дизайн-ревью.'],
    requirements: ['Базовое владение Figma.', 'Понимание композиции и типографики.', 'Портфолио с несколькими работами.'],
    conditions: ['Удалённый формат.', 'Гибкая занятость от 20 часов.', 'Обратная связь по каждому макету.'],
    skills: ['Figma', 'UI', 'UX']
  },
  {
    id: 'java', title: 'Junior Java Developer / стажёр', company: 'Сфера ИТ', initials: 'СИ', logo: 'slate',
    city: 'Екатеринбург', salary: 60000, salaryText: 'от 60 000 ₽ на руки', direction: 'Backend', format: 'Офис',
    posted: '3 дня назад', employment: 'Полная занятость', experience: 'Без опыта',
    description: 'Разрабатываем внутренние сервисы для автоматизации бизнес-процессов. Нужен разработчик с хорошей базой Java.',
    duties: ['Писать серверную логику на Java.', 'Разбираться с существующим кодом.', 'Создавать простые тесты и SQL-запросы.'],
    requirements: ['Знание основ Java и ООП.', 'Начальные знания SQL.', 'Интерес к серверной разработке.'],
    conditions: ['Офис рядом с метро.', 'Работа в паре с наставником.', 'Внутренние технические встречи.'],
    skills: ['Java', 'ООП', 'SQL']
  },
  {
    id: 'ml', title: 'Стажёр Machine Learning', company: 'NeuroPoint', initials: 'NP', logo: 'teal',
    city: 'Москва', salary: 85000, salaryText: 'от 85 000 ₽ на руки', direction: 'Data', format: 'Гибрид',
    posted: '3 дня назад', employment: 'Полная занятость', experience: 'Без опыта',
    description: 'Проводим эксперименты с ML-моделями для прикладных задач классификации и рекомендаций.',
    duties: ['Подготавливать выборки данных.', 'Обучать и оценивать базовые модели.', 'Фиксировать результаты экспериментов.'],
    requirements: ['Python и NumPy/Pandas.', 'Основы линейной алгебры и статистики.', 'Понимание обучения моделей.'],
    conditions: ['Гибридная работа.', 'Возможность использовать выделенные вычислительные ресурсы.', 'Поддержка ML-инженеров.'],
    skills: ['Python', 'Pandas', 'ML']
  },
  {
    id: 'devops', title: 'Стажёр DevOps-инженер', company: 'InfraLab', initials: 'IL', logo: 'indigo',
    city: 'Новосибирск', salary: 55000, salaryText: 'от 55 000 ₽ на руки', direction: 'DevOps', format: 'Удалённо',
    posted: '4 дня назад', employment: 'Частичная занятость', experience: 'Без опыта',
    description: 'Поможешь команде автоматизировать сборку и развёртывание сервисов, работать с контейнерами и системами мониторинга.',
    duties: ['Поддерживать CI-пайплайны.', 'Собирать Docker-образы.', 'Помогать с настройкой мониторинга.'],
    requirements: ['Уверенное пользование Linux.', 'Основы Docker и Git.', 'Знакомство с Bash.'],
    conditions: ['Удалённая работа.', 'Помощь наставника.', 'Внутреннее обучение инфраструктуре.'],
    skills: ['Linux', 'Docker', 'Git']
  },
  {
    id: 'react', title: 'Стажёр React-разработчик', company: 'BrightApps', initials: 'BA', logo: 'orange',
    city: 'Москва', salary: 65000, salaryText: 'от 65 000 ₽ на руки', direction: 'Frontend', format: 'Гибрид',
    posted: 'Сегодня', employment: 'Частичная занятость', experience: 'Без опыта',
    description: 'Развиваем личные кабинеты для онлайн-сервисов. Поможешь команде создавать новые разделы и поддерживать библиотеку компонентов.',
    duties: ['Разрабатывать компоненты интерфейса на React.', 'Дорабатывать формы и списки по макетам.', 'Исправлять замечания после тестирования.'],
    requirements: ['JavaScript и основы React.', 'Понимание работы HTTP-запросов.', 'Умение пользоваться Git.'],
    conditions: ['Наставник с первого дня.', 'Гибридный график.', 'Задачи для роста до junior-разработчика.'],
    skills: ['React', 'JavaScript', 'Git']
  },
  {
    id: 'android', title: 'Стажёр Android-разработчик', company: 'MobileCore', initials: 'MC', logo: 'teal',
    city: 'Казань', salary: 65000, salaryText: 'от 65 000 ₽ на руки', direction: 'Frontend', format: 'Офис',
    posted: 'Сегодня', employment: 'Полная занятость', experience: 'Без опыта',
    description: 'Присоединяйся к мобильной команде: будем разрабатывать экраны Android-приложения и разбираться в пользовательских сценариях.',
    duties: ['Разрабатывать несложные экраны на Kotlin.', 'Исправлять ошибки и проверять работу приложения.', 'Участвовать в планировании задач.'],
    requirements: ['Основы Kotlin.', 'Знакомство с Android Studio.', 'Желание разбираться в архитектуре мобильных приложений.'],
    conditions: ['Работа рядом с командой разработки.', 'Помощь наставника.', 'Регулярный разбор выполненных задач.'],
    skills: ['Kotlin', 'Android', 'Git']
  },
  {
    id: 'product-analyst', title: 'Стажёр продуктовый аналитик', company: 'MetricFlow', initials: 'MF', logo: 'indigo',
    city: 'Санкт-Петербург', salary: 62000, salaryText: 'от 62 000 ₽ на руки', direction: 'Data', format: 'Гибрид',
    posted: 'Вчера', employment: 'Полная занятость', experience: 'Без опыта',
    description: 'Ищем начинающего аналитика, который любит задавать вопросы к данным и объяснять результаты команде продукта.',
    duties: ['Собирать продуктовые метрики в дашборды.', 'Писать SQL-запросы.', 'Помогать оценивать результаты экспериментов.'],
    requirements: ['Основы SQL.', 'Умение работать с таблицами.', 'Интерес к статистике и продуктовым метрикам.'],
    conditions: ['Гибридная работа.', 'Помощь опытных аналитиков.', 'Доступ к внутренним курсам.'],
    skills: ['SQL', 'Python', 'Метрики']
  },
  {
    id: 'cpp', title: 'Стажёр C++ разработчик', company: 'VectorSoft', initials: 'VS', logo: 'blue',
    city: 'Новосибирск', salary: 60000, salaryText: 'от 60 000 ₽ на руки', direction: 'Backend', format: 'Офис',
    posted: 'Вчера', employment: 'Полная занятость', experience: 'Без опыта',
    description: 'Команда системного ПО приглашает стажёра, которому интересно писать быстрый и аккуратный код на C++.',
    duties: ['Разрабатывать небольшие модули C++.', 'Писать модульные тесты.', 'Разбираться с профилированием и исправлением ошибок.'],
    requirements: ['Уверенные основы C++.', 'Знание базовых структур данных.', 'Понимание принципов работы с памятью.'],
    conditions: ['Техническое наставничество.', 'Практика на действующем продукте.', 'Внутренние код-ревью.'],
    skills: ['C++', 'STL', 'Алгоритмы']
  },
  {
    id: 'support', title: 'Стажёр технической поддержки', company: 'HelpBridge', initials: 'HB', logo: 'mint',
    city: 'Екатеринбург', salary: 50000, salaryText: 'от 50 000 ₽ на руки', direction: 'QA', format: 'Гибрид',
    posted: '2 дня назад', employment: 'Полная занятость', experience: 'Без опыта',
    description: 'Поможешь находить причины технических проблем и передавать разработчикам точные описания ошибок.',
    duties: ['Разбирать обращения пользователей.', 'Воспроизводить ошибки и собирать логи.', 'Обновлять базу знаний.'],
    requirements: ['Базовое понимание веб-технологий.', 'Умение логично описывать проблему.', 'Готовность изучать SQL и инструменты диагностики.'],
    conditions: ['Гибридный график.', 'Понятная программа обучения.', 'Возможность развиваться в QA или администрировании.'],
    skills: ['Linux', 'SQL', 'Поддержка']
  },
  {
    id: 'security', title: 'Стажёр по информационной безопасности', company: 'SecurePath', initials: 'SP', logo: 'slate',
    city: 'Москва', salary: 70000, salaryText: 'от 70 000 ₽ на руки', direction: 'DevOps', format: 'Гибрид',
    posted: '2 дня назад', employment: 'Полная занятость', experience: 'Без опыта',
    description: 'Команда безопасности ищет начинающего специалиста для анализа событий и проверки настроек корпоративных сервисов.',
    duties: ['Анализировать события информационной безопасности.', 'Проверять настройки доступов.', 'Помогать с документацией и отчётами.'],
    requirements: ['Основы сетей и Linux.', 'Понимание HTTP и TCP/IP.', 'Аккуратность в работе с данными.'],
    conditions: ['Обучение под руководством инженера.', 'Гибридный формат.', 'Поддержка профессиональной сертификации.'],
    skills: ['Linux', 'Сети', 'Безопасность']
  }

];


const employerRatings = {
  "go-backend": {
    "score": 4.8,
    "count": 42,
    "reviews": [
      {
        "name": "Михаил",
        "role": "Бывший стажёр, Backend",
        "score": 5,
        "text": "На старте дали небольшие задачи по API и быстро подключили к ревью. Если возникал вопрос, наставник помогал разобраться, а не просто присылал готовое решение."
      },
      {
        "name": "Анна",
        "role": "Младший разработчик",
        "score": 4,
        "text": "Команда спокойная, процессы понятные. Поначалу много времени уходило на знакомство с кодовой базой, зато после первого месяца задачи стали заметно интереснее."
      }
    ]
  },
  "frontend": {
    "score": 4.7,
    "count": 36,
    "reviews": [
      {
        "name": "Екатерина",
        "role": "Frontend-разработчик",
        "score": 5,
        "text": "Хорошее место, чтобы набраться опыта с React и вёрсткой. Дизайн-макеты аккуратные, по задачам регулярно дают обратную связь."
      },
      {
        "name": "Денис",
        "role": "Бывший стажёр",
        "score": 4,
        "text": "Удалённый формат удобный, но важно самостоятельно планировать время. На вопросы отвечают быстро, особенно если заранее описать проблему."
      }
    ]
  },
  "qa": {
    "score": 4.6,
    "count": 31,
    "reviews": [
      {
        "name": "Мария",
        "role": "QA-инженер",
        "score": 5,
        "text": "На стажировке много практики с тест-кейсами и API. Команда объясняет, почему именно этот сценарий нужно проверить."
      },
      {
        "name": "Руслан",
        "role": "Бывший стажёр, QA",
        "score": 4,
        "text": "В начале было непросто привыкнуть к большому количеству проверок. Помогли чек-листы и поддержка старших коллег."
      }
    ]
  },
  "data": {
    "score": 4.8,
    "count": 55,
    "reviews": [
      {
        "name": "Полина",
        "role": "Аналитик данных",
        "score": 5,
        "text": "Дают работать с настоящими метриками и обсуждать выводы с продуктовой командой. Хороший опыт для первого шага в аналитике."
      },
      {
        "name": "Илья",
        "role": "Бывший стажёр",
        "score": 4,
        "text": "Много SQL и отчётности, иногда задачи срочные. Зато быстро понимаешь, как устроена работа с данными в компании."
      }
    ]
  },
  "python": {
    "score": 4.5,
    "count": 27,
    "reviews": [
      {
        "name": "Артём",
        "role": "Backend-разработчик",
        "score": 5,
        "text": "Небольшая команда, поэтому сразу видно результат своей работы. Мне понравились подробные код-ревью и подход к тестам."
      },
      {
        "name": "София",
        "role": "Бывший стажёр",
        "score": 4,
        "text": "Первое время задачи казались простыми, но со временем доверили интеграции и работу с базой. Удобно, что есть наставник."
      }
    ]
  },
  "design": {
    "score": 4.9,
    "count": 24,
    "reviews": [
      {
        "name": "Вероника",
        "role": "UI-дизайнер",
        "score": 5,
        "text": "На каждую работу дают конкретные комментарии. Особенно помогло то, что макеты обсуждают вместе с разработчиками."
      },
      {
        "name": "Лев",
        "role": "Бывший стажёр, дизайн",
        "score": 5,
        "text": "Хороший старт для портфолио: за несколько месяцев собрал несколько законченных кейсов. Темп ровный, общение уважительное."
      }
    ]
  },
  "java": {
    "score": 4.4,
    "count": 18,
    "reviews": [
      {
        "name": "Егор",
        "role": "Java-разработчик",
        "score": 4,
        "text": "Понравились технические обсуждения и помощь наставника. Задач много, но сложность растёт постепенно."
      },
      {
        "name": "Ольга",
        "role": "Бывший стажёр",
        "score": 4,
        "text": "Сначала пришлось подтянуть SQL, зато после этого стало проще ориентироваться в сервисах и задачах."
      }
    ]
  },
  "ml": {
    "score": 4.8,
    "count": 61,
    "reviews": [
      {
        "name": "Никита",
        "role": "ML-инженер",
        "score": 5,
        "text": "Можно обсуждать идеи экспериментов и задавать вопросы по метрикам. Особенно ценно, что результаты оформляют и разбирают вместе."
      },
      {
        "name": "Алина",
        "role": "Бывший стажёр, Data Science",
        "score": 4,
        "text": "Для входа нужны сильные основы Python и математики. Зато работа интересная и быстро появляется понимание полного ML-процесса."
      }
    ]
  },
  "devops": {
    "score": 4.6,
    "count": 33,
    "reviews": [
      {
        "name": "Дмитрий",
        "role": "DevOps-инженер",
        "score": 5,
        "text": "С первого месяца работал с Docker и пайплайнами под присмотром наставника. Документация внутри команды очень помогает."
      },
      {
        "name": "Кира",
        "role": "Бывший стажёр",
        "score": 4,
        "text": "Много новых инструментов, поэтому поначалу было трудно. Коллеги помогали разбираться с Linux и CI, без лишней спешки."
      }
    ]
  },
  "react": {
    "score": 4.7,
    "count": 29,
    "reviews": [
      {
        "name": "Глеб",
        "role": "Frontend-разработчик",
        "score": 5,
        "text": "Удобный процесс задач и понятные требования к компонентам. Новичков не оставляют один на один с большим тикетом."
      },
      {
        "name": "Дарья",
        "role": "Бывший стажёр",
        "score": 4,
        "text": "Хорошая практика React и работа с формами. Иногда ревью занимает время, зато замечания реально помогают улучшить код."
      }
    ]
  },
  "android": {
    "score": 4.5,
    "count": 22,
    "reviews": [
      {
        "name": "Арсений",
        "role": "Android-разработчик",
        "score": 5,
        "text": "Разбирали вместе пользовательские сценарии и ошибки приложения. Помогло лучше понять не только Kotlin, но и устройство продукта."
      },
      {
        "name": "Валерия",
        "role": "Бывший стажёр",
        "score": 4,
        "text": "Задачи практические, атмосфера рабочая. Советую заранее повторить основы Android Studio и работы с Git."
      }
    ]
  },
  "product-analyst": {
    "score": 4.7,
    "count": 44,
    "reviews": [
      {
        "name": "Олеся",
        "role": "Продуктовый аналитик",
        "score": 5,
        "text": "Есть возможность не только строить отчёты, но и обсуждать, что меняется в продукте. Для старта это особенно полезно."
      },
      {
        "name": "Степан",
        "role": "Бывший стажёр",
        "score": 4,
        "text": "SQL используется почти каждый день. Дают время разобраться, но инициативу и самостоятельность очень ценят."
      }
    ]
  },
  "cpp": {
    "score": 4.4,
    "count": 17,
    "reviews": [
      {
        "name": "Фёдор",
        "role": "Разработчик C++",
        "score": 4,
        "text": "Нравится серьёзное отношение к качеству кода и тестам. Тем, кто хочет разобраться в системной разработке, будет интересно."
      },
      {
        "name": "Анастасия",
        "role": "Бывший стажёр",
        "score": 4,
        "text": "Первые недели были насыщенными, много нового про память и инструменты сборки. Наставник помог адаптироваться."
      }
    ]
  },
  "support": {
    "score": 4.5,
    "count": 26,
    "reviews": [
      {
        "name": "Влад",
        "role": "Специалист поддержки",
        "score": 5,
        "text": "Быстро освоил работу с логами и обращениями. Коллеги помогают понять причину проблемы, а не только закрыть заявку."
      },
      {
        "name": "Наталья",
        "role": "Бывший стажёр",
        "score": 4,
        "text": "Хорошо подходят тем, кто любит искать причины ошибок. Важны терпение и аккуратные описания для разработчиков."
      }
    ]
  },
  "security": {
    "score": 4.7,
    "count": 38,
    "reviews": [
      {
        "name": "Павел",
        "role": "Инженер ИБ",
        "score": 5,
        "text": "Стажёрам показывают, как анализируют события и оформляют результаты. Было много полезных практических разборов."
      },
      {
        "name": "Арина",
        "role": "Бывший стажёр, ИБ",
        "score": 4,
        "text": "Многое связано с сетями и Linux. Если уже есть база, можно довольно быстро подключиться к интересным задачам."
      }
    ]
  }
};

const one = (selector, root = document) => root.querySelector(selector);
const many = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const jobLink = (job, hash = '') => `vacancy.html?id=${encodeURIComponent(job.id)}${hash}`;

// Избранное, сравнение, профиль и история откликов хранятся на устройстве пользователя.
const STORAGE_KEYS = {
  favorites: 'fastjob:v1:favorites',
  compare: 'fastjob:v1:compare',
  profile: 'fastjob:v1:profile',
  applications: 'fastjob:v1:applications'
};
const MAX_COMPARE = 3;
const CATALOG_PAGE_SIZE = 5;

function readStored(key, fallback) {
  try {
    const value = localStorage.getItem(STORAGE_KEYS[key]);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    return fallback;
  }
}

function writeStored(key, value) {
  try {
    localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(value));
    return true;
  } catch (error) {
    notify('Не удалось сохранить изменения в браузере. Проверь настройки хранения данных.');
    return false;
  }
}

function validIds(items) {
  if (!Array.isArray(items)) return [];
  const set = new Set();
  for (const id of items) {
    if (typeof id === 'string' && jobs.some(job => job.id === id)) set.add(id);
  }
  return [...set];
}

function favoriteIds() { return validIds(readStored('favorites', [])); }
function comparisonIds() { return validIds(readStored('compare', [])); }
function applicationItems() {
  const value = readStored('applications', []);
  if (!Array.isArray(value)) return [];
  return value.filter(item => item && typeof item.jobId === 'string' && jobs.some(job => job.id === item.jobId) && typeof item.date === 'string');
}

function savedProfile() {
  const data = readStored('profile', null);
  return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
}

let noticeTimer;
function notify(message) {
  let element = one('#siteNotice');
  if (!element) {
    element = document.createElement('div');
    element.id = 'siteNotice';
    element.className = 'site-notice';
    element.setAttribute('role', 'status');
    element.setAttribute('aria-live', 'polite');
    document.body.appendChild(element);
  }
  element.textContent = message;
  element.classList.add('is-visible');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => element.classList.remove('is-visible'), 3200);
}

function favoriteButton(job) {
  const isSaved = favoriteIds().includes(job.id);
  return `<button type="button" class="btn btn-outline-secondary btn-sm save-button${isSaved ? ' is-active' : ''}" data-favorite-id="${job.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Убрать из избранного' : 'Добавить в избранное'}: ${escapeHTML(job.title)}">${isSaved ? '♥ В избранном' : '♡ В избранное'}</button>`;
}

function compareButton(job) {
  const selected = comparisonIds().includes(job.id);
  return `<button type="button" class="btn btn-outline-secondary btn-sm compare-button${selected ? ' is-active' : ''}" data-compare-id="${job.id}" aria-pressed="${selected}">${selected ? '✓ В сравнении' : '⇄ Сравнить'}</button>`;
}

// Панель сравнения показывается только после добавления вакансии.
// Повторное добавление продлевает её показ ещё на 10 секунд.
let comparisonDockVisible = false;
let comparisonDockTimer;

function showComparisonDockTemporarily() {
  clearTimeout(comparisonDockTimer);
  comparisonDockVisible = true;
  updateSavedButtons();
  comparisonDockTimer = setTimeout(() => {
    comparisonDockVisible = false;
    updateSavedButtons();
  }, 10000);
}

function updateSavedButtons() {
  const favorites = favoriteIds();
  const compared = comparisonIds();
  many('[data-favorite-id]').forEach(button => {
    const selected = favorites.includes(button.dataset.favoriteId);
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.textContent = selected ? '♥ В избранном' : '♡ В избранное';
    const job = jobs.find(item => item.id === button.dataset.favoriteId);
    if (job) button.setAttribute('aria-label', `${selected ? 'Убрать из избранного' : 'Добавить в избранное'}: ${job.title}`);
  });
  many('[data-compare-id]').forEach(button => {
    const selected = compared.includes(button.dataset.compareId);
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.textContent = selected ? '✓ В сравнении' : '⇄ Сравнить';
  });
  many('[data-favorites-count]').forEach(node => {
    node.textContent = String(favorites.length);
    node.hidden = favorites.length === 0;
  });
  const dock = one('#comparisonDock');
  if (dock) {
    dock.hidden = !comparisonDockVisible || compared.length === 0 || Boolean(one('#compareTable'));
    const count = one('#comparisonDockCount');
    if (count) count.textContent = String(compared.length);
  }
  const profileFavorites = one('#profileFavoriteCount');
  if (profileFavorites) profileFavorites.textContent = String(favorites.length);
  const profileApplications = one('#profileApplicationCount');
  if (profileApplications) profileApplications.textContent = String(applicationItems().length);
}

function initSavedActions() {
  const dock = document.createElement('div');
  dock.id = 'comparisonDock';
  dock.className = 'comparison-dock';
  dock.innerHTML = '<span>В сравнении <strong id="comparisonDockCount">0</strong> из 3</span><a href="compare.html" class="btn btn-primary btn-sm">Сравнить</a>';
  dock.hidden = true;
  document.body.appendChild(dock);
  updateSavedButtons();

  document.addEventListener('click', event => {
    const favorite = event.target.closest('[data-favorite-id]');
    const compare = event.target.closest('[data-compare-id]');
    const erase = event.target.closest('[data-delete-application]');
    if (favorite) {
      const id = favorite.dataset.favoriteId;
      if (!jobs.some(job => job.id === id)) return;
      const ids = favoriteIds();
      const selected = ids.includes(id);
      if (writeStored('favorites', selected ? ids.filter(x => x !== id) : [...ids, id])) {
        updateSavedButtons();
        renderFavorites();
        notify(selected ? 'Вакансия убрана из избранного' : 'Вакансия добавлена в избранное');
      }
    } else if (compare) {
      const id = compare.dataset.compareId;
      if (!jobs.some(job => job.id === id)) return;
      const ids = comparisonIds();
      const selected = ids.includes(id);
      if (!selected && ids.length >= MAX_COMPARE) {
        notify('Можно сравнить не больше трёх вакансий. Убери одну из выбранных.');
        return;
      }
      if (writeStored('compare', selected ? ids.filter(x => x !== id) : [...ids, id])) {
        renderCompare();
        updateSavedButtons();
        if (!selected) showComparisonDockTemporarily();
        notify(selected ? 'Вакансия убрана из сравнения' : 'Вакансия добавлена к сравнению');
      }
    } else if (erase) {
      const jobId = erase.dataset.deleteApplication;
      if (writeStored('applications', applicationItems().filter(item => item.jobId !== jobId))) {
        renderApplications();
        updateSavedButtons();
        notify('Запись удалена из истории откликов');
      }
    }
  });
  window.addEventListener('storage', () => {
    renderFavorites(); renderCompare(); renderApplications(); updateSavedButtons();
  });
}

function renderFavorites() {
  const target = one('#favoritesList');
  if (!target) return;
  const favorites = favoriteIds().map(id => jobs.find(job => job.id === id)).filter(Boolean);
  target.innerHTML = favorites.map(job => `<div class="col-12 col-lg-6">${jobCard(job, true)}</div>`).join('');
  one('#favoritesEmpty').hidden = favorites.length !== 0;
  one('#favoritesSummary').textContent = favorites.length ? `${favorites.length} ${plural(favorites.length, ['вакансия сохранена', 'вакансии сохранены', 'вакансий сохранено'])}` : '';
  updateSavedButtons();
}

function renderCompare() {
  const table = one('#compareTable');
  if (!table) return;
  const selected = comparisonIds().map(id => jobs.find(job => job.id === id)).filter(Boolean);
  one('#compareEmpty').hidden = selected.length !== 0;
  one('#compareContent').hidden = selected.length === 0;
  if (!selected.length) { table.innerHTML = ''; return; }
  one('#compareHint').textContent = selected.length < 2 ? 'Добавь ещё одну вакансию, чтобы увидеть отличия.' : `${selected.length} ${plural(selected.length, ['вакансия', 'вакансии', 'вакансий'])} для сравнения`;
  const cells = (fn) => selected.map(job => `<td>${fn(job)}</td>`).join('');
  const row = (title, fn) => `<tr><th scope="row">${title}</th>${cells(fn)}</tr>`;
  table.innerHTML = `<thead><tr><th scope="col">Параметры</th>${selected.map(job => `<th scope="col"><div class="comparison-company">${escapeHTML(job.company)}</div><a class="comparison-job-link" href="${jobLink(job)}">${escapeHTML(job.title)}</a><div class="mt-3"><button class="btn btn-outline-secondary btn-sm" type="button" data-compare-id="${job.id}">Убрать</button></div></th>`).join('')}</tr></thead><tbody>
    ${row('Зарплата', job => `<strong>${escapeHTML(job.salaryText)}</strong>`)}
    ${row('Город', job => escapeHTML(job.city))}
    ${row('Формат', job => escapeHTML(job.format))}
    ${row('Направление', job => escapeHTML(job.direction))}
    ${row('Занятость', job => escapeHTML(job.employment))}
    ${row('Рейтинг', job => `<span class="review-card__stars">★</span> ${employerRatings[job.id].score.toFixed(1)}`)}
    ${row('Ключевые навыки', job => escapeHTML(job.skills.join(', ')))}
    ${row('Требования', job => `<ul class="comparison-list">${job.requirements.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`)}
    ${row('Условия', job => `<ul class="comparison-list">${job.conditions.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`)}
    ${row('Действие', job => `<a class="btn btn-primary btn-sm" href="${jobLink(job, '#apply')}">Откликнуться</a>`)}
  </tbody>`;
  updateSavedButtons();
}

function initComparison() {
  const clear = one('#clearCompare');
  if (clear) clear.addEventListener('click', () => {
    if (writeStored('compare', [])) { renderCompare(); updateSavedButtons(); }
  });
  renderCompare();
}

function renderApplications() {
  const target = one('#applicationsList');
  if (!target) return;
  const applications = applicationItems().slice().sort((a, b) => new Date(b.date) - new Date(a.date));
  target.innerHTML = applications.map(item => {
    const job = jobs.find(j => j.id === item.jobId);
    const date = new Date(item.date);
    const formatted = Number.isNaN(date.getTime()) ? 'Недавно' : new Intl.DateTimeFormat('ru-RU', {dateStyle: 'medium', timeStyle: 'short'}).format(date);
    return `<div class="col-12"><article class="surface p-4 application-history-card"><div class="d-flex justify-content-between gap-3 align-items-start flex-wrap"><div><span class="history-status mb-2">✓ Отклик оформлен</span><h2 class="h5 mb-2"><a href="${jobLink(job)}" class="text-decoration-none">${escapeHTML(job.title)}</a></h2><p class="text-secondary mb-2">${escapeHTML(job.company)} · ${escapeHTML(job.city)}</p><div class="small text-secondary">${escapeHTML(formatted)}</div></div><div class="d-flex gap-2 flex-wrap"><a class="btn btn-outline-primary btn-sm" href="${jobLink(job)}">Открыть вакансию</a><button type="button" class="btn btn-outline-secondary btn-sm" data-delete-application="${job.id}">Удалить запись</button></div></div></article></div>`;
  }).join('');
  one('#applicationsEmpty').hidden = applications.length !== 0;
  one('#clearApplications').hidden = applications.length === 0;
  one('#applicationsSummary').textContent = applications.length ? `${applications.length} ${plural(applications.length, ['отклик', 'отклика', 'откликов'])}` : '';
}

function initApplications() {
  const clear = one('#clearApplications');
  if (clear) clear.addEventListener('click', () => {
    if (!confirm('Удалить все записи из истории откликов?')) return;
    if (writeStored('applications', [])) { renderApplications(); updateSavedButtons(); }
  });
  renderApplications();
}

function safeProfileURL(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
  } catch (error) { return null; }
}

function profileInitials(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  return (parts[0][0] + (parts.length > 1 ? parts[1][0] : '')).toLocaleUpperCase('ru-RU');
}

function setProfileAvatar(image, initials, data) {
  const safePhoto = typeof data.photo === 'string' && /^data:image\/(?:jpeg|png|webp);base64,/.test(data.photo) ? data.photo : '';
  initials.textContent = profileInitials(data.name);
  image.hidden = !safePhoto;
  if (safePhoto) image.src = safePhoto;
  else image.removeAttribute('src');
}

function renderProfileOverview() {
  if (!one('#profileOverview')) return;
  const data = savedProfile() || {};
  const get = field => typeof data[field] === 'string' ? data[field].trim() : '';
  const name = get('name');
  one('#profileDisplayName').textContent = name || 'Мой профиль';
  const positionElement = one('#profileDisplayPosition');
  positionElement.textContent = get('position');
  positionElement.hidden = !get('position');
  one('#profileDisplayLevel').textContent = get('level') || 'Соискатель';
  one('#profileDisplayCity').textContent = get('city');
  one('#profileDisplayCity').hidden = !get('city');
  setProfileAvatar(one('#profileAvatarImage'), one('#profileAvatarInitials'), data);
  const savedTime = one('#profileSavedTime');
  savedTime.textContent = '';
  if (get('savedAt')) {
    const date = new Date(data.savedAt);
    if (!Number.isNaN(date.getTime())) savedTime.textContent = `Обновлено ${new Intl.DateTimeFormat('ru-RU', {dateStyle: 'medium'}).format(date)}`;
  }
  one('#profileEditButton').textContent = name ? 'Редактировать профиль' : 'Заполнить профиль';
  const about = one('#profileViewAbout');
  about.textContent = get('about') || 'Добавьте несколько слов о себе, своём опыте и карьерных целях.';
  about.classList.toggle('profile-placeholder', !get('about'));

  const skills = get('skills').split(',').map(item => item.trim()).filter(Boolean);
  const skillsRoot = one('#profileViewSkills');
  skillsRoot.replaceChildren();
  if (skills.length) {
    skills.forEach(text => {
      const tag = document.createElement('span');
      tag.className = 'profile-skills__tag';
      tag.textContent = text;
      skillsRoot.appendChild(tag);
    });
  } else {
    const placeholder = document.createElement('span');
    placeholder.className = 'profile-placeholder';
    placeholder.textContent = 'Здесь будут ваши навыки.';
    skillsRoot.appendChild(placeholder);
  }

  const email = get('email');
  const emailLink = one('#profileViewEmail');
  emailLink.hidden = !email;
  one('#profileEmptyEmail').hidden = Boolean(email);
  if (email) { emailLink.textContent = email; emailLink.href = `mailto:${email}`; }
  const phone = get('phone');
  const phoneLink = one('#profileViewPhone');
  phoneLink.hidden = !phone;
  one('#profileEmptyPhone').hidden = Boolean(phone);
  if (phone) { phoneLink.textContent = phone; phoneLink.href = `tel:${phone.replace(/[^\d+]/g, '')}`; }

  const resumeURL = safeProfileURL(get('resume'));
  one('#profileResumeReady').hidden = !resumeURL;
  one('#profileEmptyResume').hidden = Boolean(resumeURL);
  const resumeLink = one('#profileViewResume');
  if (resumeURL) resumeLink.href = resumeURL;
  updateSavedButtons();
}

function loadProfileEditor(data) {
  const form = one('#profileForm');
  for (const field of ['name', 'email', 'phone', 'level', 'resume', 'skills', 'about', 'position', 'city']) {
    const input = form.elements.namedItem(field);
    if (input) input.value = data && typeof data[field] === 'string' ? data[field] : '';
  }
  form.classList.remove('was-validated');
  form.elements.namedItem('photo').value = '';
}

function resizeProfilePhoto(file) {
  return new Promise((resolve, reject) => {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      reject(new Error('Выберите фото JPG, PNG или WebP размером до 5 МБ.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Не удалось прочитать фотографию.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Не удалось открыть фотографию.'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 256;
        const ctx = canvas.getContext('2d');
        if (!ctx) { reject(new Error('Не удалось обработать фотографию.')); return; }
        const side = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - side)/2, (img.height - side)/2, side, side, 0, 0, 256, 256);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function initProfile() {
  const form = one('#profileForm');
  if (!form) return;
  let pendingPhoto = savedProfile()?.photo || '';
  let readingPhoto = false;
  const editPanel = one('#profileEditPanel');
  const overview = one('#profileOverview');
  const editButton = one('#profileEditButton');
  const photoInput = one('#profilePhoto');
  const removePhoto = one('#profileRemovePhoto');
  const saveButton = form.querySelector('button[type="submit"]');

  const showEditorPhoto = () => {
    const data = {name: form.elements.namedItem('name').value, photo: pendingPhoto};
    setProfileAvatar(one('#profileEditImage'), one('#profileEditInitials'), data);
    removePhoto.hidden = !pendingPhoto;
  };
  const openEditor = () => {
    loadProfileEditor(savedProfile());
    pendingPhoto = savedProfile()?.photo || '';
    editPanel.hidden = false;
    overview.hidden = true;
    editButton.hidden = true;
    one('#profileSuccess').hidden = true;
    showEditorPhoto();
    editPanel.scrollIntoView({block:'start', behavior:'smooth'});
    one('#profileName').focus({preventScroll: true});
  };
  const closeEditor = () => {
    if (readingPhoto) return;
    editPanel.hidden = true;
    overview.hidden = false;
    editButton.hidden = false;
    form.classList.remove('was-validated');
  };
  editButton.addEventListener('click', openEditor);
  one('#profileCancelTop').addEventListener('click', closeEditor);
  one('#profileCancelBottom').addEventListener('click', closeEditor);
  one('#profileName').addEventListener('input', showEditorPhoto);
  removePhoto.addEventListener('click', () => { pendingPhoto = ''; photoInput.value = ''; showEditorPhoto(); });
  photoInput.addEventListener('change', async () => {
    const file = photoInput.files?.[0];
    if (!file) return;
    readingPhoto = true;
    saveButton.disabled = true;
    try {
      pendingPhoto = await resizeProfilePhoto(file);
      showEditorPhoto();
    } catch (error) {
      notify(error.message || 'Не удалось обработать фотографию.');
    } finally {
      readingPhoto = false;
      saveButton.disabled = false;
      photoInput.value = '';
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.classList.add('was-validated');
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (readingPhoto) return;
    const data = {savedAt: new Date().toISOString()};
    for (const field of ['name', 'email', 'phone', 'level', 'resume', 'skills', 'about', 'position', 'city']) {
      data[field] = form.elements.namedItem(field).value.trim();
    }
    if (pendingPhoto) data.photo = pendingPhoto;
    if (writeStored('profile', data)) {
      closeEditor();
      renderProfileOverview();
      one('#profileSuccess').hidden = false;
      one('#profileSuccess').scrollIntoView({block:'nearest', behavior:'smooth'});
    }
  });
  renderProfileOverview();
}


function avatar(job) {
  return `<span class="company-logo company-logo--${job.logo}" aria-hidden="true">${job.initials}</span>`;
}

function ratingBadge(job) {
  const rating = employerRatings[job.id];
  return `<span class="employer-rating" aria-label="Рейтинг работодателя ${rating.score.toFixed(1)} из 5, ${rating.count} отзывов"><span class="employer-rating__star" aria-hidden="true">★</span><strong>${rating.score.toFixed(1)}</strong><span class="text-secondary">(${rating.count})</span></span>`;
}

function reviewCard(review, company, compact = false) {
  const starString = '★'.repeat(review.score) + '☆'.repeat(5 - review.score);
  return `<article class="review-card ${compact ? 'review-card--home' : ''} h-100">
    <div class="review-card__head"><div><strong>${review.name}</strong><div class="small text-secondary">${review.role}</div></div>
      <span class="review-card__stars" aria-label="Оценка ${review.score} из 5">${starString}</span></div>
    <p class="review-card__text">${review.text}</p>
    <div class="review-card__company">${company}</div>
  </article>`;
}

function jobCard(job, compact = false) {
  return `<article class="card job-card${compact ? ' job-card--compact' : ''} mb-3">
    <div class="card-body p-4">
      <div class="d-flex justify-content-between align-items-start gap-3">
        <div class="flex-grow-1 min-w-0">
          <a class="job-card__title" href="${jobLink(job)}">${job.title}</a>
          <div class="job-card__salary">${job.salaryText}</div>
        </div>${avatar(job)}
      </div>
      <p class="job-card__company mb-2">${job.company} <a class="rating-link" href="${jobLink(job, '#reviews')}" title="Отзывы о работодателе">${ratingBadge(job)}</a></p>
      <div class="job-card__meta mb-3">${job.city} <span aria-hidden="true">·</span> ${job.experience} <span aria-hidden="true">·</span> ${job.format}</div>
      ${compact ? '' : `<p class="job-card__description mb-3">${job.description}</p>`}
      <div class="d-flex flex-wrap gap-2 mb-3">
        ${job.skills.slice(0, 3).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
      </div>
      <div class="d-flex flex-wrap gap-2 align-items-center job-card__actions">
        <a class="btn btn-primary btn-sm px-3" href="${jobLink(job, '#apply')}">Откликнуться</a>
        <button type="button" class="btn btn-outline-secondary btn-sm px-3" data-bs-toggle="modal" data-bs-target="#jobPreviewModal" data-job-id="${job.id}">Быстрый просмотр</button>
        ${favoriteButton(job)}
        ${compareButton(job)}
      </div>
      <div class="small text-secondary job-card__posted mt-2">${job.posted}</div>
    </div>
  </article>`;
}

function initHome() {
  const target = one('#homeJobs');
  if (!target) return;
  target.innerHTML = jobs.slice(0, 6).map(job => `<div class="col-12 col-lg-4">${jobCard(job, true)}</div>`).join('');
  const reviews = one('#homeReviews');
  if (reviews) {
    reviews.innerHTML = ['go-backend', 'frontend', 'data'].map(id => {
      const job = jobs.find(item => item.id === id);
      return `<div class="col-12 col-md-6 col-lg-4">${reviewCard(employerRatings[id].reviews[0], job.company, true)}<a class="review-card__more" href="${jobLink(job, '#reviews')}">Другие отзывы о ${job.company} →</a></div>`;
    }).join('');
  }
}

function initCatalog() {
  const target = one('#jobResults');
  if (!target) return;
  const queryInput = one('#searchQuery');
  const direction = one('#directionFilter');
  const city = one('#cityFilter');
  const minSalary = one('#salaryFilter');
  const format = one('#formatFilter');
  const sort = one('#sortFilter');
  const empty = one('#emptyResults');
  const count = one('#resultCount');
  const reset = one('#resetFilters');
  const pager = one('#catalogPagination');
  let currentPage = 1;

  function readParams() {
    const params = new URLSearchParams(window.location.search);
    queryInput.value = params.get('q') || '';
    direction.value = params.get('direction') || '';
    city.value = params.get('city') || '';
    format.value = params.get('format') || '';
    minSalary.value = params.get('salary') || '';
    sort.value = params.get('sort') || 'relevance';
    currentPage = Math.max(1, Math.min(100, Number.parseInt(params.get('page'), 10) || 1));
  }
  function render(pushHistory = false) {
    const q = queryInput.value.trim().toLocaleLowerCase('ru');
    const d = direction.value;
    const f = format.value;
    const c = city.value;
    const s = Number(minSalary.value) || 0;
    let filtered = jobs.filter(job => {
      const haystack = `${job.title} ${job.company} ${job.description} ${job.skills.join(' ')}`.toLocaleLowerCase('ru');
      return (!q || haystack.includes(q)) && (!d || job.direction === d) && (!f || job.format === f) && (!c || job.city === c || job.format === 'Удалённо') && job.salary >= s;
    });
    if (sort.value === 'salary-desc') filtered.sort((a, b) => b.salary - a.salary);
    if (sort.value === 'salary-asc') filtered.sort((a, b) => a.salary - b.salary);
    if (sort.value === 'rating-desc') filtered.sort((a, b) => employerRatings[b.id].score - employerRatings[a.id].score);

    const totalPages = Math.max(1, Math.ceil(filtered.length / CATALOG_PAGE_SIZE));
    currentPage = Math.min(Math.max(1, currentPage), totalPages);
    const currentJobs = filtered.slice((currentPage - 1) * CATALOG_PAGE_SIZE, currentPage * CATALOG_PAGE_SIZE);
    target.innerHTML = currentJobs.map(job => jobCard(job)).join('');
    count.textContent = `${filtered.length} ${plural(filtered.length, ['вакансия', 'вакансии', 'вакансий'])}`;
    empty.hidden = filtered.length !== 0;
    const showPages = filtered.length > CATALOG_PAGE_SIZE;
    pager.hidden = !showPages;
    if (showPages) {
      let html = `<ul class="pagination justify-content-center align-items-center flex-wrap gap-1 mb-0">`;
      html += `<li class="page-item"><button class="page-link" type="button" data-catalog-page="${currentPage-1}" ${currentPage === 1 ? 'disabled' : ''} aria-label="Предыдущая страница">‹</button></li>`;
      for (let i = 1; i <= totalPages; i++) {
        html += `<li class="page-item${i === currentPage ? ' active' : ''}"><button class="page-link" type="button" data-catalog-page="${i}" ${i === currentPage ? 'aria-current="page"' : ''}>${i}</button></li>`;
      }
      html += `<li class="page-item"><button class="page-link" type="button" data-catalog-page="${currentPage+1}" ${currentPage === totalPages ? 'disabled' : ''} aria-label="Следующая страница">›</button></li></ul>`;
      pager.innerHTML = html;
    } else pager.innerHTML = '';
    updateSavedButtons();

    const next = new URLSearchParams();
    if (q) next.set('q', queryInput.value.trim());
    if (d) next.set('direction', d);
    if (f) next.set('format', f);
    if (c) next.set('city', c);
    if (s) next.set('salary', String(s));
    if (sort.value !== 'relevance') next.set('sort', sort.value);
    if (currentPage > 1) next.set('page', String(currentPage));
    const url = `catalog.html${next.size ? '?' + next.toString() : ''}`;
    if (pushHistory) history.pushState(null, '', url);
    else history.replaceState(null, '', url);
  }

  one('#catalogSearchForm').addEventListener('submit', event => { event.preventDefault(); currentPage = 1; render(); });
  [direction, city, minSalary, format, sort].forEach(el => el.addEventListener('change', () => { currentPage = 1; render(); }));
  queryInput.addEventListener('search', () => { currentPage = 1; render(); });
  reset.addEventListener('click', () => {
    queryInput.value = ''; direction.value = ''; city.value = ''; minSalary.value = ''; format.value = ''; sort.value = 'relevance';
    currentPage = 1; render();
  });
  pager.addEventListener('click', event => {
    const button = event.target.closest('[data-catalog-page]');
    if (!button || button.disabled) return;
    currentPage = Number(button.dataset.catalogPage);
    render(true);
    one('.results-toolbar').scrollIntoView({behavior: 'smooth', block: 'start'});
  });
  window.addEventListener('popstate', () => { readParams(); render(); });
  readParams(); render();
}

function plural(value, options) {
  const mod10 = value % 10;
  const mod100 = value % 100;
  if (mod10 === 1 && mod100 !== 11) return options[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return options[1];
  return options[2];
}

function renderList(items) {
  return `<ul class="vacancy-list">${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
}

function initVacancy() {
  if (!one('#vacancyTitle')) return;
  const id = new URLSearchParams(window.location.search).get('id');
  const job = jobs.find(item => item.id === id) || jobs[0];
  document.title = `${job.title} - FastJob`;
  one('#vacancyTitle').textContent = job.title;
  one('#crumbTitle').textContent = job.title;
  one('#vacancySalary').textContent = job.salaryText;
  one('#vacancyCompany').textContent = job.company;
  one('#companyName').textContent = job.company;
  one('#companyLogo').className = `company-logo company-logo--${job.logo} company-logo--large`;
  one('#companyLogo').textContent = job.initials;
  one('#vacancyMeta').textContent = `${job.city} · ${job.experience} · ${job.format}`;
  const employerRating = employerRatings[job.id];
  one('#vacancyCompanyRating').innerHTML = ratingBadge(job);
  one('#sidebarCompanyRating').innerHTML = ratingBadge(job);
  one('#reviewHeading').textContent = `Отзывы о ${job.company}`;
  one('#reviewSummary').innerHTML = `<span class="review-score">${employerRating.score.toFixed(1)}</span><span class="review-score-stars" aria-hidden="true">★★★★★</span><span class="small text-secondary">На основе ${employerRating.count} ${plural(employerRating.count, ['отзыва', 'отзывов', 'отзывов'])}</span>`;
  one('#employerReviews').innerHTML = employerRating.reviews.map(review => `<div class="col-12 col-md-6">${reviewCard(review, job.company)}</div>`).join('');
  one('#vacancyEmployment').textContent = job.employment;
  one('#vacancyDescription').textContent = job.description;
  one('#vacancyDuties').innerHTML = renderList(job.duties);
  one('#vacancyRequirements').innerHTML = renderList(job.requirements);
  one('#vacancyConditions').innerHTML = renderList(job.conditions);
  one('#vacancySkills').innerHTML = job.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('');
  one('#applicationJob').value = job.title;

  many('[data-favorite-id]').filter(button => button.closest('article')).forEach(button => button.dataset.favoriteId = job.id);
  many('[data-compare-id]').filter(button => button.closest('article')).forEach(button => button.dataset.compareId = job.id);
  updateSavedButtons();

  const form = one('#applicationForm');
  const intro = one('#applicationIntro');
  const success = one('#applicationSuccess');
  const successTitle = one('#applicationSuccessTitle');
  const successSummary = one('#applicationSuccessSummary');
  const editButton = one('#editApplication');

  const profile = savedProfile();
  if (profile) {
    const mapping = {name: '#appName', email: '#appEmail', phone: '#appPhone', level: '#appLevel', resume: '#appResume'};
    for (const [key, selector] of Object.entries(mapping)) {
      if (typeof profile[key] !== 'string') continue;
      one(selector).value = key === 'phone' ? profile[key].replace(/^\+/, '') : profile[key];
    }
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.classList.add('was-validated');
    if (!form.checkValidity()) { form.reportValidity(); return; }

    // При повторном оформлении той же вакансии обновляем дату, не дублируем историю.
    const entries = applicationItems().filter(item => item.jobId !== job.id);
    const saved = writeStored('applications', [{jobId: job.id, date: new Date().toISOString()}, ...entries]);
    const firstName = one('#appName').value.trim().split(/\s+/)[0];
    successTitle.textContent = `Спасибо, ${firstName}!`;
    successSummary.textContent = `Вы оформили анкету на вакансию «${job.title}». Все обязательные данные заполнены - можете продолжить поиск подходящих предложений.`;
    if (saved) updateSavedButtons();
    intro.hidden = true;
    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({block: 'center', behavior: 'smooth'});
  });

  editButton.addEventListener('click', () => {
    success.hidden = true;
    intro.hidden = false;
    form.hidden = false;
    one('#appName').focus();
  });
}

function initModal() {
  const modal = one('#jobPreviewModal');
  if (!modal) return;
  modal.addEventListener('show.bs.modal', event => {
    const job = jobs.find(item => item.id === event.relatedTarget?.dataset.jobId);
    if (!job) return;
    one('#modalJobTitle').textContent = job.title;
    one('#modalCompany').textContent = `${job.company} · ${job.city} · ★ ${employerRatings[job.id].score.toFixed(1)}`;
    one('#modalSalary').textContent = job.salaryText;
    one('#modalDescription').textContent = job.description;
    one('#modalApply').href = jobLink(job, '#apply');
    one('#modalDetails').href = jobLink(job);
  });
}

function initFeedback() {
  const form = one('#feedbackForm');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.classList.add('was-validated');
    const result = one('#feedbackResult');
    if (!form.checkValidity()) { result.hidden = true; form.reportValidity(); return; }
    result.textContent = 'Спасибо! Ваше обращение оформлено. Все необходимые поля заполнены.';
    result.hidden = false;
  });
}


function initDirections() {
  many('[data-direction-count]').forEach(element => {
    const direction = element.dataset.directionCount;
    const count = jobs.filter(job => job.direction === direction).length;
    element.textContent = `${count} ${plural(count, ['стажировка', 'стажировки', 'стажировок'])}`;
  });
}

function initBackToTop() {
  const button = one('#backToTop');
  if (!button) return;
  const update = () => button.classList.toggle('is-visible', window.scrollY > 550);
  window.addEventListener('scroll', update, {passive: true});
  button.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
  update();
}

document.addEventListener('DOMContentLoaded', () => {
  initSavedActions(); initHome(); initDirections(); initCatalog(); initVacancy(); initModal(); initFeedback(); initBackToTop(); initComparison(); initProfile(); initApplications(); renderFavorites();
});
