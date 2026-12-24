/* Gerçek fotoğraflar: dosyaları images/ klasörüne koy ve adlarını buraya yaz.
   İki liste de doluysa 4, 12, 18 ve 45. bölümler çizim yerine bu fotoğrafları kullanır. */
(function () {
  var WC = window.WC, A = WC.art;
  var PHOTOS = {
    cat: [],    // örnek: 'images/kedi1.jpg', 'images/kedi2.jpg'
    nocat: []   // örnek: 'images/sokak1.jpg', 'images/kopek1.jpg'
  };
  A.tileURL = function (seed, kind) {
    if (!PHOTOS.cat.length || !PHOTOS.nocat.length) return A.toURL(A.tile(seed, kind));
    var list = kind === 'none' ? PHOTOS.nocat : PHOTOS.cat;
    return list[seed % list.length];
  };
})();
