import { MapPin, Plus, Braces, Sparkles } from 'lucide-react'
import { labels, tr, type Lang } from './i18n'

const bio = tr(
  'Я начинающий разработчик с техническим образованием. Интерес к промышленной автоматизации привёл меня к программированию. Так появился мой учебный симулятор для работы с приборами и электрическими схемами.',
  'Мен техникалық білім алған, бағдарламалауды енді бастаған әзірлеушімін. Өнеркәсіпті автоматтандыруға қызығушылығым мені бағдарламалауға алып келді. Осылайша аспаптармен және электр сұлбаларымен жұмыс істеуге арналған оқу тренажерімді жасадым.',
  'I’m a junior developer with a technical education. My interest in industrial automation led me to programming and inspired my training simulator for electrical circuits and instrumentation.',
)
const focus = tr(
  'Мне нравится разбирать задачу на шаги и находить, что можно поручить коду. Изучаю, как применять ИИ в ботах и веб-приложениях.',
  'Тапсырманы кезеңдерге бөліп, қай жұмысты кодқа тапсыруға болатынын анықтаған ұнайды. Боттар мен веб-қосымшаларда ЖИ қолдануды зерттеп жүрмін.',
  'I enjoy breaking a task into steps and finding the parts that code can handle. I’m exploring how AI can help in bots and web apps.',
)
const groups = [
  {
    title: tr('Изучаю самостоятельно', 'Өз бетіммен үйреніп жүрмін', 'Self-directed learning'),
    icon: Braces,
    items: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'Telegram Bot API', 'Git', 'GitHub'],
  },
  {
    title: tr('ИИ в разработке', 'Әзірлеудегі ЖИ', 'AI development tools'),
    icon: Sparkles,
    items: ['ChatGPT', 'Codex'],
  },
]
type Props = { lang: Lang }
export function About({ lang }: Props) {
  return (
    <section id="about" className="wrap block-section">
      <h2>{labels.about[lang]}</h2>
      <div className="bento">
        <article className="panel profile">
          <h3>
            {tr('Даниил', 'Даниил', 'Daniil')[lang]} <span>/ LOKZSO</span>
          </h3>
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            {tr('Степногорск, Казахстан', 'Степногорск, Қазақстан', 'Stepnogorsk, Kazakhstan')[lang]}
          </div>
          <p>{bio[lang]}</p>
          <p>{focus[lang]}</p>
        </article>
        {groups.map((g) => (
          <article key={g.title.en} className="panel">
            <h3>
              <g.icon size={22} />
              {g.title[lang]}
            </h3>
            <ul className="tags flex flex-wrap gap-2">
              {g.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
const steps = [
  tr('Обсуждаем задачу', 'Міндетті талқылаймыз', 'Discuss the goal'),
  tr('Составляем техническое задание', 'Техникалық тапсырма жасаймыз', 'Define the requirements'),
  tr('Согласуем стоимость', 'Бағасын келісеміз', 'Agree on the price'),
  tr('Разрабатываю проект', 'Жобаны әзірлеймін', 'Build the project'),
  tr('Тестирую функции', 'Функцияларды тексеремін', 'Test the features'),
  tr('Передаю результат', 'Нәтижені тапсырамын', 'Hand over the result'),
]
export function Process({ lang }: Props) {
  return (
    <section className="wrap block-section" id="process">
      <h2>{labels.process[lang]}</h2>
      <ol className="steps panel">
        {steps.map((s, i) => (
          <li key={i}>
            <span>0{i + 1}</span>
            {s[lang]}
          </li>
        ))}
      </ol>
    </section>
  )
}
const questions = [
  [
    tr('С чего начать?', 'Неден бастаймыз?', 'How do I get started?'),
    tr(
      'Опишите, кто будет пользоваться проектом и какую задачу он должен решать. Если есть примеры, приложите ссылки. Для первого обсуждения этого достаточно.',
      'Жобаны кім қолданатынын және қандай мәселені шешу керегін жазыңыз. Үлгілер болса, сілтемелерін қосыңыз. Алғашқы талқылауға осы жеткілікті.',
      'Tell me who will use the project and what it should do. Share links to examples if you have any. That’s enough for a first conversation.',
    ),
  ],
  [
    tr(
      'Калькулятор показывает итоговую цену?',
      'Калькулятор соңғы бағаны көрсете ме?',
      'Is the estimate a final price?',
    ),
    tr(
      'Нет. Расчёт в тенге помогает оценить бюджет. Итоговую цену и сроки согласуем после того, как определим функции и требования.',
      'Жоқ. Теңгемен есептелген сома бюджетті жоспарлауға көмектеседі. Соңғы баға мен мерзімді талаптар мен функцияларды анықтаған соң келісеміз.',
      'No. The estimate in tenge helps you plan a budget. We’ll agree on the final price and timeline once the requirements are clear.',
    ),
  ],
  [
    tr('Нужно ли платить за хостинг?', 'Хостингке ақы төлеу керек пе?', 'Will I need to pay for hosting?'),
    tr(
      'Статический сайт можно разместить бесплатно. Боту для круглосуточной работы может понадобиться сервер. Хостинг и тарифы внешних сервисов обсудим отдельно.',
      'Статикалық сайтты тегін орналастыруға болады. Боттың тәулік бойы жұмыс істеуіне сервер қажет болуы мүмкін. Хостинг пен сыртқы қызмет ақысын бөлек талқылаймыз.',
      'Static sites can be hosted for free. An always-on bot may need a server. We’ll discuss hosting and third-party fees separately.',
    ),
  ],
  [
    tr('Куда уходит заявка?', 'Өтінім қайда жіберіледі?', 'Where does the request go?'),
    tr(
      'Форма готовит текст на вашем устройстве. Его можно скопировать, скачать или открыть в Telegram и почте. Отправку сообщения вы подтверждаете в приложении.',
      'Форма мәтінді құрылғыңызда дайындайды. Оны көшіріп, жүктеп немесе Telegram мен электрондық поштада аша аласыз. Хабарламаны қолданбада өзіңіз жібересіз.',
      'The form prepares text on your device. Copy it, download it, or open a draft in Telegram or email. You decide when to send it in the app.',
    ),
  ],
]
export function FAQ({ lang }: Props) {
  return (
    <section className="wrap block-section faq" id="faq">
      <h2>{labels.faq[lang]}</h2>
      <div>
        {questions.map(([q, a]) => (
          <details key={q.en}>
            <summary>
              {q[lang]}
              <Plus size={19} />
            </summary>
            <p>{a[lang]}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
