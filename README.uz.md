<div align="center">

# FelixisAPI

**Oyiga 10,1 milliard token. 87 ta bepul LLM provayderi. 1313 ta bepul model endpointi. OpenAI bilan mos bitta endpoint.**

O'nlab provayderlarning bepul tariflarini, shuningdek, OpenAI bilan mos keladigan istalgan chat, embedding, rasm va audio endpointlaringizni bitta `/v1` API orqasida birlashtiring. Kalitlar shifrlangan holda saqlanadi. Router har bir so'rov uchun eng yaxshi mavjud modelni tanlaydi, provayder limitga yetganda keyingisiga o'tadi va har bir kalitning sarfini kuzatib boradi, shunda siz hech bir bepul tarif limitidan oshib ketmaysiz.

[![CI](https://github.com/thefarhaan/felixisapi/actions/workflows/ci.yml/badge.svg)](https://github.com/thefarhaan/felixisapi/actions/workflows/ci.yml)
[![GitHub stars](https://img.shields.io/github/stars/thefarhaan/felixisapi?style=flat&logo=github&color=yellow)](https://github.com/thefarhaan/felixisapi/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#hissa-qoshish)
[![Docker image](https://img.shields.io/badge/ghcr.io-felixisapi-2496ED?logo=docker&logoColor=white)](https://github.com/thefarhaan/felixisapi/pkgs/container/felixisapi)
[![Ask DeepWiki](https://img.shields.io/badge/DeepWiki-Ask-blue)](https://deepwiki.com/thefarhaan/felixisapi)

**[felixisapi.co](https://felixisapi.co/?utm_source=github&utm_medium=readme&utm_campaign=repository&utm_content=readme_top)** · to'liq katalogni ko'ring: 736 ta model oilasi, 1313 ta bepul endpoint

[English](README.md) · [简体中文](README.zh-cn.md) · [العربية](README.ar.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [廣東話](README.zh-HK.md) · [한국어](README.ko.md) · **O'zbekcha** · [Беларуская](README.be.md)

Bu tarjima ortda qolishi mumkin. Eng so'nggi ma'lumot uchun inglizcha README'ga qarang.

<p align="center">
  <a href="https://github.com/thefarhaan/felixisapi/releases/latest"><img src="repo-assets/badges/macos.svg" height="48" alt="Download for macOS"></a>
  <a href="https://github.com/thefarhaan/felixisapi/releases/latest"><img src="repo-assets/badges/windows.svg" height="48" alt="Download for Windows"></a>
  <a href="docs/en/install/01-install.md#docker-compose"><img src="repo-assets/badges/docker.svg" height="48" alt="Self-host with Docker"></a>
</p>

![FelixisAPI dashboard: oylik token hajmi ko'rsatilgan Modellar sahifasi](repo-assets/github-hero.png)

Routeringiz model katalogini imzolangan manbadan o'zi yangilaydi: yangi bepul modellar, limit o'zgarishlari va moslik tuzatishlari `git pull` qilmasdan yetib keladi. Bepul o'rnatmalar oylik snapshotni oladi, ya'ni model jonli manbaga qo'shilganidan 30 kun o'tib ularga yetib boradi; premium routerlar uni o'sha kuniyoq oladi.
**[felixisapi.co'da jonli manbaga ulaning](https://felixisapi.co/?utm_source=github&utm_medium=readme&utm_campaign=premium&utm_content=readme_top#pricing)** (yiliga $19, istalgan vaqtda bekor qilish mumkin).

</div>

---

## Mundarija

- [Bu loyiha nega kerak](#bu-loyiha-nega-kerak)
- [Qo'llab-quvvatlanadigan provayderlar](#qollab-quvvatlanadigan-provayderlar)
- [Mos CLI'lar va kodlash agentlari](#mos-clilar-va-kodlash-agentlari)
- [Boshqalar bilan taqqoslash](#boshqalar-bilan-taqqoslash)
- [Imkoniyatlar](#imkoniyatlar)
- [Tez boshlash](#tez-boshlash)
- [Desktop ilova](#desktop-ilova)
- [OpenAI bilan mos klientlar](#openai-bilan-mos-klientlar)
- [Tillar](#tillar)
- [Premium (jonli katalog)](#premium-jonli-katalog)
- [API'dan foydalanish](#apidan-foydalanish)
- [Skrinshotlar](#skrinshotlar)
- [Qanday ishlaydi](#qanday-ishlaydi)
- [Ko'p beriladigan savollar](#kop-beriladigan-savollar)
- [Cheklovlar](#cheklovlar)
- [Hissa qo'shish](#hissa-qoshish)
- [Ogohlantirish](#ogohlantirish)

**Qo'llanmalar (ingliz tilida):** [O'rnatish va deploy](docs/en/install/01-install.md) · [API ma'lumotnomasi](docs/en/api/01-rest-api.md) · [Klientlar va kodlash agentlari](docs/en/clients/01-agent-clients.md) · [Promptni siqish](docs/en/compression/01-compression-pipeline.md) · [Arxitektura va ichki tuzilish](docs/en/architecture/00-high-level-index.md) · [Hujjatlar ro'yxati](docs/en/README.md) · [Hissa qo'shuvchilar uchun qo'llanma](CONTRIBUTING.md)

## Bu loyiha nega kerak

Bugun har bir jiddiy AI laboratoriyasi bepul tarif taklif qiladi: oyiga bir necha million token, kuniga bir necha ming so'rov. Alohida olinganda har bir tarif o'yinchoqdek gap. Lekin ularni birlashtirsangiz, oyiga taxminan **10,1 milliard token** ishchi inference quvvati hosil bo'ladi. Bu kichik va tezkor modellardan tortib ancha qobiliyatlilarigacha bo'lgan **736 ta model oilasi / 1313 ta provayder endpointi**ni qamrab oladi.

Muammo shundaki, ularni qo'lda birlashtirish juda og'ir: sakson yettita turli SDK, sakson yettita turli limit, so'rov xato berishi mumkin bo'lgan sakson yettita joy. FelixisAPI bularning hammasini OpenAI bilan mos bitta endpointga jamlaydi. Istalgan OpenAI klient kutubxonasini lokal serveringizga yo'naltiring, u esa so'rovlarni siz kalit qo'shgan provayderlar bo'ylab sezdirmasdan taqsimlaydi.

Bundan tashqari, bepul tariflar manzarasi har hafta o'zgaradi: provayderlar ogohlantirmasdan model chiqaradi, eskilarini o'chiradi va limitlarni o'zgartiradi. FelixisAPI bularning barchasini siz uchun kuzatib boradi. Router imzolangan model katalogini [felixisapi.co](https://felixisapi.co) dan o'zi tortib oladi, shuning uchun o'rnatmangiz `git pull` qilmasdan ham dolzarb bo'lib turadi. Qanchalik tez yangilanishi haqida [Premium (jonli katalog)](#premium-jonli-katalog) bo'limida o'qing.

![Bepul tariflar birlashtirilganda: 87 ta provayder bo'ylab oyiga ~10,1 mlrd token bepul inference](repo-assets/free-tier.png)

## Qo'llab-quvvatlanadigan provayderlar

<div align="center">
<table>
<tr>
<td align="center" width="150"><img src="repo-assets/providers/google.png" width="44" alt="Google"><br/><b>Google</b></td>
<td align="center" width="150"><picture><source media="(prefers-color-scheme: dark)" srcset="repo-assets/providers/groq-dark.png"><img src="repo-assets/providers/groq.png" width="44" alt="Groq"></picture><br/><b>Groq</b></td>
<td align="center" width="150"><img src="repo-assets/providers/cerebras.png" width="44" alt="Cerebras"><br/><b>Cerebras</b></td>
<td align="center" width="150"><picture><source media="(prefers-color-scheme: dark)" srcset="repo-assets/providers/opencode-dark.png"><img src="repo-assets/providers/opencode.png" width="44" alt="OpenCode Zen"></picture><br/><b>OpenCode Zen</b></td>
</tr>
<tr>
<td align="center"><img src="repo-assets/providers/mistral.png" width="44" alt="Mistral"><br/><b>Mistral</b></td>
<td align="center"><img src="repo-assets/providers/openrouter.png" width="44" alt="OpenRouter"><br/><b>OpenRouter</b></td>
<td align="center"><img src="repo-assets/providers/cloudflare.png" width="44" alt="Cloudflare"><br/><b>Cloudflare</b></td>
<td align="center"><img src="repo-assets/providers/cohere.png" width="44" alt="Cohere"><br/><b>Cohere</b></td>
</tr>
<tr>
<td align="center"><img src="repo-assets/providers/zhipu.png" width="44" alt="Z.ai (Zhipu)"><br/><b>Z.ai (Zhipu)</b></td>
<td align="center"><img src="repo-assets/providers/nvidia.png" width="44" alt="NVIDIA"><br/><b>NVIDIA</b></td>
<td align="center"><img src="repo-assets/providers/huggingface.png" width="44" alt="HuggingFace"><br/><b>HuggingFace</b></td>
</tr>
<tr>
<td align="center"><a href="https://modelscope.cn"><b>ModelScope</b><br/>Qwen3 · DeepSeek V4 · GLM-5 (needs Aliyun cn binding)</a></td>
</tr>
</table>

<i>… va yana 75 ta bepul provayder</i>

</div>

Bundan tashqari **custom** provayder ham bor: **Kalitlar** (Keys) sahifasida chat, embedding, rasm yoki audio modellarni OpenAI bilan mos istalgan endpointga (llama.cpp, LM Studio, vLLM, lokal Ollama yoki masofaviy gateway) yo'naltirishingiz mumkin.

To'liq va doim dolzarb ro'yxat **[felixisapi.co/models](https://felixisapi.co/models.html)** sahifasida: har bir model uchun limitlar, kontekst oynasi va bepul token hajmi bilan.

## Mos CLI'lar va kodlash agentlari

<div align="center">
<table>
<tr>
<td align="center" width="150"><img src="repo-assets/agents/claude-code.png" width="44" alt="Claude Code"><br/><b>Claude Code</b></td>
<td align="center" width="150"><img src="repo-assets/agents/codex.png" width="44" alt="Codex CLI"><br/><b>Codex CLI</b></td>
<td align="center" width="150"><img src="repo-assets/agents/gemini-cli.png" width="44" alt="Gemini CLI"><br/><b>Gemini CLI</b></td>
<td align="center" width="150"><img src="repo-assets/agents/cursor.png" width="44" alt="Cursor"><br/><b>Cursor</b></td>
</tr>
<tr>
<td align="center"><img src="repo-assets/agents/cline.png" width="44" alt="Cline"><br/><b>Cline</b></td>
<td align="center"><img src="repo-assets/agents/roo-code.png" width="44" alt="Roo Code"><br/><b>Roo Code</b></td>
<td align="center"><img src="repo-assets/agents/opencode.png" width="44" alt="OpenCode"><br/><b>OpenCode</b></td>
<td align="center"><img src="repo-assets/agents/aider.png" width="44" alt="Aider"><br/><b>Aider</b></td>
</tr>
</table>

<i>… shuningdek Continue, Goose, Qwen Code, Kilo Code, Crush, Zed, JetBrains AI, DeepSeek Harness, MiMo Code, AtomCode, OpenClaw, Hermes Agent, Pi, Reasonix, ZCode va OpenAI, Anthropic, Gemini yoki Ollama bilan mos istalgan klient</i>

</div>

Ko'pchilik agentlar bitta buyruq bilan sozlanadi: u jonli katalogingizni o'qiydi, mavjud konfiguratsiyaning zaxira nusxasini oladi va o'zgarishlarni unga qo'shadi:

```bash
npx felixisapi setup-claude --url http://localhost:3001 --api-key <unified-key>
```

**[Barcha qo'llab-quvvatlanadigan agentlar va ularni sozlash buyruqlari →](docs/en/clients/02-supported-agents.md)** · [Har bir vosita uchun retseptlar, MCP server va URL tokenlar →](docs/en/clients/01-agent-clients.md)

## Boshqalar bilan taqqoslash

![OpenRouter, LiteLLM va Portkey bilan imkoniyatlar taqqoslanishi](repo-assets/comparison.png)

Ochiq hujjatlar asosida, 2026-yil iyul. Tuzatishlar mamnuniyat bilan qabul qilinadi.

## Imkoniyatlar

![Imkoniyatlar sharhi](repo-assets/features.png)

- **OpenAI uslubidagi barcha endpointlar**: `/v1/chat/completions`, `/v1/responses` (Codex CLI uchun kerak), `/v1/completions` (muharrirdagi ghost-text avtoto'ldirish), `/v1/images/generations`, `/v1/videos/generations`, `/v1/audio/speech`, `/v1/audio/transcriptions`, `/v1/embeddings` va `/v1/models`. Streaming va oddiy rejimda, rasmiy SDK'lardan yoki OpenAI bilan mos istalgan klientdan ishlaydi. [API ma'lumotnomasi →](docs/en/api/01-rest-api.md)
- **Anthropic Messages API**: `/v1/messages` xuddi shu router ustida Anthropic formatida ishlaydi, shuning uchun **Claude Code** va rasmiy Anthropic SDK'lari bepul pulingizda ishlay oladi. [Batafsil →](docs/en/api/01-rest-api.md#anthropic--claude-clients)
- **Gemini va Ollama'ning o'z endpointlari**: Gemini CLI `/v1beta` dan foydalana oladi (`generateContent`, streaming, token sanash, modellar). Ixtiyoriy yoqiladigan Ollama emulyatsiyasi esa Zed, JetBrains va boshqa lokal model klientlari uchun NDJSON chat/generate, tags, metama'lumot va embeddinglarni taqdim etadi.
- **Fusion (bir nechta modeldan sintez)**: virtual `fusion` modelini so'rasangiz, router promptingizni turli bepul modellardan iborat guruhga parallel yuboradi, so'ng hakam model qoralamalardan bitta javob tuzib beradi. [Batafsil →](docs/en/api/01-rest-api.md#fusion-multi-model-synthesis)
- **Rasm, video va nutq generatsiyasi**: `/v1/images/generations`, `/v1/videos/generations` va `/v1/audio/speech` so'rovlarni media modellar taqdim etadigan provayderlarga yo'naltiradi. Rasm va nutq uchun OpenAI bilan mos o'z media endpointlaringizni ham ulash mumkin. Video vazifalari sinxron va navbatli provayderlar o'rtasida bir xil ko'rinishga keltiriladi va tayyor MP4 qaytaradi.
- **Tool calling va strukturali javoblar**: OpenAI uslubidagi `tools` provayderlar bo'ylab to'liq ishlaydi (oddiy matn ko'rinishidagi tool chaqiruvlari haqiqiy `tool_calls` ga aylantiriladi). Shuningdek `response_format`, `seed`, `logprobs`, penaltilar va boshqa sampling parametrlari har bir provayderga uzatiladi.
- **Aqlli routing, yettita strategiya**: har bir modelning jonli tezlik, qobiliyat va ishonchlilik ballari zanjiringizni tartiblaydi. 429/5xx xatolarida avtomatik ravishda keyingi model sinab ko'riladi, kalit "sovitiladi" va kalitlar almashtiriladi. [Routing batafsil →](docs/en/architecture/00-high-level-index.md#how-it-works)
- **Birlashtirilgan modellar va profillar**: bir nechta provayderdagi bir xil model bitta yozuvga birlashadi va guruh ichida qat'iy failover ishlaydi. Nomlangan fallback-zanjir profillari (masalan, kodlash zanjiri, vision zanjiri) dashboard'dan yoki har bir so'rovda `auto:<profile>` orqali almashtiriladi. O'z zanjirlaringizni zanjir menejerida joyida qayta nomlash mumkin.
- **Har bir kalit bo'yicha limitlarni kuzatish**: har bir `(platform, model, key)` uchun RPM/RPD/TPM/TPD hisoblagichlari provayderlar xabar bergan chegaralarni o'rganib boradi, shuning uchun routing doim barcha limitlardan past turadi.
- **O'zi yangilanadigan model katalogi**: router kuniga ikki marta felixisapi.co'dan imzolangan katalogni sinxronlaydi. Yangi modellar, limit o'zgarishlari va provayderlarga oid tuzatishlar avtomatik qo'llanadi. Bepul o'rnatmalar oylik snapshotni kuzatadi: model unga jonli manbada paydo bo'lganidan 30 kun o'tib qo'shiladi. Premium routerlar uni o'sha kuniyoq oladi. [Premium →](#premium-jonli-katalog)
- **Sticky sessiyalar va kontekstni uzatish**: suhbatlar 30 daqiqa davomida bitta modelda qoladi. Suhbat o'rtasida model almashsa, ixtiyoriy qisqa uzatish eslatmasi suhbat izchilligini saqlaydi. [Batafsil →](docs/en/clients/01-agent-clients.md#context-handoff)
- **Promptni siqish (ixtiyoriy)**: umumiy, xatoda so'rovni to'xtatmaydigan (fail-open) pipeline kesh tekshiruvi va routingdan oldin promptlardagi takrorlarni olib tashlashi, tool natijalarini filtrlashi, takrorlanuvchi JSON'ni ixchamlashi va eskirgan kontekstni qisqartirishi mumkin. [Batafsil →](docs/en/compression/01-compression-pipeline.md)
- **Shifrlangan kalitlar, tashqariga bitta token**: provayder kalitlari SQLite'da AES-256-GCM bilan shifrlangan va har bir so'rovda faqat xotirada ochiladi. Ilovalaringiz faqat bitta birlashtirilgan `felixisapi-…` bearer tokenni ko'radi.
- **Admin dashboard va analitika**: kalitlarni boshqarish, zanjirni qayta tartiblash, playground'da sinash va 24 soatdan 90 kungacha bo'lgan oraliqlarda p50/p95/TTFT analitikasini ko'rish uchun React interfeysi. Login bilan himoyalangan, qorong'i va yorug' mavzular, [60 ta til](#tillar).
- **ChatGPT'ga tayyor MCP server va interaktiv hujjatlar**: ChatGPT va boshqa MCP klientlari `/mcp` orqali FelixisAPI inference'ini chaqirishi, foydalanish mumkin bo'lgan modellar ro'yxatini olishi, provayder holati, sarf, kesh va routing metama'lumotlarini ko'rishi hamda routing strategiyasini boshqarishi mumkin. Tashqi bog'liqliklarsiz OpenAPI ko'ruvchisi `/v1/docs` manzilida. [ChatGPT va kodlash agentlari →](docs/en/clients/01-agent-clients.md#mcp-server)
- **Operatsion qulayliklar**: ixtiyoriy javob keshi, shifrlangan ma'lumotlar bazasi zaxiralari, kalitlarning muntazam holat tekshiruvi, kalitlarni ommaviy import/eksport qilish, deklarativ ishga tushirish konfiguratsiyasi. [O'rnatish va deploy →](docs/en/install/01-install.md)
- **Node 20+ ishlaydigan har qanday joyda ishlaydi**: Windows, macOS, Linux serverlar yoki kichik ARM bir platali kompyuter (Raspberry Pi ham). PM2, systemd yoki o'zingiz yoqtirgan supervisor ostida bo'sh turganda ~40 MB RSS egallaydi.

Loyiha ataylab tor doirada. [Hali qo'llab-quvvatlanmaydigan narsalar](docs/en/architecture/00-high-level-index.md#not-yet-supported) ro'yxatiga qarang.

## Tez boshlash

**Bitta buyruq** (Docker kerak; `~/felixisapi` papkasini tayyorlaydi, shifrlash kalitini yaratadi, image'ni yuklab oladi va konteynerni ishga tushiradi):

```bash
curl -fsSL https://felixisapi.co/install.sh | bash
```

bash'ga yuborishdan oldin o'qib chiqmoqchimisiz? [Skript shu yerda](https://felixisapi.co/install.sh). Uni qayta ishga tushirish xavfsiz: `.env` faylingiz (va shifrlash kaliti) saqlanib qoladi, konteyner esa `:latest` ga yangilanadi.

http://localhost:3001 ni oching, **Kalitlar** (Keys) sahifasida provayder kalitlaringizni qo'shing, **Fallback Chain** tartibini xohishingizga ko'ra o'zgartiring va **Kalitlar** sahifasining yuqori qismidan birlashtirilgan API kalitingizni oling. OpenAI SDK'ingizga aynan shu birlashtirilgan kalitni berasiz.

Birinchi kirishda dashboard akkaunti yaratiladi. Standart o'rnatish portni faqat shu kompyuterda (`127.0.0.1`) e'lon qiladi, shuning uchun shu kompyuterdagi brauzer akkauntni kodsiz yaratadi. Agar port lokal tarmoqqa ochiq bo'lsa (`HOST_BIND=0.0.0.0`), oddiy `docker run` ishlatsangiz yoki oldida reverse proxy bo'lsa, forma bir martalik sozlash kodini so'raydi. Server uni ishga tushganda logiga chiqaradi: uni `docker compose logs felixisapi` bilan o'qing. Avvalgi o'rnatish eski `docker-compose.yml` faylini saqlaydi va bu fayl yangilanmaguncha kodni so'raydi.


Qolgan hamma narsa (Docker Compose, lokal ishlab chiqish, deklarativ ishga tushirish konfiguratsiyasi, production build'lar, LAN orqali kirish va zaxira nusxalar) **[docs/en/install/01-install.md](docs/en/install/01-install.md)** da.

## Desktop ilova

[`desktop/`](./desktop) papkasida menyu panelida ishlaydigan nativ ilova bor: butun router va dashboard trey'dan turib lokal ishlaydi, shishasimon popover esa so'rovlar statistikasini jonli ko'rsatadi.

![FelixisAPI desktop ilovasi](repo-assets/desktop.png)


**Store’siz Windows:** agar Store ilovani o'rnata olmasa (masalan, "Something went wrong"), [so'nggi reliz](https://github.com/thefarhaan/felixisapi/releases/latest)ni oching va `FelixisAPI-Setup-<version>.exe` (o'rnatuvchi, o'zi yangilanadi) yoki `FelixisAPI-<version>-win.zip` (portativ: arxivni ochib `FelixisAPI.exe`ni ishga tushiring) faylini yuklab oling. Ikkalasi ham imzolanmagan, shuning uchun SmartScreen "Windows protected your PC" deb ko'rsatsa, **More info → Run anyway** tugmasini bosing. Smart App Control’da alohida ilova uchun istisno yo'q: agar u bloklasa, Store versiyasidan yoki [Docker](docs/en/install/01-install.md#docker-compose)dan foydalaning.

macOS 12 Monterey yoki undan yangi versiyalar uchun **arm64 (Apple Silicon)** yoki **x64 (Intel)** ni tanlang. Ikkala Mac build'i ZIP ko'rinishida ham yuklab olinadi.

## OpenAI bilan mos klientlar

OpenAI bilan mos base URL'ga ulana oladigan har qanday dastur ishlaydi: uni dashboard'dagi birlashtirilgan kalit bilan `http://localhost:3001/v1` ga sozlang. Har bir generator `--dry-run` ni qo'llab-quvvatlaydi. `npx felixisapi launch` (Claude Code) va `launch-codex` (Codex) maxfiy ma'lumotlarni konfiguratsiya fayllariga umuman yozmaydi. Router bir vaqtning o'zida MCP server ham bo'lib xizmat qiladi, agentlaringiz sessiya davomida u orqali ma'lumot olishi mumkin.

**ChatGPT** xuddi shu lokal routerga xususiy Secure MCP Tunnel orqali ulanadi. `ask_felixisapi`
MCP vositasi ChatGPT so'ragan vazifani `/v1/chat/completions` orqali yo'naltiradi va javobni
xizmat ko'rsatgan model, fallback, kesh, bajarilish va token metama'lumotlari bilan qaytaradi.
Base URL va bearer autentifikatsiyasi tunnel-klient konfiguratsiyasida saqlanadi; standart model
`MCP_INFERENCE_DEFAULT_MODEL` orqali belgilanadi (berilmasa `auto`). Hech qanday kalit Git'da
yoki MCP URL'da bo'lmasligi kerak. **[ChatGPT'ni sozlash →](docs/en/clients/01-agent-clients.md#chatgpt-private-secure-mcp-tunnel)**

Provayder kalitlarini terminaldan ham boshqarish mumkin, buning uchun dashboard sessiya tokeni kerak (`FELIXISAPI_DASHBOARD_TOKEN` yoki `--token`): `npx felixisapi keys add|list|remove|test <platform>`, bunda `keys test` saqlangan kalitlarni qayta tekshiradi. [cli/README.md](cli/README.md#provider-keys) ga qarang.

FelixisAPI ataylab lokal va bir foydalanuvchili qilib yaratilgan. Provayder kalitlaringiz SQLite bazangizda shifrlangan holda qoladi, so'rovlar esa sizning kompyuteringizdan to'g'ridan-to'g'ri siz yoqqan provayderlarga boradi.

## Tillar

Dashboard **60 ta tilda** mavjud (desktop trey menyusi 6 ta tilda). Interfeys birinchi
ochilganda brauzer yoki tizim tilini o'zi aniqlaydi, uni istalgan vaqtda **⋯ → Sozlamalar**
(Settings) orqali almashtirishingiz mumkin; tanlovingiz eslab qolinadi. O'ngdan chapga
yoziladigan tillarda (العربية, עברית, فارسی, اردو) butun sahifa avtomatik ravishda teskari
joylashadi. Faqat faol tilning lug'ati yuklanadi, qolganlari trafigingizni sarflamaydi.

<img src="https://flagcdn.com/24x18/us.png" srcset="https://flagcdn.com/48x36/us.png 2x" width="24" height="18" alt="United States" title="United States"> <img src="https://flagcdn.com/24x18/cn.png" srcset="https://flagcdn.com/48x36/cn.png 2x" width="24" height="18" alt="China" title="China"> <img src="https://flagcdn.com/24x18/es.png" srcset="https://flagcdn.com/48x36/es.png 2x" width="24" height="18" alt="Spain" title="Spain"> <img src="https://flagcdn.com/24x18/fr.png" srcset="https://flagcdn.com/48x36/fr.png 2x" width="24" height="18" alt="France" title="France"> <img src="https://flagcdn.com/24x18/br.png" srcset="https://flagcdn.com/48x36/br.png 2x" width="24" height="18" alt="Brazil" title="Brazil"> <img src="https://flagcdn.com/24x18/it.png" srcset="https://flagcdn.com/48x36/it.png 2x" width="24" height="18" alt="Italy" title="Italy"> <img src="https://flagcdn.com/24x18/in.png" srcset="https://flagcdn.com/48x36/in.png 2x" width="24" height="18" alt="India" title="India"> <img src="https://flagcdn.com/24x18/sa.png" srcset="https://flagcdn.com/48x36/sa.png 2x" width="24" height="18" alt="Saudi Arabia" title="Saudi Arabia"> <img src="https://flagcdn.com/24x18/bd.png" srcset="https://flagcdn.com/48x36/bd.png 2x" width="24" height="18" alt="Bangladesh" title="Bangladesh"> <img src="https://flagcdn.com/24x18/ru.png" srcset="https://flagcdn.com/48x36/ru.png 2x" width="24" height="18" alt="Russia" title="Russia"> <img src="https://flagcdn.com/24x18/pk.png" srcset="https://flagcdn.com/48x36/pk.png 2x" width="24" height="18" alt="Pakistan" title="Pakistan"> <img src="https://flagcdn.com/24x18/id.png" srcset="https://flagcdn.com/48x36/id.png 2x" width="24" height="18" alt="Indonesia" title="Indonesia"> <img src="https://flagcdn.com/24x18/de.png" srcset="https://flagcdn.com/48x36/de.png 2x" width="24" height="18" alt="Germany" title="Germany"> <img src="https://flagcdn.com/24x18/jp.png" srcset="https://flagcdn.com/48x36/jp.png 2x" width="24" height="18" alt="Japan" title="Japan"> <img src="https://flagcdn.com/24x18/ke.png" srcset="https://flagcdn.com/48x36/ke.png 2x" width="24" height="18" alt="Kenya" title="Kenya"> <img src="https://flagcdn.com/24x18/tr.png" srcset="https://flagcdn.com/48x36/tr.png 2x" width="24" height="18" alt="Türkiye" title="Türkiye"> <img src="https://flagcdn.com/24x18/vn.png" srcset="https://flagcdn.com/48x36/vn.png 2x" width="24" height="18" alt="Vietnam" title="Vietnam"> <img src="https://flagcdn.com/24x18/kr.png" srcset="https://flagcdn.com/48x36/kr.png 2x" width="24" height="18" alt="South Korea" title="South Korea"> <img src="https://flagcdn.com/24x18/ir.png" srcset="https://flagcdn.com/48x36/ir.png 2x" width="24" height="18" alt="Iran" title="Iran"> <img src="https://flagcdn.com/24x18/th.png" srcset="https://flagcdn.com/48x36/th.png 2x" width="24" height="18" alt="Thailand" title="Thailand"> <img src="https://flagcdn.com/24x18/pl.png" srcset="https://flagcdn.com/48x36/pl.png 2x" width="24" height="18" alt="Poland" title="Poland"> <img src="https://flagcdn.com/24x18/ua.png" srcset="https://flagcdn.com/48x36/ua.png 2x" width="24" height="18" alt="Ukraine" title="Ukraine"> <img src="https://flagcdn.com/24x18/mm.png" srcset="https://flagcdn.com/48x36/mm.png 2x" width="24" height="18" alt="Myanmar" title="Myanmar"> <img src="https://flagcdn.com/24x18/ro.png" srcset="https://flagcdn.com/48x36/ro.png 2x" width="24" height="18" alt="Romania" title="Romania"> <img src="https://flagcdn.com/24x18/nl.png" srcset="https://flagcdn.com/48x36/nl.png 2x" width="24" height="18" alt="Netherlands" title="Netherlands"> <img src="https://flagcdn.com/24x18/my.png" srcset="https://flagcdn.com/48x36/my.png 2x" width="24" height="18" alt="Malaysia" title="Malaysia"> <img src="https://flagcdn.com/24x18/ph.png" srcset="https://flagcdn.com/48x36/ph.png 2x" width="24" height="18" alt="Philippines" title="Philippines"> <img src="https://flagcdn.com/24x18/ng.png" srcset="https://flagcdn.com/48x36/ng.png 2x" width="24" height="18" alt="Nigeria" title="Nigeria"> <img src="https://flagcdn.com/24x18/et.png" srcset="https://flagcdn.com/48x36/et.png 2x" width="24" height="18" alt="Ethiopia" title="Ethiopia"> <img src="https://flagcdn.com/24x18/uz.png" srcset="https://flagcdn.com/48x36/uz.png 2x" width="24" height="18" alt="Uzbekistan" title="Uzbekistan"> <img src="https://flagcdn.com/24x18/az.png" srcset="https://flagcdn.com/48x36/az.png 2x" width="24" height="18" alt="Azerbaijan" title="Azerbaijan"> <img src="https://flagcdn.com/24x18/lk.png" srcset="https://flagcdn.com/48x36/lk.png 2x" width="24" height="18" alt="Sri Lanka" title="Sri Lanka"> <img src="https://flagcdn.com/24x18/np.png" srcset="https://flagcdn.com/48x36/np.png 2x" width="24" height="18" alt="Nepal" title="Nepal"> <img src="https://flagcdn.com/24x18/kh.png" srcset="https://flagcdn.com/48x36/kh.png 2x" width="24" height="18" alt="Cambodia" title="Cambodia"> <img src="https://flagcdn.com/24x18/gr.png" srcset="https://flagcdn.com/48x36/gr.png 2x" width="24" height="18" alt="Greece" title="Greece"> <img src="https://flagcdn.com/24x18/cz.png" srcset="https://flagcdn.com/48x36/cz.png 2x" width="24" height="18" alt="Czechia" title="Czechia"> <img src="https://flagcdn.com/24x18/hu.png" srcset="https://flagcdn.com/48x36/hu.png 2x" width="24" height="18" alt="Hungary" title="Hungary"> <img src="https://flagcdn.com/24x18/se.png" srcset="https://flagcdn.com/48x36/se.png 2x" width="24" height="18" alt="Sweden" title="Sweden"> <img src="https://flagcdn.com/24x18/il.png" srcset="https://flagcdn.com/48x36/il.png 2x" width="24" height="18" alt="Israel" title="Israel"> <img src="https://flagcdn.com/24x18/dk.png" srcset="https://flagcdn.com/48x36/dk.png 2x" width="24" height="18" alt="Denmark" title="Denmark"> <img src="https://flagcdn.com/24x18/fi.png" srcset="https://flagcdn.com/48x36/fi.png 2x" width="24" height="18" alt="Finland" title="Finland"> <img src="https://flagcdn.com/24x18/no.png" srcset="https://flagcdn.com/48x36/no.png 2x" width="24" height="18" alt="Norway" title="Norway"> <img src="https://flagcdn.com/24x18/sk.png" srcset="https://flagcdn.com/48x36/sk.png 2x" width="24" height="18" alt="Slovakia" title="Slovakia"> <img src="https://flagcdn.com/24x18/bg.png" srcset="https://flagcdn.com/48x36/bg.png 2x" width="24" height="18" alt="Bulgaria" title="Bulgaria"> <img src="https://flagcdn.com/24x18/hr.png" srcset="https://flagcdn.com/48x36/hr.png 2x" width="24" height="18" alt="Croatia" title="Croatia"> <img src="https://flagcdn.com/24x18/rs.png" srcset="https://flagcdn.com/48x36/rs.png 2x" width="24" height="18" alt="Serbia" title="Serbia"> <img src="https://flagcdn.com/24x18/lt.png" srcset="https://flagcdn.com/48x36/lt.png 2x" width="24" height="18" alt="Lithuania" title="Lithuania"> <img src="https://flagcdn.com/24x18/tw.png" srcset="https://flagcdn.com/48x36/tw.png 2x" width="24" height="18" alt="Taiwan" title="Taiwan"> <img src="https://flagcdn.com/24x18/pt.png" srcset="https://flagcdn.com/48x36/pt.png 2x" width="24" height="18" alt="Portugal" title="Portugal"> <img src="https://flagcdn.com/24x18/ge.png" srcset="https://flagcdn.com/48x36/ge.png 2x" width="24" height="18" alt="Georgia" title="Georgia">

Lokallarning to'liq ro'yxati
[`client/src/i18n/locale-config.ts`](./client/src/i18n/locale-config.ts) faylida.

Dastlabki oltita lokal odamlar tomonidan tekshirilgan; yangilari mashina tarjimasi bo'lib, ona
tilida so'zlashuvchilar tuzatish yuborgan sari yaxshilanib boradi. Bitta satrni tuzatuvchi PR
birinchi hissa uchun ajoyib tanlov.

Tarjimalar [`client/src/i18n/locales/`](./client/src/i18n/locales) papkasida tekis JSON
fayllar ko'rinishida saqlanadi. Biror satrni tuzatish uchun tegishli lokalning JSON faylidagi
qiymatni o'zgartiring. Yangi til qo'shish uchun `en.json` dan nusxa oling, qiymatlarni tarjima
qiling va lokalni `client/src/i18n/locale-config.ts` da (trey satrlari uchun `desktop/src/i18n.ts`
da ham) ro'yxatdan o'tkazing. `npm test` har bir lokalda kalitlar va placeholderlar mosligini
tekshiradi. PR'lar mamnuniyat bilan qabul qilinadi.

## Premium (jonli katalog)

Router model katalogini o'zi yangilab turadi: kuniga ikki marta
[felixisapi.co](https://felixisapi.co) dan imzolangan katalogni tortib oladi va yangi
modellar, limit o'zgarishlari hamda provayderlarga oid tuzatishlarni lokal bazangizga
qo'llaydi. Siz o'zingiz yoqqan yoki o'chirgan modellarga va o'z provayderlaringizga hech
qachon tegilmaydi. Har bir yuklab olingan fayl qo'llanishidan oldin qat'iy belgilangan
Ed25519 kaliti bilan tekshiriladi.

Hozir katalog **87 ta provayder**, **736 ta model oilasi**, **1313 ta bepul provayder/model
endpointi** (1137 ta chat, 29 ta rasm, 41 ta audio, 68 ta embedding, 19 ta transkripsiya,
6 ta video, 13 ta qaror) va ro'yxatga olingan bepul tariflardagi oyiga taxminan
**10,1 milliard token** quvvatni kuzatadi. To'liq
ro'yxatni **[felixisapi.co/models](https://felixisapi.co/models.html)** da ko'ring.

Bepul o'rnatmalar ham xuddi shu imzolangan katalogni oladi, lekin oylik snapshotdan: model
unga jonli manbada paydo bo'lganidan 30 kun o'tib qo'shiladi, shuning uchun bepul versiya
hozir taxminan 303 ta modelga ortda turadi. Hech narsa muddati tugamaydi va hech narsa
cheklanmaydi, shunchaki kechroq yetib keladi.

Premium esa siz ishlatadigan har bir routerda bu imzolangan katalogni jonli holda saqlaydi.
Provayder kuchli bepul model chiqarsa, limitni sezdirmasdan qisqartirsa yoki API formatini
buzsa, jonli manbaga ulangan routerlar yangilanishni biz uni chiqargan kuniyoq oladi.

**[felixisapi.co'da jonli manbaga ulaning →](https://felixisapi.co/?utm_source=github&utm_medium=readme&utm_campaign=premium&utm_content=readme_bottom#pricing)**

- Yiliga $19 yoki bir martalik $49 (umrbod). To'lov Stripe orqali; istalgan vaqtda o'zingiz bekor qila olasiz.
- Bitta `fla_` kalit siz ishlatadigan barcha routerlarni qamrab oladi: desktop, uy serveri, Raspberry Pi.
- Dashboard'dagi **Premium** bo'limida faollashtiring; obunani bekor qilish yoki to'lovlarni
  boshqarishni [felixisapi.co/manage](https://felixisapi.co/manage) da o'zingiz qilasiz.
- Routerning o'zi MIT litsenziyasi ostida qoladi va abadiy to'liq bepul. Premium faqat jonli
  manbadir va aynan u katalogni ishchi holatda ushlab turadigan kundalik model sinovlari va
  katalogga xizmat ko'rsatishni moliyalashtiradi.

Katalog serveri sizning promptlaringiz, javoblaringiz yoki provayder kalitlaringizni hech
qachon ko'rmaydi. Ikkala holatda ham router to'liq o'zingizning serveringizda ishlaydi.

## API'dan foydalanish

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:3001/v1",
    api_key="felixisapi-your-unified-key",
)

resp = client.chat.completions.create(
    model="auto",  # router o'zi tanlaydi; yoki "auto:fast", "auto:smart", profil yoki model id
    messages=[{"role": "user", "content": "Rim imperiyasining qulashini bir gapda tushuntirib ber."}],
)
print(resp.choices[0].message.content)
print("Routed via:", resp.headers.get("x-routed-via"))
```

Streaming, `auto:*` routing strategiyalari, tool calling, rasm kiritish (vision), Gemini'ning Google Search grounding'i, embeddinglar va Anthropic Messages endpointi haqida, har biri uchun curl va Python misollari bilan, **[docs/en/api/01-rest-api.md](docs/en/api/01-rest-api.md)** da yozilgan. Har bir javobda `X-Routed-Via: <platform>/<model>` sarlavhasi bo'ladi, shuning uchun so'rovga aslida qaysi provayder xizmat ko'rsatganini ko'rishingiz mumkin.

## Skrinshotlar

### Modellar

Routing strategiyasini tanlang va butun provayderlar to'plami bo'ylab oylik token hajmi qanday to'layotganini kuzating. Har bir model jonli ishonchlilik, tezlik va intellekt ballarini ko'rsatadi. Quyidagi tartib so'rovlar ayni damda qanday yo'naltirilayotganini bildiradi.

![Modellar sahifasi](repo-assets/models.png)

### Kalitlar

Provayder kalitlarini boshqaring va ilovalaringiz ulanadigan birlashtirilgan API kalitini oling. Har bir kalit yonida holat nuqtasi va oxirgi marta qachon tekshirilgani ko'rsatiladi.

![Kalitlar sahifasi](repo-assets/keys.png)

### Playground

Router orqali chat so'rovi yuboring va unga qaysi provayder xizmat ko'rsatganini ko'ring: model ID va kechikish vaqti xabarning o'zida ko'rsatiladi. Fayllarni tugma, sudrab tashlash yoki joylashtirish orqali biriktirishingiz mumkin: rasmlar (PNG/JPEG/WebP/GIF) brauzerda kichraytiriladi va vision qobiliyatli modelga rasm sifatida yuboriladi, matnli fayllar (TXT/MD/CSV/JSON/LOG) esa promptga kod bloklari ko'rinishida qo'shiladi.

![Playground sahifasi](repo-assets/playground.png)

### Analitika

So'rovlar soni, muvaffaqiyat darajasi, kirish va chiqish tokenlari, o'rtacha kechikish va provayderlar bo'yicha taqsimot, 24 soat / 7 kun / 30 kun / 90 kunlik oraliqlarda.

![Analitika sahifasi](repo-assets/analytics.png)

## Qanday ishlaydi

![Bitta so'rov kiradi, eng yaxshi bepul model javob beradi: jonli ballar, sovitish va limit kuzatuvi bilan fallback zanjiri](repo-assets/router-flow.png)

Bitta so'rov kiradi, eng yaxshi bepul model javob beradi: router barcha limitlardan past turgan, sog'lom kalitga ega eng yuqori ustuvorlikdagi modelni tanlaydi, kalitni xotirada ochadi va provayderni chaqiradi. 429/5xx xatosi kelsa, o'sha kalitni vaqtincha "sovitadi" va zanjirdagi keyingi modelni sinab ko'radi. Komponentlar sharhi, routingning ichki ishlashi va operatsion tafsilotlar **[docs/en/architecture/00-high-level-index.md](docs/en/architecture/00-high-level-index.md)** da.

## Ko'p beriladigan savollar

**Parol kerakmi?** Desktop ilova uchun kerak emas: dashboard yashirin lokal akkaunt bilan o'zi tizimga kiradi, shuning uchun sozlash ham, eslab qolish ham kerak emas. Uni trey belgisi → **Open Dashboard** orqali yoki o'sha kompyuterdagi istalgan brauzerda oching (masalan, http://127.0.0.1:31415); ikkala holatda ham o'zi tizimga kiradi. LAN orqali ulangan boshqa qurilmada esa kirish formasi ko'rinadi. Server o'rnatmalarida (Docker, bitta buyruqli o'rnatish, `npm run dev`) email va parolli akkaunt bo'ladi.

**Server o'rnatmasida parolni unutdim.** Kirish sahifasida **Parolni unutdingizmi?** tugmasini bosing. Havola yuboradigan email yo'q, shuning uchun bir martalik kod server logiga chiqariladi. Uni `docker compose logs -f felixisapi` bilan (yoki serverni ishga tushirgan terminalda, yoki desktop log faylida) o'qing va tiklash formasiga kiriting. Kod 15 daqiqa amal qiladi.

**Loglar qayerda?** Docker'da konteyner logida, manba koddan ishga tushirilganda terminalda, desktop ilovada esa `<data dir>/logs/freeapi.log` faylida. Unga trey menyusidagi **Open Logs Folder** orqali kirish mumkin.

**Qanday o'chiraman?** Ilovani o'chiring (macOS'da Trash'ga tashlang, Windows'da *Settings → Apps*, Docker uchun `docker compose down -v`), so'ng ma'lumotlar papkasini o'chiring: `%APPDATA%\FelixisAPI\`, `~/Library/Application Support/FelixisAPI/` yoki `~/.config/FelixisAPI/`. Ilovani o'chirish bu papkaga o'zi hech qachon tegmaydi.

Har bir o'rnatish usuli bo'yicha batafsil javoblar: **[docs/en/install/01-install.md#faq-passwords-logs-uninstall](docs/en/install/01-install.md#faq-passwords-logs-uninstall)**.

## Cheklovlar

Bepul tariflarni birlashtirishning o'z kamchiliklari bor: eng ilg'or (frontier) modellar yo'q, kechikish o'zgaruvchan, SLA yo'q. Bundan tashqari, kun oxiriga borib eng yaxshi modellar kunlik limitiga yetgani sari endpointning amaldagi "aqli" pasayadi, keyin bu limitlar tiklangach yana oshadi. Ko'pchilik kunlik hisoblagichlar so'nggi 24 soatni sanaydi, Google Tinch okeani vaqti bilan yarim tunda tiklanadi, aniq kunlik kvota xatosi bilan to'xtatilgan model esa keyingi UTC yarim tunida yoki provayderning Retry-After muddati tugagach qaytadi. Jiddiy biror narsa qurishdan oldin **[docs/en/architecture/00-high-level-index.md#limitations](docs/en/architecture/00-high-level-index.md#limitations)** dagi ochiq ro'yxatni o'qing.

## Hissa qo'shish

Hissa qo'shuvchilarni juda mamnuniyat bilan kutamiz! Ishlab chiqish jarayoni, PR'larga qo'yiladigan talablar va AI/LLM yordamida yozilgan hissalar bo'yicha siyosat uchun [CONTRIBUTING.md](CONTRIBUTING.md) ga qarang (qisqasi: marhamat, lekin sifat talabi boshqa har qanday PR bilan bir xil). Birinchi PR uchun yaxshi g'oyalar:

- **Provayder qo'shish**: `server/src/providers/openai-compat.ts` ni shablon sifatida nusxalang, uni `server/src/providers/index.ts` ga ulang, modellarini `server/src/db/migrations/` ichida yangi migratsiya bilan seed qiling va `server/src/__tests__/providers/` ga test qo'shing.
- **Endpoint qo'shish**: OpenAI bilan mos boshqa endpointlar (masalan, `/v1/realtime`). Provayder bazaviy klassiga yangi metodlar qo'shish mumkin; adapterlar qaysilarini qo'llab-quvvatlashini e'lon qiladi.
- **Routerni yaxshilash**: narxni hisobga oluvchi routing (eng arzon, sog'lom va tez variantlar o'rtasidagi muvozanat), kechikishni yaxshiroq hisobga oluvchi ustuvorlik, mintaqaga bog'lash.
- **Dashboard'ni sayqallash**: Analitika sahifasidagi grafiklar, kalitlarni almashtirish UX'i, `.env` dan kalitlarni ommaviy import qilish.
- **Hujjatlar**: ko'proq misollar, Go/Rust va boshqa tillar uchun klient kutubxonasi parchalari, Docker yoki Fly uchun deploy retsepti.

`npm install && npm run dev` serverni :3001 portida va dashboard'ni :5173 portida ishga tushiradi, ikkalasi ham HMR bilan. Takrorlanadigan sozlash uchun Bash'da `./scripts/dev-bootstrap.sh` yoki PowerShell'da `.\scripts\dev-bootstrap.ps1` dan foydalaning; ikkalasi ham mavjud `.env` ni saqlab qoladi. PR'larda test bo'lishi, mavjud testlar to'liq o'tishi (`npm test`) va repodagi tsconfig sozlamalariga mos kelishi kerak. Ma'lumotlar bazasi migratsiyalari va hissa qo'shishning to'liq jarayoni [CONTRIBUTING.md](./CONTRIBUTING.md) da.

### Hissa qo'shganlar


## Ogohlantirish

**Bu loyiha production uchun emas, shaxsiy tajriba va o'rganish uchun.** Bepul tariflar dasturchilar ular ustida prototip yasashi uchun mavjud; ular barqaror, qo'llab-quvvatlanadigan inference asosi emas va shunday deb qaralmasligi kerak. Agar FelixisAPI ustida jiddiy biror narsa qursangiz, uni ishga tushirishdan oldin pullik API'ga o'ting. Har bir provayder bilan munosabatlaringiz akkaunt ochganingizda qabul qilgan shartlar bilan belgilanadi. Trafik ushbu loyiha orqali proksi qilinganda ham bu shartlar amal qiladi va ularga rioya qilish sizning zimmangizda.

Har bir provayderning foydalanish shartlari shaxsiy, bir foydalanuvchili proksiga qanday qarashi 2026-yil may oyida provayderma-provayder ko'rib chiqilgan, natijalari [docs/en/architecture/00-high-level-index.md#terms-of-service-review](docs/en/architecture/00-high-level-index.md#terms-of-service-review) da.

## Litsenziya

[FelixisAPI Use-Only License](./LICENSE) — Authored by [Farhaan](http://github.com/thefarhaan/)
