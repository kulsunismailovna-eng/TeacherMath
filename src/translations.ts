/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WorkPlace, SkillItem, QuizQuestion } from "./types";

export type Language = "ky" | "ru" | "en";

export interface TranslationSchema {
  navHome: string;
  navAbout: string;
  navResume: string;
  navWork: string;
  navDigitalCorner: string;
  navBooking: string;
  shareTitle: string;
  shareDesc: string;
  shareToast: string;
  
  heroCategory: string;
  heroLastName: string;
  heroFirstName: string;
  heroMiddleName: string;
  heroRole: string;
  heroQuote: string;
  heroBtnDigital: string;
  heroBtnBooking: string;

  contactsPhone: string;
  contactsEmail: string;
  contactsAddress: string;
  contactsAddressVal: string;
  contactsBirthday: string;
  contactsBirthdayVal: string;
  contactsMarital: string;
  contactsMaritalVal: string;

  aboutTitle: string;
  aboutText: string;

  educationTitle: string;
  educationUni: string;
  educationYears: string;
  educationSpecialty: string;
  educationKnu: string;

  workTitle: string;
  workExperienceList: WorkPlace[];

  goalTitle: string;
  goalText: string;

  socialTitle: string;
  socialWhatsapp: string;
  socialTelegram: string;
  socialInstagram: string;

  achievementsTitle: string;
  achievementsSubtitle: string;
  achievementsDesc: string;
  achievementsList: { title: string; description: string }[];

  digitalTitleBadge: string;
  digitalTitle: string;
  digitalDesc: string;
  tabAssistant: string;
  tabQuiz: string;
  tabPythagoras: string;

  assistantTitle: string;
  assistantSubtitle: string;
  assistantWelcome: string;
  assistantInputPlaceholder: string;
  assistantSuggestedTitle: string;
  assistantSuggestions: string[];
  assistantErrorMissingKey: string;
  assistantErrorNetwork: string;
  assistantResponseHeader: string;
  assistantThinking: string;
  assistantResetTitle: string;

  quizTitle: string;
  quizSubtitle: string;
  quizReset: string;
  quizSelectCategoryBadge: string;
  quizSelectCategoryTitle: string;
  quizSelectCategoryDesc: string;
  quizCatAlgebraTitle: string;
  quizCatAlgebraDesc: string;
  quizCatGeometryTitle: string;
  quizCatGeometryDesc: string;
  quizCatLogicTitle: string;
  quizCatLogicDesc: string;
  quizLoadingTitle: string;
  quizLoadingDesc: string;
  quizQuestionProgress: string;
  quizCheckAnswer: string;
  quizNextQuestion: string;
  quizFinishQuiz: string;
  quizExplanationHeader: string;
  quizCongratulations: string;
  quizScoreCorrect: string;
  quizScoreSuccessPercent: string;
  quizCertHeader: string;
  quizCertBe: string;
  quizCertHolder: string;
  quizCertBody: string;
  quizCertDate: string;
  quizCertTeacher: string;
  quizCertChooseOther: string;

  pythTitle: string;
  pythSubtitle: string;
  pythFormulaHeader: string;
  pythFormulaDesc: string;
  pythSliderA: string;
  pythSliderB: string;
  pythCalcHeader: string;
  pythTipEgypt: string;
  pythTipOther: string;
  pythVisualLabel: string;
  pythAreaA: string;
  pythAreaB: string;

  bookingTitle: string;
  bookingSubtitle: string;
  bookingErrorAllFields: string;
  bookingLabelTopic: string;
  bookingLabelDate: string;
  bookingLabelTime: string;
  bookingLabelName: string;
  bookingLabelPhone: string;
  bookingPlaceholderName: string;
  bookingPlaceholderPhone: string;
  bookingBtnSubmit: string;
  bookingSlipHeader: string;
  bookingSlipPending: string;
  bookingSlipStudent: string;
  bookingSlipPhone: string;
  bookingSlipTopic: string;
  bookingSlipTime: string;
  bookingSlipPrice: string;
  bookingSlipPriceVal: string;
  bookingQrHeader: string;
  bookingQrInstruction: string;
  bookingQrMbankDemoBtn: string;
  bookingQrResetBtn: string;
  bookingSuccessTitle: string;
  bookingSuccessDesc: string;
  bookingReceiptHeader: string;
  bookingReceiptCode: string;
  bookingReceiptName: string;
  bookingReceiptTime: string;
  bookingReceiptTopic: string;
  bookingTipHeader: string;
  bookingTipBody: string;
  bookingBtnAddNew: string;

  footerLogo: string;
  footerName: string;
  footerMotto: string;
  footerSubmotto: string;
  footerCopyright: string;
  footerSubtitle: string;
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  ky: {
    navHome: "Башкы бет",
    navAbout: "Мен жөнүндө",
    navResume: "Резюме",
    navWork: "Иш тажрыйба",
    navDigitalCorner: "Санарип бурчу",
    navBooking: "Байланыш",
    shareTitle: "Кадырова Күлсүнай - Математика Мугалими",
    shareDesc: "Кадырова Күлсүнай Исмаиловна — математика мугалиминин санарип портфолиосу",
    shareToast: "Портфолио шилтемеси ийгиликтүү көчүрүлдү!",
    
    heroCategory: "Жогорку категориядагы мугалим",
    heroLastName: "КАДЫРОВА",
    heroFirstName: "КҮЛСҮНАЙ",
    heroMiddleName: "ИСМАИЛОВНА",
    heroRole: "Математика жана геометрия мугалими",
    heroQuote: "Билим берүү – бул жүрөктөн чыккан сүйүү жана чексиз сабырдуулуктун натыйжасы. Окуучуга билим эле эмес, ага туура багыт, ишеним берүү абдан маанилүү.",
    heroBtnDigital: "Математикалык Санарип Бурч",
    heroBtnBooking: "Жеке Сабактарга жазылуу",

    contactsPhone: "Телефон",
    contactsEmail: "Электрондук дарек",
    contactsAddress: "Дареги",
    contactsAddressVal: "Бишкек ш., Ырыскы көчөсү 39",
    contactsBirthday: "Туулган күнү",
    contactsBirthdayVal: "12-март 1978-ж.",
    contactsMarital: "Үй-бүлөлүк абалы",
    contactsMaritalVal: "Үй-бүлөлүү (1 уул, 1 кыз)",

    aboutTitle: "Мен жөнүндө",
    aboutText: "9 жылдык бай тажрыйбасы бар, билим берүүгө жүрөгүнөн берилген математика мугалимимин. Окуучулардын математикалык сабаттуулугун гана жогорулатпастан, алардын логикалык ой жүгүртүүсүн өнүктүрүү, формулаларды жашоодо колдоно билүүсүн камсыз кылуу менин башкы максатым. Ар бир окуучунун ички дараметин ачуу үчүн сабактарымды заманбап санарип технологиялар, кызыктуу логикалык оюндар жана жекече окутуу усулдары менен айкалыштырып келем.",

    educationTitle: "Билимим",
    educationUni: "Жусуп Баласагын атындагы Кыргыз Улуттук Университети",
    educationYears: "1995 – 1999 • Бакалавр даражасы",
    educationSpecialty: "Адистиги: Математика мугалими",
    educationKnu: "КНУ",

    workTitle: "Иш тажрыйбам",
    workExperienceList: [
      {
        year: "2024 – азыркы учурга чейин",
        school: "№96 Жалпы билим берүү мектеби",
        location: "Бишкек шаары",
        role: "Математика мугалими",
        details: [
          "Окуучулардын математика сабатын жогорулатуу үчүн заманбап усулдарды колдонуу.",
          "Мектептин алдыңкы мугалимдер курамында болуу, ачык сабактарды уюштуруу.",
          "Санариптик технологияларды (GeoGebra, интерактивдүү тапшырмалар) окуу процессине интеграциялоо."
        ]
      },
      {
        year: "2023 – 2024",
        school: "«Билим-Чырагы» окуу-тарбия комплекси",
        location: "Бишкек шаары",
        role: "Математика мугалими",
        details: [
          "Жалпы республикалык тестирлөөгө (ЖРТ) жана математикадан мамлекеттик экзамендерге интенсивдүү даярдоо курсун уюштуруу.",
          "Окуучулардын логикалык ой жүгүртүүсүн өнүктүрүүгө багытталган кошумча ийримдерди өтүү.",
          "Жекече окутуу программалары аркылуу жетишпеген окуучулардын билим сапатын 35% жогорулатуу."
        ]
      },
      {
        year: "2017",
        school: "Ош технологиялык университетинин алдындагы лицей",
        location: "Ош шаары",
        role: "Математика мугалими",
        details: [
          "Техникалык багыттагы окуучуларга тереңдетилген математика жана алгебра сабактарын берүү.",
          "Лицейдин ички математикалык олимпиадаларынын тапшырмаларын иштеп чыгуу.",
          "Жогорку окуу жайына кирүүгө даярдык көрүү деңгээлин күчөтүү."
        ]
      },
      {
        year: "Орто аралыктагы жылдар",
        school: "№27 орто мектеби",
        location: "Ош шаары",
        role: "Математика мугалими",
        details: [
          "Окуучуларга математиканын негизги базалык теорияларын жана геометриялык түшүнүктөрдү калыптандыруу.",
          "Мектептин математика жумалыгын уюштуруу жана интеллектуалдык оюндарды өткөрүү."
        ]
      },
      {
        year: "1999 – 2005",
        school: "Т. Алимбеков атындагы орто мектеп",
        location: "Кара-Суу району",
        role: "Математика мугалими",
        details: [
          "Педагогикалык карьераны баштоо, жаш адис катары методикалык изилдөөлөрдү жүргүзүү.",
          "Айыл жергесиндеги окуучулардын математикага болгон кызыгуусун арттыруу боюнча ийгиликтүү долбоорлор."
        ]
      }
    ],

    goalTitle: "Кесиптик максатым",
    goalText: "Ар бир окуучунун потенциалын ачып, заманбап санарип педагогикалык куралдарды колдонуу менен аларга терең жана сапаттуу билим берүү. Аларды келечектеги ЖРТ жана башка маанилүү сыноолорго даярдоо жана билим берүү тармагынын өнүгүшүнө өз салымымды кошуу.",

    socialTitle: "Социалдык тармактар",
    socialWhatsapp: "WhatsApp байланышы",
    socialTelegram: "Telegram каналы",
    socialInstagram: "Instagram профили",

    achievementsTitle: "ийгиликтерим",
    achievementsSubtitle: "Жетишкендиктер жана Сыйлыктар",
    achievementsDesc: "Көп жылдык билим берүү жолундагы негизги тарыхый сыймыктар жана ийгиликтүү көрсөткүчтөр",
    achievementsList: [
      {
        title: "9 жылдык ийгиликтүү педагогика",
        description: "Бишкек жана Ош шаарларындагы алдыңкы мектептерде миңдеген окуучуларга сабак берип, алардын билим алуу жолун жарык кылды."
      },
      {
        title: "ЖРТдан жогорку көрсөткүчтөр",
        description: "Анын колунда окуган окуучулардын 85%тен ашууну Жалпы республикалык тестирлөөдөн (ОРТ) жогорку упайларды алышып, өлкөнүн мыкты университеттерине бюджеттик орундарга ийгиликтүү киришти."
      },
      {
        title: "Санарип Мугалим 2026",
        description: "Окутуу иш-аракетинде заманбап GeoGebra программаларын, виртуалдык математика лабораторияларын жана интерактивдүү усулдарды колдонуу боюнча сертификацияланган эксперт."
      },
      {
        title: "Олимпиадага Даярдоо эксперттиги",
        description: "Анын окуучулары райондук жана шаардык математикалык олимпиадаларда байгелүү орундарды багындырып келишет."
      }
    ],

    digitalTitleBadge: "САНАРИПТИК ОКУТУУ АЯНТЧАСЫ",
    digitalTitle: "Математикалык Санарип Бурчу",
    digitalDesc: "Бул бурчта Күлсүнай эженин атайын даярдалган жасалма интеллект жардамчысын жана интерактивдүү окуу куралдарын колдоно аласыз.",
    tabAssistant: "AI Жардамчы",
    tabQuiz: "Математикалык Тест",
    tabPythagoras: "Пифагор модел",

    assistantTitle: "Күлсүнай эже",
    assistantSubtitle: "Математикалык санарип консультант",
    assistantWelcome: "Саламатсызбы! Мен Кадырова Күлсүнай эженин математикалык санарип жардамчысымын. Сизге математиканын кайсы темасы же кандай эсеп боюнча жардам керек? Сурооңузду жазыңыз, чогуу талдап чыгалы! 🌟",
    assistantInputPlaceholder: "Математикалык сурооңузду кыргызча жазыңыз...",
    assistantSuggestedTitle: "Шыбыртма суроолор:",
    assistantSuggestions: [
      "Пифагордун теоремасын түшүндүрүп бериңизчи?",
      "3x + 15 = 45 теңдемеси кантип чыгарылат?",
      "Математиканы кантип тез өздөштүрсөм болот?",
      "ЖРТ (ОРТ) экзаменине кантип туура даярдануу керек?"
    ],
    assistantErrorMissingKey: "Кечиресиз, Gemini API ачкычы жөндөлө элек. Күлсүнай эженин демо-режиминде сурооңузга жооп берип жатам: Математика — бул жашоонун тили! Формулаларды жана эсептерди кайталап туруңуз. (API Key missing)",
    assistantErrorNetwork: "Кечиресиз, интернет байланышында ката кетти. Сурооңузду бир аздан кийин кайра жөнөтүп көрүңүз.",
    assistantResponseHeader: "Күлсүнай эженин жообу:",
    assistantThinking: "Күлсүнай эже ойлонуп жатат...",
    assistantResetTitle: "Саламатсызбы! Чат жаңыланды. Сизге математиканын кайсы темасы же кандай эсеп боюнча жардам керек? Сурооңузду жазыңыз! 🌟",

    quizTitle: "Күлсүнай эженин Математикалык Тести",
    quizSubtitle: "Өз билимиңизди сынап, санарип сертификатка ээ болуңуз!",
    quizReset: "Башынан",
    quizSelectCategoryBadge: "КАТЕГОРИЯ ТАНДОО",
    quizSelectCategoryTitle: "кайсы тема боюнча тест тапшырасыз?",
    quizSelectCategoryDesc: "Төмөндөгү үч негизги математикалык багыттын бирин тандап, Күлсүнай эже түзгөн кызыктуу суроолорго жооп бериңиз.",
    quizCatAlgebraTitle: "Алгебра",
    quizCatAlgebraDesc: "Теңдемелер, проценттер, формулалар жана сандык эсептөөлөр.",
    quizCatGeometryTitle: "Геометрия",
    quizCatGeometryDesc: "Үч бурчтуктар, теоремалар, аянттар жана бурчтардын касиеттери.",
    quizCatLogicTitle: "Логика",
    quizCatLogicDesc: "Ой жүгүртүүнү курчутуучу кызыктуу математикалык табышмактар.",
    quizLoadingTitle: "Күлсүнай эже сизге тест түзүп жатат...",
    quizLoadingDesc: "Сураныч, бир аз күтө туруңуз (AI суроолорду даярдоо усулу)",
    quizQuestionProgress: "Суроо",
    quizCheckAnswer: "Жоопту текшерүү",
    quizNextQuestion: "Кийинки суроо",
    quizFinishQuiz: "Жыйынтыкты көрүү",
    quizExplanationHeader: "Күлсүнай эженин түшүндүрмөсү:",
    quizCongratulations: "Азаматсыз! Тестти аяктадыңыз!",
    quizScoreCorrect: "Туура жооптор",
    quizScoreSuccessPercent: "Ийгилик пайыз",
    quizCertHeader: "СЕРТИФИКАТ",
    quizCertBe: "Бул күбөлөндүрөт:",
    quizCertHolder: "Үлгүлүү Окуучу (Жаш Математик)",
    quizCertBody: "багытындагы татаал математикалык тестти ийгиликтүү тапшырып, жогорку билим сапатын көрсөттү.",
    quizCertDate: "Берилген күнү:",
    quizCertTeacher: "Мугалим:",
    quizCertChooseOther: "Башка теманы тандоо",

    pythTitle: "Пифагордун теоремасы",
    pythSubtitle: "Интерактивдүү геометриялык моделдөө (санарип курал)",
    pythFormulaHeader: "Теореманын формуласы:",
    pythFormulaDesc: "Тик бурчтуу үч бурчтуктун катеттеринин квадраттарынын суммасы анын гипотенузасынын квадратына барабар.",
    pythSliderA: "катет 'a' (Бийиктик)",
    pythSliderB: "катет 'b' (Негиз)",
    pythCalcHeader: "Кадам-кадам эсептөө:",
    pythTipEgypt: "Азаматсыз! Бул классикалык Египет үч бурчтугу (3, 4, 5 катышында)!",
    pythTipOther: "Катеттери өзгөргөн сайын гипотенуза да ушул закон боюнча өзгөрөт.",
    pythVisualLabel: "Визуалдык масштабдалган модел",
    pythAreaA: "Аянты (a²):",
    pythAreaB: "Аянты (b²):",

    bookingTitle: "Консультацияга жазылуу",
    bookingSubtitle: "Төмөндөгү форманы толтуруп, Күлсүнай эженин жекече сабагына орун алыңыз",
    bookingErrorAllFields: "Сураныч, бардык талааларды толтуруңуз!",
    bookingLabelTopic: "сабактын багыты",
    bookingLabelDate: "Күндү тандаңыз",
    bookingLabelTime: "ыңгайлуу убакытты тандаңыз",
    bookingLabelName: "Сиздин атыңыз",
    bookingLabelPhone: "Телефон номериңиз",
    bookingPlaceholderName: "Мисалы: Асан Саматов",
    bookingPlaceholderPhone: "Мисалы: +996 700 123 456",
    bookingBtnSubmit: "Төлөмгө жана Каттоого өтүү",
    bookingSlipHeader: "Төлөм жана Каттоо слиби",
    bookingSlipPending: "ТӨЛӨНӨӨ КҮТҮЛҮҮДӨ",
    bookingSlipStudent: "Окуучу:",
    bookingSlipPhone: "Телефону:",
    bookingSlipTopic: "Сабактын багыты:",
    bookingSlipTime: "Убактысы:",
    bookingSlipPrice: "Консультация баасы:",
    bookingSlipPriceVal: "1000 сом",
    bookingQrHeader: "MBANK QR КОДУ",
    bookingQrInstruction: "QR-кодду MBANK тиркемесинде сканерлеңиз же ушул баскычты басып төлөмдү аткарыңыз.",
    bookingQrMbankDemoBtn: "[Демо] MBANK аркылуу төлөдүм",
    bookingQrResetBtn: "Кайра баштоо",
    bookingSuccessTitle: "Орунуңуз ийгиликтүү ээленди!",
    bookingSuccessDesc: "Төлөм кабыл алынды. Каттоо маалыматтары Күлсүнай эжеге жөнөтүлдү.",
    bookingReceiptHeader: "Сабакка Каттоо Талону",
    bookingReceiptCode: "Каттоо коду:",
    bookingReceiptName: "Окуучунун аты:",
    bookingReceiptTime: "Катталган убактысы:",
    bookingReceiptTopic: "Сабактын темасы:",
    bookingTipHeader: "Күлсүнай эженин сунушу:",
    bookingTipBody: "Сабак башталаардан 5 мүнөт мурун суроолоруңузду же акыркы үй тапшырмаларыңызды даярдап алыңыз. Сабак онлайн же оффлайн Бишкек шаарында өтөт.",
    bookingBtnAddNew: "Жаңы катталуу кошуу",

    footerLogo: "К",
    footerName: "К. И. КАДЫРОВА",
    footerMotto: "Билим – келечектин ачкычы!",
    footerSubmotto: "математика — бардык илимдердин канышасы",
    footerCopyright: "© 2026 Кадырова Күлсүнай Исмаиловна. Бардык укуктар корголгон.",
    footerSubtitle: "Педагогикалык жана Санарип Консультациялык Портфолио",
  },
  ru: {
    navHome: "Главная",
    navAbout: "Обо мне",
    navResume: "Резюме",
    navWork: "Опыт работы",
    navDigitalCorner: "Цифровой уголок",
    navBooking: "Контакты",
    shareTitle: "Кадырова Кулсунай - Учитель Математики",
    shareDesc: "Кадырова Кулсунай Исмаиловна — цифровое портфолио учителя математики",
    shareToast: "Ссылка на портфолио успешно скопирована!",
    
    heroCategory: "Учитель высшей категории",
    heroLastName: "КАДЫРОВА",
    heroFirstName: "КУЛСУНАЙ",
    heroMiddleName: "ИСМАИЛОВНА",
    heroRole: "Учитель математики и геометрии",
    heroQuote: "Образование — это плод искренней любви и безграничного терпения. Очень важно дать ученику не просто знания, но и правильное направление, веру в себя.",
    heroBtnDigital: "Математический цифровой уголок",
    heroBtnBooking: "Записаться на индивидуальные уроки",

    contactsPhone: "Телефон",
    contactsEmail: "Электронная почта",
    contactsAddress: "Адрес",
    contactsAddressVal: "г. Бишкек, ул. Ырыскы 39",
    contactsBirthday: "День рождения",
    contactsBirthdayVal: "12 марта 1978 г.",
    contactsMarital: "Семейное положение",
    contactsMaritalVal: "Замужем (1 сын, 1 дочь)",

    aboutTitle: "Обо мне",
    aboutText: "Я — учитель математики, преданная своему делу, с 9 годами богатого педагогического опыта. Моя главная цель — не просто повысить математическую грамотность учащихся, но и развить их логическое мышление, обеспечить умение применять формулы в жизни. Чтобы раскрыть внутренний потенциал каждого ученика, я сочетаю свои уроки с современными цифровыми технологиями, интересными логическими играми и индивидуальными методами обучения.",

    educationTitle: "Образование",
    educationUni: "Кыргызский национальный университет имени Жусупа Баласагына",
    educationYears: "1995 – 1999 • Степень бакалавра",
    educationSpecialty: "Специальность: Учитель математики",
    educationKnu: "КНУ",

    workTitle: "Опыт работы",
    workExperienceList: [
      {
        year: "2024 – по настоящее время",
        school: "Общеобразовательная школа №96",
        location: "город Бишкек",
        role: "Учитель математики",
        details: [
          "Использование современных методов для повышения математической грамотности учащихся.",
          "Участие в передовом учительском составе школы, организация открытых уроков.",
          "Интеграция цифровых технологий (GeoGebra, интерактивные задания) в учебный процесс."
        ]
      },
      {
        year: "2023 – 2024",
        school: "Учебно-воспитательный комплекс «Билим-Чырагы»",
        location: "город Бишкек",
        role: "Учитель  математики",
        details: [
          "Организация интенсивных подготовительных курсов к Общереспубликанскому тестированию (ОРТ) и государственным экзаменам по математике.",
          "Проведение дополнительных кружков, направленных на развитие логического мышления учащихся.",
          "Повышение качества знаний отстающих учеников на 35% благодаря индивидуальным программам обучения."
        ]
      },
      {
        year: "2017",
        school: "Лицей при Ошском технологическом университете",
        location: "город Ош",
        role: "Учитель математики",
        details: [
          "Преподавание углубленной математики и алгебры учащимся технического направления.",
          "Разработка заданий для внутренних математических олимпиад лицея.",
          "Усиление уровня подготовки к поступлению в высшие учебные заведения."
        ]
      },
      {
        year: "Промежуточные годы",
        school: "Средняя школа №27",
        location: "город Ош",
        role: "Учитель математики",
        details: [
          "Формирование у учащихся базовых математических теорий и геометрических понятий.",
          "Организация школьной математической недели и проведение интеллектуальных игр."
        ]
      },
      {
        year: "1999 – 2005",
        school: "Средняя школа имени Т. Алимбекова",
        location: "Кара-Суйский район",
        role: "Учитель математики",
        details: [
          "Начало педагогической карьеры, проведение методических исследований в качестве молодого специалиса.",
          "Успешные проекты по повышению интереса сельских школьников к математике."
        ]
      }
    ],

    goalTitle: "Профессиональная цель",
    goalText: "Раскрыть потенциал каждого учащегося и дать им глубокое и качественное образование с использованием современных цифровых педагогических инструментов. Подготовить их к будущему ОРТ и другим важным испытаниям, а также внести свой вклад в развитие сферы образования.",

    socialTitle: "Социальные сети",
    socialWhatsapp: "Связаться через WhatsApp",
    socialTelegram: "Telegram-канал",
    socialInstagram: "Профиль Instagram",

    achievementsTitle: "мои достижения",
    achievementsSubtitle: "Достижения и Награды",
    achievementsDesc: "Основные исторические гордости и успешные показатели за многолетний педагогический путь",
    achievementsList: [
      {
        title: "9 лет успешной педагогики",
        description: "Преподавала тысячам учеников в ведущих школах городов Бишкек и Ош, освещая их образовательный путь."
      },
      {
        title: "Высокие показатели ОРТ",
        description: "Более 85% учеников, обучавшихся у нее, получили высокие баллы на Общереспубликанском тестировании (ОРТ) и успешно поступили на бюджетные места в лучшие университеты страны."
      },
      {
        title: "Цифровой учитель 2026",
        description: "Сертифицированный эксперт по использованию современных программ GeoGebra, виртуальных математических лабораторий и интерактивных методов в преподавании."
      },
      {
        title: "Экспертиза в подготовке к олимпиадам",
        description: "Ее ученики регулярно занимают призовые места на районных и городских математических олимпиадах."
      }
    ],

    digitalTitleBadge: "ЦИФРОВАЯ ПЛОЩАДКА ОБУЧЕНИЯ",
    digitalTitle: "Математический цифровой уголок",
    digitalDesc: "В этом уголке вы можете воспользоваться специально разработанным ИИ-помощником Кулсунай эже и интерактивными учебными инструментами.",
    tabAssistant: "ИИ Помощник",
    tabQuiz: "Математический Тест",
    tabPythagoras: "Модель Пифагора",

    assistantTitle: "Кулсунай эже",
    assistantSubtitle: "Цифровой математический консультант",
    assistantWelcome: "Здравствуйте! Я — цифровой помощник Кулсунай эже по математике. По какой теме математики или по какой задаче вам нужна помощь? Напишите свой вопрос, давайте разберем вместе! 🌟",
    assistantInputPlaceholder: "Напишите свой вопрос по математике...",
    assistantSuggestedTitle: "Примеры вопросов:",
    assistantSuggestions: [
      "Объясните теорему Пифагора?",
      "Как решается уравнение 3x + 15 = 45?",
      "Как быстро освоить математику?",
      "Как правильно подготовиться к ОРТ?"
    ],
    assistantErrorMissingKey: "К сожалению, ключ Gemini API не настроен. Отвечаю в демо-режиме: Математика — это язык жизни! Продолжайте повторять формулы и расчеты. (API Key missing)",
    assistantErrorNetwork: "Извините, произошла ошибка сетевого соединения. Пожалуйста, попробуйте отправить вопрос еще раз чуть позже.",
    assistantResponseHeader: "Ответ Кулсунай эже:",
    assistantThinking: "Кулсунай эже думает...",
    assistantResetTitle: "Здравствуйте! Чат обновлен. По какой теме математики или по какой задаче вам нужна помощь? Напишите свой вопрос! 🌟",

    quizTitle: "Математический Тест Кулсунай эже",
    quizSubtitle: "Проверьте свои знания и получите цифровой сертификат!",
    quizReset: "Начать заново",
    quizSelectCategoryBadge: "ВЫБОР КАТЕГОРИИ",
    quizSelectCategoryTitle: "По какой теме вы будете проходить тест?",
    quizSelectCategoryDesc: "Выберите одно из трех основных математических направлений ниже и ответьте на интересные вопросы, подготовленные Кулсунай эже.",
    quizCatAlgebraTitle: "Алгебра",
    quizCatAlgebraDesc: "Уравнения, проценты, формулы и числовые вычисления.",
    quizCatGeometryTitle: "Геометрия",
    quizCatGeometryDesc: "Треугольники, теоремы, площади и свойства углов.",
    quizCatLogicTitle: "Логика",
    quizCatLogicDesc: "Интересные математические загадки для оттачивания мышления.",
    quizLoadingTitle: "Кулсунай эже готовит для вас тест...",
    quizLoadingDesc: "Пожалуйста, подождите немного (ИИ составляет вопросы)",
    quizQuestionProgress: "Вопрос",
    quizCheckAnswer: "Проверить ответ",
    quizNextQuestion: "Следующий вопрос",
    quizFinishQuiz: "Посмотреть результат",
    quizExplanationHeader: "Объяснение Кулсунай эже:",
    quizCongratulations: "Отлично! Вы завершили тест!",
    quizScoreCorrect: "Правильные ответы",
    quizScoreSuccessPercent: "Процент успеха",
    quizCertHeader: "СЕРТИФИКАТ",
    quizCertBe: "Настоящим подтверждается, что:",
    quizCertHolder: "Примерный ученик (Юный математик)",
    quizCertBody: "успешно сдал сложный математический тест по направлению и продемонстрировал высокий уровень знаний.",
    quizCertDate: "Дата выдачи:",
    quizCertTeacher: "Учитель:",
    quizCertChooseOther: "Выбрать другую тему",

    pythTitle: "Теорема Пифагора",
    pythSubtitle: "Интерактивное геометрическое моделирование (цифровой инструмент)",
    pythFormulaHeader: "Формула теоремы:",
    pythFormulaDesc: "Сумма квадратов катетов прямоугольного треугольника равна квадрату его гипотенузы.",
    pythSliderA: "катет 'a' (Высота)",
    pythSliderB: "катет 'b' (Основание)",
    pythCalcHeader: "Пошаговый расчет:",
    pythTipEgypt: "Отлично! Это классический египетский треугольник (соотношение 3, 4, 5)!",
    pythTipOther: "По мере изменения катетов гипотенуза также меняется по этому закону.",
    pythVisualLabel: "Визуальная масштабируемая модель",
    pythAreaA: "Площадь (a²):",
    pythAreaB: "Площадь (b²):",

    bookingTitle: "Запись на консультацию",
    bookingSubtitle: "Заполните форму ниже, чтобы забронировать место на индивидуальный урок Кулсунай эже",
    bookingErrorAllFields: "Пожалуйста, заполните все поля!",
    bookingLabelTopic: "направление урока",
    bookingLabelDate: "Выберите день",
    bookingLabelTime: "Выберите удобное время",
    bookingLabelName: "Ваше имя",
    bookingLabelPhone: "Номер телефона",
    bookingPlaceholderName: "Например: Асан Саматов",
    bookingPlaceholderPhone: "Например: +996 700 123 456",
    bookingBtnSubmit: "Перейти к оплате и регистрации",
    bookingSlipHeader: "Квитанция оплаты и регистрации",
    bookingSlipPending: "ОЖИДАЕТСЯ ОПЛАТА",
    bookingSlipStudent: "Ученик:",
    bookingSlipPhone: "Телефон:",
    bookingSlipTopic: "Направление урока:",
    bookingSlipTime: "Время:",
    bookingSlipPrice: "Стоимость консультации:",
    bookingSlipPriceVal: "1000 сом",
    bookingQrHeader: "MBANK QR-КОД",
    bookingQrInstruction: "Отсканируйте QR-код в приложении MBANK или нажмите эту кнопку для выполнения платежа.",
    bookingQrMbankDemoBtn: "[Демо] Оплатил через MBANK",
    bookingQrResetBtn: "Начать сначала",
    bookingSuccessTitle: "Ваше место успешно забронировано!",
    bookingSuccessDesc: "Оплата принята. Регистрационные данные отправлены Кулсунай эже.",
    bookingReceiptHeader: "Регистрационный талон на урок",
    bookingReceiptCode: "Код регистрации:",
    bookingReceiptName: "Имя ученика:",
    bookingReceiptTime: "Зарегистрированное время:",
    bookingReceiptTopic: "Тема урока:",
    bookingTipHeader: "Рекомендация Кулсунай эже:",
    bookingTipBody: "Пожалуйста, подготовьте свои вопросы или последнее домашнее задание за 5 минут до начала урока. Урок проводится онлайн или оффлайн в городе Бишкек.",
    bookingBtnAddNew: "Добавить новую запись",

    footerLogo: "К",
    footerName: "К. И. КАДЫРОВА",
    footerMotto: "Знание — ключ к будущему!",
    footerSubmotto: "математика — царица всех наук",
    footerCopyright: "© 2026 Кадырова Кулсунай Исмаиловна. Все права защищены.",
    footerSubtitle: "Педагогическое и цифровое консультационное портфолио",
  },
  en: {
    navHome: "Home",
    navAbout: "About Me",
    navResume: "Resume",
    navWork: "Experience",
    navDigitalCorner: "Digital Corner",
    navBooking: "Contact",
    shareTitle: "Kadyrova Kulsunai - Math Teacher",
    shareDesc: "Kadyrova Kulsunai Ismailovna — digital portfolio of a math teacher",
    shareToast: "Portfolio link successfully copied!",
    
    heroCategory: "Teacher of the Highest Category",
    heroLastName: "KADYROVA",
    heroFirstName: "KULSUNAI",
    heroMiddleName: "ISMAILOVNA",
    heroRole: "Teacher of Mathematics & Geometry",
    heroQuote: "Education is the fruit of sincere love and endless patience. It is very important to give a student not just knowledge, but also correct guidance and self-belief.",
    heroBtnDigital: "Mathematical Digital Corner",
    heroBtnBooking: "Book Private Lessons",

    contactsPhone: "Phone",
    contactsEmail: "Email",
    contactsAddress: "Address",
    contactsAddressVal: "Bishkek, Yrysky Str. 39",
    contactsBirthday: "Date of Birth",
    contactsBirthdayVal: "March 12, 1978",
    contactsMarital: "Marital Status",
    contactsMaritalVal: "Married (1 son, 1 daughter)",

    aboutTitle: "About Me",
    aboutText: "I am a math teacher dedicated to my profession with 9 years of rich teaching experience. My main goal is not just to improve the mathematical literacy of students, but also to develop their logical thinking and ensure their ability to apply formulas in life. To unlock the inner potential of each student, I combine my lessons with modern digital technologies, engaging logic games, and personalized teaching methods.",

    educationTitle: "Education",
    educationUni: "Kyrgyz National University named after Jusup Balasagyn",
    educationYears: "1995 – 1999 • Bachelor's Degree",
    educationSpecialty: "Specialty: Math Teacher",
    educationKnu: "KNU",

    workTitle: "Work Experience",
    workExperienceList: [
      {
        year: "2024 – present",
        school: "Secondary School №96",
        location: "Bishkek city",
        role: "Mathematics Teacher",
        details: [
          "Utilizing modern methods to improve students' mathematical literacy.",
          "Participating in the school's advanced teaching staff, organizing open lessons.",
          "Integrating digital technologies (GeoGebra, interactive tasks) into the educational process."
        ]
      },
      {
        year: "2023 – 2024",
        school: "«Bilim-Chyragy» Educational Complex",
        location: "Bishkek city",
        role: "Mathematics Teacher",
        details: [
          "Organizing intensive preparation courses for National Scholarship Test (ORT) and state mathematics exams.",
          "Conducting extracurricular clubs aimed at developing students' logical thinking.",
          "Increasing the knowledge quality of low-performing students by 35% through individual training programs."
        ]
      },
      {
        year: "2017",
        school: "Lyceum under Osh Technological University",
        location: "Osh city",
        role: "Mathematics Teacher",
        details: [
          "Teaching advanced mathematics and algebra to technical-track students.",
          "Developing tasks for internal mathematical olympiads of the lyceum.",
          "Strengthening the preparation level for university admission."
        ]
      },
      {
        year: "Intermediate years",
        school: "Secondary School №27",
        location: "Osh city",
        role: "Mathematics Teacher",
        details: [
          "Forming basic mathematical theories and geometric concepts in students.",
          "Organizing school math week and hosting intellectual games."
        ]
      },
      {
        year: "1999 – 2005",
        school: "Secondary School named after T. Alimbekov",
        location: "Kara-Suu district",
        role: "Mathematics Teacher",
        details: [
          "Starting the pedagogical career, conducting methodological research as a young professional.",
          "Successful projects to increase the interest of rural students in mathematics."
        ]
      }
    ],

    goalTitle: "Professional Goal",
    goalText: "To unlock the potential of each student and provide them with a deep and high-quality education using modern digital pedagogical tools. Prepare them for the future ORT and other important challenges, and contribute to the development of the education sector.",

    socialTitle: "Social Networks",
    socialWhatsapp: "Contact via WhatsApp",
    socialTelegram: "Telegram Channel",
    socialInstagram: "Instagram Profile",

    achievementsTitle: "achievements",
    achievementsSubtitle: "Achievements and Awards",
    achievementsDesc: "Main historical prides and successful indicators over many years of educational path",
    achievementsList: [
      {
        title: "9 Years of Successful Pedagogy",
        description: "Taught thousands of students in leading schools of Bishkek and Osh cities, lighting their educational path."
      },
      {
        title: "High ORT (National Test) Scores",
        description: "More than 85% of her students achieved high scores in the National Scholarship Test (ORT) and successfully entered tuition-free spots in the country's best universities."
      },
      {
        title: "Digital Teacher 2026",
        description: "Certified expert in using modern GeoGebra programs, virtual mathematics laboratories, and interactive methods in teaching."
      },
      {
        title: "Olympiad Preparation Expertise",
        description: "Her students regularly win prize positions in district and city mathematical olympiads."
      }
    ],

    digitalTitleBadge: "DIGITAL LEARNING PLATFORM",
    digitalTitle: "Mathematical Digital Corner",
    digitalDesc: "In this corner, you can use Kulsunai eje's specially prepared AI assistant and interactive learning tools.",
    tabAssistant: "AI Assistant",
    tabQuiz: "Math Quiz",
    tabPythagoras: "Pythagoras Model",

    assistantTitle: "Kulsunai eje",
    assistantSubtitle: "Digital Mathematical Consultant",
    assistantWelcome: "Hello! I am Kulsunai eje's digital math helper. What topic or problem do you need help with? Write down your question, and let's solve it together! 🌟",
    assistantInputPlaceholder: "Write your math question...",
    assistantSuggestedTitle: "Suggested questions:",
    assistantSuggestions: [
      "Explain the Pythagorean theorem?",
      "How to solve 3x + 15 = 45?",
      "How to master math quickly?",
      "How to prepare for ORT properly?"
    ],
    assistantErrorMissingKey: "Sorry, Gemini API key is not configured. Answering in demo mode: Mathematics is the language of life! Keep reviewing formulas and calculations. (API Key missing)",
    assistantErrorNetwork: "Sorry, a network connection error occurred. Please try sending your question again later.",
    assistantResponseHeader: "Kulsunai eje's answer:",
    assistantThinking: "Kulsunai eje is thinking...",
    assistantResetTitle: "Hello! Chat refreshed. What math topic or problem do you need help with? Write down your question! 🌟",

    quizTitle: "Kulsunai eje's Mathematical Quiz",
    quizSubtitle: "Test your knowledge and get a digital certificate!",
    quizReset: "Restart",
    quizSelectCategoryBadge: "SELECT CATEGORY",
    quizSelectCategoryTitle: "Which topic will you test on?",
    quizSelectCategoryDesc: "Choose one of the three main mathematical directions below and answer the interesting questions prepared by Kulsunai eje.",
    quizCatAlgebraTitle: "Algebra",
    quizCatAlgebraDesc: "Equations, percentages, formulas, and numerical calculations.",
    quizCatGeometryTitle: "Geometry",
    quizCatGeometryDesc: "Triangles, theorems, areas, and angle properties.",
    quizCatLogicTitle: "Logic",
    quizCatLogicDesc: "Fun mathematical riddles to sharpen your thinking.",
    quizLoadingTitle: "Kulsunai eje is preparing a quiz for you...",
    quizLoadingDesc: "Please wait a moment (AI preparing questions)",
    quizQuestionProgress: "Question",
    quizCheckAnswer: "Check Answer",
    quizNextQuestion: "Next Question",
    quizFinishQuiz: "View Result",
    quizExplanationHeader: "Kulsunai eje's explanation:",
    quizCongratulations: "Excellent! You finished the quiz!",
    quizScoreCorrect: "Correct Answers",
    quizScoreSuccessPercent: "Success Percentage",
    quizCertHeader: "CERTIFICATE",
    quizCertBe: "This certifies that:",
    quizCertHolder: "Exemplary Student (Young Mathematician)",
    quizCertBody: "successfully passed the challenging math quiz and demonstrated a high level of knowledge quality.",
    quizCertDate: "Date Issued:",
    quizCertTeacher: "Teacher:",
    quizCertChooseOther: "Select Other Topic",

    pythTitle: "Pythagorean Theorem",
    pythSubtitle: "Interactive geometric modeling (digital tool)",
    pythFormulaHeader: "Theorem formula:",
    pythFormulaDesc: "The sum of the squares of the legs of a right-angled triangle is equal to the square of its hypotenuse.",
    pythSliderA: "leg 'a' (Height)",
    pythSliderB: "leg 'b' (Base)",
    pythCalcHeader: "Step-by-step calculation:",
    pythTipEgypt: "Excellent! This is a classic Egyptian triangle (ratio 3, 4, 5)!",
    pythTipOther: "As the legs change, the hypotenuse also changes according to this law.",
    pythVisualLabel: "Visual scaled model",
    pythAreaA: "Area (a²):",
    pythAreaB: "Area (b²):",

    bookingTitle: "Book a Consultation",
    bookingSubtitle: "Fill out the form below to reserve a spot for Kulsunai eje's private lesson",
    bookingErrorAllFields: "Please fill out all fields!",
    bookingLabelTopic: "lesson topic",
    bookingLabelDate: "Select Date",
    bookingLabelTime: "Select convenient time",
    bookingLabelName: "Your Name",
    bookingLabelPhone: "Your Phone",
    bookingPlaceholderName: "Example: John Smith",
    bookingPlaceholderPhone: "Example: +996 700 123 456",
    bookingBtnSubmit: "Proceed to Payment & Booking",
    bookingSlipHeader: "Payment & Booking Receipt",
    bookingSlipPending: "PAYMENT PENDING",
    bookingSlipStudent: "Student:",
    bookingSlipPhone: "Phone:",
    bookingSlipTopic: "Lesson Topic:",
    bookingSlipTime: "Time:",
    bookingSlipPrice: "Consultation Price:",
    bookingSlipPriceVal: "1000 KGS",
    bookingQrHeader: "MBANK QR CODE",
    bookingQrInstruction: "Scan the QR code in your MBANK application or press this button to process.",
    bookingQrMbankDemoBtn: "[Demo] Paid with MBANK",
    bookingQrResetBtn: "Start Over",
    bookingSuccessTitle: "Your spot has been successfully booked!",
    bookingSuccessDesc: "Payment accepted. Booking details sent to Kulsunai eje.",
    bookingReceiptHeader: "Lesson Booking Ticket",
    bookingReceiptCode: "Booking Code:",
    bookingReceiptName: "Student Name:",
    bookingReceiptTime: "Booked Time:",
    bookingReceiptTopic: "Lesson Topic:",
    bookingTipHeader: "Kulsunai eje's advice:",
    bookingTipBody: "Please prepare your questions or last homework assignment 5 minutes before the lesson starts. Lessons can be held online or offline in Bishkek.",
    bookingBtnAddNew: "Add new booking",

    footerLogo: "K",
    footerName: "K. I. KADYROVA",
    footerMotto: "Knowledge is the key to the future!",
    footerSubmotto: "mathematics is the queen of all sciences",
    footerCopyright: "© 2026 Kadyrova Kulsunai Ismailovna. All rights reserved.",
    footerSubtitle: "Pedagogical and Digital Consultation Portfolio",
  }
};
