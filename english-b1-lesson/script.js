// ════════════════════════════════════════
// DATA
// ════════════════════════════════════════

const DATA = {
  s0: {
    title: "Session 1 – Perfect Tenses",
    vocab: [
      {w:"accomplish",ipa:"/əˈkɒmplɪʃ/",ar:"ينجز / يحقق",ex:"She has accomplished her goals.",tag:"verb"},
      {w:"achieve",ipa:"/əˈtʃiːv/",ar:"يحقق / ينال",ex:"They have achieved great results.",tag:"verb"},
      {w:"experience",ipa:"/ɪkˈspɪəriəns/",ar:"تجربة / يختبر",ex:"Have you ever experienced failure?",tag:"noun/v"},
      {w:"recently",ipa:"/ˈriːsntli/",ar:"مؤخراً / حديثاً",ex:"I have recently moved to London.",tag:"adverb"},
      {w:"yet",ipa:"/jet/",ar:"بعد / حتى الآن",ex:"Has she finished yet?",tag:"adverb"},
      {w:"already",ipa:"/ɔːlˈredi/",ar:"بالفعل / سبق",ex:"I have already eaten.",tag:"adverb"},
      {w:"ever",ipa:"/ˈevər/",ar:"في أي وقت / قط",ex:"Have you ever been to Paris?",tag:"adverb"},
      {w:"never",ipa:"/ˈnevər/",ar:"أبداً / لم قط",ex:"I have never tried sushi.",tag:"adverb"},
      {w:"just",ipa:"/dʒʌst/",ar:"للتو / منذ قليل",ex:"He has just arrived.",tag:"adverb"},
      {w:"since",ipa:"/sɪns/",ar:"منذ (نقطة زمنية)",ex:"I have lived here since 2018.",tag:"prep"},
      {w:"for",ipa:"/fɔːr/",ar:"لـ (مدة زمنية)",ex:"She has worked here for five years.",tag:"prep"},
      {w:"participate",ipa:"/pɑːˈtɪsɪpeɪt/",ar:"يشارك",ex:"Have you participated in a marathon?",tag:"verb"},
      {w:"regret",ipa:"/rɪˈɡret/",ar:"يأسف / ندم",ex:"I have never regretted my choice.",tag:"verb"},
      {w:"improve",ipa:"/ɪmˈpruːv/",ar:"يتحسن / يطور",ex:"My English has improved a lot.",tag:"verb"},
    ],
    reading: {
      sentences: [
        {en:"Over the past few months, Layla has made remarkable progress in her English studies.", ar:"خلال الأشهر القليلة الماضية، أحرزت ليلى تقدماً ملحوظاً في دراسة اللغة الإنجليزية."},
        {en:"She has attended every class without missing a single session.", ar:"لقد حضرت كل درس دون أن تغيب عن حصة واحدة."},
        {en:"Her teacher has noticed that her pronunciation has improved significantly.", ar:"لاحظ مدرسها أن نطقها قد تحسّن بشكل ملحوظ."},
        {en:"Layla has already read three novels in English this year.", ar:"قرأت ليلى بالفعل ثلاث روايات باللغة الإنجليزية هذا العام."},
        {en:"She hasn't finished the fourth one yet, but she plans to complete it by next week.", ar:"لم تنهِ الرابعة بعد، لكنها تخطط لإتمامها بحلول الأسبوع القادم."},
        {en:"Have you ever worked this hard to learn a language?", ar:"هل سبق لك أن اجتهدت بهذا القدر لتعلم لغة؟"},
        {en:"Layla has never regretted her decision to pursue English seriously.", ar:"لم تندم ليلى قط على قرارها بتعلم الإنجليزية بجدية."},
      ],
      arabic: "خلال الأشهر القليلة الماضية، أحرزت ليلى تقدماً ملحوظاً في دراسة اللغة الإنجليزية. لقد حضرت كل درس دون أن تغيب. لاحظ مدرسها تحسناً واضحاً في نطقها. قرأت بالفعل ثلاث روايات هذا العام. لم تنهِ الرابعة بعد. لم تندم قط على قرارها."
    },
    listen: {
      text: "Welcome to the listening section. Omar has been studying English for three years. He has visited the UK twice, but he has never lived abroad for more than a month. Recently, he has joined an online language exchange program. He hasn't completed his first assignment yet, but he has already made three new international friends. His confidence has grown enormously since he started the program.",
      questions: [
        {q:"How long has Omar been studying English?",opts:["Two years","Three years","Four years","One year"],ans:1,fb:"صحيح! 'for three years' – استخدم for مع المدة الزمنية"},
        {q:"How many times has he visited the UK?",opts:["Once","Three times","Twice","Never"],ans:2,fb:"صحيح! 'He has visited the UK twice'"},
        {q:"What has he joined recently?",opts:["A gym","An online language program","A university","A book club"],ans:1,fb:"صحيح! 'he has joined an online language exchange program'"},
        {q:"Has he completed his first assignment?",opts:["Yes, already","No, not yet","Yes, just now","Not mentioned"],ans:1,fb:"صحيح! 'He hasn't completed his first assignment yet'"},
      ]
    },
    grammar: [
      {
        pill:"have/has + P.P.",
        title:"Present Perfect – Structure",
        title_ar:"المضارع التام – التكوين",
        formula:"Subject + have/has + Past Participle (V3)",
        examples:[
          {good:true,en:"I have finished my homework.",ar:"لقد انتهيت من واجبي.",note:""},
          {good:true,en:"She has visited France three times.",ar:"زارت فرنسا ثلاث مرات.",note:""},
          {good:false,en:"I have finish my homework.",ar:"",note:"⚠️ يجب استخدام التصريف الثالث (V3): finished وليس finish"},
        ]
      },
      {
        pill:"since vs for",
        title:"Since (point) vs For (duration)",
        title_ar:"since مع نقطة زمنية · for مع مدة زمنية",
        formula:"since + point in time | for + period of time",
        examples:[
          {good:true,en:"I have lived here since 2019. (point)",ar:"أعيش هنا منذ عام 2019.",note:""},
          {good:true,en:"I have lived here for five years. (duration)",ar:"أعيش هنا منذ خمس سنوات.",note:""},
          {good:false,en:"I have lived here since five years.",ar:"",note:"⚠️ 'five years' مدة وليست نقطة → استخدم for"},
        ]
      },
      {
        pill:"yet / already / just",
        title:"Time Adverbs with Perfect",
        title_ar:"ظروف الزمن مع المضارع التام",
        formula:"already (positive) · yet (negative/question) · just (very recently)",
        examples:[
          {good:true,en:"I have already eaten. ✓",ar:"لقد أكلتُ بالفعل.",note:""},
          {good:true,en:"Have you finished yet? ✓",ar:"هل انتهيتَ بعد؟",note:""},
          {good:true,en:"She has just called me. ✓",ar:"لقد اتصلت بي للتو.",note:""},
          {good:false,en:"I have yet eaten.",ar:"",note:"⚠️ yet في الجمل المنفية والأسئلة فقط، not في الجمل المثبتة"},
        ]
      },
    ],
    dialogue: [
      {side:"A",name:"Dina",text:"Hey Rami! Have you ever been to Japan?",tr:"مرحباً رامي! هل سبق لك أن زرتَ اليابان؟"},
      {side:"B",name:"Rami",text:"Yes, I have! I've been there twice, actually. It's an incredible country.",tr:"نعم! ذهبتُ إليها مرتين في الحقيقة. إنها بلد رائع."},
      {side:"A",name:"Dina",text:"Wow! Have you tried any unusual foods there?",tr:"رائع! هل جربتَ أي أطعمة غريبة هناك؟"},
      {side:"B",name:"Rami",text:"I've tried everything — sushi, ramen, takoyaki. But I haven't tried fugu yet. It's a bit risky!",tr:"جربتُ كل شيء — سوشي، رامن، تاكوياكي. لكنني لم أجرّب فوغو بعد. إنها محفوفة بالمخاطر بعض الشيء!"},
      {side:"A",name:"Dina",text:"I've always wanted to go. Have you decided on your next destination?",tr:"لطالما أردتُ الذهاب. هل قررتَ وجهتك القادمة؟"},
      {side:"B",name:"Rami",text:"Not yet. I've just started researching South Korea. I've heard it's amazing.",tr:"ليس بعد. لقد بدأتُ للتو في البحث عن كوريا الجنوبية. سمعتُ أنها مذهلة."},
    ],
    questions: [
      {type:"mcq",q:"Choose the correct sentence:",opts:["She have finished her work.","She has finish her work.","She has finished her work.","She finished have her work."],ans:2,fb:"✓ صحيح! has + finished (التصريف الثالث)"},
      {type:"mcq",q:"'I have lived here ___ 2020.' Which word fits?",opts:["for","since","just","yet"],ans:1,fb:"✓ 'since' مع نقطة زمنية محددة (2020)"},
      {type:"mcq",q:"'Have you packed your bags ___?' (expecting it to be done)",opts:["already","yet","just","since"],ans:1,fb:"✓ 'yet' في الأسئلة تعني: هل انتهيتَ بالفعل؟"},
      {type:"mcq",q:"'She ___ just returned from her trip.' Correct form:",opts:["have","has","is","was"],ans:1,fb:"✓ She → has · مفرد غائب مؤنث"},
      {type:"mcq",q:"Which is the Past Participle of 'write'?",opts:["wrote","writed","writing","written"],ans:3,fb:"✓ written هو التصريف الثالث لفعل write"},
      {type:"mcq",q:"'I have ___ met the new manager.' (very recently)",opts:["yet","already","just","since"],ans:2,fb:"✓ 'just' تعني للتو / منذ قليل"},
      {type:"mcq",q:"Which sentence is WRONG?",opts:["They have traveled a lot.","He has never tried skiing.","She have read this book.","I have already applied."],ans:2,fb:"✓ 'She have' خطأ – الصح: She HAS"},
      {type:"mcq",q:"'He hasn't responded ___.' (still waiting)",opts:["already","since","just","yet"],ans:3,fb:"✓ 'yet' في الجمل المنفية = لم ... بعد"},
      {type:"fill",q:"Complete: 'I _____ never _____ (eat) raw fish.' Use Present Perfect.",ans:"have never eaten",hint:"have/has + never + past participle"},
      {type:"fill",q:"Complete: 'She _____ (work) at this company _____ 10 years.'",ans:"has worked / for",hint:"has + V3 + for + duration"},
    ]
  },

  s1: {
    title:"Session 2 – Modal Verbs",
    vocab:[
      {w:"ability",ipa:"/əˈbɪlɪti/",ar:"قدرة / مهارة",ex:"She has the ability to speak four languages.",tag:"noun"},
      {w:"permission",ipa:"/pəˈmɪʃən/",ar:"إذن / تصريح",ex:"Can I have your permission to leave early?",tag:"noun"},
      {w:"obligation",ipa:"/ˌɒblɪˈɡeɪʃən/",ar:"التزام / واجب",ex:"You must fulfill your obligations.",tag:"noun"},
      {w:"advice",ipa:"/ədˈvaɪs/",ar:"نصيحة",ex:"You should take his advice seriously.",tag:"noun"},
      {w:"possibility",ipa:"/ˌpɒsɪˈbɪlɪti/",ar:"احتمال / إمكانية",ex:"There is a possibility it might rain.",tag:"noun"},
      {w:"confident",ipa:"/ˈkɒnfɪdənt/",ar:"واثق / متأكد",ex:"You should be more confident.",tag:"adj"},
      {w:"hesitate",ipa:"/ˈhezɪteɪt/",ar:"يتردد",ex:"Don't hesitate to ask for help.",tag:"verb"},
      {w:"recommend",ipa:"/ˌrekəˈmend/",ar:"يوصي / يقترح",ex:"I would recommend this course.",tag:"verb"},
      {w:"capable",ipa:"/ˈkeɪpəbl/",ar:"قادر / كفؤ",ex:"She is capable of handling pressure.",tag:"adj"},
      {w:"forbidden",ipa:"/fəˈbɪdən/",ar:"محظور / ممنوع",ex:"Smoking is forbidden here.",tag:"adj"},
      {w:"urgent",ipa:"/ˈɜːrdʒənt/",ar:"عاجل / ضروري",ex:"This matter is urgent — you must act now.",tag:"adj"},
      {w:"alternatively",ipa:"/ɔːlˈtɜːrnətɪvli/",ar:"أو بدلاً من ذلك",ex:"You could study tonight, or alternatively tomorrow.",tag:"adverb"},
      {w:"insist",ipa:"/ɪnˈsɪst/",ar:"يصر / يلح",ex:"She insisted that we should leave immediately.",tag:"verb"},
      {w:"logical",ipa:"/ˈlɒdʒɪkəl/",ar:"منطقي",ex:"That is the most logical conclusion.",tag:"adj"},
    ],
    reading:{
      sentences:[
        {en:"When travelling abroad, you should always carry a copy of your passport.",ar:"عند السفر خارج البلاد، يجب عليك دائماً حمل نسخة من جواز سفرك."},
        {en:"You must not leave your luggage unattended in public areas.",ar:"يجب ألا تترك أمتعتك دون رقيب في الأماكن العامة."},
        {en:"If you lose your documents, you should contact your embassy immediately.",ar:"إذا فقدتَ وثائقك، فيجب عليك الاتصال بسفارتك فوراً."},
        {en:"Travellers can apply for an emergency travel document within 24 hours.",ar:"يمكن للمسافرين التقدم للحصول على وثيقة سفر طارئة في غضون 24 ساعة."},
        {en:"You might experience delays at border control, so you should plan extra time.",ar:"قد تواجه تأخيرات عند نقطة الحدود، لذا يجب عليك التخطيط لوقت إضافي."},
        {en:"Could you please turn off your phone during the flight? It must remain switched off.",ar:"هل يمكنك إطفاء هاتفك خلال الرحلة؟ يجب أن يبقى مغلقاً."},
        {en:"Passengers must fasten their seatbelts whenever the sign is on.",ar:"يجب على الركاب ربط أحزمة الأمان في أي وقت يضيء فيه الإشارة."},
      ],
      arabic:"عند السفر، يجب عليك دائماً حمل نسخة من جواز سفرك. يجب ألا تترك أمتعتك دون رقيب. إذا فقدت وثائقك، فاتصل بسفارتك فوراً. قد تواجه تأخيرات عند الحدود فخطط لوقت إضافي. يجب إطفاء الهاتف خلال الرحلة. يجب ربط حزام الأمان."
    },
    listen:{
      text:"Good morning everyone. I want to talk about things you should and shouldn't do during a job interview. First, you must arrive on time — being late could seriously damage your chances. You should dress professionally, even if the company has a casual dress code. You can bring a copy of your CV, but you must not use your phone during the interview. You might feel nervous, but you should try to stay calm and speak clearly. If you don't understand a question, you could politely ask the interviewer to repeat it. Remember, you must show enthusiasm and interest in the role.",
      questions:[
        {q:"What must you do regarding time?",opts:["Arrive early only","Arrive on time","You can be a bit late","Time doesn't matter"],ans:1,fb:"صحيح! 'you must arrive on time'"},
        {q:"What should you do about your appearance?",opts:["Dress casually","Dress however you like","Dress professionally","No specific advice"],ans:2,fb:"صحيح! 'You should dress professionally'"},
        {q:"What must you NOT do during the interview?",opts:["Ask questions","Use your phone","Bring a CV","Speak clearly"],ans:1,fb:"صحيح! 'you must not use your phone during the interview'"},
        {q:"If you don't understand a question, what could you do?",opts:["Guess the answer","Leave the room","Ask them to repeat it","Stay silent"],ans:2,fb:"صحيح! 'you could politely ask the interviewer to repeat it'"},
      ]
    },
    grammar:[
      {pill:"can / could",title:"Ability & Polite Requests",title_ar:"القدرة والطلب المؤدب",formula:"can = present ability | could = past ability / polite request",examples:[
        {good:true,en:"She can speak Arabic and English fluently.",ar:"تستطيع التحدث بالعربية والإنجليزية بطلاقة.",note:""},
        {good:true,en:"Could you help me with this, please?",ar:"هل يمكنك مساعدتي في هذا، من فضلك؟ (أكثر أدباً من can)",note:""},
        {good:false,en:"She cans speak Arabic.",ar:"",note:"⚠️ لا نضيف s للأفعال الناقصة (Modal Verbs) أبداً"},
      ]},
      {pill:"should / ought to",title:"Advice & Recommendation",title_ar:"النصيحة والتوصية",formula:"Subject + should + base verb → giving advice",examples:[
        {good:true,en:"You should exercise more regularly.",ar:"يجب عليك ممارسة الرياضة بانتظام أكبر.",note:""},
        {good:true,en:"You shouldn't stay up too late.",ar:"لا ينبغي لك السهر كثيراً.",note:""},
        {good:false,en:"You should to exercise more.",ar:"",note:"⚠️ بعد should لا تضع to – استخدم الفعل مباشرة"},
      ]},
      {pill:"must / have to",title:"Obligation & Necessity",title_ar:"الالتزام والضرورة",formula:"must = strong obligation (speaker's opinion) | have to = external rule",examples:[
        {good:true,en:"You must submit the report by Monday.",ar:"يجب عليك تسليم التقرير بحلول يوم الاثنين.",note:""},
        {good:true,en:"I have to wear a uniform at work.",ar:"يجب عليّ ارتداء الزي الرسمي في العمل.",note:""},
        {good:false,en:"You must to submit the report.",ar:"",note:"⚠️ must لا تتبعها 'to' – الصح: must + base verb"},
      ]},
      {pill:"might / may",title:"Possibility & Uncertainty",title_ar:"الاحتمال وعدم التأكد",formula:"might/may + base verb = something is possible (50% or less)",examples:[
        {good:true,en:"It might rain this afternoon — take an umbrella.",ar:"ربما تمطر هذا المساء – خذ مظلة.",note:""},
        {good:true,en:"She may not attend the meeting.",ar:"ربما لا تحضر الاجتماع.",note:""},
        {good:false,en:"It might rains this afternoon.",ar:"",note:"⚠️ بعد might/may الفعل يبقى في أصله (base form) بدون s"},
      ]},
    ],
    dialogue:[
      {side:"A",name:"Tarek",text:"I've been offered a job in another city. I'm not sure what to do.",tr:"لقد عُرضت عليّ وظيفة في مدينة أخرى. لست متأكداً ماذا أفعل."},
      {side:"B",name:"Hana",text:"That's a big decision. You should weigh up all the pros and cons carefully.",tr:"هذا قرار كبير. يجب عليك أن تزن جميع الإيجابيات والسلبيات بعناية."},
      {side:"A",name:"Tarek",text:"The salary would be much better, but I'd have to leave my family.",tr:"سيكون الراتب أفضل بكثير، لكن سأضطر إلى ترك عائلتي."},
      {side:"B",name:"Hana",text:"Could you negotiate a work-from-home arrangement? That might solve both problems.",tr:"هل يمكنك التفاوض على ترتيب للعمل عن بُعد؟ ذلك قد يحل المشكلتين."},
      {side:"A",name:"Tarek",text:"I hadn't thought of that. I must speak to the HR manager about it.",tr:"لم أفكر في ذلك. يجب عليّ التحدث مع مدير الموارد البشرية بشأنه."},
      {side:"B",name:"Hana",text:"Exactly. And you shouldn't make a hasty decision — take your time.",tr:"بالضبط. ولا ينبغي لك اتخاذ قرار متسرع – خذ وقتك."},
    ],
    questions:[
      {type:"mcq",q:"'She ___ speak four languages.' (ability)",opts:["must","should","can","have to"],ans:2,fb:"✓ 'can' تعبّر عن القدرة"},
      {type:"mcq",q:"'You ___ smoke in the hospital.' (prohibition)",opts:["should not","might not","could","must not"],ans:3,fb:"✓ 'must not' للتحريم القوي – ممنوع تماماً"},
      {type:"mcq",q:"'___ you pass me the salt, please?' (polite request)",opts:["Must","Could","Should","Have to"],ans:1,fb:"✓ 'Could' أكثر أدباً من 'Can' في الطلبات"},
      {type:"mcq",q:"'You ___ see a doctor — you look really ill.' (strong advice)",opts:["might","could","should","can"],ans:2,fb:"✓ 'should' للنصيحة القوية"},
      {type:"mcq",q:"Which sentence is grammatically CORRECT?",opts:["She musts leave now.","She should to leave now.","She must leave now.","She must leaving now."],ans:2,fb:"✓ must + base verb بدون to "},
      {type:"mcq",q:"'He ___ be at home — his car is outside.' (logical deduction)",opts:["might","should","must","could"],ans:2,fb:"✓ 'must' للاستنتاج المنطقي القوي"},
      {type:"mcq",q:"'They ___ win the match — it's not certain.' (possibility)",opts:["must","should","might","have to"],ans:2,fb:"✓ 'might' للاحتمال غير المؤكد"},
      {type:"mcq",q:"What is WRONG? 'You shouldn't to stay up late.'",opts:["shouldn't","to","stay up","late"],ans:1,fb:"✓ 'to' بعد shouldn't خطأ – الصح: shouldn't stay up"},
      {type:"fill",q:"Fill in: 'You _____ not park here. It _____ cause problems.' (prohibition / possibility)",ans:"must / might",hint:"must not = forbidden · might = possible"},
      {type:"fill",q:"Rewrite correctly: 'She should to study harder.'",ans:"She should study harder",hint:"should + base verb (no 'to')"},
    ]
  },

  s2:{
    title:"Session 3 – Continuous Tenses",
    vocab:[
      {w:"interrupt",ipa:"/ˌɪntəˈrʌpt/",ar:"يقاطع / يعطّل",ex:"Please don't interrupt me while I'm speaking.",tag:"verb"},
      {w:"concentrate",ipa:"/ˈkɒnsəntreɪt/",ar:"يركّز",ex:"I was concentrating on my work when he called.",tag:"verb"},
      {w:"simultaneously",ipa:"/ˌsɪməlˈteɪniəsli/",ar:"في آنٍ واحد",ex:"She was cooking and watching TV simultaneously.",tag:"adverb"},
      {w:"distract",ipa:"/dɪˈstrækt/",ar:"يشتّت الانتباه",ex:"The noise was distracting me.",tag:"verb"},
      {w:"ongoing",ipa:"/ˈɒnɡəʊɪŋ/",ar:"مستمر / جارٍ",ex:"The investigation is ongoing.",tag:"adj"},
      {w:"temporary",ipa:"/ˈtempəreri/",ar:"مؤقت",ex:"She is temporarily working from home.",tag:"adj"},
      {w:"witness",ipa:"/ˈwɪtnəs/",ar:"يشهد / شاهد",ex:"I was witnessing history being made.",tag:"verb"},
      {w:"approach",ipa:"/əˈprəʊtʃ/",ar:"يقترب / يتناول",ex:"A storm was approaching the coast.",tag:"verb"},
      {w:"struggle",ipa:"/ˈstrʌɡəl/",ar:"يكافح / يجاهد",ex:"She was struggling to understand.",tag:"verb"},
      {w:"atmosphere",ipa:"/ˈætməsfɪər/",ar:"جو / مناخ / أجواء",ex:"The atmosphere was electric during the concert.",tag:"noun"},
      {w:"constantly",ipa:"/ˈkɒnstəntli/",ar:"باستمرار",ex:"He is constantly checking his phone.",tag:"adverb"},
      {w:"exhausted",ipa:"/ɪɡˈzɔːstɪd/",ar:"منهك / مرهق",ex:"She was feeling exhausted by midnight.",tag:"adj"},
      {w:"observe",ipa:"/əbˈzɜːrv/",ar:"يراقب / يلاحظ",ex:"Scientists were observing unusual behaviour.",tag:"verb"},
      {w:"evolve",ipa:"/ɪˈvɒlv/",ar:"يتطور",ex:"Technology is constantly evolving.",tag:"verb"},
    ],
    reading:{
      sentences:[
        {en:"At exactly 8 PM last Friday, the whole city was celebrating the national football victory.",ar:"في الساعة الثامنة مساءً من الجمعة الماضية، كانت المدينة بأكملها تحتفل بانتصار المنتخب الوطني."},
        {en:"Fireworks were lighting up the sky while crowds were dancing in the streets.",ar:"كانت الألعاب النارية تضيء السماء بينما كانت الحشود ترقص في الشوارع."},
        {en:"I was sitting on my balcony and watching the celebrations when my phone rang.",ar:"كنتُ جالساً على شرفتي أشاهد الاحتفالات عندما رنّ هاتفي."},
        {en:"My friend was calling to invite me to join him downtown.",ar:"كان صديقي يتصل بي ليدعوني للانضمام إليه في وسط المدينة."},
        {en:"As we were walking towards the main square, we saw hundreds of people waving flags.",ar:"بينما كنّا نسير نحو الميدان الرئيسي، رأينا مئات الأشخاص يرفعون الأعلام."},
        {en:"The atmosphere was electric — everyone was smiling and cheering.",ar:"كانت الأجواء مثيرة للغاية — كان الجميع يبتسم ويهتف."},
        {en:"I will never forget that night; everything was happening so fast.",ar:"لن أنسى تلك الليلة أبداً؛ كان كل شيء يحدث بسرعة كبيرة."},
      ],
      arabic:"في الساعة الثامنة مساءً من الجمعة الماضية، كانت المدينة بأكملها تحتفل بانتصار المنتخب. كانت الألعاب النارية تضيء السماء والحشود ترقص. كنتُ جالساً على شرفتي عندما رنّ هاتفي. بينما كنّا نسير رأينا مئات الأشخاص يرفعون الأعلام. كانت الأجواء مثيرة والجميع يبتسم."
    },
    listen:{
      text:"Last night at around ten o'clock, something unusual happened in our neighbourhood. I was reading in my living room when I suddenly heard a loud noise outside. My neighbour was working in her garden even though it was quite late. Her dog was barking constantly, which was strange. While I was looking out of the window, I saw two people who were arguing near the entrance of the building. A police car arrived while they were still arguing. Eventually, everything calmed down. It turns out they were just rehearsing for a short film!",
      questions:[
        {q:"What was the speaker doing when the noise started?",opts:["Watching TV","Reading in the living room","Sleeping","Working in the garden"],ans:1,fb:"صحيح! 'I was reading in my living room'"},
        {q:"What was the neighbour doing?",opts:["Walking her dog","Working in her garden","Arguing with someone","Watching from a window"],ans:1,fb:"صحيح! 'My neighbour was working in her garden'"},
        {q:"What were the two people doing near the building?",opts:["Dancing","Filming a movie","Arguing","Playing music"],ans:2,fb:"صحيح! 'two people who were arguing near the entrance'"},
        {q:"What was the real reason for the commotion?",opts:["A real fight","A police drill","Rehearsing for a film","A neighbourhood party"],ans:3,fb:"صحيح! 'they were just rehearsing for a short film'"},
      ]
    },
    grammar:[
      {pill:"was/were + -ing",title:"Past Continuous – Interrupted Action",title_ar:"الماضي المستمر – الحدث المقاطَع",formula:"was/were + V-ing (background action) | when + Past Simple (interruption)",examples:[
        {good:true,en:"I was studying when the power went out.",ar:"كنتُ أدرس عندما انقطع التيار الكهربائي.",note:""},
        {good:true,en:"They were having dinner when the guests arrived.",ar:"كانوا يتناولون العشاء عندما وصل الضيوف.",note:""},
        {good:false,en:"I was study when the power went out.",ar:"",note:"⚠️ يجب: was/were + فعل + ing → was studying"},
      ]},
      {pill:"while + -ing",title:"Two Simultaneous Past Actions",title_ar:"حدثان يجريان في نفس الوقت في الماضي",formula:"While + subject + was/were + V-ing, subject + was/were + V-ing",examples:[
        {good:true,en:"While she was cooking, he was setting the table.",ar:"بينما كانت تطبخ، كان هو يُعِدّ الطاولة.",note:""},
        {good:false,en:"While she cooked, he was setting the table.",ar:"",note:"⚠️ مع 'while' للحدثين المستمرين يجب: was/were + ing في كليهما"},
      ]},
      {pill:"am/is/are + -ing",title:"Present Continuous – Now & Temporary",title_ar:"المضارع المستمر – الآن أو مؤقت",formula:"am/is/are + V-ing = action happening NOW or temporarily",examples:[
        {good:true,en:"She is currently working from home temporarily.",ar:"إنها تعمل من المنزل مؤقتاً في الوقت الحالي.",note:""},
        {good:true,en:"Look! It is raining heavily outside.",ar:"انظر! إنها تمطر بغزارة في الخارج.",note:""},
        {good:false,en:"She is work from home.",ar:"",note:"⚠️ المضارع المستمر: am/is/are + V + ing (لا تنسَ ing)"},
      ]},
    ],
    dialogue:[
      {side:"A",name:"Nadia",text:"What were you doing when I called you earlier? You didn't pick up.",tr:"ماذا كنتَ تفعل عندما اتصلتُ بك في وقت سابق؟ لم تُجب."},
      {side:"B",name:"Sami",text:"Sorry! I was having an online meeting. My phone was on silent.",tr:"آسف! كنتُ في اجتماع عبر الإنترنت. كان هاتفي على الوضع الصامت."},
      {side:"A",name:"Nadia",text:"Was it important? I was calling about the project deadline.",tr:"هل كان مهماً؟ كنتُ أتصل بشأن موعد تسليم المشروع."},
      {side:"B",name:"Sami",text:"Yes, actually. While we were discussing the budget, someone raised concerns about the timeline.",tr:"نعم، في الحقيقة. بينما كنّا نناقش الميزانية، أثار أحدهم مخاوف بشأن الجدول الزمني."},
      {side:"A",name:"Nadia",text:"That's concerning. What is the team planning to do about it?",tr:"هذا مثير للقلق. ماذا يخطط الفريق للتعامل مع ذلك؟"},
      {side:"B",name:"Sami",text:"We are currently reviewing all the tasks and reprioritising. I'll update you tomorrow.",tr:"نحن نراجع حالياً جميع المهام ونُعيد ترتيب الأولويات. سأُحدّثك غداً."},
    ],
    questions:[
      {type:"mcq",q:"'She ___ (cook) when the fire alarm went off.'",opts:["cooked","was cooking","has cooked","is cooking"],ans:1,fb:"✓ Past Continuous: was + cooking – حدث مستمر قُوطع"},
      {type:"mcq",q:"'While they ___ (discuss) the plan, someone interrupted.'",opts:["discussed","were discussing","have discussed","are discussing"],ans:1,fb:"✓ While + were discussing – حدثان متزامنان"},
      {type:"mcq",q:"'Look outside! It ___ (snow) right now.'",opts:["snowed","was snowing","has snowed","is snowing"],ans:3,fb:"✓ Present Continuous: is + snowing – يحدث الآن"},
      {type:"mcq",q:"Which sentence is WRONG?",opts:["I was watching a film when she called.","They were playing music all night.","He was work on his laptop.","She was sleeping peacefully."],ans:2,fb:"✓ 'was work' خطأ – الصح: was working"},
      {type:"mcq",q:"'At midnight, the students ___ still finishing their assignments.'",opts:["are","were","have been","was"],ans:1,fb:"✓ Past Continuous للجمع: were + finishing"},
      {type:"mcq",q:"'He is constantly ___ his phone — it's very annoying.'",opts:["check","checked","checking","to check"],ans:2,fb:"✓ is + checking – فعل + ing للمضارع المستمر"},
      {type:"mcq",q:"'What ___ you ___ at 9 PM last night?'",opts:["are/doing","were/doing","did/do","have/done"],ans:1,fb:"✓ Past Continuous للسؤال: Were you doing...?"},
      {type:"mcq",q:"'Technology ___ constantly ___ these days.'",opts:["was/evolving","is/evolving","were/evolving","has/evolving"],ans:1,fb:"✓ is + evolving – مؤقت / مستمر في الحاضر"},
      {type:"fill",q:"'She _____ (study) while her roommate _____ (play) loud music.'",ans:"was studying / was playing",hint:"while + Past Continuous / Past Continuous"},
      {type:"fill",q:"'At this moment, the engineers _____ (test) the new software.'",ans:"are testing",hint:"Present Continuous: am/is/are + V-ing"},
    ]
  },

  s3:{
    title:"Session 4 – Conditionals",
    vocab:[
      {w:"consequence",ipa:"/ˈkɒnsɪkwəns/",ar:"عاقبة / نتيجة",ex:"You must consider the consequences of your actions.",tag:"noun"},
      {w:"hypothetical",ipa:"/ˌhaɪpəˈθetɪkəl/",ar:"افتراضي / وهمي",ex:"This is a hypothetical situation.",tag:"adj"},
      {w:"realistic",ipa:"/ˌrɪəˈlɪstɪk/",ar:"واقعي",ex:"We need to set realistic goals.",tag:"adj"},
      {w:"outcome",ipa:"/ˈaʊtkʌm/",ar:"نتيجة / مخرج",ex:"The outcome depends on your effort.",tag:"noun"},
      {w:"scenario",ipa:"/sɪˈnɑːriəʊ/",ar:"سيناريو / موقف",ex:"Let's consider a worst-case scenario.",tag:"noun"},
      {w:"unless",ipa:"/ənˈles/",ar:"إلا إذا / ما لم",ex:"You will fail unless you study harder.",tag:"conj"},
      {w:"provided",ipa:"/prəˈvaɪdɪd/",ar:"بشرط أن",ex:"You can go, provided you finish your work.",tag:"conj"},
      {w:"suppose",ipa:"/səˈpəʊz/",ar:"يفترض / يتصور",ex:"Suppose you won the lottery — what would you do?",tag:"verb"},
      {w:"flexible",ipa:"/ˈfleksɪbl/",ar:"مرن / قابل للتكيف",ex:"We need a more flexible approach.",tag:"adj"},
      {w:"negotiate",ipa:"/nɪˈɡəʊʃieɪt/",ar:"يتفاوض",ex:"If they offered less, I would negotiate.",tag:"verb"},
      {w:"guarantee",ipa:"/ˌɡærənˈtiː/",ar:"يضمن / ضمان",ex:"I can't guarantee the outcome.",tag:"verb"},
      {w:"circumstances",ipa:"/ˈsɜːrkəmstænsɪz/",ar:"ظروف / أحوال",ex:"Under different circumstances, I would agree.",tag:"noun"},
      {w:"initiative",ipa:"/ɪˈnɪʃətɪv/",ar:"مبادرة",ex:"If you take the initiative, you will succeed.",tag:"noun"},
      {w:"commitment",ipa:"/kəˈmɪtmənt/",ar:"التزام",ex:"Success requires genuine commitment.",tag:"noun"},
    ],
    reading:{
      sentences:[
        {en:"Economists warn that if inflation continues to rise, many households will struggle to cover basic expenses.",ar:"يحذّر الاقتصاديون من أنه إذا استمر التضخم في الارتفاع، فستجد كثير من الأسر صعوبة في تغطية نفقاتها الأساسية."},
        {en:"If the government introduces new subsidies, it will ease the burden on low-income families.",ar:"إذا قدمت الحكومة دعماً جديداً، فسيخفف ذلك العبء عن الأسر ذات الدخل المنخفض."},
        {en:"If I were in charge, I would prioritise affordable housing and public transport.",ar:"لو كنتُ مسؤولاً، لجعلتُ الإسكان الميسور والنقل العام أولويتي."},
        {en:"If companies invested more in employee well-being, productivity would increase significantly.",ar:"لو استثمرت الشركات أكثر في رفاهية موظفيها، لزادت الإنتاجية بشكل ملحوظ."},
        {en:"Unless we take urgent action on climate change, the consequences would be catastrophic.",ar:"ما لم نتخذ إجراءات عاجلة بشأن تغير المناخ، ستكون العواقب كارثية."},
        {en:"If you set clear goals and remain consistent, you will ultimately achieve what you are aiming for.",ar:"إذا حددتَ أهدافاً واضحة وظللتَ ثابتاً، فستحقق في نهاية المطاف ما تسعى إليه."},
      ],
      arabic:"يحذّر الاقتصاديون من أنه إذا استمر التضخم، ستجد الأسر صعوبة في النفقات. إذا قدمت الحكومة دعماً فسيخفف العبء. لو كنتُ مسؤولاً لجعلتُ الإسكان أولوية. ما لم نتخذ إجراءات بشأن تغير المناخ ستكون العواقب كارثية."
    },
    listen:{
      text:"Good afternoon. Today I want to explore conditional thinking in everyday decisions. First, consider this: if you study consistently every day, you will definitely improve your language skills. This is a Type 1 conditional — a real and likely outcome. Now imagine a different scenario: if you had more free time, what would you do? Would you travel? Would you start a business? This is a Type 2 conditional — hypothetical and imaginary. In negotiations, people often say things like: 'If you reduced the price, we would place a larger order.' Understanding conditionals helps you reason logically, persuade others, and discuss possibilities with much greater sophistication.",
      questions:[
        {q:"What is the Type 1 conditional example given?",opts:["If you had more time, you would travel.","If you studied, you will improve.","If he reduced the price, we would order.","If it rained, the event would be cancelled."],ans:1,fb:"صحيح! Type 1: if + present → will"},
        {q:"According to the talk, what does Type 2 conditional express?",opts:["Real future events","Past regrets","Hypothetical/imaginary situations","Scientific facts"],ans:2,fb:"صحيح! Type 2: hypothetical and imaginary"},
        {q:"What negotiation example is used?",opts:["If you deliver faster, we will pay more.","If you reduced the price, we would place a larger order.","If we order more, you will discount.","If they agreed, we would sign."],ans:1,fb:"صحيح! 'If you reduced the price, we would place a larger order'"},
        {q:"What skill does understanding conditionals improve, according to the talk?",opts:["Listening only","Writing essays","Logical reasoning and persuasion","Pronunciation"],ans:2,fb:"صحيح! 'reason logically, persuade others'"},
      ]
    },
    grammar:[
      {pill:"Type 1 Conditional",title:"Real / Possible Future Condition",title_ar:"الشرط الحقيقي – احتمال مستقبلي",formula:"If + Present Simple → will + base verb",examples:[
        {good:true,en:"If it rains tomorrow, we will cancel the trip.",ar:"إذا أمطرت غداً، سنلغي الرحلة.",note:""},
        {good:true,en:"If you work hard, you will succeed.",ar:"إذا اجتهدتَ، ستنجح.",note:""},
        {good:false,en:"If it will rain tomorrow, we will cancel the trip.",ar:"",note:"⚠️ لا تضع 'will' في جملة الشرط (if clause) – استخدم المضارع البسيط"},
      ]},
      {pill:"Type 2 Conditional",title:"Hypothetical / Imaginary Condition",title_ar:"الشرط الافتراضي – موقف خيالي",formula:"If + Past Simple → would + base verb",examples:[
        {good:true,en:"If I had more money, I would travel the world.",ar:"لو كان معي المزيد من المال، لسافرتُ حول العالم.",note:""},
        {good:true,en:"If she were here, she would know what to do.",ar:"لو كانت هنا، لعرفت ماذا تفعل.",note:""},
        {good:false,en:"If I had more money, I will travel the world.",ar:"",note:"⚠️ في الشرط الافتراضي: would وليس will في الجملة الرئيسية"},
      ]},
      {pill:"unless / provided",title:"Alternative Condition Words",title_ar:"كلمات شرط بديلة",formula:"unless = if...not | provided (that) = on condition that",examples:[
        {good:true,en:"You will fail unless you study. (= if you don't study)",ar:"ستفشل ما لم تدرس.",note:""},
        {good:true,en:"I'll help you, provided you are honest with me.",ar:"سأساعدك بشرط أن تكون صادقاً معي.",note:""},
        {good:false,en:"Unless you won't study, you will fail.",ar:"",note:"⚠️ unless = if not → لا تضع not بعدها لأن المعنى السلبي موجود فيها"},
      ]},
    ],
    dialogue:[
      {side:"A",name:"Laila",text:"If we invested in renewable energy now, what would happen to our electricity bills?",tr:"لو استثمرنا في الطاقة المتجددة الآن، ماذا سيحدث لفواتير الكهرباء؟"},
      {side:"B",name:"Faris",text:"They would decrease significantly over time. If we install solar panels, we will save up to 40%.",tr:"ستنخفض بشكل ملحوظ مع مرور الوقت. إذا ركّبنا ألواحاً شمسية، فسنوفر حتى 40%."},
      {side:"A",name:"Laila",text:"What if the initial investment is too expensive?",tr:"ماذا لو كان الاستثمار الأولي باهظاً جداً؟"},
      {side:"B",name:"Faris",text:"If the government provided subsidies, more businesses would adopt green energy.",tr:"لو قدمت الحكومة دعماً، لتبنّت شركات أكثر الطاقة الخضراء."},
      {side:"A",name:"Laila",text:"That makes sense. Unless they act soon, we'll miss the window of opportunity.",tr:"هذا منطقي. ما لم تتصرف قريباً، سنفوّت فرصة الفرصة الذهبية."},
      {side:"B",name:"Faris",text:"Exactly. If everyone took small steps, the cumulative impact would be enormous.",tr:"بالضبط. لو أخذ الجميع خطوات صغيرة، لكان التأثير التراكمي هائلاً."},
    ],
    questions:[
      {type:"mcq",q:"'If it ___ (rain), we will stay inside.' Type 1",opts:["rained","will rain","rains","is raining"],ans:2,fb:"✓ Type 1: If + present simple → will"},
      {type:"mcq",q:"'If I ___ (be) the president, I would change many things.' Type 2",opts:["am","was","were","will be"],ans:2,fb:"✓ Type 2: If I were (نستخدم were مع I في الشرط الافتراضي)"},
      {type:"mcq",q:"'If she studied harder, she ___ (pass) the exam.' Type 2",opts:["will pass","passes","would pass","would have passed"],ans:2,fb:"✓ Type 2: would + base verb في الجملة الرئيسية"},
      {type:"mcq",q:"Which sentence has a MISTAKE?",opts:["If you leave now, you will catch the train.","If he were rich, he would donate more.","If it will snow, the roads will be dangerous.","Unless you hurry, we will be late."],ans:2,fb:"✓ لا تضع will في if clause → الصح: If it snows..."},
      {type:"mcq",q:"'___ you exercise regularly, you will become healthier.'",opts:["Unless","Provided","If","While"],ans:2,fb:"✓ 'If' للشرط الحقيقي المستقبلي"},
      {type:"mcq",q:"'You will fail the exam ___ you revise.' (negative condition)",opts:["if","provided","unless","when"],ans:2,fb:"✓ 'unless' = if not → ستفشل ما لم تراجع"},
      {type:"mcq",q:"'If the company offered me a promotion, I ___ consider staying.'",opts:["will","would","can","should"],ans:1,fb:"✓ Type 2: would في الجملة الرئيسية"},
      {type:"mcq",q:"'Provided that you ___ (complete) the training, you can apply for the role.'",opts:["completed","complete","will complete","completing"],ans:1,fb:"✓ بعد 'provided that' نستخدم المضارع البسيط"},
      {type:"fill",q:"Type 1: 'If you _____ (not study), you _____ (fail) the test.'",ans:"don't study / will fail",hint:"If + present simple (negative) → will + base verb"},
      {type:"fill",q:"Type 2: 'If I _____ (have) more time, I _____ (learn) a new skill.'",ans:"had / would learn",hint:"If + past simple → would + base verb"},
    ]
  }
};

// ════════════════════════════════════════
// STATE
// ════════════════════════════════════════
let xp = 0, streak = 0;
const listenSpeeds = {s0:1,s1:1,s2:1,s3:1};
const sessionScores = {s0:{total:0,correct:0},s1:{total:0,correct:0},s2:{total:0,correct:0},s3:{total:0,correct:0}};

// ════════════════════════════════════════
// SPEECH
// ════════════════════════════════════════
function speakText(text, rate=1) {
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US'; u.rate = rate;
  window.speechSynthesis.speak(u);
}
function stopAll() { window.speechSynthesis.cancel(); }

function readFull(elId, speed, btn) {
  const el = document.getElementById(elId);
  if (!el) return;
  document.querySelectorAll('.rt-btn').forEach(b=>b.classList.remove('active-speed'));
  btn.classList.add('active-speed');
  speakText(el.textContent, speed);
}

// ════════════════════════════════════════
// WORD TOOLTIP
// ════════════════════════════════════════
const wordDB = {};
Object.values(DATA).forEach(s => {
  s.vocab.forEach(v => {
    wordDB[v.w.toLowerCase()] = {ar:v.ar, ipa:v.ipa};
    v.w.split(' ').forEach(part => { if(!wordDB[part.toLowerCase()]) wordDB[part.toLowerCase()] = {ar:v.ar, ipa:v.ipa}; });
  });
});

function onWordClick(e, word, clean) {
  e.stopPropagation();
  const info = wordDB[clean.toLowerCase().replace(/[.,!?;:'"]/g,'')];
  const tt = document.getElementById('wtg');
  document.getElementById('wtg-word').textContent = word;
  document.getElementById('wtg-ipa').textContent = info ? info.ipa : '';
  document.getElementById('wtg-ar').textContent = info ? info.ar : '—';
  const rect = e.target.getBoundingClientRect();
  let top = rect.top - 90;
  if(top < 10) top = rect.bottom + 8;
  let left = rect.left;
  if(left + 180 > window.innerWidth) left = window.innerWidth - 190;
  tt.style.top = top + 'px'; tt.style.left = left + 'px';
  tt.classList.add('show');
  setTimeout(() => tt.classList.remove('show'), 2800);
  speakText(word, 0.85);
  document.querySelectorAll('.word-clickable.speaking').forEach(w=>w.classList.remove('speaking'));
  e.target.classList.add('speaking');
  setTimeout(()=>e.target.classList.remove('speaking'), 700);
}

document.addEventListener('click', e => {
  if(!e.target.classList.contains('word-clickable')) document.getElementById('wtg').classList.remove('show');
});

// ════════════════════════════════════════
// RENDER READING
// ════════════════════════════════════════
function renderReading(sid) {
  const key = `s${sid}`;
  const data = DATA[key];
  const elId = `rtxt-s${sid}`;
  const el = document.getElementById(elId);
  if(!el) return;

  let html = '';
  data.reading.sentences.forEach((s, i) => {
    const words = s.en.split(/(\s+)/);
    const wordHtml = words.map(tok => {
      if(/^\s+$/.test(tok)) return tok;
      return `<span class="word-clickable" onclick="onWordClick(event,'${tok.replace(/'/g,"\\'")}','${tok.replace(/[.,!?;:'"]/g,'').replace(/'/g,"\\'")}')"> ${tok}</span>`;
    }).join('');
    html += `<span class="sentence" onclick="showSentenceMeaning(${sid},${i},event)">${wordHtml} </span>`;
  });
  el.innerHTML = html;
  document.getElementById(`tr-s${sid}`).textContent = data.reading.arabic;
}

function showSentenceMeaning(sid, idx, e) {
  e.stopPropagation();
  const data = DATA[`s${sid}`];
  const s = data.reading.sentences[idx];
  const tip = document.getElementById(`sent-tip-s${sid}`);
  document.getElementById(`st-en-s${sid}`).textContent = s.en;
  document.getElementById(`st-ar-s${sid}`).textContent = s.ar;
  document.querySelectorAll('.sentence.highlighted').forEach(el=>el.classList.remove('highlighted'));
  e.currentTarget.classList.add('highlighted');
  tip.classList.add('show');
  speakText(s.en, 0.9);
}

// ════════════════════════════════════════
// RENDER VOCAB
// ════════════════════════════════════════
function renderVocab(sid) {
  const key = `s${sid}`;
  const el = document.getElementById(`vg-s${sid}`);
  if(!el) return;
  el.innerHTML = DATA[key].vocab.map(v => `
    <div class="vocab-tile" onclick="speakText('${v.w}',0.85); this.classList.add('playing'); setTimeout(()=>this.classList.remove('playing'),1000)">
      <div class="vt-top">
        <div>
          <div class="vt-word">${v.w}</div>
          <div class="vt-ipa">${v.ipa}</div>
        </div>
        <button class="vt-play" onclick="event.stopPropagation();speakText('${v.w}',0.8)">🔊</button>
      </div>
      <div class="vt-ar">${v.ar}</div>
      <div class="vt-example">"${v.ex}"</div>
    </div>
  `).join('');
}

// ════════════════════════════════════════
// RENDER LISTENING
// ════════════════════════════════════════
function playListen(key, btn) {
  const allBtns = document.querySelectorAll('.listen-main-btn');
  allBtns.forEach(b=>{b.classList.remove('playing');b.textContent='▶';});
  btn.classList.add('playing');
  btn.textContent = '◼';
  const u = new SpeechSynthesisUtterance(DATA[key].listen.text);
  u.lang='en-US'; u.rate = listenSpeeds[key];
  u.onend = () => { btn.classList.remove('playing'); btn.textContent='▶'; };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

function setListenSpeed(key, speed, btn) {
  listenSpeeds[key] = speed;
  btn.closest('.listen-speeds').querySelectorAll('.ls-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
}

function renderListenQ(sid) {
  const key = `s${sid}`;
  const el = document.getElementById(`lq-s${sid}`);
  if(!el) return;
  el.innerHTML = DATA[key].listen.questions.map((q,qi) => `
    <div class="lq-item" id="lqi-${key}-${qi}">
      <div class="lq-stem"><div class="lq-num">${qi+1}</div><div>${q.q}</div></div>
      <div class="lq-opts">
        ${q.opts.map((o,oi)=>`<button class="lq-opt" onclick="answerLQ('${key}',${qi},${oi},${q.ans},'${q.fb.replace(/'/g,"\\'")}',this)">${o}</button>`).join('')}
      </div>
      <div class="lq-feedback" id="lqf-${key}-${qi}"></div>
    </div>
  `).join('');
}

function answerLQ(key,qi,chosen,correct,fb,btn) {
  const item = document.getElementById(`lqi-${key}-${qi}`);
  item.querySelectorAll('.lq-opt').forEach(b=>b.disabled=true);
  item.querySelectorAll('.lq-opt')[correct].classList.add('correct');
  const fb_el = document.getElementById(`lqf-${key}-${qi}`);
  if(chosen===correct) {
    btn.classList.add('correct');
    fb_el.textContent='✓ '+fb; fb_el.className='lq-feedback show'; fb_el.style.color='var(--green)';
    addXP(5);
  } else {
    btn.classList.add('wrong');
    fb_el.textContent='✗ '+fb; fb_el.className='lq-feedback show'; fb_el.style.color='var(--red)';
  }
}

// ════════════════════════════════════════
// RENDER GRAMMAR
// ════════════════════════════════════════
function renderGrammar(sid) {
  const key = `s${sid}`;
  const el = document.getElementById(`gp-s${sid}`);
  if(!el) return;
  el.innerHTML = DATA[key].grammar.map(r => `
    <div class="rule-block">
      <div class="rule-block-header">
        <div class="rule-pill">${r.pill}</div>
        <div><div class="rule-title-text">${r.title}</div><div class="rule-title-ar">${r.title_ar}</div></div>
      </div>
      <div class="rule-block-body">
        <div class="formula-box">${r.formula}</div>
        <div class="examples-grid">
          ${r.examples.map(ex=>`
            <div class="ex-row">
              <div class="ex-icon">${ex.good?'✅':'❌'}</div>
              <div class="ex-content">
                <div class="ex-en ${ex.good?'good':'bad'}" onclick="speakText('${ex.en.replace(/'/g,"\\'")}',0.9)">${ex.en}</div>
                ${ex.ar?`<div class="ex-ar">${ex.ar}</div>`:''}
                ${ex.note?`<div class="ex-note">${ex.note}</div>`:''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

// ════════════════════════════════════════
// RENDER DIALOGUE
// ════════════════════════════════════════
function renderDialogue(sid) {
  const key = `s${sid}`;
  const el = document.getElementById(`dp-s${sid}`);
  if(!el) return;
  const dlg = DATA[key].dialogue;
  let html = `<div class="dlg-toolbar">
    <button class="dlg-btn" onclick="playFullDialogue(${sid})">▶ Play Full Dialogue</button>
    <button class="dlg-btn" onclick="stopAll()">■ Stop</button>
  </div><div class="bubble-wrap">`;
  dlg.forEach((line,i) => {
    const isB = line.side==='B';
    html += `
    <div class="bubble-row ${isB?'right':''}" id="bubble-${sid}-${i}">
      <div class="avatar-circle" style="background:${isB?'var(--accent)':'var(--surface3)'}; color:${isB?'white':'var(--text2)'}">${line.name[0]}</div>
      <div class="bubble-inner">
        <div class="bubble-speaker">${line.name}</div>
        <div class="bubble-text ${line.side}" onclick="speakAndShowMeaning(${sid},${i})">
          ${line.text}
          <span class="bubble-play-icon">🔊</span>
        </div>
        <div class="bubble-tr">${line.tr}</div>
      </div>
    </div>`;
  });
  html += '</div>';
  el.innerHTML = html;
}

function speakAndShowMeaning(sid, idx) {
  const data = DATA[`s${sid}`];
  speakText(data.dialogue[idx].text, 0.9);
}

function playFullDialogue(sid) {
  const dlg = DATA[`s${sid}`].dialogue;
  let i = 0;
  function next() {
    if(i >= dlg.length) return;
    const u = new SpeechSynthesisUtterance(dlg[i].text);
    u.lang='en-US'; u.rate=0.9;
    u.onend = () => { i++; setTimeout(next,400); };
    document.querySelectorAll('.bubble-text').forEach(b=>b.style.opacity='0.6');
    const bubble = document.getElementById(`bubble-${sid}-${i}`);
    if(bubble) { bubble.querySelector('.bubble-text').style.opacity='1'; bubble.scrollIntoView({behavior:'smooth',block:'center'}); }
    window.speechSynthesis.speak(u);
  }
  window.speechSynthesis.cancel();
  next();
}

// ════════════════════════════════════════
// RENDER QUESTIONS
// ════════════════════════════════════════
function renderQuestions(sid) {
  const key = `s${sid}`;
  const el = document.getElementById(`qp-s${sid}`);
  if(!el) return;
  const qs = DATA[key].questions;
  sessionScores[key] = {total:qs.length, correct:0};
  el.innerHTML = qs.map((q,qi) => {
    const letters = ['A','B','C','D'];
    let html = `<div class="q-block" id="qb-${key}-${qi}">
      <div class="q-head">
        <div class="q-num-badge">${qi+1}</div>
        <div>
          <span class="q-type-badge" style="background:${q.type==='fill'?'var(--gold-dim)':'var(--accent-glow)'};color:${q.type==='fill'?'var(--gold)':'var(--accent2)'};">${q.type==='fill'?'FILL IN':'MCQ'}</span>
          <span class="q-stem-text">${q.q}</span>
        </div>
      </div>`;
    if(q.type==='mcq') {
      html += `<div class="q-options-grid">
        ${q.opts.map((o,oi)=>`<button class="q-opt-btn" onclick="answerMCQ('${key}',${qi},${oi},${q.ans},'${q.fb.replace(/'/g,"\\'")}')"><span class="opt-letter">${letters[oi]}</span>${o}</button>`).join('')}
      </div>`;
    } else {
      html += `<div class="q-fill-wrap">
        <div style="font-size:0.72rem;color:var(--text3);margin-bottom:6px">💡 Hint: ${q.hint}</div>
        <input class="q-fill-input" id="qfi-${key}-${qi}" placeholder="Type your answer..." onkeydown="if(event.key==='Enter')checkFill('${key}',${qi},'${q.ans.replace(/'/g,"\\'")}','${q.fb.replace(/'/g,"\\'")}')">
        <button class="q-check-btn" id="qcb-${key}-${qi}" onclick="checkFill('${key}',${qi},'${q.ans.replace(/'/g,"\\'")}','${q.fb.replace(/'/g,"\\'")}')">Check ✓</button>
      </div>`;
    }
    html += `<div class="q-feedback-row" id="qfr-${key}-${qi}"></div></div>`;
    return html;
  }).join('') + `<button class="q-check-btn" style="margin-top:8px;width:100%;padding:12px" onclick="showScore('${key}')">📊 Show Final Score</button>`;
  el.innerHTML = el.innerHTML;
}

function answerMCQ(key,qi,chosen,correct,fb) {
  const block = document.getElementById(`qb-${key}-${qi}`);
  block.querySelectorAll('.q-opt-btn').forEach(b=>b.disabled=true);
  const opts = block.querySelectorAll('.q-opt-btn');
  opts[correct].classList.add('correct');
  const fbEl = document.getElementById(`qfr-${key}-${qi}`);
  if(chosen===correct) {
    block.classList.add('answered-correct');
    fbEl.textContent='✓ '+fb; fbEl.className='q-feedback-row show ok';
    sessionScores[key].correct++; addXP(10);
  } else {
    opts[chosen].classList.add('wrong');
    block.classList.add('answered-wrong');
    fbEl.textContent='✗ '+fb; fbEl.className='q-feedback-row show no';
  }
  updateProgress(key);
}

function checkFill(key,qi,ans,fb) {
  const input = document.getElementById(`qfi-${key}-${qi}`);
  const btn = document.getElementById(`qcb-${key}-${qi}`);
  const fbEl = document.getElementById(`qfr-${key}-${qi}`);
  const block = document.getElementById(`qb-${key}-${qi}`);
  const userAns = input.value.trim().toLowerCase();
  const correct = ans.toLowerCase();
  input.disabled=true; btn.disabled=true;
  // flexible check
  const parts = correct.split(/[/,·]/).map(p=>p.trim());
  const isCorrect = parts.some(p => userAns.includes(p)) || userAns === correct;
  if(isCorrect) {
    input.classList.add('correct');
    block.classList.add('answered-correct');
    fbEl.textContent='✓ Correct! '+fb; fbEl.className='q-feedback-row show ok';
    sessionScores[key].correct++; addXP(10);
  } else {
    input.classList.add('wrong');
    block.classList.add('answered-wrong');
    fbEl.textContent=`✗ Answer: "${ans}" — ${fb}`; fbEl.className='q-feedback-row show no';
  }
  updateProgress(key);
}

function showScore(key) {
  const sc = sessionScores[key];
  const banner = document.getElementById(`sb-${key}`);
  const circle = document.getElementById(`sc-${key}`);
  const label = document.getElementById(`sl-${key}`);
  const pct = Math.round((sc.correct/sc.total)*100);
  circle.textContent = `${sc.correct}/${sc.total}`;
  label.textContent = pct >= 70 ? `🎉 ممتاز! حصلتَ على ${pct}% – أنت في المستوى الصحيح` : `📚 ${pct}% – راجع القواعد وحاول مرة أخرى`;
  banner.classList.add('show');
  banner.scrollIntoView({behavior:'smooth'});
}

function updateProgress(key) {
  const idx = parseInt(key.replace('s',''));
  const sc = sessionScores[key];
  const answered = document.querySelectorAll(`#qp-s${idx} .answered-correct, #qp-s${idx} .answered-wrong`).length;
  const total = DATA[key].questions.length;
  const pct = (answered/total)*100;
  document.getElementById(`hp-${idx}`).style.width = pct+'%';
  document.getElementById(`hpl-${idx}`).textContent = `${answered} / ${total}`;
}

// ════════════════════════════════════════
// XP & STREAK
// ════════════════════════════════════════
function addXP(n) {
  xp += n; streak++;
  document.getElementById('xp-count').textContent = xp;
  document.getElementById('streak-count').textContent = streak;
}

// ════════════════════════════════════════
// UI
// ════════════════════════════════════════
function toggleMod(id) {
  document.getElementById(id).classList.toggle('open');
}

function goSession(idx, btn) {
  document.querySelectorAll('.session-panel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.session-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById(`sp-${idx}`).classList.add('active');
  btn.classList.add('active');
  const key = `s${idx}`;
  document.getElementById('topbar-title').textContent = DATA[key].title;
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}

// ════════════════════════════════════════
// INIT
// ════════════════════════════════════════
window.addEventListener('DOMContentLoaded', () => {
  [0,1,2,3].forEach(i => {
    renderVocab(i);
    renderReading(i);
    renderListenQ(i);
    renderGrammar(i);
    renderDialogue(i);
    renderQuestions(i);
  });
});
