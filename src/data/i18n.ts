import { HomeLanguageCode, JftFolder, VvipAccount } from '../types/jft';

export interface HomeTranslation {
  guestMode: string;
  adminMode: string;
  login: string;
  logout: string;
  heading: string;
  subheading: string;
  vvipTitle: string;
  vvipDesc: string;
  vvipBadge: string;
  freeTitle: string;
  freeDesc: string;
  freeBadge: string;
  backRoot: string;
  createFolder: string;
  tabActive: string;
  tabArchived: string;
  totalQuestions: string;
  emptyActive: string;
  emptyArchived: string;
  archiveTitle: string;
  unarchiveTitle: string;
  editTitle: string;
  deleteTitle: string;
  archivedBadge: string;
}

export const HOME_I18N: Record<HomeLanguageCode, HomeTranslation> = {
  ja: {
    guestMode: 'ゲストモード',
    adminMode: '管理者',
    login: 'ログイン',
    logout: 'ログアウト',
    heading: '練習問題の種類',
    subheading: '下のカテゴリーを選択してテストを開始してください。',
    vvipTitle: 'Kisi Kisi VVIP',
    vvipDesc: 'VVIP専用予想問題・Jitenshaフォルダおよびカスタム問題集（証明書ダウンロード対応）',
    vvipBadge: 'VVIPプレミアム',
    freeTitle: 'Latihan Soal Free',
    freeDesc: '無料模擬試験50セット（各セット50問：文字語彙・会話・聴解・読解）',
    freeBadge: '50セット・各50問',
    backRoot: 'メインメニューに戻る',
    createFolder: '新規フォルダ作成',
    tabActive: 'アクティブなフォルダ',
    tabArchived: 'アーカイブ済み',
    totalQuestions: '全 {n} 問（4セクション構成）',
    emptyActive: '表示できる練習フォルダがありません。',
    emptyArchived: 'アーカイブされたフォルダはありません。',
    archiveTitle: 'フォルダをアーカイブ',
    unarchiveTitle: 'アーカイブを解除',
    editTitle: '問題を編集',
    deleteTitle: 'フォルダを削除',
    archivedBadge: 'アーカイブ済み',
  },
  en: {
    guestMode: 'Guest Mode',
    adminMode: 'Admin',
    login: 'Login',
    logout: 'Logout',
    heading: 'Practice Test Categories',
    subheading: 'Select a category below to explore practice test folders.',
    vvipTitle: 'Kisi Kisi VVIP',
    vvipDesc: 'Exclusive VVIP prediction packs, Jitensha & custom editable folders (Certificate Enabled)',
    vvipBadge: 'VVIP Access',
    freeTitle: 'Latihan Soal Free',
    freeDesc: '50 free practice packs (50 questions each across all 4 JFT-Basic sections)',
    freeBadge: '50 Packs • 50 Qs',
    backRoot: 'Back to Main Categories',
    createFolder: 'Create New Folder',
    tabActive: 'Active Folders',
    tabArchived: 'Archived Folders',
    totalQuestions: 'Total {n} Questions (4 Sections)',
    emptyActive: 'No active practice folders available.',
    emptyArchived: 'No archived folders found.',
    archiveTitle: 'Archive Folder',
    unarchiveTitle: 'Unarchive Folder',
    editTitle: 'Edit Questions',
    deleteTitle: 'Delete Folder',
    archivedBadge: 'Archived',
  },
  id: {
    guestMode: 'Mode Tamu',
    adminMode: 'Admin',
    login: 'Login',
    logout: 'Logout',
    heading: 'Jenis Latihan Soal',
    subheading: 'Pilih kategori paket latihan soal di bawah ini untuk memulai ujian.',
    vvipTitle: 'Kisi Kisi VVIP',
    vvipDesc: 'Kumpulan folder kisi-kisi VVIP (Jitensha & paket soal khusus admin, bisa download sertifikat)',
    vvipBadge: 'Paket VVIP',
    freeTitle: 'Latihan Soal Free',
    freeDesc: '50 paket latihan soal gratis otomatis (masing-masing 50 soal lengkap 4 sesi)',
    freeBadge: '50 Paket • 50 Soal',
    backRoot: 'Kembali ke Menu Utama',
    createFolder: 'Buat Folder Baru',
    tabActive: 'Folder Aktif',
    tabArchived: 'Diarsipkan',
    totalQuestions: 'Total {n} Soal (4 Sesi JFT-Basic)',
    emptyActive: 'Belum ada folder latihan soal yang tersedia.',
    emptyArchived: 'Belum ada folder yang diarsipkan.',
    archiveTitle: 'Arsipkan Folder',
    unarchiveTitle: 'Keluarkan dari Arsip',
    editTitle: 'Edit Soal Folder',
    deleteTitle: 'Hapus Folder',
    archivedBadge: 'Diarsipkan',
  },
  zh: {
    guestMode: '访客模式',
    adminMode: '管理员',
    login: '登录',
    logout: '退出登录',
    heading: '练习题类型',
    subheading: '请选择下方的练习类别开始测试。',
    vvipTitle: 'Kisi Kisi VVIP',
    vvipDesc: 'VVIP专属预测题库（Jitensha及自定义题库，支持下载证书）',
    vvipBadge: 'VVIP专属',
    freeTitle: 'Latihan Soal Free',
    freeDesc: '50套免费模拟题（每套50题，涵盖全部4个部分）',
    freeBadge: '50套 • 每套50题',
    backRoot: '返回主菜单',
    createFolder: '新建文件夹',
    tabActive: '使用中的文件夹',
    tabArchived: '已归档文件夹',
    totalQuestions: '共 {n} 题（4个部分）',
    emptyActive: '暂无可用的练习文件夹。',
    emptyArchived: '暂无已归档的文件夹。',
    archiveTitle: '归档文件夹',
    unarchiveTitle: '取消归档',
    editTitle: '编辑题目',
    deleteTitle: '删除文件夹',
    archivedBadge: '已归档',
  },
  my: {
    guestMode: 'ဧည့်သည်မုဒ်',
    adminMode: 'စီမံခန့်ခွဲသူ',
    login: 'လော့ဂ်အင်',
    logout: 'ထွက်ရန်',
    heading: 'လေ့ကျင့်ခန်းမေးခွန်း အမျိုးအစားများ',
    subheading: 'စာမေးပွဲစတင်ရန် အောက်ပါအမျိုးအစားကို ရွေးချယ်ပါ။',
    vvipTitle: 'Kisi Kisi VVIP',
    vvipDesc: 'VVIP အထူးမေးခွန်းများ (Jitensha နှင့် ပြင်ဆင်နိုင်သော ဖိုင်တွဲများ)',
    vvipBadge: 'VVIP',
    freeTitle: 'Latihan Soal Free',
    freeDesc: 'အခမဲ့လေ့ကျင့်ခန်း အတွဲ ၅၀ (တစ်တွဲလျှင် ပုဒ် ၅၀)',
    freeBadge: '၅၀ တွဲ • ၅၀ ပုဒ်',
    backRoot: 'ပင်မစာမျက်နှာသို့',
    createFolder: 'ဖိုင်တွဲအသစ် ဖန်တီးရန်',
    tabActive: 'လက်ရှိဖိုင်တွဲများ',
    tabArchived: 'သိမ်းဆည်းထားသော ဖိုင်တွဲများ',
    totalQuestions: 'စုစုပေါင်း {n} ပုဒ် (အပိုင်း ၄ ပိုင်း)',
    emptyActive: 'လေ့ကျင့်ခန်းဖိုင်တွဲ မရှိသေးပါ။',
    emptyArchived: 'သိမ်းဆည်းထားသော ဖိုင်တွဲ မရှိပါ။',
    archiveTitle: 'ဖိုင်တွဲ သိမ်းဆည်းရန်',
    unarchiveTitle: 'ပြန်လည်ထုတ်ယူရန်',
    editTitle: 'မေးခွန်းများ ပြင်ဆင်ရန်',
    deleteTitle: 'ဖိုင်တွဲ ဖျက်ရန်',
    archivedBadge: 'သိမ်းဆည်းပြီး',
  },
  ko: {
    guestMode: '게스트 모드',
    adminMode: '관리자',
    login: '로그인',
    logout: '로그아웃',
    heading: '연습 문제 유형',
    subheading: '아래 카테고리를 선택하여 연습 시험을 시작하세요.',
    vvipTitle: 'Kisi Kisi VVIP',
    vvipDesc: 'VVIP 전용 예상 문제 및 Jitensha 폴더 (인증서 다운로드 지원)',
    vvipBadge: 'VVIP 전용',
    freeTitle: 'Latihan Soal Free',
    freeDesc: '무료 모의고사 50세트 (세트당 50문제, 4개 섹션 구성)',
    freeBadge: '50세트 • 각 50문제',
    backRoot: '메인 메뉴로 돌아가기',
    createFolder: '새 폴더 만들기',
    tabActive: '활성 폴더',
    tabArchived: '보관된 폴더',
    totalQuestions: '총 {n}문제 (4개 섹션)',
    emptyActive: '표시할 연습 폴더가 없습니다.',
    emptyArchived: '보관된 폴더가 없습니다.',
    archiveTitle: '폴더 보관',
    unarchiveTitle: '보관 해제',
    editTitle: '문제 편집',
    deleteTitle: '폴더 삭제',
    archivedBadge: '보관됨',
  },
  th: {
    guestMode: 'โหมดผู้เยี่ยมชม',
    adminMode: 'ผู้ดูแลระบบ',
    login: 'เข้าสู่ระบบ',
    logout: 'ออกจากระบบ',
    heading: 'ประเภทแบบฝึกหัด',
    subheading: 'เลือกหมวดหมู่แบบฝึกหัดด้านล่างเพื่อเริ่มทำข้อสอบ',
    vvipTitle: 'Kisi Kisi VVIP',
    vvipDesc: 'ชุดข้อสอบเก็ง VVIP และโฟลเดอร์ Jitensha (ดาวน์โหลดใบรับรองได้)',
    vvipBadge: 'VVIP',
    freeTitle: 'Latihan Soal Free',
    freeDesc: 'แบบฝึกหัดฟรี 50 ชุด (ชุดละ 50 ข้อ ครบทั้ง 4 ส่วน)',
    freeBadge: '50 ชุด • ชุดละ 50 ข้อ',
    backRoot: 'กลับสู่เมนูหลัก',
    createFolder: 'สร้างโฟลเดอร์ใหม่',
    tabActive: 'โฟลเดอร์ที่ใช้งานอยู่',
    tabArchived: 'โฟลเดอร์ที่เก็บถาวร',
    totalQuestions: 'ทั้งหมด {n} ข้อ (4 ส่วน)',
    emptyActive: 'ยังไม่มีโฟลเดอร์แบบฝึกหัด',
    emptyArchived: 'ไม่มีโฟลเดอร์ที่เก็บถาวร',
    archiveTitle: 'เก็บถาวรโฟลเดอร์',
    unarchiveTitle: 'ยกเลิกการเก็บถาวร',
    editTitle: 'แก้ไขข้อสอบ',
    deleteTitle: 'ลบโฟลเดอร์',
    archivedBadge: 'เก็บถาวรแล้ว',
  },
  vi: {
    guestMode: 'Chế độ khách',
    adminMode: 'Quản trị viên',
    login: 'Đăng nhập',
    logout: 'Đăng xuất',
    heading: 'Các loại bài luyện tập',
    subheading: 'Chọn danh mục bài luyện tập bên dưới để bắt đầu làm bài.',
    vvipTitle: 'Kisi Kisi VVIP',
    vvipDesc: 'Bộ đề dự đoán VVIP, thư mục Jitensha & bộ đề tùy chỉnh (Tải được chứng chỉ)',
    vvipBadge: 'VVIP',
    freeTitle: 'Latihan Soal Free',
    freeDesc: '50 bộ đề luyện tập miễn phí (mỗi bộ 50 câu đủ 4 phần)',
    freeBadge: '50 Bộ • 50 Câu',
    backRoot: 'Quay lại Menu chính',
    createFolder: 'Tạo thư mục mới',
    tabActive: 'Thư mục đang hoạt động',
    tabArchived: 'Thư mục đã lưu trữ',
    totalQuestions: 'Tổng {n} câu hỏi (4 phần)',
    emptyActive: 'Chưa có thư mục luyện tập nào.',
    emptyArchived: 'Không có thư mục nào được lưu trữ.',
    archiveTitle: 'Lưu trữ thư mục',
    unarchiveTitle: 'Bỏ lưu trữ',
    editTitle: 'Chỉnh sửa câu hỏi',
    deleteTitle: 'Xóa thư mục',
    archivedBadge: 'Đã lưu trữ',
  },
  km: {
    guestMode: 'មុខងារភ្ញៀវ',
    adminMode: 'អ្នកគ្រប់គ្រង',
    login: 'ចូលគណនី',
    logout: 'ចាកចេញ',
    heading: 'ប្រភេទលំហាត់អនុវត្ត',
    subheading: 'ជ្រើសរើសប្រភេទលំហាត់ខាងក្រោមដើម្បីចាប់ផ្តើមធ្វើតេស្ត។',
    vvipTitle: 'Kisi Kisi VVIP',
    vvipDesc: 'ថតលំហាត់ VVIP និង Jitensha (អាចទាញយកវិញ្ញាបនបត្របាន)',
    vvipBadge: 'VVIP',
    freeTitle: 'Latihan Soal Free',
    freeDesc: 'លំហាត់ឥតគិតថ្លៃចំនួន ៥០ ឈុត (៥០ សំណួរក្នុងមួយឈុត)',
    freeBadge: '៥០ ឈុត • ៥០ សំណួរ',
    backRoot: 'ត្រឡប់ទៅម៉ឺនុយដើម',
    createFolder: 'បង្កើតថតថ្មី',
    tabActive: 'ថតសកម្ម',
    tabArchived: 'ថតបានរក្សាទុក',
    totalQuestions: 'សរុប {n} សំណួរ (៤ ផ្នែក)',
    emptyActive: 'មិនទាន់មានថតលំហាត់នៅឡើយទេ។',
    emptyArchived: 'មិនមានថតដែលបានរក្សាទុកទេ។',
    archiveTitle: 'ទុកក្នុងប័ណ្ណសារ',
    unarchiveTitle: 'ដកចេញពីប័ណ្ណសារ',
    editTitle: 'កែសម្រួលសំណួរ',
    deleteTitle: 'លុបថត',
    archivedBadge: 'បានទុកក្នុងប័ណ្ណសារ',
  },
  mn: {
    guestMode: 'Зочны горим',
    adminMode: 'Админ',
    login: 'Нэвтрэх',
    logout: 'Гарах',
    heading: 'Дасгалын төрлүүд',
    subheading: 'Шалгалтыг эхлүүлэхийн тулд доорх ангиллыг сонгоно уу.',
    vvipTitle: 'Kisi Kisi VVIP',
    vvipDesc: 'VVIP тусгай дасгал болон Jitensha хавтас (Сертификат татах боломжтой)',
    vvipBadge: 'VVIP',
    freeTitle: 'Latihan Soal Free',
    freeDesc: 'Үнэгүй 50 багц дасгал (багц бүр 50 асуулттай)',
    freeBadge: '50 Багц • 50 Асуулт',
    backRoot: 'Үндсэн цэс рүү буцах',
    createFolder: 'Шинэ хавтас үүсгэх',
    tabActive: 'Идэвхтэй хавтаснууд',
    tabArchived: 'Архивлагдсан',
    totalQuestions: 'Нийт {n} асуулт (4 хэсэг)',
    emptyActive: 'Дасгалын хавтас одоогоор алга байна.',
    emptyArchived: 'Архивлагдсан хавтас алга байна.',
    archiveTitle: 'Хавтас архивлах',
    unarchiveTitle: 'Архиваас гаргах',
    editTitle: 'Асуулт засах',
    deleteTitle: 'Хавтас устгах',
    archivedBadge: 'Архивлагдсан',
  },
  ne: {
    guestMode: 'अतिथि मोड',
    adminMode: 'व्यवस्थापक',
    login: 'लगइन',
    logout: 'लगआउट',
    heading: 'अभ्यास प्रश्नका प्रकारहरू',
    subheading: 'परीक्षा सुरु गर्न तलको श्रेणी छान्नुहोस्।',
    vvipTitle: 'Kisi Kisi VVIP',
    vvipDesc: 'VVIP विशेष अभ्यास फोल्डर र Jitensha (प्रमाणपत्र डाउनलोड गर्न मिल्ने)',
    vvipBadge: 'VVIP',
    freeTitle: 'Latihan Soal Free',
    freeDesc: '५० नि:शुल्क अभ्यास सेट (प्रत्येक सेटमा ५० प्रश्नहरू)',
    freeBadge: '५० सेट • ५० प्रश्न',
    backRoot: 'मुख्य मेनुमा फर्कनुहोस्',
    createFolder: 'नयाँ फोल्डर बनाउनुहोस्',
    tabActive: 'सक्रिय फोल्डरहरू',
    tabArchived: 'अभिलेख गरिएका',
    totalQuestions: 'जम्मा {n} प्रश्नहरू (४ खण्ड)',
    emptyActive: 'कुनै अभ्यास फोल्डर उपलब्ध छैन।',
    emptyArchived: 'कुनै अभिलेख गरिएको फोल्डर छैन।',
    archiveTitle: 'फोल्डर अभिलेख गर्नुहोस्',
    unarchiveTitle: 'अभिलेखबाट हटाउनुहोस्',
    editTitle: 'प्रश्न सम्पादन गर्नुहोस्',
    deleteTitle: 'फोल्डर मेटाउनुहोस्',
    archivedBadge: 'अभिलेख गरिएको',
  },
};

export function createDefaultFolderData(title: string): JftFolder {
  const id = 'folder_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
  return {
    id,
    title,
    archived: false,
    category: 'vvip',
    isFree: false,
    updatedAt: Date.now(),
    sections: {
      1: [
        {
          id: 'q1_1',
          questionMode: 'text_image',
          text: 'A: おすすめのベトナム料理はありますか。\nB: バインカンがおいしいですよ。 ____、食べてみてください。',
          textAlign: 'left',
          image: '',
          imagePosition: 'bottom',
          imageAlign: 'center',
          imageWidth: 65,
          optionCount: 3,
          optionType: 'text',
          options: ['ぜんぜん', 'よかったら', 'いつも'],
          correctIndex: 1,
          translations: {
            English: 'A: Do you recommend any Vietnamese food? B: Banh Canh is delicious. If you like, please try eating it.',
            Chinese: 'A：有什么推荐的越南菜吗？ B：越南粉卷很好吃哦。如果方便的话，请尝尝看。',
            Indonesian: 'A: Apakah ada masakan Vietnam yang direkomendasikan? B: Banh Canh enak lho. Kalau berkenan, silakan coba makan.',
            Khmer: 'A: តើមានម្ហូបវៀតណាមណាដែលណែនាំទេ? B: បាញ់កាញ់ឆ្ងាញ់ណាស់។ បើអាច សូមសាកល្បងញ៉ាំមើល។',
            Mongolian: 'A: Санал болгох Вьетнам хоол байна уу? B: Бань Кань амттай шүү. Хэрэв та хүсвэл идэж үзээрэй.',
            Myanmar: 'A: အကြံပြုချင်တဲ့ ဗီယက်နမ်အစားအစာ ရှိပါသလား။ B: ဘန်ကန်းက အရသာရှိပါတယ်။ အဆင်ပြေရင် စားကြည့်ပါဦး။',
            Nepali: 'A: सिफारिस गर्न मिल्ने भियतनामी खाना छ? B: बान कान मीठो छ। यदि चाहनुहुन्छ भने, खाएर हेर्नुहोस्।',
            Thai: 'A: มีอาหารเวียดนามแนะนำไหมครับ B: บั๊ญกั๊ญอร่อยนะครับ ถ้าไม่รังเกียจ ลองทานดูนะครับ',
          },
        },
        {
          id: 'q1_2',
          questionMode: 'text_image',
          text: 'きのうは あめが ＿＿＿＿ ふりました。',
          textAlign: 'center',
          image: '',
          imagePosition: 'bottom',
          imageAlign: 'center',
          imageWidth: 65,
          optionCount: 4,
          optionType: 'text',
          options: ['たくさん', 'おおぜい', 'たいへん', 'あまり'],
          correctIndex: 0,
        },
      ],
      2: [
        {
          id: 'q2_1',
          questionMode: 'text_image',
          text: 'えきまで どうやって 行きますか。',
          textAlign: 'center',
          image: '',
          imagePosition: 'bottom',
          imageAlign: 'center',
          imageWidth: 65,
          optionCount: 3,
          optionType: 'text',
          options: ['じてんしゃで 行きます。', 'じゅうごふん ぐらいです。', 'きのう 行きました。'],
          correctIndex: 0,
        },
      ],
      3: [
        {
          id: 'q3_1',
          questionMode: 'text_image',
          text: '男の人は コンビニで 何を 買いますか。',
          textAlign: 'left',
          image: '',
          imagePosition: 'bottom',
          imageAlign: 'left',
          imageWidth: 60,
          audio: '',
          audioName: '',
          optionCount: 3,
          optionType: 'text',
          options: ['本当', 'どうして', 'どうも'],
          correctIndex: 2,
          hasSecondSubQ: true,
          subQ2Text: '2人は このあと どこへ 行きますか。',
          subQ2OptionCount: 3,
          subQ2OptionType: 'text',
          subQ2Options: ['こうえん', 'びょういん', 'えき'],
          subQ2CorrectIndex: 0,
          translations: {
            English: 'You will hear a man asking a store staff about products at the convenience store.\nWhich one can the man eat/drink?',
            Chinese: '你听到男士正在便利店向店员询问商品。\n男士可以吃/喝的是哪一个？',
            Indonesian: 'Anda akan mendengar seorang pria bertanya mengenai produk kepada seorang staf di minimarket.\nProduk yang manakah yang dapat dikonsumsi oleh pria?',
            Khmer: 'អ្នកនឹងឮ បុរសម្នាក់កំពុងសួរសំនួរចំពោះបុគ្គលិកហាងម្នាក់អំពីទំនិញមួយចំនួននៅឯហាងលក់ទំនិញ២៤ម៉ោង។\nតើបុរសនេះអាចបរិភោគមួយណា?',
            Mongolian: 'Эрэгтэй нь комбини дэлгүүрийн худалдагчаас бүтээгдэхүүний талаар асууж байгаа нь сонсогдоно.\nТүүний хэрэглэж болох хүнс аль нь болох вэ?',
            Myanmar: 'အမျိုးသားသည်စတိုးဆိုင်တွင်ဆိုင်ဝန်ထမ်းအားကုန်ပစ္စည်းနှင့်ပတ်သက်ပြီးမေးနေသည်ကိုကြားရလိမ့်မည်။\nအမျိုးသားသုံးဆောင်နိုင်သောအရာသည် ဘာဖြစ်သနည်း။',
            Nepali: 'तपाईंले एक पुरुषले कम्बिनीको कर्मचारीलाई सामानबारे सोधिरहेको कुराकानी सुन्नुहुनेछ।\nकुन कुरा त्यो पुरुषले खान सक्छ?',
            Thai: 'คุณจะได้ยินผู้ชายคนหนึ่งกำลังถามพนักงานที่ร้านสะดวกซื้อเกี่ยวกับสินค้า\nสิ่งที่ผู้ชายคนนี้สามารถกิน/ดื่มได้คืออะไร',
          },
        },
      ],
      4: [
        {
          id: 'q4_1',
          questionMode: 'text_image',
          text: 'この お知らせを 見て、正しい ものを えらんでください。',
          textAlign: 'left',
          image: '',
          imagePosition: 'top',
          imageAlign: 'center',
          imageWidth: 80,
          optionCount: 3,
          optionType: 'text',
          options: ['日曜日も びょういんへ 行けます。', '土曜日の ごごは やすみです。', '毎日 9時から 5時までです。'],
          correctIndex: 1,
        },
      ],
    },
  };
}

export function formatDateTimeWib(ts?: number | null): string {
  const d = new Date(ts || Date.now());
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${yyyy}/${mm}/${dd} ${hh}:${min}`;
}

export function generateUniqueJpId(existingAccounts: VvipAccount[]): string {
  const existingIds = new Set(existingAccounts.map((a) => (a.jpId || '').toUpperCase()));
  let candidate = '';
  do {
    const random7Digits = Math.floor(1000000 + Math.random() * 9000000);
    candidate = `JP${random7Digits}`;
  } while (existingIds.has(candidate));
  return candidate;
}

export interface TextSegment {
  type: 'text' | 'underline' | 'blank';
  content: string;
}

export function parseQuestionTextSegments(
  str: string,
  allowRedUnderline = true
): TextSegment[] {
  if (!str) return [];
  if (!allowRedUnderline) {
    const cleaned = str
      .replace(/\[\[(.+?)\]\]/g, '$1')
      .replace(/[（(]\s*[）)]/g, '＿＿＿＿＿＿');
    return [{ type: 'text', content: cleaned }];
  }

  const segments: TextSegment[] = [];
  const tokenRegex = /\[\[(.+?)\]\]|[（(]\s*([^）)\s][^）)]*?)\s*[）)]|[（(]\s*[）)]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(str)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', content: str.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined) {
      segments.push({ type: 'underline', content: match[1] });
    } else if (match[2] !== undefined) {
      segments.push({ type: 'underline', content: match[2] });
    } else {
      segments.push({ type: 'blank', content: '＿＿＿＿＿＿' });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < str.length) {
    segments.push({ type: 'text', content: str.slice(lastIndex) });
  }

  return segments;
}
