// ၁။ Raw Data များ (N5, N4, N3)
const rawVocabularyData = {
  N5: [
    { kanji: "食べる", reading: "たべる", meanings: { mm: "စားသည်", en: "to eat", id: "makan", vi: "ăn", ph: "kumain" } },
    { kanji: "飲む", reading: "のむ", meanings: { mm: "သောက်သည်", en: "to drink", id: "minum", vi: "uống", ph: "uminom" } },
    { kanji: "学校", reading: "がっこう", meanings: { mm: "ကျောင်း", en: "school", id: "sekolah", vi: "trường học", ph: "paaralan" } },
    { kanji: "先生", reading: "せんせい", meanings: { mm: "ဆရာ ဆရာမ", en: "teacher", id: "guru", vi: "giáo viên", ph: "guro" } },
    { kanji: "友達", reading: "ともだち", meanings: { mm: "သူငယ်ချင်း", en: "friend", id: "teman", vi: "bạn bè", ph: "kaibigan" } },
    { kanji: "時間", reading: "じかん", meanings: { mm: "အချိန်", en: "time", id: "waktu", vi: "thời gian", ph: "oras" } },
    { kanji: "毎日", reading: "まいにち", meanings: { mm: "နေ့တိုင်း", en: "every day", id: "setiap hari", vi: "mỗi ngày", ph: "araw-araw" } },
    { kanji: "電車", reading: "でんしゃ", meanings: { mm: "လျှပ်စစ်ရထား", en: "train", id: "kereta", vi: "xe lửa", ph: "tren" } },
    { kanji: "天気", reading: "てんき", meanings: { mm: "ရာသီဥတု", en: "weather", id: "cuaca", vi: "thời tiết", ph: "panahon" } },
    { kanji: "名前", reading: "なまえ", meanings: { mm: "အမည်", en: "name", id: "nama", vi: "tên", ph: "pangalan" } },
    { kanji: "日本", reading: "にほん", meanings: { mm: "ဂျပန်နိုင်ငံ", en: "Japan", id: "Jepang", vi: "Nhật Bản", ph: "Hapon" } },
    { kanji: "会社", reading: "かいしゃ", meanings: { mm: "ကုမ္ပဏီ", en: "company", id: "perusahaan", vi: "công ty", ph: "kumpanya" } },
    { kanji: "家族", reading: "かぞく", meanings: { mm: "မိသားစု", en: "family", id: "keluarga", vi: "gia đình", ph: "pamilya" } },
    { kanji: "学生", reading: "がくせい", meanings: { mm: "ကျောင်းသား", en: "student", id: "pelajar", vi: "học sinh", ph: "estudyante" } },
    { kanji: "会社員", reading: "かいしゃいん", meanings: { mm: "ကုမ္ပဏီဝန်ထမ်း", en: "company employee", id: "karyawan perusahaan", vi: "nhân viên công ty", ph: "empleado ng kumpanya" } },
    { kanji: "病院", reading: "びょういん", meanings: { mm: "ဆေးရုံ", en: "hospital", id: "rumah sakit", vi: "bệnh viện", ph: "ospital" } },
    { kanji: "銀行", reading: "ぎんこう", meanings: { mm: "ဘဏ်", en: "bank", id: "bank", vi: "ngân hàng", ph: "bangko" } },
    { kanji: "図書館", reading: "としょかん", meanings: { mm: "စာကြည့်တိုက်", en: "library", id: "perpustakaan", vi: "thư viện", ph: "aklatan" } },
    { kanji: "料理", reading: "りょうり", meanings: { mm: "ဟင်းလျာ ချက်ပြုတ်ခြင်း", en: "cooking / dish", id: "masakan", vi: "món ăn", ph: "pagluluto" } },
    { kanji: "野菜", reading: "やさい", meanings: { mm: "ဟင်းသီးဟင်းရွက်", en: "vegetable", id: "sayur", vi: "rau", ph: "gulay" } },
    { kanji: "果物", reading: "くだもの", meanings: { mm: "သစ်သီး", en: "fruit", id: "buah", vi: "trái cây", ph: "prutas" } },
    { kanji: "牛肉", reading: "ぎゅうにく", meanings: { mm: "အမဲသား", en: "beef", id: "daging sapi", vi: "thịt bò", ph: "karne ng baka" } },
    { kanji: "魚", reading: "さかな", meanings: { mm: "ငါး", en: "fish", id: "ikan", vi: "cá", ph: "isda" } },
    { kanji: "自転車", reading: "じてんしゃ", meanings: { mm: "စက်ဘီး", en: "bicycle", id: "sepeda", vi: "xe đạp", ph: "bisikleta" } },
    { kanji: "旅行", reading: "りょこう", meanings: { mm: "ခရီးသွားခြင်း", en: "travel", id: "wisata", vi: "du lịch", ph: "paglalakbay" } },
    { kanji: "写真", reading: "しゃしん", meanings: { mm: "ဓာတ်ပုံ", en: "photograph", id: "foto", vi: "bức ảnh", ph: "larawan" } },
    { kanji: "映画", reading: "えいが", meanings: { mm: "ရုပ်ရှင်", en: "movie", id: "film", vi: "phim", ph: "pelikula" } },
    { kanji: "音楽", reading: "おんがく", meanings: { mm: "ဂီတ", en: "music", id: "musik", vi: "âm nhạc", ph: "musika" } },
    { kanji: "勉強", reading: "べんきょう", meanings: { mm: "စာလေ့လာခြင်း", en: "study", id: "belajar", vi: "học tập", ph: "pag-aaral" } },
    { kanji: "仕事", reading: "しごと", meanings: { mm: "အလုပ်", en: "work / job", id: "pekerjaan", vi: "công việc", ph: "trabaho" } },
    { kanji: "家", reading: "いえ", meanings: { mm: "အိမ်", en: "house", id: "rumah", vi: "nhà", ph: "bahay" } },
    { kanji: "部屋", reading: "へや", meanings: { mm: "အခန်း", en: "room", id: "kamar", vi: "phòng", ph: "silid" } },
    { kanji: "時計", reading: "とけい", meanings: { mm: "နာရီ", en: "clock / watch", id: "jam", vi: "đồng hồ", ph: "orasan" } },
    { kanji: "電話", reading: "でんわ", meanings: { mm: "တယ်လီဖုန်း", en: "telephone", id: "telepon", vi: "điện thoại", ph: "telepono" } },
    { kanji: "本", reading: "ほん", meanings: { mm: "စာအုပ်", en: "book", id: "buku", vi: "sách", ph: "aklat" } },
    { kanji: "新聞", reading: "しんぶん", meanings: { mm: "သတင်းစာ", en: "newspaper", id: "koran", vi: "báo chí", ph: "pahayagan" } },
    { kanji: "水", reading: "みず", meanings: { mm: "ရေ", en: "water", id: "air", vi: "nước", ph: "tubig" } },
    { kanji: "お金", reading: "おかね", meanings: { mm: "ပိုက်ဆံ", en: "money", id: "uang", vi: "tiền", ph: "pera" } },
    { kanji: "買う", reading: "かう", meanings: { mm: "ဝယ်သည်", en: "to buy", id: "membeli", vi: "mua", ph: "bumili" } },
    { kanji: "売る", reading: "うる", meanings: { mm: "ရောင်းသည်", en: "to sell", id: "menjual", vi: "bán", ph: "magbenta" } },
    { kanji: "行く", reading: "いく", meanings: { mm: "သွားသည်", en: "to go", id: "pergi", vi: "đi", ph: "pumunta" } },
    { kanji: "来る", reading: "くる", meanings: { mm: "လာသည်", en: "to come", id: "datang", vi: "đến", ph: "dumating" } },
    { kanji: "帰る", reading: "かえる", meanings: { mm: "ပြန်သည်", en: "to return", id: "pulang", vi: "về nhà", ph: "umuwi" } },
    { kanji: "見る", reading: "みる", meanings: { mm: "ကြည့်သည်", en: "to see", id: "melihat", vi: "xem", ph: "tingnan" } },
    { kanji: "聞く", reading: "きく", meanings: { mm: "နားထောင်သည် မေးသည်", en: "to listen / ask", id: "mendengar", vi: "nghe", ph: "makinig" } },
    { kanji: "読む", reading: "よむ", meanings: { mm: "ဖတ်သည်", en: "to read", id: "membaca", vi: "đọc", ph: "magbasa" } },
    { kanji: "書く", reading: "かく", meanings: { mm: "ရေးသည်", en: "to write", id: "menulis", vi: "viết", ph: "sulat" } },
    { kanji: "話す", reading: "はなす", meanings: { mm: "စကားပြောသည်", en: "to speak", id: "berbicara", vi: "nói chuyện", ph: "magsalita" } },
    { kanji: "休み", reading: "やすみ", meanings: { mm: "နားရက် အနားယူခြင်း", en: "rest / holiday", id: "libur", vi: "nghỉ ngơi", ph: "pahinga" } },
    { kanji: "天気予報", reading: "てんきよほう", meanings: { mm: "မိုးလေဝသခန့်မှန်းချက်", en: "weather forecast", id: "prakiraan cuaca", vi: "dự báo thời tiết", ph: "pagtataya ng panahon" } }
  ],
  N4: `
経験|けいけん|အတွေ့အကြုံ|experience|pengalaman|kinh nghiệm|karanasan
必要|ひつよう|လိုအပ်ခြင်း|necessity|kebutuhan|sự cần thiết|pangangailangan
説明|せつめい|ရှင်းပြခြင်း|explanation|penjelasan|giải thích|paliwanag
準備|じゅんび|ပြင်ဆင်ခြင်း|preparation|persiapan|chuẩn bị|paghahanda
連絡|れんらく|ဆက်သွယ်ခြင်း|contact|kontak|liên lạc|pakikipag-ugnayan
特別|とくべつ|အထူး|special|khusus|đặc biệt|espesyal
安心|あんしん|စိတ်အေးချမ်းခြင်း|peace of mind|ketenangan|yên tâm|kapanatagan
安全|あんぜん|ဘေးကင်းခြင်း|safety|keamanan|an toàn|kaligtasan
注意|ちゅうい|သတိထားခြင်း|caution|perhatian|chú ý|pag-iingat
失敗|しっぱい|အမှား၊ ကျရှုံးခြင်း|failure|kegagalan|thất bại|kabiguan
相談|そうだん|တိုင်ပင်ခြင်း|consultation|konsultasi|tư vấn|konsultasyon
約束|やくそく|ကတိ၊ ချိန်းဆိုချက်|promise, appointment|janji|lời hứa, cuộc hẹn|pangako, tipanan
連休|れんきゅう|ရုံးပိတ်ရက်ဆက်တိုက်|consecutive holidays|libur berturut-turut|kỳ nghỉ liên tiếp|sunod-sunod na bakasyon
予約|よやく|ကြိုတင်ဘိုကင်|reservation|reservasi|đặt trước|reserbasyon
景色|けしき|ရှုခင်း|scenery|pemandangan|phong cảnh|tanawin
運転|うんてん|ယာဉ်မောင်းခြင်း|driving|mengemudi|lái xe|pagmamaneho
文化|ぶんか|ယဉ်ကျေးမှု|culture|budaya|văn hóa|kultura
習慣|しゅうかん|အလေ့အကျင့်|habit, custom|kebiasaan|thói quen|ugali
特急|とっきゅう|အမြန်ရထား|limited express train|kereta ekspres terbatas|tàu tốc hành|tren ekspres
交通|こうつう|သယ်ယူပို့ဆောင်ရေး|transportation|transportasi|giao thông|transportasyon
場合|ばあい|အခြေအနေ၊ အခါ|case, situation|kasus, situasi|trường hợp, tình huống|kaso, sitwasyon
気持ち|きもち|ခံစားချက်|feeling|perasaan|cảm xúc|damdamin
返事|へんじ|အကြောင်းပြန်ခြင်း|reply, response|balasan|trả lời|sagot
説明書|せつめいしょ|အသုံးပြုနည်းလမ်းညွှန်|instruction manual|petunjuk penggunaan|hướng dẫn sử dụng|manwal ng paggamit
住所|じゅうしょ|လိပ်စာ|address|alamat|địa chỉ|address
理由|りゆう|အကြောင်းပြချက်|reason|alasan|lý do|dahilan
景気|けいき|စီးပွားရေးအခြေအနေ|economic conditions|kondisi ekonomi|tình hình kinh tế|kalagayan ng ekonomiya
残念|ざんねん|စိတ်မကောင်းဖြစ်စရာ|regrettable|disayangkan|đáng tiếc|nakakalungkot
複雑|ふくざつ|ရှုပ်ထွေးသော|complicated|rumit|phức tạp|kumplikado
成功|せいこう|အောင်မြင်ခြင်း|success|keberhasilan|thành công|tagumpay
失礼|しつれい|ရိုင်းပျခြင်း၊ ခွင့်ပြုပါ|rude, excuse me|tidak sopan, permisi|thất lễ, xin phép|bastos, paumanhin
招待|しょうたい|ဖိတ်ကြားခြင်း|invitation|undangan|lời mời|imbita
案内|あんない|လမ်းညွှန်ခြင်း|guidance, information|panduan, informasi|hướng dẫn, thông tin|gabay, impormasyon
卒業|そつぎょう|ကျောင်းပြီးခြင်း|graduation|kelulusan|tốt nghiệp|pagtatapos
入院|にゅういん|ဆေးရုံတက်ခြင်း|hospitalization|rawat inap|nhập viện|pagpapaospital
退院|たいいん|ဆေးရုံဆင်းခြင်း|leaving the hospital|keluar dari rumah sakit|xuất viện|paglabas ng ospital
故障|こしょう|ပျက်စီးခြင်း|breakdown, malfunction|kerusakan|hỏng hóc|pagkasira
修理|しゅうり|ပြုပြင်ခြင်း|repair|perbaikan|sửa chữa|pagkukumpuni
特に|とくに|အထူးသဖြင့်|especially|terutama|đặc biệt là|lalo na
最近|さいきん|မကြာသေးမီက|recently|baru-baru ini|gần đây|kamakailan
最初|さいしょ|အစပိုင်း|first, beginning|awal, pertama|đầu tiên, ban đầu|una, simula
最後|さいご|နောက်ဆုံး|last, final|terakhir|cuối cùng|huli, panghuli
途中|とちゅう|လမ်းခုလတ်|on the way, midway|di tengah perjalanan|giữa chừng|kalagitnaan
以外|いがい|မှအပ|except, other than|selain, kecuali|ngoài, trừ|maliban sa
以内|いない|အတွင်း|within|dalam|trong vòng|sa loob ng
以上|いじょう|အထက်၊ အနည်းဆုံး|more than, at least|lebih dari, setidaknya|trên, ít nhất|higit sa, hindi bababa sa
以下|いか|အောက်၊ မပိုသော|less than, no more than|kurang dari, tidak lebih dari|dưới, không quá|mas mababa sa, hindi hihigit sa
必ず|かならず|မဖြစ်မနေ|certainly, without fail|pasti|nhất định|tiyak
十分|じゅうぶん|လုံလောက်သော|enough, sufficient|cukup|đủ, đầy đủ|sapat
自由|じゆう|လွတ်လပ်ခြင်း|freedom, free|kebebasan|tự do|kalayaan
`.trim(),
  N3: `
改善|かいぜん|တိုးတက်ကောင်းမွန်အောင်ပြုပြင်ခြင်း|improvement|perbaikan|cải thiện|pagpapabuti
影響|えいきょう|သက်ရောက်မှု|influence, effect|pengaruh|ảnh hưởng|impluwensya
状況|じょうきょう|အခြေအနေ|situation|situasi|tình hình|sitwasyon
確認|かくにん|အတည်ပြုစစ်ဆေးခြင်း|confirmation, check|konfirmasi|xác nhận|kumpirmasyon
努力|どりょく|ကြိုးစားအားထုတ်မှု|effort|usaha|nỗ lực|pagsisikap
提案|ていあん|အကြံပြုချက်|proposal, suggestion|usulan|đề xuất|mungkahi
解決|かいけつ|ဖြေရှင်းခြင်း|solution, resolution|penyelesaian|giải quyết|solusyon
責任|せきにん|တာဝန်|responsibility|tanggung jawab|trách nhiệm|responsibilidad
比較|ひかく|နှိုင်းယှဉ်ခြင်း|comparison|perbandingan|so sánh|paghahambing
賛成|さんせい|သဘောတူခြင်း|agreement, approval|persetujuan|tán thành|pagsang-ayon
判断|はんだん|ဆုံးဖြတ်ခြင်း|judgment|penilaian|phán đoán|paghuhusga
原因|げんいん|အကြောင်းရင်း|cause|penyebab|nguyên nhân|sanhi
結果|けっか|ရလဒ်|result|hasil|kết quả|resulta
解釈|かいしゃく|အဓိပ္ပာယ်ကောက်ယူခြင်း|interpretation|penafsiran|diễn giải|interpretasyon
態度|たいど|သဘောထား အမူအရာ|attitude|sikap|thái độ|saloobin
意見|いけん|အမြင် သဘောထား|opinion|pendapat|ý kiến|opinyon
関係|かんけい|ဆက်နွယ်မှု|relationship|hubungan|quan hệ|ugnayan
制度|せいど|စနစ်|system, institution|sistem|chế độ|sistema
情報|じょうほう|သတင်းအချက်အလက်|information|informasi|thông tin|impormasyon
調査|ちょうさ|စုံစမ်းစစ်ဆေးခြင်း|survey, investigation|survei|điều tra|pagsisiyasat
増加|ぞうか|တိုးပွားခြင်း|increase|peningkatan|gia tăng|pagtaas
減少|げんしょう|လျော့နည်းခြင်း|decrease|penurunan|giảm sút|pagbaba
適切|てきせつ|သင့်လျော်သော|appropriate|tepat, sesuai|thích hợp|angkop
可能|かのう|ဖြစ်နိုင်ခြင်း|possible|mungkin|có thể|posible
実際|じっさい|လက်တွေ့ အမှန်တကယ်|actual, in fact|sebenarnya|thực tế|aktwal
比較的|ひかくてき|နှိုင်းယှဉ်လျှင်|relatively|relatif|tương đối|medyo, kung ihahambing
変更|へんこう|ပြောင်းလဲခြင်း|change|perubahan|thay đổi|pagbabago
発展|はってん|ဖွံ့ဖြိုးတိုးတက်ခြင်း|development|perkembangan|phát triển|pag-unlad
状態|じょうたい|အခြေအနေ|state, condition|keadaan|trạng thái|kalagayan
共通|きょうつう|တူညီသော အများနှင့်ဆိုင်သော|common, shared|umum, bersama|chung|karaniwan
協力|きょうりょく|ပူးပေါင်းကူညီခြင်း|cooperation|kerja sama|hợp tác|pakikipagtulungan
参加|さんか|ပါဝင်ခြင်း|participation|partisipasi|tham gia|paglahok
発見|はっけん|ရှာဖွေတွေ့ရှိခြင်း|discovery|penemuan|phát hiện|pagtuklas
発表|はっぴょう|တင်ပြကြေညာခြင်း|announcement, presentation|presentasi, pengumuman|công bố, thuyết trình|pagpapahayag
説明|せつめい|ရှင်းပြခြင်း|explanation|penjelasan|giải thích|paliwanag
計画|けいかく|အစီအစဉ်|plan|rencana|kế hoạch|plano
目的|もくてき|ရည်ရွယ်ချက်|purpose|tujuan|mục đích|layunin
方法|ほうほう|နည်းလမ်း|method|metode, cara|phương pháp|paraan
必要性|ひつようせい|လိုအပ်မှု|necessity|kebutuhan|tính cần thiết|pangangailangan
効果|こうか|အကျိုးသက်ရောက်မှု|effect|efek, dampak|hiệu quả|bisa, epekto
能力|のうりょく|စွမ်းရည်|ability|kemampuan|năng lực|kakayahan
技術|ぎじゅつ|နည်းပညာ ကျွမ်းကျင်မှု|technology, skill|teknologi, keterampilan|kỹ thuật|teknolohiya, kasanayan
知識|ちしき|ဗဟုသုတ|knowledge|pengetahuan|kiến thức|kaalaman
経験者|けいけんしゃ|အတွေ့အကြုံရှိသူ|experienced person|orang berpengalaman|người có kinh nghiệm|taong may karanasan
環境|かんきょう|ပတ်ဝန်းကျင်|environment|lingkungan|môi trường|kapaligiran
社会|しゃかい|လူ့အဖွဲ့အစည်း|society|masyarakat|xã hội|lipunan
経済|けいざい|စီးပွားရေး|economy|ekonomi|kinh tế|ekonomiya
将来|しょうらい|အနာဂတ်|future|masa depan|tương lai|hinaharap
現在|げんざい|လက်ရှိ|present, current|saat ini|hiện tại|kasalukuyan
意識|いしき|အသိစိတ် သတိပြုမှု|consciousness, awareness|kesadaran|ý thức|kamalayan
`.trim()
};

// ၂။ String Data များကို Multi-language Meanings Object အဖြစ် အော်တိုပြောင်းပေးမည့် Parser Function
function parseWords(text) {
  if (Array.isArray(text)) return text;

  return text
    .trim()
    .split("\n")
    .map((line) => {
      if (!line.trim()) return null;

      const parts = line.split("|");

      return {
        kanji: parts[0]?.trim() || "",
        reading: parts[1]?.trim() || "",
        meanings: {
          mm: parts[2]?.trim() || "",
          en: parts[3]?.trim() || "",
          id: parts[4]?.trim() || "",
          vi: parts[5]?.trim() || "",
          ph: parts[6]?.trim() || ""
        }
      };
    })
    .filter(Boolean);
}

const vocabularySets = {
  N5: parseWords(rawVocabularyData.N5),
  N4: parseWords(rawVocabularyData.N4),
  N3: parseWords(rawVocabularyData.N3)
};
let currentLevel = "";
let currentQuestion = 0;
let score = 0;
let answered = false;
let quizQuestions = [];
let isResultScreen = false;
let quizMode = "normal"; // "normal" または "listening"

// 間違えた単語を保存する
// 今回のクイズで間違えた単語だけを表示するためのリスト
let currentQuizWrongWords = [];

let reviewWords = {};
try {
  reviewWords = JSON.parse(
    localStorage.getItem("japaneseQuizReview") || "{}"
  ) || {};
} catch (error) {
  // データが壊れている場合は空から始める
  reviewWords = {};
}

const reviewScreen = document.getElementById("review-screen");
const reviewList = document.getElementById("review-list");
const reviewEmptyMessage = document.getElementById("review-empty-message");
const reviewBackButton = document.getElementById("review-back-button");

function saveReviewWords() {
  try {
    localStorage.setItem(
      "japaneseQuizReview",
      JSON.stringify(reviewWords)
    );
  } catch (error) {
    console.error("Could not save review words:", error);
  }
}

function addReviewWord(level, word) {
  if (!reviewWords[level]) {
    reviewWords[level] = [];
  }

  const exists = reviewWords[level].some(
    (item) => item.kanji === word.kanji
  );

  if (!exists) {
    reviewWords[level].push(word);
    saveReviewWords();
  }
}


function showReviewWords() {
  levelScreen.hidden = true;
  vocabularyScreen.hidden = true;
  quizScreen.hidden = true;
  reviewScreen.hidden = false;

  reviewList.innerHTML = "";

  const words = currentQuizWrongWords;

  reviewEmptyMessage.hidden = words.length > 0;

  words.forEach((word, index) => {
    const row = document.createElement("tr");

    [
      index + 1,
      word.kanji,
      word.reading,
      getMeaning(word)
    ].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    // 音声ボタンを追加
    const voiceCell = document.createElement("td");
    const voiceButton = document.createElement("button");

    voiceButton.textContent = "🔊";
    voiceButton.type = "button";
    voiceButton.addEventListener("click", () => {
      speakJapanese(`${word.kanji}、${word.reading}`);
    });

    voiceCell.appendChild(voiceButton);
    row.appendChild(voiceCell);

    // 覚えたボタン
    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "覚えた";
    deleteButton.addEventListener("click", () => {
      reviewWords[word.level] = reviewWords[word.level].filter(
        (item) => item.kanji !== word.kanji
      );

      if (reviewWords[word.level].length === 0) {
        delete reviewWords[word.level];
      }

      currentQuizWrongWords = currentQuizWrongWords.filter(
        (item) => !(item.level === word.level && item.kanji === word.kanji)
      );

      saveReviewWords();
      showReviewWords();
    });

    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);
    reviewList.appendChild(row);
  });
}

reviewBackButton.addEventListener("click", () => {
  reviewScreen.hidden = true;
  levelMenuScreen.hidden = false;
});


const levelScreen = document.getElementById("level-screen");
// レベル別メニューの設定
const levelMenuScreen = document.getElementById("level-menu-screen");
const levelMenuTitle = document.getElementById("level-menu-title");

const menuVocabularyButton = document.getElementById("menu-vocabulary-button");
const menuQuizButton = document.getElementById("menu-quiz-button");
const menuListeningButton = document.getElementById("menu-listening-button");
const listenButton = document.getElementById("listen-button");
const menuReadingButton = document.getElementById("menu-reading-button");
const levelMenuBackButton = document.getElementById("level-menu-back-button");
const vocabularyScreen = document.getElementById("vocabulary-screen");
const vocabularyTitle = document.getElementById("vocabulary-title");
const vocabularyList = document.getElementById("vocabulary-list");
const vocabularyBackButton = document.getElementById("vocabulary-back-button");
const startTestButton = document.getElementById("start-test-button");
const quizScreen = document.getElementById("quiz-screen");
const questionNumber = document.getElementById("question-number");
const questionTitle = document.getElementById("question");
const choicesBox = document.getElementById("choices");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const backButton = document.getElementById("back-button");
const scoreText = document.getElementById("score");

function shuffle(items) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

// 言葉ボタン
menuVocabularyButton.addEventListener("click", () => {
  levelMenuScreen.hidden = true;
  showVocabulary(currentLevel);
});

// クイズボタン
menuQuizButton.addEventListener("click", () => {
  levelMenuScreen.hidden = true;
  startQuiz("normal");
});

// リスニングボタン
menuListeningButton.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    alert("このブラウザは音声読み上げに対応していません。");
    return;
  }

  levelMenuScreen.hidden = true;
  startQuiz("listening");
});

// もう一度聞くボタン
listenButton.addEventListener("click", () => {
  const q = quizQuestions[currentQuestion];
  if (q) speakJapanese(q.word.reading);
});

// 文章ボタン
menuReadingButton.addEventListener("click", () => {
  levelMenuScreen.hidden = true;

  readingQuestions = prepareReadingQuestions(currentLevel);
  readingCurrentQuestion = 0;
  readingTotalScore = 0;

  readingScreen.hidden = false;
  showReadingQuestion();
});

// メニューに戻る
levelMenuBackButton.addEventListener("click", () => {
  levelMenuScreen.hidden = true;
  levelScreen.hidden = false;
});
function showVocabulary(level) {
  currentLevel = level;
  levelScreen.hidden = true;
  quizScreen.hidden = true;
  vocabularyScreen.hidden = false;

  vocabularyTitle.textContent = `${level} 単語一覧（${vocabularySets[level].length}語）`;
  vocabularyList.innerHTML = "";

  vocabularySets[level].forEach((word, index) => {
    const row = document.createElement("tr");

    [index + 1, word.kanji, word.reading, getMeaning(word)].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    // 音声ボタンを追加
    const voiceCell = document.createElement("td");
    const voiceButton = document.createElement("button");

    voiceButton.textContent = "🔊";
    voiceButton.type = "button";
    voiceButton.addEventListener("click", () => {
      speakJapanese(`${word.kanji}、${word.reading}`);
    });

    voiceCell.appendChild(voiceButton);
    row.appendChild(voiceCell);

    vocabularyList.appendChild(row);
  });
}
// ==========================================
// 1. LEVEL SELECTION LOGIC
// ==========================================
document.querySelectorAll("#level-screen .level-button").forEach((button) => {
  button.addEventListener("click", () => {
    currentLevel = button.dataset.level; 

    if (levelScreen) levelScreen.hidden = true;
    if (vocabularyScreen) vocabularyScreen.hidden = true;
    if (quizScreen) quizScreen.hidden = true;
    if (readingScreen) readingScreen.hidden = true;
    if (gameScreen) gameScreen.hidden = true;
    if (passageScreen) passageScreen.hidden = true;

    if (levelMenuTitle) {
      levelMenuTitle.textContent = `${currentLevel} メニュー`;
    }
    if (levelMenuScreen) {
      levelMenuScreen.hidden = false;
    }
  });
});

// ==========================================
// 2. WORD MATCHING GAME LOGIC
// ==========================================
const gameScreen = document.getElementById("game-screen");
const gameGrid = document.getElementById("game-grid");
const gameTimerEl = document.getElementById("game-timer");
const gameScoreEl = document.getElementById("game-score");
const menuGameButton = document.getElementById("menu-game-button");
const gameBackButton = document.getElementById("game-back-button");
const gameRestartButton = document.getElementById("game-restart-button");

let selectedTile = null;
let gameScore = 0;
let gameTimer = 60;
let gameInterval = null;
let gameOver = false;
let checking = false;

// ゲーム (言葉をつなぐ) ခလုတ်နှိပ်လျှင်
if (menuGameButton) {
  menuGameButton.addEventListener("click", () => {
    if (levelMenuScreen) levelMenuScreen.hidden = true;
    startGame();
  });
}

// မီနူးသို့ ပြန်သွားမည်
if (gameBackButton) {
  gameBackButton.addEventListener("click", () => {
    clearInterval(gameInterval);
    if (gameScreen) gameScreen.hidden = true;
    if (levelMenuScreen) levelMenuScreen.hidden = false;
  });
}

// တစ်ကြိမ်ပြန်ဆော့မည်
if (gameRestartButton) {
  gameRestartButton.addEventListener("click", startGame);
}

function endGame() {
  gameOver = true;
  clearInterval(gameInterval);
  if (gameGrid) gameGrid.classList.add("game-over");

  const timeUpMessage = {
    mm: `အချိန်ပြည့်သွားပါပြီ! ရရှိသောအမှတ်: ${gameScore}`,
    en: `Time's up! Your score: ${gameScore}`,
    id: `Waktu habis! Skor Anda: ${gameScore}`,
    vi: `Hết giờ! Điểm của bạn: ${gameScore}`,
    ph: `Tapos na ang oras! Ang iyong puntos: ${gameScore}`
  };

  // 画面を更新してからメッセージを表示する
  setTimeout(() => {
    alert(timeUpMessage[currentLang] || timeUpMessage.mm);
  }, 50);
}

function startGame() {
  if (gameScreen) gameScreen.hidden = false;

  gameScore = 0;
  gameTimer = 60;
  selectedTile = null;
  gameOver = false;
  checking = false;

  if (gameScoreEl) gameScoreEl.textContent = gameScore;
  if (gameTimerEl) gameTimerEl.textContent = gameTimer;

  // အချိန်စက်နာရီ
  clearInterval(gameInterval);
  gameInterval = setInterval(() => {
    gameTimer--;
    if (gameTimerEl) gameTimerEl.textContent = Math.max(gameTimer, 0);

    if (gameTimer <= 0) {
      endGame();
    }
  }, 1000);

  renderGameGrid();
}

function renderGameGrid() {
  if (!gameGrid || gameOver) return;

  gameGrid.innerHTML = "";
  gameGrid.classList.remove("game-over");
  selectedTile = null;
  checking = false;

  // ရွေးထားသော Level (သို့) Default N5 မှ Vocabulary Data ယူခြင်း
  const activeLevel = (currentLevel && vocabularySets[currentLevel]) ? currentLevel : "N5";
  const wordList = vocabularySets[activeLevel];

  if (!wordList || wordList.length === 0) {
    const message = document.createElement("p");
    message.style.gridColumn = "1 / -1";
    message.textContent = t("noWords");
    gameGrid.appendChild(message);
    return;
  }

  // အဓိပ္ပာယ် မတူညီသော စကားလုံး ၄ လုံးကို Random ရွေးမည် (ကတ်ပြား ၈ ခုဖြစ်မည်)
  const selectedWords = [];
  const usedMeanings = new Set();

  for (const word of shuffle(wordList)) {
    const meaning = getMeaning(word);
    if (!meaning || usedMeanings.has(meaning)) continue;

    usedMeanings.add(meaning);
    selectedWords.push(word);

    if (selectedWords.length === 4) break;
  }

  let tilesData = [];
  selectedWords.forEach((word) => {
    tilesData.push({
      id: word.kanji,
      text: `${word.kanji}\n(${word.reading})`,
      type: "jp"
    });
    tilesData.push({
      id: word.kanji,
      text: getMeaning(word),
      type: "meaning"
    });
  });

  // ကတ်ပြားများကို ရောမွှေမည်
  tilesData = shuffle(tilesData);

  // HTML Grid ထဲ ကတ်ပြားများ ထည့်မည်
  tilesData.forEach((item) => {
    const tileBtn = document.createElement("button");
    tileBtn.type = "button";
    tileBtn.className = "game-tile";
    tileBtn.innerText = item.text;
    tileBtn.dataset.id = item.id;

    tileBtn.addEventListener("click", () => {
      handleTileClick(tileBtn, item);
    });

    gameGrid.appendChild(tileBtn);
  });
}

function handleTileClick(tileBtn, item) {
  // ゲーム終了後・判定中はクリックを無視する
  if (gameOver || checking) return;
  if (tileBtn.classList.contains("matched") || tileBtn === selectedTile) return;

  // ဂျပန်စာဖြစ်လျှင် အသံထွက်ပေးမည်
  if (item.type === "jp" && typeof speakJapanese === "function") {
    speakJapanese(item.id);
  }

  if (!selectedTile) {
    selectedTile = tileBtn;
    tileBtn.classList.add("selected");
    return;
  }

  if (selectedTile.dataset.id === tileBtn.dataset.id) {
    // မှန်သွားပါက
    selectedTile.classList.remove("selected");
    selectedTile.classList.add("matched");
    tileBtn.classList.add("matched");
    selectedTile = null;

    gameScore += 10;
    if (gameScoreEl) gameScoreEl.textContent = gameScore;

    // ကတ်ပြား ကုန်သွားပါက နောက်တစ်ပွဲ ပေါ်မည်
    const remainingTiles = gameGrid.querySelectorAll(".game-tile:not(.matched)");
    if (remainingTiles.length === 0) {
      setTimeout(renderGameGrid, 500);
    }
  } else {
    // မှားသွားပါက (400ms အတွင်း တခြားကတ် မနှိပ်နိုင်ရန် လော့ခ်ချမည်)
    checking = true;
    tileBtn.classList.add("selected");

    setTimeout(() => {
      if (selectedTile) selectedTile.classList.remove("selected");
      tileBtn.classList.remove("selected");
      selectedTile = null;
      checking = false;
    }, 400);
  }
}

function speakJapanese(text) {
  if (!("speechSynthesis" in window)) {
    alert("このブラウザは音声読み上げに対応していません。");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.9;

  window.speechSynthesis.speak(utterance);
}


vocabularyBackButton.addEventListener("click", () => {
  vocabularyScreen.hidden = true;
  levelMenuScreen.hidden = false;
});

function createQuestion(word, direction, allWords) {
  const isJapaneseToMyanmar = direction === "ja-mm";

  const correctAnswer = isJapaneseToMyanmar
  ? getMeaning(word)
  : `${word.kanji}（${word.reading}）`;

  const getAnswer = (item) =>
  isJapaneseToMyanmar
    ? getMeaning(item)
    : `${item.kanji}（${item.reading}）`;

  const candidates = shuffle(
    allWords.filter(
      (item) =>
        getAnswer(item) !== correctAnswer &&
        getMeaning(item) !== getMeaning(word)
    )
  );

  const wrongAnswers = [];
  // 同じ意味の単語が選択肢に 2 つ入らないようにする
  const usedMeanings = new Set([getMeaning(word)]);

  for (const item of candidates) {
    const answer = getAnswer(item);
    const meaning = getMeaning(item);

    if (
      answer !== correctAnswer &&
      !wrongAnswers.includes(answer) &&
      !usedMeanings.has(meaning)
    ) {
      wrongAnswers.push(answer);
      usedMeanings.add(meaning);
    }

    if (wrongAnswers.length === 3) break;
  }

  const choices = shuffle([correctAnswer, ...wrongAnswers]);

  return {
    word,
    direction,
    choices,
    answer: choices.indexOf(correctAnswer)
  };
}

const QUIZ_LENGTH = 10;
const MAX_REVIEW_WORDS_PER_QUIZ = 4;

// 過去に間違えた単語を優先的に出題し、残りはランダムに選ぶ
function pickQuizWords(allWords) {
  const savedKanji = new Set(
    (reviewWords[currentLevel] || []).map((item) => item.kanji)
  );

  const priorityWords = shuffle(
    allWords.filter((word) => savedKanji.has(word.kanji))
  ).slice(0, MAX_REVIEW_WORDS_PER_QUIZ);

  const priorityKanji = new Set(priorityWords.map((word) => word.kanji));

  const otherWords = shuffle(
    allWords.filter((word) => !priorityKanji.has(word.kanji))
  ).slice(0, QUIZ_LENGTH - priorityWords.length);

  return shuffle([...priorityWords, ...otherWords]);
}

// 正解できた単語は復習リストから外す
function removeReviewWord(level, word) {
  if (!reviewWords[level]) return;

  const before = reviewWords[level].length;

  reviewWords[level] = reviewWords[level].filter(
    (item) => item.kanji !== word.kanji
  );

  const after = reviewWords[level].length;

  if (after === 0) {
    delete reviewWords[level];
  }

  if (after !== before) {
    saveReviewWords();
  }
}

function startQuiz(mode = "normal") {
  quizMode = mode;
  const allWords = vocabularySets[currentLevel];

  quizQuestions = pickQuizWords(allWords)
    .map((word) => {
      if (quizMode === "listening") {
        // 音声を聞いて意味を選ぶ（選択肢は意味）
        const question = createQuestion(word, "ja-mm", allWords);
        question.direction = "listening";
        return question;
      }

      const direction = Math.random() < 0.5 ? "ja-mm" : "mm-ja";
      return createQuestion(word, direction, allWords);
    });

  currentQuestion = 0;
  score = 0;
  isResultScreen = false;
  currentQuizWrongWords = [];
  const oldReviewButton = document.getElementById("result-review-button");

if (oldReviewButton) {
  oldReviewButton.hidden = true;
}

  vocabularyScreen.hidden = true;
  levelScreen.hidden = true;
  quizScreen.hidden = false;

  showQuestion();
}

startTestButton.addEventListener("click", () => startQuiz("normal"));

function showQuestion() {
  answered = false;
  isResultScreen = false;

  const q = quizQuestions[currentQuestion];

  const modeLabel = quizMode === "listening" ? "・リスニング" : "";

  questionNumber.textContent =
    `${currentLevel}${modeLabel}・第${currentQuestion + 1}問 / 全${quizQuestions.length}問`;

  listenButton.hidden = q.direction !== "listening";

  if (q.direction === "listening") {
    questionTitle.textContent = "音声を聞いて、意味を選んでください";
    // 読み方（かな）で読み上げると誤読が少ない
    speakJapanese(q.word.reading);
  } else if (q.direction === "ja-mm") {
    questionTitle.textContent =
      `「${q.word.kanji}（${q.word.reading}）」の意味は？`;
  } else {
    questionTitle.textContent =
  `「${getMeaning(q.word)}」は日本語で何ですか？`;
  }

  feedback.textContent = "";
  nextButton.hidden = true;
  nextButton.textContent =
    currentQuestion === quizQuestions.length - 1
      ? "結果を見る"
      : "次の問題";

  choicesBox.innerHTML = "";

  q.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.textContent = choice;

    button.addEventListener("click", () => {
      checkAnswer(index);
    });

    choicesBox.appendChild(button);
  });

  scoreText.textContent = `スコア：${score} / ${quizQuestions.length}点`;
}

function checkAnswer(selectedIndex) {
  if (answered) return;

  answered = true;

  const q = quizQuestions[currentQuestion];
  const buttons = choicesBox.querySelectorAll("button");

  buttons.forEach((button) => {
    button.disabled = true;
  });

  if (selectedIndex === q.answer) {
    score++;
    removeReviewWord(currentLevel, q.word);
    feedback.textContent =
      q.direction === "listening"
        ? `正解です！ 🎉　${q.word.kanji}（${q.word.reading}）`
        : "正解です！ 🎉";
    feedback.style.color = "green";
  } else {
    feedback.textContent =
      q.direction === "listening"
        ? `不正解です。正解：${q.choices[q.answer]}　${q.word.kanji}（${q.word.reading}）`
        : `不正解です。正解：${q.choices[q.answer]}`;
    feedback.style.color = "crimson";

    addReviewWord(currentLevel, q.word);

    const alreadyListed = currentQuizWrongWords.some(
      (item) => item.level === currentLevel && item.kanji === q.word.kanji
    );
    if (!alreadyListed) {
      currentQuizWrongWords.push({ ...q.word, level: currentLevel });
    }
  }

  scoreText.textContent = `スコア：${score} / ${quizQuestions.length}点`;
  nextButton.hidden = false;
}

nextButton.addEventListener("click", () => {
  if (isResultScreen) {
    startQuiz(quizMode);
    return;
  }

  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showResult();
  }
});


function showResult() {
  isResultScreen = true;

  listenButton.hidden = true;
  window.speechSynthesis?.cancel();

  questionNumber.textContent =
    `${currentLevel}${quizMode === "listening" ? "・リスニング" : ""}・クイズ結果`;
  questionTitle.textContent = `${quizQuestions.length}問中 ${score}問正解！`;
  choicesBox.innerHTML = "";

  feedback.textContent =
    score >= 8
      ? "すばらしい！よくできました！"
      : "お疲れ様！もう一度復習しよう！";

  nextButton.hidden = false;
  nextButton.textContent = "もう一度挑戦する";

  let reviewButton = document.getElementById("result-review-button");

  if (!reviewButton) {
    reviewButton = document.createElement("button");
    reviewButton.id = "result-review-button";
    reviewButton.textContent = "間違えた単語を復習する";
    nextButton.insertAdjacentElement("afterend", reviewButton);
  }

  reviewButton.onclick = showReviewWords;
  reviewButton.hidden = currentQuizWrongWords.length === 0;
}


backButton.addEventListener("click", () => {
  listenButton.hidden = true;
  window.speechSynthesis?.cancel();
  quizScreen.hidden = true;
  levelMenuScreen.hidden = false;
});
// 文章読解・穴埋め問題


const readingQuestionData = {

  N5: [
    {
      sentence: "私は毎日（　　　）で日本語を勉強します。",
      choices: ["学校", "病院", "銀行", "会社"],
      answer: 0
    },
    {
      sentence: "学校で日本語を教えてくれるのは（　　　）です。",
      choices: ["友達", "先生", "家族", "学生"],
      answer: 1
    },
    {
      sentence: "日曜日に仲のいい（　　　）と映画を見ました。",
      choices: ["先生", "会社員", "友達", "学生"],
      answer: 2
    },
    {
      sentence: "私は毎朝（　　　）で会社へ行きます。",
      choices: ["料理", "写真", "時計", "電車"],
      answer: 3
    },
    {
      sentence: "明日の（　　　）はいいです。",
      choices: ["天気", "時間", "名前", "仕事"],
      answer: 0
    },
    {
      sentence: "休みの日は（　　　）で本を読みます。",
      choices: ["病院", "図書館", "銀行", "会社"],
      answer: 1
    },
    {
      sentence: "私は毎日（　　　）を飲みます。",
      choices: ["水", "魚", "野菜", "新聞"],
      answer: 0
    },
    {
      sentence: "旅行に行って、たくさん（　　　）を撮りました。",
      choices: ["映画", "新聞", "料理", "写真"],
      answer: 3
    },
    {
      sentence: "毎晩、家族と一緒においしい（　　　）を食べます。",
      choices: ["料理", "音楽", "時間", "電話"],
      answer: 0
    },
    {
      sentence: "毎朝（　　　）を読んで、ニュースを知ります。",
      choices: ["写真", "新聞", "天気", "自転車"],
      answer: 1
    }
  ],

  N4: [
    {
      sentence: "日本へ行く前に、旅行の（　　　）をしました。",
      choices: ["準備", "失敗", "故障", "景色"],
      answer: 0
    },
    {
      sentence: "分からないことがあれば、先生に（　　　）してください。",
      choices: ["予約", "相談", "運転", "卒業"],
      answer: 1
    },
    {
      sentence: "明日の会議について、みんなに（　　　）しました。",
      choices: ["修理", "入院", "連絡", "退院"],
      answer: 2
    },
    {
      sentence: "車を運転するときは、安全に（　　　）してください。",
      choices: ["招待", "成功", "安心", "注意"],
      answer: 3
    },
    {
      sentence: "病気がひどくなったので、病院に（　　　）しました。",
      choices: ["入院", "卒業", "修理", "予約"],
      answer: 0
    },
    {
      sentence: "友達との（　　　）を忘れないでください。",
      choices: ["景色", "約束", "文化", "経験"],
      answer: 1
    },
    {
      sentence: "この機械は（　　　）しているので、使えません。",
      choices: ["成功", "説明", "故障", "安心"],
      answer: 2
    },
    {
      sentence: "日本の（　　　）について勉強しています。",
      choices: ["理由", "場合", "住所", "文化"],
      answer: 3
    },
    {
      sentence: "試験に合格して、とても（　　　）しました。",
      choices: ["安心", "失敗", "残念", "複雑"],
      answer: 0
    },
    {
      sentence: "電車の時間を調べるために、駅で（　　　）を見ました。",
      choices: ["説明書", "案内", "習慣", "気持ち"],
      answer: 1
    }
  ],
  N3: [
    {
      sentence: "毎日練習したので、日本語が少しずつ（　　　）きました。",
      choices: ["上手になって", "危険になって", "自由になって", "残念になって"],
      answer: 0
    },
    {
      sentence: "電車が遅れた（　　　）、授業に間に合いませんでした。",
      choices: ["ために", "ところ", "ばかり", "かわりに"],
      answer: 0
    },
    {
      sentence: "分からない言葉の意味を辞書で（　　　）しました。",
      choices: ["説明", "確認", "紹介", "相談"],
      answer: 1
    },
    {
      sentence: "健康のために、毎日運動する（　　　）にしています。",
      choices: ["予定", "経験", "習慣", "理由"],
      answer: 2
    },
    {
      sentence: "この問題は難しいですが、最後まで（　　　）みます。",
      choices: ["あきらめて", "比べて", "続いて", "頑張って"],
      answer: 3
    },
    {
      sentence: "雨が降りそうなので、傘を持って行った（　　　）です。",
      choices: ["ほう", "ほうがいい", "こと", "もの"],
      answer: 1
    },
    {
      sentence: "彼は約束の時間に（　　　）来ます。",
      choices: ["必ず", "急に", "特に", "十分"],
      answer: 0
    },
    {
      sentence: "この説明は少し（　　　）ので、もう一度聞きたいです。",
      choices: ["安全", "複雑", "便利", "自由"],
      answer: 1
    },
    {
      sentence: "試験に合格できるように、毎日勉強を（　　　）います。",
      choices: ["考えて", "比べて", "続けて", "決めて"],
      answer: 2
    },
    {
      sentence: "困ったときは、一人で考えないで先生に（　　　）に乗ってもらいましょう。",
      choices: ["連絡", "確認", "説明", "相談"],
      answer: 3
    }
  ]
};

// ==========================================
// 長文読解（短い文章を読んで質問に答える）
// ==========================================
const passageData = {
  N5: [
    {
      title: "私の朝",
      text: "私は毎朝六時に起きます。顔を洗って、朝ごはんを食べます。朝ごはんはパンと牛乳です。七時に家を出て、電車で会社へ行きます。会社まで三十分かかります。",
      questions: [
        {
          question: "私は毎朝何時に起きますか。",
          choices: ["五時", "六時", "七時", "八時"],
          answer: 1,
          explanation: "「毎朝六時に起きます」と書いてあります。"
        },
        {
          question: "朝ごはんに何を食べますか。",
          choices: ["パンと牛乳", "ご飯と魚", "果物だけ", "何も食べません"],
          answer: 0,
          explanation: "「朝ごはんはパンと牛乳です」と書いてあります。"
        },
        {
          question: "私はどうやって会社へ行きますか。",
          choices: ["電車で行きます", "自転車で行きます", "歩いて行きます", "車で行きます"],
          answer: 0,
          explanation: "「電車で会社へ行きます」と書いてあります。"
        }
      ]
    },
    {
      title: "日曜日",
      text: "昨日は日曜日でした。天気がよかったので、友達と公園へ行きました。公園でサンドイッチを食べて、写真をたくさん撮りました。そのあと、一人でスーパーで買い物をして、家に帰りました。",
      questions: [
        {
          question: "昨日の天気はどうでしたか。",
          choices: ["よかったです", "雨でした", "寒かったです", "暑かったです"],
          answer: 0,
          explanation: "「天気がよかったので」と書いてあります。"
        },
        {
          question: "公園で何をしましたか。",
          choices: [
            "サンドイッチを食べて、写真を撮りました",
            "本を読んで、水を飲みました",
            "映画を見ました",
            "勉強をしました"
          ],
          answer: 0,
          explanation: "「公園でサンドイッチを食べて、写真をたくさん撮りました」と書いてあります。"
        },
        {
          question: "そのあと、私はどこで買い物をしましたか。",
          choices: ["スーパー", "デパート", "駅", "図書館"],
          answer: 0,
          explanation: "「一人でスーパーで買い物をして」と書いてあります。"
        }
      ]
    },
    {
      title: "田中さんの家族",
      text: "田中さんの家族は四人です。お父さんは銀行で仕事をしています。お母さんは学校の先生です。弟は中学生で、毎日サッカーをします。田中さんは大学生で、図書館でよく勉強します。",
      questions: [
        {
          question: "田中さんの家族は何人ですか。",
          choices: ["三人", "四人", "五人", "六人"],
          answer: 1,
          explanation: "最初に「家族は四人です」と書いてあります。"
        },
        {
          question: "お母さんの仕事は何ですか。",
          choices: ["学校の先生", "銀行の会社員", "学生", "医者"],
          answer: 0,
          explanation: "「お母さんは学校の先生です」と書いてあります。"
        },
        {
          question: "田中さんはよくどこで勉強しますか。",
          choices: ["図書館", "家", "学校の教室", "会社"],
          answer: 0,
          explanation: "「図書館でよく勉強します」と書いてあります。"
        }
      ]
    },
    {
      title: "誕生日のプレゼント",
      text: "今日は友達の誕生日です。私はデパートで本を買いました。五百円の本です。それから、花も買いました。花は三百円でした。",
      questions: [
        {
          question: "今日は誰の誕生日ですか。",
          choices: ["友達", "私", "先生", "お母さん"],
          answer: 0,
          explanation: "「今日は友達の誕生日です」と書いてあります。"
        },
        {
          question: "私は何を買いましたか。",
          choices: ["本と花", "本と時計", "花と水", "本と新聞"],
          answer: 0,
          explanation: "「本を買いました」「花も買いました」と書いてあります。"
        },
        {
          question: "全部でいくらでしたか。",
          choices: ["五百円", "三百円", "八百円", "千円"],
          answer: 2,
          explanation: "本が五百円、花が三百円なので、全部で八百円です。"
        }
      ]
    },
    {
      title: "コンビニ",
      text: "駅の前にコンビニがあります。朝は、会社へ行く人がコーヒーやおにぎりを買います。昼は、お弁当を買う人が多いです。二十四時間開いていますから、夜も買い物ができます。私は毎日、帰りにコンビニで牛乳を買います。",
      questions: [
        {
          question: "コンビニはどこにありますか。",
          choices: [
            "駅の前",
            "学校の前",
            "病院のとなり",
            "公園の中"
          ],
          answer: 0,
          explanation: "「駅の前にコンビニがあります」と書いてあります。"
        },
        {
          question: "朝、会社へ行く人は何を買いますか。",
          choices: [
            "お弁当",
            "牛乳",
            "コーヒーやおにぎり",
            "新聞"
          ],
          answer: 2,
          explanation: "「朝は、…コーヒーやおにぎりを買います」と書いてあります。"
        },
        {
          question: "私は毎日、帰りに何を買いますか。",
          choices: [
            "コーヒー",
            "牛乳",
            "お弁当",
            "おにぎり"
          ],
          answer: 1,
          explanation: "「帰りにコンビニで牛乳を買います」と書いてあります。"
        }
      ]
    },
    {
      title: "雨の日",
      text: "今日は朝から雨です。とても寒いです。私はコートを着て、傘を持って、学校へ行きます。昼ごはんは学校の食堂で友達と食べます。明日は天気がいいですから、友達と公園へ行きたいです。",
      questions: [
        {
          question: "今日の天気はどうですか。",
          choices: [
            "晴れで、暑いです",
            "雨で、寒いです",
            "曇りで、暖かいです",
            "雪です"
          ],
          answer: 1,
          explanation: "「朝から雨です。とても寒いです」と書いてあります。"
        },
        {
          question: "私は何を持って学校へ行きますか。",
          choices: [
            "自転車",
            "本",
            "写真",
            "傘"
          ],
          answer: 3,
          explanation: "「傘を持って、学校へ行きます」と書いてあります。"
        },
        {
          question: "明日は何をしたいですか。",
          choices: [
            "友達と公園へ行きたいです",
            "学校で勉強したいです",
            "家で寝たいです",
            "映画を見たいです"
          ],
          answer: 0,
          explanation: "「友達と公園へ行きたいです」と書いてあります。"
        }
      ]
    },
    {
      title: "私の部屋",
      text: "私の部屋は二階にあります。部屋の中に、ベッドと机があります。机の上に、本とパソコンがあります。窓の近くに、小さい花があります。毎晩、この部屋で日本語を勉強します。",
      questions: [
        {
          question: "私の部屋はどこにありますか。",
          choices: [
            "一階",
            "三階",
            "二階",
            "地下"
          ],
          answer: 2,
          explanation: "「私の部屋は二階にあります」と書いてあります。"
        },
        {
          question: "机の上に何がありますか。",
          choices: [
            "本とパソコン",
            "花と時計",
            "ベッド",
            "新聞とテレビ"
          ],
          answer: 0,
          explanation: "「机の上に、本とパソコンがあります」と書いてあります。"
        },
        {
          question: "毎晩、この部屋で何をしますか。",
          choices: [
            "映画を見ます",
            "ご飯を食べます",
            "友達と遊びます",
            "日本語を勉強します"
          ],
          answer: 3,
          explanation: "「毎晩、この部屋で日本語を勉強します」と書いてあります。"
        }
      ]
    },
    {
      title: "レストラン",
      text: "昨日の夜、家族とレストランへ行きました。父はステーキ、母は魚、私はカレーを食べました。弟は肉が好きですから、ハンバーグを食べました。食事のあとに、みんなでアイスクリームを食べました。とてもおいしかったです。",
      questions: [
        {
          question: "昨日の夜、誰とレストランへ行きましたか。",
          choices: [
            "友達",
            "家族",
            "先生",
            "会社の人"
          ],
          answer: 1,
          explanation: "「家族とレストランへ行きました」と書いてあります。"
        },
        {
          question: "魚を食べたのは誰ですか。",
          choices: [
            "父",
            "私",
            "母",
            "弟"
          ],
          answer: 2,
          explanation: "「母は魚」と書いてあります。"
        },
        {
          question: "食事のあとに、何を食べましたか。",
          choices: [
            "アイスクリーム",
            "ケーキ",
            "果物",
            "パン"
          ],
          answer: 0,
          explanation: "「食事のあとに、みんなでアイスクリームを食べました」と書いてあります。"
        }
      ]
    }
  ],

  N4: [
    {
      title: "引っ越し",
      text: "来月、私は新しいアパートに引っ越します。今のアパートは駅から遠くて、会社まで一時間かかります。新しいアパートは駅から歩いて五分なので、とても便利です。ただ、家賃が今より一万円高くなります。でも、通勤の時間が短くなるので、引っ越すことに決めました。",
      questions: [
        {
          question: "今のアパートの問題は何ですか。",
          choices: ["駅から遠いこと", "家賃が高いこと", "部屋が狭いこと", "古いこと"],
          answer: 0,
          explanation: "「駅から遠くて、会社まで一時間かかります」と書いてあります。"
        },
        {
          question: "新しいアパートについて、正しいものはどれですか。",
          choices: [
            "駅に近いが、家賃は高くなる",
            "駅から遠いが、家賃は安い",
            "駅に近くて、家賃も安い",
            "会社から遠くなる"
          ],
          answer: 0,
          explanation: "駅から歩いて五分で、家賃は今より一万円高くなります。"
        },
        {
          question: "「私」はなぜ引っ越すことに決めましたか。",
          choices: [
            "通勤の時間が短くなるから",
            "家賃が安くなるから",
            "友達が近くに住んでいるから",
            "部屋が広くなるから"
          ],
          answer: 0,
          explanation: "「通勤の時間が短くなるので、引っ越すことに決めました」と書いてあります。"
        }
      ]
    },
    {
      title: "料理教室",
      text: "先週の土曜日、友達に誘われて料理教室に行きました。先生はとても親切で、初めての私にもやさしく教えてくれました。その日は、カレーとサラダを作りました。自分で作った料理はとてもおいしかったです。来月もまた行きたいと思っています。",
      questions: [
        {
          question: "「私」は誰に誘われて料理教室に行きましたか。",
          choices: ["友達", "先生", "家族", "会社の人"],
          answer: 0,
          explanation: "「友達に誘われて」と書いてあります。"
        },
        {
          question: "その日、何を作りましたか。",
          choices: ["カレーとサラダ", "スープとパン", "ケーキ", "魚の料理"],
          answer: 0,
          explanation: "「カレーとサラダを作りました」と書いてあります。"
        },
        {
          question: "「私」は料理教室についてどう思っていますか。",
          choices: ["また行きたい", "もう行きたくない", "難しすぎた", "高すぎる"],
          answer: 0,
          explanation: "「来月もまた行きたいと思っています」と書いてあります。"
        }
      ]
    },
    {
      title: "電車が止まった朝",
      text: "今朝、電車が事故で止まってしまいました。会社に遅れそうだったので、すぐに電話をして、遅れる理由を説明しました。課長は「大丈夫ですよ。気をつけて来てください」と言ってくれました。結局、三十分遅れて会社に着きました。連絡しておいて、本当によかったと思いました。",
      questions: [
        {
          question: "電車はどうして止まりましたか。",
          choices: ["事故のため", "雨のため", "故障のため", "地震のため"],
          answer: 0,
          explanation: "「電車が事故で止まってしまいました」と書いてあります。"
        },
        {
          question: "遅れそうだったとき、「私」は最初に何をしましたか。",
          choices: ["会社に電話をした", "タクシーに乗った", "友達にメールをした", "家に帰った"],
          answer: 0,
          explanation: "「すぐに電話をして、遅れる理由を説明しました」と書いてあります。"
        },
        {
          question: "「私」は何分遅れて会社に着きましたか。",
          choices: ["十分", "二十分", "三十分", "一時間"],
          answer: 2,
          explanation: "「三十分遅れて会社に着きました」と書いてあります。"
        }
      ]
    },
    {
      title: "日本語の勉強",
      text: "私は去年から日本語を勉強しています。最初は漢字が難しくて、何度も忘れてしまいました。でも、毎日十個ずつ覚えるようにしたら、少しずつ読めるようになりました。今は、日本語のニュースを読むのが楽しいです。",
      questions: [
        {
          question: "「私」はいつから日本語を勉強していますか。",
          choices: ["去年から", "今年から", "先月から", "来年から"],
          answer: 0,
          explanation: "「去年から日本語を勉強しています」と書いてあります。"
        },
        {
          question: "最初は何が難しかったですか。",
          choices: ["漢字", "発音", "文法", "会話"],
          answer: 0,
          explanation: "「最初は漢字が難しくて」と書いてあります。"
        },
        {
          question: "読めるようになったのはなぜですか。",
          choices: [
            "毎日少しずつ覚えたから",
            "先生に習ったから",
            "新しい辞書を買ったから",
            "日本へ行ったから"
          ],
          answer: 0,
          explanation: "「毎日十個ずつ覚えるようにしたら、少しずつ読めるようになりました」と書いてあります。"
        }
      ]
    },
    {
      title: "町のボランティア",
      text: "先月、私は町のそうじのボランティアに参加しました。朝八時に公園に集まって、みんなでごみを拾いました。最初は少し恥ずかしかったですが、近所の人と話しているうちに、楽しくなりました。二時間で、大きいごみ袋が十個になりました。これからも続けたいと思います。",
      questions: [
        {
          question: "何時に公園に集まりましたか。",
          choices: [
            "七時",
            "八時",
            "九時",
            "十時"
          ],
          answer: 1,
          explanation: "「朝八時に公園に集まって」と書いてあります。"
        },
        {
          question: "最初、「私」はどう感じましたか。",
          choices: [
            "少し恥ずかしかった",
            "とても楽しかった",
            "とても疲れた",
            "退屈だった"
          ],
          answer: 0,
          explanation: "「最初は少し恥ずかしかったですが」と書いてあります。"
        },
        {
          question: "二時間で、ごみ袋はいくつになりましたか。",
          choices: [
            "二個",
            "五個",
            "二十個",
            "十個"
          ],
          answer: 3,
          explanation: "「大きいごみ袋が十個になりました」と書いてあります。"
        }
      ]
    },
    {
      title: "スマートフォン",
      text: "最近、スマートフォンを使う時間が長くなりすぎたと思います。寝る前にずっと動画を見てしまうので、朝起きるのがつらくなりました。そこで、夜十時以降はスマートフォンを見ないことにしました。最初は大変でしたが、今は本を読む時間が増えて、よく眠れるようになりました。",
      questions: [
        {
          question: "「私」の問題は何でしたか。",
          choices: [
            "本を読む時間がないこと",
            "電話代が高いこと",
            "寝る前に動画を見すぎて、朝起きるのがつらくなったこと",
            "動画が見られないこと"
          ],
          answer: 2,
          explanation: "「寝る前にずっと動画を見てしまうので、朝起きるのがつらくなりました」と書いてあります。"
        },
        {
          question: "「私」は何を決めましたか。",
          choices: [
            "夜十時以降はスマートフォンを見ないこと",
            "動画をぜんぶ消すこと",
            "スマートフォンを買い替えること",
            "朝五時に起きること"
          ],
          answer: 0,
          explanation: "「夜十時以降はスマートフォンを見ないことにしました」と書いてあります。"
        },
        {
          question: "今の「私」はどう変わりましたか。",
          choices: [
            "動画を見る時間が増えた",
            "本を読む時間が増え、よく眠れるようになった",
            "朝起きるのがもっとつらくなった",
            "友達が増えた"
          ],
          answer: 1,
          explanation: "「本を読む時間が増えて、よく眠れるようになりました」と書いてあります。"
        }
      ]
    },
    {
      title: "旅行の計画",
      text: "来月、友達と京都へ旅行に行きます。新幹線のチケットは、もう予約しました。ホテルは駅から近いところを選びました。一日目はお寺を見て、二日目は有名なお菓子を作る体験をする予定です。天気がよければいいと思います。",
      questions: [
        {
          question: "「私」は何で京都へ行きますか。",
          choices: [
            "飛行機",
            "バス",
            "自動車",
            "新幹線"
          ],
          answer: 3,
          explanation: "「新幹線のチケットは、もう予約しました」と書いてあります。"
        },
        {
          question: "ホテルはどんなところですか。",
          choices: [
            "駅から近いところ",
            "とても安いところ",
            "海の近くのところ",
            "大きい公園のとなり"
          ],
          answer: 0,
          explanation: "「ホテルは駅から近いところを選びました」と書いてあります。"
        },
        {
          question: "二日目は何をする予定ですか。",
          choices: [
            "お寺を見ること",
            "買い物",
            "お菓子を作る体験",
            "温泉に入ること"
          ],
          answer: 2,
          explanation: "「二日目は有名なお菓子を作る体験をする予定です」と書いてあります。"
        }
      ]
    },
    {
      title: "病院へ行った日",
      text: "昨日、頭が痛くて熱もあったので、会社を休んで病院へ行きました。医者に「かぜですね。今日は薬を飲んで、ゆっくり休んでください」と言われました。家に帰って、薬を飲んで、夜まで寝ました。今朝は熱が下がったので、元気になりました。",
      questions: [
        {
          question: "昨日、会社を休んだのはなぜですか。",
          choices: [
            "旅行に行ったから",
            "頭が痛くて熱があったから",
            "友達に会ったから",
            "仕事がなかったから"
          ],
          answer: 1,
          explanation: "「頭が痛くて熱もあったので、会社を休んで」と書いてあります。"
        },
        {
          question: "医者は何と言いましたか。",
          choices: [
            "薬を飲んで、ゆっくり休むように",
            "会社へ行くように",
            "毎日運動するように",
            "入院するように"
          ],
          answer: 0,
          explanation: "「薬を飲んで、ゆっくり休んでください」と言われました。"
        },
        {
          question: "今朝の「私」の様子はどうですか。",
          choices: [
            "まだ熱がある",
            "頭が痛くて動けない",
            "熱が下がって、元気になった",
            "これから病院へ行く"
          ],
          answer: 2,
          explanation: "「今朝は熱が下がったので、元気になりました」と書いてあります。"
        }
      ]
    }
  ],

  N3: [
    {
      title: "エコバッグ",
      text: "最近、買い物にエコバッグを持って行く人が増えています。その理由は、レジ袋が有料になったことと、環境問題への関心が高まったことです。私も最初は面倒だと思っていましたが、毎回持って行くうちに習慣になりました。小さなことですが、ごみを減らすことにつながると思います。",
      questions: [
        {
          question: "エコバッグを持って行く人が増えた理由として、正しいものはどれですか。",
          choices: [
            "レジ袋が有料になり、環境への関心も高まったから",
            "エコバッグが安くなったから",
            "スーパーが遠くなったから",
            "ごみが増えたから"
          ],
          answer: 0,
          explanation: "理由として、レジ袋が有料になったことと、環境問題への関心が高まったことが挙げられています。"
        },
        {
          question: "「私」は最初、エコバッグについてどう思っていましたか。",
          choices: ["面倒だ", "便利だ", "高い", "おしゃれだ"],
          answer: 0,
          explanation: "「最初は面倒だと思っていました」と書いてあります。"
        },
        {
          question: "「私」の考えに合うものはどれですか。",
          choices: [
            "小さなことでも、ごみを減らすことにつながる",
            "エコバッグは意味がない",
            "レジ袋のほうが便利だ",
            "環境問題は自分には関係ない"
          ],
          answer: 0,
          explanation: "最後に「ごみを減らすことにつながると思います」と書いてあります。"
        }
      ]
    },
    {
      title: "アルバイト",
      text: "大学二年生のとき、私は駅前のカフェでアルバイトを始めました。最初はお客さんの注文を間違えたり、コーヒーをこぼしたりして、失敗ばかりでした。店長に何度も注意されて、やめたいと思ったこともあります。しかし、先輩が丁寧に教えてくれたおかげで、少しずつ仕事に慣れました。今では、お客さんから「ありがとう」と言われるのが一番うれしいです。",
      questions: [
        {
          question: "「私」は、アルバイトを始めたころ、どんな様子でしたか。",
          choices: [
            "失敗が多かった",
            "すぐに仕事に慣れた",
            "店長にほめられた",
            "お客さんが少なかった"
          ],
          answer: 0,
          explanation: "「失敗ばかりでした」と書いてあります。"
        },
        {
          question: "「私」が仕事に慣れたのは、なぜですか。",
          choices: [
            "先輩が丁寧に教えてくれたから",
            "店長が代わったから",
            "給料が上がったから",
            "お客さんが減ったから"
          ],
          answer: 0,
          explanation: "「先輩が丁寧に教えてくれたおかげで」と書いてあります。"
        },
        {
          question: "今、「私」が一番うれしいことは何ですか。",
          choices: [
            "お客さんにお礼を言われること",
            "給料をもらうこと",
            "店長にほめられること",
            "休みの日が増えること"
          ],
          answer: 0,
          explanation: "「お客さんから『ありがとう』と言われるのが一番うれしいです」と書いてあります。"
        }
      ]
    },
    {
      title: "オンライン授業",
      text: "最近、多くの学校でオンライン授業が行われるようになりました。家にいながら授業を受けられるので、通学の時間が節約できるという利点があります。一方で、友達と直接会って話す機会が減り、さびしく感じる学生も少なくありません。また、画面を長時間見るため、目が疲れるという意見もあります。",
      questions: [
        {
          question: "オンライン授業の利点として挙げられているのは何ですか。",
          choices: [
            "通学の時間が節約できること",
            "友達とたくさん話せること",
            "目が疲れないこと",
            "宿題がなくなること"
          ],
          answer: 0,
          explanation: "「通学の時間が節約できるという利点があります」と書いてあります。"
        },
        {
          question: "さびしく感じる学生がいるのは、なぜですか。",
          choices: [
            "友達と直接会う機会が減ったから",
            "授業が難しいから",
            "先生が厳しいから",
            "宿題が多いから"
          ],
          answer: 0,
          explanation: "「友達と直接会って話す機会が減り」と書いてあります。"
        },
        {
          question: "この文章の内容に合っているものはどれですか。",
          choices: [
            "オンライン授業には、利点も問題もある",
            "オンライン授業には、問題がない",
            "学生は全員さびしいと感じている",
            "目が疲れるという意見はない"
          ],
          answer: 0,
          explanation: "利点とともに、さびしさや目の疲れといった問題も挙げられています。"
        }
      ]
    },
    {
      title: "天気予報",
      text: "天気予報は、毎日の生活に欠かせない情報です。朝、天気予報を見て、傘を持って行くかどうか決める人も多いでしょう。ただし、予報は必ず当たるとは限りません。ですから、空の様子を見たり、スマートフォンのアプリで雨雲の動きを確認したりすると、より安心です。",
      questions: [
        {
          question: "天気予報について、文章ではどう言っていますか。",
          choices: [
            "毎日の生活に欠かせない情報だ",
            "いつも必ず当たる",
            "ほとんど当たらない",
            "朝にしか見られない"
          ],
          answer: 0,
          explanation: "最初に「毎日の生活に欠かせない情報です」と書いてあります。"
        },
        {
          question: "「予報は必ず当たるとは限りません」の意味に近いものはどれですか。",
          choices: [
            "当たらないこともある",
            "いつも当たる",
            "一度も当たらない",
            "予報は見なくてもいい"
          ],
          answer: 0,
          explanation: "「〜とは限りません」は「そうでない場合もある」という意味です。"
        },
        {
          question: "より安心するために、どうするとよいと言っていますか。",
          choices: [
            "空の様子を見たり、雨雲の動きを確認したりする",
            "傘を二本持って行く",
            "天気予報を見ない",
            "雨の日は家から出ない"
          ],
          answer: 0,
          explanation: "「空の様子を見たり、…雨雲の動きを確認したりすると、より安心です」と書いてあります。"
        }
      ]
    },
    {
      title: "一人暮らし",
      text: "大学に入ってから、私は一人暮らしを始めました。最初は自由でうれしかったのですが、料理や洗濯を全部自分でしなければならず、思ったより大変でした。特に、忙しいときの食事は、コンビニのお弁当ですませることが多く、健康が心配になりました。そこで、週末にまとめて料理を作って冷凍することにしました。おかげで、平日も栄養のある食事がとれるようになりました。",
      questions: [
        {
          question: "「私」が思ったより大変だと感じたのは何ですか。",
          choices: [
            "料理や洗濯を全部自分ですること",
            "友達を作ること",
            "大学の勉強",
            "お金を払うこと"
          ],
          answer: 0,
          explanation: "「料理や洗濯を全部自分でしなければならず、思ったより大変でした」と書いてあります。"
        },
        {
          question: "「私」が健康を心配したのは、なぜですか。",
          choices: [
            "運動する時間がなかったから",
            "夜遅くまで起きていたから",
            "忙しいときにコンビニのお弁当が多かったから",
            "野菜が高かったから"
          ],
          answer: 2,
          explanation: "「コンビニのお弁当ですませることが多く、健康が心配になりました」と書いてあります。"
        },
        {
          question: "「私」は、どうすることにしましたか。",
          choices: [
            "毎日外食する",
            "週末にまとめて料理を作って、冷凍する",
            "実家に戻って暮らす",
            "食事の回数を減らす"
          ],
          answer: 1,
          explanation: "「週末にまとめて料理を作って冷凍することにしました」と書いてあります。"
        }
      ]
    },
    {
      title: "読書の習慣",
      text: "私は子どものころ、本を読むのが苦手でした。しかし、社会人になってから、通勤の電車で毎日少しずつ読むようにしたところ、自然に読書が好きになりました。今では、一か月に三冊ほど読んでいます。本を読むと、知らなかった考え方に出会えるので、視野が広がると感じます。",
      questions: [
        {
          question: "「私」は子どものころ、読書についてどうでしたか。",
          choices: [
            "とても得意だった",
            "苦手だった",
            "毎日読んでいた",
            "先生にほめられていた"
          ],
          answer: 1,
          explanation: "「本を読むのが苦手でした」と書いてあります。"
        },
        {
          question: "「私」が読書を好きになったのは、なぜですか。",
          choices: [
            "時間がたくさんできたから",
            "友達にすすめられたから",
            "本が安くなったから",
            "通勤の電車で毎日少しずつ読んだから"
          ],
          answer: 3,
          explanation: "「通勤の電車で毎日少しずつ読むようにしたところ、自然に読書が好きになりました」と書いてあります。"
        },
        {
          question: "「私」は、本を読むとどう感じますか。",
          choices: [
            "知らなかった考え方に出会え、視野が広がる",
            "目が疲れて困る",
            "時間がもったいない",
            "話す相手が減る"
          ],
          answer: 0,
          explanation: "「視野が広がると感じます」と書いてあります。"
        }
      ]
    },
    {
      title: "地域のお祭り",
      text: "毎年夏に、私の町では大きなお祭りが開かれます。以前は参加する人が少なくなっていましたが、数年前から、若い人たちが中心になって、新しい出し物を考えるようになりました。その結果、観光客も増え、町が明るくなったと言われています。ただし、準備をする人手が足りないという課題も残っています。",
      questions: [
        {
          question: "以前のお祭りは、どうでしたか。",
          choices: [
            "観光客がとても多かった",
            "規模が大きくなっていた",
            "参加する人が少なくなっていた",
            "開かれていなかった"
          ],
          answer: 2,
          explanation: "「以前は参加する人が少なくなっていました」と書いてあります。"
        },
        {
          question: "数年前から、何が変わりましたか。",
          choices: [
            "若い人が中心になって、新しい出し物を考えるようになった",
            "お祭りの場所が変わった",
            "冬に開かれるようになった",
            "入場料がかかるようになった"
          ],
          answer: 0,
          explanation: "「若い人たちが中心になって、新しい出し物を考えるようになりました」と書いてあります。"
        },
        {
          question: "今も残っている課題は何ですか。",
          choices: [
            "観光客が少ないこと",
            "準備をする人手が足りないこと",
            "お金が多すぎること",
            "参加する人が全くいないこと"
          ],
          answer: 1,
          explanation: "「準備をする人手が足りないという課題も残っています」と書いてあります。"
        }
      ]
    },
    {
      title: "リモートワーク",
      text: "リモートワークが広がり、自宅で働く人が増えました。通勤の必要がなくなり、家族と過ごす時間が増えたという声がある一方で、仕事と生活の区別がつけにくいという悩みもよく聞かれます。そのため、働く時間を決めたり、仕事専用の場所を作ったりして、気持ちを切り替える工夫をしている人もいます。",
      questions: [
        {
          question: "リモートワークのよい点として挙げられているのは何ですか。",
          choices: [
            "給料が上がること",
            "同僚と毎日会えること",
            "仕事の量が減ること",
            "通勤が不要になり、家族と過ごす時間が増えたこと"
          ],
          answer: 3,
          explanation: "「通勤の必要がなくなり、家族と過ごす時間が増えた」と書いてあります。"
        },
        {
          question: "リモートワークの悩みとして挙げられているのは何ですか。",
          choices: [
            "仕事と生活の区別がつけにくいこと",
            "通勤時間が長いこと",
            "家族と話せないこと",
            "仕事の道具がないこと"
          ],
          answer: 0,
          explanation: "「仕事と生活の区別がつけにくいという悩み」と書いてあります。"
        },
        {
          question: "気持ちを切り替えるために、どんな工夫をしている人がいますか。",
          choices: [
            "毎日残業をする",
            "テレビを見ながら働く",
            "働く時間を決めたり、仕事専用の場所を作ったりする",
            "会社の近くに引っ越す"
          ],
          answer: 2,
          explanation: "「働く時間を決めたり、仕事専用の場所を作ったりして」と書いてあります。"
        }
      ]
    }
  ]
};

const passageScreen = document.getElementById("passage-screen");
const passageProgress = document.getElementById("passage-progress");
const passageTitleEl = document.getElementById("passage-title");
const passageTextEl = document.getElementById("passage-text");
const passageQuestionsEl = document.getElementById("passage-questions");
const passageFeedback = document.getElementById("passage-feedback");
const passageBackButton = document.getElementById("passage-back-button");
const passageCheckButton = document.getElementById("passage-check-button");
const passageNextButton = document.getElementById("passage-next-button");
const menuPassageButton = document.getElementById("menu-passage-button");
const passageReviewButton = document.getElementById("passage-review-button");
const passageReviewScreen = document.getElementById("passage-review-screen");
const passageReviewSummary = document.getElementById("passage-review-summary");
const passageReviewList = document.getElementById("passage-review-list");
const passageReviewAllButton = document.getElementById("passage-review-all-button");
const passageReviewWrongButton = document.getElementById("passage-review-wrong-button");
const passageReviewBackButton = document.getElementById("passage-review-back-button");

let passageList = [];
let passageIndex = 0;
let passageCorrectTotal = 0;
let passageQuestionTotal = 0;
let passageFinished = false;
let passageHistory = [];
let passageReviewFilter = "all";

// 1 回の挑戦で出題する文章の数（問題数を増やしたいときは数字を変える）
const PASSAGES_PER_SESSION = 4;

// 文章の順番と選択肢の順番をシャッフルする（正解の位置も追跡する）
function preparePassages(level) {
  return shuffle(passageData[level]).slice(0, PASSAGES_PER_SESSION).map((passage) => ({
    ...passage,
    questions: passage.questions.map((question) => {
      const correctChoice = question.choices[question.answer];
      const choices = shuffle(question.choices);

      return {
        ...question,
        choices,
        answer: choices.indexOf(correctChoice)
      };
    })
  }));
}

function startPassages() {
  passageList = preparePassages(currentLevel);
  passageIndex = 0;
  passageCorrectTotal = 0;
  passageQuestionTotal = 0;
  passageFinished = false;
  passageHistory = [];

  passageScreen.hidden = false;
  showPassage();
}

function showPassage() {
  const passage = passageList[passageIndex];

  passageProgress.textContent =
    `${currentLevel}・長文読解　${passageIndex + 1} / ${passageList.length}`;
  passageTitleEl.textContent = passage.title;
  passageTextEl.textContent = passage.text;
  passageTextEl.hidden = false;
  passageFeedback.textContent = "";
  passageFeedback.style.color = "";

  passageCheckButton.hidden = false;
  passageNextButton.hidden = true;
  passageReviewButton.hidden = true;

  passageQuestionsEl.innerHTML = "";

  passage.questions.forEach((question, questionIndex) => {
    const box = document.createElement("div");
    box.className = "passage-question";

    const title = document.createElement("p");
    title.className = "passage-q-text";
    title.textContent = `${questionIndex + 1}. ${question.question}`;
    box.appendChild(title);

    const choicesBox = document.createElement("div");
    choicesBox.className = "passage-choices";
    choicesBox.dataset.selected = "";

    question.choices.forEach((choice, choiceIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = `${choiceIndex + 1}. ${choice}`;

      button.addEventListener("click", () => {
        if (passageCheckButton.hidden) return; // 採点済み

        choicesBox.dataset.selected = choiceIndex;
        choicesBox.querySelectorAll("button").forEach((btn) => {
          btn.classList.remove("selected-choice");
        });
        button.classList.add("selected-choice");
      });

      choicesBox.appendChild(button);
    });

    box.appendChild(choicesBox);
    passageQuestionsEl.appendChild(box);
  });
}

function checkPassage() {
  const passage = passageList[passageIndex];
  const boxes = passageQuestionsEl.querySelectorAll(".passage-question");

  // 未回答の問題がないか確認
  const unanswered = [...boxes].some(
    (box) => box.querySelector(".passage-choices").dataset.selected === ""
  );

  if (unanswered) {
    passageFeedback.textContent = "すべての問題に答えてください。";
    passageFeedback.style.color = "crimson";
    return;
  }

  let correctCount = 0;
  const selections = [];

  boxes.forEach((box, questionIndex) => {
    const question = passage.questions[questionIndex];
    const choicesBox = box.querySelector(".passage-choices");
    const selectedIndex = Number(choicesBox.dataset.selected);
    selections.push(selectedIndex);

    choicesBox.querySelectorAll("button").forEach((button, choiceIndex) => {
      button.disabled = true;
      button.classList.remove("selected-choice");

      if (choiceIndex === question.answer) {
        button.classList.add("correct");
      } else if (choiceIndex === selectedIndex) {
        button.classList.add("wrong");
      }
    });

    if (selectedIndex === question.answer) correctCount++;

    const explanation = document.createElement("p");
    explanation.className = "passage-explanation";
    explanation.textContent = `解説：${question.explanation}`;
    box.appendChild(explanation);
  });

  passageCorrectTotal += correctCount;
  passageQuestionTotal += passage.questions.length;
  passageHistory.push({ passage, selections, correct: correctCount });

  passageFeedback.textContent =
    `${passage.questions.length}問中 ${correctCount}問正解！`;
  passageFeedback.style.color = correctCount === passage.questions.length ? "green" : "#205375";

  passageCheckButton.hidden = true;
  passageNextButton.hidden = false;
  passageNextButton.textContent =
    passageIndex === passageList.length - 1 ? "結果を見る" : "次の文章";
}

function showPassageResult() {
  passageFinished = true;

  passageProgress.textContent = `${currentLevel}・長文読解　結果`;
  passageTitleEl.textContent = `${passageQuestionTotal}問中 ${passageCorrectTotal}問正解！`;
  passageTextEl.hidden = true;
  passageQuestionsEl.innerHTML = "";

  passageFeedback.textContent =
    passageCorrectTotal / passageQuestionTotal >= 0.8
      ? "すばらしい！よくできました！"
      : "お疲れ様！もう一度読んで復習しよう！";
  passageFeedback.style.color = "#205375";

  passageCheckButton.hidden = true;
  passageNextButton.hidden = false;
  passageNextButton.textContent = "もう一度挑戦する";
  passageReviewButton.hidden = false;
}

menuPassageButton.addEventListener("click", () => {
  levelMenuScreen.hidden = true;
  startPassages();
});

passageCheckButton.addEventListener("click", checkPassage);

passageNextButton.addEventListener("click", () => {
  if (passageFinished) {
    startPassages();
    return;
  }

  if (passageIndex < passageList.length - 1) {
    passageIndex++;
    showPassage();
  } else {
    showPassageResult();
  }
});

passageBackButton.addEventListener("click", () => {
  passageScreen.hidden = true;
  levelMenuScreen.hidden = false;
});

// ==========================================
// 答えの見直し（回答済みの文章を振り返る）
// ==========================================
function openPassageReview() {
  passageScreen.hidden = true;
  passageReviewScreen.hidden = false;
  passageReviewFilter = "all";

  try {
    window.scrollTo(0, 0);
  } catch (error) {
    // スクロールできない環境では何もしない
  }

  renderPassageReview();
}

function renderPassageReview() {
  passageReviewList.innerHTML = "";

  passageReviewAllButton.classList.toggle("active", passageReviewFilter === "all");
  passageReviewWrongButton.classList.toggle("active", passageReviewFilter === "wrong");

  passageReviewSummary.textContent =
    `${currentLevel}・${passageQuestionTotal}問中 ${passageCorrectTotal}問正解`;

  let shownQuestions = 0;

  passageHistory.forEach((entry, passageNo) => {
    const items = entry.passage.questions
      .map((question, questionIndex) => ({
        question,
        questionIndex,
        selected: entry.selections[questionIndex]
      }))
      .filter(
        (item) =>
          passageReviewFilter === "all" || item.selected !== item.question.answer
      );

    if (items.length === 0) return;

    const section = document.createElement("div");
    section.className = "passage-review-item";

    const heading = document.createElement("h3");
    heading.textContent =
      `${passageNo + 1}. ${entry.passage.title}（${entry.passage.questions.length}問中 ${entry.correct}問正解）`;
    section.appendChild(heading);

    const text = document.createElement("div");
    text.className = "passage-text";
    text.textContent = entry.passage.text;
    section.appendChild(text);

    items.forEach(({ question, questionIndex, selected }) => {
      shownQuestions++;

      const box = document.createElement("div");
      box.className = "passage-question";

      const title = document.createElement("p");
      title.className = "passage-q-text";
      title.textContent = `${questionIndex + 1}. ${question.question}`;
      box.appendChild(title);

      const choicesBox = document.createElement("div");
      choicesBox.className = "passage-choices";

      question.choices.forEach((choice, choiceIndex) => {
        const button = document.createElement("button");
        button.type = "button";
        button.disabled = true;

        let label = `${choiceIndex + 1}. ${choice}`;

        if (choiceIndex === question.answer) {
          button.classList.add("correct");
          label += "　✓ 正解";
        } else if (choiceIndex === selected) {
          button.classList.add("wrong");
        }

        if (choiceIndex === selected) {
          label += "　← あなたの答え";
        }

        button.textContent = label;
        choicesBox.appendChild(button);
      });

      box.appendChild(choicesBox);

      const explanation = document.createElement("p");
      explanation.className = "passage-explanation";
      explanation.textContent = `解説：${question.explanation}`;
      box.appendChild(explanation);

      section.appendChild(box);
    });

    passageReviewList.appendChild(section);
  });

  if (shownQuestions === 0) {
    const message = document.createElement("p");
    message.className = "passage-review-empty";
    message.textContent = "間違えた問題はありません 🎉";
    passageReviewList.appendChild(message);
  }
}

passageReviewButton.addEventListener("click", openPassageReview);

passageReviewAllButton.addEventListener("click", () => {
  passageReviewFilter = "all";
  renderPassageReview();
});

passageReviewWrongButton.addEventListener("click", () => {
  passageReviewFilter = "wrong";
  renderPassageReview();
});

passageReviewBackButton.addEventListener("click", () => {
  passageReviewScreen.hidden = true;
  passageScreen.hidden = false;
});

// 文章読解のレベル選択ボタン
const readingScreen = document.getElementById("reading-screen");
const readingQuestionNumber = document.getElementById("reading-question-number");
const readingSentence = document.getElementById("reading-sentence");
const readingChoices = document.getElementById("reading-choices");
const readingFeedback = document.getElementById("reading-feedback");
const readingScore = document.getElementById("reading-score");
const readingNextButton = document.getElementById("reading-next-button");
const readingBackButton = document.getElementById("reading-back-button");

  // 文章読解クイズの設定
let readingQuestions = [];

// 問題の順番と選択肢の順番をシャッフルする（正解の位置も追跡する）
function prepareReadingQuestions(level) {
  return shuffle(readingQuestionData[level]).map((question) => {
    const correctChoice = question.choices[question.answer];
    const choices = shuffle(question.choices);

    return {
      ...question,
      choices,
      answer: choices.indexOf(correctChoice)
    };
  });
}
let readingCurrentQuestion = 0;
let readingTotalScore = 0;
let readingAnswered = false;

// 文章読解の問題を表示する
function showReadingQuestion() {
  const question = readingQuestions[readingCurrentQuestion];

  readingAnswered = false;

  readingQuestionNumber.textContent =
    `問題 ${readingCurrentQuestion + 1} / ${readingQuestions.length}`;

  readingSentence.textContent = question.sentence;

  readingFeedback.textContent = "";

  readingScore.textContent =
    `スコア：${readingTotalScore}点`;

  readingNextButton.hidden = true;

  readingChoices.innerHTML = "";

  question.choices.forEach((choice, index) => {
    const button = document.createElement("button");

    button.textContent = choice;

    button.addEventListener("click", () => {
      checkReadingAnswer(index);
    });

    readingChoices.appendChild(button);
  });
}

// 文章読解の答えを確認する
function checkReadingAnswer(selectedIndex) {
  if (readingAnswered) return;

  readingAnswered = true;

  const question = readingQuestions[readingCurrentQuestion];

  const buttons = readingChoices.querySelectorAll("button");

  if (selectedIndex === question.answer) {
    readingFeedback.textContent = "正解です！";
    readingTotalScore += 10;
  } else {
    readingFeedback.textContent =
      `不正解です。正解は「${question.choices[question.answer]}」です。`;
  }

  readingScore.textContent =
    `スコア：${readingTotalScore}点`;

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.style.backgroundColor = "#d4edda";
    }
  });

  readingNextButton.hidden = false;
}
// 次の問題へ進む
function nextReadingQuestion() {
  readingCurrentQuestion++;

  if (readingCurrentQuestion < readingQuestions.length) {
    showReadingQuestion();
  } else {
    showReadingResult();
  }
}

// 次の問題ボタン
readingNextButton.addEventListener("click", nextReadingQuestion);

// 文章読解の結果を表示する
function showReadingResult() {
  readingQuestionNumber.textContent = "テスト終了！";

  readingSentence.textContent =
    `あなたの点数は ${readingTotalScore} / ${readingQuestions.length * 10} 点です。`;

  readingChoices.innerHTML = "";

  readingFeedback.textContent = "お疲れ様でした！";

  readingScore.textContent =
    `正解数：${readingTotalScore / 10} / ${readingQuestions.length} 問`;

  readingNextButton.hidden = true;
}
// レベル選択画面に戻る
readingBackButton.addEventListener("click", () => {
  readingScreen.hidden = true;
  levelMenuScreen.hidden = false;
});

// 文章読解・穴埋め問題の画面設定

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then(() => {
        console.log("PWA ready!");
      })
      .catch((error) => {
        console.error("PWA registration failed:", error);
      });
  });
}

// လက်ရှိ ရွေးထားသော ဘာသာစကား (Default က မြန်မာ)
const SUPPORTED_LANGS = ["mm", "en", "id", "vi", "ph"];
let currentLang = "mm";

try {
  const savedLang = localStorage.getItem("japaneseQuizLang");
  if (SUPPORTED_LANGS.includes(savedLang)) {
    currentLang = savedLang;
  }
} catch (error) {
  // 読み込めない場合はデフォルト（mm）のまま
}

// UI စာသားများ (ဘာသာစကားအလိုက်)
const uiText = {
  meaningHeader: {
    mm: "မြန်မာလို အဓိပ္ပာယ်",
    en: "Meaning",
    id: "Arti",
    vi: "Nghĩa",
    ph: "Kahulugan"
  },
  gameInstruction: {
    mm: "ဂျပန်စာလုံးနှင့် အဓိပ္ပာယ် ကိုက်ညီသည်များကို တွဲဆက်ပါ။",
    en: "Match each Japanese word with its meaning.",
    id: "Cocokkan kata bahasa Jepang dengan artinya.",
    vi: "Ghép từ tiếng Nhật với nghĩa tương ứng.",
    ph: "Pagtugmain ang salitang Hapon at ang kahulugan nito."
  },
  timeLabel: {
    mm: "အချိန်:",
    en: "Time:",
    id: "Waktu:",
    vi: "Thời gian:",
    ph: "Oras:"
  },
  timeUnit: {
    mm: "စက္ကန့်",
    en: "sec",
    id: "detik",
    vi: "giây",
    ph: "segundo"
  },
  scoreLabel: {
    mm: "အမှတ်:",
    en: "Score:",
    id: "Skor:",
    vi: "Điểm:",
    ph: "Puntos:"
  },
  noWords: {
    mm: "စကားလုံးများ ရှာမတွေ့ပါ။",
    en: "No words found.",
    id: "Kata tidak ditemukan.",
    vi: "Không tìm thấy từ vựng.",
    ph: "Walang nahanap na salita."
  }
};

// ရွေးထားသော ဘာသာစကားဖြင့် UI စာသား ထုတ်ယူရန်
function t(key) {
  const set = uiText[key];
  if (!set) return "";
  return set[currentLang] || set.mm || "";
}

// Static စာသားများကို လက်ရှိဘာသာစကားသို့ ပြောင်းမည်
function updateStaticText() {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("meaning-header", t("meaningHeader"));
  setText("review-meaning-header", t("meaningHeader"));
  setText("game-instruction", t("gameInstruction"));
  setText("game-timer-label", t("timeLabel"));
  setText("game-timer-unit", t("timeUnit"));
  setText("game-score-label", t("scoreLabel"));
}

// Language Selector ကို ချိတ်ဆက်ခြင်း
const langSelect = document.getElementById("lang-select");
if (langSelect) {
  langSelect.value = currentLang;

  langSelect.addEventListener("change", (e) => {
    currentLang = e.target.value;

    try {
      localStorage.setItem("japaneseQuizLang", currentLang);
    } catch (error) {
      console.error("Could not save language:", error);
    }

    updateStaticText();

    // ပွင့်နေသော စာရင်းများကို ဘာသာစကားသစ်ဖြင့် ပြန်ဆွဲမည်
    if (!vocabularyScreen.hidden) showVocabulary(currentLevel);
    if (!reviewScreen.hidden) showReviewWords();
  });

  // Quiz / 読解 / Game လုပ်နေစဉ် ဘာသာစကား မပြောင်းနိုင်စေရန် လော့ခ်ချမည်
  const lockedScreens = [quizScreen, readingScreen, gameScreen];

  const updateLangLock = () => {
    langSelect.disabled = lockedScreens.some((screen) => !screen.hidden);
  };

  const langLockObserver = new MutationObserver(updateLangLock);
  lockedScreens.forEach((screen) => {
    langLockObserver.observe(screen, {
      attributes: true,
      attributeFilter: ["hidden"]
    });
  });
}

updateStaticText();

// အဓိပ္ပာယ်ထုတ်ယူရန် Helper Function
function getMeaning(word) {
  if (!word || !word.meanings) {
    return "";
  }

  if (word.meanings[currentLang]) {
    return word.meanings[currentLang];
  }

  return word.meanings["mm"] || "";
}