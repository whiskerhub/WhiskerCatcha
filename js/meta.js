/* Bölüm listesi: başlık, kısa açıklama, grup */
(function () {
  var WC = (window.WC = window.WC || { levels: {} });

  WC.groups = [
    { from: 1, to: 4, name: "Klasik CAPTCHA" },
    { from: 5, to: 8, name: "CAPTCHA'dan zekâ oyunlarına" },
    { from: 9, to: 12, name: "Görsel algı ve refleks" },
    { from: 13, to: 16, name: "CAPTCHA kâbusu" },
    { from: 17, to: 20, name: "Algı sınavı" },
    { from: 21, to: 24, name: "İlk final (sandın)" },
    { from: 25, to: 30, name: "Sabır testi" },
    { from: 31, to: 36, name: "Kural ve kandırmaca" },
    { from: 37, to: 42, name: "Refleks ve bulmaca" },
    { from: 43, to: 48, name: "Gerçekten sinir bozucu" },
    { from: 49, to: 50, name: "Son kapı" }
  ];

  WC.meta = [
    { n: 1, title: "I'm not a cat", desc: "Onay kutusu" },
    { n: 2, title: "Find the cat", desc: "Tek görselde kedi bulma" },
    { n: 3, title: "Moving Letters", desc: "Hareketli CAPTCHA metni" },
    { n: 4, title: "Select the cat pictures", desc: "Çoklu görsel seçimi" },
    { n: 5, title: "Rotate the Image", desc: "Görsel parçalarını döndürme" },
    { n: 6, title: "Cat Tic-Tac-Toe", desc: "XOX strateji oyunu" },
    { n: 7, title: "Word Search", desc: "Gizli kelimeleri bulma" },
    { n: 8, title: "Cat License Plate", desc: "Plaka okuma" },
    { n: 9, title: "Tiny Cat Pieces", desc: "Görseli küçük bölgelere ayırma" },
    { n: 10, title: "Cat Whack-a-Mole", desc: "Beş kedi yakalama" },
    { n: 11, title: "Real Cat or Not?", desc: "Gerçek kediyi nesneden ayırma" },
    { n: 12, title: "WITHOUT", desc: "Kedisiz kareleri seçme" },
    { n: 13, title: "Find the Correct Checkbox", desc: "Doğru kutuyu bulma" },
    { n: 14, title: "Vertical Parking", desc: "Dikey park" },
    { n: 15, title: "Vertical Parking in Traffic", desc: "Trafikte dikey park" },
    { n: 16, title: "Chaotic Text", desc: "Bozulmuş metni çözme" },
    { n: 17, title: "Find the 93% Circle", desc: "Doluluk oranını ayırt etme" },
    { n: 18, title: "Endless Cat Squares", desc: "Bitmeyen görsel ızgarası" },
    { n: 19, title: "Catch the Escaping Cats", desc: "Kaçan kedileri yakalama" },
    { n: 20, title: "Eye Test", desc: "Görsel ayrıntı testi" },
    { n: 21, title: "Draw Yourself", desc: "Çizim görevi" },
    { n: 22, title: "Horizontal Parking", desc: "Paralel park" },
    { n: 23, title: "Horizontal Parking in Traffic", desc: "Trafikte paralel park" },
    { n: 24, title: "Final Traffic Course", desc: "Final sürüş parkuru" },
    { n: 25, title: "Slider of Doom", desc: "Ters çalışan kaydırıcı" },
    { n: 26, title: "Runaway Checkbox", desc: "Kaçan onay kutusu" },
    { n: 27, title: "Cookie Consent", desc: "Tüm çerezleri reddet" },
    { n: 28, title: "Count the Cats", desc: "Kedileri say" },
    { n: 29, title: "Press and Hold", desc: "Basılı tut, bırakma" },
    { n: 30, title: "Don't Touch Anything", desc: "Hiç dokunmadan bekle" },
    { n: 31, title: "Type It Backwards", desc: "Cümleyi tersten yaz" },
    { n: 32, title: "The One That Never Changes", desc: "Değişmeyen kodu bul" },
    { n: 33, title: "Classic CAPTCHA", desc: "3 turluk klasik CAPTCHA" },
    { n: 34, title: "Upright Cat", desc: "Kediyi dik çevir" },
    { n: 35, title: "Fake Close Buttons", desc: "Reklam pencerelerini kapat" },
    { n: 36, title: "Password Rules", desc: "Gittikçe artan şifre kuralları" },
    { n: 37, title: "Wait for Green", desc: "Yeşili bekle" },
    { n: 38, title: "Exactly 34 Clicks", desc: "Sayacı görmeden 34 tık" },
    { n: 39, title: "Mouse Maze", desc: "Duvara değmeden labirent" },
    { n: 40, title: "Spot the Differences", desc: "Farkları bul" },
    { n: 41, title: "Cat Simon", desc: "Sırayı hatırla" },
    { n: 42, title: "Sliding Cat Puzzle", desc: "Kayan kare bulmaca" },
    { n: 43, title: "Odd Colour Out", desc: "Farklı rengi bul" },
    { n: 44, title: "Strict Typing", desc: "Tek hatada baştan" },
    { n: 45, title: "Cat or Not: Swipe", desc: "Hızlı kaydırma" },
    { n: 46, title: "CAPTCHA Inception", desc: "İç içe CAPTCHA" },
    { n: 47, title: "Falling Letters", desc: "Yağan harfleri sırayla yakala" },
    { n: 48, title: "Flappy Cat", desc: "Borulardan geç" },
    { n: 49, title: "Cat Detector Quiz", desc: "Kedi testi" },
    { n: 50, title: "Final Final Boss", desc: "Gerçek final parkuru" }
  ];

  WC.TOTAL = 50;
})();
