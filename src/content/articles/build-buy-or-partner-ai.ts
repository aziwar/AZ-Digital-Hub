import type { Article } from './types'

const article: Article = {
  slug: 'build-buy-or-partner-ai',
  datePublished: '2026-10-31',
  dateModified: '2026-12-27',
  image: '/images/articles/build-buy-or-partner-ai.webp',
  en: {
    title: 'Build, Buy or Partner: Choosing Your Route to AI',
    description:
      'Should your team build an AI solution, buy a product or work with a partner? Compare what each option asks of your company.',
    imageAlt: 'A fork in a quiet road at dawn with three clear paths, one a paved lane, one a gravel path and one a footbridge over a stream.',
    body: [
      {
        type: 'p',
        text: 'Your managers may agree on what the company needs and still disagree on how to get it. Who should build the solution, and who will look after it?',
      },
      { type: 'h2', text: 'The problem: "Everyone gives us a different answer"' },
      {
        type: 'p',
        text: 'Each advisor has a favourite. A software team wants to build. A vendor wants to sell. A consultant wants to be hired. Each answer sounds reasonable, and none of them starts from your situation.',
      },
      {
        type: 'p',
        text: 'The decision is also easy to rush. The pressure to show progress pushes companies to choose a route before they have written down what they actually need.',
      },
      { type: 'h2', text: 'What it costs' },
      {
        type: 'ul',
        items: [
          'Building what you should have bought: months spent on something that already exists, and a system your team must now maintain.',
          'Buying what you should have built: a product that forces your process to bend around it, and a dependency that is hard to leave.',
          'Partnering without clear ownership: you rely on someone else for knowledge that your company should hold itself.',
          'Hidden running costs: the price to start is visible, while the cost of running, updating and supporting the capability over time is not.',
          'A second attempt: when the first route fails, the company pays twice and the next proposal faces a sceptical room.',
        ],
      },
      { type: 'h2', text: 'The turning point: ask the questions before you choose the route' },
      {
        type: 'p',
        text: 'There is no route that is right for everyone. The right one depends on a handful of questions, and they are better answered in writing before any contract or hiring decision.',
      },
      {
        type: 'ol',
        items: [
          'What exactly must it do? Describe the business outcome, not the technology. A vague need leads to a wrong choice on any route.',
          'Does it set us apart? If the capability is a real advantage for your company, owning it has value. If it is a common need, a ready product may be enough.',
          'What information will it touch? Decide which data is sensitive and where it is allowed to live before looking at options.',
          'Who runs it after launch? Someone must look after it, improve it and answer for it. If no one in your company can, say so honestly.',
          'How easily could we change course? Prefer a route where leaving is possible without starting from zero.',
          'How does it perform in Arabic and English? Test this on your own examples, not on a demonstration.',
          'What does it cost to own over time? Compare the full cost of running it, not only the cost of starting.',
        ],
      },
      { type: 'h2', text: 'What changes' },
      {
        type: 'p',
        text: 'Instead of competing opinions, management receives a written recommendation with reasons. For each capability it says whether to build, buy or partner, and what would change that advice.',
      },
      {
        type: 'p',
        text: 'The decision becomes one the management team can approve with confidence, because the trade-offs are visible. Ownership, risk and running cost are on the table before money is spent.',
      },
      {
        type: 'quote',
        text: 'Compare the cost of running and maintaining each option as well as its purchase or build cost.',
      },
      { type: 'h2', text: 'What this means for your company' },
      {
        type: 'p',
        text: 'Before you sign, hire or start building, write down your answers to the questions above. If you cannot answer two or three of them, that is the first piece of work to do, and it is far better to find that out now.',
      },
      {
        type: 'p',
        text: 'Compare the options against the same business need before committing.',
      },
    ],
  },
  ar: {
    title: 'بناء أم شراء أم شراكة: كيف تختار طريقك إلى الذكاء الاصطناعي',
    description:
      'هل يطوّر فريقك حل الذكاء الاصطناعي، أم تشتري منتجًا جاهزًا، أم تستعين بشريك؟ قارن ما يتطلّبه كل خيار من شركتك.',
    imageAlt: 'مفترق في طريق هادئ عند الفجر بثلاثة مسارات واضحة: ممر معبّد ومسار من الحصى وجسر مشاة فوق جدول ماء.',
    body: [
      {
        type: 'p',
        text: 'قد تتفق الإدارة على حاجة الشركة وتختلف على طريقة تلبيتها. من يطوّر الحل؟ ومن يتولى متابعته بعد التشغيل؟',
      },
      { type: 'h2', text: 'المشكلة: «كل من نسأله يعطينا جوابًا مختلفًا»' },
      {
        type: 'p',
        text: 'لكل مستشار خيار مفضل. فريق البرمجة يريد أن يبني، والمورّد يريد أن يبيع، والاستشاري يريد أن يُستعان به. كل جواب يبدو معقولًا، ولا واحد منها ينطلق من وضع شركتك.',
      },
      {
        type: 'p',
        text: 'والقرار سهل الاستعجال أيضًا. فالضغط لإظهار التقدم يدفع الشركات إلى اختيار طريق قبل أن تدوّن ما تحتاج إليه فعلًا.',
      },
      { type: 'h2', text: 'التكلفة الحقيقية' },
      {
        type: 'ul',
        items: [
          'بناء ما كان ينبغي شراؤه: أشهر تُقضى في شيء موجود أصلًا، ونظام يضطر فريقك الآن إلى صيانته.',
          'شراء ما كان ينبغي بناؤه: منتج يفرض عليك تغيير إجراءاتك لتناسبه، ويصعب الاستغناء عنه لاحقًا.',
          'شراكة بلا ملكية واضحة: تعتمد على غيرك في معرفة ينبغي أن تحتفظ بها شركتك بنفسها.',
          'تكاليف تشغيل خفية: ثمن البداية ظاهر، أما تكلفة التشغيل والتحديث والدعم مع مرور الوقت فغير ظاهرة.',
          'محاولة ثانية: حين يفشل الطريق الأول تدفع الشركة مرتين، وتنظر الإدارة بتشكك إلى المقترح التالي.',
        ],
      },
      { type: 'h2', text: 'نقطة التحول: اطرح الأسئلة قبل أن تختار الطريق' },
      {
        type: 'p',
        text: 'لا يوجد طريق يناسب الجميع. والطريق الصحيح يتوقف على مجموعة من الأسئلة، والأفضل الإجابة عنها كتابةً قبل أي عقد أو قرار توظيف.',
      },
      {
        type: 'ol',
        items: [
          'ما الذي يجب أن ينجزه الحل بالضبط؟ صف النتيجة المطلوبة للعمل لا التقنية. الحاجة الغامضة تقود إلى اختيار خاطئ في أي طريق.',
          'هل تميّزنا هذه القدرة؟ إذا كانت تمنح شركتك ميزة حقيقية فامتلاكها له قيمة. وإذا كانت تلبّي حاجة شائعة فقد يكفي منتج جاهز.',
          'ما المعلومات التي ستتعامل معها؟ حدّد البيانات الحساسة وأين يُسمح لها أن تُحفظ قبل النظر في الخيارات.',
          'من يشغّلها بعد الإطلاق؟ لا بد من أحد يرعاها ويحسّنها ويكون مسؤولًا عنها. فإذا لم يكن في شركتك من يستطيع ذلك، فقل ذلك بصراحة.',
          'ما مدى سهولة تغيير المسار؟ فضّل طريقًا يمكن الخروج منه دون البدء من الصفر.',
          'كيف يكون أداؤها بالعربية والإنجليزية؟ اختبر ذلك بأمثلتك أنت لا بعرض تجريبي.',
          'كم تكلّف ملكيتها مع الوقت؟ قارن التكلفة الكاملة للتشغيل لا تكلفة البداية فقط.',
        ],
      },
      { type: 'h2', text: 'ماذا يتغير' },
      {
        type: 'p',
        text: 'بدلًا من آراء متنافسة، تتلقى الإدارة توصية مكتوبة مع أسبابها. توضح لكل حاجة ما إذا كان الأنسب بناء الحل أو شراءه أو الاستعانة بشريك، وما الذي قد يغيّر هذه التوصية.',
      },
      {
        type: 'p',
        text: 'ويصبح القرار قرارًا تستطيع الإدارة اعتماده بثقة، لأن مزايا كل خيار وما يتطلّبه من تنازلات واضحة. فالملكية والمخاطر وتكلفة التشغيل كلها على الطاولة قبل أن يُنفق المال.',
      },
      {
        type: 'quote',
        text: 'قارن تكلفة تشغيل كل خيار وصيانته، إلى جانب تكلفة شرائه أو بنائه.',
      },
      { type: 'h2', text: 'ماذا يعني هذا لشركتك؟' },
      {
        type: 'p',
        text: 'قبل أن توقّع أو توظّف أو تبدأ البناء، دوّن إجاباتك عن الأسئلة أعلاه. فإذا عجزت عن الإجابة عن اثنين أو ثلاثة منها، فذلك أول عمل ينبغي إنجازه، ومن الأفضل بكثير أن تعرف ذلك الآن.',
      },
      {
        type: 'p',
        text: 'قارن الخيارات على أساس حاجة العمل نفسها قبل أن تلتزم بأيّ منها.',
      },
    ],
  },
}

export default article
