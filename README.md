# Morning Stall

A local children's breakfast game for about ages 4–8. A neighbor at a harbor stall shows a picture of breakfast. The child gathers, mixes or warms, decorates, and serves. Free cooking is allowed. Silly plates still get a kind reaction.

**Türkçe:** Morning Stall, yaklaşık 4–8 yaş için yerel bir çocuk oyunudur. Liman tezgâhındaki komşu, istediği kahvaltının resmini gösterir. Çocuk malzemeyi toplar, karıştırır ya da ısıtır, süsler ve ikram eder. Siparişsiz serbest pişirme de vardır. Komik tabaklar da nazik karşılanır.

## How to run / Nasıl çalıştırılır

No install is required beyond a static file server.

```bash
cd morning-stall
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080` in a phone or desktop browser. Portrait works best.

Kurulum için yalnızca statik bir dosya sunucusu yeter. Yukarıdaki komuttan sonra tarayıcıda `http://127.0.0.1:8080` adresini açın. Dikey ekran en rahatıdır.

The page uses only files in this folder. After the first load it can keep playing if the network drops. Progress is saved in the browser's `localStorage`.

Sayfa yalnızca bu klasördeki dosyaları kullanır. İlk yüklemeden sonra ağ kopsa da oyun sürebilir. İlerleme tarayıcının `localStorage` alanında kalır.

## Kid-safe notes / Çocuk güvenliği

This is a local children's game. It has:

- no accounts
- no chat
- no ads
- no in-app purchases
- no personal data collection
- no analytics or tracking
- no microphone or camera
- no outbound links on the child screen

Sound can be muted. The default language is Turkish; English is available from the top button.

Bu yerel bir çocuk oyunudur: hesap, sohbet, reklam, uygulama içi satın alma, kişisel veri, analitik, mikrofon, kamera ve çocuk ekranından dış bağlantı yoktur. Ses kapatılabilir. Varsayılan dil Türkçedir; İngilizce üstteki düğmeden açılır.

## Play / Oyun

- Drag a pantry picture onto the bowl, the warming pan, or the plate. A tap also picks a picture, then a tap on a station places it.
- Mix the bowl, warm the pan, then serve. There is no fail timer and no score.
- **Free cook** lets the child cook with no order and keep the plate on the counter.
- **Tidy** clears the stall so it can open again.

Malzeme resmini kâseye, tavaya ya da tabağa sürükleyin. Dokunup seçmek de olur. Karıştırın, ısıtın, ikram edin. Süre ve puan yoktur. **Serbest** kipinde sipariş olmadan pişirilir. **Topla** tezgâhı yeniden açar.
