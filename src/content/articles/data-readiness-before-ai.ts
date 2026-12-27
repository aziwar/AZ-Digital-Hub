import type { Article } from './types'

const article: Article = {
  slug: 'data-readiness-before-ai',
  datePublished: '2026-11-01',
  dateModified: '2026-12-27',
  image: '/images/articles/data-readiness-before-ai.webp',
  en: {
    title: 'Get Your Data Ready Before an AI Project',
    description:
      'Scattered files, unclear owners, old versions and systems that cannot connect stall AI projects. A readiness review gives you a short list of fixes, in order.',
    imageAlt: 'A dark archive room at night with tidy plain boxes on shelves and one shelf softly lit in blue.',
    body: [
      {
        type: 'p',
        text: 'Imagine a company that decides to put an AI assistant on top of its contracts, price lists and customer records. The project starts well. Then the team discovers it cannot find the right files.',
      },
      { type: 'h2', text: 'The problem: "The AI is only as good as what we give it"' },
      {
        type: 'p',
        text: 'An AI project reads your information. If that information is scattered, out of date or locked inside systems that do not talk to each other, the result will be unreliable, however good the tool is.',
      },
      {
        type: 'p',
        text: 'These problems usually stay hidden until someone tries to use the information for something new. Four of them are worth checking first.',
      },
      { type: 'h2', text: 'Where it goes wrong' },
      {
        type: 'ul',
        items: [
          'Scattered files: the same kind of document sits in shared folders, personal drives, email attachments and chat apps, and nobody can say which place is the real one.',
          'Unclear ownership: nobody is responsible for a given set of documents or records, so nobody can say whether it is complete or correct.',
          'Outdated versions: several copies of a price list or policy exist, and the old one is as easy to find as the new one. An AI tool cannot tell which one you meant.',
          'Systems that cannot be connected: information sits in an older system with no way to export it or link it to anything else. It has to be copied by hand.',
        ],
      },
      { type: 'h2', text: 'The turning point: review readiness before you build' },
      {
        type: 'p',
        text: 'Before choosing a tool, look honestly at what the project will depend on. A readiness review does this in a structured way, and it ends with a short list of fixes in order, not a long report.',
      },
      {
        type: 'ol',
        items: [
          'List what the project needs. Name the documents, records and systems the use case relies on, and where each one lives today.',
          'Find the owner. For each source, name one person who is responsible for keeping it correct. If no one can be named, that is the first finding.',
          'Check the version. Confirm which copy is current, and decide what happens to the others: archive, merge or remove.',
          'Test the connections. Ask whether each system can share its information in a usable form, or whether it is a closed box.',
          'Order the fixes. Put them in sequence: what unblocks the most, what is quick, what needs a decision from management, and what can wait.',
        ],
      },
      { type: 'h2', text: 'What changes' },
      {
        type: 'p',
        text: 'You get a short list of fixes in a sensible order, each with an owner. Some are small, such as agreeing where the current price list lives. Others need a decision, such as replacing a system that cannot be connected.',
      },
      {
        type: 'p',
        text: 'The project then starts on firmer ground. Surprises show up on paper rather than halfway through the build, and the fixes help the business even if the AI work comes later.',
      },
      {
        type: 'quote',
        text: 'Tidy information is not a luxury for AI. It is the raw material.',
      },
      { type: 'h2', text: 'What this means for your company' },
      {
        type: 'p',
        text: 'Pick the use case you most want to start with, and ask four questions. Where does the information live? Who owns it? Is it the current version? Can the system share it?',
      },
      {
        type: 'p',
        text: 'If any answer is unclear, a readiness review is the sensible first step. It is part of my AI readiness and strategy service, which includes a data and systems readiness review and a prioritised plan. It is the same approach I apply in the AI solutions I have delivered for large enterprises and public-sector organisations over the past year.',
      },
      {
        type: 'p',
        text: 'If this sounds familiar and you would like to talk it through, the WhatsApp button on this page is the quickest way to reach me.',
      },
    ],
  },
  ar: {
    title: 'جهّز بياناتك قبل مشروع الذكاء الاصطناعي',
    description:
      'ملفات متفرقة ومسؤوليات غامضة ونسخ قديمة وأنظمة لا يمكن ربطها تعطّل مشاريع الذكاء الاصطناعي. مراجعة الجاهزية تعطيك قائمة قصيرة من الإصلاحات بترتيب واضح.',
    imageAlt: 'غرفة أرشيف مظلمة ليلًا، فيها صناديق بسيطة مرتبة على الرفوف، ورف واحد مضاء بهدوء باللون الأزرق.',
    body: [
      {
        type: 'p',
        text: 'تخيّل شركة قررت أن تضع مساعدًا ذكيًا فوق عقودها وقوائم أسعارها وسجلات عملائها. يبدأ المشروع بداية جيدة، ثم يكتشف الفريق أنه لا يستطيع العثور على الملفات الصحيحة.',
      },
      { type: 'h2', text: 'المشكلة: «الذكاء الاصطناعي لا يتجاوز جودة ما نعطيه إياه»' },
      {
        type: 'p',
        text: 'مشروع الذكاء الاصطناعي يقرأ معلوماتك. فإذا كانت متفرقة أو قديمة أو محبوسة داخل أنظمة لا تتخاطب مع بعضها، جاءت النتيجة غير موثوقة مهما كانت الأداة جيدة.',
      },
      {
        type: 'p',
        text: 'وهذه المشكلات تبقى خفية عادة إلى أن يحاول أحدهم استخدام المعلومات في عمل جديد. وهناك أربع مشكلات منها تستحق الفحص أولًا.',
      },
      { type: 'h2', text: 'أين يحدث الخلل' },
      {
        type: 'ul',
        items: [
          'ملفات متفرقة: النوع نفسه من المستندات موجود في مجلدات مشتركة ومساحات شخصية ومرفقات بريد وتطبيقات محادثة، ولا أحد يستطيع أن يقول أي هذه الأماكن هو المرجع.',
          'مسؤولية غير واضحة: لا أحد مسؤول عن مجموعة بعينها من المستندات أو السجلات، فلا أحد يستطيع أن يقول إنها مكتملة أو صحيحة.',
          'نسخ قديمة: توجد عدة نسخ من قائمة الأسعار أو السياسة، والنسخة القديمة سهلة الوصول مثل الجديدة. والأداة الذكية لا تعرف أيهما تقصد.',
          'أنظمة لا يمكن ربطها: المعلومات في نظام قديم لا يمكن تصديرها ولا ربطها بغيره، فتُنقل يدويًا.',
        ],
      },
      { type: 'h2', text: 'نقطة التحول: راجع الجاهزية قبل أن تبني' },
      {
        type: 'p',
        text: 'قبل اختيار أي أداة، انظر بصدق إلى ما سيعتمد عليه المشروع. مراجعة الجاهزية تفعل ذلك بطريقة منظمة، وتنتهي بقائمة قصيرة من الإصلاحات مرتبة بالتسلسل، لا بتقرير طويل.',
      },
      {
        type: 'ol',
        items: [
          'اكتب ما يحتاج إليه المشروع. سمِّ المستندات والسجلات والأنظمة التي تعتمد عليها الحالة، وحدد أين يوجد كل منها اليوم.',
          'حدد المسؤول. لكل مصدر سمِّ شخصًا واحدًا مسؤولًا عن إبقائه صحيحًا. فإذا تعذّر تسمية أحد، فهذه أول نتيجة.',
          'تحقق من النسخة. تأكد أي نسخة هي الحالية، وقرر ما يُفعل بالبقية: أرشفة أو دمج أو حذف.',
          'اختبر الربط. اسأل هل يستطيع كل نظام تقديم معلوماته بصيغة قابلة للاستخدام، أم أنه صندوق مغلق.',
          'رتّب الإصلاحات. ضعها في تسلسل: ما يفتح الطريق لأكبر عدد من الأمور، وما هو سريع، وما يحتاج إلى قرار من الإدارة، وما يمكن تأجيله.',
        ],
      },
      { type: 'h2', text: 'ماذا يتغير' },
      {
        type: 'p',
        text: 'تحصل على قائمة قصيرة من الإصلاحات بترتيب منطقي، ولكل إصلاح مسؤول. بعضها صغير، مثل الاتفاق على مكان قائمة الأسعار الحالية. وبعضها يحتاج إلى قرار، مثل استبدال نظام لا يمكن ربطه.',
      },
      {
        type: 'p',
        text: 'ثم يبدأ المشروع على أرض أثبت. تظهر المفاجآت على الورق لا في منتصف البناء، وتفيد الإصلاحات العمل حتى لو جاء العمل على الذكاء الاصطناعي لاحقًا.',
      },
      {
        type: 'quote',
        text: 'المعلومات المرتبة ليست ترفًا للذكاء الاصطناعي، بل هي مادته الخام.',
      },
      { type: 'h2', text: 'ماذا يعني هذا لشركتك؟' },
      {
        type: 'p',
        text: 'اختر الحالة التي تريد البدء بها أكثر من غيرها، واطرح أربعة أسئلة. أين توجد المعلومات؟ ومن مسؤول عنها؟ وهل هي النسخة الحالية؟ وهل يستطيع النظام مشاركتها؟',
      },
      {
        type: 'p',
        text: 'فإذا لم تكن إجابة ما واضحة، فمراجعة الجاهزية هي الخطوة المعقولة الأولى. وهي جزء من خدمة الجاهزية والاستراتيجية في الذكاء الاصطناعي لديّ، التي تشمل مراجعة جاهزية البيانات والأنظمة وخطة مرتبة الأولويات. وهو النهج نفسه الذي أطبقه في حلول الذكاء الاصطناعي التي نفّذتها لمؤسسات كبرى وجهات في القطاع العام خلال العام الماضي.',
      },
      {
        type: 'p',
        text: 'إذا بدا لك هذا مألوفًا ورغبت في الحديث عنه، فالضغط على زر واتساب في هذه الصفحة هو أسرع طريقة للتواصل معي.',
      },
    ],
  },
}

export default article
