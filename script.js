/**
 * AutoParts Hub - Main Script
 * Handles: Navbar Actions, Favorites, Theme, Language, Smart Search, and WhatsApp Buy
 */

// --- Initial Translation Data ---
const translations = {
    en: {
        nav_brand: "AutoParts Hub",
        search_placeholder: "Search for car parts...",
        search_btn: "Search",
        categories: "Categories",
        cat_all: "All",
        cat_engine: "Engine",
        cat_lighting: "Lighting",
        cat_brakes: "Brakes",
        login: "Login",
        register: "Register",
        hero_title: "Find Your Perfect Car Parts",
        hero_subtitle: "Quality spare parts for all car models at affordable prices.",
        hero_2_title: "Expert Maintenance Guides",
        hero_2_subtitle: "Learn how to take care of your vehicle with our expert tips.",
        hero_3_title: "Sell Your Car Parts",
        hero_3_subtitle: "Join thousands of sellers and reach buyers across the country.",
        shop_now: "Shop Now",
        featured_products: "Featured Products",
        more_link: "Show All Products",
        btn_upload_main: "Upload New Product",
        maintenance_title: "Maintenance & Guides",
        care_hub_title: "Car Care & Buying Hub",
        guides_title: "Expert Guides",
        guide_badge_new: "New",
        guide_1_title: "Choosing the Right Oil Filter",
        guide_1_text: "Don't risk your engine. Learn how to pick the perfect filter for your car model.",
        guide_2_title: "AGM vs Lead-Acid Batteries",
        guide_2_text: "Which one is better for modern cars? We compare performance and lifespan.",
        tips_title: "Maintenance Tips",
        tip_1_head: "Check Oil Regularly",
        tip_1_body: "Check engine oil every 5,000km to ensure smooth performance.",
        tip_2_head: "Tire Pressure",
        tip_2_body: "Maintain correct tire pressure to improve fuel efficiency by up to 3%.",
        tip_3_head: "Brake Inspection",
        tip_3_body: "Listen for squeaks. Replace brake pads early to avoid rotor damage.",
        comparison_title: "Product Comparison",
        comp_feature: "Feature",
        comp_original: "Original Parts",
        comp_generic: "Generic Parts",
        comp_quality: "Quality",
        comp_highest: "Highest",
        comp_variable: "Variable",
        comp_warranty: "Warranty",
        comp_1year: "1-2 Years",
        comp_limited: "Limited/None",
        comp_price: "Price",
        comp_premium: "Premium",
        comp_affordable: "Affordable",
        read_more: "Read Full Article",
        favorites_modal_title: "Your Favorites",
        upload_product_title: "Upload New Car Part",
        part_name: "Product Name",
        part_price: "Price ($)",
        part_contact: "Contact Number (WhatsApp)",
        part_image: "Select Image from Device",
        submit_upload: "Post Product",
        footer_about_title: "About Us",
        footer_about_text: "The most reliable car parts marketplace with instant updates and smart search.",
        footer_contact_title: "Contact Us",
        footer_address: "123 Auto St, Car City",
        footer_terms_title: "Terms",
        footer_terms_text: "Read our terms of service and privacy policy.",
        rights_reserved: "All Rights Reserved.",
        btn_buy: "Buy Now",
        cond_label: "Condition: ",
        date_label: "Published: ",
        no_favorites: "No favorites added yet.",
        no_results: "No products found.",
        auth_error: "Invalid email or password",
        register_success: "Registration successful! Please login.",
        email_exists: "Email already exists",
        pass_mismatch: "Passwords do not match!",
        dashboard: "Dashboard",
        logout: "Logout",
        my_listings: "My Listings",
        upload_new: "Upload New Product",
        active_listings: "Your Active Listings",
        no_listings: "No listings yet.",
        profile_settings: "Profile Settings",
        profile_desc: "Update your personal information and profile picture.",
        welcome_user: "Welcome, User!",
        full_name: "Full Name",
        phone: "Phone Number",
        bio: "Bio / About You",
        save_changes: "Save Changes",
        profile_updated: "Profile updated successfully!",
        update_failed: "Failed to update profile.",
        products_all: "All Products",
        all_products_title: "Browse All Car Parts",
        login_title: "Login to Your Account",
        email_label: "Email Address",
        password_label: "Password",
        login_btn: "Login",
        no_account: "Don't have an account?",
        register_link: "Register here",
        register_title: "Create New Account",
        name_label: "Full Name",
        confirm_password_label: "Confirm Password",
        register_btn: "Register",
        have_account: "Already have an account?",
        login_link: "Login here",
        footer_quick_links: "Quick Links",
        privacy_policy: "Privacy Policy",
        part_category: "Category",
        part_condition: "Condition",
        part_location: "Location (City)",
        cond_new: "New",
        cond_used: "Used",
        cond_imported: "Imported (Esterad)",
        please_login_upload: "Please login to upload a product!",
        date_label: "Date: "
    },
    ar: {
        nav_brand: "مركز قطع الغيار",
        search_placeholder: "ابحث عن قطع الغيار...",
        search_btn: "بحث",
        categories: "الأقسام",
        cat_all: "الكل",
        cat_engine: "المحرك",
        cat_lighting: "الإضاءة",
        cat_brakes: "الفرامل",
        login: "دخول",
        register: "تسجيل",
        hero_title: "اعثر على قطع الغيار المثالية",
        hero_subtitle: "قطع غيار عالية الجودة لجميع السيارات بأسعار مناسبة.",
        hero_2_title: "أدلة صيانة الخبراء",
        hero_2_subtitle: "تعلم كيفية العناية بسيارتك من خلال نصائح الخبراء لدينا.",
        hero_3_title: "بع قطع غيار سيارتك",
        hero_3_subtitle: "انضم إلى آلاف البائعين وتواصل مع المشترين في جميع أنحاء البلاد.",
        shop_now: "تسوق الآن",
        featured_products: "المنتجات المميزة",
        more_link: "عرض الكل",
        btn_upload_main: "رفع منتج جديد",
        maintenance_title: "الصيانة والدلائل",
        care_hub_title: "مركز العناية بالسيارة ودليل الشراء",
        guides_title: "أدلة الخبراء",
        guide_badge_new: "جديد",
        guide_1_title: "كيفية اختيار فلتر الزيت المناسب",
        guide_1_text: "لا تخاطر بمحركك. تعلم كيف تختار الفلتر المثالي لموديل سيارتك.",
        guide_2_title: "بطاريات AGM مقابل الرصاص",
        guide_2_text: "أيهما أفضل للسيارات الحديثة؟ نقارن بين الأداء والعمر الافتراضي.",
        tips_title: "نصائح الصيانة",
        tip_1_head: "افحص الزيت بانتظام",
        tip_1_body: "افحص زيت المحرك كل 5000 كم لضمان أداء سلس.",
        tip_2_head: "ضغط الإطارات",
        tip_2_body: "حافظ على ضغط الإطارات الصحيح لتحسين استهلاك الوقود بنسبة 3%.",
        tip_3_head: "فحص الفرامل",
        tip_3_body: "استمع للأصوات. استبدل وسادات الفرامل مبكراً لتجنب تلف القرص.",
        comparison_title: "مقارنة المنتجات",
        comp_feature: "الميزة",
        comp_original: "قطع أصلية",
        comp_generic: "قطع تجارية",
        comp_quality: "الجودة",
        comp_highest: "الأعلى",
        comp_variable: "متغيرة",
        comp_warranty: "الضمان",
        comp_1year: "1-2 سنة",
        comp_limited: "محدود/لا يوجد",
        comp_price: "السعر",
        comp_premium: "مرتفع",
        comp_affordable: "اقتصادي",
        read_more: "اقرأ المقال كاملاً",
        favorites_modal_title: "مفضلاتك",
        upload_product_title: "رفع قطعة غيار جديدة",
        part_name: "اسم القطعة",
        part_price: "السعر ($)",
        part_contact: "رقم التواصل (واتساب)",
        part_image: "اختر صورة من جهازك",
        submit_upload: "نشر المنتج",
        footer_about_title: "من نحن",
        footer_about_text: "سوق قطع الغيار الأكثر موثوقية مع تحديثات فورية وبحث ذكي.",
        footer_contact_title: "اتصل بنا",
        footer_address: "123 شارع السيارات، مدينة السيارات",
        footer_terms_title: "الشروط",
        footer_terms_text: "اقرأ شروط الخدمة وسياسة الخصوصية.",
        rights_reserved: "جميع الحقوق محفوظة.",
        btn_buy: "شراء الآن",
        cond_label: "الحالة: ",
        date_label: "نشر في: ",
        no_favorites: "لا توجد مفضلات بعد.",
        no_results: "لم يتم العثور على منتجات.",
        auth_error: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
        register_success: "تم التسجيل بنجاح! يرجى تسجيل الدخول.",
        email_exists: "هذا البريد الإلكتروني مسجل بالفعل",
        pass_mismatch: "كلمات المرور غير متطابقة!",
        dashboard: "لوحة التحكم",
        logout: "خروج",
        my_listings: "منتجاتي",
        upload_new: "رفع منتج جديد",
        active_listings: "منتجاتك المعروضة",
        no_listings: "لم تقم برفع أي منتجات بعد.",
        profile_settings: "إعدادات الملف الشخصي",
        profile_desc: "قم بتحديث معلوماتك الشخصية وصورة ملفك الشخصي.",
        welcome_user: "مرحباً، مستخدم!",
        full_name: "الاسم الكامل",
        phone: "رقم الهاتف",
        bio: "نبذة عنك",
        save_changes: "حفظ التغييرات",
        profile_updated: "تم تحديث الملف الشخصي بنجاح!",
        update_failed: "فشل تحديث الملف الشخصي.",
        products_all: "كل المنتجات",
        all_products_title: "تصفح جميع قطع الغيار",
        login_title: "تسجيل الدخول إلى حسابك",
        email_label: "البريد الإلكتروني",
        password_label: "كلمة المرور",
        login_btn: "دخول",
        no_account: "ليس لديك حساب؟",
        register_link: "سجل هنا",
        register_title: "إنشاء حساب جديد",
        name_label: "الاسم الكامل",
        confirm_password_label: "تأكيد كلمة المرور",
        register_btn: "تسجيل",
        have_account: "لديك حساب بالفعل؟",
        login_link: "سجل دخول هنا",
        footer_quick_links: "روابط سريعة",
        privacy_policy: "سياسة الخصوصية",
        part_category: "القسم",
        part_condition: "الحالة",
        part_location: "الموقع (المدينة)",
        cond_new: "جديد",
        cond_used: "مستعمل",
        cond_imported: "استيراد",
        part_name_en: "اسم المنتج (إنجليزي)",
        part_name_ar: "اسم المنتج (عربي)",
        please_login_upload: "يرجى تسجيل الدخول لرفع منتج!",
        date_label: "التاريخ: "
    }
};

// --- Product Data ---
const defaultProducts = [
    {
        id: 1,
        name_en: "V8 Engine Block",
        name_ar: "كتلة محرك V8",
        price: 1500,
        contact: "201234567890",
        category: "engine",
        condition: "New",
        location: "Cairo",
        seller_name: "Admin",
        date: new Date().toISOString().split('T')[0],
        image: "https://images.unsplash.com/photo-1597762133085-522658922857?auto=format&fit=crop&q=80&w=400",
        isNew: false
    },
    {
        id: 2,
        name_en: "Brake Pads Set",
        name_ar: "طقم تيل فرامل",
        price: 85,
        contact: "201234567890",
        category: "brakes",
        condition: "New",
        location: "Alexandria",
        seller_name: "AutoShop",
        date: new Date().toISOString().split('T')[0],
        image: "https://images.unsplash.com/photo-1517672651691-24622a91b550?auto=format&fit=crop&q=80&w=400",
        isNew: false
    }
];

let products = []; // Will be fetched from MySQL Backend

// --- Backend API Base URL ---
const API_URL = 'http://127.0.0.1:3000/api';

// --- State ---
let currentLang = localStorage.getItem('lang') || 'en';
let currentTheme = localStorage.getItem('theme') || 'light';
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let favorites = currentUser ? (JSON.parse(localStorage.getItem(`favorites_${currentUser.id}`)) || []) : [];
let displayCount = 9;

// --- DOM Elements ---
const el = {
    langToggle: document.getElementById('langToggle'),
    themeToggle: document.getElementById('themeToggle'),
    langText: document.getElementById('langText'),
    themeIcon: document.getElementById('themeIcon'),
    productsGrid: document.getElementById('productsGrid'),
    searchInput: document.getElementById('searchInput'),
    mobileSearchInput: document.getElementById('mobileSearchInput'),
    searchSuggestions: document.getElementById('searchSuggestions'),
    mobileSearchSuggestions: document.getElementById('mobileSearchSuggestions'),
    favoritesCount: document.getElementById('favoritesCount'),
    favoritesModal: document.getElementById('favoritesModal'),
    favoritesList: document.getElementById('favoritesList'),
    articleModal: document.getElementById('articleModal'),
    articleContent: document.getElementById('articleContent'),
    openFavorites: document.getElementById('openFavoritesModal'),
    closeFavorites: document.getElementById('closeFavorites'),
    closeArticle: document.getElementById('closeArticle'),
    uploadModal: document.getElementById('uploadModal'),
    imagePreview: document.getElementById('imagePreview'),
    openUpload: document.querySelectorAll('#openUploadBtn'), // Using querySelectorAll for all buttons
    closeUpload: document.getElementById('closeUpload'),
    uploadForm: document.getElementById('uploadForm'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNav: document.getElementById('mobileNav'),
    showAllBtn: document.getElementById('showAllBtn'),
    userListings: document.getElementById('userListings'),
    authButtons: document.querySelectorAll('.auth-buttons'),
    welcomeUser: document.getElementById('welcomeUser'),
    userAvatar: document.getElementById('userAvatar'),
    profileImgInput: document.getElementById('profileImgInput'),
    profileForm: document.getElementById('profileForm'),
    showProfileBtn: document.getElementById('showProfileBtn'),
    showListingsBtn: document.getElementById('showListingsBtn'),
    profileSection: document.getElementById('profileSection'),
    listingsSection: document.getElementById('listingsSection'),
    userEmailSub: document.getElementById('userEmailSub')
};

// --- Toast Notifications ---
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️'
    };

    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('active'), 10);

    // Remove toast after 4 seconds
    setTimeout(() => {
        toast.classList.remove('active');
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

// --- Initialization ---
async function init() {
    fixDashboardDOM(); // Inject missing Favorites Modal to Dashboard
    fixGlobalDOM();    // Inject Loading Spinner and Mobile Auth container
    updateTheme();
    updateLanguage();
    updateAuthUI();
    setupEventListeners();
    initHeroCarousel(); // Initialize the carousel
    initChatbot();      // Initialize the chatbot
    
    // Fetch products last as it's async and might be slow
    await fetchProducts(); 
    updateFavoritesUI();
}

// --- Chatbot Logic ---
function initChatbot() {
    let lastTopic = null; // To keep track of the conversation context

    const chatbotData = {
        greetings: ["اهلا", "مرحبا", "سلام", "hi", "hello", "hey", "صباح الخير", "مساء الخير"],
        thanks: ["شكرا", "تسلم", "thanks", "thank you", "شكراً", "متشكر"],
        security: ["امان", "سيكيورتي", "security", "حماية", "secure", "محمي"],
        followups: ["اعدها", "عدها", "قول تاني", "مش فاهم", "عيد", "repeat", "how", "كيف", "اعمل ايه", "explain more", "وضح اكتر"],
        questions: [
            {
                id: "owner_contact",
                keywords: ["صاحب الموقع", "تواصل مع الادارة", "تواصل مع المدير", "الدعم الفني", "اتكلم مع حد", "رقم الموقع", "support", "admin", "owner", "contact us", "مشكلة في الحساب"],
                answer: "يمكنك التواصل مع إدارة الموقع مباشرة عبر البريد الإلكتروني support@autoparts.com أو الاتصال بنا على +123 456 7890.",
                detail: "ستجد أيضاً كافة وسائل التواصل الاجتماعي ومقرنا في أسفل الصفحة (الفوتر). نحن متاحون للرد على استفساراتكم على مدار الساعة بخصوص أي مشكلة تقنية أو شكوى."
            },
            {
                id: "search_help",
                keywords: ["ازاي ادور", "ابحث", "سيرش", "search", "find", "ازاي الاقي", "قطع غيار لسيارتي", "مش لاقي"],
                answer: "استخدم شريط البحث في الأعلى واكتب اسم القطعة. يمكنك أيضاً تصفية النتائج حسب القسم (محرك، إضاءة، فرامل).",
                detail: "نظام البحث لدينا ذكي ويقترح عليك الكلمات بمجرد البدء في الكتابة. جرب كتابة اسم القطعة باللغة العربية أو الإنجليزية. إذا لم تجد ما تبحث عنه، جرب تغيير الكلمات المفتاحية."
            },
            {
                id: "categories",
                keywords: ["اقسام", "تصنيفات", "categories", "انواع", "اي اللي عندكم", "ببيع ايه"],
                answer: "نوفر قطع غيار في أقسام متعددة تشمل: المحركات، الإضاءة، والفرامل، وقريباً سنضيف المزيد من الأقسام المتخصصة.",
                detail: "يمكنك الضغط على 'كل المنتجات' في القائمة العلوية لتصفح جميع القطع المتاحة حالياً. نحن نقوم بتحديث الأقسام باستمرار لتشمل كل ما يخص السيارات."
            },
            {
                id: "security_policy",
                keywords: ["امان", "بياناتي", "privacy", "امن", "تشفير", "secure", "safe", "مخترق", "سرقة"],
                answer: "نحن نولي أهمية قصوى للأمان. جميع بياناتك مشفرة، وكلمات المرور لا تُخزن بشكل نصي، واتصالك بالموقع محمي بالكامل.",
                detail: "نستخدم بروتوكولات حماية متطورة (Helmet & Bcrypt) لضمان عدم وصول أي شخص لبياناتك الشخصية. يمكنك استخدام الموقع وأنت مطمئن تماماً."
            },
            {
                id: "terms",
                keywords: ["شروط", "قواعد", "terms", "policy", "نظام الموقع", "القوانين", "ممنوع", "مسموح"],
                answer: "يجب الالتزام بالصدق في وصف المنتجات وعدم رفع صور غير لائقة أو أسعار وهمية لضمان استمرار حسابك.",
                detail: "يُمنع منعاً باتاً تكرار الإعلانات أو وضع أسعار سالبة أو تضليل المشترين. الإدارة تقوم بمراجعة دورية للمنتجات وحذف المخالف منها."
            },
            {
                id: "upload",
                keywords: ["ازاي ارفع", "ارفع منتج", "نشر", "upload", "post", "ازاي ابيع", "اضيف قطعة", "بيع", "عرض للبيع"],
                answer: "لرفع منتج، سجل دخولك أولاً، ثم اضغط على زر 'رفع منتج جديد' في الصفحة الرئيسية أو لوحة التحكم، واملاً بيانات القطعة وصورتها.",
                detail: "تأكد من اختيار صورة واضحة وكتابة سعر مناسب ورقم واتساب صحيح لسهولة التواصل. سيظهر منتجك في الصفحة الرئيسية فوراً بعد الرفع."
            },
            {
                id: "favorites",
                keywords: ["المفضلات", "favorite", "favorites", "مفضلة", "قلب", "heart", "حفظ", "سيف"],
                answer: "يمكنك إضافة أي منتج للمفضلات بالضغط على أيقونة القلب ❤️، وستجد كل مفضلاتك محفوظة في حسابك الشخصي للرجوع إليها لاحقاً.",
                detail: "أيقونة القلب موجودة بجانب السعر في كل منتج. المفضلات مرتبطة بحسابك، لذا يمكنك رؤيتها من أي جهاز بمجرد تسجيل الدخول."
            },
            {
                id: "profile",
                keywords: ["تغيير الصورة", "الصورة الشخصية", "profile picture", "avatar", "صورتي", "تغيير البيانات", "اسمي", "بياناتي"],
                answer: "يمكنك تغيير صورتك وبياناتك من خلال 'لوحة التحكم' (Dashboard) ثم 'إعدادات الملف الشخصي'.",
                detail: "اضغط على أيقونة الكاميرا فوق صورتك لرفع صورة جديدة، أو قم بتعديل اسمك وهاتفك في الحقول المخصصة ثم اضغط 'حفظ التغييرات'."
            },
            {
                id: "whatsapp",
                keywords: ["واتس", "واتساب", "رقم البائع", "whatsapp", "تواصل", "شراء"],
                answer: "عند الضغط على 'شراء الآن'، سيتم فتح محادثة واتساب مباشرة مع البائع مع رسالة مجهزة باسم القطعة.",
                detail: "هذه الميزة تسهل عليك التفاوض المباشر مع صاحب المنتج دون وسيط. تأكد من وجود تطبيق واتساب مثبت على جهازك."
            },
            {
                id: "dark_mode",
                keywords: ["وضع ليلي", "dark mode", "اسود", "شكل الموقع", "تغيير اللون", "ليل"],
                answer: "يمكنك التبديل بين الوضع الليلي والنهاري بالضغط على أيقونة القمر 🌙 أو الشمس ☀️ في القائمة العلوية.",
                detail: "الوضع الليلي مريح للعين في الإضاءة المنخفضة، بينما الوضع النهاري هو الوضع الافتراضي. الموقع يحفظ اختيارك تلقائياً."
            },
            {
                id: "language",
                keywords: ["لغة", "عربي", "انجليزي", "language", "arabic", "english", "ترجمة"],
                answer: "الموقع يدعم اللغتين العربية والإنجليزية بشكل كامل. يمكنك التبديل بينهما بالضغط على زر AR/EN في الأعلى.",
                detail: "عند تغيير اللغة، سيتم تحويل اتجاه الموقع (RTL/LTR) وترجمة كافة النصوص تلقائياً لسهولة التصفح."
            },
            {
                id: "login_issue",
                keywords: ["مش عارف ادخل", "تسجيل الدخول", "login problem", "نسيت الباسورد", "كلمة المرور", "الايميل"],
                answer: "تأكد من كتابة البريد الإلكتروني وكلمة المرور بشكل صحيح. إذا نسيت بياناتك، يمكنك التواصل مع الدعم الفني.",
                detail: "كلمة المرور حساسة لحالة الأحرف (Capital/Small). إذا كنت تواجه مشكلة مستمرة، جرب إنشاء حساب جديد أو تواصل معنا."
            },
            {
                id: "delete_product",
                keywords: ["حذف منتج", "امسح اعلان", "delete product", "شيل القطعة", "بعتها خلاص"],
                answer: "يمكنك حذف إعلاناتك من خلال لوحة التحكم (Dashboard) في قسم 'منتجاتي'. ستجد زر 'حذف الإعلان' بجانب كل منتج.",
                detail: "بمجرد حذف الإعلان، سيختفي تماماً من الموقع ومن مفضلات المستخدمين الآخرين. لا يمكن التراجع عن هذه الخطوة."
            },
            {
                id: "sold_status",
                keywords: ["اتباع", "خلصت", "sold", "مباع", "شيل من الرئيسية"],
                answer: "يمكنك تحديد المنتج كـ 'مباع' من لوحة التحكم، وسيختفي من الصفحة الرئيسية مع بقائه في قائمتك للذكرى.",
                detail: "هذه الميزة مفيدة لكي لا يتصل بك أشخاص آخرون بخصوص قطعة قمت ببيعها بالفعل."
            },
            {
                id: "maintenance_tip",
                keywords: ["نصيحة", "صيانة", "maintenance", "تغيير زيت", "كاوتش", "فرامل", "advice"],
                answer: "نحن نوفر قسماً خاصاً لنصائح الصيانة (Maintenance Tips) في الصفحة الرئيسية، يشمل نصائح عن الزيت، الإطارات، والفرامل.",
                detail: "يمكنك قراءة مقالات مفصلة مثل 'كيفية اختيار فلتر الزيت' أو 'الفرق بين البطاريات' بالضغط على 'اقرأ المقال كاملاً' في قسم نصائح الخبراء."
            },
            {
                id: "payment",
                keywords: ["دفع", "فلوس", "كاش", "فيزا", "payment", "cash", "باي بال"],
                answer: "الدفع يتم بالاتفاق المباشر بينك وبين البائع (غالباً كاش عند الاستلام). الموقع لا يتدخل في عملية الدفع حالياً.",
                detail: "نحن مجرد وسيط يربط البائع بالمشتري. ننصح دائماً بمعاينة القطعة جيداً قبل دفع ثمنها لضمان حقك."
            }
        ],
        fallbacks: [
            "أنا هنا لمساعدتك بخصوص موقع AutoParts Hub. يمكنك سؤالي عن كيفية رفع منتج، من هو المصمم، أو كيفية الشراء.",
            "عذراً، أنا متخصص في معلومات الموقع فقط. هل تريد معرفة كيفية التواصل مع البائعين أو إضافة منتج للمفضلات؟",
            "سؤالك غير واضح بالنسبة لي، ولكن يمكنني إخبارك بكيفية استخدام الموقع أو تأمين حسابك."
        ]
    };

    const chatWindow = document.getElementById('chatbotWindow');
    const chatInput = document.getElementById('chatInput');
    const chatBody = document.getElementById('chatBody');
    const sendBtn = document.getElementById('chatSend');
    const toggleBtn = document.getElementById('chatbotToggle');

    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const isVisible = chatWindow.style.display === 'flex';
        chatWindow.style.display = isVisible ? 'none' : 'flex';
        if (!isVisible) chatInput.focus();
    });

    function addMessage(text, type) {
        const msg = document.createElement('div');
        msg.className = `chat-msg ${type}`;
        msg.textContent = text;
        chatBody.appendChild(msg);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function showTypingIndicator() {
        const typing = document.createElement('div');
        typing.className = 'chat-msg bot typing';
        typing.id = 'typingIndicator';
        typing.textContent = '... جاري الكتابة';
        chatBody.appendChild(typing);
        chatBody.scrollTop = chatBody.scrollHeight;
        return typing;
    }

    function handleChat() {
        try {
            const text = chatInput.value.trim().toLowerCase();
            if (!text) return;

            addMessage(text, 'user');
            chatInput.value = '';

            const indicator = showTypingIndicator();

            setTimeout(() => {
                try {
                    indicator.remove();
                    let response = "";
                    
                    // 1. Check for follow-up logic
                    const isFollowUp = chatbotData.followups.some(f => text.includes(f));
                    
                    if (isFollowUp && lastTopic) {
                        const topic = chatbotData.questions.find(q => q.id === lastTopic);
                        if (topic) {
                            response = `بالتأكيد! إليك توضيح أكثر: ${topic.detail}`;
                        }
                    }

                    // 2. Regular logic if no follow-up response found
                    if (!response) {
                        if (chatbotData.greetings.some(g => text.includes(g))) {
                            response = "أهلاً بك في AutoParts Hub! مساعدك الذكي في خدمتك. كيف يمكنني مساعدتك اليوم؟";
                        } else if (chatbotData.thanks.some(t => text.includes(t))) {
                            response = "على الرحب والسعة! أنا دائماً هنا لخدمتك. هل لديك أي استفسار آخر؟";
                        } else if (chatbotData.security.some(s => text.includes(s))) {
                            response = "موقعنا مؤمن بالكامل باستخدام تقنيات حديثة لحماية بياناتك، ونحن نحرص على تشفير كلمات المرور وتأمين الاتصال.";
                        } else {
                            for (const item of chatbotData.questions) {
                                if (item.keywords.some(k => text.includes(k))) {
                                    response = item.answer;
                                    lastTopic = item.id; // Save context
                                    break;
                                }
                            }
                        }
                    }

                    // 3. Fallback if still no response
                    if (!response) {
                        const randomIdx = Math.floor(Math.random() * chatbotData.fallbacks.length);
                        response = chatbotData.fallbacks[randomIdx];
                    }

                    addMessage(response, 'bot');
                } catch (err) {
                    console.error('Chatbot logic error:', err);
                    if (indicator) indicator.remove();
                    addMessage("عذراً، حدث خطأ بسيط. كيف يمكنني مساعدتك؟", 'bot');
                }
            }, 800);
        } catch (err) {
            console.error('Chat handle error:', err);
            addMessage("عذراً، واجهت مشكلة في معالجة طلبك.", 'bot');
        }
    }

    sendBtn.addEventListener('click', handleChat);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChat();
    });
}

// --- Hero Carousel Logic ---
let currentSlide = 0;
let carouselInterval;

function initHeroCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');

    if (!slides.length) return;

    // Set initial state
    showSlide(0);

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        currentSlide = (index + slides.length) % slides.length;
        if (slides[currentSlide]) slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    if (nextBtn) nextBtn.addEventListener('click', () => {
        nextSlide();
        resetCarouselInterval();
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
        prevSlide();
        resetCarouselInterval();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetCarouselInterval();
        });
    });

    function startCarousel() {
        carouselInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    function resetCarouselInterval() {
        clearInterval(carouselInterval);
        startCarousel();
    }

    startCarousel();
}

// --- DOM Fixer ---
function fixGlobalDOM() {
    // 1. Inject Loading Spinner
    if (!document.getElementById('loaderOverlay')) {
        const loaderHTML = `
            <div id="loaderOverlay" class="loader-overlay">
                <div class="loader"></div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', loaderHTML);
    }

    // 2. Inject Mobile Auth Container in Navbar
    const navActions = document.querySelector('.nav-actions');
    if (navActions && !document.getElementById('mobileAuth')) {
        const mobileAuthDiv = document.createElement('div');
        mobileAuthDiv.id = 'mobileAuth';
        mobileAuthDiv.className = 'mobile-auth mobile-only';
        // Insert before tools
        const headerTools = document.querySelector('.header-tools');
        if (headerTools) {
            navActions.insertBefore(mobileAuthDiv, headerTools);
        } else {
            navActions.appendChild(mobileAuthDiv);
        }
    }

    // 3. Inject Chatbot UI
    if (!document.getElementById('chatbotContainer')) {
        const chatbotHTML = `
            <div id="chatbotContainer" class="chatbot-container">
                <div id="chatbotWindow" class="chatbot-window">
                    <div class="chatbot-header">
                        <span>🤖 AutoParts Assistant</span>
                        <button id="closeChat" onclick="document.getElementById('chatbotWindow').style.display='none'">×</button>
                    </div>
                    <div id="chatBody" class="chatbot-body">
                        <div class="chat-msg bot">مرحباً! أنا مساعدك الذكي، كيف يمكنني مساعدتك اليوم؟</div>
                    </div>
                    <div class="chatbot-input">
                        <input type="text" id="chatInput" placeholder="اكتب سؤالك هنا...">
                        <button id="chatSend">➤</button>
                    </div>
                </div>
                <button id="chatbotToggle" class="chatbot-toggle">💬</button>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }

    // 4. Inject CSS for Loader, Mobile Auth, and Chatbot
    if (!document.getElementById('injectedStyles')) {
        const styles = `
            .loader-overlay {
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0,0,0,0.7); display: none; justify-content: center;
                align-items: center; z-index: 9999; backdrop-filter: blur(3px);
            }
            .loader {
                width: 50px; height: 50px; border: 5px solid #f3f3f3;
                border-top: 5px solid var(--primary-color); border-radius: 50%;
                animation: spin 1s cubic-bezier(0.68, -0.55, 0.27, 1.55) infinite;
            }
            @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            
            .mobile-auth { display: flex; gap: 8px; align-items: center; }
            .mobile-auth-btn {
                width: 38px; height: 36px; border-radius: 10px;
                display: flex; align-items: center; justify-content: center;
                background: var(--nav-bg); color: var(--primary-color);
                border: 1px solid var(--border-color); text-decoration: none;
                font-size: 1.1rem; box-shadow: var(--shadow);
                transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            .mobile-auth-btn:active { transform: scale(0.9); }

            /* Chatbot Styles */
            .chatbot-container { position: fixed; bottom: 20px; right: 20px; z-index: 9999; font-family: 'Cairo', sans-serif; }
            .chatbot-toggle {
                width: 60px; height: 60px; border-radius: 50%; background: var(--primary-color);
                color: white; border: none; font-size: 1.8rem; cursor: pointer;
                box-shadow: 0 4px 15px rgba(0,0,0,0.3); transition: 0.3s;
            }
            .chatbot-toggle:hover { transform: scale(1.1); }
            .chatbot-window {
                position: absolute; bottom: 80px; right: 0; width: 320px; height: 450px;
                background: var(--card-bg); border-radius: 15px; box-shadow: 0 5px 25px rgba(0,0,0,0.2);
                display: none; flex-direction: column; overflow: hidden; border: 1px solid var(--border-color);
            }
            .chatbot-header {
                padding: 15px; background: var(--primary-color); color: white;
                display: flex; justify-content: space-between; align-items: center; font-weight: 600;
            }
            .chatbot-header button { background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; }
            .chatbot-body { flex: 1; padding: 15px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; background: var(--bg-color); }
            .chat-msg { padding: 10px 15px; border-radius: 15px; max-width: 85%; font-size: 0.9rem; line-height: 1.4; }
            .chat-msg.bot { background: var(--nav-bg); color: var(--text-color); align-self: flex-start; border-bottom-left-radius: 2px; }
            .chat-msg.user { background: var(--primary-color); color: white; align-self: flex-end; border-bottom-right-radius: 2px; }
            .chatbot-input { padding: 10px; border-top: 1px solid var(--border-color); display: flex; gap: 5px; background: var(--card-bg); }
            .chatbot-input input {
                flex: 1; padding: 10px; border: 1px solid var(--border-color); border-radius: 20px;
                outline: none; background: var(--nav-bg); color: var(--text-color);
            }
            .chatbot-input button {
                width: 40px; height: 40px; border-radius: 50%; background: var(--primary-color);
                color: white; border: none; cursor: pointer; transition: 0.3s;
            }
            
            @media (max-width: 768px) {
                .auth-buttons { display: none !important; }
                .mobile-auth.mobile-only { display: flex !important; }
                .navbar-grid { padding: 5px 0; }
                .nav-brand a { font-size: 1.2rem; }
                .header-tools { gap: 8px; }
                .badge-container { width: 38px; height: 38px; padding: 0; }
                .badge { width: 18px; height: 18px; font-size: 0.7rem; }
                .chatbot-window { width: calc(100vw - 40px); bottom: 70px; right: 0; }
            }
            @media (min-width: 769px) {
                .mobile-auth.mobile-only { display: none !important; }
            }

            /* Smooth Transitions */
            .product-card, .btn, .modal-content, .dashboard-sidebar, .chatbot-window {
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            
            /* ... (Rest of dashboard styles) */

            /* Dashboard Mobile Optimization */
            @media (max-width: 768px) {
                .dashboard-container {
                    display: block;
                    padding: 0;
                }
                .dashboard-sidebar {
                    position: fixed;
                    top: 0;
                    left: -100%;
                    width: 85%;
                    max-width: 300px;
                    height: 100%;
                    z-index: 3001;
                    border-radius: 0 20px 20px 0;
                    box-shadow: 10px 0 30px rgba(0,0,0,0.2);
                    background: var(--nav-bg);
                }
                [dir="rtl"] .dashboard-sidebar { left: auto; right: -100%; border-radius: 20px 0 0 20px; }
                
                .dashboard-sidebar.active { left: 0; }
                [dir="rtl"] .dashboard-sidebar.active { right: 0; }

                .sidebar-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.6);
                    backdrop-filter: blur(4px);
                    display: none;
                    z-index: 3000;
                    opacity: 0;
                    transition: opacity 0.3s;
                }
                .sidebar-overlay.active { display: block; opacity: 1; }

                .dashboard-content {
                    padding: 20px 15px;
                    margin-top: 20px;
                }
                
                .sidebar-toggle-btn {
                    position: fixed;
                    bottom: 25px;
                    right: 20px;
                    top: auto !important;
                    left: auto !important;
                    z-index: 2500;
                    width: 60px;
                    height: 60px;
                    box-shadow: 0 8px 25px rgba(0,0,0,0.3);
                }
                [dir="rtl"] .sidebar-toggle-btn { right: auto; left: 20px; }

                /* New Mobile Profile Trigger Styles */
                .mobile-profile-trigger {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin-bottom: 30px;
                    padding: 20px;
                    background: var(--card-bg);
                    border-radius: 15px;
                    box-shadow: var(--shadow);
                    cursor: pointer;
                    transition: transform 0.2s;
                }
                .mobile-profile-trigger:active { transform: scale(0.98); }
                
                .trigger-avatar-container {
                    position: relative;
                    width: 100px;
                    height: 100px;
                    margin-bottom: 10px;
                    border-radius: 50%;
                    overflow: hidden;
                    border: 3px solid var(--primary-color);
                }
                #triggerAvatar {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .trigger-overlay {
                    position: absolute;
                    top: 0; left: 0; width: 100%; height: 100%;
                    background: rgba(0,0,0,0.4);
                    color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.7rem;
                    text-align: center;
                    opacity: 0;
                    transition: 0.3s;
                }
                .mobile-profile-trigger:hover .trigger-overlay { opacity: 1; }
                #triggerWelcome { font-size: 1.2rem; margin: 0; }
            }

            /* Profile Page Styles */
            .section-card {
                background: var(--card-bg);
                padding: 30px;
                border-radius: 15px;
                box-shadow: var(--shadow);
            }
            .section-desc {
                margin-bottom: 25px;
                opacity: 0.8;
                font-size: 0.95rem;
            }
            .profile-edit-grid {
                display: flex;
                flex-direction: column;
                gap: 20px;
            }
            .input-with-icon {
                position: relative;
                display: flex;
                align-items: center;
            }
            .input-icon {
                position: absolute;
                left: 12px;
                font-size: 1.1rem;
                pointer-events: none;
            }
            [dir="rtl"] .input-icon { left: auto; right: 12px; }
            .input-with-icon input, .input-with-icon textarea {
                width: 100%;
                padding: 12px 12px 12px 40px;
                border: 1px solid var(--border-color);
                border-radius: 10px;
                background: var(--nav-bg);
                color: var(--text-color);
                font-size: 1rem;
                transition: 0.3s;
            }
            [dir="rtl"] .input-with-icon input { padding: 12px 40px 12px 12px; }
            .input-with-icon input:focus {
                border-color: var(--primary-color);
                box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
                outline: none;
            }
            .input-with-icon.disabled input {
                opacity: 0.6;
                cursor: not-allowed;
                background: rgba(0,0,0,0.05);
            }
            .form-actions {
                margin-top: 10px;
                display: flex;
                justify-content: flex-end;
            }
            .profile-img-container {
                position: relative;
                width: 110px;
                height: 110px;
                margin-bottom: 15px;
            }
            #userAvatar {
                width: 100%;
                height: 100%;
                border-radius: 50%;
                object-fit: cover;
                border: 3px solid var(--primary-color);
                padding: 3px;
                background: white;
            }
            .edit-avatar-btn {
                position: absolute;
                bottom: 5px;
                right: 5px;
                background: var(--primary-color);
                color: white;
                width: 32px;
                height: 32px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                border: 2px solid white;
                box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                font-size: 0.9rem;
                transition: 0.3s;
            }
            .edit-avatar-btn:hover { transform: scale(1.1); }
            .user-profile-header {
                display: flex;
                flex-direction: column;
                align-items: center;
                padding: 20px 10px;
                border-bottom: 1px solid var(--border-color);
                margin-bottom: 20px;
            }
            #profileBio {
                width: 100%;
                min-height: 100px;
                padding: 12px;
                border: 1px solid var(--border-color);
                border-radius: 10px;
                background: var(--nav-bg);
                color: var(--text-color);
                resize: vertical;
            }
        `;
        const styleSheet = document.createElement("style");
        styleSheet.id = 'injectedStyles';
        styleSheet.innerText = styles;
        document.head.appendChild(styleSheet);
    }
}

// --- Dashboard Fixer ---
function fixDashboardDOM() {
    // If we are on dashboard.html and the favoritesModal is missing, inject it
    if (window.location.pathname.includes('dashboard.html')) {
        // 1. Favorites Modal (Existing)
        if (!document.getElementById('favoritesModal')) {
            const modalHTML = `
                <div id="favoritesModal" class="modal">
                    <div class="modal-content">
                        <span class="close-modal" id="closeFavorites">&times;</span>
                        <h2 data-i18n="favorites_modal_title">${translations[currentLang].favorites_modal_title || 'Your Favorites'}</h2>
                        <div id="favoritesList" class="favorites-list">
                            <!-- Favorited items will appear here -->
                        </div>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', modalHTML);
            
            el.favoritesModal = document.getElementById('favoritesModal');
            el.closeFavorites = document.getElementById('closeFavorites');
            el.favoritesList = document.getElementById('favoritesList');
            
            if (el.closeFavorites) {
                el.closeFavorites.addEventListener('click', () => el.favoritesModal.style.display = 'none');
            }
        }

        // 2. Sidebar Toggle and Overlay for Mobile
        const sidebar = document.querySelector('.dashboard-sidebar');
        if (sidebar && !document.querySelector('.sidebar-toggle-btn')) {
            // Add toggle button
            const toggleBtn = document.createElement('button');
            toggleBtn.className = 'sidebar-toggle-btn mobile-only';
            
            // Use User Avatar if available, otherwise use a nice icon
            const userIcon = currentUser && currentUser.profile_image 
                ? `<img src="${currentUser.profile_image}" style="width:100%; height:100%; border-radius:50%; object-fit:cover;">`
                : `<span style="font-size: 1.2rem;">👤</span>`;
            
            toggleBtn.innerHTML = `
                ${userIcon}
                <span class="toggle-badge"></span>
            `;
            toggleBtn.title = currentLang === 'ar' ? "الملف الشخصي" : "Profile Settings";
            document.body.appendChild(toggleBtn);

            // Add overlay
            const overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay';
            document.body.appendChild(overlay);

            const toggleMenu = () => {
                sidebar.classList.toggle('active');
                overlay.classList.toggle('active');
            };

            toggleBtn.addEventListener('click', toggleMenu);
            overlay.addEventListener('click', toggleMenu);

            // 3. Mobile Profile Header Trigger Logic
            const profileTrigger = document.getElementById('mobileProfileTrigger');
            if (profileTrigger) {
                profileTrigger.addEventListener('click', toggleMenu);
            }

            // Close sidebar when clicking any link inside it
            sidebar.querySelectorAll('a, button').forEach(item => {
                item.addEventListener('click', () => {
                    if (sidebar.classList.contains('active')) toggleMenu();
                });
            });
        }
    }
}

// --- Auth UI ---
function updateAuthUI() {
    const authContainers = document.querySelectorAll('.auth-buttons');
    const mobileAuth = document.getElementById('mobileAuth');
    const mobileNav = document.getElementById('mobileNav');

    if (currentUser) {
        // Logged In State
        authContainers.forEach(container => {
            container.innerHTML = `
                <a href="dashboard.html" class="btn btn-outline" data-i18n="dashboard">${translations[currentLang].dashboard || 'Dashboard'}</a>
                <button class="btn btn-primary" onclick="handleLogout()" data-i18n="logout">${currentLang === 'en' ? 'Logout' : 'خروج'}</button>
            `;
        });

        // Mobile Auth Icons
        if (mobileAuth) {
            mobileAuth.innerHTML = `
                <a href="dashboard.html" class="mobile-auth-btn" title="Dashboard">👤</a>
                <a href="javascript:void(0)" onclick="handleLogout()" class="mobile-auth-btn" title="Logout">🚪</a>
            `;
        }

        if (mobileNav) {
            mobileNav.innerHTML = `
                <a href="index.html" data-i18n="nav_brand">${translations[currentLang].nav_brand}</a>
                <a href="product.html" data-i18n="products_all">${translations[currentLang].products_all}</a>
                <a href="dashboard.html" data-i18n="dashboard">${translations[currentLang].dashboard}</a>
                <a href="javascript:void(0)" onclick="handleLogout()" data-i18n="logout">${currentLang === 'en' ? 'Logout' : 'خروج'}</a>
            `;
        }

        if (el.welcomeUser) {
            el.welcomeUser.textContent = currentLang === 'en' 
                ? `Welcome, ${currentUser.full_name}!` 
                : `مرحباً، ${currentUser.full_name}!`;
        }
        
        if (el.userAvatar && currentUser.profile_image) {
            el.userAvatar.src = currentUser.profile_image;
        }

        // Update Mobile Profile Trigger elements if they exist
        const triggerAvatar = document.getElementById('triggerAvatar');
        const triggerWelcome = document.getElementById('triggerWelcome');
        if (triggerAvatar && currentUser.profile_image) triggerAvatar.src = currentUser.profile_image;
        if (triggerWelcome) triggerWelcome.textContent = currentLang === 'ar' ? `مرحباً، ${currentUser.full_name}!` : `Welcome, ${currentUser.full_name}!`;
        
        if (el.userEmailSub) {
            el.userEmailSub.textContent = currentUser.email;
        }

        // Populate Profile Form in Dashboard
        const profileName = document.getElementById('profileName');
        const profileEmail = document.getElementById('profileEmail');
        const profilePhone = document.getElementById('profilePhone');
        const profileBio = document.getElementById('profileBio');
        
        if (profileName) profileName.value = currentUser.full_name || '';
        if (profileEmail) profileEmail.value = currentUser.email || '';
        if (profilePhone) profilePhone.value = currentUser.phone || '';
        if (profileBio) profileBio.value = currentUser.bio || '';

    } else {
        // Logged Out State - Reset to default
        authContainers.forEach(container => {
            container.innerHTML = `
                <a href="login.html" class="btn btn-outline" data-i18n="login">${translations[currentLang].login}</a>
                <a href="register.html" class="btn btn-primary" data-i18n="register">${translations[currentLang].register}</a>
            `;
        });

        // Mobile Auth Icons
        if (mobileAuth) {
            mobileAuth.innerHTML = `
                <a href="login.html" class="mobile-auth-btn" title="Login">🔑</a>
                <a href="register.html" class="mobile-auth-btn" title="Register">➕</a>
            `;
        }
    }
}

// --- Loading Logic ---
function showLoading() {
    const loader = document.getElementById('loaderOverlay');
    if (loader) loader.style.display = 'flex';
}

function hideLoading() {
    const loader = document.getElementById('loaderOverlay');
    if (loader) loader.style.display = 'none';
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}
window.handleLogout = handleLogout;

// --- MySQL Fetch Products ---
async function fetchProducts() {
    // Load local products first as backup
    const localProducts = JSON.parse(localStorage.getItem('car_parts_products')) || [];
    
    try {
        const response = await fetch(`${API_URL}/products`);
        if (!response.ok) throw new Error('Failed to fetch from MySQL');
        const dbProducts = await response.json();
        
        // Merge DB products with local ones (avoiding duplicates by ID)
        const combined = [...dbProducts];
        
        // Only keep local products that are not already in DB
        // AND that don't belong to the current user (if logged in),
        // because DB is the source of truth for current user's products.
        localProducts.forEach(lp => {
            const alreadyInDB = combined.some(dp => dp.id === lp.id);
            if (!alreadyInDB) {
                // If it's the current user's product but not in DB, it was likely deleted
                // or failed to save initially. Let's only keep it if it's NOT the current user's
                // OR if it's a very recent product (offline fallback)
                if (!currentUser || lp.user_id !== currentUser.id) {
                    combined.push(lp);
                }
            }
        });

        products = combined.length > 0 ? combined : defaultProducts;
        
        renderProducts();
        renderDashboard();
    } catch (err) {
        console.warn('Backend not running? Falling back to LocalStorage/Defaults.', err);
        products = localProducts.length > 0 ? localProducts : defaultProducts;
        renderProducts();
        renderDashboard();
    }
}

// --- Theme & Language ---
function updateTheme() {
    document.body.className = currentTheme === 'light' ? 'light-mode' : 'dark-mode';
    if (el.themeIcon) el.themeIcon.textContent = currentTheme === 'light' ? '🌙' : '☀️';
    localStorage.setItem('theme', currentTheme);
}

function updateLanguage() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    if (el.langText) el.langText.textContent = currentLang === 'en' ? 'AR' : 'EN';
    
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang][key]) element.textContent = translations[currentLang][key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (translations[currentLang][key]) element.placeholder = translations[currentLang][key];
    });

    localStorage.setItem('lang', currentLang);
    renderProducts();
    updateFavoritesUI(); // Update count and modal content
}

// --- Image Compression ---
function compressImage(base64Str, maxWidth = 800, quality = 0.7) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = base64Str;
        img.onerror = () => reject(new Error('Failed to load image for compression'));
        img.onload = () => {
            try {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > maxWidth) {
                    height = (maxWidth / width) * height;
                    width = maxWidth;
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', quality));
            } catch (err) {
                reject(err);
            }
        };
    });
}

// --- Product Rendering ---
function renderProducts(filterQuery = '', category = 'all') {
    if (!el.productsGrid) return;
    
    // Show loading state in grid if no products yet
    if (products.length === 0 && !filterQuery) {
        el.productsGrid.innerHTML = `
            <div class="grid-loader">
                <div class="loader"></div>
                <p>${currentLang === 'en' ? 'Loading products...' : 'جاري تحميل المنتجات...'}</p>
            </div>
        `;
        return;
    }

    el.productsGrid.innerHTML = '';
    
    let filtered = products.filter(p => {
        const name = currentLang === 'en' ? p.name_en : p.name_ar;
        const matchesSearch = name.toLowerCase().includes(filterQuery.toLowerCase());
        const matchesCategory = category === 'all' || p.category === category;
        return matchesSearch && matchesCategory;
    });

    if (filtered.length === 0) {
        el.productsGrid.innerHTML = `<p class="no-results" data-i18n="no_results">${translations[currentLang].no_results}</p>`;
        if (el.showAllBtn) el.showAllBtn.style.display = 'none';
        return;
    }

    // Show/Hide "Show All" button based on count
    if (el.showAllBtn) {
        if (filtered.length > displayCount) {
            el.showAllBtn.style.display = 'inline-block';
        } else {
            el.showAllBtn.style.display = 'none';
        }
    }

    const itemsToShow = filtered.slice(0, displayCount);

    itemsToShow.forEach(p => {
        const name = currentLang === 'en' ? p.name_en : p.name_ar;
        const card = document.createElement('div');
        card.className = `product-card ${p.isNew ? 'just-added' : ''}`;
        
        const isFavorite = favorites.some(fav => fav.id === p.id);
        
        // Fallback for missing images
        const imageSrc = p.image || 'https://via.placeholder.com/400x300?text=No+Image';
        
        // Format date
        const productDate = p.date ? new Date(p.date).toLocaleDateString(currentLang === 'en' ? 'en-US' : 'ar-EG') : '';

        card.innerHTML = `
            <div class="product-badge">${p.condition}</div>
            <img src="${imageSrc}" alt="${name}" class="product-image" onerror="this.src='https://via.placeholder.com/400x300?text=Image+Error'">
            <div class="product-info">
                <div class="product-meta">
                    <span class="product-category">${p.category}</span>
                    <span class="product-location">📍 ${p.location || ''}</span>
                </div>
                <div class="product-title-row">
                    <h3>${name}</h3>
                    <span class="product-date">${productDate}</span>
                </div>
                <div class="seller-info">
                    <span>👤 ${p.seller_name || 'Guest'}</span>
                </div>
                <div class="product-price-row">
                    <span class="price">$${p.price}</span>
                    <button class="btn-fav ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${p.id})">
                        ${isFavorite ? '❤️' : '🤍'}
                    </button>
                </div>
                <button class="btn btn-primary btn-block" onclick="buyOnWhatsApp('${p.contact}', '${name}')" data-i18n="btn_buy">
                    ${translations[currentLang].btn_buy}
                </button>
            </div>
        `;
        el.productsGrid.appendChild(card);
        
        // Remove highlight class after animation
        if (p.isNew) {
            setTimeout(() => {
                p.isNew = false;
                card.classList.remove('just-added');
            }, 3000);
        }
    });
}

function renderDashboard() {
    if (!el.userListings) return;
    el.userListings.innerHTML = '';

    if (!currentUser) {
        el.userListings.innerHTML = `<p data-i18n="no_listings">Please login to view your listings.</p>`;
        return;
    }

    // Populate profile form if on profile section
    if (el.profileForm) {
        document.getElementById('profileName').value = currentUser.full_name || '';
        document.getElementById('profilePhone').value = currentUser.phone || '';
        document.getElementById('profileBio').value = currentUser.bio || '';
        if (currentUser.profile_image) el.userAvatar.src = currentUser.profile_image;
    }

    const userProducts = products.filter(p => p.user_id === currentUser.id);

    if (userProducts.length === 0) {
        el.userListings.innerHTML = `<p data-i18n="no_listings">${translations[currentLang].no_listings || 'No listings yet.'}</p>`;
        return;
    }

    userProducts.forEach(p => {
        const name = currentLang === 'en' ? p.name_en : p.name_ar;
        const item = document.createElement('div');
        item.className = `fav-item ${p.status === 'sold' ? 'sold-item' : ''}`;
        item.innerHTML = `
            <img src="${p.image}" alt="${name}" style="width:80px; height:80px; border-radius:8px; object-fit:cover;">
            <div class="fav-item-info" style="flex:1; margin:0 15px;">
                <h4 style="margin:0;">${name}</h4>
                <p style="color:var(--accent-orange); font-weight:600; margin:5px 0;">$${p.price}</p>
                ${p.status === 'sold' ? `<span class="sold-badge">${currentLang === 'ar' ? 'مباع' : 'Sold'}</span>` : ''}
            </div>
            <div class="dashboard-actions" style="display:flex; flex-direction:column; gap:8px;">
                ${p.status !== 'sold' ? `<button class="btn btn-outline btn-sm" onclick="markAsSold(${p.id})">${currentLang === 'ar' ? 'تحديد كمباع' : 'Mark as Sold'}</button>` : ''}
                <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.id})">${currentLang === 'ar' ? 'حذف الإعلان' : 'Delete Listing'}</button>
            </div>
        `;
        el.userListings.appendChild(item);
    });
}

async function deleteProduct(id) {
    if (!confirm(currentLang === 'en' ? 'Are you sure?' : 'هل أنت متأكد؟')) return;
    
    try {
        const response = await fetch(`${API_URL}/products/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: currentUser.id })
        });
        
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Delete failed');
        
        products = products.filter(p => p.id !== id);
        
        // --- Sync LocalStorage Backup ---
        const localProducts = JSON.parse(localStorage.getItem('car_parts_products')) || [];
        const updatedLocal = localProducts.filter(p => p.id !== id);
        localStorage.setItem('car_parts_products', JSON.stringify(updatedLocal));
        
        // --- Sync Favorites ---
        favorites = favorites.filter(fav => fav.id !== id);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        updateFavoritesUI();
        
        renderProducts();
        renderDashboard();
    } catch (err) {
        console.error('MySQL Delete Error:', err);
        showToast(currentLang === 'en' ? 'Error deleting from MySQL' : 'خطأ في الحذف من قاعدة البيانات', 'error');
    }
}
window.deleteProduct = deleteProduct;

async function markAsSold(id) {
    if (!confirm(currentLang === 'en' ? 'Mark this product as sold? It will be hidden from the main page.' : 'هل أنت متأكد من تحديد هذا المنتج كمباع؟ سيتم إخفاؤه من الصفحة الرئيسية.')) return;
    
    try {
        const response = await fetch(`${API_URL}/products/${id}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: 'sold', userId: currentUser.id })
        });
        
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Failed to update status');
        
        // Update local state
        const product = products.find(p => p.id === id);
        if (product) {
            product.status = 'sold';
        }
        
        // --- Sync LocalStorage Backup ---
        const localProducts = JSON.parse(localStorage.getItem('car_parts_products')) || [];
        const localProd = localProducts.find(p => p.id === id);
        if (localProd) {
            localProd.status = 'sold';
            localStorage.setItem('car_parts_products', JSON.stringify(localProducts));
        }
        
        renderProducts();
        renderDashboard();
        showToast(currentLang === 'en' ? 'Product marked as sold!' : 'تم تحديد المنتج كمباع!', 'success');
    } catch (err) {
        console.error('Error updating status:', err);
        showToast(currentLang === 'en' ? 'Error updating product status' : 'خطأ في تحديث حالة المنتج', 'error');
    }
}
window.markAsSold = markAsSold;

// --- Article Data ---
const articles = {
    guide_1: {
        title_en: "Choosing the Right Oil Filter",
        title_ar: "كيفية اختيار فلتر الزيت المناسب",
        image: "./assets/Mechanic inspecting oil filters in daylight.png",
        content_en: "Your engine's health depends on clean oil. An oil filter removes contaminants from your car engine's oil that can accumulate over time. Choosing the right one means looking at the filter media quality, the bypass valve, and the build material. Always check your car's manual for the specific micron rating required.",
        content_ar: "تعتمد صحة محركك على نظافة الزيت. يقوم فلتر الزيت بإزالة الملوثات من زيت محرك سيارتك التي يمكن أن تتراكم بمرور الوقت. اختيار الفلتر الصحيح يعني النظر في جودة مادة الفلترة، وصمام الأمان، ومواد التصنيع. تحقق دائماً من دليل سيارتك لمعرفة تصنيف الميكرون المحدد المطلوب."
    },
    guide_2: {
        title_en: "AGM vs Lead-Acid Batteries",
        title_ar: "بطاريات AGM مقابل الرصاص",
        image: "./assets/Tightening connections on a car battery.png",
        content_en: "AGM (Absorbent Glass Mat) batteries are more expensive but offer higher performance, faster charging, and better vibration resistance compared to standard Lead-Acid batteries. If your car has a Start-Stop system, an AGM battery is almost always required to handle the high electrical demand.",
        content_ar: "تعد بطاريات AGM أكثر تكلفة ولكنها توفر أداءً أعلى وشحناً أسرع ومقاومة أفضل للاهتزاز مقارنة ببطاريات الرصاص القياسية. إذا كانت سيارتك تحتوي على نظام Start-Stop، فإن بطارية AGM مطلوبة دائماً تقريباً للتعامل مع الطلب الكهربائي العالي."
    }
};

// --- WhatsApp Logic ---
function buyOnWhatsApp(phone, productName) {
    const message = currentLang === 'en' 
        ? `Hello, I am interested in buying: ${productName}` 
        : `مرحباً، أنا مهتم بشراء: ${productName}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// --- Article Logic ---
function showArticle(articleId) {
    const article = articles[articleId];
    if (!article) return;

    const title = currentLang === 'en' ? article.title_en : article.title_ar;
    const content = currentLang === 'en' ? article.content_en : article.content_ar;

    el.articleContent.innerHTML = `
        <img src="${article.image}" alt="${title}">
        <h2>${title}</h2>
        <p>${content}</p>
        <button class="btn btn-primary" onclick="el.articleModal.style.display='none'">
            ${currentLang === 'en' ? 'Close' : 'إغلاق'}
        </button>
    `;
    el.articleModal.style.display = 'block';
}
window.showArticle = showArticle;

// --- Favorites Logic ---
function toggleFavorite(id) {
    if (!currentUser) {
        showToast(translations[currentLang].please_login_upload || "Please login to add to favorites!", 'info');
        return;
    }

    const index = favorites.findIndex(f => f.id === id);
    
    if (index === -1) {
        // Adding: Must exist in products list
        const product = products.find(p => p.id === id);
        if (product) {
            favorites.push(product);
        }
    } else {
        // Removing: Always allow removing even if not in products list
        favorites.splice(index, 1);
    }

    localStorage.setItem(`favorites_${currentUser.id}`, JSON.stringify(favorites));
    updateFavoritesUI();
    renderProducts(el.searchInput ? el.searchInput.value : '');
}

function updateFavoritesUI() {
    if (el.favoritesCount) {
        const count = favorites.length;
        el.favoritesCount.textContent = count;
        // Make sure it's always flex and visible
        el.favoritesCount.style.display = 'flex';
        // Optional: add a class if count is 0 to style it differently
        if (count === 0) {
            el.favoritesCount.style.opacity = '0.7';
        } else {
            el.favoritesCount.style.opacity = '1';
        }
    }
    renderFavorites();
}

function renderFavorites() {
    if (!el.favoritesList) return;
    el.favoritesList.innerHTML = '';

    if (favorites.length === 0) {
        el.favoritesList.innerHTML = `<p class="no-favorites" data-i18n="no_favorites">${translations[currentLang].no_favorites}</p>`;
        return;
    }

    favorites.forEach(f => {
        const name = currentLang === 'en' ? f.name_en : f.name_ar;
        const item = document.createElement('div');
        item.className = 'fav-item';
        item.innerHTML = `
            <img src="${f.image}" alt="${name}">
            <div class="fav-item-info">
                <h4>${name}</h4>
                <p class="price">$${f.price}</p>
                <div class="fav-item-meta">
                    <span>📍 ${f.location || ''}</span>
                    <span>👤 ${f.seller_name || 'Guest'}</span>
                </div>
            </div>
            <div class="fav-item-actions">
                <button class="btn btn-primary btn-sm" onclick="buyOnWhatsApp('${f.contact}', '${name}')" data-i18n="btn_buy">
                    ${translations[currentLang].btn_buy}
                </button>
                <button class="btn-icon delete-fav" onclick="toggleFavorite(${f.id})">🗑️</button>
            </div>
        `;
        el.favoritesList.appendChild(item);
    });
}

// --- Search & Autocomplete ---
function handleSearch(input, suggestionsBox) {
    if (!input || !suggestionsBox) return;
    
    const query = input.value.trim();
    if (!query) {
        suggestionsBox.style.display = 'none';
        renderProducts();
        return;
    }

    const matches = products.filter(p => {
        const name = currentLang === 'en' ? p.name_en : p.name_ar;
        return name.toLowerCase().includes(query.toLowerCase());
    }).slice(0, 5);

    if (matches.length > 0) {
        suggestionsBox.innerHTML = matches.map(p => {
            const name = currentLang === 'en' ? p.name_en : p.name_ar;
            return `<div class="suggestion-item" onclick="selectSuggestion('${name}', '${input.id}')">${name}</div>`;
        }).join('');
        suggestionsBox.style.display = 'block';
    } else {
        suggestionsBox.style.display = 'none';
    }
    renderProducts(query);
}

window.selectSuggestion = (name, inputId) => {
    const input = document.getElementById(inputId);
    if (input) input.value = name;
    
    if (el.searchSuggestions) el.searchSuggestions.style.display = 'none';
    if (el.mobileSearchSuggestions) el.mobileSearchSuggestions.style.display = 'none';
    
    renderProducts(name);
};

// --- Event Listeners ---
function setupEventListeners() {
    if (el.langToggle) {
        el.langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            updateLanguage();
        });
    }

    if (el.themeToggle) {
        el.themeToggle.addEventListener('click', () => {
            currentTheme = currentTheme === 'light' ? 'dark' : 'light';
            updateTheme();
        });
    }

    if (el.searchInput) {
        el.searchInput.addEventListener('input', () => handleSearch(el.searchInput, el.searchSuggestions));
    }
    
    if (el.mobileSearchInput) {
        el.mobileSearchInput.addEventListener('input', () => handleSearch(el.mobileSearchInput, el.mobileSearchSuggestions));
    }

    if (el.openFavorites) el.openFavorites.addEventListener('click', () => el.favoritesModal.style.display = 'block');
    if (el.closeFavorites) el.closeFavorites.addEventListener('click', () => el.favoritesModal.style.display = 'none');
    if (el.closeArticle) el.closeArticle.addEventListener('click', () => el.articleModal.style.display = 'none');

    if (el.openUpload) {
        el.openUpload.forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (!currentUser) {
                    showToast(translations[currentLang].please_login_upload, 'info');
                    window.location.href = 'login.html';
                    return;
                }
                el.uploadModal.style.display = 'block';
            });
        });
    }

    if (el.closeUpload) el.closeUpload.addEventListener('click', () => {
        el.uploadModal.style.display = 'none';
        el.imagePreview.style.display = 'none';
        el.imagePreview.innerHTML = '';
    });

    // Dashboard Tabs
    if (el.showProfileBtn) {
        el.showProfileBtn.addEventListener('click', (e) => {
            e.preventDefault();
            el.profileSection.style.display = 'block';
            el.listingsSection.style.display = 'none';
            el.showProfileBtn.classList.add('active');
            el.showListingsBtn.classList.remove('active');
        });
    }

    if (el.showListingsBtn) {
        el.showListingsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            el.profileSection.style.display = 'none';
            el.listingsSection.style.display = 'block';
            el.showListingsBtn.classList.add('active');
            el.showProfileBtn.classList.remove('active');
        });
    }

    // Profile Image Update
    if (el.profileImgInput) {
        el.profileImgInput.addEventListener('change', async function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = async (e) => {
                    try {
                        showLoading();
                        const compressed = await compressImage(e.target.result, 400, 0.7);
                        el.userAvatar.src = compressed;
                        // Auto save profile image
                        await saveProfile(compressed);
                    } catch (err) {
                        console.error('Avatar update error:', err);
                    } finally {
                        hideLoading();
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Profile Form Submit
    if (el.profileForm) {
        el.profileForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await saveProfile();
        });
    }

    // --- Profile Update ---
async function saveProfile(newImg = null) {
    if (!currentUser) return;
    
    const nameEl = document.getElementById('profileName');
    const phoneEl = document.getElementById('profilePhone');
    const bioEl = document.getElementById('profileBio');
    
    const updatedData = {
        userId: currentUser.id, // Security: current user ID
        full_name: nameEl ? nameEl.value : currentUser.full_name,
        phone: phoneEl ? phoneEl.value : currentUser.phone,
        bio: bioEl ? bioEl.value : currentUser.bio,
        profile_image: newImg || (el.userAvatar ? el.userAvatar.src : currentUser.profile_image)
    };

    try {
        showLoading(); // Show spinner
        const response = await fetch(`${API_URL}/users/${currentUser.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Update failed');

        // Merge updated data into currentUser
        currentUser = { ...currentUser, ...updatedData };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        updateAuthUI();
        
        // Re-render dashboard if on that page to sync everything
        if (el.userListings) {
            renderDashboard();
        }
        
        showToast(translations[currentLang].profile_updated, 'success');
    } catch (err) {
        console.error('Profile update error:', err);
        if (err.name === 'TypeError' && err.message === 'Failed to fetch') {
            showToast(currentLang === 'ar' ? 'السيرفر غير متصل. يرجى التأكد من تشغيل السيرفر.' : 'Server offline. Please make sure the server is running.', 'error');
        } else {
            showToast(translations[currentLang].update_failed + " (" + err.message + ")", 'error');
        }
    } finally {
        hideLoading(); // Hide spinner
    }
}

// Image Preview Logic
const partImageInput = document.getElementById('partImage');
    if (partImageInput) {
        partImageInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    el.imagePreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                    el.imagePreview.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        });
    }

    if (el.uploadForm) {
        el.uploadForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const priceInput = document.getElementById('partPrice');
            const price = parseFloat(priceInput.value);
            const contactInput = document.getElementById('partContact');
            const contact = contactInput.value.trim();
            const name = document.getElementById('partName').value.trim();
            const category = document.getElementById('partCategory').value;
            
            // 1. Prevent negative price
            if (price < 0) {
                showToast(currentLang === 'en' ? 'Price cannot be negative!' : 'لا يمكن أن يكون السعر سالباً!', 'error');
                return;
            }

            // 2. Validate phone number
            const phoneRegex = /^\+?[0-9]{8,15}$/;
            if (!phoneRegex.test(contact)) {
                showToast(currentLang === 'en' ? 'Please enter a valid phone number (8-15 digits)!' : 'يرجى إدخل رقم هاتف صحيح (8-15 رقم)!', 'error');
                return;
            }

            // 3. Prevent Duplicate Uploads (Same name, price, and category by same user)
            const isDuplicate = products.some(p => 
                p.user_id === currentUser.id && 
                p.name_en === name && 
                parseFloat(p.price) === price && 
                p.category === category &&
                p.status === 'available'
            );

            if (isDuplicate) {
                showToast(currentLang === 'en' 
                    ? 'You have already posted an identical product!' 
                    : 'لقد قمت بنشر منتج متطابق بالفعل!', 'info');
                return;
            }

            const submitBtn = el.uploadForm.querySelector('button[type="submit"]');
            
            // 2. Prevent double submission
            if (submitBtn.disabled) return;
            submitBtn.disabled = true;
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = currentLang === 'en' ? 'Uploading...' : 'جاري الرفع...';

            const fileInput = document.getElementById('partImage');
            const file = fileInput.files[0];
            
            if (!file) {
                showToast(currentLang === 'en' ? 'Please select an image!' : 'يرجى اختيار صورة!', 'error');
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
                return;
            }

            const reader = new FileReader();
            reader.onload = async function(event) {
                showLoading(); // Show spinner when processing starts
                try {
                    const originalImage = event.target.result;
                    let finalImage = originalImage;

                    try {
                        // Compress image before saving
                        finalImage = await compressImage(originalImage, 800, 0.6);
                    } catch (compError) {
                        console.warn("Compression failed, using original", compError);
                    }
                    
                    const newProduct = {
                        id: Date.now(),
                        user_id: currentUser.id,
                        name_en: name,
                        name_ar: name,
                        price: price,
                        contact: contact,
                        category: document.getElementById('partCategory').value,
                        condition: document.getElementById('partCondition').value,
                        location: document.getElementById('partLocation').value,
                        seller_name: currentUser.full_name,
                        date: new Date().toISOString().split('T')[0],
                        image: finalImage, 
                        isNew: true 
                    };

                    // --- MySQL Integration: Save to Database ---
                    try {
                        const response = await fetch(`${API_URL}/products`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(newProduct)
                        });
                        if (!response.ok) throw new Error('Failed to save to MySQL');
                        
                        products.unshift(newProduct);
                        showToast(currentLang === 'en' ? 'Product added successfully!' : 'تم إضافة المنتج بنجاح!', 'success');
                    } catch (dbError) {
                        console.warn('MySQL Save Failed, falling back to LocalStorage', dbError);
                        products.unshift(newProduct);
                        localStorage.setItem('car_parts_products', JSON.stringify(products));
                        showToast(currentLang === 'en' ? 'Saved locally (Server Offline)' : 'تم الحفظ محلياً (السيرفر غير متصل)', 'info');
                    }

                    el.uploadModal.style.display = 'none';
                    el.uploadForm.reset();
                    if (el.imagePreview) {
                        el.imagePreview.style.display = 'none';
                        el.imagePreview.innerHTML = '';
                    }
                    
                    renderProducts();
                    renderDashboard();
                    
                    if (el.productsGrid) {
                        el.productsGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                } catch (error) {
                    console.error("Upload Error:", error);
                    showToast(currentLang === 'en' 
                        ? 'Error: Image is too large or memory is full.' 
                        : 'خطأ: الصورة كبيرة جداً أو الذاكرة ممتلئة.', 'error');
                } finally {
                    hideLoading(); // Hide spinner regardless of success/error
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }
            };
            reader.readAsDataURL(file);
        });
    }

    // Auth Forms
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            try {
                showLoading(); // Show spinner
                const response = await fetch(`${API_URL}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();
                if (!response.ok) throw new Error(data.error || 'Login failed');

                localStorage.setItem('currentUser', JSON.stringify(data.user));
                showToast(currentLang === 'en' ? 'Login successful!' : 'تم تسجيل الدخول بنجاح!', 'success');
                window.location.href = 'index.html';
            } catch (err) {
                if (err.name === 'TypeError' && err.message === 'Failed to fetch') {
                    showToast(currentLang === 'ar' ? 'عذراً، يبدو أن السيرفر غير متصل. تأكد من تشغيل السيرفر أولاً.' : 'Sorry, the server is offline. Please make sure the server is running.', 'error');
                } else {
                    showToast(translations[currentLang].auth_error || err.message, 'error');
                }
            } finally {
                hideLoading(); // Hide spinner
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const full_name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;
            const password = document.getElementById('regPassword').value;
            const confirm = document.getElementById('confirmPassword').value;

            if (password !== confirm) {
                showToast(translations[currentLang].pass_mismatch, 'error');
                return;
            }

            try {
                showLoading(); // Show spinner
                const response = await fetch(`${API_URL}/register`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ full_name, email, password })
                });

                const data = await response.json();
                if (!response.ok) throw new Error(data.error || 'Registration failed');

                showToast(translations[currentLang].register_success, 'success');
                window.location.href = 'login.html';
            } catch (err) {
                if (err.name === 'TypeError' && err.message === 'Failed to fetch') {
                    showToast(currentLang === 'ar' ? 'عذراً، يبدو أن السيرفر غير متصل. تأكد من تشغيل السيرفر أولاً.' : 'Sorry, the server is offline. Please make sure the server is running.', 'error');
                } else {
                    showToast(err.message === 'Email already exists' ? translations[currentLang].email_exists : err.message, 'error');
                }
            } finally {
                hideLoading(); // Hide spinner
            }
        });
    }

    if (el.mobileMenuBtn) {
        el.mobileMenuBtn.addEventListener('click', () => {
            const isVisible = el.mobileNav.style.display === 'flex';
            if (isVisible) {
                el.mobileNav.style.opacity = '0';
                el.mobileNav.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    el.mobileNav.style.display = 'none';
                }, 300);
            } else {
                el.mobileNav.style.display = 'flex';
                el.mobileNav.style.opacity = '0';
                el.mobileNav.style.transform = 'translateY(-10px)';
                // Force reflow
                el.mobileNav.offsetHeight;
                el.mobileNav.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
                el.mobileNav.style.opacity = '1';
                el.mobileNav.style.transform = 'translateY(0)';
            }
        });
    }

    if (el.showAllBtn) {
        el.showAllBtn.addEventListener('click', () => {
            displayCount = products.length;
            renderProducts();
            el.showAllBtn.style.display = 'none';
        });
    }

    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (el.favoritesModal && e.target === el.favoritesModal) el.favoritesModal.style.display = 'none';
        if (el.uploadModal && e.target === el.uploadModal) el.uploadModal.style.display = 'none';
    });
}

document.addEventListener('DOMContentLoaded', init);
