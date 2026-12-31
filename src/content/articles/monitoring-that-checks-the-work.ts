import type { Article } from './types'

const article: Article = {
  slug: 'monitoring-that-checks-the-work',
  datePublished: '2026-10-23',
  dateModified: '2026-10-24',
  image: '/images/articles/monitoring-that-checks-the-work.webp',
  en: {
    title: 'How to Know Whether Automated Work Is Getting Done',
    description:
      'Check completed work and delayed requests, agree who responds to a stoppage, and ask your supplier to show how warnings reach that person.',
    imageAlt: 'An empty, idle conveyor line in front of a wall of green status lights, with one amber warning light glowing beside it.',
    body: [
      {
        type: 'p',
        text: 'Customer requests can remain unanswered even when your systems appear to be running normally. If your reports only show that a system is available, a manager may not see that work has stopped. Decide which completed result you need to see and when a delay should trigger action.',
      },
      { type: 'h2', text: 'The problem: a working system with unfinished requests' },
      {
        type: 'p',
        text: 'For example, a company might check that its application opens and assume that incoming requests are being handled. But opening the application does not show whether anyone has received an answer. Management needs to see the progress of the work behind the screen.',
      },
      {
        type: 'p',
        text: 'Look for requests that have arrived but have not moved forward, and work that has started but has not finished. A check that only asks whether the system responds cannot answer those questions. Agree what completion means for the process your team relies on.',
      },
      { type: 'h2', text: 'What it costs' },
      {
        type: 'ul',
        items: [
          'Unnoticed delays: work can stop while waiting requests continue to build up.',
          'Customer complaints: a customer may report the delay before anyone in the company spots it.',
          'Misplaced confidence: staff may stop checking unfinished work if a status screen tells them everything is running normally.',
        ],
      },
      {
        type: 'p',
        text: 'This matters when work is handled automatically and nobody is watching each step. Agree who will notice a delay and who will act on it. Do not leave that responsibility unclear simply because the work no longer needs someone to perform every step.',
      },
      { type: 'h2', text: 'Decide what the team needs to see' },
      {
        type: 'p',
        text: 'With the people responsible for the process, describe the result you expect and how long work can reasonably wait. Ask for a view of completed and unfinished work. A delay should be visible even when the application itself still opens normally.',
      },
      {
        type: 'ul',
        items: [
          'Completed work: check whether requests reach the agreed end point within the expected time. Treat an unexplained pause as something to investigate.',
          'Basic resources: ask the supplier to check whether limited storage space could stop the work, and how the team would find out.',
          'Resuming work: agree who may restart a stopped process and when a person must review it first. Ask the supplier to explain what restarting will do.',
          'Warnings: agree how the responsible person will be told if work stops, and check that the warning can arrive even if the affected service is unavailable.',
        ],
      },
      {
        type: 'p',
        text: 'Ask the supplier to demonstrate that last point. If a warning depends entirely on the service that has stopped, it may not reach anyone. Have the responsible person confirm receipt, rather than assuming that a warning shown on a screen has been seen.',
      },
      { type: 'h2', text: 'What to ask a supplier' },
      {
        type: 'p',
        text: 'Ask the supplier to show what you would see if requests arrived but no work finished. Would the delay be visible? Who would receive the warning? What should that person do next? Ask how the team will confirm that waiting work has been completed after the process resumes.',
      },
      {
        type: 'quote',
        text: 'Check the completed results after a restart before treating the delay as resolved.',
      },
      { type: 'h2', text: 'The first step for your company' },
      {
        type: 'p',
        text: 'Choose a process your team already relies on and compare the latest completed work with the requests still waiting. Agree what delay needs attention, who receives the warning and who is responsible for responding. Write those decisions where the team can find them.',
      },
      {
        type: 'p',
        text: 'Review a stopped-work scenario with the supplier and the person responsible. Check that the warning arrives and that the next action is understood. Use what is missing from that review to decide what to improve before applying the same checks to other processes.',
      },
      {
        type: 'p',
        text: 'If this sounds familiar and you would like to talk it through, the WhatsApp button on this page is the quickest way to reach me.',
      },
    ],
  },
  ar: {
    title: 'كيف تتأكد من إنجاز العمل المؤتمت؟',
    description:
      'تابع العمل المنجز والطلبات المتأخرة، وحدّد من يتولى التصرف عند التوقف، واطلب من المورّد توضيح طريقة وصول التنبيه إليه.',
    imageAlt: 'خط إنتاج فارغ ومتوقف أمام جدار من مؤشرات خضراء، وبجانبه ضوء تحذير كهرماني واحد.',
    body: [
      {
        type: 'p',
        text: 'قد تبقى طلبات العملاء بلا رد رغم أن أنظمتك تبدو سليمة. إذا كانت تقارير المتابعة تكتفي بإظهار أن النظام متاح، فقد لا يرى المدير أن العمل قد توقف. حدّد النتيجة المنجزة التي تريد متابعتها، ومتى يستدعي التأخير تدخلًا.',
      },
      { type: 'h2', text: 'المشكلة: النظام يعمل والطلبات لم تُنجز' },
      {
        type: 'p',
        text: 'قد تكتفي شركة، مثلًا، بالتحقق من أن التطبيق يفتح، وتفترض أن الطلبات الواردة تُعالَج. لكن فتح التطبيق لا يثبت أن أحدًا تلقّى إجابة. تحتاج الإدارة إلى متابعة تقدّم العمل الذي يجري خلف الشاشة.',
      },
      {
        type: 'p',
        text: 'ابحث عن الطلبات التي وصلت ولم تنتقل إلى الخطوة التالية، والأعمال التي بدأت ولم تكتمل. الفحص الذي يقتصر على استجابة النظام لا يجيب عن هذه الأسئلة. اتفقوا على ما يُعدّ إنجازًا للإجراء الذي يعتمد عليه فريقكم.',
      },
      { type: 'h2', text: 'التكلفة الحقيقية' },
      {
        type: 'ul',
        items: [
          'تأخير لا يُلاحظ: قد يتوقف العمل بينما تستمر الطلبات المعلّقة في التراكم.',
          'شكاوى العملاء: قد يبلّغ العميل عن التأخير قبل أن ينتبه إليه أحد في الشركة.',
          'ثقة في غير محلها: قد يتوقف الموظفون عن مراجعة العمل المعلّق إذا أظهرت شاشة المتابعة أن كل شيء يسير بصورة طبيعية.',
        ],
      },
      {
        type: 'p',
        text: 'تزداد أهمية ذلك حين يُنجز العمل تلقائيًا ولا يراقب أحد كل خطوة. اتفقوا على من يلاحظ التأخير ومن يتصرف عند حدوثه. ولا تتركوا المسؤولية غامضة لمجرد أن العمل لم يعد يحتاج إلى شخص ينفّذ كل خطوة.',
      },
      { type: 'h2', text: 'حدّد ما يحتاج الفريق إلى متابعته' },
      {
        type: 'p',
        text: 'صِف مع المسؤولين عن الإجراء النتيجة المتوقعة والمدة التي يُسمح فيها ببقاء الطلب معلّقًا. اطلب عرضًا يوضح ما أُنجز وما لم يكتمل. ينبغي أن يظهر التأخير حتى لو ظل التطبيق يفتح بصورة طبيعية.',
      },
      {
        type: 'ul',
        items: [
          'العمل المنجز: تحقّق من وصول الطلبات إلى النتيجة المتفق عليها في الوقت المتوقع. وأي توقف غير مفسّر يستدعي البحث عن سببه.',
          'الموارد الأساسية: اسأل المورّد عما إذا كان نقص مساحة التخزين قد يوقف العمل، وكيف سيعرف الفريق بذلك.',
          'استئناف العمل: اتفقوا على من يحق له إعادة تشغيل الإجراء المتوقف، ومتى تلزم مراجعة بشرية قبل ذلك. واطلب من المورّد شرح ما سيحدث عند إعادة التشغيل.',
          'التنبيهات: اتفقوا على طريقة إبلاغ المسؤول إذا توقف العمل، وتحققوا من وصول التنبيه حتى لو تعطلت الخدمة المعنية.',
        ],
      },
      {
        type: 'p',
        text: 'اطلب من المورّد تجربة النقطة الأخيرة أمامكم. إذا كان وصول التنبيه يعتمد بالكامل على الخدمة التي توقفت، فقد لا يصل إلى أحد. اطلب من المسؤول تأكيد الاستلام، ولا تفترض أن ظهور التنبيه على الشاشة يعني أنه رآه.',
      },
      { type: 'h2', text: 'ما الذي تسأل عنه المورّد؟' },
      {
        type: 'p',
        text: 'اطلب من المورّد أن يوضح ما ستراه إذا وصلت الطلبات ولم يُنجز أي عمل. هل سيظهر التأخير؟ ومن سيتلقى التنبيه؟ وما الخطوة التالية التي عليه اتخاذها؟ اسأل كيف سيتحقق الفريق من إنجاز العمل المعلّق بعد استئناف الإجراء.',
      },
      {
        type: 'quote',
        text: 'تحقّق من النتائج المنجزة بعد إعادة التشغيل قبل اعتبار التأخير قد عولج.',
      },
      { type: 'h2', text: 'الخطوة الأولى في شركتك' },
      {
        type: 'p',
        text: 'اختر إجراءً يعتمد عليه فريقك، وقارن آخر ما أُنجز بالطلبات التي ما زالت تنتظر. اتفقوا على التأخير الذي يستدعي الانتباه، ومن يتلقى التنبيه، ومن يتحمّل مسؤولية التصرف. دوّنوا هذه القرارات في مكان يرجع إليه الفريق.',
      },
      {
        type: 'p',
        text: 'راجع حالة افتراضية لتوقف العمل مع المورّد والمسؤول عن الإجراء. تحقّق من وصول التنبيه وفهم الخطوة التالية. وبناءً على أوجه القصور التي تكشفها المراجعة، حدّد ما ينبغي تحسينه قبل تطبيق الفحوص نفسها على إجراءات أخرى.',
      },
      {
        type: 'p',
        text: 'إذا بدا لك هذا مألوفًا ورغبت في الحديث عنه، فالضغط على زر واتساب في هذه الصفحة هو أسرع طريقة للتواصل معي.',
      },
    ],
  },
}

export default article
