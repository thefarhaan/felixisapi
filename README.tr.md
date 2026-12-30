<div align="center">

# FelixisAPI

**Ayda 10,1 milyar token. 87 ücretsiz LLM sağlayıcısı. 1.313 ücretsiz model uç noktası. OpenAI uyumlu tek bir uç nokta.**

Onlarca sağlayıcının ücretsiz kullanım kotalarını ve özel OpenAI uyumlu sohbet, gömme (embedding), görüntü ve ses uç noktalarını tek bir `/v1` API’sinde birleştirin. Anahtarlar şifreli saklanır. Yönlendirici, her istek için kullanılabilir en iyi modeli seçer; bir sağlayıcı hız sınırına ulaştığında sıradakine geçer ve ücretsiz kotaları aşmamak için kullanımı anahtar bazında izler.

[![CI](https://github.com/thefarhaan/felixisapi/actions/workflows/ci.yml/badge.svg)](https://github.com/thefarhaan/felixisapi/actions/workflows/ci.yml)
[![GitHub stars](https://img.shields.io/github/stars/thefarhaan/felixisapi?style=flat&logo=github&color=yellow)](https://github.com/thefarhaan/felixisapi/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#katkıda-bulunma)
[![Docker image](https://img.shields.io/badge/ghcr.io-felixisapi-2496ED?logo=docker&logoColor=white)](https://github.com/thefarhaan/felixisapi/pkgs/container/felixisapi)
[![Ask DeepWiki](https://img.shields.io/badge/DeepWiki-Ask-blue)](https://deepwiki.com/thefarhaan/felixisapi)

**[felixisapi.co](https://felixisapi.co/?utm_source=github&utm_medium=readme&utm_campaign=repository&utm_content=readme_top)** · tüm kataloğa göz atın: 736 model ailesi, 1.313 ücretsiz uç nokta

[English](README.md) · [简体中文](README.zh-cn.md) · [العربية](README.ar.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [Tiếng Việt](README.vi.md) · **Türkçe** · [廣東話](README.zh-HK.md) · [한국어](README.ko.md) · [O'zbekcha](README.uz.md) · [Беларуская](README.be.md)

<p align="center">
  <a href="https://github.com/thefarhaan/felixisapi/releases/latest"><img src="repo-assets/badges/macos-tr.svg" height="48" alt="macOS için indir"></a>
  <a href="https://github.com/thefarhaan/felixisapi/releases/latest"><img src="repo-assets/badges/windows-tr.svg" height="48" alt="Windows için indirin"></a>
  <a href="docs/en/install/01-install.md#docker-compose"><img src="repo-assets/badges/docker-tr.svg" height="48" alt="Docker ile kendi ortamınızda çalıştırın"></a>
</p>

![FelixisAPI paneli — aylık token bütçesiyle Modeller sayfası](repo-assets/github-hero.png)

Yönlendiriciniz model kataloğunu imzalı bir akıştan kendisi günceller: yeni ücretsiz modeller, kota değişiklikleri ve uyumluluk düzeltmeleri `git pull` gerekmeden gelir. Ücretsiz kurulumlar aylık anlık görüntüyü alır; modeller canlı akışa eklendikten 30 gün sonra bu kurulumlara ulaşır. Premium yönlendiriciler ise aynı gün alır.
**[felixisapi.co ile canlı kataloğa geçin](https://felixisapi.co/?utm_source=github&utm_medium=readme&utm_campaign=premium&utm_content=readme_top#pricing)** (yılda 19 ABD doları; istediğiniz zaman iptal edin).

</div>

---

## İçindekiler

- [Neden geliştirildi?](#neden-geliştirildi)
- [Desteklenen sağlayıcılar](#desteklenen-sağlayıcılar)
- [Uyumlu CLI’lar ve kodlama ajanları](#uyumlu-clilar-ve-kodlama-ajanları)
- [Diğer çözümlerle karşılaştırma](#diğer-çözümlerle-karşılaştırma)
- [Özellikler](#özellikler)
- [Hızlı başlangıç](#hızlı-başlangıç)
- [Masaüstü uygulaması](#masaüstü-uygulaması)
- [OpenAI uyumlu istemcilerle kullanım](#openai-uyumlu-istemcilerle-kullanım)
- [Diller](#diller)
- [Premium (canlı katalog)](#premium-canlı-katalog)
- [API kullanımı](#api-kullanımı)
- [Ekran görüntüleri](#ekran-görüntüleri)
- [Nasıl çalışır?](#nasıl-çalışır)
- [Sık sorulan sorular](#sık-sorulan-sorular)
- [Sınırlamalar](#sınırlamalar)
- [Katkıda bulunma](#katkıda-bulunma)
- [Sorumluluk reddi](#sorumluluk-reddi)

**Rehberler:** [Kurulum ve dağıtım](docs/en/install/01-install.md) · [API başvurusu](docs/en/api/01-rest-api.md) · [İstemciler ve kodlama ajanları](docs/en/clients/01-agent-clients.md) · [İstem sıkıştırma](docs/en/compression/01-compression-pipeline.md) · [Mimari ve iç işleyiş](docs/en/architecture/00-high-level-index.md) · [Belge dizini](docs/en/README.md) · [Katkı rehberi](CONTRIBUTING.md)

<a id="why-this-exists"></a>

## Neden geliştirildi?

Günümüzde önde gelen yapay zekâ laboratuvarları ayda birkaç milyon token, günde birkaç bin istek sunan ücretsiz planlar sağlıyor. Tek başlarına sınırlı olsalar da bir araya geldiklerinde, küçük ve hızlı modellerden oldukça yetenekli modellere kadar **736 model ailesi / 1.313 sağlayıcı uç noktası** üzerinden **ayda yaklaşık 10,1 milyar token** çıkarım kapasitesine ulaşıyorlar.

Bunları elle birleştirmek zahmetli: seksen yedi farklı SDK, seksen yedi farklı hız sınırı ve bir isteğin başarısız olabileceği seksen yedi ayrı yer. FelixisAPI hepsini OpenAI uyumlu tek bir uç noktada toplar. Herhangi bir OpenAI istemci kitaplığını yerel sunucunuza yönlendirin; istekler, anahtar eklediğiniz sağlayıcılar arasında istemciye yansımadan yönlendirilir.

Ücretsiz planlar da her hafta değişiyor: sağlayıcılar yeni modeller çıkarıyor, eskilerini kaldırıyor ve kotaları haber vermeden değiştiriyor. FelixisAPI bunları sizin için takip eder. Yönlendirici, imzalı model kataloğunu [felixisapi.co](https://felixisapi.co) üzerinden kendisi alır; kurulumunuz `git pull` gerekmeden güncel kalır. Güncellemelerin ne kadar hızlı geldiği için [Premium (canlı katalog)](#premium-canlı-katalog) bölümüne bakın.

![Ücretsiz planlar bir arada — 87 sağlayıcıdan ayda yaklaşık 10,1 milyar token](repo-assets/i18n/tr/free-tier.png)

<a id="supported-providers"></a>

## Desteklenen sağlayıcılar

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
<td align="center"><a href="https://modelscope.cn"><b>ModelScope</b><br/>Qwen3 · DeepSeek V4 · GLM-5 (Aliyun cn hesabıyla bağlantı gerekir)</a></td>
</tr>
</table>

<i>… ve 75 ücretsiz sağlayıcı daha</i>

</div>

Ayrıca **özel** sağlayıcı desteği vardır: Anahtarlar (Keys) sayfasından sohbet, gömme, görüntü veya ses modellerini herhangi bir OpenAI uyumlu uç noktaya yönlendirin (llama.cpp, LM Studio, vLLM, yerel Ollama veya uzak bir ağ geçidi).

Model bazında hız sınırları, bağlam pencereleri ve ücretsiz token bütçelerini içeren tam ve güncel liste **[felixisapi.co/models](https://felixisapi.co/models.html)** adresindedir.

<a id="compatible-clis--coding-agents"></a>

## Uyumlu CLI’lar ve kodlama ajanları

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

<i>… ayrıca Continue, Goose, Qwen Code, Kilo Code, Crush, Zed, JetBrains AI, DeepSeek Harness, MiMo Code, AtomCode, OpenClaw, Hermes Agent, Pi, Reasonix, ZCode ve OpenAI uyumlu, Anthropic, Gemini veya Ollama istemcileri</i>

</div>

Çoğu ajan, canlı kataloğunuzu okuyup mevcut yapılandırmayı yedekleyen ve yeni ayarları onunla birleştiren tek bir komutla yapılandırılabilir:

```bash
npx felixisapi setup-claude --url http://localhost:3001 --api-key <unified-key>
```

**[Desteklenen tüm ajanlar ve kurulum komutları →](docs/en/clients/02-supported-agents.md)** · [Araçlara özel ayarlar, MCP sunucusu ve URL tokenları →](docs/en/clients/01-agent-clients.md)

<a id="how-it-compares"></a>

## Diğer çözümlerle karşılaştırma

![OpenRouter, LiteLLM ve Portkey ile özellik karşılaştırması](repo-assets/i18n/tr/comparison.png)

Temmuz 2026 tarihli herkese açık belgelere dayanır; düzeltmelerinizi bekliyoruz.

<a id="features"></a>

## Özellikler

![Özelliklere genel bakış](repo-assets/i18n/tr/features.png)

- **OpenAI tarzındaki tüm uç noktalar** — `/v1/chat/completions`, `/v1/responses` (Codex CLI için), `/v1/completions` (editörde satır içi otomatik tamamlama), `/v1/images/generations`, `/v1/videos/generations`, `/v1/audio/speech`, `/v1/audio/transcriptions`, `/v1/embeddings` ve `/v1/models`. Resmî SDK’larla veya OpenAI uyumlu istemcilerle akışlı ve akışsız çalışır. [API başvurusu →](docs/en/api/01-rest-api.md)
- **Anthropic Messages API** — `/v1/messages`, aynı yönlendirici üzerinden Anthropic iletişim biçimini kullanır. Böylece **Claude Code** ve resmî Anthropic SDK’ları ücretsiz model havuzunuzla çalışır. [Ayrıntılar →](docs/en/api/01-rest-api.md#anthropic--claude-clients)
- **Yerel Gemini ve Ollama arayüzleri** — Gemini CLI, `/v1beta` üzerinden `generateContent`, akış, token sayımı ve model listesini kullanabilir. İsteğe bağlı Ollama öykünmesi; Zed, JetBrains ve diğer yerel model istemcilerine NDJSON sohbet/üretim, etiket, üst veri ve gömme desteği sunar.
- **Fusion (çok modelli sentez)** — sanal `fusion` modelini istediğinizde yönlendirici, isteminizi farklı ücretsiz modellere paralel gönderir. Ardından bir değerlendirme modeli taslaklardan tek bir yanıt oluşturur. [Ayrıntılar →](docs/en/api/01-rest-api.md#fusion-multi-model-synthesis)
- **Görüntü, video ve konuşma üretimi** — `/v1/images/generations`, `/v1/videos/generations` ve `/v1/audio/speech`, ilgili medya modellerini sunan sağlayıcılara yönlendirilir. Görüntü ve konuşma için özel OpenAI uyumlu medya uç noktaları da kullanılabilir. Eşzamanlı ve kuyruklu sağlayıcıların video işleri ortak bir biçime dönüştürülür ve tamamlanmış MP4 döndürülür.
- **Araç çağırma ve yapılandırılmış çıktılar** — OpenAI tarzı `tools` çağrıları sağlayıcılar arasında aktarılır; düz metin olarak gelen araç çağrıları gerçek `tool_calls` nesnelerine dönüştürülür. `response_format`, `seed`, `logprobs`, cezalar ve diğer örnekleme parametreleri sağlayıcı bazında iletilir.
- **Akıllı yönlendirme, yedi strateji** — modellerin canlı hız, yetenek ve güvenilirlik puanları zincirinizi sıralar. Otomatik yedek modele geçiş, 429/5xx hatalarında bekleme süreleri ve anahtar döndürmeyle sıradaki modeli dener. [Yönlendirme ayrıntıları →](docs/en/architecture/00-high-level-index.md#how-it-works)
- **Birleştirilmiş modeller ve profiller** — birden çok sağlayıcıdaki aynı model tek girdide toplanır; hata durumunda geçiş kesin olarak bu grup içinde yapılır. Adlandırılmış yedek zincir profilleri (kodlama veya görsel işleme zinciri gibi) panelden ya da istek başına `auto:<profile>` ile seçilebilir. Özel zincirler zincir yöneticisinden yeniden adlandırılabilir.
- **Anahtar bazında hız sınırı takibi** — her `(platform, model, key)` için RPM/RPD/TPM/TPD sayaçları, sağlayıcının bildirdiği üst sınırları öğrenerek yönlendirmenin kotaları aşmasını önler.
- **Kendini güncelleyen model kataloğu** — yönlendirici, felixisapi.co üzerinden imzalı kataloğu günde iki kez eşitler. Yeni modeller, kota değişiklikleri ve sağlayıcı uyumluluk düzeltmeleri otomatik gelir. Ücretsiz kurulumlar, modellerin canlı akışa katıldıktan 30 gün sonra eklendiği aylık görüntüyü izler; Premium aynı gün alır. [Premium →](#premium-canlı-katalog)
- **Modele bağlı oturumlar ve bağlam aktarımı** — konuşmalar 30 dakika boyunca aynı modelde kalır. Sohbet sırasında model değişirse isteğe bağlı kısa bir aktarım notu konuşmanın tutarlılığını korur. [Ayrıntılar →](docs/en/clients/01-agent-clients.md#context-handoff)
- **İstem sıkıştırma (isteğe bağlı)** — hata durumunda isteği engellemeden sürdüren ortak işlem hattı; önbellek araması ve yönlendirmeden önce yinelenen istemleri kaldırabilir, araç çıktısını filtreleyebilir, tekrarlanan JSON’u sıkıştırabilir ve eski bağlamı kısaltabilir. [Ayrıntılar →](docs/en/compression/01-compression-pipeline.md)
- **Şifreli anahtarlar, tek erişim tokenı** — sağlayıcı anahtarları SQLite içinde AES-256-GCM ile şifrelenir, her istek için bellekte çözülür. Uygulamalarınız yalnızca tek bir birleşik `felixisapi-…` bearer tokenı görür.
- **Yönetim paneli ve analizler** — anahtar yönetimi, zincir sıralaması, deneme alanı ve 24 saat–90 günlük dönemlerde p50/p95/TTFT analizleri için React arayüzü. Oturum açma koruması, açık/koyu temalar ve [60 dil](#diller).
- **ChatGPT uyumlu MCP sunucusu ve etkileşimli belgeler** — ChatGPT ve diğer MCP istemcileri FelixisAPI ile çıkarım yapabilir, kullanılabilir modelleri listeleyebilir, sağlayıcı sağlığı/kullanım/önbellek/yönlendirme üst verilerini inceleyebilir ve `/mcp` üzerinden stratejiyi yönetebilir. Bağımlılık gerektirmeyen OpenAPI görüntüleyicisi `/v1/docs` adresindedir. [ChatGPT ve kodlama ajanları →](docs/en/clients/01-agent-clients.md#mcp-server)
- **İşletimi kolaylaştıran özellikler** — isteğe bağlı yanıt önbelleği, şifreli veritabanı yedekleri, düzenli anahtar sağlık kontrolleri, toplu anahtar içe/dışa aktarımı ve bildirimsel başlangıç yapılandırması. [Kurulum ve dağıtım →](docs/en/install/01-install.md)
- **Node 20+ çalışan her yerde çalışır** — Windows, macOS, Linux sunucuları veya Raspberry Pi dâhil küçük ARM tek kart bilgisayarlar. PM2, systemd ya da tercih ettiğiniz süreç yöneticisiyle boşta yaklaşık 40 MB RSS bellek kullanımı.

Kapsam bilinçli olarak dar tutulmuştur; [henüz desteklenmeyen özelliklere](docs/en/architecture/00-high-level-index.md#not-yet-supported) bakın.

<a id="quick-start"></a>

## Hızlı başlangıç

**Tek satırda kurulum** (Docker gerekir; `~/felixisapi` dizinini hazırlar, şifreleme anahtarı oluşturur, imajı indirir ve konteyneri başlatır):

```bash
curl -fsSL https://felixisapi.co/install.sh | bash
```

Bash’e aktarmadan önce okumak ister misiniz? [Betik burada](https://felixisapi.co/install.sh). Yeniden çalıştırmak güvenlidir: `.env` dosyanız ve şifreleme anahtarınız korunur, konteyner `:latest` sürümüne güncellenir.

http://localhost:3001 adresini açın, **Anahtarlar (Keys)** sayfasına sağlayıcı anahtarlarınızı ekleyin, **Yedek Model Zinciri (Fallback Chain)** sırasını istediğiniz gibi düzenleyin ve **Anahtarlar** sayfasının üst kısmından birleşik API anahtarınızı alın. OpenAI SDK’nızda bu birleşik anahtarı kullanın.

İlk ziyarette panel hesabı oluşturulur. Varsayılan kurulum bağlantı noktasını yalnızca bu bilgisayarda (`127.0.0.1`) yayımlar; bu nedenle bu bilgisayardaki tarayıcı hesabı kod olmadan oluşturur. Bağlantı noktası yerel ağa açıksa (`HOST_BIND=0.0.0.0`), düz `docker run` kullanıyorsanız veya önünde bir ters vekil sunucu varsa, form tek kullanımlık bir kurulum kodu ister. Sunucu bu kodu başlangıçta günlüğüne yazar: `docker compose logs felixisapi` ile okuyun. Daha önceki bir kurulum eski `docker-compose.yml` dosyasını korur ve bu dosya güncellenene kadar kodu ister.


Docker Compose, yerel geliştirme, bildirimsel başlangıç yapılandırması, üretim derlemeleri, yerel ağ erişimi ve yedeklemeler için **[kurulum rehberine](docs/en/install/01-install.md)** bakın.

<a id="desktop-app"></a>

## Masaüstü uygulaması

[`desktop/`](./desktop) dizinindeki yerel menü çubuğu uygulaması, yönlendiriciyi ve yönetim panelini sistem tepsisinden çalıştırır; cam görünümlü açılır panelde canlı istek istatistiklerini gösterir.

![FelixisAPI masaüstü uygulaması](repo-assets/desktop.png)


**Store olmadan Windows:** Store uygulamayı yükleyemiyorsa (örneğin "Bir sorun oluştu"), [en son sürümü](https://github.com/thefarhaan/felixisapi/releases/latest) açın ve `FelixisAPI-Setup-<version>.exe` (yükleyici, kendini günceller) ya da `FelixisAPI-<version>-win.zip` (taşınabilir: arşivi açıp `FelixisAPI.exe` dosyasını çalıştırın) indirin. İkisi de imzasızdır; SmartScreen "Windows bilgisayarınızı korudu" derse **Ek bilgi → Yine de çalıştır**’a tıklayın. Smart App Control’de uygulama bazında istisna yoktur: engellerse Store sürümünü veya [Docker](docs/en/install/01-install.md#docker-compose) kullanın.

macOS 12 Monterey ve sonrası için **arm64 (Apple Silicon)** veya **x64 (Intel)** sürümünü seçin. Her iki Mac derlemesinin ZIP paketi de sunulur.

<a id="works-with-openai-compatible-clients"></a>

## OpenAI uyumlu istemcilerle kullanım

OpenAI uyumlu bir temel URL’ye bağlanabilen tüm istemciler çalışır: adresi `http://localhost:3001/v1` olarak ayarlayın ve paneldeki birleşik anahtarı kullanın. Tüm yapılandırma üreticileri `--dry-run` seçeneğini destekler. `npx felixisapi launch` (Claude Code) ve `launch-codex` (Codex), kimlik bilgilerini yapılandırma dosyalarına hiç yazmaz. Yönlendirici, ajanlarınızın oturum sırasında inceleyebileceği bir MCP sunucusu olarak da çalışır.

**ChatGPT**, özel bir Secure MCP Tunnel üzerinden aynı yerel yönlendiriciye bağlanır. `ask_felixisapi` MCP aracı, ChatGPT’nin istediği görevi `/v1/chat/completions` üzerinden yönlendirir; yanıtı kullanılan model, yedek modele geçiş, önbellek, yürütme ve token üst verileriyle döndürür. Temel URL ve bearer kimlik doğrulaması tünel istemcisinin yapılandırmasında tutulur. Varsayılan model `MCP_INFERENCE_DEFAULT_MODEL` ile ayarlanır (belirtilmezse `auto`). Anahtarları Git’e veya MCP URL’sine eklemeyin. **[ChatGPT kurulumu →](docs/en/clients/01-agent-clients.md#chatgpt-private-secure-mcp-tunnel)**

Sağlayıcı anahtarlarını panel oturum tokenıyla (`FELIXISAPI_DASHBOARD_TOKEN` veya `--token`) terminalden de yönetebilirsiniz: `npx felixisapi keys add|list|remove|test <platform>`. Buradaki `keys test`, kayıtlı anahtarları yeniden sınar. Bkz. [CLI rehberi](cli/README.md#provider-keys).

FelixisAPI, yerelde çalışmayı esas alan ve tek kullanıcı için tasarlanmış bir uygulamadır. Sağlayıcı anahtarlarınız SQLite veritabanınızda şifreli saklanır; istekler makinenizden etkinleştirdiğiniz sağlayıcılara gider.

<a id="languages"></a>

## Diller

Yönetim paneli **60 dilde**, masaüstü tepsi menüsü ise 6 dilde sunulur. Arayüz ilk açılışta tarayıcı/sistem dilinizi otomatik algılar. Dili istediğiniz zaman **⋯ → Ayarlar (Settings)** üzerinden değiştirebilirsiniz; seçiminiz hatırlanır. Sağdan sola yazılan dillerde (العربية, עברית, فارسی, اردو) tüm yerleşim otomatik olarak tersine döner. Yalnızca etkin dilin sözlüğü yüklenir; diğerleri bant genişliğinizi kullanmaz.

<img src="https://flagcdn.com/24x18/us.png" srcset="https://flagcdn.com/48x36/us.png 2x" width="24" height="18" alt="United States" title="United States"> <img src="https://flagcdn.com/24x18/cn.png" srcset="https://flagcdn.com/48x36/cn.png 2x" width="24" height="18" alt="China" title="China"> <img src="https://flagcdn.com/24x18/es.png" srcset="https://flagcdn.com/48x36/es.png 2x" width="24" height="18" alt="Spain" title="Spain"> <img src="https://flagcdn.com/24x18/fr.png" srcset="https://flagcdn.com/48x36/fr.png 2x" width="24" height="18" alt="France" title="France"> <img src="https://flagcdn.com/24x18/br.png" srcset="https://flagcdn.com/48x36/br.png 2x" width="24" height="18" alt="Brazil" title="Brazil"> <img src="https://flagcdn.com/24x18/it.png" srcset="https://flagcdn.com/48x36/it.png 2x" width="24" height="18" alt="Italy" title="Italy"> <img src="https://flagcdn.com/24x18/in.png" srcset="https://flagcdn.com/48x36/in.png 2x" width="24" height="18" alt="India" title="India"> <img src="https://flagcdn.com/24x18/sa.png" srcset="https://flagcdn.com/48x36/sa.png 2x" width="24" height="18" alt="Saudi Arabia" title="Saudi Arabia"> <img src="https://flagcdn.com/24x18/bd.png" srcset="https://flagcdn.com/48x36/bd.png 2x" width="24" height="18" alt="Bangladesh" title="Bangladesh"> <img src="https://flagcdn.com/24x18/ru.png" srcset="https://flagcdn.com/48x36/ru.png 2x" width="24" height="18" alt="Russia" title="Russia"> <img src="https://flagcdn.com/24x18/pk.png" srcset="https://flagcdn.com/48x36/pk.png 2x" width="24" height="18" alt="Pakistan" title="Pakistan"> <img src="https://flagcdn.com/24x18/id.png" srcset="https://flagcdn.com/48x36/id.png 2x" width="24" height="18" alt="Indonesia" title="Indonesia"> <img src="https://flagcdn.com/24x18/de.png" srcset="https://flagcdn.com/48x36/de.png 2x" width="24" height="18" alt="Germany" title="Germany"> <img src="https://flagcdn.com/24x18/jp.png" srcset="https://flagcdn.com/48x36/jp.png 2x" width="24" height="18" alt="Japan" title="Japan"> <img src="https://flagcdn.com/24x18/ke.png" srcset="https://flagcdn.com/48x36/ke.png 2x" width="24" height="18" alt="Kenya" title="Kenya"> <img src="https://flagcdn.com/24x18/tr.png" srcset="https://flagcdn.com/48x36/tr.png 2x" width="24" height="18" alt="Türkiye" title="Türkiye"> <img src="https://flagcdn.com/24x18/vn.png" srcset="https://flagcdn.com/48x36/vn.png 2x" width="24" height="18" alt="Vietnam" title="Vietnam"> <img src="https://flagcdn.com/24x18/kr.png" srcset="https://flagcdn.com/48x36/kr.png 2x" width="24" height="18" alt="South Korea" title="South Korea"> <img src="https://flagcdn.com/24x18/ir.png" srcset="https://flagcdn.com/48x36/ir.png 2x" width="24" height="18" alt="Iran" title="Iran"> <img src="https://flagcdn.com/24x18/th.png" srcset="https://flagcdn.com/48x36/th.png 2x" width="24" height="18" alt="Thailand" title="Thailand"> <img src="https://flagcdn.com/24x18/pl.png" srcset="https://flagcdn.com/48x36/pl.png 2x" width="24" height="18" alt="Poland" title="Poland"> <img src="https://flagcdn.com/24x18/ua.png" srcset="https://flagcdn.com/48x36/ua.png 2x" width="24" height="18" alt="Ukraine" title="Ukraine"> <img src="https://flagcdn.com/24x18/mm.png" srcset="https://flagcdn.com/48x36/mm.png 2x" width="24" height="18" alt="Myanmar" title="Myanmar"> <img src="https://flagcdn.com/24x18/ro.png" srcset="https://flagcdn.com/48x36/ro.png 2x" width="24" height="18" alt="Romania" title="Romania"> <img src="https://flagcdn.com/24x18/nl.png" srcset="https://flagcdn.com/48x36/nl.png 2x" width="24" height="18" alt="Netherlands" title="Netherlands"> <img src="https://flagcdn.com/24x18/my.png" srcset="https://flagcdn.com/48x36/my.png 2x" width="24" height="18" alt="Malaysia" title="Malaysia"> <img src="https://flagcdn.com/24x18/ph.png" srcset="https://flagcdn.com/48x36/ph.png 2x" width="24" height="18" alt="Philippines" title="Philippines"> <img src="https://flagcdn.com/24x18/ng.png" srcset="https://flagcdn.com/48x36/ng.png 2x" width="24" height="18" alt="Nigeria" title="Nigeria"> <img src="https://flagcdn.com/24x18/et.png" srcset="https://flagcdn.com/48x36/et.png 2x" width="24" height="18" alt="Ethiopia" title="Ethiopia"> <img src="https://flagcdn.com/24x18/uz.png" srcset="https://flagcdn.com/48x36/uz.png 2x" width="24" height="18" alt="Uzbekistan" title="Uzbekistan"> <img src="https://flagcdn.com/24x18/az.png" srcset="https://flagcdn.com/48x36/az.png 2x" width="24" height="18" alt="Azerbaijan" title="Azerbaijan"> <img src="https://flagcdn.com/24x18/lk.png" srcset="https://flagcdn.com/48x36/lk.png 2x" width="24" height="18" alt="Sri Lanka" title="Sri Lanka"> <img src="https://flagcdn.com/24x18/np.png" srcset="https://flagcdn.com/48x36/np.png 2x" width="24" height="18" alt="Nepal" title="Nepal"> <img src="https://flagcdn.com/24x18/kh.png" srcset="https://flagcdn.com/48x36/kh.png 2x" width="24" height="18" alt="Cambodia" title="Cambodia"> <img src="https://flagcdn.com/24x18/gr.png" srcset="https://flagcdn.com/48x36/gr.png 2x" width="24" height="18" alt="Greece" title="Greece"> <img src="https://flagcdn.com/24x18/cz.png" srcset="https://flagcdn.com/48x36/cz.png 2x" width="24" height="18" alt="Czechia" title="Czechia"> <img src="https://flagcdn.com/24x18/hu.png" srcset="https://flagcdn.com/48x36/hu.png 2x" width="24" height="18" alt="Hungary" title="Hungary"> <img src="https://flagcdn.com/24x18/se.png" srcset="https://flagcdn.com/48x36/se.png 2x" width="24" height="18" alt="Sweden" title="Sweden"> <img src="https://flagcdn.com/24x18/il.png" srcset="https://flagcdn.com/48x36/il.png 2x" width="24" height="18" alt="Israel" title="Israel"> <img src="https://flagcdn.com/24x18/dk.png" srcset="https://flagcdn.com/48x36/dk.png 2x" width="24" height="18" alt="Denmark" title="Denmark"> <img src="https://flagcdn.com/24x18/fi.png" srcset="https://flagcdn.com/48x36/fi.png 2x" width="24" height="18" alt="Finland" title="Finland"> <img src="https://flagcdn.com/24x18/no.png" srcset="https://flagcdn.com/48x36/no.png 2x" width="24" height="18" alt="Norway" title="Norway"> <img src="https://flagcdn.com/24x18/sk.png" srcset="https://flagcdn.com/48x36/sk.png 2x" width="24" height="18" alt="Slovakia" title="Slovakia"> <img src="https://flagcdn.com/24x18/bg.png" srcset="https://flagcdn.com/48x36/bg.png 2x" width="24" height="18" alt="Bulgaria" title="Bulgaria"> <img src="https://flagcdn.com/24x18/hr.png" srcset="https://flagcdn.com/48x36/hr.png 2x" width="24" height="18" alt="Croatia" title="Croatia"> <img src="https://flagcdn.com/24x18/rs.png" srcset="https://flagcdn.com/48x36/rs.png 2x" width="24" height="18" alt="Serbia" title="Serbia"> <img src="https://flagcdn.com/24x18/lt.png" srcset="https://flagcdn.com/48x36/lt.png 2x" width="24" height="18" alt="Lithuania" title="Lithuania"> <img src="https://flagcdn.com/24x18/tw.png" srcset="https://flagcdn.com/48x36/tw.png 2x" width="24" height="18" alt="Taiwan" title="Taiwan"> <img src="https://flagcdn.com/24x18/pt.png" srcset="https://flagcdn.com/48x36/pt.png 2x" width="24" height="18" alt="Portugal" title="Portugal"> <img src="https://flagcdn.com/24x18/ge.png" srcset="https://flagcdn.com/48x36/ge.png 2x" width="24" height="18" alt="Georgia" title="Georgia">

Tam dil listesi [`client/src/i18n/locale-config.ts`](./client/src/i18n/locale-config.ts) dosyasındadır.

İlk altı dil insan denetiminden geçmiştir. Daha sonra eklenen diller makine çevirisidir ve ana dili konuşanların düzeltmeleriyle iyileşir. Tek bir metni düzelten PR bile iyi bir ilk katkıdır.

Çeviriler [`client/src/i18n/locales/`](./client/src/i18n/locales) dizininde düz JSON dosyaları olarak tutulur. Bir metni düzeltmek için ilgili dilin JSON dosyasındaki değeri düzenleyin. Yeni dil eklemek için `en.json` dosyasını kopyalayıp değerleri çevirin, dili `client/src/i18n/locale-config.ts` dosyasına kaydedin; tepsi metinleri için `desktop/src/i18n.ts` dosyasını da güncelleyin. `npm test`, her dilin anahtar ve yer tutucularının kaynakla eşleştiğini kontrol eder. PR’larınızı bekliyoruz.

<a id="premium-live-catalog"></a>

## Premium (canlı katalog)

Yönlendirici model kataloğunu kendisi güncel tutar: günde iki kez [felixisapi.co](https://felixisapi.co) üzerinden imzalı kataloğu alır, yeni modelleri, kota değişikliklerini ve sağlayıcılara özgü uyumluluk düzeltmelerini yerel veritabanınıza uygular. Etkinleştirme/devre dışı bırakma seçimleriniz ve özel sağlayıcılarınız değişmez. Her indirme uygulanmadan önce sabitlenmiş Ed25519 anahtarıyla doğrulanır.

Katalog şu anda **87 sağlayıcı**, **736 model ailesi**, **1.313 ücretsiz sağlayıcı/model uç noktası** (1.137 sohbet, 29 görsel, 41 ses, 68 gömme, 19 ses dökümü, 6 video, 13 karar) ve listelenen ücretsiz planlarda **ayda yaklaşık 10,1 milyar token** kapasitesini izler. Tam liste: **[felixisapi.co/models](https://felixisapi.co/models.html)**.

Ücretsiz kurulumlar aynı imzalı kataloğun aylık anlık görüntüsünü alır. Bir model, canlı akışa eklendikten 30 gün sonra bu görüntüye katılır; bu nedenle ücretsiz sürüm şu anda yaklaşık 303 model geridedir. Hiçbir şeyin süresi dolmaz ve hiçbir özellik kısıtlanmaz; modeller yalnızca daha geç gelir.

Premium, çalıştırdığınız tüm yönlendiricilerde imzalı kataloğu canlı tutar. Bir sağlayıcı güçlü bir ücretsiz model yayımladığında, kotasını sessizce daralttığında veya iletişim biçimini bozduğunda, canlı akışı kullanan yönlendiriciler düzeltmeyi yayımladığımız gün alır.

**[felixisapi.co ile canlı kataloğa geçin →](https://felixisapi.co/?utm_source=github&utm_medium=readme&utm_campaign=premium&utm_content=readme_bottom#pricing)**

- Yılda 19 ABD doları veya tek seferlik 49 ABD dolarıyla ömür boyu kullanım. Stripe üzerinden ödeme; istediğiniz zaman kendiniz iptal edebilirsiniz.
- Tek bir `fla_` anahtarı çalıştırdığınız tüm yönlendiricileri kapsar: masaüstü, ev sunucusu, Raspberry Pi.
- Panelde **Premium** bölümünden etkinleştirin; iptal ve faturalandırma işlemlerini [felixisapi.co/manage](https://felixisapi.co/manage) üzerinden kendiniz yönetin.
- Yönlendirici her zaman MIT lisanslı ve tamamen ücretsiz kalır. Premium yalnızca canlı katalog akışını kapsar; kataloğun çalışır kalmasını sağlayan günlük model testlerini ve bakımını finanse eder.

Katalog sunucusu istemlerinizi, model yanıtlarınızı veya sağlayıcı anahtarlarınızı hiçbir zaman görmez. Her iki durumda da yönlendirici tamamen sizin ortamınızda çalışır.

<a id="using-the-api"></a>

## API kullanımı

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:3001/v1",
    api_key="felixisapi-your-unified-key",
)

resp = client.chat.completions.create(
    model="auto",  # let the router pick; or "auto:fast", "auto:smart", a profile, or a model id
    messages=[{"role": "user", "content": "Summarise the fall of Rome in one sentence."}],
)
print(resp.choices[0].message.content)
print("Routed via:", resp.headers.get("x-routed-via"))
```

Akışlı yanıtlar, `auto:*` yönlendirme stratejileri, araç çağırma, görsel girdiler, Gemini Google Search ile kaynaklandırma, gömmeler ve Anthropic Messages API’si için curl ve Python örnekleri **[API başvurusundadır](docs/en/api/01-rest-api.md)**. Her yanıt `X-Routed-Via: <platform>/<model>` başlığı taşır; böylece isteği hangi sağlayıcının karşıladığını görebilirsiniz.

<a id="screenshots"></a>

## Ekran görüntüleri

### Modeller

Bir yönlendirme stratejisi seçin ve tüm sağlayıcıların aylık token bütçesini izleyin. Her model için canlı güvenilirlik, hız ve yetenek puanları gösterilir. Aşağıdaki sıralama, isteklerin o anda izlediği yönlendirme sırasıdır.

![Modeller sayfası](repo-assets/models.png)

### Anahtarlar

Sağlayıcı kimlik bilgilerini yönetin ve uygulamalarınızın bağlanırken kullanacağı birleşik API anahtarını alın. Her anahtarın durum göstergesi ve son sağlık kontrolünün zamanı gösterilir.

![Anahtarlar sayfası](repo-assets/keys.png)

### Deneme alanı

Yönlendirici üzerinden bir sohbet isteği gönderin; isteği hangi sağlayıcının karşıladığını, model kimliğini ve gecikmeyi doğrudan mesaj üzerinde görün. Düğme, sürükleyip bırakma veya yapıştırmayla dosya ekleyin. Görseller (PNG/JPEG/WebP/GIF) tarayıcıda küçültülüp görsel işleyebilen bir modele görüntü içeriği olarak gönderilir. Metin dosyaları (TXT/MD/CSV/JSON/LOG) ise isteme kod blokları içinde eklenir.

![Deneme alanı sayfası](repo-assets/playground.png)

### Analiz

24 saat / 7 gün / 30 gün / 90 günlük dönemlerde istek hacmi, başarı oranı, giriş ve çıkış tokenları, ortalama gecikme ve sağlayıcı bazındaki dağılımlar.

![Analiz sayfası](repo-assets/analytics.png)

<a id="how-it-works"></a>

## Nasıl çalışır?

![Tek istek, en iyi ücretsiz model — canlı puanlar, bekleme süreleri ve kota takibiyle yedek model zinciri](repo-assets/i18n/tr/router-flow.png)

Tek istek, en iyi ücretsiz model: yönlendirici, geçerli bir anahtarı olan ve tüm hız sınırlarının altında kalan en yüksek öncelikli modeli seçer, anahtarın şifresini bellekte çözer ve sağlayıcıyı çağırır. 429/5xx hatasında bu anahtarı beklemeye alıp zincirdeki sıradaki modeli dener. Bileşenlerin açıklamaları, yönlendirmenin iç işleyişi ve işletim ayrıntıları **[mimari rehberindedir](docs/en/architecture/00-high-level-index.md)**.

<a id="faq"></a>

## Sık sorulan sorular

**Parola gerekiyor mu?** Masaüstü uygulamasında gerekmez. Panel gizli bir yerel hesapla otomatik oturum açar; oluşturmanız veya hatırlamanız gereken bir parola yoktur. Tepsi simgesi → **Paneli Aç (Open Dashboard)** yolunu kullanın ya da aynı bilgisayarda herhangi bir tarayıcıdan açın (örneğin http://127.0.0.1:31415); ikisi de otomatik giriş yapar. Yerel ağ üzerinden başka bir cihazla bağlanıldığında giriş formu gösterilir. Sunucu kurulumlarında (Docker, tek satırlık kurulum, `npm run dev`) e-posta ve parola kullanan bir hesap vardır.

**Sunucu kurulumundaki parolamı unuttum.** Giriş sayfasında **Parolamı unuttum (Forgot password?)** seçeneğine tıklayın. Bağlantı göndermek için e-posta hizmeti bulunmadığından tek kullanımlık kod sunucu günlüğüne yazılır. Kodu `docker compose logs -f felixisapi` ile, sunucunun çalıştığı terminalden veya masaüstü günlük dosyasından okuyup sıfırlama formuna girin. Kod 15 dakika geçerlidir.

**Günlükler nerede?** Docker kurulumunda konteyner günlüklerinde, kaynaktan çalıştırmada terminalde, masaüstünde ise `<data dir>/logs/freeapi.log` dosyasındadır. Masaüstünde tepsi menüsündeki **Günlük Klasörünü Aç (Open Logs Folder)** seçeneğiyle ulaşabilirsiniz.

**Nasıl kaldırırım?** Uygulamayı kaldırın (macOS’ta Çöp Sepeti, Windows’ta *Ayarlar → Uygulamalar*, Docker’da `docker compose down -v`), ardından veri dizinini silin: `%APPDATA%\FelixisAPI\`, `~/Library/Application Support/FelixisAPI/` veya `~/.config/FelixisAPI/`. Kaldırma işlemi bu klasörü kendiliğinden silmez.

Kurulum yöntemine göre ayrıntılı yanıtlar: **[parolalar, günlükler ve kaldırma](docs/en/install/01-install.md#faq-passwords-logs-uninstall)**.

<a id="limitations"></a>

## Sınırlamalar

Ücretsiz planları birleştirmenin bedelleri vardır: en ileri düzey modeller yoktur, gecikmeler değişkendir ve hizmet düzeyi garantisi (SLA) sunulmaz. En iyi modeller günlük kotalarına ulaştıkça uç noktanın yanıt kalitesi günün ilerleyen saatlerinde düşebilir; günlük sayaçların çoğu kayan 24 saatlik pencere kullanır, Google kotaları Pasifik saatiyle gece yarısında sıfırlanır ve açık bir günlük kota hatasıyla beklemeye alınan model bir sonraki UTC gece yarısında ya da sağlayıcının Retry-After süresi bitince geri döner. Buna dayalı gerçek bir ürün geliştirmeden önce **[sınırlamalar listesini](docs/en/architecture/00-high-level-index.md#limitations)** okuyun.

<a id="contributing"></a>

## Katkıda bulunma

Katkılarınızı bekliyoruz! Geliştirme süreci, PR beklentileri ve AI/LLM destekli katkı politikası için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bakın. Kısaca: bu katkılar kabul edilir ve diğer PR’larla aynı kalite ölçütlerine tabidir. İlk katkı önerileri:

- **Sağlayıcı ekleyin** — `server/src/providers/openai-compat.ts` dosyasını şablon olarak kopyalayın, `server/src/providers/index.ts` içine bağlayın, modellerini `server/src/db/migrations/` altında yeni bir geçişle tanımlayın ve `server/src/__tests__/providers/` dizinine test ekleyin.
- **Uç nokta ekleyin** — diğer OpenAI uyumlu arayüzler (örneğin `/v1/realtime`). Sağlayıcı temel sınıfına yeni yöntemler eklenebilir; bağdaştırıcılar hangilerini desteklediklerini bildirir.
- **Yönlendiriciyi iyileştirin** — maliyeti gözeten yönlendirme (ucuzluk, sağlık ve hız dengesi), gecikmeye göre daha iyi önceliklendirme, belirli bir bölgeye sabitleme.
- **Paneli iyileştirin** — Analiz sayfasına grafikler, anahtar döndürme deneyimi, `.env` üzerinden toplu anahtar aktarımı.
- **Belgelere katkıda bulunun** — daha fazla örnek, Go/Rust gibi diller için istemci kodları, Docker veya Fly için dağıtım tarifleri.

`npm install && npm run dev`, sunucuyu :3001 ve paneli :5173 üzerinde HMR desteğiyle başlatır. Tekrarlanabilir kurulum için Bash’te `./scripts/dev-bootstrap.sh`, PowerShell’de `.\scripts\dev-bootstrap.ps1` kullanın; ikisi de mevcut `.env` dosyasını korur. PR’lar test içermeli, mevcut testlerin geçmesini sağlamalı (`npm test`) ve depodaki tsconfig varsayılanlarına uymalıdır. Veritabanı geçiş iş akışı ve tüm katkı süreci [CONTRIBUTING.md](./CONTRIBUTING.md) dosyasındadır.

### Katkıda bulunanlar


<a id="disclaimer"></a>

## Sorumluluk reddi

**Bu proje kişisel deneme ve öğrenme içindir; üretim ortamları için değildir.** Ücretsiz planlar geliştiricilerin prototip oluşturması için sunulur; kararlı ve destek garantisi olan bir çıkarım altyapısı değildir. FelixisAPI üzerine gerçek bir ürün geliştiriyorsanız yayımlamadan önce ücretli bir API’ye geçin. Sağlayıcılarla ilişkiniz, hesap oluştururken kabul ettiğiniz koşullara tabidir. Trafiği bu proje üzerinden yönlendirdiğinizde de bu koşullar geçerlidir ve bunlara uymak sizin sorumluluğunuzdadır.

Sağlayıcıların hizmet koşullarında kişisel, tek kullanıcılı bir vekil sunucunun nasıl değerlendirildiğine ilişkin Mayıs 2026 tarihli inceleme için [hizmet koşulları değerlendirmesine](docs/en/architecture/00-high-level-index.md#terms-of-service-review) bakın.

## Lisans

[FelixisAPI Use-Only License](./LICENSE) — Authored by [Farhaan](http://github.com/thefarhaan/)
