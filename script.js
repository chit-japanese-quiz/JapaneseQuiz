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