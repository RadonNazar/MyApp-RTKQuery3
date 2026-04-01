import { DefaultTheme } from '@react-navigation/native';
import type { StatusBarStyle } from 'expo-status-bar';
import { Platform } from 'react-native';

export type SupportedLocale = 'uk' | 'ru' | 'pl';

type LocalePalette = {
  screenBg: string;
  panelBg: string;
  panelBorder: string;
  secondaryPanelBg: string;
  secondaryPanelBorder: string;
  itemBg: string;
  itemBorder: string;
  accent: string;
  accentSoft: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  buttonBg: string;
  buttonText: string;
  buttonDisabledBg: string;
  buttonDisabledText: string;
  inputBg: string;
  inputBorder: string;
  inputText: string;
  inputLabel: string;
  inputHint: string;
  inputPlaceholder: string;
  inputErrorBg: string;
  inputErrorBorder: string;
  error: string;
  success: string;
  badgeBg: string;
  badgeText: string;
  tabBarBg: string;
  tabBarActive: string;
  tabBarInactive: string;
  modalBackdrop: string;
  statusBarStyle: StatusBarStyle;
  isLight: boolean;
};

type LocalizedCopy = {
  localeLabel: string;
  tabs: {
    home: string;
    create: string;
    profile: string;
  };
  menu: {
    open: string;
    title: string;
    subtitle: string;
    reload: string;
    settings: string;
    exit: string;
    cancel: string;
    reloadHint: string;
    settingsHint: string;
    exitHint: string;
    close: string;
    exitConfirmTitle: string;
    exitConfirmText: string;
    exitNotAvailable: string;
  };
  home: {
    title: string;
    subtitle: string;
    localeCaption: string;
    styleCaption: string;
    loading: string;
    error: string;
    empty: string;
    noteTitle: string;
    noteBody: string;
    itemCaption: string;
    savedUserTitle: string;
    noUserTitle: string;
    noUserBody: string;
  };
  create: {
    title: string;
    subtitle: string;
    localeCaption: string;
    nameLabel: string;
    namePlaceholder: string;
    nameHint: string;
    imageLabel: string;
    imagePlaceholder: string;
    imageHint: string;
    nameRequired: string;
    nameTooShort: string;
    nameTooLong: string;
    imageRequired: string;
    imageInvalid: string;
    submit: string;
    submitting: string;
    submitFallbackError: string;
    successPrefix: string;
    successSuffix: string;
    helperTitle: string;
    helperBody: string;
  };
  profile: {
    title: string;
    subtitle: string;
    badge: string;
    emptyTitle: string;
    emptyBody: string;
    updatedLabel: string;
    updatedFallback: string;
    firstNameLabel: string;
    firstNamePlaceholder: string;
    firstNameHint: string;
    lastNameLabel: string;
    lastNamePlaceholder: string;
    lastNameHint: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailHint: string;
    cityLabel: string;
    cityPlaceholder: string;
    cityHint: string;
    bioLabel: string;
    bioPlaceholder: string;
    bioHint: string;
    firstNameRequired: string;
    firstNameTooShort: string;
    lastNameRequired: string;
    lastNameTooShort: string;
    emailRequired: string;
    emailInvalid: string;
    cityTooLong: string;
    bioTooLong: string;
    save: string;
    saving: string;
    clear: string;
    clearing: string;
    savedMessage: string;
    clearedMessage: string;
    saveError: string;
    clearError: string;
    helperTitle: string;
    helperBody: string;
  };
};

type LocaleContent = {
  code: SupportedLocale;
  palette: LocalePalette;
  copy: LocalizedCopy;
};

const UKRAINE_PALETTE: LocalePalette = {
  screenBg: '#07131d',
  panelBg: '#102538',
  panelBorder: '#28506d',
  secondaryPanelBg: '#0b1b29',
  secondaryPanelBorder: '#1a3b52',
  itemBg: '#122b40',
  itemBorder: '#204965',
  accent: '#f4b942',
  accentSoft: '#204965',
  textPrimary: '#f7fbff',
  textSecondary: '#d4dfec',
  textMuted: '#97abc1',
  buttonBg: '#f4b942',
  buttonText: '#1f1500',
  buttonDisabledBg: '#30485c',
  buttonDisabledText: '#90a2b7',
  inputBg: '#081926',
  inputBorder: '#29516d',
  inputText: '#f7fbff',
  inputLabel: '#b5c7da',
  inputHint: '#8ba2b9',
  inputPlaceholder: '#73889f',
  inputErrorBg: '#38111b',
  inputErrorBorder: '#be4b68',
  error: '#fb7185',
  success: '#4ade80',
  badgeBg: '#17344c',
  badgeText: '#9ad7ff',
  tabBarBg: '#091620',
  tabBarActive: '#f4b942',
  tabBarInactive: '#88a0b7',
  modalBackdrop: 'rgba(3, 10, 16, 0.7)',
  statusBarStyle: 'light',
  isLight: false,
};

const RUSSIA_PALETTE: LocalePalette = {
  screenBg: '#140d19',
  panelBg: '#26172d',
  panelBorder: '#58456e',
  secondaryPanelBg: '#1a111f',
  secondaryPanelBorder: '#3e3150',
  itemBg: '#2a1b34',
  itemBorder: '#58456e',
  accent: '#7dd3fc',
  accentSoft: '#332340',
  textPrimary: '#f9f5ff',
  textSecondary: '#e2d8f3',
  textMuted: '#a89abb',
  buttonBg: '#7dd3fc',
  buttonText: '#082331',
  buttonDisabledBg: '#45384f',
  buttonDisabledText: '#a89abb',
  inputBg: '#180f1e',
  inputBorder: '#58456e',
  inputText: '#f9f5ff',
  inputLabel: '#cabee0',
  inputHint: '#9f93b6',
  inputPlaceholder: '#867a99',
  inputErrorBg: '#3a1421',
  inputErrorBorder: '#ec6b87',
  error: '#fb7185',
  success: '#34d399',
  badgeBg: '#24364a',
  badgeText: '#9fdfff',
  tabBarBg: '#160f1b',
  tabBarActive: '#7dd3fc',
  tabBarInactive: '#a799bd',
  modalBackdrop: 'rgba(10, 5, 13, 0.72)',
  statusBarStyle: 'light',
  isLight: false,
};

const POLAND_PALETTE: LocalePalette = {
  screenBg: '#fff6f0',
  panelBg: '#fffdfb',
  panelBorder: '#efb7a7',
  secondaryPanelBg: '#fff1ea',
  secondaryPanelBorder: '#e6b1a3',
  itemBg: '#fff7f3',
  itemBorder: '#f1c5b9',
  accent: '#c2293d',
  accentSoft: '#f6d9d5',
  textPrimary: '#2c1714',
  textSecondary: '#5f403a',
  textMuted: '#8a6862',
  buttonBg: '#c2293d',
  buttonText: '#fff8f6',
  buttonDisabledBg: '#ead4cf',
  buttonDisabledText: '#977672',
  inputBg: '#fffaf7',
  inputBorder: '#e6b1a3',
  inputText: '#2c1714',
  inputLabel: '#6f4a43',
  inputHint: '#8a6862',
  inputPlaceholder: '#aa8a84',
  inputErrorBg: '#fff0f2',
  inputErrorBorder: '#db5c74',
  error: '#c2415a',
  success: '#15803d',
  badgeBg: '#fee2e2',
  badgeText: '#9f1239',
  tabBarBg: '#fffdfb',
  tabBarActive: '#c2293d',
  tabBarInactive: '#9a756d',
  modalBackdrop: 'rgba(53, 18, 12, 0.28)',
  statusBarStyle: 'dark',
  isLight: true,
};

const CONTENT: Record<SupportedLocale, LocaleContent> = {
  uk: {
    code: 'uk',
    palette: UKRAINE_PALETTE,
    copy: {
      localeLabel: 'Українська',
      tabs: {
        home: 'Категорії',
        create: 'Створити',
        profile: 'Профіль',
      },
      menu: {
        open: 'Відкрити меню',
        title: 'Меню застосунку',
        subtitle: 'Сучасний Android-еквівалент пунктів із методички.',
        reload: 'Перезавантажити',
        settings: 'Налаштування',
        exit: 'Вихід',
        cancel: 'Скасувати',
        reloadHint: 'Перечитує локаль системи та оновлює дані.',
        settingsHint: 'Відкриває системні налаштування застосунку.',
        exitHint: 'Завершує застосунок на Android.',
        close: 'Закрити',
        exitConfirmTitle: 'Завершити застосунок?',
        exitConfirmText: 'Android закриє поточний екземпляр програми.',
        exitNotAvailable: 'Команда виходу доступна лише на Android.',
      },
      home: {
        title: 'Категорії',
        subtitle: 'Локалізований список із RTK Query автоматично підлаштовується під системну мову Android.',
        localeCaption: 'Поточна локаль',
        styleCaption: 'Українська схема з синьо-золотим акцентом',
        loading: 'Завантаження...',
        error: 'Помилка завантаження. Натисніть, щоб повторити.',
        empty: 'Категорій поки немає.',
        noteTitle: 'Лабораторна №5',
        noteBody: 'Для російської та польської локалей додано не лише переклад, а й окрему кольорову подачу інтерфейсу.',
        itemCaption: 'Ресурс сервера',
        savedUserTitle: 'Збережений користувач',
        noUserTitle: 'Профіль ще не створено',
        noUserBody: 'Відкрийте вкладку профілю, заповніть форму й збережіть локального користувача. Дані залишаться після перезапуску додатка.',
      },
      create: {
        title: 'Створити категорію',
        subtitle: 'Форма теж локалізується: змінюються підписи, підказки, валідація та службові повідомлення.',
        localeCaption: 'Використовується локаль Android',
        nameLabel: 'Назва',
        namePlaceholder: 'Наприклад, Kids',
        nameHint: '2-40 символів. Назва має бути зрозумілою у списку категорій.',
        imageLabel: 'Зображення',
        imagePlaceholder: 'https://example.com/image.jpg або /images/kids.jpg',
        imageHint: 'Можна передати зовнішній URL або шлях до файлу на сервері.',
        nameRequired: 'Введіть назву категорії.',
        nameTooShort: 'Назва має містити щонайменше 2 символи.',
        nameTooLong: 'Назва має містити не більше 40 символів.',
        imageRequired: 'Додайте посилання на зображення.',
        imageInvalid: 'Використайте повний URL або шлях, що починається з /.',
        submit: 'Створити категорію',
        submitting: 'Створення...',
        submitFallbackError: 'Не вдалося створити категорію. Спробуйте ще раз.',
        successPrefix: 'Категорію "',
        successSuffix: '" створено. Вона зʼявиться на вкладці зі списком.',
        helperTitle: 'Як це працює',
        helperBody: 'Після успішного запиту RTK Query перевантажує кеш категорій, тому список на першій вкладці оновлюється автоматично.',
      },
      profile: {
        title: 'Профіль користувача',
        subtitle: 'Дані профілю зберігаються локально на пристрої й автоматично відновлюються після перезапуску React Native застосунку.',
        badge: 'Локальне збереження',
        emptyTitle: 'Профіль ще не збережено',
        emptyBody: 'Заповніть форму нижче, щоб створити локальний профіль користувача.',
        updatedLabel: 'Останнє оновлення',
        updatedFallback: 'ще не збережено',
        firstNameLabel: 'Імʼя',
        firstNamePlaceholder: 'Назар',
        firstNameHint: 'Мінімум 2 символи.',
        lastNameLabel: 'Прізвище',
        lastNamePlaceholder: 'Назаренко',
        lastNameHint: 'Так само зберігається локально на пристрої.',
        emailLabel: 'Email',
        emailPlaceholder: 'nazar@example.com',
        emailHint: 'Використовується як основний контакт у профілі.',
        cityLabel: 'Місто',
        cityPlaceholder: 'Київ',
        cityHint: 'Необовʼязково, але робить профіль повнішим.',
        bioLabel: 'Про себе',
        bioPlaceholder: 'Коротко опишіть користувача або його роль у застосунку.',
        bioHint: 'До 160 символів. Поле необовʼязкове.',
        firstNameRequired: 'Введіть імʼя.',
        firstNameTooShort: 'Імʼя має містити щонайменше 2 символи.',
        lastNameRequired: 'Введіть прізвище.',
        lastNameTooShort: 'Прізвище має містити щонайменше 2 символи.',
        emailRequired: 'Введіть email.',
        emailInvalid: 'Введіть коректний email.',
        cityTooLong: 'Місто має містити не більше 40 символів.',
        bioTooLong: 'Поле "Про себе" має містити не більше 160 символів.',
        save: 'Зберегти профіль',
        saving: 'Збереження...',
        clear: 'Очистити',
        clearing: 'Очищення...',
        savedMessage: 'Профіль збережено. Дані вже лежать у локальному сховищі пристрою.',
        clearedMessage: 'Профіль очищено з локального сховища.',
        saveError: 'Не вдалося зберегти профіль. Спробуйте ще раз.',
        clearError: 'Не вдалося очистити профіль. Спробуйте ще раз.',
        helperTitle: 'Що перевіряти',
        helperBody: 'Заповніть форму, натисніть зберегти, повністю перезапустіть застосунок і переконайтеся, що профіль та картка користувача на Home лишилися.',
      },
    },
  },
  ru: {
    code: 'ru',
    palette: RUSSIA_PALETTE,
    copy: {
      localeLabel: 'Русский',
      tabs: {
        home: 'Категории',
        create: 'Создать',
        profile: 'Профиль',
      },
      menu: {
        open: 'Открыть меню',
        title: 'Меню приложения',
        subtitle: 'Современный Android-вариант пунктов из методички.',
        reload: 'Перезагрузить',
        settings: 'Настройки',
        exit: 'Выход',
        cancel: 'Отмена',
        reloadHint: 'Перечитывает системную локаль и обновляет данные.',
        settingsHint: 'Открывает системные настройки приложения.',
        exitHint: 'Завершает приложение на Android.',
        close: 'Закрыть',
        exitConfirmTitle: 'Завершить приложение?',
        exitConfirmText: 'Android закроет текущий экземпляр программы.',
        exitNotAvailable: 'Команда выхода доступна только на Android.',
      },
      home: {
        title: 'Категории',
        subtitle: 'Локализованный список с RTK Query автоматически подстраивается под системный язык Android.',
        localeCaption: 'Текущая локаль',
        styleCaption: 'Русская схема с холодным акцентом и контрастной карточкой',
        loading: 'Загрузка...',
        error: 'Ошибка загрузки. Нажмите, чтобы повторить.',
        empty: 'Категорий пока нет.',
        noteTitle: 'Лабораторная №5',
        noteBody: 'Для русской локали интерфейс меняет не только текст, но и цветовую подачу, чтобы изменение было заметно сразу.',
        itemCaption: 'Ресурс сервера',
        savedUserTitle: 'Сохраненный пользователь',
        noUserTitle: 'Профиль еще не создан',
        noUserBody: 'Откройте вкладку профиля, заполните форму и сохраните локального пользователя. Данные останутся после перезапуска приложения.',
      },
      create: {
        title: 'Создать категорию',
        subtitle: 'Форма тоже локализуется: меняются подписи, подсказки, валидация и служебные сообщения.',
        localeCaption: 'Используется локаль Android',
        nameLabel: 'Название',
        namePlaceholder: 'Например, Kids',
        nameHint: '2-40 символов. Название должно быть понятным в списке категорий.',
        imageLabel: 'Изображение',
        imagePlaceholder: 'https://example.com/image.jpg или /images/kids.jpg',
        imageHint: 'Можно передать внешний URL или путь к файлу на сервере.',
        nameRequired: 'Введите название категории.',
        nameTooShort: 'Название должно содержать минимум 2 символа.',
        nameTooLong: 'Название должно содержать не больше 40 символов.',
        imageRequired: 'Добавьте ссылку на изображение.',
        imageInvalid: 'Используйте полный URL или путь, который начинается с /.',
        submit: 'Создать категорию',
        submitting: 'Создание...',
        submitFallbackError: 'Не удалось создать категорию. Попробуйте еще раз.',
        successPrefix: 'Категория "',
        successSuffix: '" создана. Она появится на вкладке со списком.',
        helperTitle: 'Как это работает',
        helperBody: 'После успешного запроса RTK Query инвалидирует кеш категорий, поэтому первая вкладка автоматически показывает обновленный список.',
      },
      profile: {
        title: 'Профиль пользователя',
        subtitle: 'Данные профиля сохраняются локально на устройстве и автоматически восстанавливаются после перезапуска React Native приложения.',
        badge: 'Локальное хранение',
        emptyTitle: 'Профиль еще не сохранен',
        emptyBody: 'Заполните форму ниже, чтобы создать локальный профиль пользователя.',
        updatedLabel: 'Последнее обновление',
        updatedFallback: 'еще не сохранено',
        firstNameLabel: 'Имя',
        firstNamePlaceholder: 'Назар',
        firstNameHint: 'Минимум 2 символа.',
        lastNameLabel: 'Фамилия',
        lastNamePlaceholder: 'Назаренко',
        lastNameHint: 'Так же хранится локально на устройстве.',
        emailLabel: 'Email',
        emailPlaceholder: 'nazar@example.com',
        emailHint: 'Используется как основной контакт в профиле.',
        cityLabel: 'Город',
        cityPlaceholder: 'Киев',
        cityHint: 'Необязательно, но делает профиль полнее.',
        bioLabel: 'О себе',
        bioPlaceholder: 'Коротко опишите пользователя или его роль в приложении.',
        bioHint: 'До 160 символов. Поле необязательное.',
        firstNameRequired: 'Введите имя.',
        firstNameTooShort: 'Имя должно содержать минимум 2 символа.',
        lastNameRequired: 'Введите фамилию.',
        lastNameTooShort: 'Фамилия должна содержать минимум 2 символа.',
        emailRequired: 'Введите email.',
        emailInvalid: 'Введите корректный email.',
        cityTooLong: 'Город должен содержать не больше 40 символов.',
        bioTooLong: 'Поле "О себе" должно содержать не больше 160 символов.',
        save: 'Сохранить профиль',
        saving: 'Сохранение...',
        clear: 'Очистить',
        clearing: 'Очистка...',
        savedMessage: 'Профиль сохранен. Данные уже лежат в локальном хранилище устройства.',
        clearedMessage: 'Профиль очищен из локального хранилища.',
        saveError: 'Не удалось сохранить профиль. Попробуйте еще раз.',
        clearError: 'Не удалось очистить профиль. Попробуйте еще раз.',
        helperTitle: 'Что проверять',
        helperBody: 'Заполните форму, сохраните профиль, полностью перезапустите приложение и убедитесь, что профиль и карточка пользователя на Home остались.',
      },
    },
  },
  pl: {
    code: 'pl',
    palette: POLAND_PALETTE,
    copy: {
      localeLabel: 'Polski',
      tabs: {
        home: 'Kategorie',
        create: 'Dodaj',
        profile: 'Profil',
      },
      menu: {
        open: 'Otworz menu',
        title: 'Menu aplikacji',
        subtitle: 'Nowoczesny odpowiednik pozycji z instrukcji laboratoryjnej.',
        reload: 'Przeladuj',
        settings: 'Ustawienia',
        exit: 'Wyjscie',
        cancel: 'Anuluj',
        reloadHint: 'Odczytuje lokalizacje systemu i odswieza dane.',
        settingsHint: 'Otwiera systemowe ustawienia aplikacji.',
        exitHint: 'Zamyka aplikacje na Androidzie.',
        close: 'Zamknij',
        exitConfirmTitle: 'Zamknac aplikacje?',
        exitConfirmText: 'Android zakonczy biezace uruchomienie programu.',
        exitNotAvailable: 'Polecenie wyjscia jest dostepne tylko na Androidzie.',
      },
      home: {
        title: 'Kategorie',
        subtitle: 'Lista z RTK Query automatycznie dopasowuje jezyk i wyglad do ustawien systemowych Androida.',
        localeCaption: 'Aktywna lokalizacja',
        styleCaption: 'Polski wariant z jasnym tla i czerwonym akcentem',
        loading: 'Ladowanie...',
        error: 'Blad ladowania. Dotknij, aby sprobowac ponownie.',
        empty: 'Brak kategorii.',
        noteTitle: 'Laboratorium nr 5',
        noteBody: 'Dla polskiej lokalizacji aplikacja przechodzi na jasny motyw i inna kompozycje akcentow, aby zmiana byla od razu widoczna.',
        itemCaption: 'Zasob serwera',
        savedUserTitle: 'Zapisany uzytkownik',
        noUserTitle: 'Profil nie zostal jeszcze utworzony',
        noUserBody: 'Otworz zakladke profilu, uzupelnij formularz i zapisz lokalnego uzytkownika. Dane zostana po ponownym uruchomieniu aplikacji.',
      },
      create: {
        title: 'Dodaj kategorie',
        subtitle: 'Formularz rowniez jest lokalizowany: zmieniaja sie etykiety, podpowiedzi, walidacja i komunikaty.',
        localeCaption: 'Wykorzystano lokalizacje Androida',
        nameLabel: 'Nazwa',
        namePlaceholder: 'Na przyklad Kids',
        nameHint: '2-40 znakow. Nazwa powinna byc czytelna na liscie kategorii.',
        imageLabel: 'Obraz',
        imagePlaceholder: 'https://example.com/image.jpg albo /images/kids.jpg',
        imageHint: 'Mozesz podac pelny URL albo sciezke do pliku na serwerze.',
        nameRequired: 'Wpisz nazwe kategorii.',
        nameTooShort: 'Nazwa musi zawierac co najmniej 2 znaki.',
        nameTooLong: 'Nazwa moze miec maksymalnie 40 znakow.',
        imageRequired: 'Dodaj odnosnik do obrazu.',
        imageInvalid: 'Uzyj pelnego URL albo sciezki zaczynajacej sie od /.',
        submit: 'Dodaj kategorie',
        submitting: 'Zapisywanie...',
        submitFallbackError: 'Nie udalo sie dodac kategorii. Sprobuj ponownie.',
        successPrefix: 'Kategorie "',
        successSuffix: '" zapisano. Pojawi sie na zakladce z lista.',
        helperTitle: 'Jak to dziala',
        helperBody: 'Po udanym zapisie RTK Query odswieza cache kategorii, dlatego pierwsza zakladka od razu pokazuje nowe dane.',
      },
      profile: {
        title: 'Profil uzytkownika',
        subtitle: 'Dane profilu sa zapisywane lokalnie na urzadzeniu i automatycznie wracaja po ponownym uruchomieniu aplikacji React Native.',
        badge: 'Pamiec lokalna',
        emptyTitle: 'Profil nie jest jeszcze zapisany',
        emptyBody: 'Wypelnij formularz ponizej, aby utworzyc lokalny profil uzytkownika.',
        updatedLabel: 'Ostatnia aktualizacja',
        updatedFallback: 'jeszcze nie zapisano',
        firstNameLabel: 'Imie',
        firstNamePlaceholder: 'Nazar',
        firstNameHint: 'Minimum 2 znaki.',
        lastNameLabel: 'Nazwisko',
        lastNamePlaceholder: 'Nazarenko',
        lastNameHint: 'Pole jest rowniez zapisywane lokalnie na urzadzeniu.',
        emailLabel: 'Email',
        emailPlaceholder: 'nazar@example.com',
        emailHint: 'To glowny kontakt wyswietlany w profilu.',
        cityLabel: 'Miasto',
        cityPlaceholder: 'Kijow',
        cityHint: 'Pole opcjonalne, ale uzupelnia profil.',
        bioLabel: 'O sobie',
        bioPlaceholder: 'Krotko opisz uzytkownika albo jego role w aplikacji.',
        bioHint: 'Do 160 znakow. Pole opcjonalne.',
        firstNameRequired: 'Wpisz imie.',
        firstNameTooShort: 'Imie musi miec co najmniej 2 znaki.',
        lastNameRequired: 'Wpisz nazwisko.',
        lastNameTooShort: 'Nazwisko musi miec co najmniej 2 znaki.',
        emailRequired: 'Wpisz email.',
        emailInvalid: 'Wpisz poprawny email.',
        cityTooLong: 'Miasto moze miec maksymalnie 40 znakow.',
        bioTooLong: 'Pole "O sobie" moze miec maksymalnie 160 znakow.',
        save: 'Zapisz profil',
        saving: 'Zapisywanie...',
        clear: 'Wyczysc',
        clearing: 'Czyszczenie...',
        savedMessage: 'Profil zapisano. Dane znajduja sie juz w lokalnej pamieci urzadzenia.',
        clearedMessage: 'Profil usunieto z lokalnej pamieci.',
        saveError: 'Nie udalo sie zapisac profilu. Sprobuj ponownie.',
        clearError: 'Nie udalo sie wyczyscic profilu. Sprobuj ponownie.',
        helperTitle: 'Co sprawdzic',
        helperBody: 'Wypelnij formularz, zapisz profil, uruchom aplikacje ponownie i upewnij sie, ze profil oraz karta uzytkownika na Home nadal sa widoczne.',
      },
    },
  },
};

function normalizeLocale(rawLocale: string | undefined): SupportedLocale {
  const normalized = rawLocale?.toLowerCase() ?? '';

  if (normalized.startsWith('pl')) {
    return 'pl';
  }

  if (normalized.startsWith('ru')) {
    return 'ru';
  }

  return 'uk';
}

export function detectSupportedLocale(): SupportedLocale {
  const locale = Intl.DateTimeFormat().resolvedOptions().locale;
  return normalizeLocale(locale);
}

export function useAppLocale() {
  return CONTENT[detectSupportedLocale()];
}

export function useNavigationTheme() {
  const locale = useAppLocale();

  return {
    ...DefaultTheme,
    dark: !locale.palette.isLight,
    fonts: DefaultTheme.fonts,
    colors: {
      ...DefaultTheme.colors,
      primary: locale.palette.accent,
      background: locale.palette.screenBg,
      card: locale.palette.panelBg,
      text: locale.palette.textPrimary,
      border: locale.palette.panelBorder,
      notification: locale.palette.accent,
    },
  };
}

export function getDefaultApiBaseUrl() {
  return (
    Platform.select({
    android: 'http://10.0.2.2:5007/api',
    ios: 'http://127.0.0.1:5007/api',
    default: 'http://127.0.0.1:5007/api',
    }) ?? 'http://127.0.0.1:5007/api'
  );
}
