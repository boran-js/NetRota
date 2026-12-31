# ◈ NetRota

[**NetRota’yı tarayıcıda aç ↗**](https://boran-js.github.io/NetRota/)

TYT denemelerinde ders bazında net ve boş sayısını hesaplayan çevrimdışı web uygulaması.


## Kullanım

index.html dosyasını tarayıcıda aç. Doğru ve yanlış sayılarını gir. Örneğin 32 doğru ve 4 yanlış 31 net verir. Son beş toplamı aynı tarayıcıda görmek için **Denemeyi kaydet** düğmesine bas. Tarayıcı verileri silinirse kayıtlar da silinir.

## Test
Hesaplama ve kayıt testleri için Node.js ile `node test.cjs` çalıştır. Tarayıcı testi aşağıda.

Python, Playwright ve Chromium kurulu ortamda proje dizininden `python test.py` çalıştır.

## English

[Launch NetRota](https://boran-js.github.io/NetRota/) · [Report a problem](https://github.com/boran-js/NetRota/issues/new)

NetRota is a Turkish-language practice-test calculator for the TYT exam. It runs entirely in the browser. Download `index.html` and open it locally for offline use. No account, build step or server is required.

Enter correct answers (**Doğru**) and incorrect answers (**Yanlış**) for each section. The calculator shows unanswered questions (**Boş**) and subtracts 0.25 per incorrect answer. For example, 32 correct and 4 incorrect answers in Turkish leave 4 blank and yield 31 net points. This is a raw total, not an admissions score.

**Denemeyi kaydet** saves the date and total for the last five attempts in local browser storage. Private browsing, clearing site data or opening a different copy may make previous results unavailable.

## Katkı / Contributing

Hata bildirirken ders adını, girdiğin sayıları ve beklediğin sonucu paylaş. Kişisel sınav belgelerini ekleme.

To reproduce a bug, include the section, input counts and expected result. Keep student records private. Run `node test.cjs` from the project root before submitting changes. For browser checks, install Python Playwright and Chromium with `python -m pip install playwright` and `python -m playwright install chromium`, then run `python test.py`.
