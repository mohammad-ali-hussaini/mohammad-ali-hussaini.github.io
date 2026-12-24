const SITE_CONFIG = {
  supabaseUrl: "https://xltfknosateyzoguvsnz.supabase.co",
  supabaseKey: "sb_publishable_K51L8bzfYc2rl94sPHxGAQ_YqoOlgSc"
};
const siteDb = window.supabase?.createClient(SITE_CONFIG.supabaseUrl, SITE_CONFIG.supabaseKey) || null;

/* Lightweight client-side language switcher. English is the default. */
const MAH_TRANSLATIONS = {
  en: {
    "خانه":"Home","درباره من":"About","درباره":"About","آپدیت‌ها":"Updates","آپدیت":"Updates","پرتفولیو":"Portfolio","نمونه‌کار":"Portfolio","خدمات":"Services","منو":"Menu",
    "ساختن را به تماشا کردن ترجیح می‌دهم.":"I prefer building things to simply watching.",
    "یاد بگیر، بساز،":"Learn, build,","رشد کن.":"and grow.",
    "من محمدعلی حسینی هستم؛ تدوین‌گر و تولیدکننده ویدیوهای حرفه‌ای تبلیغاتی و معرفی، با گویندگی حرفه‌ای و رویکرد No AI Video Production. در کنار تولید ویدیو، به توسعه وب و فناوری‌های هوشمند نیز می‌پردازم.":"I'm Mohammad Ali Hussaini, a video editor and producer creating professional promotional and presentation videos with professional voice-over. No AI. I also work on web development and smart technologies.",
    "من محمدعلی حسینی هستم؛ علاقه‌مند به برنامه‌نویسی، ساخت محصولات دیجیتال و فناوری‌های هوشمند. اینجا مسیر یادگیری، پروژه‌ها و کارهایم را به اشتراک می‌گذارم.":"I'm Mohammad Ali Hussaini, interested in programming, building digital products, and intelligent technologies. Here I share my learning journey, projects, and work.",
    "دیدن نمونه‌کارها":"View portfolio","بیشتر درباره من":"More about me","آخرین آپدیت":"Latest update","همه پست‌ها ←":"All posts ←","راه‌های ارتباطی":"Connect with me","در ارتباط باشیم":"Let's connect",
    "نوشته‌ها، تجربه‌ها و تازه‌ترین خبرهای من.":"My notes, experiences, and latest updates.","نمونه‌کارها و پروژه‌هایی که ساخته‌ام یا روی آن‌ها کار کرده‌ام.":"Selected work and projects I have built or contributed to.",
    "برای تبدیل ایده‌ات به یک خروجی دیجیتال، جزئیات پروژه‌ات را بفرست.":"Share your project details and let's turn your idea into a digital result.",
    "بیایید درباره پروژه‌ات صحبت کنیم.":"Let's talk about your project.",
    "فرم را با اطلاعات اصلی تکمیل کن. پس از ثبت، درخواست در سیستم مدیریت سفارش‌ها ذخیره می‌شود تا بررسی شود و برای هماهنگی با تو تماس گرفته شود.":"Complete the form with the essential details. After submission, your request will be reviewed and you will be contacted to discuss the next steps.",
    "نام شما *":"Your name *","نام کسب‌وکار (اختیاری)":"Business name (optional)","راه تماس *":"Preferred contact method *","انتخاب کنید":"Select an option","واتساپ":"WhatsApp","تلگرام":"Telegram","ایمیل":"Email","تماس تلفنی":"Phone call","راه دیگر":"Other","شماره یا آدرس تماس *":"Contact number or address *","خدمت موردنظر *":"Service required *","ابتدا خدمت را انتخاب کنید":"Choose a service","تدوین ویدیو":"Video editing","ساخت ویدیو":"Video production","توضیح پروژه و نیازمندی‌ها *":"Project details and requirements *","چه چیزی نیاز دارید؟ هدف، نوع خروجی و جزئیات مهم را بنویسید.":"Describe what you need, your goal, the desired output, and any important details.","لینک نمونه یا مرجع (اختیاری)":"Reference link (optional)","ارسال درخواست همکاری":"Submit request","اطلاعات این فرم فقط برای بررسی درخواست و هماهنگی درباره پروژه استفاده می‌شود. از وارد کردن رمز عبور یا اطلاعات حساس خودداری کن.":"The information in this form is used only to review your request and coordinate the project. Do not enter passwords or sensitive information.",
    "فعلاً این بخش در دسترس نیست. لطفاً کمی بعد دوباره تلاش کنید.":"This section is temporarily unavailable. Please try again in a little while.","نمایش این محتوا فعلاً ممکن نیست.":"This content is temporarily unavailable.","هنوز پستی منتشر نشده است.":"No posts have been published yet.","هنوز پستی منتشر نشده است":"No posts have been published yet.","نتیجه‌ای برای جست‌وجوی شما پیدا نشد.":"No results matched your search.","جست‌وجو در عنوان و متن پست‌ها...":"Search post titles and content...","جست‌وجو در نمونه‌کارها...":"Search portfolio...","دریافت پست‌ها ناموفق بود. لطفاً بعداً دوباره تلاش کنید.":"Posts could not be loaded. Please try again later.","دریافت نمونه‌کارها ناموفق بود. لطفاً بعداً دوباره تلاش کنید.":"Portfolio items could not be loaded. Please try again later.","در حال حاضر خدمتی برای نمایش ثبت نشده است.":"There are no services to display at the moment.","دریافت خدمات ناموفق بود. لطفاً بعداً دوباره تلاش کنید.":"Services could not be loaded. Please try again later.","خدمت دیگر / مورد سفارشی":"Other / custom service","ادامه مطلب":"Read more","نمایش کمتر":"Show less","ادامه در آپدیت‌ها ←":"Continue to updates ←",
    "نگاه من":"My perspective","مسیر فعلی":"Current focus","زمینه‌های مورد علاقه":"Areas of interest","تخصص اصلی و تجربه":"Main expertise and experience","یادگیری برای من زمانی ارزشمندتر می‌شود که به ساختن چیزی واقعی منتهی شود.":"Learning becomes more valuable to me when it leads to building something real.","به‌جای جمع‌آوری صرف اطلاعات، تلاش می‌کنم ایده‌ها را به پروژه‌های کوچک تبدیل کنم،":"Rather than only collecting information, I try to turn ideas into small projects,","آن‌ها را آزمایش کنم و با حل خطاها بهتر شوم.":"test them, and improve by solving problems.","در کنار تخصص اصلی‌ام در تولید و تدوین ویدیو، توسعه وب و تقویت پایه‌های برنامه‌نویسی را دنبال می‌کنم. هدفم ساخت پروژه‌های دیجیتال کاربردی و گسترش تدریجی مهارت‌های نرم‌افزاری است.":"Alongside my main work in video production and editing, I am learning web development and strengthening my programming foundations. My goal is to build useful digital projects and steadily expand my software skills.","موضوعاتی که بیشتر دنبال می‌کنم، در نقطه تلاقی نرم‌افزار، خلاقیت و حل مسئله قرار دارند.":"The subjects I explore most are where software, creativity, and problem-solving meet.","تدوین و تولید ویدیوهای حرفه‌ای تبلیغاتی و معرفی، همراه با گویندگی حرفه‌ای؛":"Professional promotional and presentation video editing and production, with professional voice-over.","همچنین با توسعه وب و Python کار می‌کنم و پروژه‌های عملی خود را در این زمینه‌ها توسعه می‌دهم.":"I also work with web development and Python, building practical projects in these areas.","یاد بگیر، بساز و رشد کن — این جمله خلاصه رویکرد من به یادگیری و کار است.":"Learn, Build, Grow — a simple summary of how I approach learning and work.",
    "می‌خواهی پروژه ات را شروع کنی؟ می‌توانی از بخش خدمات سفارش بدهی.":"Ready to start a project? Send a request through the Services page.","برای تبدیل ایده‌ات به یک خروجی دیجیتال، جزئیات پروژه‌ات را بفرست.":"Share your project details and let's turn your idea into a digital result."
    ,"تخصص اصلی من تدوین و تولید ویدیوهای حرفه‌ای تبلیغاتی، معرفی و محتوای رسانه‌ای است؛ با گویندگی حرفه‌ای. اینجا نمونه‌کارها، تجربه‌ها و مسیر فعالیت من را می‌بینی.":"My main expertise is editing and producing professional promotional, presentation, and media videos with professional voice-over. Explore my work, experience, and creative journey here."
    ,"یادگیری برای من زمانی ارزشمندتر می‌شود که به ساختن چیزی واقعی منتهی شود. به‌جای جمع‌آوری صرف اطلاعات، تلاش می‌کنم ایده‌ها را به پروژه‌های کوچک تبدیل کنم، آن‌ها را آزمایش کنم و با حل خطاها بهتر شوم.":"Learning is most valuable to me when it leads to creating something real. Rather than only collecting information, I turn ideas into small projects, test them, and improve by solving problems."
    ,"موضوعاتی که بیشتر دنبال می‌کنم، در نقطه تلاقی نرم‌افزار، خلاقیت و حل مسئله قرار دارند.":"The subjects I explore most are where software, creativity, and problem-solving meet."
    ,"یاد بگیر، بساز و رشد کن — این جمله خلاصه رویکرد من به یادگیری و کار است.":"Learn, Build, Grow — a simple summary of how I approach learning and work."
    ,"دریافت خدمات ناموفق بود. لطفاً بعداً دوباره تلاش کن.":"Services could not be loaded. Please try again later."
    ,"لطفاً توضیح پروژه را کمی کامل‌تر بنویس.":"Please provide a little more detail about your project."
    ,"در حال ارسال...":"Submitting..."
    ,"درخواستت ثبت شد. از اینکه برای همکاری اقدام کردی سپاسگزاریم.":"Your request has been submitted. Thank you for reaching out."
    ,"ثبت درخواست انجام نشد. لطفاً اتصال اینترنت را بررسی کن و دوباره تلاش کن.":"Your request could not be submitted. Please try again later."
    ,"قیمت: ":"Price: ","قیمت: توافقی":"Price: To be discussed","خدمت":"Service","پیش‌نمایش موجود نیست":"Preview unavailable","بدون عنوان":"Untitled","تصویر پست":"Post image","تصویر نمونه‌کار":"Portfolio image","نمونه‌کاری با این مشخصات پیدا نشد.":"No portfolio items matched your search.","هنوز نمونه‌کاری منتشر نشده است.":"No portfolio items have been published yet.","برای پروژه بعدی‌ات آماده‌ای؟":"Ready for your next project?","اگر به یک ویدیوی تبلیغاتی یا محتوای دیجیتال حرفه‌ای نیاز داری، خدمات را ببین و درخواستت را ثبت کن.":"Need a professional promotional video or digital content? Explore the services and send a request.","مشاهده خدمات و ثبت سفارش ":"Explore services and request a project ","همه":"All","همه پست‌ها ←":"All posts ←","در حال حاضر خدمتی برای نمایش ثبت نشده است.":"There are currently no services to display.","سایر / هنوز مطمئن نیستم":"Other / not sure yet","خدمت دیگر / مورد سفارشی":"Other / custom service","نمایش خدمات":"View services"
    ,"دریافت پست‌ها ناموفق بود. لطفاً بعداً دوباره تلاش کنید.":"Posts could not be loaded. Please try again later."
    ,"فعلاً محتوا در دسترس نیست.":"Content is temporarily unavailable."
    ,"تدوین ویدیو":"Video editing","گویندگی حرفه‌ای":"Professional voice-over","توسعه وب":"Web development","هوش مصنوعی":"Artificial intelligence","اتوماسیون":"Automation","ابزارهای هوشمند":"Smart tools","Python":"Python","AI Agents":"AI agents"
    ,"آپدیت‌ها":"Updates","نوشته‌ها و به‌روزرسانی‌ها":"Updates & notes","پرتفولیو و نمونه‌کارها":"Portfolio & selected work","خدمات تولید ویدیو و توسعه وب":"Video production & web development"
    ,"درخواستت ثبت شد. از اینکه برای همکاری اقدام کردی سپاسگزاریم.":"Your request has been submitted. Thank you for reaching out."
    ,"ثبت درخواست انجام نشد. لطفاً اتصال اینترنت را بررسی کن و دوباره تلاش کن.":"Your request could not be submitted. Please try again later."
    ,"توضیح پروژه و نیازمندی‌ها *":"Project details and requirements *","لینک نمونه یا مرجع (اختیاری)":"Reference link (optional)"
    ,"محمدعلی حسینی | Learn. Build. Grow.":"Mohammad Ali Hussaini | Learn. Build. Grow."
    ,"درباره من | محمدعلی حسینی":"About | Mohammad Ali Hussaini"
    ,"نوشته‌ها و به‌روزرسانی‌ها | محمدعلی حسینی":"Updates & Notes | Mohammad Ali Hussaini"
    ,"پرتفولیو و نمونه‌کارها | محمدعلی حسینی":"Portfolio | Mohammad Ali Hussaini"
    ,"خدمات تولید ویدیو و توسعه وب | محمدعلی حسینی":"Video Production & Web Development | Mohammad Ali Hussaini"
  },
  ps: {
    "خانه":"کورپاڼه","درباره من":"زما په اړه","درباره":"زما په اړه","آپدیت‌ها":"تازه معلومات","آپدیت":"تازه معلومات","پرتفولیو":"نمونه‌کارونه","نمونه‌کار":"نمونه‌کارونه","خدمات":"خدمتونه","منو":"غورنۍ",
    "ساختن را به تماشا کردن ترجیح می‌دهم.":"زه یوازې نندارې ته تر جوړولو ډېر ارزښت ورکوم.","یاد بگیر، بساز،":"زده کړه، جوړ یې کړه،","رشد کن.":"او پرمختګ وکړه.",
    "من محمدعلی حسینی هستم؛ تدوین‌گر و تولیدکننده ویدیوهای حرفه‌ای تبلیغاتی و معرفی، با گویندگی حرفه‌ای و رویکرد No AI Video Production. اینجا مسیر یادگیری، پروژه‌ها و کارهایم را به اشتراک می‌گذارم.":"زه محمدعلي حسيني یم؛ د مسلکي تبلیغاتي او پېژندنیزو ویډیوګانو اېډېټر او جوړوونکی یم، له مسلکي غږیز بیان سره. No AI. دلته خپلې زده‌کړې، پروژې او کارونه شریکوم.",
    "دیدن نمونه‌کارها":"نمونه‌کارونه وګورئ","بیشتر درباره من":"زما په اړه نور","آخرین آپدیت":"وروستي تازه معلومات","همه پست‌ها ←":"ټولې لیکنې ←","راه‌های ارتباطی":"د اړیکې لارې","در ارتباط باشیم":"اړیکه ونیسئ",
    "نوشته‌ها، تجربه‌ها و تازه‌ترین خبرهای من.":"زما لیکنې، تجربې او تازه خبرونه.","نمونه‌کارها و پروژه‌هایی که ساخته‌ام یا روی آن‌ها کار کرده‌ام.":"زما جوړ شوي او ترسره شوي کارونه او پروژې.",
    "برای تبدیل ایده‌ات به یک خروجی دیجیتال، جزئیات پروژه‌ات را بفرست.":"د خپلې مفکورې د عملي کولو لپاره د پروژې معلومات راولېږئ.","بیایید درباره پروژه‌ات صحبت کنیم.":"راځئ د پروژې په اړه خبرې وکړو.","فرم را با اطلاعات اصلی تکمیل کن. پس از ثبت، درخواست در سیستم مدیریت سفارش‌ها ذخیره می‌شود تا بررسی شود و برای هماهنگی با تو تماس گرفته شود.":"فورمه د اړینو معلوماتو په وسیله ډکه کړئ. له لېږلو وروسته به غوښتنه وکتل شي او د همغږۍ لپاره به درسره اړیکه ونیول شي.",
    "نام شما *":"ستاسو نوم *","نام کسب‌وکار (اختیاری)":"د کاروبار نوم (اختیاري)","راه تماس *":"د اړیکې لاره *","انتخاب کنید":"یوه لاره وټاکئ","واتساپ":"WhatsApp","تلگرام":"Telegram","ایمیل":"برېښنالیک","تماس تلفنی":"ټیلیفوني اړیکه","راه دیگر":"بله لاره","شماره یا آدرس تماس *":"د اړیکې شمېره یا پته *","خدمت موردنظر *":"غوښتل شوی خدمت *","ابتدا خدمت را انتخاب کنید":"لومړی خدمت وټاکئ","تدوین ویدیو":"د ویډیو اېډېټ","ساخت ویدیو":"د ویډیو جوړول","توضیح پروژه و نیازمندی‌ها *":"د پروژې تشریح او اړتیاوې *","چه چیزی نیاز دارید؟ هدف، نوع خروجی و جزئیات مهم را بنویسید.":"خپله اړتیا، موخه، د پایلې ډول او مهم جزئیات ولیکئ.","لینک نمونه یا مرجع (اختیاری)":"د بېلګې یا مرجع لینک (اختیاري)","ارسال درخواست همکاری":"د همکارۍ غوښتنه ولېږئ","اطلاعات این فرم فقط برای بررسی درخواست و هماهنگی درباره پروژه استفاده می‌شود. از وارد کردن رمز عبور یا اطلاعات حساس خودداری کن.":"دا معلومات یوازې د غوښتنې د ارزونې او همغږۍ لپاره کارېږي. پاسورډ یا حساس معلومات مه لیکئ.",
    "فعلاً این بخش در دسترس نیست. لطفاً کمی بعد دوباره تلاش کنید.":"دا برخه اوس مهال نه پرانیستل کېږي. مهرباني وکړئ لږ وروسته بیا هڅه وکړئ.","نمایش این محتوا فعلاً ممکن نیست.":"دا منځپانګه اوس مهال نه ښودل کېږي.","هنوز پستی منتشر نشده است.":"تر اوسه کومه لیکنه نه ده خپره شوې.","نتیجه‌ای برای جست‌وجوی شما پیدا نشد.":"ستاسو د لټون پایله ونه موندل شوه.","جست‌وجو در عنوان و متن پست‌ها...":"په لیکنو کې لټون...","جست‌وجو در نمونه‌کارها...":"په نمونه‌کارونو کې لټون...","دریافت پست‌ها ناموفق بود. لطفاً بعداً دوباره تلاش کنید.":"لیکنې ترلاسه نه شوې. وروسته بیا هڅه وکړئ.","دریافت نمونه‌کارها ناموفق بود. لطفاً بعداً دوباره تلاش کنید.":"نمونه‌کارونه ترلاسه نه شول. وروسته بیا هڅه وکړئ.","در حال حاضر خدمتی برای نمایش ثبت نشده است.":"اوس مهال د ښودلو لپاره کوم خدمت نشته.","دریافت خدمات ناموفق بود. لطفاً بعداً دوباره تلاش کنید.":"خدمتونه ترلاسه نه شول. وروسته بیا هڅه وکړئ.","خدمت دیگر / مورد سفارشی":"بل یا ځانګړی خدمت","ادامه مطلب":"نور ولولئ","نمایش کمتر":"لږ وښایئ","ادامه در آپدیت‌ها ←":"تازه معلوماتو ته دوام ←",
    "نگاه من":"زما لیدلوری","مسیر فعلی":"اوسنی مسیر","زمینه‌های مورد علاقه":"د علاقې برخې","تخصص اصلی و تجربه":"اصلي تخصص او تجربه","تدوین و تولید ویدیوهای حرفه‌ای تبلیغاتی و معرفی، همراه با گویندگی حرفه‌ای؛":"د مسلکي غږیز بیان په ملتیا د تبلیغاتي او پېژندنیزو ویډیوګانو مسلکي اېډېټ او تولید.","همچنین با توسعه وب و Python کار می‌کنم و پروژه‌های عملی خود را در این زمینه‌ها توسعه می‌دهم.":"همدارنګه د وېب پراختیا او Python په برخه کې کار کوم او عملي پروژې جوړوم.","می‌خواهی پروژه ات را شروع کنی؟ می‌توانی از بخش خدمات سفارش بدهی.":"غواړئ پروژه پیل کړئ؟ د خدمتونو له برخې غوښتنه واستوئ."
    ,"تخصص اصلی من تدوین و تولید ویدیوهای حرفه‌ای تبلیغاتی، معرفی و محتوای رسانه‌ای است؛ با گویندگی حرفه‌ای. اینجا نمونه‌کارها، تجربه‌ها و مسیر فعالیت من را می‌بینی.":"زما اصلي تخصص د مسلکي تبلیغاتي، پېژندنیزو او رسنیزو ویډیوګانو اېډېټ او تولید دی، له مسلکي غږیز بیان سره. دلته زما کارونه، تجربې او کاري مسیر وګورئ."
    ,"یادگیری برای من زمانی ارزشمندتر می‌شود که به ساختن چیزی واقعی منتهی شود. به‌جای جمع‌آوری صرف اطلاعات، تلاش می‌کنم ایده‌ها را به پروژه‌های کوچک تبدیل کنم، آن‌ها را آزمایش کنم و با حل خطاها بهتر شوم.":"زما لپاره زده کړه هغه وخت ارزښتمنه ده چې د یوه واقعي کار په جوړولو تمامه شي. زه هڅه کوم مفکورې په کوچنیو پروژو بدلې، وازمېیم او د ستونزو په حلولو پرمختګ وکړم."
    ,"در کنار تخصص اصلی‌ام در تولید و تدوین ویدیو، توسعه وب و تقویت پایه‌های برنامه‌نویسی را دنبال می‌کنم. هدفم ساخت پروژه‌های دیجیتال کاربردی و گسترش تدریجی مهارت‌های نرم‌افزاری است.":"د ویډیو د تولید او اېډېټ تر څنګ، د وېب پراختیا او پروګرام‌لیکنې بنسټونه هم پیاوړي کوم. موخه مې د ګټورو ډیجیټلي پروژو جوړول او د سافټویر مهارتونو پراخول دي."
    ,"یاد بگیر، بساز و رشد کن — این جمله خلاصه رویکرد من به یادگیری و کار است.":"زده کړه، جوړ یې کړه او پرمختګ وکړه — دا جمله زما د زده کړې او کار لنډه څرګندونه ده."
    ,"لطفاً توضیح پروژه را کمی کامل‌تر بنویس.":"مهرباني وکړئ د پروژې په اړه لږ نور معلومات ولیکئ."
    ,"در حال ارسال...":"لېږل کېږي..."
    ,"درخواستت ثبت شد. از اینکه برای همکاری اقدام کردی سپاسگزاریم.":"ستاسو غوښتنه ثبت شوه. د همکارۍ لپاره مننه."
    ,"ثبت درخواست انجام نشد. لطفاً اتصال اینترنت را بررسی کن و دوباره تلاش کن.":"غوښتنه ثبت نه شوه. مهرباني وکړئ وروسته بیا هڅه وکړئ."
    ,"قیمت: ":"بیه: ","قیمت: توافقی":"بیه: د خبرو له مخې","خدمت":"خدمت","پیش‌نمایش موجود نیست":"مخکینی انځور نشته","بدون عنوان":"بې سرلیکه","تصویر پست":"د لیکنې انځور","تصویر نمونه‌کار":"د نمونې انځور","نمونه‌کاری با این مشخصات پیدا نشد.":"ستاسو د لټون سره سم نمونه‌کار ونه موندل شو.","هنوز نمونه‌کاری منتشر نشده است.":"تر اوسه کوم نمونه‌کار نه دی خپور شوی.","برای پروژه بعدی‌ات آماده‌ای؟":"د بلې پروژې لپاره چمتو یاست؟","اگر به یک ویدیوی تبلیغاتی یا محتوای دیجیتال حرفه‌ای نیاز داری، خدمات را ببین و درخواستت را ثبت کن.":"که مسلکي تبلیغاتي ویډیو یا ډیجیټلي منځپانګې ته اړتیا لرئ، خدمتونه وګورئ او غوښتنه واستوئ.","مشاهده خدمات و ثبت سفارش ":"خدمتونه وګورئ او غوښتنه واستوئ ","همه":"ټول","سایر / هنوز مطمئن نیستم":"نور / لا ډاډه نه یم","در حال حاضر خدمتی برای نمایش ثبت نشده است.":"اوس مهال د ښودلو لپاره کوم خدمت نشته."
    ,"دریافت پست‌ها ناموفق بود. لطفاً بعداً دوباره تلاش کنید.":"لیکنې ترلاسه نه شوې. وروسته بیا هڅه وکړئ."
    ,"فعلاً محتوا در دسترس نیست.":"منځپانګه اوس مهال نه شته."
    ,"تدوین ویدیو":"د ویډیو اېډېټ","گویندگی حرفه‌ای":"مسلکي غږیز بیان","توسعه وب":"د وېب پراختیا","هوش مصنوعی":"مصنوعي ځیرکتیا","اتوماسیون":"اتومات کول","ابزارهای هوشمند":"ځیرک وسایل","Python":"Python","AI Agents":"د مصنوعي ځیرکتیا اجنټونه"
    ,"نوشته‌ها و به‌روزرسانی‌ها":"لیکنې او تازه معلومات","پرتفولیو و نمونه‌کارها":"نمونه‌کارونه","خدمات تولید ویدیو و توسعه وب":"د ویډیو تولید او وېب پراختیا خدمتونه"
    ,"محمدعلی حسینی | Learn. Build. Grow.":"محمدعلي حسيني | زده کړه. جوړ یې کړه. پرمختګ وکړه."
    ,"درباره من | محمدعلی حسینی":"زما په اړه | محمدعلي حسيني"
    ,"نوشته‌ها و به‌روزرسانی‌ها | محمدعلی حسینی":"لیکنې او تازه معلومات | محمدعلي حسيني"
    ,"پرتفولیو و نمونه‌کارها | محمدعلی حسینی":"نمونه‌کارونه | محمدعلي حسيني"
    ,"خدمات تولید ویدیو و توسعه وب | محمدعلی حسینی":"د ویډیو تولید او وېب پراختیا خدمتونه | محمدعلي حسيني"
  },
  fa: {}
};
MAH_TRANSLATIONS.fa = {};

function mahTranslateText(value, lang) {
  if (lang === "fa") return value;
  let result = value;
  const dictionary = MAH_TRANSLATIONS[lang] || {};
  Object.keys(dictionary).sort((a,b)=>b.length-a.length).forEach(source => {
    if (result.includes(source)) result = result.split(source).join(dictionary[source]);
    else {
      const pattern = source.trim().split(/\s+/).map(part => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\s+");
      if (pattern && new RegExp(pattern).test(result)) result = result.replace(new RegExp(pattern, "g"), dictionary[source]);
    }
  });
  return result;
}
const mahOriginalText = new WeakMap();
const mahOriginalAttrs = new WeakMap();
let mahCurrentLanguage = "en";
const mahOriginalDocumentTitle = document.title;
function mahTranslateElement(el, lang) {
  if (!el || el.nodeType !== 1 || ["SCRIPT","STYLE"].includes(el.tagName)) return;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    if (!mahOriginalText.has(node)) mahOriginalText.set(node, node.nodeValue);
    node.nodeValue = mahTranslateText(mahOriginalText.get(node), lang);
  });
  ["placeholder","aria-label","title"].forEach(attr => {
    if (!el.hasAttribute(attr)) return;
    let saved = mahOriginalAttrs.get(el);
    if (!saved) { saved = {}; mahOriginalAttrs.set(el, saved); }
    if (!(attr in saved)) saved[attr] = el.getAttribute(attr);
    el.setAttribute(attr, mahTranslateText(saved[attr], lang));
  });
}
function mahApplyLanguage(lang) {
  const selected = ["en","fa","ps"].includes(lang) ? lang : "en";
  mahCurrentLanguage = selected;
  document.documentElement.lang = selected === "fa" ? "fa" : selected === "ps" ? "ps" : "en";
  document.documentElement.dir = selected === "en" ? "ltr" : "rtl";
  document.title = mahTranslateText(mahOriginalDocumentTitle, selected);
  document.body.dataset.language = selected;
  document.querySelectorAll("body *:not(script):not(style)").forEach(el => mahTranslateElement(el, selected));
  const selector = document.getElementById("mahLanguage");
  if (selector) selector.value = selected;
}
const mahLanguageObserver = new MutationObserver(records => {
  records.forEach(record => record.addedNodes.forEach(node => {
    if (node.nodeType === 1) mahTranslateElement(node, mahCurrentLanguage);
    else if (node.nodeType === 3) {
      if (!mahOriginalText.has(node)) mahOriginalText.set(node, node.nodeValue);
      node.nodeValue = mahTranslateText(mahOriginalText.get(node), mahCurrentLanguage);
    }
  }));
});
window.MAH = {
  t(text) { return mahTranslateText(text, mahCurrentLanguage); },
  setLanguage: mahApplyLanguage
};

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".desktop-nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(opened));
  });
  const header = document.querySelector(".header-inner");
  if (header && !document.getElementById("mahLanguage")) {
    const wrap = document.createElement("label");
    wrap.className = "mah-language-wrap";
    wrap.setAttribute("aria-label", "Choose language");
    const select = document.createElement("select");
    select.id = "mahLanguage";
    select.className = "mah-language";
    select.innerHTML = '<option value="en">EN</option><option value="fa">دری</option><option value="ps">پښتو</option>';
    select.addEventListener("change", () => {
      localStorage.setItem("mah-language", select.value);
      mahApplyLanguage(select.value);
    });
    wrap.append(select);
    header.append(wrap);
  }
  mahApplyLanguage(localStorage.getItem("mah-language") || "en");
  mahLanguageObserver.observe(document.body, {childList:true,subtree:true});
});
