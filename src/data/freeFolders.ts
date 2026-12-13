import { JftFolder, QuestionItem } from '../types/jft';

function svgToDataUri(svgString: string): string {
  const cleaned = (svgString || '').trim().replace(/\s+/g, ' ');
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(cleaned)}`;
}

export function generateFree50Folders(): JftFolder[] {
  const folderConfigs = [
    { title: 'Kutsushita', jp: 'くつした', kanji: '靴下', idWord: 'kaus kaki', cat: 'pakaian & benda harian', place: 'デパート', placeId: 'toserba', time: '午前9時', act: 'はきます', actId: 'memakai (kaus kaki)', item2: 'てぶくろ', item2Id: 'sarung tangan', antonym: 'ぬぎます', antonymId: 'melepas' },
    { title: 'Okimasu', jp: 'おきます', kanji: '起きます', idWord: 'bangun tidur', cat: 'aktivitas pagi', place: 'へや', placeId: 'kamar', time: '毎朝6時', act: 'おきます', actId: 'bangun tidur', item2: 'ねます', item2Id: 'tidur', antonym: 'ねます', antonymId: 'tidur' },
    { title: 'Kuroi', jp: 'くろい', kanji: '黒い', idWord: 'hitam', cat: 'warna & ciri benda', place: 'くつや', placeId: 'toko sepatu', time: 'きのう', act: 'かいました', actId: 'membeli', item2: 'しろい', item2Id: 'putih', antonym: 'しろい', antonymId: 'putih' },
    { title: 'Jitensha', jp: 'じてんしゃ', kanji: '自転車', idWord: 'sepeda', cat: 'transportasi', place: 'えきまえ', placeId: 'depan stasiun', time: 'まいにち', act: 'のります', actId: 'naik (sepeda)', item2: 'ちかてつ', item2Id: 'kereta bawah tanah', antonym: 'おります', antonymId: 'turun kendaraan' },
    { title: 'Saifu', jp: 'さいふ', kanji: '財布', idWord: 'dompet', cat: 'barang pribadi', place: 'かばんのなか', placeId: 'dalam tas', time: 'さっき', act: 'いれました', actId: 'memasukkan', item2: 'かぎ', item2Id: 'kunci', antonym: 'だしました', antonymId: 'mengeluarkan' },
    { title: 'Kudamono', jp: 'くだもの', kanji: '果物', idWord: 'buah-buahan', cat: 'makanan & belanja', place: 'スーパー', placeId: 'supermarket', time: 'ゆうがた', act: 'たべます', actId: 'makan', item2: 'やさい', item2Id: 'sayuran', antonym: 'のみます', antonymId: 'minum' },
    { title: 'Satsu', jp: 'さつ', kanji: '冊', idWord: 'satuan jilid buku', cat: 'angka & satuan hitung', place: 'ほんや', placeId: 'toko buku', time: 'しゅうまつ', act: 'かぞえます', actId: 'menghitung', item2: 'まい', item2Id: 'lembar', antonym: 'ほん', antonymId: 'batang' },
    { title: 'Ichigo', jp: 'いちご', kanji: '苺', idWord: 'stroberi', cat: 'buah & rasa manis', place: 'くだものや', placeId: 'toko buah', time: 'はる', act: 'あらいます', actId: 'mencuci', item2: 'みかん', item2Id: 'jeruk', antonym: 'すっぱい', antonymId: 'asam' },
    { title: 'Kuruma', jp: 'くるま', kanji: '車', idWord: 'mobil', cat: 'kendaraan jalan raya', place: 'ちゅうしゃじょう', placeId: 'tempat parkir', time: 'どようび', act: 'うんてんします', actId: 'menyetir', item2: 'トラック', item2Id: 'truk', antonym: 'とめます', antonymId: 'menghentikan' },
    { title: 'Basu', jp: 'バス', kanji: 'バス停', idWord: 'bus / halte bus', cat: 'transportasi umum', place: 'バスてい', placeId: 'halte bus', time: 'あさ7時半', act: 'まちます', actId: 'menunggu', item2: 'タクシー', item2Id: 'taksi', antonym: 'しゅっぱつします', antonymId: 'berangkat' },
    { title: 'Kouen', jp: 'こうえん', kanji: '公園', idWord: 'taman kota', cat: 'tempat rekreasi', place: 'こうえん', placeId: 'taman', time: 'にちようび', act: 'さんぽします', actId: 'berjalan-jalan', item2: 'ひろば', item2Id: 'alun-alun', antonym: 'しずか', antonymId: 'tenang' },
    { title: 'Tana', jp: 'たな', kanji: '棚', idWord: 'rak penyimpanan', cat: 'perabot rumah', place: 'だいどころ', placeId: 'dapur', time: 'いま', act: 'ならべます', actId: 'menyusun', item2: 'つくえ', item2Id: 'meja tulis', antonym: 'かたづけます', antonymId: 'membereskan' },
    { title: 'Okaasan', jp: 'おかあさん', kanji: 'お母さん', idWord: 'ibu', cat: 'keluarga', place: 'リビング', placeId: 'ruang keluarga', time: 'ばんごはんのとき', act: 'はなします', actId: 'berbicara', item2: 'おねえさん', item2Id: 'kakak perempuan', antonym: 'おとうさん', antonymId: 'ayah' },
    { title: 'Chichi', jp: 'ちち', kanji: '父', idWord: 'ayah (sendiri)', cat: 'anggota keluarga', place: 'かいしゃ', placeId: 'perusahaan', time: 'へいじつ', act: 'はたらきます', actId: 'bekerja', item2: 'あに', item2Id: 'kakak laki-laki', antonym: 'はは', antonymId: 'ibu (sendiri)' },
    { title: 'Kagi', jp: 'かぎ', kanji: '鍵', idWord: 'kunci', cat: 'keamanan rumah', place: 'げんかん', placeId: 'pintu masuk', time: 'でかけるまえ', act: 'しめます', actId: 'mengunci', item2: 'まど', item2Id: 'jendela', antonym: 'あけます', antonymId: 'membuka' },
    { title: 'Toire', jp: 'トイレ', kanji: 'お手洗い', idWord: 'toilet / kamar kecil', cat: 'fasilitas umum', place: '1かいのろうか', placeId: 'koridor lantai 1', time: 'きゅうけいじかん', act: 'つかいます', actId: 'menggunakan', item2: 'エレベーター', item2Id: 'lift', antonym: 'でぐち', antonymId: 'pintu keluar' },
    { title: 'Doubutsu', jp: 'どうぶつ', kanji: '動物', idWord: 'hewan / kebun binatang', cat: 'alam & hewan', place: 'どうぶつえん', placeId: 'kebun binatang', time: 'やすみのひ', act: 'みます', actId: 'melihat', item2: 'とり', item2Id: 'burung', antonym: 'しょくぶつ', antonymId: 'tumbuhan' },
    { title: 'Hakubutsukan', jp: 'はくぶつかん', kanji: '博物館', idWord: 'museum sejarah', cat: 'budaya & wisata', place: 'はくぶつかん', placeId: 'museum', time: 'ごご2時', act: 'けんがくします', actId: 'berkunjung belajar', item2: 'びじゅつかん', item2Id: 'museum seni', antonym: 'にゅうじょう', antonymId: 'masuk gedung' },
    { title: 'Karada', jp: 'からだ', kanji: '体', idWord: 'tubuh / kesehatan badan', cat: 'kesehatan & olahraga', place: 'ジム', placeId: 'tempat fitness', time: 'しゅうに2かい', act: 'うごかします', actId: 'menggerakkan', item2: 'あたま', item2Id: 'kepala', antonym: 'げんき', antonymId: 'sehat' },
    { title: 'Sakana', jp: 'さかな', kanji: '魚', idWord: 'ikan', cat: 'lauk & pasar', place: 'さかなや', placeId: 'toko ikan', time: 'きょうのゆうがた', act: 'やきます', actId: 'membakar/memanggang', item2: 'にく', item2Id: 'daging', antonym: 'なま', antonymId: 'mentah' },
    { title: 'Tamago', jp: 'たまご', kanji: '卵', idWord: 'telur', cat: 'bahan masakan', place: 'れいぞうこ', placeId: 'kulkas', time: 'あさごはん', act: 'ゆでます', actId: 'merebus', item2: 'ぎゅうにゅう', item2Id: 'susu sapi', antonym: 'やきます', antonymId: 'menggoreng' },
    { title: 'Tabemasu', jp: 'たべます', kanji: '食べます', idWord: 'makan', cat: 'kata kerja makan', place: 'しょくどう', placeId: 'kantin', time: 'ひる12時', act: 'たべます', actId: 'makan', item2: 'つくります', item2Id: 'memasak', antonym: 'のこします', antonymId: 'menyisakan' },
    { title: 'Nomimasu', jp: 'のみます', kanji: '飲みます', idWord: 'minum', cat: 'kata kerja minum', place: 'きっさてん', placeId: 'kedai kopi', time: 'しごとのあと', act: 'のみます', actId: 'minum', item2: 'いれます', item2Id: 'menyeduh', antonym: 'こぼします', antonymId: 'menumpahkan' },
    { title: 'Atarashii', jp: 'あたらしい', kanji: '新しい', idWord: 'baru', cat: 'kata sifat-i', place: 'でんきや', placeId: 'toko elektronik', time: 'せんげつ', act: 'えらびます', actId: 'memilih', item2: 'ふるい', item2Id: 'lama/usang', antonym: 'ふるい', antonymId: 'lama' },
    { title: 'Furui', jp: 'ふるい', kanji: '古い', idWord: 'lama / kuno', cat: 'bangunan & benda tua', place: 'おてら', placeId: 'kuil Buddha', time: 'むかしから', act: 'のこっています', actId: 'masih tersisa', item2: 'しんしい', item2Id: 'bersih/baru', antonym: 'あたらしい', antonymId: 'baru' },
    { title: 'Kaimono', jp: 'かいもの', kanji: '買い物', idWord: 'berbelanja', cat: 'aktivitas belanja', place: 'しょうてんがい', placeId: 'pusat perbelanjaan', time: 'どようびのごご', act: 'します', actId: 'melakukan', item2: 'さんぽ', item2Id: 'jalan santai', antonym: 'うります', antonymId: 'menjual' },
    { title: 'Byouin', jp: 'びょういん', kanji: '病院', idWord: 'rumah sakit', cat: 'medis & kesehatan', place: 'びょういん', placeId: 'rumah sakit', time: 'ねつがあるとき', act: 'いきます', actId: 'pergi', item2: 'くすりや', item2Id: 'apotek', antonym: 'たいいん', antonymId: 'keluar RS' },
    { title: 'Ryokou', jp: 'りょこう', kanji: '旅行', idWord: 'wisata / perjalanan', cat: 'liburan', place: 'きょうと', placeId: 'Kyoto', time: 'なつやすみ', act: 'けいかくします', actId: 'merencanakan', item2: 'しゅっちょう', item2Id: 'dinas kerja', antonym: 'きこく', antonymId: 'pulang negara' },
    { title: 'Shigoto', jp: 'しごと', kanji: '仕事', idWord: 'pekerjaan', cat: 'dunia kerja', place: 'こうじょう', placeId: 'pabrik', time: 'あさ8時から', act: 'はじめます', actId: 'memulai', item2: 'かいぎ', item2Id: 'rapat', antonym: 'きゅうけい', antonymId: 'istirahat' },
    { title: 'Gakkou', jp: 'がっこう', kanji: '学校', idWord: 'sekolah', cat: 'pendidikan', place: 'きょうしつ', placeId: 'ruang kelas', time: 'げつようび', act: 'べんきょうします', actId: 'belajar', item2: 'だいがく', item2Id: 'universitas', antonym: 'そつぎょう', antonymId: 'lulus' },
    { title: 'Tenki', jp: 'てんき', kanji: '天気', idWord: 'cuaca', cat: 'alam & prakiraan', place: 'テレビのニュース', placeId: 'berita TV', time: 'あしたのあさ', act: 'しらべます', actId: 'mengecek', item2: 'きおん', item2Id: 'suhu udara', antonym: 'はれ', antonymId: 'cerah' },
    { title: 'Densha', jp: 'でんしゃ', kanji: '電車', idWord: 'kereta listrik', cat: 'transportasi rel', place: '2ばんせんのホーム', placeId: 'peron jalur 2', time: 'つうきんじかん', act: 'のりかえます', actId: 'ganti kereta/transit', item2: 'しんかんせん', item2Id: 'shinkansen', antonym: 'しゅうでん', antonymId: 'kereta terakhir' },
    { title: 'Yuubinkyoku', jp: 'ゆうびんきょく', kanji: '郵便局', idWord: 'kantor pos', cat: 'layanan publik', place: 'ゆうびんきょく', placeId: 'kantor pos', time: 'ひるやすみ', act: 'おくります', actId: 'mengirim paket', item2: 'ぎんこう', item2Id: 'bank', antonym: 'うけとります', antonymId: 'menerima' },
    { title: 'Ginkou', jp: 'ぎんこう', kanji: '銀行', idWord: 'bank', cat: 'keuangan', place: 'ぎんこうのまどぐち', placeId: 'loket bank', time: 'ごぜん10時', act: 'おろします', actId: 'menarik uang', item2: 'ATM', item2Id: 'mesin ATM', antonym: 'あずけます', antonymId: 'menabung' },
    { title: 'Toshokan', jp: 'としょかん', kanji: '図書館', idWord: 'perpustakaan', cat: 'membaca & belajar', place: 'としょかん', placeId: 'perpustakaan', time: '2しゅうかん', act: 'かります', actId: 'meminjam buku', item2: 'ほんや', item2Id: 'toko buku', antonym: 'かえします', antonymId: 'mengembalikan' },
    { title: 'Ongaku', jp: 'おんがく', kanji: '音楽', idWord: 'musik', cat: 'hobi & seni', place: 'コンサートホール', placeId: 'gedung konser', time: 'よる7時', act: 'ききます', actId: 'mendengarkan', item2: 'えいが', item2Id: 'film', antonym: 'うたいます', antonymId: 'menyanyi' },
    { title: 'Eiga', jp: 'えいが', kanji: '映画', idWord: 'film / bioskop', cat: 'hiburan', place: 'えいがかん', placeId: 'bioskop', time: 'きんようびのよる', act: 'みます', actId: 'menonton', item2: 'テレビ', item2Id: 'televisi', antonym: 'はじまります', antonymId: 'mulai' },
    { title: 'Kisetsu', jp: 'きせつ', kanji: '季節', idWord: 'musim', cat: '4 musim Jepang', place: 'にほん', placeId: 'Jepang', time: 'はる・なつ・あき・ふゆ', act: 'かわります', actId: 'berganti', item2: 'てんき', item2Id: 'cuaca', antonym: 'すずしい', antonymId: 'sejuk' },
    { title: 'Matsuri', jp: 'まつり', kanji: '祭り', idWord: 'festival tradisional', cat: 'acara budaya', place: 'じんじゃ', placeId: 'kuil Shinto', time: '8がつ', act: 'おどります', actId: 'menari bersama', item2: 'はなび', item2Id: 'kembang api', antonym: 'にぎやか', antonymId: 'ramai' },
    { title: 'Ryouri', jp: 'りょうり', kanji: '料理', idWord: 'masakan', cat: 'dapur & kuliner', place: 'りょうりきょうしつ', placeId: 'kelas memasak', time: 'しゅうまつ', act: 'ならいます', actId: 'belajar memasak', item2: 'おかし', item2Id: 'kue/camilan', antonym: 'あまい', antonymId: 'manis' },
    { title: 'Kenkou', jp: 'けんこう', kanji: '健康', idWord: 'kesehatan', cat: 'gaya hidup sehat', place: 'けんこうしんだん', placeId: 'pemeriksaan kesehatan', time: 'まいとし', act: 'ちゅういします', actId: 'menjaga/memperhatikan', item2: 'うんどう', item2Id: 'olahraga', antonym: 'びょうき', antonymId: 'sakit' },
    { title: 'Kaisha', jp: 'かいしゃ', kanji: '会社', idWord: 'perusahaan / kantor', cat: 'tempat kerja', place: 'かいしゃのうけつけ', placeId: 'resepsionis kantor', time: 'あさ8時50分', act: 'つきます', actId: 'tiba di kantor', item2: 'こうじょう', item2Id: 'pabrik', antonym: 'たいしゃ', antonymId: 'pulang kerja' },
    { title: 'Denwa', jp: 'でんわ', kanji: '電話', idWord: 'telepon', cat: 'komunikasi', place: 'じむしょ', placeId: 'ruang kantor', time: 'いそぐとき', act: 'かけます', actId: 'menelepon', item2: 'メール', item2Id: 'email', antonym: 'きります', antonymId: 'menutup telepon' },
    { title: 'Tegami', jp: 'てがみ', kanji: '手紙', idWord: 'surat', cat: 'surat-menyurat', place: 'ポスト', placeId: 'kotak pos', time: 'たんじょうび', act: 'かきます', actId: 'menulis surat', item2: 'はがき', item2Id: 'kartu pos', antonym: 'とどきます', antonymId: 'sampai' },
    { title: 'Kuukou', jp: 'くうこう', kanji: '空港', idWord: 'bandara', cat: 'penerbangan', place: 'くうこうのロビー', placeId: 'lobi bandara', time: 'しゅっぱつ2時間まえ', act: 'とうちゃくします', actId: 'tiba di bandara', item2: 'みなと', item2Id: 'pelabuhan', antonym: 'しゅっぱつ', antonymId: 'keberangkatan' },
    { title: 'Onsen', jp: 'おんせん', kanji: '温泉', idWord: 'pemandian air panas', cat: 'wisata Jepang', place: 'おんせんりょかん', placeId: 'penginapan onsen', time: 'ふゆやすみ', act: 'はいります', actId: 'berendam', item2: 'プール', item2Id: 'kolam renang', antonym: 'あたたかい', antonymId: 'hangat' },
    { title: 'Yama', jp: 'やま', kanji: '山', idWord: 'gunung', cat: 'alam & pendakian', place: 'ふじさん', placeId: 'Gunung Fuji', time: 'なつ', act: 'のぼります', actId: 'mendaki', item2: 'かわ', item2Id: 'sungai', antonym: 'たかい', antonymId: 'tinggi' },
    { title: 'Umi', jp: 'うみ', kanji: '海', idWord: 'laut / pantai', cat: 'wisata pantai', place: 'すなはま', placeId: 'pantai berpasir', time: 'あついひ', act: 'およぎます', actId: 'berenang', item2: 'みずうみ', item2Id: 'danau', antonym: 'ひろい', antonymId: 'luas' },
    { title: 'Tokei', jp: 'とけい', kanji: '時計', idWord: 'jam', cat: 'waktu & benda', place: 'かべ', placeId: 'dinding', time: 'いまなんじか', act: 'みます', actId: 'melihat waktu', item2: 'カレンダー', item2Id: 'kalender', antonym: 'はやい', antonymId: 'cepat' },
    { title: 'Megane', jp: 'めがね', kanji: '眼鏡', idWord: 'kacamata', cat: 'aksesoris & penglihatan', place: 'ほんをよむとき', placeId: 'saat membaca buku', time: 'まいにち', act: 'かけます', actId: 'memakai (kacamata)', item2: 'ぼうし', item2Id: 'topi', antonym: 'はずします', antonymId: 'melepas' },
  ];

  const buildPureVisualSvg = (vocabIndex: number, colorSeed = 0) => {
    const palettes = [
      { bg: '#EFF6FF', main: '#2563EB', sub: '#93C5FD' },
      { bg: '#FEF2F2', main: '#DC2626', sub: '#FCA5A5' },
      { bg: '#F0FDF4', main: '#16A34A', sub: '#86EFAC' },
      { bg: '#FFFBEB', main: '#D97706', sub: '#FDE68A' },
      { bg: '#FAF5FF', main: '#7E22CE', sub: '#D8B4FE' },
      { bg: '#ECFEFF', main: '#0891B2', sub: '#67E8F9' },
      { bg: '#FFF1F2', main: '#E11D48', sub: '#FDA4AF' },
      { bg: '#F7FEE7', main: '#65A30D', sub: '#BEF264' },
    ];
    const pal = palettes[(vocabIndex + colorSeed) % palettes.length];
    const v = ((vocabIndex % 15) + 15) % 15;
    const variantAngle = ((colorSeed % 5) - 2) * 4;
    const badgeX = 24 + ((colorSeed * 37) % 165);
    const badgeY = 20 + ((colorSeed * 19) % 24);
    const decorShapes = [
      `<circle cx="${badgeX}" cy="${badgeY}" r="5" fill="${pal.sub}" opacity="0.85"/>`,
      `<rect x="${badgeX}" y="${badgeY}" width="10" height="10" rx="2" fill="${pal.sub}" opacity="0.85"/>`,
      `<polygon points="${badgeX},${badgeY - 6} ${badgeX + 6},${badgeY + 5} ${badgeX - 6},${badgeY + 5}" fill="${pal.sub}" opacity="0.85"/>`,
      `<line x1="18" y1="${badgeY}" x2="46" y2="${badgeY}" stroke="${pal.sub}" stroke-width="3" stroke-linecap="round"/>`,
    ];
    const folderUniqueAccent = decorShapes[colorSeed % decorShapes.length];

    let graphic = '';
    if (v === 0) {
      graphic = `<path d="M84 36 H118 V92 C118 106, 134 112, 154 112 C164 112, 170 120, 168 128 C166 136, 156 138, 142 138 L94 134 C84 132, 84 122, 84 110 Z" fill="${pal.main}" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round"/><rect x="84" y="36" width="34" height="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>`;
    } else if (v === 1) {
      graphic = `<circle cx="84" cy="88" r="26" fill="#E0F2FE" stroke="#1E293B" stroke-width="3.5"/><circle cx="156" cy="88" r="26" fill="#E0F2FE" stroke="#1E293B" stroke-width="3.5"/><path d="M110 88 Q120 80 130 88" fill="none" stroke="#1E293B" stroke-width="3.5"/><line x1="42" y1="78" x2="58" y2="86" stroke="#1E293B" stroke-width="3"/><line x1="182" y1="86" x2="198" y2="78" stroke="#1E293B" stroke-width="3"/>`;
    } else if (v === 2) {
      graphic = `<rect x="64" y="52" width="112" height="72" rx="10" fill="${pal.main}" stroke="#1E293B" stroke-width="2.6"/><rect x="136" y="76" width="44" height="24" rx="6" fill="${pal.sub}" stroke="#1E293B" stroke-width="2.2"/><circle cx="150" cy="88" r="4.5" fill="#FACC15" stroke="#1E293B" stroke-width="1.6"/>`;
    } else if (v === 3) {
      graphic = `<circle cx="82" cy="86" r="22" fill="${pal.sub}" stroke="#1E293B" stroke-width="3"/><circle cx="82" cy="86" r="8" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/><rect x="104" y="81" width="76" height="10" rx="3" fill="${pal.main}" stroke="#1E293B" stroke-width="2"/><rect x="148" y="91" width="8" height="14" fill="${pal.main}" stroke="#1E293B" stroke-width="1.8"/><rect x="166" y="91" width="8" height="18" fill="${pal.main}" stroke="#1E293B" stroke-width="1.8"/>`;
    } else if (v === 4) {
      graphic = `<circle cx="120" cy="86" r="46" fill="#FFFFFF" stroke="${pal.main}" stroke-width="5"/><circle cx="120" cy="86" r="46" fill="none" stroke="#1E293B" stroke-width="2"/><line x1="120" y1="86" x2="120" y2="56" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round"/><line x1="120" y1="86" x2="144" y2="86" stroke="${pal.main}" stroke-width="3.2" stroke-linecap="round"/><circle cx="120" cy="86" r="4" fill="#1E293B"/>`;
    } else if (v === 5) {
      graphic = `<circle cx="72" cy="112" r="24" fill="none" stroke="#1E293B" stroke-width="3.2"/><circle cx="168" cy="112" r="24" fill="none" stroke="#1E293B" stroke-width="3.2"/><path d="M72 112 L104 68 L148 68 L118 112 Z" fill="none" stroke="${pal.main}" stroke-width="4.5" stroke-linejoin="round"/><line x1="142" y1="48" x2="168" y2="112" stroke="#1E293B" stroke-width="3"/><path d="M88 52 H112 M132 46 H152" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>`;
    } else if (v === 6) {
      graphic = `<rect x="52" y="58" width="136" height="58" rx="6" fill="#FEF3C7" stroke="#1E293B" stroke-width="2.4"/><line x1="146" y1="58" x2="146" y2="116" stroke="#1E293B" stroke-width="2" stroke-dasharray="4 3"/><line x1="68" y1="76" x2="130" y2="76" stroke="${pal.main}" stroke-width="3.5" stroke-linecap="round"/><line x1="68" y1="94" x2="116" y2="94" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/>`;
    } else if (v === 7) {
      graphic = `<rect x="62" y="54" width="116" height="78" rx="12" fill="${pal.main}" stroke="#1E293B" stroke-width="2.6"/><path d="M96 54 V40 C96 32, 144 32, 144 40 V54" fill="none" stroke="#1E293B" stroke-width="3.2"/><rect x="108" y="84" width="24" height="18" rx="4" fill="#FACC15" stroke="#1E293B" stroke-width="2"/>`;
    } else if (v === 8) {
      graphic = `<rect x="64" y="68" width="66" height="28" rx="14" fill="${pal.main}" stroke="#1E293B" stroke-width="2.4" transform="rotate(-22 97 82)"/><circle cx="154" cy="96" r="18" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.4"/><line x1="140" y1="96" x2="168" y2="96" stroke="#64748B" stroke-width="2"/>`;
    } else if (v === 9) {
      graphic = `<rect x="54" y="54" width="96" height="52" rx="4" fill="#DCFCE7" stroke="#1E293B" stroke-width="2.2"/><circle cx="156" cy="98" r="20" fill="#FACC15" stroke="#1E293B" stroke-width="2.4"/><circle cx="156" cy="98" r="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/><circle cx="126" cy="112" r="16" fill="#E2E8F0" stroke="#1E293B" stroke-width="2.2"/>`;
    } else if (v === 10) {
      graphic = `<polygon points="50,48 96,38 144,48 190,38 190,126 144,136 96,126 50,136" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round"/><path d="M64 102 Q108 72 174 88" fill="none" stroke="${pal.main}" stroke-width="3.5"/><circle cx="122" cy="70" r="10" fill="#EF4444" stroke="#1E293B" stroke-width="2"/>`;
    } else if (v === 11) {
      graphic = `<rect x="58" y="40" width="124" height="92" rx="4" fill="#F8FAFC" stroke="#1E293B" stroke-width="2.4"/><rect x="72" y="54" width="44" height="32" fill="${pal.sub}" stroke="#1E293B" stroke-width="1.6"/><line x1="126" y1="58" x2="168" y2="58" stroke="#1E293B" stroke-width="2.5"/><line x1="126" y1="72" x2="168" y2="72" stroke="#64748B" stroke-width="2"/><line x1="72" y1="100" x2="168" y2="100" stroke="#64748B" stroke-width="2"/><line x1="72" y1="114" x2="152" y2="114" stroke="#64748B" stroke-width="2"/>`;
    } else if (v === 12) {
      graphic = `<rect x="60" y="38" width="120" height="98" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/><rect x="72" y="48" width="96" height="66" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.6"/><polygon points="76,114 114,68 152,114" fill="${pal.main}"/><circle cx="148" cy="66" r="9" fill="#FACC15"/>`;
    } else if (v === 13) {
      graphic = `<rect x="54" y="48" width="132" height="82" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/><polyline points="54,50 120,94 186,50" fill="none" stroke="${pal.main}" stroke-width="2.8" stroke-linejoin="round"/><rect x="156" y="58" width="18" height="22" fill="${pal.sub}" stroke="#1E293B" stroke-width="1.4"/>`;
    } else {
      graphic = `<path d="M56 84 C56 42, 184 42, 184 84 Z" fill="${pal.main}" stroke="#1E293B" stroke-width="2.5"/><path d="M120 84 V126 C120 136, 106 136, 106 126" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>`;
    }

    return svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 165"><rect x="6" y="6" width="228" height="153" rx="12" fill="${pal.bg}" stroke="#CBD5E1" stroke-width="1.5"/>${folderUniqueAccent}<g transform="rotate(${variantAngle} 120 85)">${graphic}</g></svg>`);
  };

  const buildUniqueDokkaiSvg = (
    folderIdx: number,
    docType: number,
    cfg: (typeof folderConfigs)[number],
    nextCfg: (typeof folderConfigs)[number],
    altCfg: (typeof folderConfigs)[number]
  ) => {
    const headers = ['#1D4ED8', '#047857', '#7E22CE', '#B45309', '#BE123C', '#0F766E', '#4338CA', '#15803D'];
    const hdrCol = headers[(folderIdx + docType) % headers.length];
    const dayNames = ['月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日', '日曜日'];
    const d1 = dayNames[folderIdx % dayNames.length];
    const d2 = dayNames[(folderIdx + 2) % dayNames.length];
    const dAlt1 = dayNames[(folderIdx + 1) % dayNames.length];
    const dAlt2 = dayNames[(folderIdx + 3) % dayNames.length];
    const dTrash1 = dayNames[(folderIdx + 4) % dayNames.length];
    const dTrash2 = dayNames[(folderIdx + 6) % dayNames.length];
    const feeVal = 500 + ((folderIdx + docType) % 8) * 250;
    const roomNo = 101 + folderIdx * 3 + docType;
    const startHour = 9 + (folderIdx % 4);
    const endHour = startHour + 3;

    let titleJp = '';
    let line1 = '';
    let line2 = '';
    let line3 = '';
    let noteJp = '';

    const kind = docType % 8;
    if (kind === 0) {
      titleJp = `【メール】${cfg.place} イベントのお知らせ`;
      line1 = `日時：${d1} 午前${startHour}:00〜${endHour}:00（${roomNo}号室）`;
      line2 = `参加費：${feeVal}円`;
      line3 = `持ち物：筆記用具・飲み物`;
      noteJp = `※参加したい 人は、${d2}までに 受付へ 連絡して ください。`;
    } else if (kind === 1) {
      titleJp = `【お知らせ】${nextCfg.place} 設備点検について`;
      line1 = `点検日：${dAlt1} 午前9:00〜午後4:00`;
      line2 = `点検の あいだは、${nextCfg.place}を 使う ことが できません。`;
      line3 = `前の 日に 自分の 荷物を 持って帰って ください。`;
      noteJp = `※質問は 管理人室へ お願いします。`;
    } else if (kind === 2) {
      titleJp = `${altCfg.place} 体験コースのご案内`;
      line1 = `開催日：毎週 ${d2} 午後1:30〜3:30`;
      line2 = `料金：会員 ${feeVal}円 ／ 一般 ${feeVal + 500}円`;
      line3 = `持ち物：タオル・飲み物（道具は 無料で 貸します）`;
      noteJp = `※定員になり次第、しめきります。`;
    } else if (kind === 3) {
      titleJp = `${cfg.place} 営業時間のご案内`;
      line1 = `月〜金：午前${startHour}:00〜午後6:00`;
      line2 = `${dAlt2}：午前9:00〜正午12:00（午後は 休み）`;
      line3 = `定休日：${dAlt1}・祝日`;
      noteJp = `※祝日の 次の 日は ふつうに 開きます。`;
    } else if (kind === 4) {
      titleJp = `【電話メモ】佐藤さんへ（鈴木より）`;
      line1 = `${nextCfg.place}の 山田さんから 電話が ありました。`;
      line2 = `あしたの 打ち合わせの 時間が 午後2時から 午後4時に 変わりました。`;
      line3 = `場所は 3階の 会議室のままです。`;
      noteJp = `※確認したら、山田さんに メールを 送って ください。`;
    } else if (kind === 5) {
      titleJp = `【特別割引クーポン】${cfg.place}`;
      line1 = `2,000円以上の お買い物で 300円引き！`;
      line2 = `対象売り場：${cfg.kanji}・${altCfg.kanji} コーナー`;
      line3 = `※食料品と 飲み物には 使えません。`;
      noteJp = `※お会計の まえに レジで 見せて ください。`;
    } else if (kind === 6) {
      titleJp = `アパートの ゴミの 出し方（大切）`;
      line1 = `・もえるゴミ：${dTrash1}・${dTrash2}の 朝8時まで`;
      line2 = `・ペットボトルと 缶：水曜日の 朝8時までに 青いカゴへ 入れてください`;
      line3 = `・大きな 荷物（こわれた 自転車など）は 連絡が 必要です`;
      noteJp = `※ルールを まもって きれいに 使いましょう。`;
    } else {
      titleJp = `地域 にほんご教室 参加者募集`;
      line1 = `日時：毎週 ${d1} 午後6:30〜8:00`;
      line2 = `授業料：無料（テキスト代だけ ${feeVal}円 かかります）`;
      line3 = `場所：${nextCfg.place} 2階 学習室`;
      noteJp = `※見学したい 人は、まず ${nextCfg.place}の 窓口で 名前を 書いてください。`;
    }

    return svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 245"><rect x="6" y="6" width="528" height="233" rx="8" fill="#FFFFFF" stroke="#334155" stroke-width="2"/><rect x="6" y="6" width="528" height="44" rx="8" fill="${hdrCol}"/><rect x="6" y="38" width="528" height="12" fill="${hdrCol}"/><text x="24" y="34" font-family="'Noto Sans JP', sans-serif" font-weight="700" font-size="16" fill="#FFFFFF">${titleJp}</text><text x="24" y="82" font-family="'Noto Sans JP', sans-serif" font-weight="500" font-size="14.5" fill="#111827">${line1}</text><text x="24" y="116" font-family="'Noto Sans JP', sans-serif" font-weight="500" font-size="14.5" fill="#111827">${line2}</text><text x="24" y="150" font-family="'Noto Sans JP', sans-serif" font-weight="500" font-size="14.5" fill="#111827">${line3}</text><line x1="20" y1="174" x2="520" y2="174" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 3"/><text x="24" y="206" font-family="'Noto Sans JP', sans-serif" font-weight="700" font-size="14" fill="#B91C1C">${noteJp}</text></svg>`);
  };

  const generated: JftFolder[] = [];
  const usedQuestionTexts = new Set<string>();

  const makeUniqueQText = (primaryText: string, altText?: string) => {
    if (!usedQuestionTexts.has(primaryText)) {
      usedQuestionTexts.add(primaryText);
      return primaryText;
    }
    if (altText && !usedQuestionTexts.has(altText)) {
      usedQuestionTexts.add(altText);
      return altText;
    }
    const fallback = `${primaryText}\u200B`;
    usedQuestionTexts.add(fallback);
    return fallback;
  };

  const rotateOptionsWithAnswer = (correctOpt: string, dist1: string, dist2: string, seed: number) => {
    const pos = seed % 3;
    if (pos === 0) return { opts: [correctOpt, dist1, dist2], ans: 0 };
    if (pos === 1) return { opts: [dist1, correctOpt, dist2], ans: 1 };
    return { opts: [dist1, dist2, correctOpt], ans: 2 };
  };

  const dayNames = ['月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日', '日曜日'];

  for (let p = 0; p < 50; p++) {
    const packNum = String(p + 1).padStart(2, '0');
    const cfg = folderConfigs[p];
    const nextCfg = folderConfigs[(p + 7) % folderConfigs.length];
    const altCfg = folderConfigs[(p + 19) % folderConfigs.length];
    const prevCfg = folderConfigs[(p + 31) % folderConfigs.length];
    const fifthCfg = folderConfigs[(p + 41) % folderConfigs.length];
    const folderId = `free_pack_${packNum}`;

    const pictureVocabPool = [
      { idx: 0, jp: 'くつした', kanji: '靴下', id: 'kaus kaki', dJp: ['てぶくろ', 'ぼうし'], dKanji: ['手袋', '帽子'] },
      { idx: 1, jp: 'めがね', kanji: '眼鏡', id: 'kacamata', dJp: ['とけい', 'ゆびわ'], dKanji: ['時計', '指輪'] },
      { idx: 2, jp: 'さいふ', kanji: '財布', id: 'dompet', dJp: ['かばん', 'ふうとう'], dKanji: ['鞄', '封筒'] },
      { idx: 3, jp: 'かぎ', kanji: '鍵', id: 'kunci', dJp: ['はさみ', 'えんぴつ'], dKanji: ['鋏', '鉛筆'] },
      { idx: 4, jp: 'とけい', kanji: '時計', id: 'jam', dJp: ['かがみ', 'まど'], dKanji: ['鏡', '窓'] },
      { idx: 5, jp: 'じてんしゃ', kanji: '自転車', id: 'sepeda', dJp: ['ひこうき', 'でんしゃ'], dKanji: ['飛行機', '電車'] },
      { idx: 6, jp: 'きっぷ', kanji: '切符', id: 'tiket', dJp: ['はがき', 'めいし'], dKanji: ['葉書', '名刺'] },
      { idx: 7, jp: 'にもつ', kanji: '荷物', id: 'barang bawaan', dJp: ['ごみばこ', 'ほんだな'], dKanji: ['ゴミ箱', '本棚'] },
      { idx: 8, jp: 'くすり', kanji: '薬', id: 'obat', dJp: ['おかし', 'くだもの'], dKanji: ['お菓子', '果物'] },
      { idx: 9, jp: 'おつり', kanji: 'お釣り', id: 'uang kembalian', dJp: ['れしーと', 'さいふ'], dKanji: ['領収書', '財布'] },
      { idx: 10, jp: 'ちず', kanji: '地図', id: 'peta', dJp: ['じしょ', 'のーと'], dKanji: ['辞書', 'ノート'] },
      { idx: 11, jp: 'しんぶん', kanji: '新聞', id: 'koran', dJp: ['ざっし', 'てがみ'], dKanji: ['雑誌', '手紙'] },
      { idx: 12, jp: 'しゃしん', kanji: '写真', id: 'foto', dJp: ['えはがき', 'ぽすたー'], dKanji: ['絵葉書', 'ポスター'] },
      { idx: 13, jp: 'てがみ', kanji: '手紙', id: 'surat', dJp: ['きって', 'しんぶん'], dKanji: ['切手', '新聞'] },
      { idx: 14, jp: 'かさ', kanji: '傘', id: 'payung', dJp: ['くつ', 'こーと'], dKanji: ['靴', 'コート'] },
    ];

    const kanjiReadingPool = [
      { kanji: '病院', hira: 'びょういん', id: 'rumah sakit', dist: ['びよういん', 'びょうき'], ctx: 'ねつが ありますから、[[病院]] へ 行きます。' },
      { kanji: '図書館', hira: 'としょかん', id: 'perpustakaan', dist: ['としょうかん', 'としょしつ'], ctx: 'しゅうまつは [[図書館]] で 本を かります。' },
      { kanji: '郵便局', hira: 'ゆうびんきょく', id: 'kantor pos', dist: ['ゆうびんきよく', 'ゆびんきょく'], ctx: '[[郵便局]] で にもつを おくりました。' },
      { kanji: '空港', hira: 'くうこう', id: 'bandara', dist: ['くこう', 'こうくう'], ctx: 'ともだちを むかえに [[空港]] へ 行きます。' },
      { kanji: '駐車場', hira: 'ちゅうしゃじょう', id: 'tempat parkir', dist: ['ちゅしゃじょう', 'ちゅうしゃば'], ctx: 'スーパーの となりに 広い [[駐車場]] が あります。' },
      { kanji: '食堂', hira: 'しょくどう', id: 'kantin', dist: ['しょうくどう', 'しょくば'], ctx: 'ひるやすみに 会社の [[食堂]] で ごはんを 食べます。' },
      { kanji: '教室', hira: 'きょうしつ', id: 'ruang kelas', dist: ['きょしつ', 'きょうかい'], ctx: '午前9時に [[教室]] に あつまって ください。' },
      { kanji: '台所', hira: 'だいどころ', id: 'dapur', dist: ['たいどころ', 'だいしょ'], ctx: 'ははは [[台所]] で ばんごはんを つくって います。' },
      { kanji: '玄関', hira: 'げんかん', id: 'pintu masuk rumah', dist: ['けんかん', 'げんがん'], ctx: '[[玄関]] で くつを ぬいで ください。' },
      { kanji: '信号', hira: 'しんごう', id: 'lampu lalu lintas', dist: ['しんこう', 'じんごう'], ctx: 'つぎの [[信号]] を みぎに まがります。' },
      { kanji: '季節', hira: 'きせつ', id: 'musim', dist: ['きぜつ', 'きせち'], ctx: 'にほんには 四つの [[季節]] が あります。' },
      { kanji: '天気予報', hira: 'てんきよほう', id: 'prakiraan cuaca', dist: ['てんきよぼう', 'でんきよほう'], ctx: 'まいあさ テレビの [[天気予報]] を 見ます。' },
      { kanji: '宿題', hira: 'しゅくだい', id: 'pekerjaan rumah (PR)', dist: ['しゅくたい', 'じゅくだい'], ctx: 'ばんごはんの あとで にほんごの [[宿題]] を します。' },
      { kanji: '質問', hira: 'しつもん', id: 'pertanyaan', dist: ['しつぶん', 'じつもん'], ctx: 'わからない ことが あったら、[[質問]] して ください。' },
      { kanji: '練習', hira: 'れんしゅう', id: 'latihan', dist: ['れんしゅ', 'れいしゅう'], ctx: 'まいにち かいわの [[練習]] を して います。' },
      { kanji: '旅行', hira: 'りょこう', id: 'wisata / perjalanan', dist: ['りょうこう', 'りょこ'], ctx: 'なつやすみに かぞくと [[旅行]] に 行きます。' },
      { kanji: '買い物', hira: 'かいもの', id: 'berbelanja', dist: ['がいもの', 'かいぶつ'], ctx: 'どようびに えきの ちかくで [[買い物]] を します。' },
      { kanji: '料理', hira: 'りょうり', id: 'masakan', dist: ['りょり', 'りょうい'], ctx: 'わたしは にほんの [[料理]] を つくるのが すきです。' },
      { kanji: '音楽', hira: 'おんがく', id: 'musik', dist: ['おんらく', 'おんかく'], ctx: 'へやで 好きな [[音楽]] を ききながら 休みます。' },
      { kanji: '映画館', hira: 'えいがかん', id: 'bioskop', dist: ['えいかかん', 'えいがけん'], ctx: 'にちようびに ともだちと [[映画館]] へ 行きました。' },
      { kanji: '銀行', hira: 'ぎんこう', id: 'bank', dist: ['きんこう', 'ぎんごう'], ctx: 'ごぜん10時に [[銀行]] で おかねを おろします。' },
      { kanji: '警察', hira: 'けいさつ', id: 'kantor polisi', dist: ['けいさち', 'げいさつ'], ctx: 'みちに まよったら、[[警察]] で きいて ください。' },
      { kanji: '博物館', hira: 'はくぶつかん', id: 'museum', dist: ['はくぶっかん', 'ばくぶつかん'], ctx: 'きょうとで 古い [[博物館]] を けんがくしました。' },
      { kanji: '動物園', hira: 'どうぶつえん', id: 'kebun binatang', dist: ['どぶつえん', 'とうぶつえん'], ctx: 'こどもと いっしょに [[動物園]] へ 遊びに 行きます。' },
    ];

    const hiraganaToKanjiPool = [
      { hira: 'あたらしい', kanji: '新しい', id: 'baru', dist: ['親しい', '古い'], ctx: 'せんげつ [[あたらしい]] パソコンを 買いました。' },
      { hira: 'いそがしい', kanji: '忙しい', id: 'sibuk', dist: ['楽しい', '悲しい'], ctx: '今週は しごとが とても [[いそがしい]] です。' },
      { hira: 'すずしい', kanji: '涼しい', id: 'sejuk', dist: ['暖かい', '寒い'], ctx: 'あきに なって、まいにち [[すずしい]] ですね。' },
      { hira: 'あぶない', kanji: '危ない', id: 'berbahaya', dist: ['急ない', '悪い'], ctx: 'よるの くらくて せまい みちは [[あぶない]] です。' },
      { hira: 'べんり', kanji: '便利', id: 'praktis', dist: ['不便', '元気'], ctx: 'えきの まえに コンビニが あって [[べんり]] です。' },
      { hira: 'しずか', kanji: '静か', id: 'tenang / sepi', dist: ['賑やか', '綺麗'], ctx: 'この こうえんは いつも [[しずか]] で きれいです。' },
      { hira: 'ゆうめい', kanji: '有名', id: 'terkenal', dist: ['名前', '親切'], ctx: 'ここは さくらで [[ゆうめい]] な おてらです。' },
      { hira: 'しんせつ', kanji: '親切', id: 'ramah / baik hati', dist: ['大切', '特別'], ctx: 'にほんじんの せんせいは とても [[しんせつ]] です。' },
      { hira: 'うんてん', kanji: '運転', id: 'menyetir', dist: ['運動', '転勤'], ctx: 'ちちは まいにち くるまを [[うんてん]] します。' },
      { hira: 'うんどう', kanji: '運動', id: 'olahraga', dist: ['運転', '動物'], ctx: 'けんこうの ために まいあさ [[うんどう]] します。' },
      { hira: 'せんたく', kanji: '洗濯', id: 'mencuci pakaian', dist: ['掃除', '選択'], ctx: 'はれた ひに ふくを [[せんたく]] します。' },
      { hira: 'そうじ', kanji: '掃除', id: 'membersihkan ruangan', dist: ['洗濯', '食事'], ctx: 'にちようびの あさに へやを [[そうじ]] します。' },
      { hira: 'けっこん', kanji: '結婚', id: 'menikah', dist: ['家族', '約束'], ctx: 'らいげつ 会社の せんぱいが [[けっこん]] します。' },
      { hira: 'やくそく', kanji: '約束', id: 'janji', dist: ['予約', '束縛'], ctx: 'ともだちと えきで 会う [[やくそく]] が あります。' },
      { hira: 'よやく', kanji: '予約', id: 'reservasi / memesan', dist: ['約束', '予定'], ctx: 'ホテルと 新幹線の せきを [[よやく]] しました。' },
      { hira: 'あんない', kanji: '案内', id: 'memandu / informasi', dist: ['安全', '安心'], ctx: 'かいしゃの なかを [[あんない]] して もらいました。' },
      { hira: 'せつめい', kanji: '説明', id: 'penjelasan', dist: ['証明', '発明'], ctx: 'きかいの つかいかたを [[せつめい]] します。' },
      { hira: 'じゅんび', kanji: '準備', id: 'persiapan', dist: ['順番', '注意'], ctx: 'あしたの かいぎの [[じゅんび]] を します。' },
      { hira: 'へんじ', kanji: '返事', id: 'balasan / jawaban', dist: ['食事', '用事'], ctx: 'メールを おくりましたが、まだ [[へんじ]] が 来ません。' },
      { hira: 'きもち', kanji: '気持ち', id: 'perasaan', dist: ['持ち物', '気分'], ctx: 'あさの こうえんを あるくと [[きもち]] が いいです。' },
    ];

    const contextFillPool = [
      { sentence: 'あさ おきて すぐに （　）を みがきます。', ans: 'は', d1: 'め', d2: 'て', reason: 'Setelah bangun tidur, bagian tubuh yang disikat (みがきます) adalah gigi 「は」.' },
      { sentence: 'へやが くらいですから、（　）を つけて ください。', ans: 'でんき', d1: 'すいどう', d2: 'れいぞうこ', reason: 'Ketika ruangan gelap, yang dinyalakan adalah lampu/listrik 「でんき」.' },
      { sentence: 'あつい ときは、（　）を あけて かぜを いれます。', ans: 'まど', d1: 'たな', d2: 'いす', reason: 'Untuk memasukkan angin segar saat panas, yang dibuka adalah jendela 「まど」.' },
      { sentence: 'スーパーの レジで （　）を はらいます。', ans: 'おかね', d1: 'なまえ', d2: 'じかん', reason: 'Di kasir supermarket, yang dibayarkan adalah uang 「おかね」.' },
      { sentence: 'のどが かわいたので、つめたい （　）を のみます。', ans: 'みず', d1: 'パン', d2: 'ごはん', reason: 'Saat haus, yang diminum adalah air 「みず」.' },
      { sentence: 'おなかが すいたので、あたたかい （　）を たべます。', ans: 'おべんとう', d1: 'おちゃ', d2: 'ジュース', reason: 'Saat lapar, yang dimakan adalah bekal makanan 「おべんとう」.' },
      { sentence: 'しゃしんを とる ときは、こちらを （　）ください。', ans: 'みて', d1: 'きいて', d2: 'よんで', reason: 'Saat difoto, diminta melihat 「みて」 ke arah kamera.' },
      { sentence: 'えきで でんしゃを （　）、バスに のりかえます。', ans: 'おりて', d1: 'はいって', d2: 'すわって', reason: 'Turun dari kereta untuk pindah ke bus menggunakan kata kerja 「おりて」.' },
      { sentence: 'きょうは たんじょうびなので、ケーキに （　）を たてます。', ans: 'ろうそく', d1: 'えんぴつ', d2: 'はし', reason: 'Benda yang ditancapkan di atas kue ulang tahun adalah lilin 「ろうそく」.' },
      { sentence: 'てが よごれたので、せっけんで （　）ましょう。', ans: 'あらい', d1: 'みがき', d2: 'ふき', reason: 'Tangan yang kotor dicuci dengan sabun menggunakan kata kerja 「あらいましょう」.' },
      { sentence: 'かぜが つよいので、ぼうしが （　）しまいました。', ans: 'とんで', d1: 'おちて', d2: 'しんで', reason: 'Topi tertiup terbang oleh angin kencang dinyatakan dengan 「とんでしまいました」.' },
      { sentence: 'みずを こぼしたので、タオルで テーブルを （　）ください。', ans: 'ふいて', d1: 'きって', d2: 'おして', reason: 'Mengelap air tumpah di meja menggunakan kata kerja 「ふいてください」.' },
      { sentence: 'しおと （　）を まちがえて、コーヒーに いれて しまいました。', ans: 'さとう', d1: 'しょうゆ', d2: 'みそ', reason: 'Pasangan yang sering tertukar dengan garam 「しお」 untuk kopi adalah gula 「さとう」.' },
      { sentence: 'にもつが おおいので、たくはいびんで うちへ （　）。', ans: 'おくります', d1: 'かります', d2: 'かえします', reason: 'Mengirim barang lewat jasa ekspedisi ke rumah menggunakan 「おくります」.' },
      { sentence: 'あしたは テストが あるので、きょうは たくさん （　）します。', ans: 'べんきょう', d1: 'さんぽ', d2: 'りょこう', reason: 'Karena besok ada ujian, hari ini banyak belajar 「べんきょうします」.' },
      { sentence: 'えきの まえで ともだちを 15ふん （　）。', ans: 'まちました', d1: 'もちました', d2: 'たちました', reason: 'Menunggu teman di depan stasiun menggunakan 「まちました」.' },
      { sentence: 'ふゆは さむいので、あつい （　）を きます。', ans: 'セーター', d1: 'Tシャツ', d2: 'サンダル', reason: 'Pakaian hangat yang dikenakan saat musim dingin adalah sweter 「セーター」.' },
      { sentence: 'ごみを へらす ために、マイバッグを （　）かいものに いきます。', ans: 'もって', d1: 'きて', d2: 'はいて', reason: 'Membawa tas belanja sendiri menggunakan 「もって」.' },
      { sentence: 'かみを きりたいので、きょうの ごご （　）へ いきます。', ans: 'びよういん', d1: 'びょういん', d2: 'ほんや', reason: 'Tempat untuk memotong rambut adalah salon 「びよういん」.' },
      { sentence: '本を 3さつ （　）、2しゅうかんの あいだに かえします。', ans: 'かりて', d1: 'かして', d2: 'うって', reason: 'Meminjam buku di perpustakaan menggunakan 「かりて」.' },
      { sentence: 'でんしゃの なかでは、けいたいでんわで （　）ください。', ans: 'はなさないで', d1: 'はなして', d2: 'きかないで', reason: 'Aturan di dalam kereta adalah jangan menelepon/berbicara 「はなさないでください」.' },
      { sentence: 'くつが ぬれたので、げんかんで （　）います。', ans: 'かわかして', d1: 'ぬらして', d2: 'ひやして', reason: 'Sepatu yang basah dikeringkan menggunakan 「かわかしています」.' },
      { sentence: 'りんごの かわを ナイフで （　）たべます。', ans: 'むいて', d1: 'きって', d2: 'やいて', reason: 'Mengupas kulit apel menggunakan kata kerja 「むいて」.' },
      { sentence: 'はこが おもくて ひとりで （　）ことが できません。', ans: 'もちあげる', d1: 'みあげる', d2: 'たちあがる', reason: 'Mengangkat kotak berat ke atas menggunakan 「もちあげる」.' },
    ];

    const pic1 = pictureVocabPool[(p * 3) % pictureVocabPool.length];
    const pic2 = pictureVocabPool[(p * 3 + 1) % pictureVocabPool.length];
    const pic3 = pictureVocabPool[(p * 3 + 2) % pictureVocabPool.length];

    const kr1 = kanjiReadingPool[(p * 3) % kanjiReadingPool.length];
    const kr2 = kanjiReadingPool[(p * 3 + 1) % kanjiReadingPool.length];
    const kr3 = kanjiReadingPool[(p * 3 + 2) % kanjiReadingPool.length];

    const hk1 = hiraganaToKanjiPool[(p * 2) % hiraganaToKanjiPool.length];
    const hk2 = hiraganaToKanjiPool[(p * 2 + 1) % hiraganaToKanjiPool.length];

    const cf1 = contextFillPool[(p * 3) % contextFillPool.length];
    const cf2 = contextFillPool[(p * 3 + 1) % contextFillPool.length];
    const cf3 = contextFillPool[(p * 3 + 2) % contextFillPool.length];

    const synPool = [
      { s: 'きのうの テストは [[かんたん]] でした。', target: 'かんたん', ans: 'やさしい', d1: 'むずかしい', d2: 'いそがしい' },
      { s: 'この へやは とても [[きれい]] です。', target: 'きれい', ans: 'うつくしい', d1: 'きたない', d2: 'うるさい' },
      { s: 'えきの まえは いつも [[にぎやか]] です。', target: 'にぎやか', ans: 'ひとが おおい', d1: 'しずか', d2: 'さびしい' },
      { s: 'きょうは とても [[さむい]] ですね。', target: 'さむい', ans: 'つめたい', d1: 'あつい', d2: 'あたたかい' },
      { s: 'その はこは [[おもい]] ですか。', target: 'おもい', ans: 'かるくない', d1: 'ちいさい', d2: 'みじかい' },
      { s: 'あしたは しごとが [[やすみ]] です。', target: 'やすみ', ans: 'きゅうじつ', d1: 'ざんぎょう', d2: 'しゅっきん' },
      { s: 'ちかくの みせは [[やすい]] です。', target: 'やすい', ans: 'ねだんが ひくい', d1: 'たかい', d2: 'とおい' },
      { s: 'この みちは とても [[ひろい]] です。', target: 'ひろい', ans: 'おおきい', d1: 'せまい', d2: 'ほそい' },
    ];
    const sp = synPool[p % synPool.length];

    const antPool = [
      { word: 'あける', ans: 'しめる', d1: 'おきる', d2: 'すわる' },
      { word: 'のる', ans: 'おりる', d1: 'はいる', d2: 'わたる' },
      { word: 'はじまる', ans: 'おわる', d1: 'つづく', d2: 'やすむ' },
      { word: 'かう', ans: 'うる', d1: 'かす', d2: 'かりる' },
      { word: 'おおきい', ans: 'ちいさい', d1: 'ながい', d2: 'はやい' },
      { word: 'あつい', ans: 'さむい', d1: 'あまい', d2: 'からい' },
      { word: 'うえ', ans: 'した', d1: 'みぎ', d2: 'ひだり' },
      { word: 'いれる', ans: 'だす', d1: 'おく', d2: 'もつ' },
    ];
    const ap = antPool[p % antPool.length];

    const collocationSets = [
      ['ひきます', 'のみます', 'きます'],
      ['しめます', 'はきます', 'さします'],
      ['かぶります', 'のります', 'はきます'],
      ['きます', 'かぶります', 'あらいます'],
      ['たきます', 'はらいます', 'かぞえます'],
      ['します', 'ゆでます', 'あけます'],
      ['ひきます', 'かります', 'おろします'],
      ['いれます', 'うんてんします', 'さんぽします'],
    ];
    const chosenCol = collocationSets[(p + 1) % collocationSets.length];

    const usagePool = ['ちかてつ', 'おさら', 'はし', 'こっぷ', 'まくら', 'いす', 'れいぞうこ', 'かがみ'];
    const uw = usagePool[p % usagePool.length];
    const usageOptionsPool = [
      ['まいあさ ちかてつに のって かいしゃへ いきます。', 'あつい ちかてつを コップに いれて のみます。', 'くつしたの うえに ちかてつを はきます。'],
      ['ばんごはんの あとで おさらを あらいます。', 'つくえの うえで おさらを かいて おくります。', 'えきまで おさらに のって さんぽします。'],
      ['にほんじんは はしを つかって ごはんを たべます。', 'あめが ふったら、はしを さして でかけます。', 'かべに はしを かけて じかんを みます。'],
      ['つめたい ぎゅうにゅうを こっぷに いれて のみます。', 'れいぞうこに こっぷを いれて ひやします。', 'あしが さむいので こっぷを はきます。'],
      ['ねる ときは、やわらかい まくらを つかいます。', 'あさ おきて すぐに まくらを みがきます。', 'だいどころで やさいと まくらを きります。'],
      ['つかれたので、こうえんの いすに すわります。', 'きょうは てんきが いいので いすが はれます。', 'おなかが すいたので いすを たべます。'],
      ['ぎゅうにゅうと たまごを れいぞうこに いれます。', 'まいばん ねる まえに れいぞうこを あらいます。', 'げんかんの ドアに れいぞうこを しめます。'],
      ['あさ かみを とかす とき、かがみを みます。', '1000えん はらって、かがみを もらいました。', 'えきまで かがみに のって いきます。'],
    ];
    const uo = usageOptionsPool[p % usageOptionsPool.length];

    const s1: QuestionItem[] = [
      {
        id: `${folderId}_s1_1`,
        questionMode: 'text_image',
        text: makeUniqueQText('えを みて、ただしい ことばを えらんで ください。', 'えを みて、ただしい ものを えらんで ください。'),
        textAlign: 'left',
        image: buildPureVisualSvg(pic1.idx, p),
        imagePosition: 'bottom',
        imageAlign: 'center',
        imageWidth: 65,
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(pic1.jp, pic1.dJp[0], pic1.dJp[1], p + 1);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Lihatlah gambar dan pilihlah kata bahasa Jepang yang tepat sesuai gambar (${pic1.id}).`,
        explanation: `Gambar di atas adalah ${pic1.id}, dalam bahasa Jepang disebut 「${pic1.jp}」 (${pic1.kanji}).`,
        translations: { Indonesian: `Lihat gambar di bawah dan pilih kosakata bahasa Jepang yang tepat.`, English: `Look at the picture and select the correct Japanese word.` },
      },
      {
        id: `${folderId}_s1_2`,
        questionMode: 'text_image',
        text: makeUniqueQText('この えの ものは なんですか。', 'えの ものは にほんごで なんですか。'),
        textAlign: 'left',
        image: buildPureVisualSvg(pic2.idx, p + 3),
        imagePosition: 'bottom',
        imageAlign: 'center',
        imageWidth: 65,
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(pic2.jp, pic2.dJp[0], pic2.dJp[1], p + 2);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Benda pada gambar ini apa? (${pic2.id})`,
        explanation: `Benda pada gambar adalah ${pic2.id}, bahasa Jepangnya adalah 「${pic2.jp}」 (${pic2.kanji}).`,
        translations: { Indonesian: `Benda pada gambar ini disebut apa dalam bahasa Jepang?`, English: `What is the object shown in this picture?` },
      },
      {
        id: `${folderId}_s1_3`,
        questionMode: 'text_image',
        text: makeUniqueQText('えに あう かんじを えらんで ください。', 'えを みて、かんじを えらんで ください。'),
        textAlign: 'left',
        image: buildPureVisualSvg(pic3.idx, p + 6),
        imagePosition: 'bottom',
        imageAlign: 'center',
        imageWidth: 65,
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(pic3.kanji, pic3.dKanji[0], pic3.dKanji[1], p + 3);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Pilihlah kanji yang sesuai dengan gambar (${pic3.id}).`,
        explanation: `Gambar menunjukkan ${pic3.id} (${pic3.jp}), yang ditulis dengan kanji 「${pic3.kanji}」.`,
        translations: { Indonesian: `Pilihlah huruf Kanji yang sesuai dengan gambar.`, English: `Choose the Kanji character that matches the picture.` },
      },
      {
        id: `${folderId}_s1_4`,
        questionMode: 'text_image',
        text: makeUniqueQText(`${kr1.ctx}\n\nせんの ことばは どう よみますか。`, `${kr1.ctx}\n\n下線の ことばの よみかたを えらんで ください。`),
        textAlign: 'left',
        image: '',
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(kr1.hira, kr1.dist[0], kr1.dist[1], p + 4);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Bagaimana cara membaca kata yang digarisbawahi 「${kr1.kanji}」 (${kr1.id})?`,
        explanation: `Kanji 「${kr1.kanji}」 dibaca 「${kr1.hira}」 (${kr1.id}).`,
        translations: { Indonesian: `Pilih cara baca Hiragana yang tepat untuk kata 「${kr1.kanji}」.`, English: `Choose the correct Hiragana reading for 「${kr1.kanji}」.` },
      },
      {
        id: `${folderId}_s1_5`,
        questionMode: 'text_image',
        text: makeUniqueQText(`${kr2.ctx}\n\nせんの ことばは どう よみますか。`, `${kr2.ctx}\n\n「${kr2.kanji}」は どう よみますか。`),
        textAlign: 'left',
        image: '',
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(kr2.hira, kr2.dist[0], kr2.dist[1], p + 5);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Bagaimana cara membaca kata 「${kr2.kanji}」 (${kr2.id}) pada kalimat di atas?`,
        explanation: `Kanji 「${kr2.kanji}」 dibaca 「${kr2.hira}」 (${kr2.id}).`,
        translations: { Indonesian: `Pilih cara baca yang benar untuk Kanji 「${kr2.kanji}」.`, English: `Select the correct reading for 「${kr2.kanji}」.` },
      },
      {
        id: `${folderId}_s1_6`,
        questionMode: 'text_image',
        text: makeUniqueQText(`${kr3.ctx}\n\nせんの ことばは どう よみますか。`, `${kr3.ctx}\n\n下線の かんじは どう よみますか。`),
        textAlign: 'left',
        image: '',
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(kr3.hira, kr3.dist[0], kr3.dist[1], p + 6);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Bagaimana cara membaca kata yang digarisbawahi 「${kr3.kanji}」 (${kr3.id})?`,
        explanation: `Kanji 「${kr3.kanji}」 dibaca 「${kr3.hira}」 (${kr3.id}).`,
        translations: { Indonesian: `Pilih cara baca Hiragana yang tepat untuk 「${kr3.kanji}」.`, English: `Choose the correct reading for 「${kr3.kanji}」.` },
      },
      {
        id: `${folderId}_s1_7`,
        questionMode: 'text_image',
        text: makeUniqueQText(`${hk1.ctx}\n\nせんの ことばは かんじで どう かきますか。`, `${hk1.ctx}\n\n「${hk1.hira}」の かんじは どれですか。`),
        textAlign: 'left',
        image: '',
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(hk1.kanji, hk1.dist[0], hk1.dist[1], p + 7);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Bagaimana penulisan Kanji yang tepat untuk kata 「${hk1.hira}」 (${hk1.id})?`,
        explanation: `Kata 「${hk1.hira}」 (${hk1.id}) ditulis dengan Kanji 「${hk1.kanji}」.`,
        translations: { Indonesian: `Pilih penulisan Kanji yang benar untuk 「${hk1.hira}」.`, English: `Choose the correct Kanji for 「${hk1.hira}」.` },
      },
      {
        id: `${folderId}_s1_8`,
        questionMode: 'text_image',
        text: makeUniqueQText(`${hk2.ctx}\n\nせんの ことばは かんじで どう かきますか。`, `${hk2.ctx}\n\n下線の ことばの かんじを えらんで ください。`),
        textAlign: 'left',
        image: '',
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(hk2.kanji, hk2.dist[0], hk2.dist[1], p + 8);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Manakah huruf Kanji yang tepat untuk kata 「${hk2.hira}」 (${hk2.id})?`,
        explanation: `Kata 「${hk2.hira}」 (${hk2.id}) ditulis menggunakan Kanji 「${hk2.kanji}」.`,
        translations: { Indonesian: `Pilih huruf Kanji yang sesuai dengan 「${hk2.hira}」.`, English: `Select the matching Kanji for 「${hk2.hira}」.` },
      },
      {
        id: `${folderId}_s1_9`,
        questionMode: 'text_image',
        text: makeUniqueQText(`${cf1.sentence}`, `${cf1.sentence} `),
        textAlign: 'left',
        image: '',
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(cf1.ans, cf1.d1, cf1.d2, p + 9);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Kata apa yang tepat untuk mengisi bagian kosong pada kalimat tersebut?`,
        explanation: cf1.reason,
        translations: { Indonesian: `Pilih kosakata yang paling tepat untuk melengkapi kalimat.`, English: `Choose the best word to fill in the blank.` },
      },
      {
        id: `${folderId}_s1_10`,
        questionMode: 'text_image',
        text: makeUniqueQText(`${cf2.sentence}`, `${cf2.sentence} `),
        textAlign: 'left',
        image: '',
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(cf2.ans, cf2.d1, cf2.d2, p + 10);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Manakah kosakata yang tepat untuk melengkapi kalimat di atas?`,
        explanation: cf2.reason,
        translations: { Indonesian: `Pilih kosakata yang tepat untuk bagian yang kosong.`, English: `Select the appropriate word for the blank.` },
      },
      {
        id: `${folderId}_s1_11`,
        questionMode: 'text_image',
        text: makeUniqueQText(`${cf3.sentence}`, `${cf3.sentence} `),
        textAlign: 'left',
        image: '',
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(cf3.ans, cf3.d1, cf3.d2, p + 11);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Pilihlah kata yang paling cocok untuk mengisi bagian kosong.`,
        explanation: cf3.reason,
        translations: { Indonesian: `Pilih kata yang paling sesuai dengan konteks kalimat.`, English: `Choose the word that best fits the sentence context.` },
      },
      {
        id: `${folderId}_s1_12`,
        questionMode: 'text_image',
        text: makeUniqueQText(
          `${['ギター', 'ネクタイ', 'ぼうし', 'しゃつ', 'ごはん', 'スポーツ', 'ピアノ', 'おちゃ'][(p + 1) % 8]}を （　）。`,
          `${['ことば', 'うた', 'え', 'じ', 'せき', 'みち', 'ゆめ', 'こえ'][(p + 2) % 8]}を （　）。`
        ),
        textAlign: 'left',
        image: '',
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(chosenCol[0], chosenCol[1], chosenCol[2], p + 12);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Pilihlah kata kerja yang berpasangan tepat untuk melengkapi kalimat.`,
        explanation: `Kata kerja yang paling alami berpasangan dengan objek kalimat tersebut adalah pilihan yang tepat.`,
        translations: { Indonesian: `Pilih kata kerja yang paling tepat berpasangan dengan objek kalimat.`, English: `Select the verb that naturally pairs with the object.` },
      },
      {
        id: `${folderId}_s1_13`,
        questionMode: 'text_image',
        text: makeUniqueQText(`${sp.s}\n\nせんの ことばと おなじ いみの ものは どれですか。`, `${sp.s}\n\n「${sp.target}」と いみが にている ものは どれですか。`),
        textAlign: 'left',
        image: '',
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(sp.ans, sp.d1, sp.d2, p + 13);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Manakah kata atau ungkapan yang memiliki arti paling dekat dengan kata yang digarisbawahi?`,
        explanation: `Padanan makna yang sesuai untuk kata yang digarisbawahi pada kalimat di atas adalah jawaban yang dipilih.`,
        translations: { Indonesian: `Pilih kata yang memiliki makna sama dengan kata yang digarisbawahi.`, English: `Choose the word with the same meaning as the underlined word.` },
      },
      {
        id: `${folderId}_s1_14`,
        questionMode: 'text_image',
        text: makeUniqueQText(`「${ap.word}」の はんたいの いみの ことばは どれですか。`, `「${ap.word}」と はんたいの ことばを えらんで ください。`),
        textAlign: 'left',
        image: '',
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(ap.ans, ap.d1, ap.d2, p + 14);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Manakah lawan kata (antonim) yang tepat untuk kata tersebut?`,
        explanation: `Pasangan lawan kata (hantaigo) yang tepat adalah pilihan jawaban benar di atas.`,
        translations: { Indonesian: `Pilih lawan kata yang tepat untuk kosakata yang ditanyakan.`, English: `Select the opposite word (antonym) for the given word.` },
      },
      {
        id: `${folderId}_s1_15`,
        questionMode: 'text_image',
        text: makeUniqueQText(`「${uw}」の ただしい つかいかたは どれですか。`, `つぎの なかで 「${uw}」を ただしく つかって いる ぶんは どれですか。`),
        textAlign: 'left',
        image: '',
        optionCount: 3,
        optionType: 'text',
        ...(() => {
          const r = rotateOptionsWithAnswer(uo[0], uo[1], uo[2], p + 15);
          return { options: r.opts, correctIndex: r.ans };
        })(),
        meaning: `Arti Soal: Manakah kalimat yang menggunakan kosakata tersebut secara tepat dan alami?`,
        explanation: `Kalimat yang benar adalah kalimat yang memasangkan kata benda dengan kata kerja yang sesuai konteksnya.`,
        translations: { Indonesian: `Pilih kalimat yang menggunakan kosakata tersebut secara alami dan benar.`, English: `Choose the sentence that uses the target word correctly.` },
      },
    ];

    const buildHyogenSituationSvg = (sceneIdx: number, folderSeed = 0) => {
      const scene = sceneIdx % 5;
      const wallColors = ['#F0F9FF', '#FEFCE8', '#F5F3FF', '#ECFDF5', '#FFF1F2', '#F8FAFC'];
      const shirtColors = ['#2563EB', '#16A34A', '#7E22CE', '#D97706', '#E11D48', '#0891B2'];
      const bgCol = wallColors[(folderSeed + scene) % wallColors.length];
      const shirtCol = shirtColors[(folderSeed * 2 + scene) % shirtColors.length];
      const altShirtCol = shirtColors[(folderSeed * 2 + scene + 3) % shirtColors.length];
      const windowX = 18 + ((folderSeed * 29) % 190);

      if (scene === 0) {
        return svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 175"><rect x="6" y="6" width="268" height="163" rx="12" fill="${bgCol}" stroke="#CBD5E1" stroke-width="1.5"/><rect x="42" y="24" width="76" height="132" rx="4" fill="#FEF3C7" stroke="#92400E" stroke-width="2.5"/><circle cx="106" cy="92" r="4" fill="#92400E"/><path d="M126 62 L138 56 M128 74 L142 74" stroke="#0284C7" stroke-width="2.5" stroke-linecap="round"/><circle cx="176" cy="58" r="16" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/><path d="M154 148 L160 84 Q176 76 192 84 L198 148 Z" fill="${shirtCol}" stroke="#1E293B" stroke-width="2"/><path d="M160 96 L138 78" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/></svg>`);
      } else if (scene === 1) {
        return svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 175"><rect x="6" y="6" width="268" height="163" rx="12" fill="${bgCol}" stroke="#CBD5E1" stroke-width="1.5"/><rect x="${windowX}" y="18" width="44" height="32" rx="4" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/><circle cx="140" cy="48" r="16" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/><path d="M112 118 L120 72 Q140 64 160 72 L168 118 Z" fill="${shirtCol}" stroke="#1E293B" stroke-width="2"/><path d="M124 86 L140 94 L156 86" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="56" y="118" width="168" height="38" rx="6" fill="#D97706" stroke="#1E293B" stroke-width="2"/><path d="M96 118 A22 14 0 0 0 140 118 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/><line x1="154" y1="112" x2="196" y2="112" stroke="#78350F" stroke-width="3" stroke-linecap="round"/></svg>`);
      } else if (scene === 2) {
        return svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 175"><rect x="6" y="6" width="268" height="163" rx="12" fill="${bgCol}" stroke="#CBD5E1" stroke-width="1.5"/><circle cx="82" cy="54" r="15" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/><path d="M62 152 L68 78 Q82 72 96 78 L102 152 Z" fill="${shirtCol}" stroke="#1E293B" stroke-width="2"/><circle cx="202" cy="54" r="15" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/><path d="M182 152 L188 78 Q202 72 216 78 L222 152 Z" fill="${altShirtCol}" stroke="#1E293B" stroke-width="2"/><rect x="118" y="84" width="44" height="34" rx="5" fill="#F43F5E" stroke="#1E293B" stroke-width="2"/><line x1="140" y1="84" x2="140" y2="118" stroke="#FACC15" stroke-width="3"/><line x1="118" y1="101" x2="162" y2="101" stroke="#FACC15" stroke-width="3"/><path d="M96 94 L118 100 M186 94 L162 100" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/></svg>`);
      } else if (scene === 3) {
        return svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 175"><rect x="6" y="6" width="268" height="163" rx="12" fill="${bgCol}" stroke="#CBD5E1" stroke-width="1.5"/><circle cx="84" cy="58" r="15" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/><path d="M64 152 L70 82 Q84 76 98 82 L104 152 Z" fill="${shirtCol}" stroke="#1E293B" stroke-width="2"/><rect x="50" y="106" width="22" height="28" rx="4" fill="#92400E" stroke="#1E293B" stroke-width="1.8"/><path d="M100 92 L120 76" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/><rect x="152" y="108" width="84" height="44" rx="4" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/><rect x="172" y="82" width="38" height="26" rx="3" fill="#38BDF8" stroke="#1E293B" stroke-width="2"/><circle cx="218" cy="68" r="14" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/></svg>`);
      } else {
        return svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 175"><rect x="6" y="6" width="268" height="163" rx="12" fill="${bgCol}" stroke="#CBD5E1" stroke-width="1.5"/><circle cx="92" cy="58" r="15" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/><path d="M72 152 L78 82 Q92 76 106 82 L112 152 Z" fill="${shirtCol}" stroke="#1E293B" stroke-width="2"/><circle cx="188" cy="74" r="15" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/><path d="M168 152 L174 96 Q188 90 202 96 L208 152 Z" fill="${altShirtCol}" stroke="#1E293B" stroke-width="2"/><rect x="130" y="126" width="26" height="18" rx="3" fill="#FACC15" stroke="#1E293B" stroke-width="2" transform="rotate(-14 143 135)"/><path d="M174 112 L152 128" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/></svg>`);
      }
    };

    const uniqueKaiwaItems: {
      q: string;
      img?: string;
      opts: string[];
      ans: number;
      m: string;
      e: string;
    }[] = [
      { q: `A: ${cfg.place}まで どうやって 行きますか。\nB: ＿＿＿＿ 行きます。`, ...rotateOptionsWithAnswer('バスで', '歩いてに', 'タクシーを', p + 1), m: `A: Pergi ke ${cfg.placeId} naik apa? B: Pergi naik bus.`, e: 'Partikel 「で」 dipakai untuk menyatakan alat transportasi (バスで).' },
      { q: `きのうは 雨が ＿＿＿＿ ので、${nextCfg.place}へ 行きませんでした。`, ...rotateOptionsWithAnswer('つよかった', 'つよいです', 'つよくて', p + 2), m: `Karena kemarin hujan deras, saya tidak pergi ke ${nextCfg.placeId}.`, e: 'Sebelum 「ので」, kata sifat-i lampau menggunakan bentuk biasa 「つよかった」.' },
      { q: `えを みて、${cfg.place}の へやに はいる ときに いう ことばを えらんで ください。`, img: buildHyogenSituationSvg(0, p), ...rotateOptionsWithAnswer('しつれいします', 'ごちそうさまでした', 'おやすみなさい', p + 3), m: 'Gambar menunjukkan seseorang mengetuk pintu saat masuk ke ruangan orang lain/kantor. Ekspresi yang tepat adalah 「しつれいします」 (Permisi).', e: 'Saat masuk ke ruangan orang lain, ungkapan standar yang diucapkan adalah 「しつれいします」.' },
      { q: `にほんごが じょうずに ＿＿＿＿ ために、${altCfg.place}で べんきょうして います。`, ...rotateOptionsWithAnswer('なる', 'なった', 'なって', p + 4), m: `Supaya menjadi mahir berbahasa Jepang, saya belajar di ${altCfg.placeId}.`, e: 'Pola 「〜ために」 (supaya/demi) didahului kata kerja bentuk kamus 「なる」.' },
      { q: `えを みて、ごはんを たべる まえに いう ことばを えらんで ください。`, img: buildHyogenSituationSvg(1, p + 1), ...rotateOptionsWithAnswer('いただきます', 'ただいま', 'いらっしゃいませ', p + 5), m: 'Gambar menunjukkan seseorang hendak mulai makan di meja makan. Ekspresi sebelum makan adalah 「いただきます」.', e: 'Sebelum makan, orang Jepang mengucapkan 「いただきます」.' },
      { q: `A: すみません、${nextCfg.place}は どこですか。\nB: ＿＿＿＿。`, ...rotateOptionsWithAnswer('あちらの 建物の 2かいです', 'きのう 送りました', 'とても 便利です', p + 6), m: `A: Permisi, ${nextCfg.placeId} di mana? B: Di lantai 2 gedung sebelah sana.`, e: 'Menjawab lokasi tempat dengan menunjukkan arah dan lantai.' },
      { q: `${fifthCfg.place}の なかでは、おおきい こえで ＿＿＿＿ ください。`, ...rotateOptionsWithAnswer('はなさないで', 'はなして', 'はなします', p + 7), m: `Di dalam ${fifthCfg.placeId}, tolong jangan berbicara dengan suara keras.`, e: 'Permintaan untuk tidak melakukan sesuatu menggunakan pola 「〜ないでください」.' },
      { q: `えを みて、おみやげを わたす ときに いう ことばを えらんで ください。`, img: buildHyogenSituationSvg(2, p + 2), ...rotateOptionsWithAnswer('つまらない ものですが、どうぞ', 'おだいじに してください', 'もう けっこうです', p + 8), m: 'Gambar menunjukkan seseorang menyerahkan hadiah/oleh-oleh. Ekspresi sopan yang diucapkan adalah 「つまらない ものですが、どうぞ」.', e: 'Saat memberikan hadiah atau oleh-oleh, ungkapan merendah yang sopan adalah 「つまらない ものですが、どうぞ」.' },
      { q: `わたしは 一度も ${prevCfg.place}へ ＿＿＿＿ ことが ありません。`, ...rotateOptionsWithAnswer('いった', 'いく', 'いって', p + 9), m: `Saya belum pernah pergi ke ${prevCfg.placeId} sekalipun.`, e: 'Menyatakan pengalaman menggunakan kata kerja bentuk 「た」 + 「ことがあります / ありません」.' },
      { q: `えを みて、しごとが おわって さきに かえる ときに いう ことばを えらんで ください。`, img: buildHyogenSituationSvg(3, p + 3), ...rotateOptionsWithAnswer('おさきに しつれいします', 'おじゃまします', 'はじめまして', p + 10), m: 'Gambar menunjukkan karyawan berpamitan pulang lebih dulu saat rekan masih di kantor. Ekspresi yang tepat adalah 「おさきに しつれいします」.', e: 'Saat pulang duluan dari tempat kerja, ungkapan yang wajib diucapkan adalah 「おさきに しつれいします」.' },
      { q: `A: この ${cfg.kanji}を つかっても いいですか。\nB: はい、＿＿＿＿。`, ...rotateOptionsWithAnswer('どうぞ つかって ください', 'いいえ、書きません', 'きのう 買いました', p + 11), m: `A: Bolehkah memakai ${cfg.idWord} ini? B: Ya, silakan pakai.`, e: 'Memberi izin 「〜てもいいですか」 dengan 「どうぞ 〜てください」.' },
      { q: `はるに なって、${altCfg.place}の あたりも だんだん ＿＿＿＿ なりましたね。`, ...rotateOptionsWithAnswer('あたたかく', 'あたたかい', 'あたたかくて', p + 12), m: `Sudah masuk musim semi, sekitar ${altCfg.placeId} juga perlahan menjadi hangat ya.`, e: 'Kata sifat-i sebelum 「なります」 berubah menjadi 「〜く」 (あたたかく なりました).' },
      { q: `えを みて、おとした にもつを ひろって もらった ときに いう ことばを えらんで ください。`, img: buildHyogenSituationSvg(4, p + 4), ...rotateOptionsWithAnswer('すみません、ありがとうございます', 'どういたしまして', 'いってきます', p + 13), m: 'Gambar menunjukkan seseorang dibantu memungut barang yang jatuh. Ekspresi yang diucapkan adalah 「すみません、ありがとうございます」.', e: 'Saat ditolong orang lain, ucapan terima kasih disertai rasa sungkan adalah 「すみません、ありがとうございます」.' },
      { q: `かぜを ひいた ときは、はやく ＿＿＿＿ ほうが いいですよ。`, ...rotateOptionsWithAnswer('ねた', 'ねる', 'ねます', p + 14), m: 'Saat masuk angin, sebaiknya cepat tidur lho.', e: 'Memberikan saran positif menggunakan pola 「〜た ほうがいいです」.' },
      { q: `A: もうすぐ ${nextCfg.place}行きの バスが 出ますよ。いそぎましょう。\nB: ＿＿＿＿。`, ...rotateOptionsWithAnswer('はい、はやく 乗りましょう', 'いいえ、きのう 着きました', 'それは いくらですか', p + 15), m: `A: Sebentar lagi bus tujuan ${nextCfg.placeId} berangkat, ayo cepat. B: Ya, ayo segera naik.`, e: 'Menyetujui ajakan bergegas 「いそぎましょう」.' },
    ];

    const s2: QuestionItem[] = Array.from({ length: 15 }, (_, idx) => {
      const item = uniqueKaiwaItems[(idx * 2 + p) % uniqueKaiwaItems.length];
      return {
        id: `${folderId}_s2_${idx + 1}`,
        questionMode: 'text_image',
        text: makeUniqueQText(item.q, `${item.q}\n（${idx + 1}）`),
        textAlign: 'left',
        image: item.img || '',
        imagePosition: 'bottom',
        imageAlign: 'center',
        imageWidth: 65,
        optionCount: 3,
        optionType: 'text',
        options: item.opts.slice(0, 3),
        correctIndex: item.ans,
        meaning: item.m,
        explanation: item.e,
        translations: {
          Indonesian: item.m,
          English: item.img
            ? 'Look at the picture and choose the most appropriate Japanese expression.'
            : 'Choose the most natural expression or grammar form.',
        },
      };
    });

    const d1Name = dayNames[p % dayNames.length];
    const d2Name = dayNames[(p + 2) % dayNames.length];
    const d1Alt = dayNames[(p + 1) % dayNames.length];
    const d2Alt = dayNames[(p + 3) % dayNames.length];
    const d1Trash = dayNames[(p + 4) % dayNames.length];
    const d2Trash = dayNames[(p + 6) % dayNames.length];
    const feeDoc0 = 500 + (p % 8) * 250;
    const feeDoc2 = 500 + ((p + 4) % 8) * 250;
    const feeDoc7 = 500 + ((p + 6) % 8) * 250;
    const roomDoc0 = 101 + p * 3;
    const startHourDoc0 = 9 + (p % 4);
    const endHourDoc0 = startHourDoc0 + 3;
    const startHourDoc3 = 9 + ((p + 3) % 4);

    const imgDoc0 = buildUniqueDokkaiSvg(p, 0, cfg, nextCfg, altCfg);
    const imgDoc1 = buildUniqueDokkaiSvg(p, 1, cfg, nextCfg, altCfg);
    const imgDoc2 = buildUniqueDokkaiSvg(p, 2, cfg, nextCfg, altCfg);
    const imgDoc3 = buildUniqueDokkaiSvg(p, 3, cfg, nextCfg, altCfg);
    const imgDoc4 = buildUniqueDokkaiSvg(p, 4, cfg, nextCfg, altCfg);
    const imgDoc5 = buildUniqueDokkaiSvg(p, 5, cfg, nextCfg, altCfg);
    const imgDoc6 = buildUniqueDokkaiSvg(p, 6, cfg, nextCfg, altCfg);
    const imgDoc7 = buildUniqueDokkaiSvg(p, 7, cfg, nextCfg, altCfg);

    const s4Templates = [
      {
        q: `イベントに 参加したい 人は、いつまでに 連絡しますか。`,
        img: imgDoc0,
        opts: [`${d2Name}まで`, `${d1Name}の 午後まで`, `開始10分まえまで`],
        ans: 0,
        meaning: `Arti Soal: Orang yang ingin ikut acara di ${cfg.placeId} harus menghubungi paling lambat kapan?\nArti Bacaan Email: Acara hari ${d1Name} pukul ${startHourDoc0}:00-${endHourDoc0}:00 di ${cfg.placeId} ruang ${roomDoc0}. Biaya ${feeDoc0} yen. Bagi yang ingin ikut, harap hubungi resepsionis paling lambat hari ${d2Name}.`,
        explanation: `Pada email tertulis 「※参加したい 人は、${d2Name}までに 受付へ 連絡して ください」. Maka batas pendaftarannya adalah 「${d2Name}まで」.`,
      },
      {
        q: `点検の 日に、${nextCfg.place}で できない ことは なんですか。`,
        img: imgDoc1,
        opts: [`${nextCfg.place}を 使うこと`, `前の 日に 荷物を 持って帰ること`, `管理人室へ 質問すること`],
        ans: 0,
        meaning: `Arti Soal: Pada hari pengecekan fasilitas, hal apa yang tidak bisa dilakukan di ${nextCfg.placeId}?\nArti Pengumuman: Pengecekan hari ${d1Alt}. Selama pengecekan berlangsung, ${nextCfg.placeId} tidak dapat digunakan.`,
        explanation: `Tertulis jelas 「点検の あいだは、${nextCfg.place}を 使う ことが できません」 (Selama pengecekan tidak bisa menggunakan ${nextCfg.placeId}).`,
      },
      {
        q: `しつもん 1：会員が この 体験コースに 参加する とき、料金は いくらですか。`,
        img: imgDoc2,
        opts: [`${feeDoc2}円`, `${feeDoc2 + 500}円`, `無料（0円）`],
        ans: 0,
        meaning: `Arti Soal 1: Ketika anggota (会員) mengikuti kursus pengalaman di ${altCfg.placeId}, berapa biayanya?\nArti Poster: Biaya anggota ${feeDoc2} yen / umum ${feeDoc2 + 500} yen.`,
        explanation: `Pada poster tertulis 「料金：会員 ${feeDoc2}円 ／ 一般 ${feeDoc2 + 500}円」. Biaya untuk anggota adalah 「${feeDoc2}円」.`,
        hasSecondSubQ: true,
        subQ2Text: `しつもん 2：参加する 人は なにを 持って 行きますか。`,
        subQ2OptionType: 'text' as const,
        subQ2Options: ['タオルと 飲み物', `${altCfg.kanji}の 道具`, '自分の 自動車'],
        subQ2CorrectIndex: 0,
        subQ2Meaning: `Arti Soal 2: Peserta yang ikut harus membawa barang apa?`,
        subQ2Explanation: `Tertulis 「持ち物：タオル・飲み物（道具は 無料で 貸します）」 (Handuk dan minuman, sedangkan peralatan dipinjamkan gratis).`,
      },
      {
        q: `${cfg.place}の 定休日（お休みの 日）は いつですか。`,
        img: imgDoc3,
        opts: [`${d1Alt}・祝日`, `${d2Alt}の 午前`, `月曜日から 金曜日`],
        ans: 0,
        meaning: `Arti Soal: Kapan hari libur tetap (${cfg.placeId})?\nArti Jadwal: Hari biasa buka ${startHourDoc3}:00-18:00, hari ${d2Alt} buka pagi saja, dan libur tetap pada hari ${d1Alt} serta hari libur nasional.`,
        explanation: `Pada baris paling bawah tabel jadwal tertulis 「定休日：${d1Alt}・祝日」.`,
      },
      {
        q: `しつもん 1：あしたの 打ち合わせは なんじからに なりましたか。`,
        img: imgDoc4,
        opts: ['午後4時から', '午後2時から', `午後${startHourDoc0 - 7}時15分から`],
        ans: 0,
        meaning: `Arti Soal 1: Rapat besok berubah menjadi mulai pukul berapa?\nArti Memo: Yamada dari ${nextCfg.placeId} menelepon bahwa waktu rapat besok berubah dari pukul 14:00 menjadi pukul 16:00 (午後4時).`,
        explanation: `Pada memo tertulis 「あしたの 打ち合わせの 時間が 午後2時から 午後4時に 変わりました」 (Berubah menjadi pukul 16:00 / 午後4時).`,
        hasSecondSubQ: true,
        subQ2Text: `しつもん 2：佐藤さんは メモを 見た あと、なにを しますか。`,
        subQ2OptionType: 'text' as const,
        subQ2Options: ['山田さんに メールを 送る', '鈴木さんに 電話を かける', '打ち合わせの 部屋を 変更する'],
        subQ2CorrectIndex: 0,
        subQ2Meaning: `Arti Soal 2: Apa yang harus dilakukan Sato setelah membaca memo ini?`,
        subQ2Explanation: `Catatan bawah memo berbunyi 「※確認したら、山田さんに メールを 送って ください」 (Setelah mengecek, tolong kirim email kepada Yamada).`,
      },
      {
        q: `この クーポンを 使う ことが できる 買い物は どれですか。`,
        img: imgDoc5,
        opts: [`2,500円の ${cfg.kanji}を 買うとき`, '2,500円の おべんとうと お茶を 買うとき', '1,500円の ノートを 買うとき'],
        ans: 0,
        meaning: `Arti Soal: Belanjaan manakah yang bisa menggunakan kupon diskon ini?\nArti Kupon: Berlaku untuk belanja 2.000 yen ke atas pada bagian ${cfg.idWord} / ${altCfg.idWord}, tidak berlaku untuk makanan dan minuman.`,
        explanation: `Syarat kupon adalah belanja minimal 2.000 yen dan tidak berlaku untuk makanan/minuman, sehingga membeli ${cfg.idWord} seharga 2.500 yen adalah jawaban yang tepat.`,
      },
      {
        q: `水曜日の 朝8時までに 出す ゴミは なんですか。`,
        img: imgDoc6,
        opts: ['ペットボトルと 缶', 'もえるゴミ', 'こわれた 大きな 荷物'],
        ans: 0,
        meaning: `Arti Soal: Sampah apa yang dibuang sebelum pukul 8 pagi hari Rabu?\nArti Pengumuman Apartemen: Sampah bakar pada hari ${d1Trash} & ${d2Trash}, sedangkan botol plastik dan kaleng (ペットボトルと 缶) dibuang pada Rabu pagi sebelum pukul 8.`,
        explanation: `Pada baris ke-2 tertulis 「・ペットボトルと 缶：水曜日の 朝8時までに 青いカゴへ 入れてください」.`,
      },
      {
        q: `この にほんご教室に はじめて 見学に 行きたい 人は、まず どうしますか。`,
        img: imgDoc7,
        opts: [`${nextCfg.place}の 窓口で 名前を 書く`, '授業料を 窓口で はらう', '図書室で テストを 受ける'],
        ans: 0,
        meaning: `Arti Soal: Orang yang pertama kali ingin meninjau kelas bahasa Jepang ini harus melakukan apa terlebih dahulu?\nArti Pengumuman Kelas: Biaya belajar gratis (hanya uang buku ${feeDoc7} yen). Bagi yang ingin meninjau, tulis nama di loket ${nextCfg.placeId} terlebih dahulu.`,
        explanation: `Tertulis jelas 「※見学したい 人は、まず ${nextCfg.place}の 窓口で 名前を 書いてください」.`,
      },
      {
        q: `【お知らせ】${prevCfg.place}は 来週の ${d1Name}から ${d2Name}まで 工事のため お休みします。${d1Alt}の 午前10時から ふつうに 開きます。\n\n${prevCfg.place}は いつから 開きますか。`,
        img: '',
        opts: [`${d1Alt}の 午前10時`, `来週の ${d1Name}`, `${d2Name}の 午後`],
        ans: 0,
        meaning: `Arti Bacaan: ${prevCfg.placeId} tutup mulai ${d1Name} sampai ${d2Name} depan karena renovasi, dan buka kembali seperti biasa mulai hari ${d1Alt} pukul 10 pagi.`,
        explanation: `Tertulis 「${d1Alt}の 午前10時から ふつうに 開きます」.`,
      },
      {
        q: `【メール】リンさんへ：きょうは 雨が つよいので、${fifthCfg.place}の まえではなく、えきの 改札口の まえで 待ち合わせしましょう。時間は 6時の ままです。\n\n2人は どこで 会いますか。`,
        img: '',
        opts: ['えきの 改札口の まえ', `${fifthCfg.place}の まえ`, 'バスの のりば'],
        ans: 0,
        meaning: `Arti Bacaan: Karena hujan deras hari ini, tempat bertemu diubah dari depan ${fifthCfg.placeId} menjadi di depan gerbang tiket stasiun (えきの 改札口の まえ) pada pukul 6.`,
        explanation: `Tertulis 「えきの 改札口の まえで 待ち合わせしましょう」.`,
      },
    ];

    const meetHour = 9 + (p % 4);
    const feeChokai = 500 + (p % 6) * 300;
    const floorNum = (p % 4) + 1;
    const closedDays = (p % 3) + 2;

    const s3Templates = [
      {
        q: `Penumpang yang akan pergi menuju tempat tujuan tersebut harus naik kereta yang mana?`,
        script: `案内：まもなく、${floorNum}番線に電車がまいります。危ないですから、黄色い線の内側までお下がりください。この電車は、${nextCfg.place}行きの急行電車です。途中の駅には止まりませんのでご注意ください。${cfg.place}へお越しの方は、次の駅で降りて、向かい側の${floorNum + 1}番線の普通電車にお乗り換えください。`,
        opts: [`つぎの えきで ${floorNum + 1}ばんせんの ふつうでんしゃに のりかえる`, `${floorNum}ばんせんの きゅうこうでんしゃに のりつづける`, `${nextCfg.place}まで そのまま いく`],
        ans: 0,
        meaning: `Transkrip Audio: Pengumuman stasiun menginformasikan bahwa kereta ekspres jalur ${floorNum} tujuan ${nextCfg.placeId} tidak berhenti di stasiun antara. Bagi penumpang yang menuju ${cfg.placeId}, diminta turun di stasiun berikutnya dan berganti ke kereta lokal di jalur ${floorNum + 1}.`,
        explanation: `Dalam audio disebutkan 「${cfg.place}へお越しの方は、次の駅で降りて、向かい側の${floorNum + 1}番線の普通電車にお乗り換えください」, sehingga jawaban benarnya adalah 「つぎの えきで ${floorNum + 1}ばんせんの ふつうでんしゃに のりかえる」.`,
      },
      {
        q: `Pukul berapa kedua orang tersebut sepakat untuk bertemu besok pagi?`,
        script: `男：リンさん、明日の${cfg.place}のイベントは何時からでしたか。女：えっと、午前${meetHour + 1}時からです。でも、当日は受付がとても混みますから、少し早めに行ったほうがいいと思いますよ。男：そうですね。じゃあ、${meetHour}時に駅の改札口で会いましょうか。女：${meetHour}時だと少し早すぎるので、${meetHour}時半はどうですか。駅の近くにある${cfg.place}の前のパン屋さんの前で待ちましょう。男：はい、わかりました。明日の朝、${meetHour}時半ですね。遅れないように行きます。`,
        opts: [`${meetHour}じ`, `${meetHour}じはん`, `${meetHour + 1}じ`],
        ans: 1,
        meaning: `Transkrip Audio: Acara dimulai pukul ${meetHour + 1}. Karena loket pendaftaran ramai, mereka berdiskusi dan akhirnya sepakat bertemu pukul ${meetHour}:30 (${meetHour}時半) di depan toko roti.`,
        explanation: `Pada akhir percakapan pria mengonfirmasi 「明日の朝、${meetHour}時半ですね」 (Pukul ${meetHour}:30 / ${meetHour}じはん).`,
        hasSecondSubQ: true,
        subQ2Text: `Di mana kedua orang tersebut sepakat untuk menunggu?`,
        subQ2OptionType: 'text' as const,
        subQ2Options: [`${cfg.place}の まえの パンやの まえ`, `えきの かいさつぐち`, `${nextCfg.place}の うけつけ`],
        subQ2CorrectIndex: 0,
        subQ2Meaning: `Menanyakan lokasi tempat menunggu yang disepakati di dalam percakapan.`,
        subQ2Explanation: `Wanita mengajak 「駅の近くにある${cfg.place}の前のパン屋さんの前で待ちましょう」 (Menunggu di depan toko roti di depan ${cfg.placeId}).`,
      },
      {
        q: `Area penjualan khusus barang yang sedang diskon berada di lantai berapa?`,
        script: `店員：いらっしゃいませ。本日も${cfg.place}にお越しいただき、誠にありがとうございます。各階の売り場をご案内いたします。1階は新鮮な食料品とお弁当、2階は紳士服と婦人服、3階は書籍と文房具の売り場でございます。なお、ただいまセール中の${cfg.kanji}の特別売り場は${floorNum}階にございます。どうぞご利用くださいませ。`,
        opts: [`${floorNum}かい`, `${floorNum === 1 ? 2 : 1}かい`, `おくじょう`],
        ans: 0,
        meaning: `Transkrip Audio: Pengumuman toko menjelaskan lokasi tiap lantai dan menyebutkan bahwa area penjualan khusus berada di lantai ${floorNum} (${floorNum}階).`,
        explanation: `Dalam audio disebutkan jelas 「${cfg.kanji}の特別売り場は${floorNum}階にございます」 (berada di lantai ${floorNum} / ${floorNum}かい).`,
      },
      {
        q: `Bagaimana cara pria tersebut pergi ke tempat tujuannya setiap hari sekarang?`,
        script: `女：田中さんは毎日どうやって${cfg.place}まで通っていますか。男：私の家は${cfg.place}から少し遠いんです。先月までは毎日バスで通っていましたが、バス停から15分くらい歩かなければならなくて大変でした。それで、今月の初めに新しい自転車を買いました。今は天気のいい日は毎日自転車で${cfg.place}へ行っています。`,
        opts: [`まいにち じてんしゃで いく`, `まいにち バスで いく`, `まいにち 15ふん あるいて いく`],
        ans: 0,
        meaning: `Transkrip Audio: Sampai bulan lalu pria tersebut naik bus dan harus berjalan kaki 15 menit, lalu awal bulan ini membeli sepeda baru sehingga sekarang setiap hari pergi naik sepeda.`,
        explanation: `Kalimat kunci dalam audio adalah 「今は天気のいい日は毎日自転車で${cfg.place}へ行っています」 (Sekarang setiap hari pergi naik sepeda / まいにち じてんしゃで いく).`,
      },
      {
        q: `Hari apa pesta penyambutan akan diadakan?`,
        script: `男：来週の山田さんの歓迎会ですが、何曜日にしましょうか。金曜日の夜がいいですか。女：そうですね、でも金曜日は仕事が忙しくて、みんな残業になるかもしれません。ですから、次の日の土曜日の夜にしませんか。男：ああ、土曜日のほうがゆっくりできていいですね。場所はどこがいいですか。女：${cfg.place}の近くにあるイタリア料理のレストランを予約します。会費はひとり${feeChokai}円です。`,
        opts: ['きんようび', 'どようび', 'にちようび'],
        ans: 1,
        meaning: `Transkrip Audio: Karena hari Jumat kemungkinan lembur, mereka sepakat mengadakan pesta penyambutan pada Sabtu malam (土曜日の夜) di restoran Italia dengan biaya ${feeChokai} yen per orang.`,
        explanation: `Mereka sepakat memilih hari Sabtu malam: 「次の日の土曜日の夜にしませんか」 (どようび).`,
        hasSecondSubQ: true,
        subQ2Text: `Berapa biaya yang harus dibayar per orang?`,
        subQ2OptionType: 'text' as const,
        subQ2Options: [`${feeChokai}えん`, `${feeChokai + 1000}えん`, `${feeChokai + 2000}えん`],
        subQ2CorrectIndex: 0,
        subQ2Meaning: `Menanyakan besaran biaya per orang yang disebutkan dalam audio.`,
        subQ2Explanation: `Wanita menyebut 「会費はひとり${feeChokai}円です」 (${feeChokai}えん per orang).`,
      },
      {
        q: `Barang apa yang wajib dibawa sendiri oleh peserta pada kelas praktik besok?`,
        script: `先生：みなさん、こんにちは。明日の午前10時から${cfg.place}で行う体験教室についてお知らせします。実習で使う${cfg.kanji}などの材料や道具は、すべてこちらで用意してありますので、持ってこなくても大丈夫です。ただし、服がよごれるかもしれませんから、エプロンと手をふくタオルだけ、忘れずに持ってきてください。`,
        opts: [`${cfg.kanji}の ざいりょうと どうぐ`, 'エプロンと タオル', 'おさらと コップ'],
        ans: 1,
        meaning: `Transkrip Audio: Bahan dan peralatan sudah disiapkan oleh panitia. Peserta hanya diminta membawa celemek dan handuk lap tangan (エプロンと手をふくタオル).`,
        explanation: `Instruktur berpesan 「エプロンと手をふくタオルだけ、忘れずに持ってきてください」 (エプロンと タオル).`,
      },
      {
        q: `Berapa hari gedung fasilitas tersebut akan tutup sementara?`,
        script: `案内：${cfg.place}から大切なお知らせです。来週の月曜日から${closedDays}日間、館内のエアコンの工事を行うため、臨時のお休みになります。工事の期間中は中に入ることができません。本や${cfg.kanji}を返したい方は、玄関の横にある青いポストに入れてください。ご不便をおかけしますが、よろしくお願いいたします。`,
        opts: ['1にち', `${closedDays}にちかん`, '1しゅうかん'],
        ans: 1,
        meaning: `Transkrip Audio: Tutup sementara selama ${closedDays} hari (${closedDays}日間) mulai Senin depan karena perbaikan AC gedung. Pengembalian barang dimasukkan ke kotak pos biru di samping pintu masuk.`,
        explanation: `Disebutkan 「来週の月曜日から${closedDays}日間...臨時のお休みになります」 (${closedDays}にちかん).`,
        hasSecondSubQ: true,
        subQ2Text: `Di mana barang yang ingin dikembalikan harus dimasukkan selama gedung tutup?`,
        subQ2OptionType: 'text' as const,
        subQ2Options: ['げんかんの よこの あおい ポスト', `${nextCfg.place}の うけつけ`, 'えきの まえの ゆうびんきょく'],
        subQ2CorrectIndex: 0,
        subQ2Meaning: `Menanyakan lokasi kotak pengembalian barang selama gedung tutup.`,
        subQ2Explanation: `Pengumuman menyebut 「玄関の横にある青いポストに入れてください」 (げんかんの よこの あおい ポスト).`,
      },
      {
        q: `Bagaimana cuaca besok pagi berdasarkan prakiraan cuaca yang dibacakan?`,
        script: `アナウンサー：こんばんは。明日の${cfg.place}周辺の天気予報をお伝えします。今日は一日中いい天気で暖かかったですが、今夜から雲が多くなり、明日は朝から冷たい雨が降るでしょう。朝出かけるときは、必ず傘を持って行ってください。午後からは雨がやんで、少しずつ晴れてきます。`,
        opts: ['はれ', 'あめ', 'ゆき'],
        ans: 1,
        meaning: `Transkrip Audio: Prakiraan cuaca menyebutkan malam ini awan bertambah dan besok sejak pagi akan turun hujan dingin (明日は朝から冷たい雨が降るでしょう), lalu sore hari hujan reda dan cerah.`,
        explanation: `Prakiraan cuaca menyebut 「明日は朝から冷たい雨が降るでしょう」 (Besok pagi turun hujan / あめ).`,
      },
      {
        q: `Apa yang dilakukan wanita tersebut di rumah kemarin?`,
        script: `男：森さん、昨日の日曜日はどこかへ出かけましたか。女：いいえ、先週は毎日${cfg.place}の仕事がとても忙しくて、少し疲れていました。ですから、昨日はどこへも出かけないで、一日中家にいました。好きな音楽を聴いたり、${cfg.kanji}の本を読んだりして、ゆっくり過ごしました。`,
        opts: [`おんがくを きいたり、${cfg.kanji}の ほんを よんだり した`, `${cfg.place}へ はたらきに いった`, `${nextCfg.place}で かいものを した`],
        ans: 0,
        meaning: `Transkrip Audio: Karena minggu lalu sibuk bekerja dan lelah, kemarin ia tidak pergi ke mana-mana, melainkan di rumah mendengarkan musik favorit dan membaca buku.`,
        explanation: `Kalimat kunci dalam audio adalah 「好きな音楽を聴いたり、${cfg.kanji}の本を読んだりして、ゆっくり過ごしました」.`,
      },
      {
        q: `Barang apa yang akhirnya akan dibeli kedua orang tersebut untuk hadiah pernikahan?`,
        script: `女：来月、会社の鈴木さんが結婚しますね。部署のみんなで何かお祝いをプレゼントしませんか。男：いいですね。何がいいでしょうか。果物の盛り合わせと壁掛け時計のどちらがいいと思いますか。女：時計はもう持っているかもしれませんから、みんなで食べられる果物の盛り合わせにしましょう。来週の土曜日に${cfg.place}へ買いに行きましょう。`,
        opts: [`くだものの もりあわせ`, `かべかけ とけい`, `おかしと コーヒー`],
        ans: 0,
        meaning: `Transkrip Audio: Mereka mempertimbangkan parsel buah dan jam dinding, lalu memutuskan membeli parsel buah-buahan (果物の盛り合わせにしましょう).`,
        explanation: `Keduanya sepakat membeli 「果物の盛り合わせ」 (くだものの もりあわせ).`,
      },
    ];

    const s3: QuestionItem[] = s3Templates.map((item, i) => {
      const hasTwoQs = Boolean(item.hasSecondSubQ);
      return {
        id: `${folderId}_s3_${i + 1}`,
        questionMode: 'text_image',
        text: makeUniqueQText(item.q, `${item.q} `),
        textAlign: 'left',
        image: '',
        imagePosition: 'bottom',
        imageAlign: 'left',
        imageWidth: 60,
        audio: '',
        audioName: '',
        ttsScript: item.script,
        optionCount: 3,
        optionType: 'text',
        options: item.opts.slice(0, 3),
        correctIndex: item.ans,
        meaning: item.meaning,
        explanation: item.explanation,
        hasSecondSubQ: hasTwoQs,
        subQ2Text: hasTwoQs ? item.subQ2Text || '' : '',
        subQ2OptionCount: 3,
        subQ2OptionType: 'text',
        subQ2Options: hasTwoQs ? (item.subQ2Options || []).slice(0, 3) : [],
        subQ2CorrectIndex: hasTwoQs ? item.subQ2CorrectIndex ?? 0 : 0,
        subQ2Meaning: hasTwoQs ? item.subQ2Meaning || '' : '',
        subQ2Explanation: hasTwoQs ? item.subQ2Explanation || '' : '',
        translations: {
          Indonesian: item.meaning,
          English: `Listening Comprehension: Listen to the Japanese audio and choose the correct answer.`,
        },
      };
    });

    const s4: QuestionItem[] = s4Templates.map((item, i) => {
      const hasTwoQs = Boolean(item.hasSecondSubQ);
      return {
        id: `${folderId}_s4_${i + 1}`,
        questionMode: 'text_image',
        text: makeUniqueQText(item.q, `次の ぶんしょうを 読んで、答えてください。${item.q}`),
        textAlign: 'left',
        image: item.img || '',
        imagePosition: 'top',
        imageAlign: 'center',
        imageWidth: 88,
        optionCount: 3,
        optionType: 'text',
        options: item.opts.slice(0, 3),
        correctIndex: item.ans,
        meaning: item.meaning,
        explanation: item.explanation,
        hasSecondSubQ: hasTwoQs,
        subQ2Text: hasTwoQs ? item.subQ2Text || '' : '',
        subQ2OptionCount: 3,
        subQ2OptionType: hasTwoQs ? item.subQ2OptionType || 'text' : 'text',
        subQ2Options: hasTwoQs ? (item.subQ2Options || []).slice(0, 3) : [],
        subQ2CorrectIndex: hasTwoQs ? item.subQ2CorrectIndex ?? 0 : 0,
        subQ2Meaning: hasTwoQs ? item.subQ2Meaning || '' : '',
        subQ2Explanation: hasTwoQs ? item.subQ2Explanation || '' : '',
        translations: {
          Indonesian: item.meaning,
          English: `Reading Comprehension: Read the Japanese document above and select the correct answer.`,
        },
      };
    });

    generated.push({
      id: folderId,
      category: 'free',
      isFree: true,
      title: `${packNum}. ${cfg.title}`,
      archived: false,
      sections: { 1: s1, 2: s2, 3: s3, 4: s4 },
    });
  }

  return generated;
}
